from __future__ import annotations

import base64
import json
import os
import re
import urllib.error
import urllib.parse
import urllib.request
from typing import Any, Optional

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel

from mods.auth import is_loopback_host
from restapi.MMVC_Rest_FishSpeech import scan_voice_references

DEFAULT_HARU_URL = os.environ.get("KAGEVOX_HARU_URL", "http://127.0.0.1:8998").rstrip("/")
MAX_REFERENCE_AUDIO_BYTES = 25 * 1024 * 1024
_SESSION_ID_RE = re.compile(r"^[A-Za-z0-9_-]{1,128}$")


def _normalize_local_haru_url(raw_url: Optional[str]) -> str:
    url = (raw_url or DEFAULT_HARU_URL).strip().rstrip("/")
    try:
        parsed = urllib.parse.urlsplit(url)
        if (
            parsed.scheme not in ("http", "https")
            or not parsed.hostname
            or parsed.username is not None
            or parsed.password is not None
            or parsed.query
            or parsed.fragment
            or (parsed.port is not None and not 1 <= parsed.port <= 65535)
        ):
            raise ValueError("invalid base URL")
        host = parsed.hostname.lower().rstrip(".")
        # Only hosts verified to resolve entirely to loopback addresses may be
        # selected by callers; remote engines require explicit server-side config.
        loopback = is_loopback_host(host)
    except ValueError as exc:
        raise HTTPException(status_code=400, detail="Invalid Haru server base URL.") from exc

    configured = DEFAULT_HARU_URL.strip().rstrip("/")
    if not loopback and url != configured:
        raise HTTPException(
            status_code=400,
            detail="Use a loopback Haru URL or configure KAGEVOX_HARU_URL on the server.",
        )
    return url


def _validate_haru_session_id(session_id: str) -> str:
    cleaned = (session_id or "").strip()
    if not _SESSION_ID_RE.match(cleaned):
        raise HTTPException(status_code=400, detail="Invalid Haru session ID.")
    return cleaned


def _http_get_json(url: str, timeout: float = 2.5) -> Optional[dict[str, Any]]:
    try:
        req = urllib.request.Request(url, method="GET")
        with urllib.request.urlopen(req, timeout=timeout) as res:
            if not 200 <= res.status < 300:
                return None
            raw = res.read()
            payload = json.loads(raw.decode("utf-8", errors="replace"))
            return payload if isinstance(payload, dict) else None
    except Exception:
        return None


def _http_post_json(
    url: str,
    body: Optional[bytes],
    content_type: str,
    timeout: float = 30.0,
) -> dict[str, Any]:
    req = urllib.request.Request(
        url,
        data=body if body is not None else b"",
        headers={"Content-Type": content_type},
        method="POST",
    )
    try:
        with urllib.request.urlopen(req, timeout=timeout) as res:
            raw = res.read()
    except urllib.error.HTTPError as exc:
        err_body = exc.read().decode("utf-8", errors="replace")[:300]
        raise HTTPException(
            status_code=502,
            detail=f"Haru server returned HTTP {exc.code}: {err_body or exc.reason}",
        ) from exc
    except (urllib.error.URLError, OSError) as exc:
        raise HTTPException(
            status_code=503,
            detail="Haru full-duplex server is offline. Run ./start_haru.sh (or start_haru.bat) first.",
        ) from exc

    if not raw:
        return {}
    try:
        parsed = json.loads(raw.decode("utf-8", errors="replace"))
        return parsed if isinstance(parsed, dict) else {"result": parsed}
    except ValueError as exc:
        raise HTTPException(status_code=502, detail="Haru server returned invalid JSON.") from exc


class HaruReferenceBody(BaseModel):
    haruUrl: Optional[str] = None
    referenceId: Optional[str] = None
    audioBase64: Optional[str] = None
    mimeType: str = "audio/wav"


class HaruSessionBody(BaseModel):
    haruUrl: Optional[str] = None
    systemPrompt: str = ""
    referenceAudioId: str
    guidanceScale: float = 1.5


class HaruWebRtcOfferBody(BaseModel):
    haruUrl: Optional[str] = None
    sessionId: str
    sdp: str
    type: str = "offer"
    dcid: int = 4


class HaruWebRtcCancelBody(BaseModel):
    haruUrl: Optional[str] = None
    sessionId: str


class MMVC_Rest_Haru:
    """Loopback-safe HTTP signaling & reference-audio proxy for local Haru-122B / Haru-4B servers."""

    def __init__(self) -> None:
        self.router = APIRouter()
        self.router.add_api_route("/api/haru/status", self.get_status, methods=["GET"])
        self.router.add_api_route("/api/haru/reference", self.upload_reference, methods=["POST"])
        self.router.add_api_route("/api/haru/session", self.create_session, methods=["POST"])
        self.router.add_api_route("/api/haru/webrtc/offer", self.webrtc_offer, methods=["POST"])
        self.router.add_api_route("/api/haru/webrtc/cancel", self.webrtc_cancel, methods=["POST"])

    def get_status(self, haruUrl: Optional[str] = None):
        target = _normalize_local_haru_url(haruUrl)
        entries, _, _ = scan_voice_references()
        ready_payload = _http_get_json(f"{target}/api/ready", timeout=2.5)
        online = ready_payload is not None
        ready = bool(ready_payload.get("ready")) if ready_payload else False
        config_payload = _http_get_json(f"{target}/api/config", timeout=2.5) if online else None
        webrtc_payload = _http_get_json(f"{target}/api/webrtc/config", timeout=2.5) if online else None
        webrtc_enabled = bool(
            (webrtc_payload and webrtc_payload.get("enabled"))
            or (config_payload and config_payload.get("webrtc"))
        )
        return {
            "status": "OK",
            "haruUrl": target,
            "online": online,
            "ready": ready,
            "webrtcEnabled": webrtc_enabled,
            "config": config_payload,
            "webrtcConfig": webrtc_payload,
            "references": entries,
        }

    def upload_reference(self, body: HaruReferenceBody):
        target = _normalize_local_haru_url(body.haruUrl)
        raw_audio: Optional[bytes] = None
        if body.referenceId:
            _, lookup, _ = scan_voice_references()
            ref_path = lookup.get(body.referenceId)
            if not ref_path:
                raise HTTPException(status_code=404, detail="Local voice reference clip not found.")
            raw_audio = ref_path.read_bytes()
        elif body.audioBase64:
            try:
                raw_audio = base64.b64decode(body.audioBase64, validate=True)
            except ValueError as exc:
                raise HTTPException(status_code=400, detail="Invalid base64 reference audio.") from exc
        else:
            raise HTTPException(status_code=400, detail="Provide referenceId or audioBase64.")

        if not raw_audio or len(raw_audio) > MAX_REFERENCE_AUDIO_BYTES:
            raise HTTPException(status_code=400, detail="Reference audio must be between 1 byte and 25 MiB.")

        content_type = body.mimeType if body.mimeType.startswith("audio/") else "application/octet-stream"
        return _http_post_json(f"{target}/api/reference_audio", raw_audio, content_type, timeout=60.0)

    def create_session(self, body: HaruSessionBody):
        target = _normalize_local_haru_url(body.haruUrl)
        ref_id = (body.referenceAudioId or "").strip()
        if not ref_id:
            raise HTTPException(status_code=400, detail="referenceAudioId is required.")
        guidance = max(1.0, min(2.0, float(body.guidanceScale)))
        payload = json.dumps(
            {
                "system_prompt": (body.systemPrompt or "").strip()[:4000],
                "reference_audio_id": ref_id,
                "guidance_scale": guidance,
            }
        ).encode("utf-8")
        return _http_post_json(f"{target}/api/session", payload, "application/json", timeout=60.0)

    def webrtc_offer(self, body: HaruWebRtcOfferBody):
        target = _normalize_local_haru_url(body.haruUrl)
        session_id = _validate_haru_session_id(body.sessionId)
        if body.type != "offer" or not body.sdp.strip():
            raise HTTPException(status_code=400, detail="Valid WebRTC SDP offer is required.")
        if not 0 <= int(body.dcid) < 1024:
            raise HTTPException(status_code=400, detail="dcid must be between 0 and 1023.")
        payload = json.dumps(
            {
                "sdp": body.sdp,
                "type": body.type,
                "dcid": int(body.dcid),
            }
        ).encode("utf-8")
        return _http_post_json(
            f"{target}/api/webrtc/offer?session_id={urllib.parse.quote(session_id, safe='')}",
            payload,
            "application/json",
            timeout=30.0,
        )

    def webrtc_cancel(self, body: HaruWebRtcCancelBody):
        target = _normalize_local_haru_url(body.haruUrl)
        session_id = _validate_haru_session_id(body.sessionId)
        return _http_post_json(
            f"{target}/api/webrtc/cancel?session_id={urllib.parse.quote(session_id, safe='')}",
            b"",
            "application/json",
            timeout=10.0,
        )

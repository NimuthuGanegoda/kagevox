/**
 * KageVox — Haru-122B-A10B-Preview / Haru-4B Full-Duplex Speech Client
 * ============================================================================
 * Connects KageVox's VTuber stage directly to a local Haru full-duplex server
 * (https://github.com/higurashi-ai/Haru, Apache-2.0):
 *   - Native 7.5 Hz (133 ms/frame) full-duplex listening + speaking at 24 kHz
 *   - Zero-shot voice cloning from any 3 s–180 s reference clip
 *   - Character card control via `system_prompt` + `guidance_scale` (1.0–2.0)
 *   - WebRTC Opus audio + pre-negotiated `"events"` DataChannel (dcid = 4)
 *   - Automatic KageVox local server HTTP proxy (`/api/haru/*`) when connected,
 *     with direct loopback fallback (`http://127.0.0.1:8998`).
 */
import type { LocalVoiceReference } from './fishSpeechClient';
import type { CompanionEmotion } from './vtuberCompanion';

export const DEFAULT_HARU_SERVER_URL = 'http://127.0.0.1:8998';
export const HARU_EVENTS_CHANNEL_ID = 4;
export const HARU_SAMPLE_RATE = 24_000;
export const HARU_FRAME_HZ = 7.5;
export const HARU_MAX_SYSTEM_PROMPT_CHARS = 4000;

export interface HaruModelProfile {
  catalogId: string;
  label: string;
  cliFlag: string;
  hfRepo: string;
  backend: 'haru_llama' | 'haru_vllm' | 'haru';
  hardware: string;
  launchCommand: string;
  hfUrl: string;
}

export const HARU_MODEL_PROFILES: readonly HaruModelProfile[] = [
  {
    catalogId: 'Haru_122B_A10B_Preview_GGUF_IQ2',
    label: 'Haru-122B-A10B-Preview · GGUF (IQ2_S-IQ4_XS)',
    cliFlag: 'haru-122b-gguf-iq2',
    hfRepo: 'higurashi-ai/Haru-122B-A10B-Preview-GGUF',
    backend: 'haru_llama',
    hardware: '~14 GB CUDA VRAM + 48 GB RAM',
    launchCommand: './start_haru.sh --model haru-122b-gguf-iq2',
    hfUrl: 'https://huggingface.co/higurashi-ai/Haru-122B-A10B-Preview-GGUF',
  },
  {
    catalogId: 'Haru_122B_A10B_Preview_GGUF_NVFP4',
    label: 'Haru-122B-A10B-Preview · GGUF (NVFP4)',
    cliFlag: 'haru-122b-gguf-nvfp4',
    hfRepo: 'higurashi-ai/Haru-122B-A10B-Preview-GGUF',
    backend: 'haru_llama',
    hardware: '~20 GB CUDA VRAM (RTX 4090) + 64 GB RAM',
    launchCommand: './start_haru.sh --model haru-122b-gguf-nvfp4',
    hfUrl: 'https://huggingface.co/higurashi-ai/Haru-122B-A10B-Preview-GGUF',
  },
  {
    catalogId: 'Haru_122B_A10B_Preview_NVFP4',
    label: 'Haru-122B-A10B-Preview · NVFP4 (vLLM-Omni)',
    cliFlag: 'haru-122b-nvfp4',
    hfRepo: 'higurashi-ai/Haru-122B-A10B-Preview-NVFP4',
    backend: 'haru_vllm',
    hardware: '1x Blackwell GPU (RTX PRO 6000 / B200 / B300 / DGX Spark)',
    launchCommand: './start_haru.sh --model haru-122b-nvfp4',
    hfUrl: 'https://huggingface.co/higurashi-ai/Haru-122B-A10B-Preview-NVFP4',
  },
  {
    catalogId: 'Haru_122B_A10B_Preview',
    label: 'Haru-122B-A10B-Preview · BF16 (Flagship MoE)',
    cliFlag: 'haru-122b-bf16',
    hfRepo: 'higurashi-ai/Haru-122B-A10B-Preview',
    backend: 'haru_vllm',
    hardware: '~250 GB GPU VRAM (B300 or multi-GPU TP)',
    launchCommand: './start_haru.sh --model haru-122b-bf16',
    hfUrl: 'https://huggingface.co/higurashi-ai/Haru-122B-A10B-Preview',
  },
  {
    catalogId: 'Haru_4B',
    label: 'Haru-4B · Full-Duplex Dialogue',
    cliFlag: 'haru-4b',
    hfRepo: 'higurashi-ai/Haru-4B',
    backend: 'haru',
    hardware: '~12 GB NVIDIA GPU or Apple Silicon (MLX)',
    launchCommand: './start_haru.sh --model haru-4b',
    hfUrl: 'https://huggingface.co/higurashi-ai/Haru-4B',
  },
];

export function getHaruProfileByCatalogId(catalogId: string): HaruModelProfile | undefined {
  return HARU_MODEL_PROFILES.find((profile) => profile.catalogId === catalogId);
}

export function normalizeHaruUrl(raw?: string): string {
  const cleaned = (raw || DEFAULT_HARU_SERVER_URL).trim().replace(/\/+$/, '');
  return cleaned || DEFAULT_HARU_SERVER_URL;
}

export function clampHaruGuidanceScale(value: number): number {
  if (!Number.isFinite(value)) return 1.5;
  return Math.round(Math.max(1.0, Math.min(2.0, value)) * 100) / 100;
}

export function buildDefaultHaruCard(characterName?: string): string {
  const name = (characterName || 'KageVox VTuber').trim();
  const card = [
    `You are ${name}, speaking live on a voice call inside KageVox Studio.`,
    'Respond naturally, concisely, and expressively in spoken dialogue.',
    'Do not read stage directions aloud; keep turns conversational and reactive to interruptions.',
  ].join(' ');
  return card.slice(0, HARU_MAX_SYSTEM_PROMPT_CHARS);
}

// ---------------------------------------------------------------------------
// Wire protocol helpers (matching higurashi-ai/Haru WebSocket + DataChannel)
// ---------------------------------------------------------------------------

export type HaruWsMessage =
  | { type: 'handshake'; version: number; model: number }
  | { type: 'audio'; data: Uint8Array }
  | { type: 'text'; data: string }
  | { type: 'ping' };

export function encodeHaruWsMessage(message: HaruWsMessage): Uint8Array {
  switch (message.type) {
    case 'handshake':
      return new Uint8Array([0x00, message.version & 0xff, message.model & 0xff]);
    case 'audio': {
      const out = new Uint8Array(1 + message.data.length);
      out[0] = 0x01;
      out.set(message.data, 1);
      return out;
    }
    case 'text': {
      const encoded = new TextEncoder().encode(message.data);
      const out = new Uint8Array(1 + encoded.length);
      out[0] = 0x02;
      out.set(encoded, 1);
      return out;
    }
    case 'ping':
      return new Uint8Array([0x06]);
  }
}

export function decodeHaruWsMessage(data: Uint8Array): HaruWsMessage {
  if (data.length === 0) {
    throw new Error('Empty Haru binary frame');
  }
  const kind = data[0]!;
  const payload = data.subarray(1);
  switch (kind) {
    case 0x00:
      return {
        type: 'handshake',
        version: payload[0] ?? 0,
        model: payload[1] ?? 0,
      };
    case 0x01:
      return { type: 'audio', data: payload };
    case 0x02:
      return { type: 'text', data: new TextDecoder().decode(payload) };
    case 0x06:
      return { type: 'ping' };
    default:
      throw new Error(`Unknown Haru message kind: 0x${kind.toString(16)}`);
  }
}

export type HaruRtcEvent =
  | { type: 'session.ready' }
  | { type: 'text'; text: string }
  | { type: 'latency'; lagMs: number }
  | { type: 'error'; message: string }
  | { type: 'session.done' };

export function parseHaruDataChannelEvent(raw: string): HaruRtcEvent | null {
  try {
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    if (!parsed || typeof parsed !== 'object') return null;
    switch (parsed.type) {
      case 'session.ready':
        return { type: 'session.ready' };
      case 'text':
        return typeof parsed.text === 'string' ? { type: 'text', text: parsed.text } : null;
      case 'latency':
        return typeof parsed.lag_ms === 'number' && Number.isFinite(parsed.lag_ms)
          ? { type: 'latency', lagMs: parsed.lag_ms }
          : null;
      case 'error':
        return {
          type: 'error',
          message: typeof parsed.message === 'string' ? parsed.message : 'Haru session error',
        };
      case 'session.done':
        return { type: 'session.done' };
      default:
        return null;
    }
  } catch {
    return null;
  }
}

export function inferHaruEmotionFromText(chunk: string): CompanionEmotion | null {
  const lower = chunk.toLowerCase();
  if (/\b(haha|hehe|laugh|lol|yay|awesome|love|glad|happy|excited)\b|!{2,}/.test(lower)) {
    return 'happy';
  }
  if (/\b(whoa|wow|wait what|really\?|no way|oh!|surprised)\b|\?!/.test(lower)) {
    return 'surprised';
  }
  if (/\b(sorry|sad|sigh|unfortunately|miss you|cry)\b/.test(lower)) {
    return 'sad';
  }
  if (/\b(angry|annoying|furious|ugh|stop that|bad boy)\b/.test(lower)) {
    return 'angry';
  }
  if (/\b(calm|chill|relax|cozy|peaceful|softly)\b/.test(lower)) {
    return 'relaxed';
  }
  return null;
}

// ---------------------------------------------------------------------------
// Server HTTP / signaling helpers
// ---------------------------------------------------------------------------

export interface HaruServerConfig {
  webrtc?: boolean;
  reference_min_seconds?: number;
  reference_max_seconds?: number;
  system_prompt_max_chars?: number;
  default_references?: Array<{ id?: string; name?: string }>;
  languages?: string[];
}

export interface HaruWebRtcConfig {
  enabled?: boolean;
  ice_servers?: RTCIceServer[];
  client_turn?: boolean;
}

export interface HaruServerStatus {
  haruUrl: string;
  online: boolean;
  ready: boolean;
  webrtcEnabled: boolean;
  config: HaruServerConfig | null;
  webrtcConfig: HaruWebRtcConfig | null;
  references: LocalVoiceReference[];
}

export interface HaruProxyOptions {
  haruUrl?: string;
  kagevoxServerUrl?: string;
  kagevoxAccessToken?: string;
  signal?: AbortSignal;
}

function buildAuthHeaders(accessToken?: string, contentType?: string): Record<string, string> {
  const headers: Record<string, string> = {};
  if (contentType) headers['Content-Type'] = contentType;
  if (accessToken?.trim()) headers.Authorization = `Bearer ${accessToken.trim()}`;
  return headers;
}

function arrayBufferToBase64(buffer: ArrayBuffer): string {
  const bytes = new Uint8Array(buffer);
  let binary = '';
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunk));
  }
  return btoa(binary);
}

export async function checkHaruServerStatus(opts: HaruProxyOptions = {}): Promise<HaruServerStatus> {
  const haruUrl = normalizeHaruUrl(opts.haruUrl);
  const kagevoxBase = opts.kagevoxServerUrl?.trim().replace(/\/+$/, '');

  if (kagevoxBase) {
    const query = `?haruUrl=${encodeURIComponent(haruUrl)}`;
    const res = await fetch(`${kagevoxBase}/api/haru/status${query}`, {
      headers: buildAuthHeaders(opts.kagevoxAccessToken),
      signal: opts.signal ?? AbortSignal.timeout(6000),
    });
    if (!res.ok) {
      throw new Error(`KageVox Haru status probe failed (HTTP ${res.status}).`);
    }
    const data = (await res.json()) as Partial<HaruServerStatus>;
    return {
      haruUrl: data.haruUrl || haruUrl,
      online: Boolean(data.online),
      ready: Boolean(data.ready),
      webrtcEnabled: Boolean(data.webrtcEnabled),
      config: data.config ?? null,
      webrtcConfig: data.webrtcConfig ?? null,
      references: Array.isArray(data.references) ? data.references : [],
    };
  }

  try {
    const readyRes = await fetch(`${haruUrl}/api/ready`, {
      cache: 'no-store',
      signal: opts.signal ?? AbortSignal.timeout(4000),
    });
    if (!readyRes.ok) {
      return {
        haruUrl,
        online: false,
        ready: false,
        webrtcEnabled: false,
        config: null,
        webrtcConfig: null,
        references: [],
      };
    }
    const readyJson = (await readyRes.json()) as { ready?: boolean };
    const [configRes, rtcRes] = await Promise.all([
      fetch(`${haruUrl}/api/config`, { cache: 'no-store', signal: opts.signal }).catch(() => null),
      fetch(`${haruUrl}/api/webrtc/config`, { cache: 'no-store', signal: opts.signal }).catch(() => null),
    ]);
    const config = configRes && configRes.ok ? ((await configRes.json()) as HaruServerConfig) : null;
    const webrtcConfig = rtcRes && rtcRes.ok ? ((await rtcRes.json()) as HaruWebRtcConfig) : null;
    return {
      haruUrl,
      online: true,
      ready: Boolean(readyJson.ready),
      webrtcEnabled: Boolean(webrtcConfig?.enabled ?? config?.webrtc),
      config,
      webrtcConfig,
      references: [],
    };
  } catch {
    return {
      haruUrl,
      online: false,
      ready: false,
      webrtcEnabled: false,
      config: null,
      webrtcConfig: null,
      references: [],
    };
  }
}

export interface UploadHaruReferenceOptions extends HaruProxyOptions {
  referenceId?: string;
  referenceUrl?: string;
  referenceFile?: File | null;
}

export interface HaruReferenceUploadResult {
  id: string;
  seconds?: number;
  trimmed?: boolean;
}

export async function uploadHaruReferenceAudio(
  opts: UploadHaruReferenceOptions,
): Promise<HaruReferenceUploadResult> {
  const haruUrl = normalizeHaruUrl(opts.haruUrl);
  const kagevoxBase = opts.kagevoxServerUrl?.trim().replace(/\/+$/, '');

  let rawBuffer: ArrayBuffer | null = null;
  let mimeType = 'audio/wav';

  if (opts.referenceFile) {
    rawBuffer = await opts.referenceFile.arrayBuffer();
    mimeType = opts.referenceFile.type || 'audio/wav';
  } else if (opts.referenceUrl) {
    const refRes = await fetch(opts.referenceUrl, { signal: opts.signal });
    if (!refRes.ok) {
      throw new Error(`Could not load voice reference clip (HTTP ${refRes.status}).`);
    }
    rawBuffer = await refRes.arrayBuffer();
    mimeType = refRes.headers.get('content-type') || 'audio/mpeg';
  }

  if (kagevoxBase) {
    const body: Record<string, string> = { haruUrl, mimeType };
    if (rawBuffer) {
      body.audioBase64 = arrayBufferToBase64(rawBuffer);
    } else if (opts.referenceId) {
      body.referenceId = opts.referenceId;
    } else {
      throw new Error('Select or upload a voice reference clip (at least 3 seconds of clean speech).');
    }

    const res = await fetch(`${kagevoxBase}/api/haru/reference`, {
      method: 'POST',
      headers: buildAuthHeaders(opts.kagevoxAccessToken, 'application/json'),
      body: JSON.stringify(body),
      signal: opts.signal,
    });
    const json = (await res.json().catch(() => ({}))) as { detail?: string; error?: string; id?: string; seconds?: number; trimmed?: boolean };
    if (!res.ok || !json.id) {
      throw new Error(json.detail || json.error || `Haru reference upload failed (HTTP ${res.status}).`);
    }
    return { id: json.id, seconds: json.seconds, trimmed: json.trimmed };
  }

  if (!rawBuffer) {
    throw new Error(
      'Upload a local .wav/.mp3 reference clip (3 s–180 s) or connect KageVox Local AI Server to reuse ~/Music references.',
    );
  }

  const res = await fetch(`${haruUrl}/api/reference_audio`, {
    method: 'POST',
    headers: { 'Content-Type': mimeType },
    body: rawBuffer,
    signal: opts.signal,
  });
  const json = (await res.json().catch(() => ({}))) as { error?: string; id?: string; seconds?: number; trimmed?: boolean };
  if (!res.ok || !json.id) {
    throw new Error(json.error || `Haru /api/reference_audio failed (HTTP ${res.status}).`);
  }
  return { id: json.id, seconds: json.seconds, trimmed: json.trimmed };
}

export interface CreateHaruSessionOptions extends HaruProxyOptions {
  systemPrompt: string;
  referenceAudioId: string;
  guidanceScale?: number;
}

export async function createHaruSession(opts: CreateHaruSessionOptions): Promise<{ id: string }> {
  const haruUrl = normalizeHaruUrl(opts.haruUrl);
  const kagevoxBase = opts.kagevoxServerUrl?.trim().replace(/\/+$/, '');
  const guidanceScale = clampHaruGuidanceScale(opts.guidanceScale ?? 1.5);
  const systemPrompt = opts.systemPrompt.trim().slice(0, HARU_MAX_SYSTEM_PROMPT_CHARS);

  if (kagevoxBase) {
    const res = await fetch(`${kagevoxBase}/api/haru/session`, {
      method: 'POST',
      headers: buildAuthHeaders(opts.kagevoxAccessToken, 'application/json'),
      body: JSON.stringify({
        haruUrl,
        systemPrompt,
        referenceAudioId: opts.referenceAudioId,
        guidanceScale,
      }),
      signal: opts.signal,
    });
    const json = (await res.json().catch(() => ({}))) as { detail?: string; error?: string; id?: string };
    if (!res.ok || !json.id) {
      throw new Error(json.detail || json.error || `Haru session creation failed (HTTP ${res.status}).`);
    }
    return { id: json.id };
  }

  const res = await fetch(`${haruUrl}/api/session`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      system_prompt: systemPrompt,
      reference_audio_id: opts.referenceAudioId,
      guidance_scale: guidanceScale,
    }),
    signal: opts.signal,
  });
  const json = (await res.json().catch(() => ({}))) as { error?: string; id?: string };
  if (!res.ok || !json.id) {
    throw new Error(json.error || `Haru /api/session failed (HTTP ${res.status}).`);
  }
  return { id: json.id };
}

// ---------------------------------------------------------------------------
// Full-Duplex WebRTC Session Controller (with live VRM/Live2D lip-sync)
// ---------------------------------------------------------------------------

export interface StartHaruCallOptions extends UploadHaruReferenceOptions {
  systemPrompt: string;
  guidanceScale?: number;
  existingReferenceAudioId?: string;
  onStatus?: (label: string) => void;
  onReady?: () => void;
  onText?: (chunk: string) => void;
  onLatency?: (lagMs: number) => void;
  onMouthLevel?: (level01: number) => void;
  onEmotion?: (emotion: CompanionEmotion) => void;
  onError?: (message: string) => void;
  onClose?: () => void;
}

export interface HaruLiveCallHandle {
  sessionId: string;
  referenceAudioId: string;
  setMuted: (muted: boolean) => void;
  hangUp: () => Promise<void>;
}

async function waitForIceGathering(pc: RTCPeerConnection, timeoutMs = 4000): Promise<void> {
  if (pc.iceGatheringState === 'complete') return;
  await new Promise<void>((resolve) => {
    const timer = window.setTimeout(() => {
      pc.removeEventListener('icegatheringstatechange', onState);
      resolve();
    }, timeoutMs);
    const onState = () => {
      if (pc.iceGatheringState === 'complete') {
        window.clearTimeout(timer);
        pc.removeEventListener('icegatheringstatechange', onState);
        resolve();
      }
    };
    pc.addEventListener('icegatheringstatechange', onState);
  });
}

export async function startHaruWebRtcSession(
  opts: StartHaruCallOptions,
): Promise<HaruLiveCallHandle> {
  if (typeof RTCPeerConnection === 'undefined' || !navigator.mediaDevices?.getUserMedia) {
    throw new Error('This browser does not support WebRTC microphone streaming.');
  }

  const haruUrl = normalizeHaruUrl(opts.haruUrl);
  const kagevoxBase = opts.kagevoxServerUrl?.trim().replace(/\/+$/, '');

  opts.onStatus?.('Checking Haru-122B full-duplex server…');
  const status = await checkHaruServerStatus(opts);
  if (!status.online) {
    throw new Error(
      `Cannot reach Haru server at ${haruUrl}. Launch ./start_haru.sh (or start_haru.bat) first.`,
    );
  }
  if (!status.ready) {
    throw new Error('Haru server is still loading model weights — wait until /api/ready is true.');
  }
  if (!status.webrtcEnabled) {
    throw new Error(
      'WebRTC is disabled on this Haru server. Install with `pip install -e "./haru[webrtc]"` (included in start_haru.sh).',
    );
  }

  let referenceAudioId = opts.existingReferenceAudioId?.trim() || '';
  if (!referenceAudioId) {
    if (opts.referenceFile || opts.referenceUrl || opts.referenceId) {
      opts.onStatus?.('Encoding voice reference clip for zero-shot cloning…');
      const uploaded = await uploadHaruReferenceAudio(opts);
      referenceAudioId = uploaded.id;
    } else if (status.config?.default_references?.[0]?.id) {
      referenceAudioId = status.config.default_references[0].id;
    } else {
      throw new Error('Select a voice reference clip (3 s–180 s of speech) for Haru zero-shot cloning.');
    }
  }

  opts.onStatus?.('Creating full-duplex Haru session…');
  const { id: sessionId } = await createHaruSession({
    ...opts,
    referenceAudioId,
  });

  const iceServers = status.webrtcConfig?.ice_servers ?? [];
  const pc = new RTCPeerConnection({ iceServers });
  let micStream: MediaStream | null = null;
  let audioEl: HTMLAudioElement | null = null;
  let audioCtx: AudioContext | null = null;
  let rafId = 0;
  let closed = false;

  const cleanup = async (sendEnd: boolean) => {
    if (closed) return;
    closed = true;
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
    opts.onMouthLevel?.(0);
    if (sendEnd) {
      try {
        if (channel.readyState === 'open') {
          channel.send(JSON.stringify({ type: 'session.end' }));
        }
      } catch {
        // Ignore teardown send errors
      }
    }
    micStream?.getTracks().forEach((track) => track.stop());
    if (audioEl) {
      audioEl.pause();
      audioEl.srcObject = null;
    }
    if (audioCtx) {
      await audioCtx.close().catch(() => {});
      audioCtx = null;
    }
    pc.close();
    opts.onClose?.();
  };

  const channel = pc.createDataChannel('events', {
    negotiated: true,
    id: HARU_EVENTS_CHANNEL_ID,
  });

  channel.onmessage = (event) => {
    if (typeof event.data !== 'string') return;
    const parsed = parseHaruDataChannelEvent(event.data);
    if (!parsed) return;
    switch (parsed.type) {
      case 'session.ready':
        opts.onReady?.();
        break;
      case 'text': {
        opts.onText?.(parsed.text);
        const emotion = inferHaruEmotionFromText(parsed.text);
        if (emotion) opts.onEmotion?.(emotion);
        break;
      }
      case 'latency':
        opts.onLatency?.(parsed.lagMs);
        break;
      case 'error':
        opts.onError?.(parsed.message);
        break;
      case 'session.done':
        void cleanup(false);
        break;
    }
  };

  channel.onclose = () => {
    void cleanup(false);
  };

  pc.ontrack = (event) => {
    try {
      (event.receiver as RTCRtpReceiver & { jitterBufferTarget?: number }).jitterBufferTarget = 0;
    } catch {
      // Optional browser hint
    }
    const remoteStream = event.streams[0] ?? new MediaStream([event.track]);
    audioEl = new Audio();
    audioEl.autoplay = true;
    audioEl.srcObject = remoteStream;
    void audioEl.play().catch(() => {});

    try {
      const Ctx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      audioCtx = new Ctx();
      const source = audioCtx.createMediaStreamSource(remoteStream);
      const analyser = audioCtx.createAnalyser();
      analyser.fftSize = 256;
      source.connect(analyser);
      const samples = new Uint8Array(analyser.fftSize);
      const tick = () => {
        if (closed) return;
        analyser.getByteTimeDomainData(samples);
        let sum = 0;
        for (let i = 0; i < samples.length; i += 1) {
          const centered = (samples[i]! - 128) / 128;
          sum += centered * centered;
        }
        const rms = Math.sqrt(sum / samples.length);
        opts.onMouthLevel?.(Math.min(1, rms * 4.5));
        rafId = requestAnimationFrame(tick);
      };
      rafId = requestAnimationFrame(tick);
    } catch {
      // Audio playback still continues even if Web Audio analyser fails
    }
  };

  pc.onconnectionstatechange = () => {
    if (pc.connectionState === 'failed' || pc.connectionState === 'closed') {
      void cleanup(false);
    }
  };

  try {
    opts.onStatus?.('Opening microphone for full-duplex call…');
    micStream = await navigator.mediaDevices.getUserMedia({
      audio: {
        echoCancellation: true,
        noiseSuppression: true,
        autoGainControl: true,
      },
    });
    micStream.getAudioTracks().forEach((track) => pc.addTrack(track, micStream!));

    await pc.setLocalDescription(await pc.createOffer());
    await waitForIceGathering(pc);

    const localDesc = pc.localDescription;
    if (!localDesc?.sdp) {
      throw new Error('Browser failed to produce a WebRTC SDP offer.');
    }

    opts.onStatus?.('Negotiating WebRTC Opus link with Haru…');
    let answerRes: Response;
    if (kagevoxBase) {
      answerRes = await fetch(`${kagevoxBase}/api/haru/webrtc/offer`, {
        method: 'POST',
        headers: buildAuthHeaders(opts.kagevoxAccessToken, 'application/json'),
        body: JSON.stringify({
          haruUrl,
          sessionId,
          sdp: localDesc.sdp,
          type: localDesc.type,
          dcid: HARU_EVENTS_CHANNEL_ID,
        }),
        signal: opts.signal,
      });
    } else {
      answerRes = await fetch(
        `${haruUrl}/api/webrtc/offer?session_id=${encodeURIComponent(sessionId)}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            sdp: localDesc.sdp,
            type: localDesc.type,
            dcid: HARU_EVENTS_CHANNEL_ID,
          }),
          signal: opts.signal,
        },
      );
    }

    const answerJson = (await answerRes.json().catch(() => ({}))) as {
      sdp?: string;
      type?: RTCSdpType;
      detail?: string;
      error?: string;
    };
    if (!answerRes.ok || !answerJson.sdp || !answerJson.type) {
      throw new Error(
        answerJson.detail || answerJson.error || `Haru WebRTC offer rejected (HTTP ${answerRes.status}).`,
      );
    }

    await pc.setRemoteDescription({ sdp: answerJson.sdp, type: answerJson.type });
  } catch (err) {
    if (kagevoxBase) {
      void fetch(`${kagevoxBase}/api/haru/webrtc/cancel`, {
        method: 'POST',
        headers: buildAuthHeaders(opts.kagevoxAccessToken, 'application/json'),
        body: JSON.stringify({ haruUrl, sessionId }),
      }).catch(() => {});
    } else {
      void fetch(`${haruUrl}/api/webrtc/cancel?session_id=${encodeURIComponent(sessionId)}`, {
        method: 'POST',
      }).catch(() => {});
    }
    await cleanup(false);
    throw err;
  }

  return {
    sessionId,
    referenceAudioId,
    setMuted(muted: boolean) {
      micStream?.getAudioTracks().forEach((track) => {
        track.enabled = !muted;
      });
    },
    hangUp: () => cleanup(true),
  };
}

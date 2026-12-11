from http.cookies import SimpleCookie
import hmac
import ipaddress
import socket

COOKIE_NAME = "vcclient_token"


def is_loopback_host(host: str) -> bool:
    """True only for names/IPs that are guaranteed to resolve to the local machine.

    Hostnames are accepted only when every address they resolve to is a loopback
    address, so DNS-rebinding style names (e.g. `localhost.evil.test` pointing at
    an attacker or cloud-metadata IP) are rejected instead of trusted by name.
    """
    cleaned = (host or "").strip().lower().rstrip(".")
    if not cleaned:
        return False
    try:
        return ipaddress.ip_address(cleaned.strip("[]")).is_loopback
    except ValueError:
        pass
    if cleaned in ("localhost", "localhost.localdomain"):
        return True
    # Resolve the name and require every returned address to be loopback.
    # On resolution failure treat the host as non-loopback (fail closed).
    port = "0"
    try:
        for info in socket.getaddrinfo(cleaned, port, proto=socket.IPPROTO_TCP):
            address = info[4][0]
            if not ipaddress.ip_address(address.split("%")[0]).is_loopback:
                return False
    except (OSError, ValueError):
        return False
    return True


def token_from_headers(headers) -> str | None:
    authorization = headers.get("authorization", "")
    if authorization.lower().startswith("bearer "):
        return authorization[7:].strip()
    cookie = SimpleCookie()
    try:
        cookie.load(headers.get("cookie", ""))
    except Exception:
        return None
    morsel = cookie.get(COOKIE_NAME)
    return morsel.value if morsel else None


def token_matches(expected: str | None, supplied: str | None) -> bool:
    return expected is None or (isinstance(supplied, str) and hmac.compare_digest(expected, supplied))

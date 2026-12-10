import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  DEFAULT_HARU_SERVER_URL,
  HARU_MODEL_PROFILES,
  buildDefaultHaruCard,
  checkHaruServerStatus,
  clampHaruGuidanceScale,
  createHaruSession,
  decodeHaruWsMessage,
  encodeHaruWsMessage,
  getHaruProfileByCatalogId,
  inferHaruEmotionFromText,
  normalizeHaruUrl,
  parseHaruDataChannelEvent,
} from './haruDuplexClient';
import { getFetchJobById } from '../studio/modelCatalog';

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe('haruDuplexClient', () => {
  it('links every Haru model profile to a valid Model Hub catalog entry', () => {
    expect(HARU_MODEL_PROFILES.length).toBe(5);
    for (const profile of HARU_MODEL_PROFILES) {
      const job = getFetchJobById(profile.catalogId);
      expect(job, `${profile.catalogId} in modelCatalog`).toBeDefined();
      expect(job?.target).toBe('haru');
      expect(job?.license).toBe('Apache-2.0');
      expect(getHaruProfileByCatalogId(profile.catalogId)?.hfRepo).toBe(profile.hfRepo);
    }
  });

  it('normalizes URLs, clamps guidance_scale, and builds character cards', () => {
    expect(normalizeHaruUrl()).toBe(DEFAULT_HARU_SERVER_URL);
    expect(normalizeHaruUrl('http://127.0.0.1:8998///')).toBe('http://127.0.0.1:8998');
    expect(clampHaruGuidanceScale(0.2)).toBe(1.0);
    expect(clampHaruGuidanceScale(3.5)).toBe(2.0);
    expect(clampHaruGuidanceScale(Number.NaN)).toBe(1.5);
    expect(clampHaruGuidanceScale(1.65)).toBe(1.65);

    const card = buildDefaultHaruCard('Yae Miko');
    expect(card).toContain('Yae Miko');
    expect(card.length).toBeLessThanOrEqual(4000);
  });

  it('round-trips Haru binary WebSocket protocol frames (0x00, 0x01, 0x02, 0x06)', () => {
    const handshake = encodeHaruWsMessage({ type: 'handshake', version: 1, model: 2 });
    expect(decodeHaruWsMessage(handshake)).toEqual({ type: 'handshake', version: 1, model: 2 });

    const audioPayload = new Uint8Array([0x4f, 0x67, 0x67, 0x53, 0x00]);
    const audio = encodeHaruWsMessage({ type: 'audio', data: audioPayload });
    const decodedAudio = decodeHaruWsMessage(audio);
    expect(decodedAudio.type).toBe('audio');
    if (decodedAudio.type === 'audio') {
      expect(Array.from(decodedAudio.data)).toEqual(Array.from(audioPayload));
    }

    const text = encodeHaruWsMessage({ type: 'text', data: 'Konnichiwa from Haru-122B!' });
    expect(decodeHaruWsMessage(text)).toEqual({
      type: 'text',
      data: 'Konnichiwa from Haru-122B!',
    });

    const ping = encodeHaruWsMessage({ type: 'ping' });
    expect(decodeHaruWsMessage(ping)).toEqual({ type: 'ping' });

    expect(() => decodeHaruWsMessage(new Uint8Array())).toThrow(/empty/i);
    expect(() => decodeHaruWsMessage(new Uint8Array([0x99]))).toThrow(/unknown/i);
  });

  it('parses Haru WebRTC DataChannel JSON events and infers avatar emotions', () => {
    expect(parseHaruDataChannelEvent('{"type":"session.ready"}')).toEqual({ type: 'session.ready' });
    expect(parseHaruDataChannelEvent('{"type":"text","text":"hello"}')).toEqual({
      type: 'text',
      text: 'hello',
    });
    expect(parseHaruDataChannelEvent('{"type":"latency","lag_ms":142.5}')).toEqual({
      type: 'latency',
      lagMs: 142.5,
    });
    expect(parseHaruDataChannelEvent('{"type":"error","message":"busy"}')).toEqual({
      type: 'error',
      message: 'busy',
    });
    expect(parseHaruDataChannelEvent('{"type":"session.done"}')).toEqual({ type: 'session.done' });
    expect(parseHaruDataChannelEvent('not-json')).toBeNull();

    expect(inferHaruEmotionFromText('Haha, that is awesome!')).toBe('happy');
    expect(inferHaruEmotionFromText('Whoa, no way?!')).toBe('surprised');
    expect(inferHaruEmotionFromText('Sorry to hear that, sigh.')).toBe('sad');
    expect(inferHaruEmotionFromText('Plain sentence.')).toBeNull();
  });

  it('queries KageVox local proxy endpoints when kagevoxServerUrl is provided', async () => {
    const fetchMock = vi.fn(async (input: string | URL) => {
      const url = String(input);
      if (url.includes('/api/haru/status')) {
        return new Response(
          JSON.stringify({
            status: 'OK',
            haruUrl: 'http://127.0.0.1:8998',
            online: true,
            ready: true,
            webrtcEnabled: true,
            config: { webrtc: true },
            webrtcConfig: { enabled: true, ice_servers: [] },
            references: [],
          }),
          { status: 200, headers: { 'Content-Type': 'application/json' } },
        );
      }
      if (url.includes('/api/haru/session')) {
        return new Response(JSON.stringify({ id: 'sess_42' }), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        });
      }
      return new Response('{}', { status: 404 });
    });
    vi.stubGlobal('fetch', fetchMock);

    const status = await checkHaruServerStatus({
      haruUrl: 'http://127.0.0.1:8998',
      kagevoxServerUrl: 'http://127.0.0.1:18888',
      kagevoxAccessToken: 'secret-token',
    });
    expect(status.online).toBe(true);
    expect(status.ready).toBe(true);
    expect(status.webrtcEnabled).toBe(true);

    const session = await createHaruSession({
      haruUrl: 'http://127.0.0.1:8998',
      kagevoxServerUrl: 'http://127.0.0.1:18888',
      systemPrompt: 'Speak as Yae Miko.',
      referenceAudioId: 'ref_1',
      guidanceScale: 1.7,
    });
    expect(session.id).toBe('sess_42');
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });
});

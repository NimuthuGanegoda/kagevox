import { useEffect, useRef, useState } from "react";
import {
  convertWithCommunityEngine,
  WEB_RVC_MODELS,
  type CommunityEngine,
} from "../audio/communityRvc";
import {
  BROWSER_ONNX_MODELS,
  fetchCachedModelBuffer,
} from "../audio/onnxRvcEngine";
import { extractMonoFloat32 } from "../audio/voiceEngine";

/** Independent clip workflow: community engines do not contend with live microphone capture. */
export function CommunityRvcPanel({ open = false }: { open?: boolean }) {
  const [engine, setEngine] = useState<CommunityEngine>("web-rvc");
  const [model, setModel] = useState<File>();
  const [audio, setAudio] = useState<File>();
  const [contentVec, setContentVec] = useState<File>();
  const [rmvpe, setRmvpe] = useState<File>();
  const [index, setIndex] = useState<File>();
  const [modelSampleRate, setModelSampleRate] = useState<32000 | 40000 | 48000>(
    40000,
  );
  const [catalogId, setCatalogId] = useState("");
  const [pitch, setPitch] = useState(0);
  const [base, setBase] = useState(WEB_RVC_MODELS);
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState(
    "Choose a voice model and a recording. Processing stays on this device.",
  );
  const [error, setError] = useState("");
  const [result, setResult] = useState("");
  const resultRef = useRef("");
  const conversion = useRef<AbortController | null>(null);
  const mounted = useRef(true);
  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
      conversion.current?.abort();
      if (resultRef.current) URL.revokeObjectURL(resultRef.current);
    };
  }, []);

  const convert = async () => {
    if ((!model && !catalogId) || !audio || busy) return;
    const controller = new AbortController();
    conversion.current = controller;
    setBusy(true);
    setError("");
    try {
      let voiceModel = model;
      if (catalogId) {
        const entry = BROWSER_ONNX_MODELS.find((m) => m.id === catalogId)!;
        setStatus(`Downloading ${entry.name}…`);
        voiceModel = new File(
          [
            await fetchCachedModelBuffer(
              entry.modelUrls ?? entry.modelUrl,
              (loaded, total) => {
                if (!mounted.current) return;
                const mb = (loaded / (1024 * 1024)).toFixed(1);
                const tot = total ? `${(total / (1024 * 1024)).toFixed(0)} MB` : "weights";
                setStatus(`Downloading ${entry.name}: ${mb} / ${tot}…`);
              },
              controller.signal,
            ),
          ],
          `${entry.id}.onnx`,
        );
      }
      const ctx = new AudioContext();
      let decoded: AudioBuffer;
      try {
        decoded = await ctx.decodeAudioData(await audio.arrayBuffer());
      } finally {
        await ctx.close();
      }
      const blob = await convertWithCommunityEngine({
        engine,
        signal: controller.signal,
        model: voiceModel!,
        contentVec,
        rmvpe,
        index,
        pitch,
        modelSampleRate,
        modelBaseUrl: base,
        samples: extractMonoFloat32(decoded),
        sampleRate: decoded.sampleRate,
        onProgress: (message) => {
          if (mounted.current) setStatus(message);
        },
      });
      if (!mounted.current) return;
      if (resultRef.current) URL.revokeObjectURL(resultRef.current);
      resultRef.current = URL.createObjectURL(blob);
      setResult(resultRef.current);
      setStatus("Conversion complete. Play or download your converted voice.");
    } catch (e) {
      if (mounted.current) {
        if (controller.signal.aborted) setStatus("Conversion canceled.");
        else setError(e instanceof Error ? e.message : String(e));
      }
    } finally {
      if (mounted.current) setBusy(false);
    }
  };

  const selectedVoice = BROWSER_ONNX_MODELS.find((m) => m.id === catalogId);
  return (
    <details className="studio-converter" open={open}>
      <summary>Convert a recording</summary>
      <div className="studio-voice-body">
        <p className="studio-description">
          Choose a real voice model, add a short recording, and convert it on
          your device.
        </p>
        <fieldset disabled={busy}>
          <label className="studio-field">
            1. Choose a voice
            <select
              aria-label="Catalog voice"
              value={catalogId}
              onChange={(e) => {
                setCatalogId(e.target.value);
                const m = BROWSER_ONNX_MODELS.find(
                  (m) => m.id === e.target.value,
                );
                if (m)
                  setModelSampleRate(m.sampleRate as 32000 | 40000 | 48000);
              }}
            >
              <option value="">Choose a voice or upload your own</option>
              {BROWSER_ONNX_MODELS.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.name}
                </option>
              ))}
            </select>
          </label>
          {selectedVoice && (
            <div className="studio-model-note">
              <strong>{selectedVoice.name}</strong>
              <span>{selectedVoice.credit}</span>
              <span>
                RVC v2 ONNX · {Math.round(selectedVoice.sampleRate / 1000)} kHz ·
                runs locally in browser
              </span>
              <a
                href={selectedVoice.modelUrl.split("/resolve/")[0]}
                target="_blank"
                rel="noreferrer"
              >
                Model source &amp; usage terms ↗
              </a>
            </div>
          )}
          <label className="studio-field studio-upload">
            2. Add a recording
            <input
              aria-label="Voice recording"
              type="file"
              accept="audio/*"
              onChange={(e) => setAudio(e.target.files?.[0])}
            />
            <span>
              {audio
                ? audio.name
                : "WAV, MP3, OGG or another supported audio file"}
            </span>
          </label>
          <label className="studio-field">
            Pitch adjustment{" "}
            <span>
              {pitch > 0 ? "+" : ""}
              {pitch} st
            </span>
            <input
              aria-label="Conversion pitch"
              type="range"
              min={-24}
              max={24}
              value={pitch}
              onChange={(e) => setPitch(Number(e.target.value))}
            />
          </label>
          <details className="studio-conversion-options">
            <summary>Model &amp; engine options</summary>
            <label className="studio-field">
              Voice engine
              <select
                aria-label="Voice engine"
                value={engine}
                onChange={(e) => setEngine(e.target.value as CommunityEngine)}
              >
                <option value="web-rvc">Web RVC · WebGPU / CPU</option>
                <option value="rvc-web-runtime">RVC Web Runtime · CPU</option>
              </select>
            </label>
            <label className="studio-field">
              Upload voice model
              <input
                aria-label="Voice model"
                type="file"
                accept={engine === "web-rvc" ? ".pth,.onnx,.zip" : ".pth,.onnx"}
                onChange={(e) => {
                  setModel(e.target.files?.[0]);
                  setCatalogId("");
                }}
              />
            </label>
            <label className="studio-field">
              ONNX sample rate
              <select
                aria-label="ONNX voice sample rate"
                value={modelSampleRate}
                onChange={(e) =>
                  setModelSampleRate(
                    Number(e.target.value) as 32000 | 40000 | 48000,
                  )
                }
              >
                {[32000, 40000, 48000].map((sr) => (
                  <option key={sr} value={sr}>
                    {sr} Hz
                  </option>
                ))}
              </select>
            </label>
            <label className="studio-field">
              Optional retrieval index
              <input
                aria-label="Optional retrieval index"
                type="file"
                accept=".index"
                onChange={(e) => setIndex(e.target.files?.[0])}
              />
            </label>
            {engine === "web-rvc" ? (
              <label className="studio-field">
                Shared model host
                <input
                  aria-label="Shared model host"
                  type="url"
                  value={base}
                  onChange={(e) => setBase(e.target.value)}
                />
              </label>
            ) : (
              <>
                <label className="studio-field">
                  ContentVec ONNX
                  <input
                    aria-label="ContentVec ONNX"
                    type="file"
                    accept=".onnx"
                    onChange={(e) => setContentVec(e.target.files?.[0])}
                  />
                </label>
                <label className="studio-field">
                  RMVPE ONNX
                  <input
                    aria-label="RMVPE ONNX"
                    type="file"
                    accept=".onnx"
                    onChange={(e) => setRmvpe(e.target.files?.[0])}
                  />
                </label>
                <p className="studio-footnote">
                  RVC Web Runtime needs compatible RVC v2 and helper models.
                </p>
              </>
            )}
          </details>
          <button
            className="studio-primary"
            type="button"
            disabled={
              (!model && !catalogId) ||
              !audio ||
              (engine === "rvc-web-runtime" && (!contentVec || !rmvpe))
            }
            onClick={() => void convert()}
          >
            {busy ? "Converting…" : "Convert recording"}
          </button>
        </fieldset>
        {busy && (
          <button
            className="studio-advanced-toggle"
            type="button"
            onClick={() => conversion.current?.abort()}
          >
            Cancel conversion
          </button>
        )}
        <p className="studio-footnote" role="status">
          {status}
        </p>
        {error && (
          <p className="studio-error" role="alert">
            {error}
          </p>
        )}
        {result && (
          <div className="studio-result">
            <span className="studio-eyebrow">YOUR CONVERTED VOICE</span>
            <audio controls src={result} />
            <a href={result} download="kagevox-voice.wav">
              Download WAV ↗
            </a>
          </div>
        )}
        <p className="studio-footnote">
          Models download on first use. Voice models are independent of your
          avatar.
        </p>
      </div>
    </details>
  );
}

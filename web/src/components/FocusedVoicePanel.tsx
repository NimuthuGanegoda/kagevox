import { useEffect, useRef, useState } from "react";
import { VOICE_PRESETS } from "../audio/dspCore";
import { formatDb, meterPercent, type VoiceStudioApi } from "../hooks/useVoiceStudio";
import { Oscilloscope } from "./Oscilloscope";
import { BROWSER_ONNX_MODELS } from "../audio/onnxRvcEngine";
import { CommunityRvcPanel } from "./CommunityRvcPanel";

interface Props {
  voice: VoiceStudioApi;
  advanced: React.ReactNode;
  forceOpenAdvancedSeq?: number;
}

/** The everyday workflow; experimental/native controls stay behind an explicit disclosure. */
export function FocusedVoicePanel({ voice, advanced, forceOpenAdvancedSeq = 0 }: Props) {
  const [tab, setTab] = useState<"live" | "clip">("live");
  const [preferredLiveMode, setPreferredLiveMode] = useState<"browser" | "onnx">("browser");
  const liveMode: "browser" | "onnx" =
    voice.mode === "onnx" || voice.mode === "browser"
      ? voice.mode
      : preferredLiveMode;
  const startPending = useRef(false);
  useEffect(() => {
    if (
      startPending.current &&
      voice.mode === liveMode &&
      voice.source === "mic"
    ) {
      startPending.current = false;
      void voice.handleToggleStart();
    }
  }, [voice, liveMode]);
  const [advancedState, setAdvancedState] = useState<{ open: boolean; seq: number }>({
    open: false,
    seq: 0,
  });
  const showAdvanced =
    forceOpenAdvancedSeq > advancedState.seq ? true : advancedState.open;
  const running =
    voice.telemetry.running || voice.clipPlaying || voice.onnxLiveStreaming;
  const neural = liveMode === "onnx";
  const presets = VOICE_PRESETS.filter((p) =>
    [
      "bypass",
      "natural-fem",
      "velvet-alto",
      "deep-baritone",
      "studio-clean",
    ].includes(p.id),
  );
  const available = presets.length
    ? presets
    : VOICE_PRESETS.filter((p) => !p.id.includes("anime")).slice(-5);
  return (
    <section className="studio-voice" aria-label="Voice studio">
      <header className="studio-panel-heading">
        <div>
          <span className="studio-eyebrow">VOICE ENGINE</span>
          <h2>Voice studio</h2>
        </div>
        <span className={`studio-status ${running ? "live" : ""}`}>
          {voice.onnxBusy ? "Preparing" : running ? "Live" : "Standby"}
        </span>
      </header>
      <div
        className="studio-mode-tabs"
        role="tablist"
        aria-label="Voice workflow"
      >
        <button
          role="tab"
          aria-selected={tab === "live"}
          onClick={() => setTab("live")}
        >
          Live voice
        </button>
        <button
          role="tab"
          aria-selected={tab === "clip"}
          onClick={() => setTab("clip")}
        >
          Recording tools
        </button>
      </div>
      {voice.errorMsg && (
        <p role="alert" className="studio-error">
          {voice.errorMsg}
          <button
            onClick={() => voice.setErrorMsg(null)}
            aria-label="Dismiss voice error"
          >
            ×
          </button>
        </p>
      )}
      <div className="studio-voice-body" hidden={tab !== "live"}>
        <div className="studio-signal-card" aria-label="Live audio signal">
          <div className="studio-signal-heading"><span>Audio signal</span><span>{running ? 'LIVE' : 'NO SIGNAL'}</span></div>
          <Oscilloscope inputAnalyser={voice.analysers.input} outputAnalyser={voice.analysers.output}
            running={running} bypass={voice.params.bypass} lowSpec={voice.lowSpecMode} />
          <div className="studio-signal-meters">
            {([['Input', voice.telemetry.inPeak], ['Output', voice.telemetry.outPeak]] as const).map(([label, peak]) => (
              <div key={label}><div className="studio-signal-heading"><span>{label}</span><span>{formatDb(running ? peak : 0)}</span></div>
                <div className="studio-signal-track"><span style={{ width: `${running ? meterPercent(peak) : 0}%` }} /></div>
              </div>
            ))}
          </div>
        </div>
        <label className="studio-field">
          Live processor
          <select
            aria-label="Live processor"
            value={liveMode}
            disabled={running || voice.onnxBusy}
            onChange={(event) => {
              const next = event.target.value as "browser" | "onnx";
              setPreferredLiveMode(next);
              voice.setMode(next);
            }}
          >
            <option value="browser">Microphone effects · Instant AudioWorklet</option>
            <option value="onnx">Neural voice · WebGPU / CPU (~234–414 MB first use)</option>
          </select>
        </label>
        {neural ? (
          <>
            <label className="studio-field">
              Voice model
              <select
                aria-label="Live voice model"
                value={voice.onnxCustomName ? "__custom" : voice.selectedOnnxId}
                disabled={running || voice.onnxBusy}
                onChange={(event) =>
                  event.target.value !== "__custom" &&
                  voice.selectOnnxModel(event.target.value)
                }
              >
                {voice.onnxCustomName && (
                  <option value="__custom">
                    Custom: {voice.onnxCustomName}
                  </option>
                )}
                {BROWSER_ONNX_MODELS.map((model) => (
                  <option key={model.id} value={model.id}>
                    {model.name} ·{" "}
                    {model.inferenceStatus === "smoke-tested"
                      ? "inference tested"
                      : "preview"}
                  </option>
                ))}
              </select>
            </label>
            <p className="studio-footnote">
              Voice names identify the source model, not the avatar. First use
              downloads ~234 MB on WebGPU or ~414 MB on CPU, cached in your browser. “Inference tested”
              means non-silent output was verified; perceived voice quality is
              not certified.
            </p>
            <label className="studio-field">
              Capture buffer
              <select
                aria-label="Neural capture buffer"
                value={voice.neuralBufferMs}
                disabled={running || voice.onnxBusy}
                onChange={(event) =>
                  voice.setNeuralBufferMs(Number(event.target.value))
                }
              >
                <option value={80}>80 ms · lower buffer</option>
                <option value={160}>160 ms · balanced</option>
                <option value={320}>320 ms · slower hardware</option>
              </select>
            </label>
            <details className="studio-conversion-options">
              <summary>Use local ONNX weights</summary>
              <label className="studio-field">
                Voice model
                <input
                  aria-label="Local live voice model"
                  type="file"
                  accept=".onnx"
                  disabled={running || voice.onnxBusy}
                  onChange={(event) =>
                    void voice.handleLoadLocalOnnxVoice(event)
                  }
                />
              </label>
              <label className="studio-field">
                ContentVec encoder
                <input
                  aria-label="Local ContentVec encoder"
                  type="file"
                  accept=".onnx"
                  disabled={running || voice.onnxBusy}
                  onChange={(event) =>
                    void voice.handleLoadLocalOnnxEncoder(event)
                  }
                />
              </label>
              {voice.onnxCustomName && (
                <p className="studio-footnote">
                  Loaded: {voice.onnxCustomName}
                </p>
              )}
            </details>
          </>
        ) : (
          <>
            {" "}
            <label className="studio-field">
              Voice effect
              <select
                aria-label="Voice effect"
                value={voice.activePresetId}
                onChange={(e) => {
                  voice.applyPreset(e.target.value);
                  voice.setInputVoiceProfile("manual");
                }}
              >
                {!available.some((p) => p.id === voice.activePresetId) && (
                  <option value={voice.activePresetId}>Current effect</option>
                )}
                {available.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name}
                  </option>
                ))}
              </select>
            </label>
          </>
        )}
        <label className="studio-field">
          Microphone
          <select
            aria-label="Microphone"
            value={voice.selectedMicId}
            onChange={(e) => voice.setSelectedMicId(e.target.value)}
          >
            <option value="">System default</option>
            {voice.mics
              .filter((m) => m.deviceId !== "")
              .map((m, i) => (
                <option key={m.deviceId} value={m.deviceId}>
                  {m.label || `Microphone ${i + 1}`}
                </option>
              ))}
          </select>
        </label>
        <label className="studio-field">
          Pitch{" "}
          <span>
            {(neural ? voice.onnxTune : voice.params.semitones) > 0 ? "+" : ""}
            {neural ? voice.onnxTune : voice.params.semitones} st
          </span>
          <input
            aria-label="Voice pitch"
            type="range"
            min={-12}
            max={12}
            step={0.5}
            value={neural ? voice.onnxTune : voice.params.semitones}
            onChange={(e) => {
              voice.setInputVoiceProfile("manual");
              if (neural) voice.setOnnxTune(Number(e.target.value));
              else
                voice.updateParams({
                  semitones: Number(e.target.value),
                  bypass: false,
                });
            }}
          />
        </label>
        <button
          className={`studio-primary ${running ? "stop" : ""}`}
          disabled={voice.onnxBusy}
          onClick={() => {
            if (running) {
              void voice.handleToggleStart();
              return;
            }
            if (voice.mode === liveMode && voice.source === "mic") {
              void voice.handleToggleStart();
              return;
            }
            startPending.current = true;
            voice.setMode(liveMode);
            voice.handleSourceSwitch("mic");
          }}
        >
          {voice.onnxBusy
            ? "Preparing voice model…"
            : running
              ? "Stop voice"
              : "Start microphone"}
        </button>
        {voice.onnxBusy && (
          <div className="studio-progress-card" role="status" aria-live="polite">
            <div className="studio-progress-top">
              <span>{voice.onnxProgress?.stage ?? "Preparing voice model…"}</span>
              <span className="mono">
                {voice.onnxProgress?.percent !== null &&
                voice.onnxProgress?.percent !== undefined
                  ? `${voice.onnxProgress.percent}%`
                  : "…"}
              </span>
            </div>
            <div className="studio-progress-track">
              <span
                className={
                  voice.onnxProgress?.percent === null ||
                  voice.onnxProgress?.percent === undefined
                    ? "indeterminate"
                    : ""
                }
                style={
                  voice.onnxProgress?.percent !== null &&
                  voice.onnxProgress?.percent !== undefined
                    ? { width: `${voice.onnxProgress.percent}%` }
                    : undefined
                }
              />
            </div>
            {voice.onnxProgress?.totalMb !== null &&
              voice.onnxProgress?.totalMb !== undefined && (
                <span className="studio-footnote">
                  {voice.onnxProgress.loadedMb.toFixed(1)} /{" "}
                  {voice.onnxProgress.totalMb.toFixed(0)} MB cached locally
                </span>
              )}
            <button
              type="button"
              className="studio-cancel-btn"
              onClick={voice.cancelNeuralPreparation}
            >
              Cancel preparation
            </button>
          </div>
        )}
        <label className="studio-check">
          <input
            type="checkbox"
            checked={voice.monitorEnabled}
            onChange={(e) => voice.setMonitor(e.target.checked)}
          />
          Hear my voice <span>Use headphones</span>
        </label>
        <p className="studio-footnote">
          {neural
            ? voice.onnxStatus
            : "Microphone effects change pitch and tone; they are not a trained voice model."}
        </p>
        {neural && voice.telemetry.neuralProcessingMs !== undefined && (
          <div className="studio-model-note">
            <span>
              Processing: {voice.telemetry.neuralProcessingMs} ms · Capture:{" "}
              {voice.telemetry.neuralBufferMs} ms
            </span>
            <span>
              Estimated pipeline delay: {voice.telemetry.latencyMs} ms
            </span>
            {voice.telemetry.neuralOverloaded && (
              <strong role="status">
                Processing cannot keep up. Try a smaller model or microphone
                effects.
              </strong>
            )}
          </div>
        )}
        {voice.telemetry.neuralError && (
          <p className="studio-error" role="alert">
            Neural stream stopped: {voice.telemetry.neuralError}
          </p>
        )}
        <details className="studio-routing-guide">
          <summary>Route audio to OBS or Discord</summary>
          <p className="studio-footnote">Your processed voice feeds avatar lip-sync and stage recording. To send it to another app, use a virtual-audio device on Windows, or share browser-tab audio. Selecting a microphone in Discord does not automatically route this output.</p>
        </details>
      </div>
      <div hidden={tab !== "clip"}>
        <CommunityRvcPanel open />
      </div>
      <button
        className="studio-advanced-toggle"
        aria-expanded={showAdvanced}
        onClick={() =>
          setAdvancedState({ open: !showAdvanced, seq: forceOpenAdvancedSeq })
        }
      >
        {showAdvanced
          ? "Hide advanced tools"
          : "Advanced voice tools · Haru-122B, Fish Speech & AI Server"}
        <span>{showAdvanced ? "−" : "+"}</span>
      </button>
      {showAdvanced && <div className="studio-advanced">{advanced}</div>}
    </section>
  );
}

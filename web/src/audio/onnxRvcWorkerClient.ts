import { proxy, wrap, type Remote } from "comlink";
import type { BrowserOnnxRvcEngine } from "./onnxRvcEngine";

type Progress = (loaded: number, total: number | null) => void;

/** Keep model downloads, WASM fallback and inference off the UI/capture thread. */
export class BrowserOnnxRvcWorkerClient {
  private worker = new Worker(new URL("./onnxRvc.worker.ts", import.meta.url), {
    type: "module",
    name: "live-neural-voice",
  });
  private remote: Remote<BrowserOnnxRvcEngine> = wrap(this.worker);
  private contentVec = false;
  private crepe = false;
  private modelKey = "";
  private modelInfo = { sampleRate: 40000, embChannels: 768, isHalf: false };
  private closed = false;
  private pending = new Set<(error: Error) => void>();

  constructor() {
    this.worker.onerror = (event) =>
      this.fail(new Error(event.message || "Neural voice worker failed."));
    this.worker.onmessageerror = () =>
      this.fail(new Error("Could not read neural voice worker output."));
  }
  private fail(error: Error): void {
    this.closed = true;
    this.worker.terminate();
    for (const reject of this.pending) reject(error);
    this.pending.clear();
  }
  private call<T>(operation: () => Promise<T>): Promise<T> {
    if (this.closed)
      return Promise.reject(
        new Error(
          "Neural voice worker is unavailable. Reload the studio to restart it.",
        ),
      );
    return new Promise((resolve, reject) => {
      const failed = (error: Error) => {
        this.pending.delete(failed);
        reject(error);
      };
      this.pending.add(failed);
      Promise.resolve().then(operation).then((value) => {
        this.pending.delete(failed);
        resolve(value);
      }, failed);
    });
  }
  setLowMemoryMode(enabled: boolean): void {
    // Configuration messages precede load/run messages on this worker's channel.
    void this.call(() => this.remote.setLowMemoryMode(enabled)).catch((error) =>
      this.fail(error),
    );
  }
  async ensureContentVec(
    source: string | ArrayBuffer,
    onProgress?: Progress,
  ): Promise<void> {
    if (this.contentVec && typeof source === "string") return;
    await this.call(() =>
      this.remote.ensureContentVec(
        source,
        onProgress ? proxy(onProgress) : undefined,
      ),
    );
    this.contentVec = true;
  }
  async ensureCrepe(
    source: string | ArrayBuffer,
    onProgress?: Progress,
  ): Promise<void> {
    if (this.crepe && typeof source === "string") return;
    await this.call(() =>
      this.remote.ensureCrepe(
        source,
        onProgress ? proxy(onProgress) : undefined,
      ),
    );
    this.crepe = true;
  }
  async ensureRvcModel(
    modelKey: string,
    source: string | string[] | ArrayBuffer,
    sampleRate = 40000,
    onProgress?: Progress,
  ) {
    if (this.modelKey === modelKey && !(source instanceof ArrayBuffer))
      return this.modelInfo;
    const info = await this.call(() =>
      this.remote.ensureRvcModel(
        modelKey,
        source,
        sampleRate,
        onProgress ? proxy(onProgress) : undefined,
      ),
    );
    this.modelKey = modelKey;
    this.modelInfo = info;
    return info;
  }
  hasContentVec(): boolean {
    return this.contentVec;
  }
  hasRvcModel(): boolean {
    return this.modelKey !== "";
  }
  getLoadedRvcKey(): string {
    return this.modelKey;
  }
  isRvcModelLoaded(key: string): boolean {
    return this.modelKey === key;
  }
  convertMonoAudio(
    samples: Float32Array,
    sampleRate: number,
    options: Parameters<BrowserOnnxRvcEngine["convertMonoAudio"]>[2],
  ) {
    const { onStage, ...rest } = options;
    return this.call(() =>
      this.remote.convertMonoAudio(samples, sampleRate, {
        ...rest,
        onStage: onStage ? proxy(onStage) : undefined,
      }),
    );
  }
  async dispose(): Promise<void> {
    this.contentVec = false;
    this.crepe = false;
    this.modelKey = "";
    this.fail(new Error("Neural voice worker stopped."));
  }
}

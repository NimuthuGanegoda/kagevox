import { proxy, wrap, type Remote } from "comlink";
import type { BrowserOnnxRvcEngine } from "./onnxRvcEngine";

type Progress = (loaded: number, total: number | null) => void;

/** Keep model downloads, WASM fallback and inference off the UI/capture thread. */
export class BrowserOnnxRvcWorkerClient {
  private worker!: Worker;
  private remote!: Remote<BrowserOnnxRvcEngine>;
  private contentVec = false;
  private crepe = false;
  private modelKey = "";
  private modelInfo = { sampleRate: 40000, embChannels: 768, isHalf: false };
  private lowMemoryMode = false;
  private forceWasm = false;
  private closed = false;
  private disposed = false;
  private pending = new Set<(error: Error) => void>();

  constructor(forceWasm = false) {
    this.forceWasm = forceWasm;
    this.spawnWorker();
  }

  private spawnWorker(): void {
    const worker = new Worker(new URL("./onnxRvc.worker.ts", import.meta.url), {
      type: "module",
      name: "live-neural-voice",
    });
    worker.onerror = (event) => {
      if (worker !== this.worker) return;
      this.fail(new Error(event.message || "Neural voice worker failed."));
    };
    worker.onmessageerror = () => {
      if (worker !== this.worker) return;
      this.fail(new Error("Could not read neural voice worker output."));
    };
    this.worker = worker;
    this.remote = wrap(worker);
    this.closed = false;
    this.contentVec = false;
    this.crepe = false;
    this.modelKey = "";
    if (this.forceWasm) {
      void this.call(() => this.remote.setForceWasm(true)).catch((error) =>
        this.fail(error),
      );
    }
  }

  private fail(error: Error): void {
    this.closed = true;
    this.contentVec = false;
    this.crepe = false;
    this.modelKey = "";
    this.worker.terminate();
    for (const reject of this.pending) reject(error);
    this.pending.clear();
  }

  private ensureWorker(): void {
    if (this.disposed) return;
    if (!this.closed) return;
    this.spawnWorker();
    if (this.lowMemoryMode) {
      void this.remote.setLowMemoryMode(true).catch(() => {});
    }
  }

  private call<T>(operation: () => Promise<T>): Promise<T> {
    if (this.disposed) {
      return Promise.reject(
        new Error(
          "Neural voice worker has been stopped.",
        ),
      );
    }
    this.ensureWorker();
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
    this.lowMemoryMode = enabled;
    if (this.disposed || this.closed) return;
    // Configuration messages precede load/run messages on this worker's channel.
    void this.call(() => this.remote.setLowMemoryMode(enabled)).catch((error) =>
      this.fail(error),
    );
  }
  async ensureContentVec(
    source: string | ArrayBuffer,
    onProgress?: Progress,
  ): Promise<void> {
    if (!this.closed && this.contentVec && typeof source === "string") return;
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
    if (!this.closed && this.crepe && typeof source === "string") return;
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
    if (!this.closed && this.modelKey === modelKey && !(source instanceof ArrayBuffer))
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
    return !this.closed && this.contentVec;
  }
  hasRvcModel(): boolean {
    return !this.closed && this.modelKey !== "";
  }
  getLoadedRvcKey(): string {
    return this.closed ? "" : this.modelKey;
  }
  isRvcModelLoaded(key: string): boolean {
    return !this.closed && this.modelKey === key;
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
    this.disposed = true;
    this.fail(new Error("Neural voice worker stopped."));
  }
}

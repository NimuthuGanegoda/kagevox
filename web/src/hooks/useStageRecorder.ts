import { useCallback, useEffect, useRef, useState } from 'react';

export interface StageRecordingOptions {
  fps?: number;
  ownsAudioStream?: boolean;
}

export interface StageRecorderState {
  isRecording: boolean;
  hasAudio: boolean;
  durationSec: number;
  error: string | null;
  supported: boolean;
  startRecording: (
    canvas: HTMLCanvasElement | null,
    audioStream?: MediaStream | null,
    options?: StageRecordingOptions,
  ) => void;
  stopRecording: () => void;
}

function pickSupportedMimeType(hasAudio: boolean): string {
  if (typeof MediaRecorder === 'undefined' || typeof MediaRecorder.isTypeSupported !== 'function') {
    return '';
  }
  // Prefer VP8 over VP9 for real-time capture: VP8 uses far less CPU/GPU so webcam
  // face tracking and WebGL avatar rendering stay responsive while recording.
  const candidates = hasAudio
    ? [
        'video/webm;codecs=vp8,opus',
        'video/webm;codecs=vp9,opus',
        'video/webm',
      ]
    : ['video/webm;codecs=vp8', 'video/webm;codecs=vp9', 'video/webm'];
  return candidates.find((mime) => MediaRecorder.isTypeSupported(mime)) ?? '';
}

/**
 * Records the live VTuber stage canvas (plus processed voice or microphone audio)
 * directly to a downloadable WebM clip via MediaRecorder.
 */
export function useStageRecorder(): StageRecorderState {
  const [isRecording, setIsRecording] = useState(false);
  const [hasAudio, setHasAudio] = useState(false);
  const [durationSec, setDurationSec] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const recorderRef = useRef<MediaRecorder | null>(null);
  const ownedAudioRef = useRef<MediaStream | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<number | null>(null);
  const startedAtRef = useRef(0);

  const supported =
    typeof window !== 'undefined' &&
    typeof MediaRecorder !== 'undefined' &&
    typeof HTMLCanvasElement !== 'undefined' &&
    typeof HTMLCanvasElement.prototype.captureStream === 'function';

  const clearTimer = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const releaseOwnedAudio = useCallback(() => {
    if (ownedAudioRef.current) {
      ownedAudioRef.current.getTracks().forEach((t) => t.stop());
      ownedAudioRef.current = null;
    }
  }, []);

  const stopRecording = useCallback(() => {
    clearTimer();
    const rec = recorderRef.current;
    if (rec && rec.state !== 'inactive') {
      rec.stop();
    } else {
      releaseOwnedAudio();
    }
    setIsRecording(false);
    setHasAudio(false);
  }, [clearTimer, releaseOwnedAudio]);

  const startRecording = useCallback(
    (
      canvas: HTMLCanvasElement | null,
      audioStream?: MediaStream | null,
      options?: StageRecordingOptions,
    ) => {
      if (!supported) {
        if (options?.ownsAudioStream) {
          audioStream?.getTracks().forEach((t) => t.stop());
        }
        setError('Video recording is not supported in this browser.');
        return;
      }
      if (!canvas) {
        if (options?.ownsAudioStream) {
          audioStream?.getTracks().forEach((t) => t.stop());
        }
        setError('Stage canvas is not ready yet.');
        return;
      }
      releaseOwnedAudio();
      setError(null);
      try {
        const fps = Math.max(15, Math.min(30, options?.fps ?? 24));
        const videoStream = canvas.captureStream(fps);
        const tracks: MediaStreamTrack[] = [...videoStream.getVideoTracks()];
        const liveAudioTracks = audioStream
          ? audioStream.getAudioTracks().filter((track) => track.readyState === 'live')
          : [];
        for (const track of liveAudioTracks) {
          tracks.push(track);
        }
        if (options?.ownsAudioStream && audioStream) {
          ownedAudioRef.current = audioStream;
        }
        const combined = new MediaStream(tracks);
        const recordingHasAudio = liveAudioTracks.length > 0;
        const mimeType = pickSupportedMimeType(recordingHasAudio);
        const recorderOptions: MediaRecorderOptions = {
          videoBitsPerSecond: 2_500_000,
          ...(recordingHasAudio ? { audioBitsPerSecond: 128_000 } : {}),
          ...(mimeType ? { mimeType } : {}),
        };
        const recorder = new MediaRecorder(combined, recorderOptions);

        chunksRef.current = [];
        recorder.ondataavailable = (ev) => {
          if (ev.data && ev.data.size > 0) {
            chunksRef.current.push(ev.data);
          }
        };
        recorder.onstop = () => {
          clearTimer();
          setIsRecording(false);
          setHasAudio(false);
          const blob = new Blob(chunksRef.current, { type: mimeType || 'video/webm' });
          chunksRef.current = [];
          if (blob.size > 0) {
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `kagevox-clip-${Date.now()}.webm`;
            a.click();
            window.setTimeout(() => URL.revokeObjectURL(url), 5000);
          }
          videoStream.getTracks().forEach((t) => t.stop());
          releaseOwnedAudio();
        };
        recorder.onerror = () => {
          clearTimer();
          setIsRecording(false);
          setHasAudio(false);
          videoStream.getTracks().forEach((t) => t.stop());
          releaseOwnedAudio();
          setError('Recording interrupted by browser encoder.');
        };

        recorderRef.current = recorder;
        recorder.start(250);
        startedAtRef.current = Date.now();
        setDurationSec(0);
        setHasAudio(recordingHasAudio);
        setIsRecording(true);
        timerRef.current = window.setInterval(() => {
          setDurationSec(Math.floor((Date.now() - startedAtRef.current) / 1000));
        }, 500);
      } catch (err) {
        clearTimer();
        releaseOwnedAudio();
        setIsRecording(false);
        setHasAudio(false);
        setError(err instanceof Error ? err.message : String(err));
      }
    },
    [supported, clearTimer, releaseOwnedAudio],
  );

  useEffect(() => {
    return () => {
      clearTimer();
      if (recorderRef.current && recorderRef.current.state !== 'inactive') {
        recorderRef.current.stop();
      }
      releaseOwnedAudio();
    };
  }, [clearTimer, releaseOwnedAudio]);

  return {
    isRecording,
    hasAudio,
    durationSec,
    error,
    supported,
    startRecording,
    stopRecording,
  };
}

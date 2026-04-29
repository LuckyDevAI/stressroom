import { useEffect, useRef, useState } from "react";

/**
 * Live microphone audio-level meter.
 * Renders 12 bars whose height reflects the current input volume.
 * Mounts the AudioContext only while `active` is true.
 */
const BARS = 12;

export default function MicLevelMeter({ active }: { active: boolean }) {
  const [levels, setLevels] = useState<number[]>(() => Array(BARS).fill(0));
  const rafRef = useRef<number | null>(null);
  const ctxRef = useRef<AudioContext | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  useEffect(() => {
    if (!active) return;
    let cancelled = false;

    (async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        if (cancelled) {
          stream.getTracks().forEach((t) => t.stop());
          return;
        }
        streamRef.current = stream;
        const AC: typeof AudioContext =
          (window as any).AudioContext || (window as any).webkitAudioContext;
        const ctx = new AC();
        ctxRef.current = ctx;
        const source = ctx.createMediaStreamSource(stream);
        const analyser = ctx.createAnalyser();
        analyser.fftSize = 64;
        analyser.smoothingTimeConstant = 0.7;
        source.connect(analyser);

        const data = new Uint8Array(analyser.frequencyBinCount);

        const tick = () => {
          analyser.getByteFrequencyData(data);
          // Bucket the frequency bins into BARS groups
          const next: number[] = new Array(BARS).fill(0);
          const step = Math.floor(data.length / BARS) || 1;
          for (let i = 0; i < BARS; i++) {
            let sum = 0;
            for (let j = 0; j < step; j++) sum += data[i * step + j] ?? 0;
            next[i] = Math.min(1, sum / step / 180); // normalize to 0..1
          }
          setLevels(next);
          rafRef.current = requestAnimationFrame(tick);
        };
        tick();
      } catch {
        // mic permission denied or unavailable — silently no-op
      }
    })();

    return () => {
      cancelled = true;
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
      streamRef.current?.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
      ctxRef.current?.close().catch(() => {});
      ctxRef.current = null;
      setLevels(Array(BARS).fill(0));
    };
  }, [active]);

  if (!active) return null;

  const peak = Math.max(...levels);

  return (
    <div
      className="flex h-6 items-end gap-[3px] rounded-full border border-primary/40 bg-background/60 px-2 py-1"
      aria-label="Microphone level"
      role="meter"
      aria-valuemin={0}
      aria-valuemax={1}
      aria-valuenow={Math.round(peak * 100) / 100}
    >
      {levels.map((v, i) => {
        const h = Math.max(8, Math.round(v * 100));
        const hot = v > 0.6;
        return (
          <span
            key={i}
            className={`w-[3px] rounded-sm transition-[height,background-color] duration-75 ${
              hot ? "bg-chaos" : v > 0.15 ? "bg-primary" : "bg-primary/30"
            }`}
            style={{ height: `${h}%` }}
          />
        );
      })}
    </div>
  );
}
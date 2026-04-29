import { Gauge } from "lucide-react";

interface Props {
  value: number;
  onChange: (n: number) => void;
  label: string;
  hints: [string, string];
}

const COLORS = ["#1aa3ff", "#22c55e", "#84cc16", "#facc15", "#fbbf24", "#fb923c", "#f97316", "#ef4444", "#dc2626", "#b91c1c"];

const IntensitySlider = ({ value, onChange, label, hints }: Props) => {
  const pct = ((value - 1) / 9) * 100;
  const accent = COLORS[Math.min(value, 10) - 1];

  return (
    <div className="rounded-2xl border-2 border-border bg-background/40 p-4 md:p-5">
      <div className="mb-3 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Gauge className="h-4 w-4" style={{ color: accent }} />
          <p className="font-display text-xs font-bold uppercase tracking-widest text-muted-foreground">{label}</p>
        </div>
        <div
          className="grid h-9 min-w-[2.5rem] place-items-center rounded-lg px-2 font-display text-lg font-extrabold text-primary-foreground transition-colors"
          style={{ backgroundColor: accent, boxShadow: `0 0 20px ${accent}80` }}
        >
          {value}
        </div>
      </div>

      <div className="relative h-3 w-full rounded-full bg-muted/60">
        <div
          className="absolute inset-y-0 left-0 rounded-full transition-all"
          style={{
            width: `${pct}%`,
            background: "linear-gradient(90deg,#1aa3ff,#22c55e,#facc15,#f97316,#dc2626)",
            boxShadow: `0 0 16px ${accent}80`,
          }}
        />
        <input
          type="range"
          min={1}
          max={10}
          step={1}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="absolute inset-0 w-full cursor-pointer opacity-0"
          aria-label={label}
        />
        <div
          className="pointer-events-none absolute top-1/2 h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-background transition-all"
          style={{ left: `${pct}%`, backgroundColor: accent, boxShadow: `0 0 14px ${accent}` }}
        />
      </div>

      <div className="mt-2 flex justify-between text-[11px] text-muted-foreground">
        <span>1 · {hints[0]}</span>
        <span>10 · {hints[1]}</span>
      </div>
    </div>
  );
};

export default IntensitySlider;

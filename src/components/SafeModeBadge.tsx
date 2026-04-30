import { Shield, ShieldOff } from "lucide-react";
import { useSafeMode } from "@/hooks/useSafeMode";

/**
 * Compact toggle that lets the user enable a softer experience:
 * - Skips the most violent destruction animations
 * - Reduces TTS aggressiveness (handled at call sites that read safeMode)
 * Exposed in the header so reviewers and users see content controls clearly.
 */
const SafeModeBadge = () => {
  const { safeMode, toggle } = useSafeMode();
  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={safeMode}
      title={safeMode ? "Safe Mode attivo" : "Safe Mode disattivo"}
      className={`flex items-center gap-2 rounded-full border px-3 py-2 text-xs font-display font-bold uppercase tracking-widest backdrop-blur transition-colors ${
        safeMode
          ? "border-emerald-500/50 bg-emerald-500/10 text-emerald-400 hover:border-emerald-500"
          : "border-border bg-card/60 text-muted-foreground hover:border-primary/50"
      }`}
    >
      {safeMode ? <Shield className="h-3.5 w-3.5" /> : <ShieldOff className="h-3.5 w-3.5" />}
      Safe
    </button>
  );
};

export default SafeModeBadge;
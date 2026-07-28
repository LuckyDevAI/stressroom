import { Volume2, VolumeX, Mic, MicOff, Flame } from "lucide-react";
import { cn } from "@/lib/utils";

interface QuickActionPillProps {
  ttsEnabled?: boolean;
  isListening?: boolean;
  onTtsToggle?: () => void;
  onMicToggle?: () => void;
  onDestroy?: () => void;
}

const QuickActionPill = ({
  ttsEnabled = false,
  isListening = false,
  onTtsToggle,
  onMicToggle,
  onDestroy,
}: QuickActionPillProps) => (
  <div className="fixed bottom-[5.5rem] left-1/2 z-50 -translate-x-1/2 lg:hidden">
    <div className="flex items-center gap-1.5 rounded-full border border-border/60 bg-card/95 p-1.5 shadow-[0_12px_40px_-10px_rgba(0,0,0,0.6),0_0_0_1px_rgba(255,255,255,0.06)] backdrop-blur-xl">
      <button
        type="button"
        onClick={onTtsToggle}
        aria-label={ttsEnabled ? "Disattiva voce" : "Attiva voce"}
        title={ttsEnabled ? "TTS ON" : "TTS OFF"}
        className={cn(
          "grid h-11 w-11 place-items-center rounded-full transition-all duration-200 hover:scale-105 active:scale-95",
          ttsEnabled
            ? "bg-primary/20 text-primary shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]"
            : "bg-muted/40 text-muted-foreground hover:bg-muted/60 hover:text-foreground"
        )}
      >
        {ttsEnabled ? <Volume2 className="h-5 w-5" /> : <VolumeX className="h-5 w-5" />}
      </button>

      <button
        type="button"
        onClick={onMicToggle}
        aria-label={isListening ? "Ferma microfono" : "Avvia microfono"}
        className={cn(
          "grid h-11 w-11 place-items-center rounded-full transition-all duration-200 hover:scale-105 active:scale-95",
          isListening
            ? "bg-primary/20 text-primary animate-pulse shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]"
            : "bg-muted/40 text-muted-foreground hover:bg-muted/60 hover:text-foreground"
        )}
      >
        {isListening ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
      </button>

      <button
        type="button"
        onClick={onDestroy}
        aria-label="Distruggi"
        className="grid h-11 w-11 place-items-center rounded-full bg-chaos text-primary-foreground shadow-chaos transition-all duration-200 hover:scale-105 hover:brightness-110 active:scale-95"
      >
        <Flame className="h-5 w-5" />
      </button>
    </div>
  </div>
);

export default QuickActionPill;

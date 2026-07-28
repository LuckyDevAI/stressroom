import { useState } from "react";
import { Home, MessageCircle, User, Share2, Volume2, VolumeX, Mic, MicOff, Flame, Type } from "lucide-react";
import { cn } from "@/lib/utils";

export type FooterTab = "home" | "chat" | "profile" | "share";

interface MobileFooterProps {
  activeTab?: FooterTab;
  ttsEnabled?: boolean;
  isListening?: boolean;
  onHome?: () => void;
  onChat?: () => void;
  onProfile?: () => void;
  onShare?: () => void;
  onTtsToggle?: () => void;
  onMicToggle?: () => void;
  onDestroy?: () => void;
}

const MobileFooter = ({
  activeTab = "home",
  ttsEnabled = false,
  isListening = false,
  onHome,
  onChat,
  onProfile,
  onShare,
  onTtsToggle,
  onMicToggle,
  onDestroy,
}: MobileFooterProps) => {
  const [active, setActive] = useState<FooterTab>(activeTab);

  const handleTab = (tab: FooterTab, handler?: () => void) => {
    setActive(tab);
    handler?.();
  };

  const tabClass = (tab: FooterTab) =>
    cn(
      "flex flex-col items-center justify-center gap-1 min-w-[64px] py-2 rounded-2xl transition-all duration-200",
      active === tab
        ? "text-primary bg-primary/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
        : "text-muted-foreground hover:text-foreground hover:bg-white/5"
    );

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 px-4 pb-3 pt-8 sm:px-6 lg:hidden">
      <nav className="relative flex items-center justify-between rounded-[2rem] border border-border/60 bg-card/85 backdrop-blur-xl px-2 py-2 shadow-[0_12px_40px_-12px_rgba(0,0,0,0.5),0_0_0_1px_rgba(255,255,255,0.04)]">
        {/* Left tabs */}
        <div className="flex flex-1 items-center justify-evenly">
          <button
            type="button"
            onClick={() => handleTab("home", onHome)}
            className={tabClass("home")}
            aria-label="Home"
          >
            <Home className="h-6 w-6" strokeWidth={2.2} />
            <span className="font-display text-[10px] font-bold tracking-wide uppercase">Home</span>
          </button>

          <button
            type="button"
            onClick={() => handleTab("chat", onChat)}
            className={tabClass("chat")}
            aria-label="Chat"
          >
            <MessageCircle className="h-6 w-6" strokeWidth={2.2} />
            <span className="font-display text-[10px] font-bold tracking-wide uppercase">Chat</span>
          </button>
        </div>

        {/* Central floating pill — quick actions */}
        <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2">
          <div className="flex items-center gap-1 rounded-full border border-border/60 bg-card/95 p-1.5 shadow-[0_12px_40px_-10px_rgba(0,0,0,0.6),0_0_0_1px_rgba(255,255,255,0.06)] backdrop-blur-xl">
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

        {/* Right tabs */}
        <div className="flex flex-1 items-center justify-evenly">
          <button
            type="button"
            onClick={() => handleTab("profile", onProfile)}
            className={tabClass("profile")}
            aria-label="Profilo"
          >
            <User className="h-6 w-6" strokeWidth={2.2} />
            <span className="font-display text-[10px] font-bold tracking-wide uppercase">Profilo</span>
          </button>

          <button
            type="button"
            onClick={() => handleTab("share", onShare)}
            className={tabClass("share")}
            aria-label="Condividi"
          >
            <Share2 className="h-6 w-6" strokeWidth={2.2} />
            <span className="font-display text-[10px] font-bold tracking-wide uppercase">Condividi</span>
          </button>
        </div>
      </nav>
    </div>
  );
};

export default MobileFooter;

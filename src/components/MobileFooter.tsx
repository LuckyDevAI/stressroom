import { useState } from "react";
import { Home, MessageCircle, User, Share2 } from "lucide-react";
import { cn } from "@/lib/utils";

export type FooterTab = "home" | "chat" | "profile" | "share";

interface MobileFooterProps {
  activeTab?: FooterTab;
  onHome?: () => void;
  onChat?: () => void;
  onProfile?: () => void;
  onShare?: () => void;
}

const MobileFooter = ({
  activeTab = "home",
  onHome,
  onChat,
  onProfile,
  onShare,
}: MobileFooterProps) => {
  const [active, setActive] = useState<FooterTab>(activeTab);

  const handleTab = (tab: FooterTab, handler?: () => void) => {
    setActive(tab);
    handler?.();
  };

  const tabClass = (tab: FooterTab) =>
    cn(
      "flex flex-col items-center justify-center gap-1 min-w-[56px] py-2 rounded-2xl transition-all duration-200",
      active === tab
        ? "text-primary bg-primary/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
        : "text-muted-foreground hover:text-foreground hover:bg-white/5"
    );

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 px-4 pb-5 pt-3 sm:px-6 lg:hidden">
      <nav className="relative flex items-center justify-between rounded-[2rem] border border-border/60 bg-card/85 backdrop-blur-xl px-3 py-3 shadow-[0_12px_40px_-12px_rgba(0,0,0,0.5),0_0_0_1px_rgba(255,255,255,0.04)]">
        <div className="flex flex-1 items-center justify-around">
          <button
            type="button"
            onClick={() => handleTab("home", onHome)}
            className={tabClass("home")}
            aria-label="Home"
          >
            <Home className="h-5 w-5" strokeWidth={2.2} />
            <span className="font-display text-[10px] font-bold tracking-wide uppercase">Home</span>
          </button>

          <button
            type="button"
            onClick={() => handleTab("chat", onChat)}
            className={tabClass("chat")}
            aria-label="Chat"
          >
            <MessageCircle className="h-5 w-5" strokeWidth={2.2} />
            <span className="font-display text-[10px] font-bold tracking-wide uppercase">Chat</span>
          </button>
        </div>

        <div className="flex flex-1 items-center justify-around">
          <button
            type="button"
            onClick={() => handleTab("profile", onProfile)}
            className={tabClass("profile")}
            aria-label="Profilo"
          >
            <User className="h-5 w-5" strokeWidth={2.2} />
            <span className="font-display text-[10px] font-bold tracking-wide uppercase">Profilo</span>
          </button>

          <button
            type="button"
            onClick={() => handleTab("share", onShare)}
            className={tabClass("share")}
            aria-label="Condividi"
          >
            <Share2 className="h-5 w-5" strokeWidth={2.2} />
            <span className="font-display text-[10px] font-bold tracking-wide uppercase">Condividi</span>
          </button>
        </div>
      </nav>
    </div>
  );
};

export default MobileFooter;

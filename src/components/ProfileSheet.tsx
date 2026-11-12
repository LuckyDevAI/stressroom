import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { CreditCard, Loader2, LogOut, Shield, X } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { usePlan } from "@/hooks/usePlan";
import { useIsAdmin } from "@/hooks/useIsAdmin";
import { useStripeCheckout } from "@/hooks/useStripeCheckout";
import {
  ANNUAL_PRICE_ID,
  getStripeEnvironment,
  isPaymentsConfigured,
} from "@/lib/stripe";
import { PaymentTestModeBanner } from "@/components/PaymentTestModeBanner";
import { supabase } from "@/integrations/supabase/client";
import { getProfileText, LangCode } from "@/lib/i18n";

interface Props {
  open: boolean;
  onClose: () => void;
  lang: LangCode;
}

const ProfileSheet = ({ open, onClose, lang }: Props) => {
  const t = getProfileText(lang);
  const navigate = useNavigate();
  const { user, signOut } = useAuth();
  const { status, daysLeft } = usePlan();
  const { isAdmin } = useIsAdmin();
  const { openCheckout, closeCheckout, isOpen, checkoutElement } = useStripeCheckout();
  const [portalBusy, setPortalBusy] = useState(false);

  const startCheckout = () => {
    if (!isPaymentsConfigured()) {
      toast.error(t.portalError);
      return;
    }
    openCheckout({
      priceId: ANNUAL_PRICE_ID,
      quantity: 1,
      customerEmail: user?.email ?? undefined,
      userId: user?.id,
      returnUrl: `${window.location.origin}/checkout/return?session_id={CHECKOUT_SESSION_ID}`,
    });
  };

  const openPortal = async () => {
    if (!isPaymentsConfigured()) {
      toast.error(t.portalError);
      return;
    }
    setPortalBusy(true);
    try {
      const { data, error } = await supabase.functions.invoke("create-portal-session", {
        body: {
          environment: getStripeEnvironment(),
          returnUrl: window.location.origin,
        },
      });
      if (error) throw error;
      const url = (data as { url?: string } | null)?.url;
      if (!url) throw new Error("missing portal url");
      window.open(url, "_blank", "noopener,noreferrer");
    } catch {
      toast.error(t.portalError);
    } finally {
      setPortalBusy(false);
    }
  };

  const handleSignOut = async () => {
    onClose();
    await signOut();
  };

  const planLabel =
    status === "lifetime"
      ? t.active
      : status === "expired"
        ? t.expired
        : status === "trial"
          ? `${t.trial} · ${daysLeft} ${t.days}`
          : "—";

  return (
    <Sheet open={open} onOpenChange={(next) => { if (!next) onClose(); }}>
      <SheetContent
        side="right"
        className="flex w-full flex-col gap-0 p-6 sm:max-w-sm"
      >
        <SheetHeader className="text-left sm:text-left">
          <SheetTitle className="font-display text-2xl font-extrabold uppercase tracking-tight">
            {t.title}
          </SheetTitle>
          <SheetDescription className="truncate">{user?.email ?? "—"}</SheetDescription>
        </SheetHeader>

        <div className="mt-6 rounded-2xl border border-border bg-card p-4 text-center">
          <div className="font-display text-sm font-bold uppercase tracking-wide">
            {status === "lifetime" && "✓ "}
            {planLabel}
          </div>
        </div>

        <div className="mt-6 space-y-3">
          {status === "lifetime" ? (
            <Button
              className="h-12 w-full"
              variant="outline"
              onClick={openPortal}
              disabled={portalBusy}
            >
              {portalBusy
                ? <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                : <CreditCard className="mr-2 h-4 w-4" />}
              {t.manage}
            </Button>
          ) : (
            <Button className="h-12 w-full" onClick={startCheckout}>
              <CreditCard className="mr-2 h-4 w-4" />
              {t.subscribe}
            </Button>
          )}

          {isAdmin && (
            <Button
              className="h-12 w-full"
              variant="outline"
              onClick={() => { onClose(); navigate("/admin"); }}
            >
              <Shield className="mr-2 h-4 w-4" />
              {t.admin}
            </Button>
          )}

          <Button className="h-12 w-full" variant="ghost" onClick={handleSignOut}>
            <LogOut className="mr-2 h-4 w-4" />
            {t.signOut}
          </Button>
        </div>

        <div className="mt-auto pt-8 text-center text-[11px] text-muted-foreground/70">
          © 2026-2030 Stress Room
        </div>
      </SheetContent>

      {isOpen && (
        <div className="fixed inset-0 z-[60] overflow-y-auto bg-background/95 p-4 backdrop-blur">
          <div className="mx-auto max-w-2xl py-6">
            <div className="mb-2 flex justify-end">
              <Button variant="ghost" size="sm" onClick={closeCheckout}>
                <X className="mr-1 h-4 w-4" />
                {t.close}
              </Button>
            </div>
            <PaymentTestModeBanner />
            {checkoutElement}
          </div>
        </div>
      )}
    </Sheet>
  );
};

export default ProfileSheet;

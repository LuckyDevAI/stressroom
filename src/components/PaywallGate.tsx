import { ReactNode } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { usePlan } from "@/hooks/usePlan";
import { useIsAdmin } from "@/hooks/useIsAdmin";
import { Button } from "@/components/ui/button";
import { Loader2, Lock, X } from "lucide-react";
import { toast } from "sonner";
import { useStripeCheckout } from "@/hooks/useStripeCheckout";
import { ANNUAL_PRICE_ID, isPaymentsConfigured } from "@/lib/stripe";
import { PaymentTestModeBanner } from "@/components/PaymentTestModeBanner";
import logoFist from "@/assets/icon-angry-3.png";
import logoSkull from "@/assets/icon-angry-1.png";

interface Props {
  children: ReactNode;
}

const PaywallGate = ({ children }: Props) => {
  const navigate = useNavigate();
  const { session, user, loading: authLoading, signOut } = useAuth();
  const { status, daysLeft, loading: planLoading } = usePlan();
  const { isAdmin, loading: adminLoading } = useIsAdmin();
  const { openCheckout, closeCheckout, isOpen, checkoutElement } = useStripeCheckout();

  const startCheckout = () => {
    if (!isPaymentsConfigured()) {
      toast.error("I pagamenti non sono ancora attivi su questa versione.");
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

  const checkoutOverlay = isOpen
    ? (
      <div className="fixed inset-0 z-50 overflow-y-auto bg-background/95 backdrop-blur p-4">
        <div className="max-w-2xl mx-auto py-6">
          <div className="flex justify-end mb-2">
            <Button variant="ghost" size="sm" onClick={closeCheckout}>
              <X className="w-4 h-4 mr-1" /> Chiudi
            </Button>
          </div>
          <PaymentTestModeBanner />
          {checkoutElement}
        </div>
      </div>
    )
    : null;

  if (authLoading || (session && (planLoading || adminLoading))) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="w-8 h-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (!session) {
    return (
      <main className="min-h-screen flex items-center justify-center px-4 bg-background">
        <div className="max-w-md text-center space-y-6">
          <Lock className="w-12 h-12 mx-auto text-muted-foreground" />
          <h1 className="text-3xl font-black">Accedi per continuare</h1>
          <p className="text-muted-foreground">
            Crea un account gratuito e ottieni <strong>10 giorni di prova</strong>.
            Poi continua con l'abbonamento annuale a <strong>€10,90</strong> (salvo disdetta).
          </p>
          <Button size="lg" className="w-full h-12" onClick={() => navigate("/auth")}>
            Inizia gratis
          </Button>
        </div>
      </main>
    );
  }

  if (status === "expired" && !isAdmin) {
    return (
      <>
      <main className="min-h-screen flex items-center justify-center px-4 bg-background">
        <div className="max-w-lg w-full text-center space-y-6 p-8 rounded-2xl border border-border bg-card">
          <img
            src={logoFist}
            alt="Stress Room - pugno che sfonda il vetro"
            className="w-28 h-28 mx-auto rounded-2xl"
            loading="lazy"
          />
          <h1 className="text-4xl font-black" style={{ color: "rgb(255, 5, 3)" }}>La tua prova è finita</h1>
          <p className="text-muted-foreground text-lg">
            Hai bisogno di sfogarti? Attiva <strong>STRESS ROOM</strong> per un anno intero.
          </p>
          <div className="py-6 border-y border-border">
            <div className="text-5xl font-black">€10,90<span className="text-xl font-bold">/anno</span></div>
            <div className="text-sm text-muted-foreground mt-1">abbonamento annuale · disdici quando vuoi</div>
          </div>
          <ul className="text-left space-y-2 text-sm text-muted-foreground">
            <li>✓ Distruzione illimitata dei tuoi sfoghi</li>
            <li>✓ Tutte le animazioni e modalità</li>
            <li>✓ Funziona su Windows, macOS e web</li>
            <li>✓ Meno di 1€ al mese, rinnovo annuale</li>
          </ul>
          <Button
            size="lg"
            className="w-full h-14 text-lg font-bold"
            onClick={startCheckout}
          >
            Abbonati · €10,90/anno
          </Button>
          <img
            src={logoSkull}
            alt="Stress Room - teschio in fiamme"
            className="w-24 h-24 mx-auto rounded-2xl"
            loading="lazy"
          />
          <button onClick={signOut} className="text-xs text-muted-foreground underline">
            Esci
          </button>
        </div>
      </main>
      {checkoutOverlay}
      </>
    );
  }

  // status === "trial" or "lifetime" → render app with banner
  return (
    <>
      {status === "trial" && !isAdmin && (
        <div className="bg-primary/10 border-b border-primary/20 px-4 py-2 text-center text-sm">
          <span className="font-medium">
            ⏳ Prova gratuita · {daysLeft} {daysLeft === 1 ? "giorno" : "giorni"} rimanenti
          </span>
          <button
            onClick={startCheckout}
            className="ml-3 underline hover:no-underline font-semibold"
          >
            Abbonati €10,90/anno
          </button>
        </div>
      )}
      {children}
      {checkoutOverlay}
    </>
  );
};

export default PaywallGate;
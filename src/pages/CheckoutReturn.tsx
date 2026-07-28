import { useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { CheckCircle2, AlertCircle } from "lucide-react";
import { usePlan } from "@/hooks/usePlan";

const CheckoutReturn = () => {
  const [searchParams] = useSearchParams();
  const sessionId = searchParams.get("session_id");
  const { refresh } = usePlan();

  useEffect(() => {
    const timers = [1000, 4000, 9000].map((ms) => setTimeout(() => refresh(), ms));
    return () => timers.forEach(clearTimeout);
  }, [refresh]);

  return (
    <main className="min-h-screen flex items-center justify-center px-4 bg-background">
      <div className="max-w-md w-full text-center space-y-6 p-8 rounded-2xl border border-border bg-card">
        {sessionId ? (
          <>
            <CheckCircle2 className="w-14 h-14 mx-auto text-primary" />
            <h1 className="text-3xl font-black">Abbonamento attivo</h1>
            <p className="text-muted-foreground">
              Grazie! L'attivazione può richiedere qualche secondo. Torna alla Stress Room e sfogati.
            </p>
          </>
        ) : (
          <>
            <AlertCircle className="w-14 h-14 mx-auto text-muted-foreground" />
            <h1 className="text-3xl font-black">Nessun pagamento trovato</h1>
            <p className="text-muted-foreground">
              Non abbiamo ricevuto i dati della transazione. Se hai pagato, ricarica tra poco.
            </p>
          </>
        )}
        <Button asChild size="lg" className="w-full h-12">
          <Link to="/">Torna alla Stress Room</Link>
        </Button>
      </div>
    </main>
  );
};

export default CheckoutReturn;
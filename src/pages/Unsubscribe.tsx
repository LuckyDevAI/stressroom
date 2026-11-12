import { useEffect, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";

export default function Unsubscribe() {
  const [params] = useSearchParams();
  const token = params.get("token");
  const [state, setState] = useState<"loading" | "valid" | "invalid" | "done" | "error">("loading");

  useEffect(() => {
    if (!token) return setState("invalid");
    fetch(`${import.meta.env.VITE_SUPABASE_URL}/functions/v1/handle-email-unsubscribe?token=${encodeURIComponent(token)}`, {
      headers: { apikey: import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY },
    }).then((r) => setState(r.ok ? "valid" : "invalid")).catch(() => setState("invalid"));
  }, [token]);

  const confirm = async () => {
    const { error } = await supabase.functions.invoke("handle-email-unsubscribe", { body: { token } });
    setState(error ? "error" : "done");
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <div className="max-w-md space-y-4 rounded-2xl border border-border bg-card p-8 text-center">
        <h1 className="font-display text-2xl font-bold">Disiscrizione email</h1>
        {state === "loading" && <p className="text-muted-foreground">Verifica in corso…</p>}
        {state === "valid" && <><p className="text-muted-foreground">Confermi di non voler più ricevere email?</p><Button onClick={confirm}>Conferma disiscrizione</Button></>}
        {state === "done" && <p>Fatto, non riceverai più email.</p>}
        {state === "invalid" && <p className="text-muted-foreground">Link non valido o già usato.</p>}
        {state === "error" && <p className="text-destructive">Errore, riprova più tardi.</p>}
        <Link to="/" className="block text-sm underline">Torna a Stress Room</Link>
      </div>
    </div>
  );
}

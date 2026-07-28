import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CheckCircle2, AlertTriangle, RefreshCw, HelpCircle } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { SERVICE_CONFIG, type ServiceKey, type ServiceStatusEvent } from "@/lib/serviceStatus";

const KEYS = Object.keys(SERVICE_CONFIG) as ServiceKey[];

const fmt = (iso: string) =>
  new Date(iso).toLocaleString("it-IT", { dateStyle: "short", timeStyle: "medium" });

const AdminStatus = () => {
  const [events, setEvents] = useState<ServiceStatusEvent[]>([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    const { data } = await supabase
      .from("service_status_events")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(300);
    setEvents((data as ServiceStatusEvent[]) ?? []);
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const forService = (k: ServiceKey) => events.filter((e) => e.service === k);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="text-3xl font-black">Stato servizi AI</h2>
          <p className="text-sm text-muted-foreground">
            Provider e modello in uso per ogni funzione, con l'ultimo errore registrato.
          </p>
        </div>
        <Button variant="outline" size="sm" onClick={load} disabled={loading}>
          <RefreshCw className={`w-4 h-4 mr-2 ${loading ? "animate-spin" : ""}`} />
          Aggiorna
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {KEYS.map((k) => {
          const cfg = SERVICE_CONFIG[k];
          const list = forService(k);
          const last = list[0];
          const lastError = list.find((e) => !e.ok);
          const lastOk = list.find((e) => e.ok);
          const state = !last ? "unknown" : last.ok ? "ok" : "error";

          return (
            <Card key={k} className="p-5 space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="font-bold text-lg">{cfg.label}</div>
                  <div className="text-xs text-muted-foreground">{cfg.note}</div>
                </div>
                {state === "ok" && (
                  <Badge className="bg-emerald-500/15 text-emerald-500 border-emerald-500/30 gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Operativo
                  </Badge>
                )}
                {state === "error" && (
                  <Badge variant="destructive" className="gap-1">
                    <AlertTriangle className="w-3.5 h-3.5" /> Errore
                  </Badge>
                )}
                {state === "unknown" && (
                  <Badge variant="outline" className="gap-1">
                    <HelpCircle className="w-3.5 h-3.5" /> Nessun dato
                  </Badge>
                )}
              </div>

              <div className="grid grid-cols-3 gap-2 text-sm">
                <span className="text-muted-foreground">Provider</span>
                <span className="col-span-2 font-medium">{last?.provider ?? cfg.provider}</span>
                <span className="text-muted-foreground">Modello</span>
                <span className="col-span-2 font-mono text-xs break-all">
                  {last?.model ?? cfg.model}
                </span>
                <span className="text-muted-foreground">Ultimo OK</span>
                <span className="col-span-2">{lastOk ? fmt(lastOk.created_at) : "—"}</span>
              </div>

              <div className="rounded-md border border-border p-3 bg-muted/30">
                <div className="text-xs font-semibold text-muted-foreground mb-1">
                  ULTIMO ERRORE
                </div>
                {lastError ? (
                  <div className="space-y-1">
                    <div className="text-sm text-destructive break-words">
                      {lastError.error_message || "Errore senza messaggio"}
                    </div>
                    <div className="text-xs text-muted-foreground">{fmt(lastError.created_at)}</div>
                  </div>
                ) : (
                  <div className="text-sm text-muted-foreground">Nessun errore registrato</div>
                )}
              </div>

              <div className="text-xs text-muted-foreground">
                {list.length} eventi registrati · {list.filter((e) => !e.ok).length} errori
              </div>
            </Card>
          );
        })}
      </div>

      <Card className="p-5">
        <h3 className="font-bold mb-3">Ultimi eventi</h3>
        {events.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            Nessun evento ancora. Usa roast, TTS o microfono nell'app per popolare questa lista.
          </p>
        ) : (
          <div className="divide-y divide-border">
            {events.slice(0, 30).map((e) => (
              <div key={e.id} className="py-2 flex items-start gap-3 text-sm">
                {e.ok ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                ) : (
                  <AlertTriangle className="w-4 h-4 text-destructive mt-0.5 shrink-0" />
                )}
                <div className="flex-1 min-w-0">
                  <div className="font-medium">
                    {SERVICE_CONFIG[e.service as ServiceKey]?.label ?? e.service}
                    <span className="text-muted-foreground font-normal"> · {e.provider}</span>
                  </div>
                  {e.error_message && (
                    <div className="text-xs text-destructive break-words">{e.error_message}</div>
                  )}
                </div>
                <div className="text-xs text-muted-foreground whitespace-nowrap">
                  {fmt(e.created_at)}
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
};

export default AdminStatus;

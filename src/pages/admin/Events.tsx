import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Loader2 } from "lucide-react";
import { format } from "date-fns";
import { it } from "date-fns/locale";

interface Event {
  id: string;
  user_id: string | null;
  event_type: string;
  metadata: any;
  language: string | null;
  country: string | null;
  created_at: string;
}

const Events = () => {
  const [rows, setRows] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase
      .from("app_events")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(200)
      .then(({ data }) => {
        setRows((data as Event[]) ?? []);
        setLoading(false);
      });
  }, []);

  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-black">Eventi</h2>
      <p className="text-muted-foreground text-sm">Ultimi 200 eventi registrati. Aggiorna la pagina per vedere i più recenti.</p>

      <Card className="overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center h-64"><Loader2 className="w-8 h-8 animate-spin" /></div>
        ) : rows.length === 0 ? (
          <div className="p-12 text-center text-muted-foreground">Nessun evento registrato.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-muted/50 text-xs uppercase">
                <tr>
                  <th className="text-left p-3">Data</th>
                  <th className="text-left p-3">Tipo</th>
                  <th className="text-left p-3">Utente</th>
                  <th className="text-left p-3">Lingua</th>
                  <th className="text-left p-3">Dati</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((e) => (
                  <tr key={e.id} className="border-t border-border hover:bg-muted/30">
                    <td className="p-3 text-muted-foreground whitespace-nowrap">{format(new Date(e.created_at), "d MMM HH:mm:ss", { locale: it })}</td>
                    <td className="p-3"><Badge variant="outline">{e.event_type}</Badge></td>
                    <td className="p-3 font-mono text-xs">{e.user_id?.substring(0, 8) ?? "anon"}</td>
                    <td className="p-3">{e.language ?? "—"}</td>
                    <td className="p-3 font-mono text-xs text-muted-foreground max-w-md truncate">
                      {e.metadata ? JSON.stringify(e.metadata) : "—"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
};

export default Events;
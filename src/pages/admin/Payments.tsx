import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Loader2, Download } from "lucide-react";
import { format } from "date-fns";
import { it } from "date-fns/locale";

interface Payment {
  id: string;
  user_id: string;
  provider: string;
  transaction_id: string | null;
  amount_cents: number;
  currency: string;
  status: string;
  created_at: string;
}

const fmtMoney = (cents: number, currency: string) =>
  new Intl.NumberFormat("it-IT", { style: "currency", currency }).format(cents / 100);

const Payments = () => {
  const [rows, setRows] = useState<(Payment & { email?: string })[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const { data: payments } = await supabase
        .from("payment_events")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(500);
      if (!payments) { setLoading(false); return; }

      // Resolve emails via admin_list_users (admins only)
      const userIds = [...new Set(payments.map((p) => p.user_id))];
      const emails: Record<string, string> = {};
      // Fetch profiles+emails for each via admin_list_users in batches by search
      for (const uid of userIds) {
        const { data } = await supabase.from("profiles").select("user_id, display_name").eq("user_id", uid).maybeSingle();
        if (data) emails[uid] = data.display_name ?? uid.substring(0, 8);
      }
      setRows(payments.map((p) => ({ ...p, email: emails[p.user_id] })));
      setLoading(false);
    })();
  }, []);

  const exportCsv = () => {
    const header = "data,utente,provider,transazione,importo,valuta,stato\n";
    const body = rows
      .map((r) =>
        [r.created_at, r.email ?? r.user_id, r.provider, r.transaction_id ?? "", (r.amount_cents / 100).toFixed(2), r.currency, r.status].join(",")
      )
      .join("\n");
    const blob = new Blob([header + body], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `pagamenti-${format(new Date(), "yyyy-MM-dd")}.csv`;
    a.click();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-black">Pagamenti</h2>
        <Button variant="outline" onClick={exportCsv} disabled={rows.length === 0}>
          <Download className="w-4 h-4 mr-2" /> Esporta CSV
        </Button>
      </div>

      <Card className="overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center h-64"><Loader2 className="w-8 h-8 animate-spin" /></div>
        ) : rows.length === 0 ? (
          <div className="p-12 text-center text-muted-foreground">
            Nessun pagamento registrato. I pagamenti Stripe compariranno qui automaticamente.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-muted/50 text-xs uppercase">
                <tr>
                  <th className="text-left p-3">Data</th>
                  <th className="text-left p-3">Utente</th>
                  <th className="text-left p-3">Provider</th>
                  <th className="text-left p-3">Transazione</th>
                  <th className="text-right p-3">Importo</th>
                  <th className="text-left p-3">Stato</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((p) => (
                  <tr key={p.id} className="border-t border-border hover:bg-muted/30">
                    <td className="p-3 text-muted-foreground">{format(new Date(p.created_at), "d MMM yyyy HH:mm", { locale: it })}</td>
                    <td className="p-3">{p.email}</td>
                    <td className="p-3 capitalize">{p.provider}</td>
                    <td className="p-3 font-mono text-xs">{p.transaction_id?.substring(0, 18) ?? "—"}</td>
                    <td className="p-3 text-right font-bold">{fmtMoney(p.amount_cents, p.currency)}</td>
                    <td className="p-3"><Badge variant={p.status === "completed" ? "default" : "secondary"}>{p.status}</Badge></td>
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

export default Payments;
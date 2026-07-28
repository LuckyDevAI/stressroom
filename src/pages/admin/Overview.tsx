import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card } from "@/components/ui/card";
import { Loader2, Users, CreditCard, TrendingUp, Sparkles } from "lucide-react";
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, BarChart, Bar, CartesianGrid } from "recharts";
import { format, parseISO } from "date-fns";
import { it } from "date-fns/locale";

interface Stats {
  total_users: number;
  trial_active: number;
  trial_expired: number;
  lifetime_users: number;
  total_revenue_cents: number;
  total_payments: number;
  signups_last_7d: number;
  signups_last_30d: number;
  revenue_last_30d_cents: number;
  conversion_rate: number;
  signups_by_day: { date: string; count: number }[];
  revenue_by_day: { date: string; cents: number }[];
  top_languages: { lang: string; count: number }[];
}

const fmtMoney = (cents: number) =>
  new Intl.NumberFormat("it-IT", { style: "currency", currency: "EUR" }).format(cents / 100);

const StatCard = ({ icon: Icon, label, value, sub }: { icon: any; label: string; value: string; sub?: string }) => (
  <Card className="p-5">
    <div className="flex items-center justify-between">
      <span className="text-sm text-muted-foreground">{label}</span>
      <Icon className="w-5 h-5 text-muted-foreground" />
    </div>
    <div className="mt-2 text-3xl font-black">{value}</div>
    {sub && <div className="text-xs text-muted-foreground mt-1">{sub}</div>}
  </Card>
);

const Overview = () => {
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.rpc("admin_get_dashboard_stats").then(({ data, error }) => {
      if (!error && data) setStats(data as unknown as Stats);
      setLoading(false);
    });
  }, []);

  if (loading) return <div className="flex items-center justify-center h-96"><Loader2 className="w-8 h-8 animate-spin" /></div>;
  if (!stats) return <p className="text-muted-foreground">Impossibile caricare le statistiche.</p>;

  const signupsChart = stats.signups_by_day.map((d) => ({ ...d, label: format(parseISO(d.date), "d MMM", { locale: it }) }));
  const revenueChart = stats.revenue_by_day.map((d) => ({ ...d, label: format(parseISO(d.date), "d MMM", { locale: it }), euro: d.cents / 100 }));

  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-black">Panoramica</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={Users} label="Utenti totali" value={stats.total_users.toString()} sub={`+${stats.signups_last_7d} ultimi 7gg`} />
        <StatCard icon={Sparkles} label="Abbonati attivi" value={stats.lifetime_users.toString()} sub={`Conversione ${stats.conversion_rate}%`} />
        <StatCard icon={CreditCard} label="Incasso totale" value={fmtMoney(stats.total_revenue_cents)} sub={`${stats.total_payments} pagamenti`} />
        <StatCard icon={TrendingUp} label="Incasso 30gg" value={fmtMoney(stats.revenue_last_30d_cents)} sub={`+${stats.signups_last_30d} iscritti`} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatCard icon={Users} label="In prova" value={stats.trial_active.toString()} />
        <StatCard icon={Users} label="Prova scaduta" value={stats.trial_expired.toString()} />
        <StatCard icon={Sparkles} label="Abbonati" value={stats.lifetime_users.toString()} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card className="p-5">
          <h3 className="font-bold mb-4">Iscritti ultimi 30 giorni</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={signupsChart}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="label" stroke="hsl(var(--muted-foreground))" fontSize={12} />
              <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} allowDecimals={false} />
              <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 8 }} />
              <Line type="monotone" dataKey="count" stroke="hsl(var(--primary))" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        <Card className="p-5">
          <h3 className="font-bold mb-4">Incassi ultimi 30 giorni (€)</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={revenueChart}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="label" stroke="hsl(var(--muted-foreground))" fontSize={12} />
              <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
              <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 8 }} />
              <Bar dataKey="euro" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {stats.top_languages.length > 0 && (
        <Card className="p-5">
          <h3 className="font-bold mb-4">Lingue più usate (30gg)</h3>
          <div className="space-y-2">
            {stats.top_languages.map((l) => (
              <div key={l.lang} className="flex items-center gap-3">
                <span className="w-12 font-mono text-sm">{l.lang}</span>
                <div className="flex-1 h-2 bg-muted rounded">
                  <div className="h-full bg-primary rounded" style={{ width: `${(l.count / stats.top_languages[0].count) * 100}%` }} />
                </div>
                <span className="text-sm text-muted-foreground w-12 text-right">{l.count}</span>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
};

export default Overview;
import { useEffect, useState, useCallback } from "react";
import { useSearchParams } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Loader2, Search, Crown, RotateCcw, Ban } from "lucide-react";
import { toast } from "sonner";
import { format } from "date-fns";
import { it } from "date-fns/locale";

interface UserRow {
  user_id: string;
  email: string;
  display_name: string | null;
  avatar_url: string | null;
  plan_status: "trial" | "expired" | "lifetime";
  effective_plan: "trial" | "expired" | "lifetime";
  trial_started_at: string;
  purchased_at: string | null;
  created_at: string;
  last_sign_in_at: string | null;
  is_admin: boolean;
  total_count: number;
}

const PAGE = 50;

const planBadge = (plan: string) => {
  const map: Record<string, string> = {
    trial: "bg-blue-500/15 text-blue-600 dark:text-blue-400",
    expired: "bg-destructive/15 text-destructive",
    lifetime: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400",
  };
  return <Badge className={map[plan] ?? ""} variant="outline">{plan}</Badge>;
};

const Users = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [rows, setRows] = useState<UserRow[]>([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<string>(searchParams.get("plan") ?? "all");
  const [page, setPage] = useState(0);
  const [loading, setLoading] = useState(true);
  const [total, setTotal] = useState(0);

  const load = useCallback(async () => {
    setLoading(true);
    const { data, error } = await supabase.rpc("admin_list_users", {
      _search: search || null,
      _plan_filter: filter === "all" ? null : (filter as any),
      _limit: PAGE,
      _offset: page * PAGE,
    });
    if (error) toast.error(error.message);
    else {
      setRows((data as UserRow[]) ?? []);
      setTotal(data?.[0]?.total_count ? Number(data[0].total_count) : 0);
    }
    setLoading(false);
  }, [search, filter, page]);

  useEffect(() => { load(); }, [load]);

  const setPlan = async (userId: string, plan: "trial" | "expired" | "lifetime") => {
    const { error } = await supabase.rpc("admin_set_user_plan", {
      _user_id: userId,
      _plan: plan,
      _note: `Manual change from admin dashboard`,
    });
    if (error) toast.error(error.message);
    else {
      toast.success(`Piano impostato a "${plan}"`);
      load();
    }
  };

  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-black">Utenti</h2>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Cerca per email o nome..."
            className="pl-10"
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(0); }}
          />
        </div>
        <Select
          value={filter}
          onValueChange={(v) => {
            setFilter(v);
            setPage(0);
            if (v === "all") setSearchParams({}, { replace: true });
            else setSearchParams({ plan: v }, { replace: true });
          }}
        >
          <SelectTrigger className="w-full sm:w-48"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Tutti i piani</SelectItem>
            <SelectItem value="trial">In prova</SelectItem>
            <SelectItem value="expired">Scaduti</SelectItem>
            <SelectItem value="lifetime">Abbonato</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Card className="overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center h-64"><Loader2 className="w-8 h-8 animate-spin" /></div>
        ) : rows.length === 0 ? (
          <div className="p-12 text-center text-muted-foreground">Nessun utente trovato.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-muted/50 text-xs uppercase">
                <tr>
                  <th className="text-left p-3">Utente</th>
                  <th className="text-left p-3">Piano</th>
                  <th className="text-left p-3">Iscritto</th>
                  <th className="text-left p-3">Ultimo accesso</th>
                  <th className="text-right p-3">Azioni</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.user_id} className="border-t border-border hover:bg-muted/30">
                    <td className="p-3">
                      <div className="flex items-center gap-2">
                        {r.avatar_url ? (
                          <img src={r.avatar_url} alt="" className="w-8 h-8 rounded-full" />
                        ) : (
                          <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-xs font-bold">
                            {r.email[0]?.toUpperCase()}
                          </div>
                        )}
                        <div>
                          <div className="font-medium flex items-center gap-2">
                            {r.display_name ?? r.email.split("@")[0]}
                            {r.is_admin && <Badge variant="default" className="text-[10px]">ADMIN</Badge>}
                          </div>
                          <div className="text-xs text-muted-foreground">{r.email}</div>
                        </div>
                      </div>
                    </td>
                    <td className="p-3">{planBadge(r.effective_plan)}</td>
                    <td className="p-3 text-muted-foreground">{format(new Date(r.created_at), "d MMM yyyy", { locale: it })}</td>
                    <td className="p-3 text-muted-foreground">
                      {r.last_sign_in_at ? format(new Date(r.last_sign_in_at), "d MMM HH:mm", { locale: it }) : "—"}
                    </td>
                    <td className="p-3 text-right">
                      <div className="flex justify-end gap-1">
                        <Button size="sm" variant="ghost" title="Concedi abbonamento" onClick={() => setPlan(r.user_id, "lifetime")}>
                          <Crown className="w-4 h-4" />
                        </Button>
                        <Button size="sm" variant="ghost" title="Riavvia trial" onClick={() => setPlan(r.user_id, "trial")}>
                          <RotateCcw className="w-4 h-4" />
                        </Button>
                        <Button size="sm" variant="ghost" title="Scaduto" onClick={() => setPlan(r.user_id, "expired")}>
                          <Ban className="w-4 h-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      {total > PAGE && (
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">
            Pagina {page + 1} di {Math.ceil(total / PAGE)} · {total} utenti
          </span>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" disabled={page === 0} onClick={() => setPage((p) => p - 1)}>Precedente</Button>
            <Button variant="outline" size="sm" disabled={(page + 1) * PAGE >= total} onClick={() => setPage((p) => p + 1)}>Successiva</Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Users;
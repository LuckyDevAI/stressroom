import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, AlertCircle } from "lucide-react";

const Row = ({ ok, label, value }: { ok: boolean; label: string; value: string }) => (
  <div className="flex items-start gap-3 py-3 border-b border-border last:border-0">
    {ok ? <CheckCircle2 className="w-5 h-5 text-emerald-500 mt-0.5" /> : <AlertCircle className="w-5 h-5 text-amber-500 mt-0.5" />}
    <div className="flex-1">
      <div className="font-medium">{label}</div>
      <div className="text-sm text-muted-foreground">{value}</div>
    </div>
  </div>
);

const Settings = () => {
  return (
    <div className="space-y-6 max-w-3xl">
      <h2 className="text-3xl font-black">Sistema</h2>

      <Card className="p-6">
        <h3 className="font-bold mb-2">Configurazione corrente</h3>
        <div className="divide-y divide-border">
          <Row ok label="Autenticazione Email" value="Email + password attivi · conferma email richiesta" />
          <Row ok label="Login Google" value="Provider attivo (gestito da Lovable Cloud)" />
          <Row ok label="Login Apple" value="Provider attivo (gestito da Lovable Cloud)" />
          <Row ok label="Protezione password (HIBP)" value="Blocca password trapelate in data breach pubblici" />
          <Row ok label="Sistema ruoli" value="Ruoli admin/user separati su tabella dedicata · server-side check" />
          <Row ok label="Trial 10 giorni" value="Calcolato server-side da trial_started_at, non manipolabile" />
          <Row ok={true} label="Pagamenti Stripe" value="Attivi in modalità test. Completa il go-live per incassare pagamenti reali." />
        </div>
      </Card>

      <Card className="p-6">
        <h3 className="font-bold mb-2">Prezzo abbonamento</h3>
        <div className="text-3xl font-black">€10,90 <span className="text-sm font-normal text-muted-foreground">/ anno · rinnovo automatico</span></div>
        <p className="text-sm text-muted-foreground mt-2">
          Prodotto: <code>stressroom_pro</code> · Prezzo: <code>stressroom_pro_yearly</code>. Per cambiare l'importo, chiedi in chat.
        </p>
      </Card>

      <Card className="p-6">
        <h3 className="font-bold mb-2">Lingue supportate</h3>
        <p className="text-sm text-muted-foreground mb-3">L'app è tradotta in 28 lingue.</p>
        <div className="flex flex-wrap gap-1">
          {["en", "it", "es", "fr", "de", "pt", "zh", "hi", "ar", "ja", "ko", "ru", "tr", "vi", "id", "th", "pl", "uk", "fa", "bn", "ur", "ta", "te", "mr", "tl", "ms", "sw", "yue", "nl", "ro"].map((l) => (
            <Badge key={l} variant="outline" className="font-mono text-xs">{l}</Badge>
          ))}
        </div>
      </Card>
    </div>
  );
};

export default Settings;
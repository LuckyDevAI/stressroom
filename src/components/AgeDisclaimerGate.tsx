import { ReactNode, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { ShieldAlert, HeartPulse, Phone } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useIsAdmin } from "@/hooks/useIsAdmin";
import { supabase } from "@/integrations/supabase/client";

const STORAGE_KEY = "sr_consent_v1";

interface ConsentRecord {
  acceptedAt: string;
  age18: true;
  notTherapy: true;
  eula: true;
  version: 1;
}

/**
 * Mandatory 18+ age gate + "this is not therapy" disclaimer.
 * Required for App Store / Play Store review (UGC + mental-health adjacent app).
 * Decision is persisted locally; if the user uninstalls or wipes data they will see it again.
 */
const AgeDisclaimerGate = ({ children }: { children: ReactNode }) => {
  const [accepted, setAccepted] = useState<boolean | null>(null);
  const [age18, setAge18] = useState(false);
  const [notTherapy, setNotTherapy] = useState(false);
  const [eula, setEula] = useState(false);
  const { user } = useAuth();
  const { isAdmin, loading: adminLoading } = useIsAdmin();
  const cloudConsent = Boolean((user?.user_metadata as any)?.age_consent);

  useEffect(() => {
    if (cloudConsent) { setAccepted(true); return; }
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) { setAccepted(false); return; }
      const parsed = JSON.parse(raw) as ConsentRecord;
      setAccepted(parsed?.version === 1 && parsed.age18 && parsed.notTherapy && parsed.eula);
    } catch {
      setAccepted(false);
    }
  }, [cloudConsent]);

  // Local consent exists but account doesn't have it yet: sync to account
  useEffect(() => {
    if (accepted && user && !cloudConsent) {
      supabase.auth.updateUser({ data: { age_consent: true, age_consent_at: new Date().toISOString() } }).catch(() => {});
    }
  }, [accepted, user, cloudConsent]);

  if (cloudConsent || isAdmin) return <>{children}</>;
  if (accepted === null || adminLoading) return null;
  if (accepted) return <>{children}</>;

  const allChecked = age18 && notTherapy && eula;

  const accept = () => {
    const record: ConsentRecord = {
      acceptedAt: new Date().toISOString(),
      age18: true,
      notTherapy: true,
      eula: true,
      version: 1,
    };
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(record)); } catch {}
    setAccepted(true);
  };

  return (
    <main className="min-h-screen overflow-y-auto bg-background px-4 py-8">
      <div className="mx-auto max-w-xl space-y-6">
        <header className="space-y-3 text-center">
          <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-destructive/15 ring-1 ring-destructive/30">
            <ShieldAlert className="h-7 w-7 text-destructive" />
          </div>
          <h1 className="font-display text-3xl font-black uppercase tracking-tight sm:text-4xl">
            Solo per maggiorenni
          </h1>
          <p className="text-sm text-muted-foreground">
            Stress Room è uno spazio per sfogare frustrazione attraverso linguaggio crudo,
            animazioni di distruzione e contenuti intensi. Prima di entrare, leggi e conferma.
          </p>
        </header>

        <section className="rounded-2xl border-2 border-amber-500/40 bg-amber-500/5 p-5">
          <div className="flex items-start gap-3">
            <HeartPulse className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
            <div className="space-y-2 text-sm">
              <p className="font-display font-bold text-foreground">
                Stress Room non è terapia.
              </p>
              <p className="text-muted-foreground">
                Questa app non sostituisce in alcun modo un percorso psicologico, psichiatrico
                o medico. Se stai vivendo un momento di crisi, pensieri di autolesionismo o
                disagio emotivo grave, contatta subito un professionista o un servizio di emergenza.
              </p>
              <div className="mt-3 space-y-1.5 rounded-xl bg-background/60 p-3 text-xs">
                <div className="flex items-center gap-2 font-semibold text-foreground">
                  <Phone className="h-3.5 w-3.5" /> Numeri utili
                </div>
                <p className="text-muted-foreground">
                  🇮🇹 Telefono Amico: <span className="font-mono">02 2327 2327</span>
                </p>
                <p className="text-muted-foreground">
                  🇮🇹 Emergenza sanitaria: <span className="font-mono">112</span>
                </p>
                <p className="text-muted-foreground">
                  🌍 Find A Helpline:{" "}
                  <a
                    href="https://findahelpline.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline hover:text-foreground"
                  >
                    findahelpline.com
                  </a>
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="space-y-3 rounded-2xl border border-border bg-card/50 p-5">
          <label className="flex cursor-pointer items-start gap-3 rounded-xl p-2 hover:bg-primary/5">
            <Checkbox
              checked={age18}
              onCheckedChange={(v) => setAge18(v === true)}
              className="mt-0.5"
            />
            <span className="text-sm">
              Confermo di avere <strong>almeno 18 anni</strong>.
            </span>
          </label>
          <label className="flex cursor-pointer items-start gap-3 rounded-xl p-2 hover:bg-primary/5">
            <Checkbox
              checked={notTherapy}
              onCheckedChange={(v) => setNotTherapy(v === true)}
              className="mt-0.5"
            />
            <span className="text-sm">
              Capisco che Stress Room <strong>non è un servizio sanitario</strong> e
              non sostituisce il supporto di un professionista della salute mentale.
            </span>
          </label>
          <label className="flex cursor-pointer items-start gap-3 rounded-xl p-2 hover:bg-primary/5">
            <Checkbox
              checked={eula}
              onCheckedChange={(v) => setEula(v === true)}
              className="mt-0.5"
            />
            <span className="text-sm">
              Accetto la{" "}
              <a href="/legal#eula" target="_blank" rel="noopener noreferrer" className="underline hover:text-foreground">
                EULA
              </a>
              , i{" "}
              <a href="/legal#terms" target="_blank" rel="noopener noreferrer" className="underline hover:text-foreground">
                Termini d'uso
              </a>{" "}
              e l'
              <a href="/legal#privacy" target="_blank" rel="noopener noreferrer" className="underline hover:text-foreground">
                Informativa Privacy
              </a>
              . Riconosco la <strong>tolleranza zero</strong> verso contenuti di odio,
              minacce o uso improprio dei contenuti generati.
            </span>
          </label>
        </section>

        <Button
          size="lg"
          className="h-14 w-full text-base font-bold"
          disabled={!allChecked}
          onClick={accept}
        >
          Entra in Stress Room
        </Button>

        <p className="text-center text-xs text-muted-foreground">
          Premendo "Entra" dichiari sotto la tua responsabilità di soddisfare i requisiti sopra.
        </p>
      </div>
    </main>
  );
};

export default AgeDisclaimerGate;
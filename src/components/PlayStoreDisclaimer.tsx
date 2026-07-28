import { AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";

/**
 * Play Store style content-rating disclaimer (18+).
 * Mirrors the "Avviso contenuti 18+" block used on toptickets.store.
 */
const PlayStoreDisclaimer = () => {
  const continueToApp = () => {
    document.getElementById("pricing")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section className="rounded-2xl border-2 border-amber-500/40 bg-amber-500/5 p-6 sm:p-8">
      <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-5">
        <div className="flex shrink-0 items-center gap-3">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-500/15 ring-1 ring-amber-500/30">
            <AlertTriangle className="h-6 w-6 text-amber-400" aria-hidden />
          </div>
          <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-amber-500/15 ring-1 ring-amber-500/30 font-display text-lg font-black text-amber-400">
            18+
          </div>
        </div>
        <div className="space-y-2">
          <h2 className="font-display text-lg font-black uppercase tracking-tight text-foreground">
            Avviso contenuti 18+
          </h2>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Stress Room può contenere <strong className="text-foreground">linguaggio esplicito</strong>,
            sfoghi intensi, satira, temi per adulti o riferimenti potenzialmente sensibili,
            destinati a un pubblico di <strong className="text-foreground">18 anni o più</strong>.
            L&apos;accesso e l&apos;uso del servizio sono riservati esclusivamente ai maggiori di 18 anni.
          </p>
        </div>
      </div>
      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-muted-foreground">
          Proseguendo dichiari di essere consapevole della natura dei contenuti prima di utilizzare il servizio.
        </p>
        <Button onClick={continueToApp} variant="outline" className="shrink-0 border-amber-500/40 hover:bg-amber-500/10">
          Ho capito, continua
        </Button>
      </div>
    </section>
  );
};

export default PlayStoreDisclaimer;

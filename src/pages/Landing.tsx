import LanguageSwitcher from "@/components/LanguageSwitcher";
import AccountButton from "@/components/AccountButton";
import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Flame, Zap, Scissors, Wind, Mic, Volume2, Check, ShieldCheck, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import SiteFooter from "@/components/SiteFooter";
import PlayStoreDisclaimer from "@/components/PlayStoreDisclaimer";
import iconSkull from "@/assets/icon-angry-1.png";
import iconFist from "@/assets/icon-angry-3.png";

const METHODS = [
  { icon: Flame,    title: "Brucia",  desc: "Il tuo sfogo prende fuoco e si consuma fino all'ultima lettera." },
  { icon: Zap,      title: "Esplodi", desc: "Un'esplosione manda in mille pezzi ciò che hai scritto." },
  { icon: Scissors, title: "Tritura", desc: "Il testo viene tagliato e ridotto a coriandoli." },
  { icon: Wind,     title: "Vortice", desc: "Un vortice risucchia le parole e le fa sparire." },
];

const FEATURES = [
  { icon: Mic,        title: "Dettatura vocale", desc: "Parla invece di scrivere: la tua voce diventa testo in tempo reale, con indicatore del livello del microfono." },
  { icon: Volume2,    title: "Risposta parlata", desc: "Ricevi una risposta che ti dà ragione, letta ad alta voce se attivi l'audio." },
  { icon: ShieldCheck,title: "Nulla viene salvato", desc: "Gli sfoghi vengono distrutti: nessun archivio pubblico, nessuna condivisione, filtri anti-abuso attivi." },
];

const Landing = () => {
  const location = useLocation();

  useEffect(() => {
    if (location.pathname === "/pricing") {
      document.getElementById("pricing")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [location.pathname]);

  useEffect(() => {
    document.title = "Stress Room — Sfogati e distruggi la tua rabbia";
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", "Stress Room: scrivi o detta la tua rabbia, scegli come distruggerla e guardala sparire. 10 giorni di prova, poi €10,90 all'anno.");
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header className="mx-auto flex w-full max-w-5xl flex-wrap items-center justify-between gap-4 px-4 py-5">
        <div className="flex items-center gap-3">
          <img src={iconSkull} alt="Logo Stress Room" className="h-10 w-10 rounded-xl" />
          <span className="font-display text-lg font-black uppercase tracking-tight">Stress Room</span>
        </div>
        <div className="flex items-center gap-2">
          <Button asChild variant="ghost" size="sm"><Link to="/download"><Download className="mr-2 h-4 w-4" />Download</Link></Button>
          <LanguageSwitcher />
          <Button asChild variant="ghost" size="sm"><a href="#pricing">Prezzi</a></Button>
          <AccountButton />
        </div>
      </header>

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 pb-24">
        {/* Hero */}
        <section className="py-12 text-center sm:py-20">
          <p className="mb-4 inline-block rounded-full bg-white px-3 py-1 font-display text-xs font-extrabold uppercase tracking-widest" style={{ color: "rgb(255, 5, 3)" }}>
            Valvola di sfogo in diretta
          </p>
          <h1 className="mx-auto max-w-3xl font-display text-4xl font-black leading-tight tracking-tight sm:text-6xl">
            Tira fuori <em className="text-primary not-italic">tutta</em> la rabbia e sfogati contro chi vuoi tu
          </h1>
          <p className="mx-auto mt-6 max-w-2xl whitespace-pre-line text-base leading-relaxed text-muted-foreground sm:text-lg">
            {"Scrivi la rabbia, lo sfogo,\nciò che non puoi dire.\nScegli come distruggerlo.\nGuardalo sparire per sempre."}
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button asChild size="lg" className="h-12 w-full px-8 text-base font-bold sm:w-auto">
              <Link to="/auth">Inizia gratis · 10 giorni</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="h-12 w-full px-8 sm:w-auto">
              <a href="#pricing">Vedi cosa include</a>
            </Button>
          </div>
          <p className="mt-4 text-xs text-muted-foreground">Riservato ai maggiori di 18 anni. Non è un servizio medico o terapeutico.</p>
        </section>

        {/* Come funziona */}
        <section className="border-t border-border py-12">
          <h2 className="font-display text-2xl font-black uppercase tracking-tight sm:text-3xl">Come funziona</h2>
          <ol className="mt-6 grid gap-4 sm:grid-cols-3">
            {[
              ["1. Sfogati", "Scrivi o detta a voce quello che hai dentro, in una delle 28 lingue supportate."],
              ["2. Scegli l'arma", "Brucia, esplodi, tritura o risucchia il testo in un vortice, con intensità da 1 a 10."],
              ["3. Distruggi", "Guarda il tuo sfogo sparire con animazioni ed effetti. Nessuna traccia rimane."],
            ].map(([t, d]) => (
              <li key={t} className="rounded-2xl border border-border bg-card p-5">
                <h3 className="font-display text-base font-bold">{t}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{d}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Metodi */}
        <section className="border-t border-border py-12">
          <h2 className="font-display text-2xl font-black uppercase tracking-tight sm:text-3xl">Quattro modi per distruggerlo</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {METHODS.map(({ icon: Icon, title, desc }) => (
              <article key={title} className="rounded-2xl border border-border bg-card p-5">
                <Icon className="h-6 w-6 text-primary" aria-hidden />
                <h3 className="mt-3 font-display text-base font-bold">{title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{desc}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Funzionalità */}
        <section className="border-t border-border py-12">
          <h2 className="font-display text-2xl font-black uppercase tracking-tight sm:text-3xl">Cosa trovi dentro</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {FEATURES.map(({ icon: Icon, title, desc }) => (
              <article key={title} className="rounded-2xl border border-border bg-card p-5">
                <Icon className="h-6 w-6 text-primary" aria-hidden />
                <h3 className="mt-3 font-display text-base font-bold">{title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{desc}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Prezzi */}
        <section id="pricing" className="scroll-mt-8 border-t border-border py-12">
          <h2 className="font-display text-2xl font-black uppercase tracking-tight sm:text-3xl">Prezzi</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Un solo piano, tutto incluso. Nessun costo nascosto, nessun acquisto extra.
          </p>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <article className="rounded-2xl border border-border bg-card p-6">
              <h3 className="font-display text-lg font-bold">Prova gratuita</h3>
              <div className="mt-3 font-display text-4xl font-black">€0</div>
              <p className="mt-1 text-sm text-muted-foreground">Inizia il tuo abbonamento con 10 giorni gratuiti. Poi 10,90 all'anno (salvo disdetta)</p>
              <ul className="mt-5 space-y-2 text-sm text-muted-foreground">
                {["Accesso completo per 10 giorni", "Tutte e quattro le modalità di distruzione", "Dettatura vocale e risposta parlata"].map((f) => (
                  <li key={f} className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />{f}</li>
                ))}
              </ul>
              <Button asChild variant="outline" className="mt-6 h-11 w-full"><Link to="/auth">Crea un account</Link></Button>
            </article>

            <article className="rounded-2xl border-2 border-primary bg-card p-6">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-lg font-bold">Abbonamento annuale</h3>
                <img src={iconFist} alt="" aria-hidden className="h-10 w-10 rounded-lg" />
              </div>
              <div className="mt-3 font-display text-4xl font-black">
                €10,90<span className="text-lg font-bold">/anno</span>
              </div>
              <p className="mt-1 text-sm text-muted-foreground">meno di 1 € al mese · rinnovo annuale · disdici quando vuoi</p>
              <ul className="mt-5 space-y-2 text-sm text-muted-foreground">
                {[
                  "Distruzione illimitata dei tuoi sfoghi",
                  "Tutte le animazioni, modalità e livelli di intensità",
                  "Dettatura vocale (STT) in 28 lingue",
                  "Risposte parlate con sintesi vocale (TTS)",
                  "Funziona su Windows, macOS e da browser",
                  "Aggiornamenti inclusi per tutta la durata",
                ].map((f) => (
                  <li key={f} className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />{f}</li>
                ))}
              </ul>
              <Button asChild className="mt-6 h-12 w-full text-base font-bold"><Link to="/auth">Inizia · poi €10,90/anno</Link></Button>
              <p className="mt-3 text-xs text-muted-foreground">
                Prezzi in euro, tasse incluse dove applicabile. I pagamenti sono elaborati in modo sicuro
                da Stripe. Garanzia di rimborso di 30 giorni — vedi la{" "}
                <Link to="/legal#refund" className="underline hover:text-foreground">politica di rimborso</Link>.
              </p>
            </article>
          </div>
        </section>

        {/* FAQ breve */}
        <section className="border-t border-border py-12">
          <h2 className="font-display text-2xl font-black uppercase tracking-tight sm:text-3xl">Domande frequenti</h2>
          <dl className="mt-6 space-y-5 text-sm">
            {[
              ["Cosa succede a quello che scrivo?", "Viene distrutto: non pubblichiamo né condividiamo i tuoi sfoghi. I dettagli sono nell'informativa privacy."],
              ["Posso disdire?", "Sì, in qualsiasi momento. L'accesso resta attivo fino alla fine del periodo pagato."],
              ["Come chiedo un rimborso?", "Entro 30 giorni dall'acquisto: scrivi al nostro supporto e rimborsiamo tramite Stripe."],
              ["È un servizio terapeutico?", "No. Stress Room è uno strumento di intrattenimento e sfogo, non sostituisce un professionista della salute mentale."],
            ].map(([q, a]) => (
              <div key={q} className="rounded-2xl border border-border bg-card p-5">
                <dt className="font-display font-bold">{q}</dt>
                <dd className="mt-2 text-muted-foreground">{a}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="border-t border-border py-12">
          <PlayStoreDisclaimer />
        </section>

        <section className="border-t border-border py-12 text-center">
          <h2 className="font-display text-2xl font-black uppercase tracking-tight sm:text-3xl">Pronto a sfogarti?</h2>
          <Button asChild size="lg" className="mt-6 h-12 px-8 text-base font-bold"><Link to="/auth">Inizia gratis</Link></Button>
          <p className="mt-4 text-xs text-muted-foreground">Venditore: Apprentice.Technology</p>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
};

export default Landing;

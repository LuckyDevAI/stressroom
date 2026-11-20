import { useEffect, useMemo, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

type SectionId = "terms" | "refund" | "privacy" | "eula" | "content-rating";

const SECTIONS: { id: SectionId; label: string; title: string }[] = [
  { id: "terms",          label: "Termini",          title: "Termini d'uso" },
  { id: "refund",         label: "Rimborsi",         title: "Politica di rimborso" },
  { id: "privacy",        label: "Privacy",          title: "Informativa Privacy" },
  { id: "eula",           label: "EULA",             title: "EULA — Licenza d'uso" },
  { id: "content-rating", label: "18+",              title: "Valutazione contenuti" },
];

const UPDATED = "20 novembre 2026";

const Legal = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const initial: SectionId = useMemo(() => {
    const hash = location.hash.replace("#", "") as SectionId;
    if (hash === "terms" || hash === "refund" || hash === "privacy" || hash === "eula") return hash;
    return "terms";
  }, [location.hash]);

  const [active, setActive] = useState<SectionId>(initial);

  useEffect(() => { setActive(initial); }, [initial]);

  const select = (id: SectionId) => {
    setActive(id);
    navigate(`/legal#${id}`, { replace: true });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const current = SECTIONS.find((s) => s.id === active) ?? SECTIONS[0];

  useEffect(() => {
    document.title = `${current.title} — Stress Room`;
  }, [current]);

  return (
    <>
    <SiteHeader />
    <main className="min-h-screen bg-background px-4 py-8">
      <div className="mx-auto max-w-3xl space-y-8">
        <div className="flex items-center justify-between gap-3">
          <Button asChild variant="ghost" size="sm">
            <Link to="/" aria-label="Torna a Stress Room">
              <ArrowLeft className="h-4 w-4" /> Indietro
            </Link>
          </Button>
          <p className="text-xs text-muted-foreground">Aggiornato: {UPDATED}</p>
        </div>

        <header className="space-y-4 border-b border-border pb-6">
          <h1 className="font-display text-3xl font-black uppercase tracking-tight sm:text-4xl">
            Documenti legali
          </h1>
          <nav role="tablist" aria-label="Sezioni legali" className="flex flex-wrap gap-2">
            {SECTIONS.map((s) => {
              const isActive = s.id === active;
              return (
                <button
                  key={s.id}
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => select(s.id)}
                  className={`rounded-full border px-4 py-1.5 font-display text-xs font-bold uppercase tracking-widest transition-colors ${
                    isActive
                      ? "border-primary bg-primary text-primary-foreground shadow-glow"
                      : "border-border bg-card/60 text-muted-foreground hover:border-primary/50 hover:text-foreground"
                  }`}
                >
                  {s.label}
                </button>
              );
            })}
          </nav>
        </header>

        <article
          key={active}
          className="prose prose-invert max-w-none space-y-6 text-sm leading-relaxed text-foreground/90 [&_h2]:font-display [&_h2]:text-xl [&_h2]:font-bold [&_h2]:uppercase [&_h2]:tracking-tight [&_h2]:text-foreground [&_h2]:mt-8 [&_h3]:font-display [&_h3]:text-base [&_h3]:font-bold [&_h3]:text-foreground [&_h3]:mt-6 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1 [&_ol]:list-decimal [&_ol]:pl-5 [&_ol]:space-y-1 [&_a]:underline [&_a]:hover:text-foreground [&_strong]:text-foreground"
        >
          {active === "terms"          && <TermsContent />}
          {active === "refund"         && <RefundContent />}
          {active === "privacy"        && <PrivacyContent />}
          {active === "eula"           && <EulaContent />}
          {active === "content-rating" && <ContentRatingContent />}
        </article>

        <footer className="border-t border-border pt-6 text-xs text-muted-foreground">
          <p>
            Stress Room — Apprentice.Technology. Per domande scrivi a{" "}
            <a href="mailto:stressroom@mailcripty.com" className="underline hover:text-foreground">
              stressroom@mailcripty.com
            </a>
            .
          </p>
        </footer>
      </div>
      <SiteFooter />
    </main>
    </>
  );
};

const TermsContent = () => (
  <>
    <h2>Termini d'uso</h2>
    <p>
      Benvenuto in <strong>Stress Room</strong>, servizio fornito da{" "}
      <strong>Apprentice.Technology</strong> ("noi", "il Venditore", "il Servizio"). Utilizzando l'app
      o il sito accetti integralmente questi Termini d'uso. Se non accetti, non utilizzare
      il Servizio. Il contratto è stipulato tra te e Apprentice.Technology.
    </p>

    <h3>1. Idoneità (18+)</h3>
    <p>
      Stress Room è riservato agli utenti che hanno compiuto <strong>18 anni</strong>.
      Registrandoti dichiari di soddisfare questo requisito. Se scopriamo che un utente è
      minorenne, l'account sarà chiuso e i dati eliminati.
    </p>

    <h3>2. Natura del Servizio</h3>
    <p>
      Stress Room è uno strumento di intrattenimento e sfogo emotivo basato su input
      vocali e testuali, animazioni di "distruzione" simbolica e risposte generate da
      sistemi automatici (TTS / AI).
    </p>
    <p>
      <strong>Stress Room non è un servizio sanitario, terapeutico o medico</strong> e
      non sostituisce la consulenza di un professionista della salute mentale. Se stai
      vivendo una crisi, contatta i numeri di emergenza indicati nell'app.
    </p>

    <h3>3. Account e accesso</h3>
    <ul>
      <li>Sei responsabile della riservatezza delle credenziali.</li>
      <li>Devi fornire informazioni accurate in fase di registrazione.</li>
      <li>Possiamo sospendere o chiudere l'account in caso di violazione dei Termini o della EULA.</li>
    </ul>

    <h3>4. Contenuti dell'utente (UGC)</h3>
    <p>
      Quando inserisci testo o voce nel Servizio, mantieni la titolarità dei tuoi
      contenuti. Ci concedi una licenza limitata, mondiale, non esclusiva e revocabile
      per elaborarli al solo scopo di erogare il Servizio (trascrizione, moderazione,
      generazione vocale).
    </p>
    <p>È vietato inserire contenuti che:</p>
    <ul>
      <li>incitino odio, violenza, autolesionismo o suicidio;</li>
      <li>contengano minacce dirette verso persone reali identificabili;</li>
      <li>siano sessualmente espliciti o coinvolgano minori;</li>
      <li>violino diritti di terzi o leggi vigenti.</li>
    </ul>
    <p>
      Applichiamo moderazione automatica e ci riserviamo il diritto di rimuovere
      contenuti e sospendere account che violino le regole, in linea con le policy
      di Apple App Store e Google Play.
    </p>

    <h3>5. Acquisti e abbonamenti</h3>
    <p>
      Il venditore del Servizio è <strong>Apprentice.Technology</strong>. I pagamenti
      sono elaborati in modo sicuro da <strong>Stripe</strong>, che gestisce transazioni,
      calcolo e riscossione delle imposte, ricevute e prevenzione frodi per nostro conto.
    </p>
    <p>
      L'abbonamento costa <strong>€10,90 all'anno</strong> e si rinnova automaticamente salvo
      disdetta prima della scadenza. Puoi annullarlo in qualsiasi momento dal portale di
      fatturazione o scrivendo al supporto. Gli acquisti effettuati tramite App Store o
      Google Play seguono invece le policy della rispettiva piattaforma di distribuzione.
    </p>

    <h3>6. Disponibilità del Servizio</h3>
    <p>
      Ci impegniamo a mantenere il Servizio operativo, ma non garantiamo continuità
      ininterrotta. Possiamo modificare, sospendere o interrompere funzionalità in
      qualsiasi momento.
    </p>

    <h3>7. Limitazione di responsabilità</h3>
    <p>
      Nei limiti consentiti dalla legge, Stress Room è fornito "così com'è". Non
      rispondiamo di danni indiretti, incidentali o conseguenti derivanti dall'uso
      del Servizio. Nulla in questi Termini esclude responsabilità inderogabili
      per legge (es. dolo, colpa grave, danni alla persona).
    </p>

    <h3>8. Legge applicabile</h3>
    <p>
      I presenti Termini sono regolati dalla legge italiana. Foro competente
      esclusivo: Tribunale di Milano, salvo norme imperative a tutela del
      consumatore.
    </p>

    <h3>9. Modifiche</h3>
    <p>
      Possiamo aggiornare questi Termini. Modifiche sostanziali saranno notificate
      in app o via email; l'uso continuato dopo la notifica vale come accettazione.
    </p>
  </>
);

const PrivacyContent = () => (
  <>
    <h2>Informativa Privacy</h2>
    <p>
      La presente informativa descrive come <strong>Apprentice.Technology</strong> (che opera con il
      nome commerciale <strong>Stress Room</strong>) tratta i dati
      personali degli utenti, in conformità al GDPR (Reg. UE 2016/679) e alle linee guida
      di Apple App Store e Google Play.
    </p>

    <h3>1. Titolare del trattamento</h3>
    <p>
      <strong>Apprentice.Technology</strong> (Stress Room) agisce in qualità di{" "}
      <strong>titolare del trattamento</strong> per i dati descritti in questa informativa.
      Contatto:{" "}
      <a href="mailto:stressroom@mailcripty.com">stressroom@mailcripty.com</a>.
    </p>

    <h3>2. Dati raccolti</h3>
    <ul>
      <li><strong>Account</strong>: email e password protetta con hashing irreversibile (bcrypt), mai salvata in chiaro né visibile all'amministratore.</li>
      <li><strong>Sfoghi (testo e voce)</strong>: <strong>non vengono mai salvati</strong>. Il testo resta solo in memoria temporanea, viene inviato al provider AI per generare la risposta e poi eliminato; nessun database, archivio o log degli sfoghi.</li>
      <li>
        <strong>Audio del microfono</strong>: elaborato in tempo reale per la trascrizione.
        Su mobile, quando possibile, l'elaborazione avviene <em>on-device</em>; nessun
        file audio viene archiviato sui nostri server.
      </li>
      <li><strong>Dati tecnici</strong>: lingua del dispositivo, sistema operativo, log di errore anonimi.</li>
      <li><strong>Pagamenti</strong>: elaborati da Stripe, Apple o Google; non riceviamo né conserviamo dati di carta.</li>
    </ul>

    <h3>3. Finalità e basi giuridiche</h3>
    <ul>
      <li>Erogare il Servizio (esecuzione contratto, art. 6.1.b GDPR).</li>
      <li>Moderare contenuti illeciti (obbligo legale e legittimo interesse, art. 6.1.c/f).</li>
      <li>Sicurezza e prevenzione abusi (legittimo interesse).</li>
      <li>Adempimenti fiscali (obbligo legale).</li>
    </ul>

    <h3>4. Conservazione</h3>
    <ul>
      <li>Account: finché attivo + 30 giorni dopo la cancellazione.</li>
      <li>Sfoghi: nessuna conservazione (eliminati subito dopo la risposta).</li>
      <li>Log tecnici: 30 giorni.</li>
    </ul>

    <h3>5. Destinatari e trasferimenti</h3>
    <p>Utilizziamo fornitori che agiscono come responsabili del trattamento:</p>
    <ul>
      <li>Backend e database (Lovable Cloud / Supabase — UE).</li>
      <li>AI: OpenRouter (modello Dolphin) per generare la risposta; voce: sintesi del dispositivo o, per gli abbonati con voce HD, provider TTS esterni (extra-UE con clausole contrattuali standard SCC).</li>
      <li>
        <strong>Pagamenti</strong>: Stripe, per l'elaborazione delle transazioni, la gestione
        degli abbonamenti, la conformità fiscale e la fatturazione.
      </li>
      <li>Store di distribuzione (Apple, Google) per gli acquisti in-app.</li>
      <li>Consulenti professionali (legali, contabili) e autorità, ove richiesto dalla legge.</li>
    </ul>

    <h3>6. I tuoi diritti</h3>
    <p>
      Hai diritto di accesso, rettifica, cancellazione, limitazione, portabilità e
      opposizione. Scrivi a{" "}
      <a href="mailto:stressroom@mailcripty.com">stressroom@mailcripty.com</a>. Puoi inoltre
      proporre reclamo al Garante Privacy.
    </p>

    <h3>7. Minori</h3>
    <p>
      Il Servizio è riservato ai maggiorenni (18+). Non raccogliamo consapevolmente dati
      di minori. Se vieni a conoscenza di un account di minore, segnalalo: lo elimineremo.
    </p>

    <h3>8. Cookie e tracker</h3>
    <p>
      Sul sito web utilizziamo cookie tecnici essenziali. Eventuali cookie analitici
      richiedono consenso esplicito. Nelle app native non vengono usati cookie pubblicitari
      di terze parti.
    </p>

    <h3>9. Modifiche</h3>
    <p>
      Aggiorneremo questa informativa in caso di modifiche al trattamento. La data in alto
      indica l'ultima revisione.
    </p>
  </>
);

const EulaContent = () => (
  <>
    <h2>EULA — Licenza d'uso</h2>
    <p>
      Il presente <strong>Contratto di Licenza con l'Utente Finale</strong> ("EULA") è
      stipulato tra te e <strong>Apprentice.Technology</strong> (Stress Room) e regola l'uso
      dell'applicazione web, PWA, desktop (Windows, macOS, Linux) e mobile. È conforme allo Standard EULA di Apple e ai
      requisiti UGC di Google Play. Installando o utilizzando l'app accetti questo EULA.
      Se non accetti, non utilizzare l'app.
    </p>
    <EulaBody />
  </>
);

const RefundContent = () => (
  <>
    <h2>Politica di rimborso</h2>
    <p>
      Offriamo una <strong>garanzia soddisfatti o rimborsati di 30 giorni</strong>. Se non
      sei soddisfatto del tuo acquisto puoi richiedere il rimborso completo entro
      <strong> 30 giorni</strong> dalla data dell'ordine.
    </p>

    <h3>Come richiedere un rimborso</h3>
    <p>
      Scrivi al nostro supporto a{" "}
      <a href="mailto:stressroom@mailcripty.com">stressroom@mailcripty.com</a> indicando l'email usata
      per l'acquisto. Elaboriamo il rimborso tramite Stripe entro pochi giorni lavorativi;
      l'accredito sul metodo di pagamento originale può richiedere fino a 10 giorni.
    </p>

    <h3>Abbonamenti</h3>
    <p>
      Puoi annullare l'abbonamento in qualsiasi momento: l'accesso resta attivo fino alla
      fine del periodo già pagato e non verranno addebitati rinnovi successivi. Per le
      condizioni complete consulta i nostri Termini di Servizio.
    </p>

    <h3>Acquisti tramite store</h3>
    <p>
      Gli acquisti effettuati tramite Apple App Store o Google Play seguono le procedure
      di rimborso delle rispettive piattaforme.
    </p>
  </>
);

const EulaBody = () => (
  <>
    <h3>1. Concessione di licenza</h3>
    <p>
      Ti concediamo una licenza personale, non trasferibile, non esclusiva e revocabile
      per installare e utilizzare l'app sui dispositivi che possiedi o controlli, nei
      limiti consentiti dalle Usage Rules dell'App Store di Apple e dei Termini di
      Google Play.
    </p>

    <h3>2. Restrizioni</h3>
    <p>Non puoi:</p>
    <ul>
      <li>copiare, decompilare, sottoporre a reverse engineering o modificare l'app, salvo nei limiti di legge;</li>
      <li>noleggiare, vendere, sublicenziare o ridistribuire l'app;</li>
      <li>aggirare misure di sicurezza, moderazione o limitazioni tecniche;</li>
      <li>utilizzare l'app per scopi illegali o in violazione di diritti di terzi.</li>
    </ul>

    <h3>3. Politica di tolleranza zero verso uso improprio dei contenuti</h3>
    <p>
      Stress Room applica una politica di <strong>tolleranza zero</strong> verso contenuti
      offensivi o uso improprio della funzione vocale e testuale, in conformità alla
      Guideline 1.2 di Apple App Store e alle Developer Policy di Google Play in materia
      di User Generated Content.
    </p>
    <p>È espressamente vietato utilizzare l'app per:</p>
    <ul>
      <li>generare o pronunciare contenuti che incitino odio, discriminazione o violenza verso persone o gruppi;</li>
      <li>minacciare, molestare, diffamare o intimidire persone reali identificabili;</li>
      <li>creare contenuti sessualmente espliciti, in particolare riguardanti minori;</li>
      <li>promuovere autolesionismo, suicidio, terrorismo o attività illegali;</li>
      <li>impersonare terzi o diffondere informazioni false a danno di altri;</li>
      <li>violare diritti di proprietà intellettuale, marchi o segreti commerciali.</li>
    </ul>
    <p>Disponiamo di:</p>
    <ul>
      <li>filtri automatici di moderazione su input testuale e vocale;</li>
      <li>un meccanismo di segnalazione (pulsante "Segnala") accessibile in app;</li>
      <li>la possibilità per l'utente di bloccare contenuti tramite la modalità Safe Mode;</li>
      <li>la facoltà di rimuovere contenuti e sospendere o chiudere account in caso di violazione, anche immediatamente e senza preavviso.</li>
    </ul>
    <p>
      Le segnalazioni sono prese in carico entro <strong>24 ore</strong>. Per segnalare
      contenuti illeciti scrivi a{" "}
      <a href="mailto:stressroom@mailcripty.com">stressroom@mailcripty.com</a>.
    </p>

    <h3>4. Contenuti generati dall'utente</h3>
    <p>
      Resti l'unico responsabile di ciò che inserisci o generi tramite l'app.
      Riconosci che eventuali risposte automatiche generate dal sistema (TTS, AI) sono
      output di intrattenimento e non costituiscono consigli professionali, medici o
      legali.
    </p>

    <h3>5. Servizi e contenuti di terzi</h3>
    <p>
      L'app può integrare servizi di terze parti (es. provider TTS, autenticazione,
      pagamenti). Tali servizi sono regolati dalle rispettive condizioni; non rispondiamo
      di malfunzionamenti o policy di terzi.
    </p>

    <h3>6. Aggiornamenti</h3>
    <p>
      Possiamo rilasciare aggiornamenti per migliorare sicurezza, funzionalità o
      conformità alle policy degli store. Alcuni aggiornamenti possono essere obbligatori
      per continuare a usare l'app.
    </p>

    <h3>7. Cessazione</h3>
    <p>
      Questa licenza resta valida finché non viene revocata. Possiamo cessarla in
      qualsiasi momento se violi l'EULA. Alla cessazione devi disinstallare l'app e
      cessare ogni uso.
    </p>

    <h3>8. Esclusione di garanzie e limitazione di responsabilità</h3>
    <p>
      L'app è fornita "AS IS". Nei limiti consentiti dalla legge, escludiamo ogni
      garanzia implicita di commerciabilità, idoneità a uno scopo specifico e non
      violazione. Apple e Google non sono parti del presente EULA e non sono responsabili
      dell'app o di eventuali reclami relativi alla stessa.
    </p>

    <h3>9. Beneficiario terzo (Apple / Google)</h3>
    <p>
      Riconosci che Apple Inc. e Google LLC sono <strong>terzi beneficiari</strong> del
      presente EULA e potranno farlo valere nei tuoi confronti relativamente all'uso
      dell'app distribuita tramite i rispettivi store.
    </p>

    <h3>10. Legge applicabile</h3>
    <p>
      Salvo diversa disposizione imperativa della legge del consumatore, il presente
      EULA è regolato dalla legge italiana, foro esclusivo Tribunale di Milano.
    </p>

    <h3>11. Contatti</h3>
    <p>
      Per qualsiasi questione relativa all'EULA scrivi a{" "}
      <a href="mailto:stressroom@mailcripty.com">stressroom@mailcripty.com</a>.
    </p>
  </>
);

const ContentRatingContent = () => (
  <>
    <h2>Valutazione contenuti</h2>
    <p>
      <strong>Stress Room</strong> è classificata come app con contenuti destinati esclusivamente a un
      pubblico di <strong>18 anni o più</strong>.
    </p>

    <h3>Contenuti previsti</h3>
    <p>L'app può includere:</p>
    <ul>
      <li>Linguaggio esplicito, volgare o fortemente colorito inserito volontariamente dall'utente.</li>
      <li>Sfoghi emotivi intensi, satira e riferimenti a situazioni stressanti o frustranti.</li>
      <li>Temi per adulti, riferimenti potenzialmente sensibili o argomenti di natura controversa.</li>
      <li>Contenuti generati dall'utente (UGC) trasformati in animazioni e risposte vocali.</li>
    </ul>

    <h3>Restrizioni d'età</h3>
    <p>
      L'accesso al servizio è riservato agli utenti che hanno compiuto <strong>18 anni</strong>.
      L'app richiede la conferma dell'età in fase di primo accesso. Se viene rilevato un account di minorenne,
      questo verrà chiuso e i dati eliminati.
    </p>

    <h3>Controllo genitori</h3>
    <p>
      Consigliamo alle famiglie di utilizzare i controlli parentali offerti da Apple App Store
      e Google Play per impedire l'installazione di app non adatte all'età del minore.
    </p>

    <h3>Proseguimento</h3>
    <p>
      Proseguendo con l'uso di Stress Room dichiari di essere consapevole della natura dei
      contenuti e di soddisfare i requisiti di età indicati nei Termini d'uso.
    </p>
  </>
);

export default Legal;
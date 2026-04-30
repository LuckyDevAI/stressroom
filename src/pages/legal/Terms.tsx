import LegalLayout from "./LegalLayout";

const Terms = () => (
  <LegalLayout title="Termini d'uso" updated="30 aprile 2026">
    <p>
      Benvenuto in <strong>Stress Room</strong> ("noi", "il Servizio"). Utilizzando l'app
      o il sito accetti integralmente questi Termini d'uso. Se non accetti, non utilizzare
      il Servizio.
    </p>

    <h2>1. Idoneità (18+)</h2>
    <p>
      Stress Room è riservato agli utenti che hanno compiuto <strong>18 anni</strong>.
      Registrandoti dichiari di soddisfare questo requisito. Se scopriamo che un utente è
      minorenne, l'account sarà chiuso e i dati eliminati.
    </p>

    <h2>2. Natura del Servizio</h2>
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

    <h2>3. Account e accesso</h2>
    <ul>
      <li>Sei responsabile della riservatezza delle credenziali.</li>
      <li>Devi fornire informazioni accurate in fase di registrazione.</li>
      <li>Possiamo sospendere o chiudere l'account in caso di violazione dei Termini o della EULA.</li>
    </ul>

    <h2>4. Contenuti dell'utente (UGC)</h2>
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

    <h2>5. Acquisti e abbonamenti</h2>
    <p>
      Eventuali acquisti in-app o abbonamenti sono gestiti tramite App Store, Google Play
      o il provider di pagamento integrato (es. Stripe). Le condizioni di rimborso
      seguono le policy della rispettiva piattaforma di distribuzione.
    </p>

    <h2>6. Disponibilità del Servizio</h2>
    <p>
      Ci impegniamo a mantenere il Servizio operativo, ma non garantiamo continuità
      ininterrotta. Possiamo modificare, sospendere o interrompere funzionalità in
      qualsiasi momento.
    </p>

    <h2>7. Limitazione di responsabilità</h2>
    <p>
      Nei limiti consentiti dalla legge, Stress Room è fornito "così com'è". Non
      rispondiamo di danni indiretti, incidentali o conseguenti derivanti dall'uso
      del Servizio. Nulla in questi Termini esclude responsabilità inderogabili
      per legge (es. dolo, colpa grave, danni alla persona).
    </p>

    <h2>8. Legge applicabile</h2>
    <p>
      I presenti Termini sono regolati dalla legge italiana. Foro competente
      esclusivo: Tribunale di Milano, salvo norme imperative a tutela del
      consumatore.
    </p>

    <h2>9. Modifiche</h2>
    <p>
      Possiamo aggiornare questi Termini. Modifiche sostanziali saranno notificate
      in app o via email; l'uso continuato dopo la notifica vale come accettazione.
    </p>
  </LegalLayout>
);

export default Terms;
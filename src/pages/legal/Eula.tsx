import LegalLayout from "./LegalLayout";

const Eula = () => (
  <LegalLayout title="EULA — Licenza d'uso" updated="30 aprile 2026">
    <p>
      Il presente <strong>Contratto di Licenza con l'Utente Finale</strong> ("EULA") è
      stipulato tra te e <strong>Stress Room</strong> e regola l'uso dell'applicazione
      mobile e web. È conforme allo Standard EULA di Apple e ai requisiti UGC di Google
      Play. Installando o utilizzando l'app accetti questo EULA. Se non accetti, non
      utilizzare l'app.
    </p>

    <h2>1. Concessione di licenza</h2>
    <p>
      Ti concediamo una licenza personale, non trasferibile, non esclusiva e revocabile
      per installare e utilizzare l'app sui dispositivi che possiedi o controlli, nei
      limiti consentiti dalle Usage Rules dell'App Store di Apple e dei Termini di
      Google Play.
    </p>

    <h2>2. Restrizioni</h2>
    <p>Non puoi:</p>
    <ul>
      <li>copiare, decompilare, sottoporre a reverse engineering o modificare l'app, salvo nei limiti di legge;</li>
      <li>noleggiare, vendere, sublicenziare o ridistribuire l'app;</li>
      <li>aggirare misure di sicurezza, moderazione o limitazioni tecniche;</li>
      <li>utilizzare l'app per scopi illegali o in violazione di diritti di terzi.</li>
    </ul>

    <h2>3. Politica di tolleranza zero verso uso improprio dei contenuti</h2>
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
    <p>
      Disponiamo di:
    </p>
    <ul>
      <li>filtri automatici di moderazione su input testuale e vocale;</li>
      <li>un meccanismo di segnalazione (pulsante "Segnala") accessibile in app;</li>
      <li>la possibilità per l'utente di bloccare contenuti tramite la modalità Safe Mode;</li>
      <li>la facoltà di rimuovere contenuti e sospendere o chiudere account in caso di violazione, anche immediatamente e senza preavviso.</li>
    </ul>
    <p>
      Le segnalazioni sono prese in carico entro <strong>24 ore</strong>. Per segnalare
      contenuti illeciti scrivi a{" "}
      <a href="mailto:abuse@stressroom.fun">abuse@stressroom.fun</a>.
    </p>

    <h2>4. Contenuti generati dall'utente</h2>
    <p>
      Resti l'unico responsabile di ciò che inserisci o generi tramite l'app.
      Riconosci che eventuali risposte automatiche generate dal sistema (TTS, AI) sono
      output di intrattenimento e non costituiscono consigli professionali, medici o
      legali.
    </p>

    <h2>5. Servizi e contenuti di terzi</h2>
    <p>
      L'app può integrare servizi di terze parti (es. provider TTS, autenticazione,
      pagamenti). Tali servizi sono regolati dalle rispettive condizioni; non rispondiamo
      di malfunzionamenti o policy di terzi.
    </p>

    <h2>6. Aggiornamenti</h2>
    <p>
      Possiamo rilasciare aggiornamenti per migliorare sicurezza, funzionalità o
      conformità alle policy degli store. Alcuni aggiornamenti possono essere obbligatori
      per continuare a usare l'app.
    </p>

    <h2>7. Cessazione</h2>
    <p>
      Questa licenza resta valida finché non viene revocata. Possiamo cessarla in
      qualsiasi momento se violi l'EULA. Alla cessazione devi disinstallare l'app e
      cessare ogni uso.
    </p>

    <h2>8. Esclusione di garanzie e limitazione di responsabilità</h2>
    <p>
      L'app è fornita "AS IS". Nei limiti consentiti dalla legge, escludiamo ogni
      garanzia implicita di commerciabilità, idoneità a uno scopo specifico e non
      violazione. Apple e Google non sono parti del presente EULA e non sono responsabili
      dell'app o di eventuali reclami relativi alla stessa.
    </p>

    <h2>9. Beneficiario terzo (Apple / Google)</h2>
    <p>
      Riconosci che Apple Inc. e Google LLC sono <strong>terzi beneficiari</strong> del
      presente EULA e potranno farlo valere nei tuoi confronti relativamente all'uso
      dell'app distribuita tramite i rispettivi store.
    </p>

    <h2>10. Legge applicabile</h2>
    <p>
      Salvo diversa disposizione imperativa della legge del consumatore, il presente
      EULA è regolato dalla legge italiana, foro esclusivo Tribunale di Milano.
    </p>

    <h2>11. Contatti</h2>
    <p>
      Per qualsiasi questione relativa all'EULA scrivi a{" "}
      <a href="mailto:legal@stressroom.fun">legal@stressroom.fun</a>.
    </p>
  </LegalLayout>
);

export default Eula;
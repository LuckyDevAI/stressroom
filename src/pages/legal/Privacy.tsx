import LegalLayout from "./LegalLayout";

const Privacy = () => (
  <LegalLayout title="Informativa Privacy" updated="30 aprile 2026">
    <p>
      La presente informativa descrive come <strong>Stress Room</strong> tratta i dati
      personali degli utenti, in conformità al GDPR (Reg. UE 2016/679) e alle linee guida
      di Apple App Store e Google Play.
    </p>

    <h2>1. Titolare del trattamento</h2>
    <p>
      Stress Room — contatto:{" "}
      <a href="mailto:privacy@stressroom.fun">privacy@stressroom.fun</a>.
    </p>

    <h2>2. Dati raccolti</h2>
    <ul>
      <li><strong>Account</strong>: email e password cifrata.</li>
      <li><strong>Contenuti utente</strong>: testi e trascrizioni vocali inseriti nell'app.</li>
      <li>
        <strong>Audio del microfono</strong>: elaborato in tempo reale per la trascrizione.
        Su mobile, quando possibile, l'elaborazione avviene <em>on-device</em>; nessun
        file audio viene archiviato sui nostri server.
      </li>
      <li><strong>Dati tecnici</strong>: lingua del dispositivo, sistema operativo, log di errore anonimi.</li>
      <li><strong>Pagamenti</strong>: gestiti dai provider (Apple, Google, Stripe); non riceviamo dati di carta.</li>
    </ul>

    <h2>3. Finalità e basi giuridiche</h2>
    <ul>
      <li>Erogare il Servizio (esecuzione contratto, art. 6.1.b GDPR).</li>
      <li>Moderare contenuti illeciti (obbligo legale e legittimo interesse, art. 6.1.c/f).</li>
      <li>Sicurezza e prevenzione abusi (legittimo interesse).</li>
      <li>Adempimenti fiscali (obbligo legale).</li>
    </ul>

    <h2>4. Conservazione</h2>
    <ul>
      <li>Account: finché attivo + 30 giorni dopo la cancellazione.</li>
      <li>Contenuti utente: massimo 90 giorni, poi anonimizzati o cancellati.</li>
      <li>Log tecnici: 30 giorni.</li>
    </ul>

    <h2>5. Destinatari e trasferimenti</h2>
    <p>
      Utilizziamo fornitori che agiscono come responsabili del trattamento:
    </p>
    <ul>
      <li>Backend e database (Lovable Cloud / Supabase — UE).</li>
      <li>Provider TTS / AI per generare risposte vocali (extra-UE con clausole standard SCC).</li>
      <li>Provider di pagamento (Apple, Google, Stripe).</li>
    </ul>

    <h2>6. I tuoi diritti</h2>
    <p>
      Hai diritto di accesso, rettifica, cancellazione, limitazione, portabilità e
      opposizione. Scrivi a{" "}
      <a href="mailto:privacy@stressroom.fun">privacy@stressroom.fun</a>. Puoi inoltre
      proporre reclamo al Garante Privacy.
    </p>

    <h2>7. Minori</h2>
    <p>
      Il Servizio è riservato ai maggiorenni (18+). Non raccogliamo consapevolmente dati
      di minori. Se vieni a conoscenza di un account di minore, segnalalo: lo elimineremo.
    </p>

    <h2>8. Cookie e tracker</h2>
    <p>
      Sul sito web utilizziamo cookie tecnici essenziali. Eventuali cookie analitici
      richiedono consenso esplicito. Nelle app native non vengono usati cookie pubblicitari
      di terze parti.
    </p>

    <h2>9. Modifiche</h2>
    <p>
      Aggiorneremo questa informativa in caso di modifiche al trattamento. La data in alto
      indica l'ultima revisione.
    </p>
  </LegalLayout>
);

export default Privacy;
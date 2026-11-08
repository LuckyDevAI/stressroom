# Stress Room — sorgenti, desktop e app mobili

## Contenuto e limiti del pacchetto

Questa copia contiene i sorgenti del sito, le funzioni Cloud, le migrazioni dello schema,
i sorgenti Electron, le immagini presenti nel progetto e le istruzioni GitHub per Android/iPhone.
Non contiene account, dati degli utenti, chiavi private, certificati, file ambiente,
dipendenze installate o risultati di compilazione. I riferimenti `.asset.json` indicano
file esterni: i quattro archivi desktop si scaricano separatamente da https://stressroom.app/download.

`SHA256SUMS.txt` identifica i file della copia. `INVENTARIO-LICENZE.md` riporta le licenze dichiarate
nel lockfile; non sostituisce la lettura delle licenze originali. Conservare questa copia insieme
alle prove di creazione e ai contratti/licenze dei contenuti.

Il pacchetto è materiale da esaminare per un eventuale deposito: non è una pratica SIAE già compilata
né una garanzia di registrazione o titolarità esclusiva. Verificare sul sito ufficiale SIAE
la procedura corrente del Registro pubblico speciale per i programmi per elaboratore,
incluse firme, modalità di invio, requisiti di pubblicazione e documentazione.
Il deposito non attribuisce automaticamente diritti su librerie di terzi, immagini, font
o codice generato con AI. Nessuna dichiarazione di esclusività viene resa da questi file.

## Desktop disponibili

Windows x64, macOS Apple Silicon, macOS Intel e Linux x64 sono già disponibili su `/download`.
Sono applicazioni Electron online non firmate. L'avvio sui quattro sistemi non è stato verificato qui.
Le API di AI, voce Cloud, accesso e pagamento richiedono una connessione internet.

## GitHub: ottenere i file Android e Apple

1. Collega questo progetto al tuo repository con **Export to GitHub** nelle impostazioni Lovable.
2. Nel repository GitHub, apri **Settings → Secrets and variables → Actions → Variables**.
   Configura `VITE_SUPABASE_URL` e `VITE_SUPABASE_PUBLISHABLE_KEY` con i valori pubblici della
   configurazione del progetto. Non usare chiavi amministrative o chiavi di AI/pagamento.
   I file `.env` non devono essere condivisi nel pacchetto di deposito.
3. Apri **Actions → Stress Room - Android e iPhone → Run workflow**.
4. Senza attivare l'opzione IPA firmato, il processo produce:
   - **StressRoom-Android-APK**: APK debug, firmato con una chiave di prova. Installabile su Android
     consentendo l'installazione da questa fonte; non è un pacchetto di pubblicazione Play Store.
   - **StressRoom-iOS-Simulator**: archivio `.app` per simulatore, non installabile su un iPhone reale.
5. Scarica i risultati nella sezione **Artifacts** dell'esecuzione completata, entro 30 giorni.

Le compilazioni usano computer GitHub, compreso un computer macOS per Apple: non serve un Mac personale.
Il tempo di esecuzione può consumare la quota GitHub Actions o avere un costo secondo il tuo piano.
Questi processi sono preparati nel progetto ma devono ancora essere eseguiti nel tuo repository.

### IPA per iPhone reale

Serve un account Apple Developer e un profilo di distribuzione adatto al dispositivo o al canale scelto.
L'identificativo attualmente presente nel progetto è `app.lovable.18237685b70b499eb5c8bc11b38c2e2a`:
registralo nell'account Apple oppure concorda un identificativo definitivo prima della prima pubblicazione.
Cambiarlo dopo una pubblicazione crea una nuova identità dell'app.

In **Secrets** di GitHub configura senza incollarli in chat:
- `APPLE_CERTIFICATE_P12_BASE64`: certificato con chiave privata esportato in P12 e codificato base64.
- `APPLE_CERTIFICATE_PASSWORD`: password del P12.
- `APPLE_PROVISION_PROFILE_BASE64`: profilo Apple codificato base64.
- `APPLE_KEYCHAIN_PASSWORD`: password del portachiavi temporaneo di compilazione.

In **Variables** configura `APPLE_TEAM_ID` e `APPLE_EXPORT_METHOD`:
`development`, `ad-hoc`, `app-store` o `enterprise`, coerente con certificato e profilo.
Un profilo development/ad-hoc limita l'installazione ai dispositivi registrati.
Attiva **Genera anche IPA firmato** ed esegui il processo. Il risultato sarà **StressRoom-iPhone-IPA**.
Il certificato e il profilo vengono eliminati dal computer di compilazione al termine del processo.
Proteggi il repository e gli accessi ai segreti Apple. La disponibilità di un IPA non implica
approvazione App Store; privacy, pagamenti, valutazione 18+ e requisiti degli store richiedono verifica.

## Riprodurre i sorgenti

Node 22 e npm sono il riferimento delle compilazioni. Esegui `npm ci --legacy-peer-deps`, quindi `npm run build`.
Il lockfile npm è la fonte delle versioni ripetibili. La configurazione pubblica Cloud è necessaria
per usare l'app. Le chiavi private rimangono esclusivamente nel Cloud.
I progetti nativi vengono generati dal workflow; `scripts/prepare-native.mjs` applica le impostazioni
di privacy alla copia generata. Le risorse web sono incluse nell'app, senza collegamento alla preview temporanea.
Dopo aggiornamenti, sincronizza la copia locale dal repository ed esegui `npx cap sync` prima di ricompilare.

Il TTS nativo è già presente. La dettatura usa ancora Web Speech: non è garantita sulle WebView
Android/iPhone e deve essere provata sui telefoni reali. Anche login social e checkout devono essere
collaudati sui dispositivi prima della distribuzione. Nessuna nuova integrazione STT nativa è inclusa.

Guida: https://capacitorjs.com/docs/getting-started e blog https://capacitorjs.com/blog.

## Creare nuovamente una copia pulita

Esegui `python3 scripts/export-deposit.py /tmp/StressRoom-Sorgenti.zip`.
Controlla l'elenco dei file e i checksum prima di consegnare la copia.
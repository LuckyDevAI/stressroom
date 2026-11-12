import LanguageSwitcher from "@/components/LanguageSwitcher";
import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowDownToLine, Apple, Monitor, Smartphone, Globe, Check, Download as DownloadIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import SiteFooter from "@/components/SiteFooter";
import { useInstallApp } from "@/hooks/useInstallApp";
import iconSkull from "@/assets/icon-angry-1.png";
import windows from "@/assets/downloads/StressRoom-windows-x64.zip.asset.json";
import macArm from "@/assets/downloads/StressRoom-macos-arm64.zip.asset.json";
import macIntel from "@/assets/downloads/StressRoom-macos-x64.zip.asset.json";
import linux from "@/assets/downloads/StressRoom-linux-x64.tar.gz.asset.json";

const releases = [
  { name: "Windows", detail: "Windows 10 / 11 · x64", icon: Monitor, files: [{ label: "Scarica ZIP", asset: windows }] },
  { name: "macOS", detail: "Apple Silicon e Intel", icon: Apple, files: [{ label: "Apple Silicon", asset: macArm }, { label: "Intel", asset: macIntel }] },
  { name: "Linux", detail: "Linux · x64", icon: Monitor, files: [{ label: "Scarica TAR.GZ", asset: linux }] },
];

export default function Download() {
  const { canInstall, installed, install } = useInstallApp();
  const [instructions, setInstructions] = useState(false);
  return (
    <div className="min-h-screen bg-background">
      <header className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-5">
        <Link to="/" className="flex items-center gap-3 font-display text-lg font-bold"><img src={iconSkull} alt="" className="h-10 w-10" />Stress Room</Link>
        <div className="flex items-center gap-2">
        <Button asChild variant="ghost" size="sm"><Link to="/download"><DownloadIcon className="mr-2 h-4 w-4" />Download</Link></Button>
        <LanguageSwitcher />
        <Button asChild variant="ghost" size="icon" aria-label="Torna all’app"><Link to="/"><ArrowLeft className="h-4 w-4" /></Link></Button>
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-4 pb-32">
        <section className="py-10 text-center sm:py-14">
          <img src={iconSkull} alt="Logo Stress Room" className="mx-auto mb-5 h-24 w-24" />
          <h1 className="font-display text-4xl font-bold sm:text-5xl">Stress Room <span className="text-primary">Download</span></h1>
          <p className="mt-5 text-muted-foreground">Sul telefono, sul computer o nel browser.</p>
          <p className="mt-2 text-sm text-muted-foreground">18+ · Stesso account e abbonamento · Connessione internet richiesta</p>
        </section>
        <section className="grid gap-6 border-y border-border py-8 sm:grid-cols-[1fr_auto] sm:items-center">
          <div className="flex gap-4"><Smartphone className="h-8 w-8 shrink-0 text-primary" /><div><h2 className="font-display text-2xl">Installa la PWA</h2><p className="mt-2 text-sm text-muted-foreground">iPhone, iPad, Android, Windows e macOS</p></div></div>
          <Button className="h-12" disabled={installed} onClick={async () => { if (!canInstall || !(await install())) setInstructions(true); }}>{installed ? <Check className="mr-2 h-4 w-4" /> : <ArrowDownToLine className="mr-2 h-4 w-4" />}{installed ? "Già installata" : "Installa Stress Room"}</Button>
        </section>
        <section className="py-10">
          <h2 className="font-display text-2xl">App desktop <span className="text-sm font-normal text-muted-foreground">Electron</span></h2>
          <div className="mt-6 grid grid-cols-3 gap-2 sm:gap-4">
            {releases.map(({ name, detail, icon: Icon, files }) => <article key={name} className="flex aspect-square min-h-44 w-full min-w-0 flex-col items-center justify-center gap-2 rounded-lg border border-border bg-card p-2 text-center sm:min-h-48 sm:gap-3 sm:p-4">
              <Icon className="h-6 w-6 shrink-0 text-primary sm:h-8 sm:w-8" /><h3 className="font-display text-sm sm:text-xl">{name}</h3><p className="hidden text-sm text-muted-foreground md:block">{detail}</p>
              <div className="flex h-20 w-full shrink-0 flex-col items-center gap-2">{files.map(({ label, asset }) => <Button asChild variant="outline" size="sm" key={asset.asset_id} className="h-9 w-full max-w-36 shrink-0 gap-1 px-1 text-xs sm:gap-2 sm:px-3 sm:text-sm"><a href={asset.url} download={asset.original_filename} aria-label={`${name}: ${label}`} title={`${detail} · ${label}`}><ArrowDownToLine className="h-3 w-3 shrink-0 sm:h-4 sm:w-4" /><span className="whitespace-nowrap">{label === "Scarica ZIP" ? "ZIP" : label === "Scarica TAR.GZ" ? "TAR.GZ" : label === "Apple Silicon" ? "Silicon" : label}</span></a></Button>)}</div>
            </article>)}
          </div>
          <p className="mt-5 text-sm leading-relaxed text-muted-foreground">Estrai l’archivio e apri Stress Room. Su macOS sposta l’app in Applicazioni. Queste versioni non sono firmate: il sistema potrebbe bloccarne l’apertura. In alternativa usa la PWA.</p>
          <p className="mt-3 text-sm text-muted-foreground">Nel desktop usa email e password. Per l’accesso Google o Apple e la dettatura vocale usa il sito web o la PWA.</p>
        </section>
        <section className="flex flex-wrap items-center justify-between gap-4 border-t border-border py-7">
          <div className="flex items-center gap-3"><Globe className="h-5 w-5 text-primary" /><h2 className="font-display text-xl">Preferisci il sito web?</h2></div>
          <Button asChild variant="secondary"><Link to="/">Apri Stress Room</Link></Button>
        </section>
      </main>
      <SiteFooter />
      <Dialog open={instructions} onOpenChange={setInstructions}><DialogContent><DialogHeader><DialogTitle>Installa Stress Room</DialogTitle></DialogHeader>
        <div className="space-y-4 text-sm leading-relaxed"><p><strong>iPhone / iPad:</strong> apri stressroom.app in Safari, tocca Condividi e scegli “Aggiungi alla schermata Home”.</p><p><strong>Android:</strong> apri stressroom.app in Chrome e scegli “Aggiungi a schermata Home” o “Installa app” dal menu.</p><p><strong>Computer:</strong> apri stressroom.app in Chrome o Edge e scegli “Installa” dal menu del browser. Su Safari per Mac scegli File → Aggiungi al Dock.</p></div>
        <Button asChild><a href="https://stressroom.app/download" target="_blank" rel="noopener noreferrer">Apri il sito pubblicato</a></Button>
      </DialogContent></Dialog>
    </div>
  );
}
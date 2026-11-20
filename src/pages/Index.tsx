import { useState, useRef, useEffect, useMemo } from "react";
import confetti from "canvas-confetti";
import { Flame, Zap, Scissors, Wind, Sparkles, Mic, MicOff, Volume2, VolumeX, Download } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import iconSkull from "@/assets/icon-angry-1.png";
import iconFist from "@/assets/icon-angry-3.png";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import IntensitySlider from "@/components/IntensitySlider";
import { LANGUAGES, LangCode, getTranslation, getIntensityLabel, getIntensityHint, resolveInitialLang } from "@/lib/i18n";
import { useSpeechRecognition } from "@/hooks/useSpeechRecognition";
import { useTTS } from "@/hooks/useTTS";
import { usePlan } from "@/hooks/usePlan";
import { useIsAdmin } from "@/hooks/useIsAdmin";
import MicLevelMeter from "@/components/MicLevelMeter";
import { supabase } from "@/integrations/supabase/client";
import { logServiceStatus } from "@/lib/serviceStatus";
import SafeModeBadge from "@/components/SafeModeBadge";
import ReportButton from "@/components/ReportButton";
import MobileFooter from "@/components/MobileFooter";
import QuickActionPill from "@/components/QuickActionPill";
import ProfileSheet from "@/components/ProfileSheet";
import AccountButton from "@/components/AccountButton";
import CrisisDialog from "@/components/CrisisDialog";
import { detectCrisis } from "@/lib/crisis";

type Method = "burn" | "explode" | "shred" | "vortex";

const METHOD_META: { id: Method; icon: typeof Flame }[] = [
  { id: "burn",    icon: Flame },
  { id: "explode", icon: Zap },
  { id: "shred",   icon: Scissors },
  { id: "vortex",  icon: Wind },
];

interface Vented { id: number; text: string; method: Method; intensity: number; }

const Index = () => {
  const [lang, setLangState] = useState<LangCode>(() => resolveInitialLang());
  const setLang = (code: LangCode) => {
    setLangState(code);
    try { localStorage.setItem("sr_lang", code); } catch {}
  };
  const [text, setText] = useState("");
  const [method, setMethod] = useState<Method>("burn");
  const [intensity, setIntensity] = useState<number>(7);
  const [destroying, setDestroying] = useState<Vented | null>(null);
  const [count, setCount] = useState(0);
  const [shake, setShake] = useState(false);
  const [promptIdx, setPromptIdx] = useState(0);
  const [ttsEnabled, setTtsEnabled] = useState(true);
  const [roast, setRoast] = useState<string | null>(null);
  const [roastLoading, setRoastLoading] = useState(false);
  const [crisisOpen, setCrisisOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const tts = useTTS();
  const plan = usePlan();
  const { isAdmin } = useIsAdmin();
  const canHd = plan.status === "lifetime" || !!isAdmin;
  const [hdVoice, setHdVoice] = useState(() => localStorage.getItem("sr_tts_hd") === "1");
  useEffect(() => { localStorage.setItem("sr_tts_hd", hdVoice ? "1" : "0"); }, [hdVoice]);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const t = useMemo(() => getTranslation(lang), [lang]);
  const langInfo = useMemo(() => LANGUAGES.find((l) => l.code === lang) ?? LANGUAGES[0], [lang]);
  const isRTL = !!langInfo.rtl;
  const intensityLabel = getIntensityLabel(lang);
  const intensityHints = getIntensityHint(lang);

  const stt = useSpeechRecognition({
    language: lang,
    onFinalText: (chunk) => setText((prev) => (prev ? prev + " " : "") + chunk.trim()),
  });
  const isListening = stt.status === "listening" || stt.status === "processing";

  useEffect(() => {
    setPromptIdx(Math.floor(Math.random() * 5));
    const storedIntensity = Number(localStorage.getItem("sr_intensity"));
    if (storedIntensity >= 1 && storedIntensity <= 10) setIntensity(storedIntensity);
    const storedMethod = localStorage.getItem("sr_method") as Method | null;
    if (storedMethod && ["burn","explode","shred","vortex"].includes(storedMethod)) {
      setMethod(storedMethod);
    }
    const storedTts = localStorage.getItem("sr_tts");
    if (storedTts !== null) setTtsEnabled(storedTts === "1");
  }, []);

  useEffect(() => { localStorage.setItem("sr_intensity", String(intensity)); }, [intensity]);
  useEffect(() => { localStorage.setItem("sr_method", method); }, [method]);
  useEffect(() => { localStorage.setItem("sr_tts", ttsEnabled ? "1" : "0"); }, [ttsEnabled]);

  useEffect(() => {
    localStorage.setItem("sr_lang", lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = isRTL ? "rtl" : "ltr";
    document.title = `${t.tagline} — ${t.heroLine3}`;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", t.heroSub);
  }, [lang, isRTL, t]);

  const triggerShake = (hard = false) => {
    setShake(true);
    // duration scales: 200ms (low) → 1800ms (max). Hard hits get full intensity-based scale.
    const base = hard ? 400 + intensity * 140 : 200 + intensity * 50;
    setTimeout(() => setShake(false), base);
  };

  const playTTS = (roastText: string) => tts.speak(roastText, lang, canHd && hdVoice);

  const handleHome = () => window.scrollTo({ top: 0, behavior: "smooth" });
  const handleChat = () => {
    textareaRef.current?.focus();
    textareaRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    toast.info(t.heroLine3, { position: "top-center" });
  };
  const handleProfile = () => setProfileOpen(true);
  const routerLocation = useLocation();
  useEffect(() => {
    if ((routerLocation.state as { openProfile?: boolean } | null)?.openProfile) setProfileOpen(true);
  }, [routerLocation.state]);
  const handleShare = async () => {
    const shareData = {
      title: t.tagline,
      text: `${t.heroLine1} ${t.heroAll} ${t.heroLine2}`,
      url: window.location.origin,
    };
    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(window.location.origin);
        toast.success("Link copiato!", { position: "top-center" });
      }
    } catch {
      // user cancelled or share failed
    }
  };

  const fetchRoast = async (input: string): Promise<string | null> => {
    setRoastLoading(true);
    try {
      const { data, error } = await supabase.functions.invoke("roast-validate", {
        body: { text: input, lang },
      });
      if (error) throw error;
      const r = (data as any)?.roast as string | undefined;
      logServiceStatus("roast", true);
      return r && r.length > 0 ? r : null;
    } catch (e) {
      console.warn("roast failed:", e);
      logServiceStatus("roast", false, e);
      return null;
    } finally {
      setRoastLoading(false);
    }
  };

  const runConfetti = () => {
    const colors = ["#ef2b2b", "#ff7a1a", "#ffd11a", "#22c55e", "#1aa3ff"];
    const k = intensity / 10;
    const main = Math.round(20 + 200 * k);
    const side = Math.round(10 + 140 * k);
    const velocity = 30 + 50 * k;
    const spread = 50 + 70 * k;
    const scalar = 0.8 + 0.7 * k;
    confetti({ particleCount: main, spread, startVelocity: velocity, origin: { y: 0.55 }, colors, shapes: ["square", "circle"], scalar });
    if (intensity >= 3) {
      setTimeout(() => confetti({ particleCount: side, angle: 60, spread: spread * 0.8, origin: { x: 0, y: 0.7 }, colors, scalar }), 150);
      setTimeout(() => confetti({ particleCount: side, angle: 120, spread: spread * 0.8, origin: { x: 1, y: 0.7 }, colors, scalar }), 250);
    }
    if (intensity >= 8) {
      setTimeout(() => confetti({ particleCount: Math.round(side * 1.2), startVelocity: velocity * 1.2, spread: 160, origin: { y: 0.2 }, colors, scalar }), 400);
    }
  };

  const obliterate = async () => {
    if (!text.trim()) { triggerShake(); return; }
    const id = Date.now();
    const userText = text.trim();
    if (detectCrisis(userText)) { setCrisisOpen(true); return; }
    setText("");
    triggerShake(true);

    // 1) Fetch roast from OpenRouter
    const roastText = await fetchRoast(userText);

    // 2) Show roast on screen for 5s, fire TTS in parallel
    if (roastText) {
      setRoast(roastText);
      // Wait for the 5s display AND for the voice to finish (max 30s safety cap)
      const voice = ttsEnabled ? playTTS(roastText).catch(() => {}) : Promise.resolve();
      await Promise.all([
        new Promise((r) => setTimeout(r, 5000)),
        Promise.race([voice, new Promise((r) => setTimeout(r, 30000))]),
      ]);
      setRoast(null);
    }

    // 3) Fire destruction animation + confetti
    setDestroying({ id, text: userText, method, intensity });
    triggerShake(true);
    runConfetti();
    setCount((c) => c + 1);
    setTimeout(() => setDestroying(null), 1800);
  };

  const prompt = t.prompts[promptIdx % t.prompts.length];

  return (
    <div ref={rootRef} dir={isRTL ? "rtl" : "ltr"} className={`grain relative min-h-screen overflow-hidden ${shake ? "animate-shake-hard" : ""}`}>
      <div className="pointer-events-none absolute -top-32 -left-32 h-[500px] w-[500px] rounded-full bg-primary/30 blur-3xl animate-blob" />
      <div className="pointer-events-none absolute top-1/3 -right-40 h-[600px] w-[600px] rounded-full bg-secondary/25 blur-3xl animate-blob" style={{ animationDelay: "-6s" }} />
      <div className="pointer-events-none absolute bottom-0 left-1/3 h-[500px] w-[500px] rounded-full bg-accent/30 blur-3xl animate-blob" style={{ animationDelay: "-12s" }} />

      {/* Decorative fist watermarks */}
      <img
        src={iconFist}
        alt=""
        aria-hidden="true"
        loading="lazy"
        width={320}
        height={320}
        className="pointer-events-none absolute -right-16 top-32 hidden h-64 w-64 rotate-12 opacity-10 blur-[1px] md:block"
      />
      <img
        src={iconFist}
        alt=""
        aria-hidden="true"
        loading="lazy"
        width={280}
        height={280}
        className="pointer-events-none absolute -left-20 bottom-40 hidden h-56 w-56 -rotate-12 opacity-[0.07] blur-[1px] lg:block"
      />

      <main className="relative z-10 mx-auto flex min-h-screen max-w-5xl flex-col px-6 py-10 pb-32 lg:pb-10">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="relative h-11 w-11 overflow-hidden rounded-2xl shadow-glow">
              <img
                src={iconSkull}
                alt="Stress Room logo"
                width={44}
                height={44}
                className="h-full w-full object-cover"
              />
              <span className="absolute inset-0 rounded-2xl animate-pulse-ring" />
            </div>
            <div>
              <p className="font-display text-xl font-bold tracking-tight">{t.tagline}</p>
              <p className="text-xs text-muted-foreground -mt-0.5">{t.brandSub}</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-end gap-2">
            <Button asChild variant="ghost" size="sm"><Link to="/download"><Download className="mr-2 h-4 w-4" />Download</Link></Button>
            <LanguageSwitcher value={lang} onChange={setLang} label={t.language} />
            <div className="hidden items-center gap-2 rounded-full border border-border bg-card/60 px-4 py-2 backdrop-blur sm:flex">
              <Sparkles className="h-4 w-4 text-electric" />
              <span className="font-display text-sm font-bold">{count}</span>
              <span className="text-xs text-muted-foreground">{t.obliterated}</span>
            </div>
            <SafeModeBadge />
            <ReportButton />
            <AccountButton onOpen={handleProfile} />
          </div>
        </header>

        <section className="mt-10 px-2 text-center sm:mt-12 sm:px-0 md:mt-20">
          <span className="inline-flex items-center gap-2.5 whitespace-nowrap rounded-full border border-primary/40 bg-white px-3.5 py-1.5 font-display text-[clamp(12px,4vw,19px)] font-extrabold uppercase tracking-wide sm:gap-5 sm:px-7 sm:py-2.5 sm:text-[17px] sm:tracking-widest md:text-[19px]">
            <span className="h-2.5 w-2.5 rounded-full bg-primary animate-pulse sm:h-3.5 sm:w-3.5" />
            <span style={{ color: "rgb(255, 5, 3)" }}>{t.liveBadge}</span>
          </span>
          <h1
            className="mx-auto mt-6 max-w-[18ch] break-words font-display font-extrabold leading-[1.08] tracking-tight [overflow-wrap:anywhere] sm:max-w-none"
            style={{ fontSize: "clamp(2.25rem, 8vw + 0.5rem, 7.5rem)" }}
          >
            <span className="inline-block">{t.heroLine1}</span>{" "}
            <span className="inline-block px-1 pb-1 italic text-chaos sm:px-2 sm:pb-2">
              {t.heroAll}
            </span>
            <br />
            <span className="inline-block">{t.heroLine2}</span>
            <br />
            <span className="inline-block px-1 text-chaos sm:px-2">{t.heroLine3}</span>
          </h1>
          <p
            className="mx-auto mt-6 max-w-xl whitespace-pre-line leading-relaxed text-muted-foreground"
            style={{ fontSize: "clamp(1rem, 1.2vw + 0.75rem, 1.25rem)" }}
          >
            {t.heroSub}
          </p>
        </section>

        <section className="relative mt-12 md:mt-16">
          <div className="relative rounded-3xl border-2 border-border bg-card/70 p-6 shadow-chaos backdrop-blur md:p-8">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-chaos px-4 py-1 font-display text-xs font-bold uppercase tracking-widest text-primary-foreground">
              {t.ventLabel}
            </div>

            <label htmlFor="vent" className="mb-3 block text-center text-sm font-medium text-muted-foreground">
              {prompt}
            </label>
            <textarea
              id="vent"
              ref={textareaRef}
              value={text}
              onChange={(e) => setText(e.target.value.toUpperCase())}
              placeholder={t.placeholder}
              rows={6}
              dir={isRTL ? "rtl" : "ltr"}
              className="w-full resize-none rounded-2xl border border-border bg-background/60 p-5 font-body text-lg uppercase leading-snug text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none focus:ring-4 focus:ring-primary/20"
            />
            {stt.interim && (
              <p className="mt-2 rounded-lg bg-primary/10 px-3 py-2 text-sm uppercase italic text-primary">
                {stt.interim}
              </p>
            )}
            {stt.error && (
              <p className="mt-2 px-2 text-center text-xs uppercase text-destructive break-words">{stt.error}</p>
            )}

            <div className="mt-2 grid grid-cols-3 items-center gap-3 text-xs text-muted-foreground">
              <span className="text-center">{t.charCount(text.length)}</span>
              <div className="flex items-center justify-center gap-3">
                {stt.isSupported && (
                  <div className="flex items-center gap-3">
                    <MicLevelMeter active={isListening} />
                    <div className="flex flex-col items-center gap-1">
                      <button
                        type="button"
                        onClick={() => setTtsEnabled((v) => !v)}
                        aria-label={ttsEnabled ? "Disable voice" : "Enable voice"}
                        title={ttsEnabled ? "Voice ON" : "Voice OFF"}
                        className={`grid h-12 w-20 place-items-center rounded-2xl border-2 transition-all duration-200 hover:scale-105 hover:-translate-y-0.5 hover:shadow-glow active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background ${
                          ttsEnabled
                            ? "border-primary bg-primary/20 text-primary shadow-glow"
                            : "border-border bg-background/60 text-muted-foreground hover:border-primary/60 hover:text-primary"
                        }`}
                      >
                        {ttsEnabled ? <Volume2 className="h-6 w-6 transition-transform group-active:scale-90" /> : <VolumeX className="h-6 w-6" />}
                      </button>
                      <span className={`font-display text-[11px] font-bold uppercase tracking-widest ${ttsEnabled ? "text-primary" : "text-muted-foreground"}`}>TTS</span>
                      {canHd && (
                        <button
                          type="button"
                          onClick={() => setHdVoice((v) => !v)}
                          title="Voce realistica (abbonati)"
                          className={`rounded-full border px-2 text-[10px] font-bold uppercase tracking-widest transition-colors ${hdVoice ? "border-primary bg-primary/20 text-primary" : "border-border text-muted-foreground"}`}
                        >
                          HD {hdVoice ? "ON" : "OFF"}
                        </button>
                      )}
                    </div>
                    <div className="flex flex-col items-center gap-1">
                      <button
                        type="button"
                        onClick={stt.toggle}
                        aria-label={isListening ? "Stop microphone" : "Start microphone"}
                        className={`grid h-12 w-20 place-items-center rounded-2xl border-2 transition-all duration-200 hover:scale-105 hover:-translate-y-0.5 hover:shadow-glow active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background ${
                          isListening
                            ? "border-primary bg-primary/20 text-primary shadow-glow animate-pulse"
                            : "border-border bg-background/60 text-muted-foreground hover:border-primary/60 hover:text-primary"
                        }`}
                      >
                        {isListening ? <MicOff className="h-6 w-6" /> : <Mic className="h-6 w-6" />}
                      </button>
                      <span className={`font-display text-[11px] font-bold uppercase tracking-widest ${isListening ? "text-primary" : "text-muted-foreground"}`}>
                        {isListening ? "REC" : "MIC"}
                      </span>
                    </div>
                  </div>
                )}
              </div>
              <span className="text-center uppercase">{t.noSave}</span>
            </div>

            <div className="mt-6">
              <IntensitySlider value={intensity} onChange={setIntensity} label={intensityLabel} hints={intensityHints} />
            </div>

            <div className="mt-6">
              <p className="mb-3 font-display text-xs font-bold uppercase tracking-widest text-muted-foreground">{t.chooseWeapon}</p>
              <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
                {METHOD_META.map((m) => {
                  const Icon = m.icon;
                  const active = method === m.id;
                  const [label, desc] = t.methods[m.id];
                  return (
                    <button
                      key={m.id}
                      onClick={() => setMethod(m.id)}
                      className={`group relative overflow-hidden rounded-2xl border-2 p-4 text-left transition-all ${
                        active ? "border-primary bg-primary/15 shadow-glow" : "border-border bg-background/40 hover:border-primary/50 hover:bg-primary/5"
                      }`}
                    >
                      <Icon className={`h-6 w-6 ${active ? "text-primary" : "text-foreground"}`} />
                      <p className="mt-3 font-display text-sm font-bold tracking-tight">{label}</p>
                      <p className="mt-0.5 text-[11px] text-muted-foreground">{desc}</p>
                      {active && <div className="absolute inset-x-0 bottom-0 h-1 bg-chaos" />}
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              onClick={obliterate}
              disabled={roastLoading}
              className="mt-6 group relative w-full overflow-hidden rounded-2xl bg-chaos px-6 py-5 font-display text-xl font-extrabold uppercase tracking-wider text-primary-foreground shadow-chaos transition-transform hover:scale-[1.02] active:scale-[0.98] md:text-2xl"
            >
              <span className="relative z-10">{roastLoading ? "…" : t.cta}</span>
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-electric/0 via-electric/40 to-electric/0 transition-transform duration-700 group-hover:translate-x-full" />
            </button>
          </div>
        </section>

        <section className="mt-16 grid gap-4 md:grid-cols-3 md:mt-24">
          {t.steps.map((s, i) => {
            const decor = i === 0 ? iconSkull : i === 2 ? iconFist : null;
            return (
              <div key={s.n} className="relative overflow-hidden rounded-2xl border border-border bg-card/50 p-6 backdrop-blur transition-colors hover:border-primary/50">
                {decor && (
                  <img
                    src={decor}
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    width={120}
                    height={120}
                    className="pointer-events-none absolute -right-4 -bottom-4 h-24 w-24 rotate-6 opacity-20"
                  />
                )}
                <span className="relative font-display text-3xl font-extrabold text-chaos">{s.n}</span>
                <h3 className="relative mt-3 font-display text-lg font-bold">{s.t}</h3>
                <p className="relative mt-1 text-sm text-muted-foreground">{s.d}</p>
              </div>
            );
          })}
        </section>

        <footer className="mt-auto hidden border-t border-border pt-8 pb-6 lg:block">
          <div className="flex flex-col items-center gap-3 text-xs text-muted-foreground sm:flex-row sm:justify-between">
            <p>© 2026-2030 Stress Room. All rights reserved.</p>
            <nav className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
              <a href="/legal#terms" className="hover:text-foreground hover:underline">Termini</a>
              <span aria-hidden>·</span>
              <a href="/legal#privacy" className="hover:text-foreground hover:underline">Privacy</a>
              <span aria-hidden>·</span>
              <a href="/legal#eula" className="hover:text-foreground hover:underline">EULA</a>
              <span aria-hidden>·</span>
              <a href="/legal#content-rating" className="hover:text-foreground hover:underline">18+</a>
              <span aria-hidden>·</span>
              <a href="/support" className="hover:text-foreground hover:underline">Support</a>
            </nav>
          </div>
          <p className="mt-4 text-center text-[11px] text-muted-foreground/70">{t.footer}</p>
        </footer>
      </main>

      <QuickActionPill
        ttsEnabled={ttsEnabled}
        isListening={isListening}
        onTtsToggle={() => setTtsEnabled((v) => !v)}
        onMicToggle={stt.toggle}
        onDestroy={obliterate}
      />

      <MobileFooter
        activeTab="home"
        onHome={handleHome}
        onChat={handleChat}
        onProfile={handleProfile}
        onShare={handleShare}
      />

      <ProfileSheet
        open={profileOpen}
        onClose={() => setProfileOpen(false)}
        lang={lang}
      />

      {destroying && <DestructionOverlay vented={destroying} />}
      {roast && <RoastOverlay text={roast} ttsOn={ttsEnabled} />}
      <CrisisDialog open={crisisOpen} onOpenChange={setCrisisOpen} />
    </div>
  );
};

const RoastOverlay = ({ text, ttsOn }: { text: string; ttsOn: boolean }) => (
  <div className="fixed inset-0 z-40 flex items-center justify-center bg-background/85 backdrop-blur-md animate-fade-in">
    <div className="relative mx-6 max-w-3xl rounded-3xl border-2 border-primary bg-card/90 p-8 shadow-chaos md:p-12">
      <div className="absolute -top-3 left-6 rounded-full bg-chaos px-4 py-1 font-display text-xs font-bold uppercase tracking-widest text-primary-foreground">
        {ttsOn ? "🔊 SCREAMROOM SAYS" : "SCREAMROOM SAYS"}
      </div>
      <p className="font-display text-2xl font-extrabold uppercase leading-tight text-foreground md:text-4xl">
        {text}
      </p>
    </div>
  </div>
);

const DestructionOverlay = ({ vented }: { vented: Vented }) => {
  const { text, method, intensity } = vented;
  const k = intensity / 10;

  if (method === "shred") {
    const strips = Math.max(4, Math.round(4 + 16 * k));   // 6 → 20
    const arr = Array.from({ length: strips });
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm">
        <div className="relative flex w-[min(90vw,720px)] overflow-hidden">
          {arr.map((_, i) => (
            <div
              key={i}
              className="relative h-64 flex-1 overflow-hidden"
              style={{
                animation: `shred ${1.6 - 0.6 * k}s cubic-bezier(.6,.04,.98,.34) ${i * 0.04}s forwards`,
                ["--r" as string]: `${(Math.random() - 0.5) * 20 + (Math.random() - 0.5) * 60 * k}deg`,
              }}
            >
              <div
                className="absolute h-full font-display text-3xl font-bold text-foreground md:text-4xl"
                style={{ width: `${strips * 100}%`, left: `-${i * 100}%`, padding: "1rem" }}
              >
                {text}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (method === "explode") {
    const letters = Array.from(text);
    const reach = 400 + 1200 * k;     // 520 → 1600
    const reachY = 300 + 1000 * k;
    const rot = 360 + 1440 * k;
    const stagger = 0.04 - 0.03 * k;  // tighter at high intensity
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm">
        <div className="flex max-w-[90vw] flex-wrap justify-center font-display text-4xl font-extrabold text-chaos md:text-6xl">
          {letters.map((ch, i) => (
            <span
              key={i}
              className="inline-block"
              style={{
                animation: `explode ${1.6 - 0.5 * k}s cubic-bezier(.5,.5,.2,1) ${i * Math.max(0.005, stagger)}s forwards`,
                ["--tx" as string]: `${(Math.random() - 0.5) * reach}px`,
                ["--ty" as string]: `${(Math.random() - 0.5) * reachY}px`,
                ["--rot" as string]: `${(Math.random() - 0.5) * rot}deg`,
              }}
            >
              {ch === " " ? "\u00A0" : ch}
            </span>
          ))}
        </div>
      </div>
    );
  }

  if (method === "vortex") {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm">
        <div className="animate-vortex max-w-[80vw] text-center font-display text-3xl font-bold text-foreground md:text-5xl">
          {text}
        </div>
        <div className="pointer-events-none absolute h-96 w-96 rounded-full border-4 border-primary/40 animate-vortex" />
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm">
      <div className="relative">
        <div
          className="animate-burn max-w-[80vw] bg-fire bg-clip-text px-6 text-center font-display text-3xl font-extrabold text-transparent md:text-5xl"
          style={{ filter: "drop-shadow(0 0 30px hsl(0 100% 65% / 0.8))" }}
        >
          {text}
        </div>
      </div>
    </div>
  );
};

export default Index;

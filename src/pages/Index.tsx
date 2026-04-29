import { useState, useRef, useEffect } from "react";
import confetti from "canvas-confetti";
import { Flame, Zap, Scissors, Wind, Skull, Sparkles } from "lucide-react";

type Method = "burn" | "explode" | "shred" | "vortex";

const PROMPTS = [
  "What's eating you alive right now?",
  "Who do you need to tell off?",
  "What did today try to take from you?",
  "Spit out the thing you can't say out loud.",
  "What's the loudest thought in your head?",
];

const METHODS: { id: Method; label: string; icon: typeof Flame; desc: string }[] = [
  { id: "burn", label: "BURN IT", icon: Flame, desc: "Set the words on fire" },
  { id: "explode", label: "BLOW IT UP", icon: Zap, desc: "Detonate every letter" },
  { id: "shred", label: "SHRED IT", icon: Scissors, desc: "Tear it into ribbons" },
  { id: "vortex", label: "VOID IT", icon: Wind, desc: "Suck it into the abyss" },
];

interface Vented {
  id: number;
  text: string;
  method: Method;
}

const Index = () => {
  const [text, setText] = useState("");
  const [method, setMethod] = useState<Method>("burn");
  const [destroying, setDestroying] = useState<Vented | null>(null);
  const [count, setCount] = useState(0);
  const [shake, setShake] = useState(false);
  const [prompt] = useState(() => PROMPTS[Math.floor(Math.random() * PROMPTS.length)]);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.title = "Stress Room — Let it all out";
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", "Scream, vent, and watch your stress get burned, exploded, shredded or sucked into the void. A digital release valve.");
  }, []);

  const triggerShake = (hard = false) => {
    setShake(true);
    setTimeout(() => setShake(false), hard ? 1200 : 600);
  };

  const obliterate = () => {
    if (!text.trim()) {
      triggerShake();
      return;
    }
    const id = Date.now();
    setDestroying({ id, text: text.trim(), method });
    setText("");
    triggerShake(true);

    // Confetti chaos
    const colors = ["#ff6b6b", "#ee5a70", "#c44569", "#574b90", "#ffeb3b"];
    confetti({
      particleCount: 120,
      spread: 100,
      startVelocity: 60,
      origin: { y: 0.55 },
      colors,
      shapes: ["square", "circle"],
      scalar: 1.3,
    });
    setTimeout(() => confetti({ particleCount: 80, angle: 60, spread: 70, origin: { x: 0, y: 0.7 }, colors }), 150);
    setTimeout(() => confetti({ particleCount: 80, angle: 120, spread: 70, origin: { x: 1, y: 0.7 }, colors }), 250);

    setCount((c) => c + 1);
    setTimeout(() => setDestroying(null), 1800);
  };

  return (
    <div ref={rootRef} className={`grain relative min-h-screen overflow-hidden ${shake ? "animate-shake-hard" : ""}`}>
      {/* Floating blobs */}
      <div className="pointer-events-none absolute -top-32 -left-32 h-[500px] w-[500px] rounded-full bg-primary/30 blur-3xl animate-blob" />
      <div className="pointer-events-none absolute top-1/3 -right-40 h-[600px] w-[600px] rounded-full bg-secondary/25 blur-3xl animate-blob" style={{ animationDelay: "-6s" }} />
      <div className="pointer-events-none absolute bottom-0 left-1/3 h-[500px] w-[500px] rounded-full bg-accent/30 blur-3xl animate-blob" style={{ animationDelay: "-12s" }} />

      <main className="relative z-10 mx-auto flex min-h-screen max-w-5xl flex-col px-6 py-10">
        {/* Header */}
        <header className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative grid h-11 w-11 place-items-center rounded-2xl bg-chaos shadow-glow">
              <Skull className="h-6 w-6 text-primary-foreground" />
              <span className="absolute inset-0 rounded-2xl animate-pulse-ring" />
            </div>
            <div>
              <p className="font-display text-xl font-bold tracking-tight">STRESS ROOM</p>
              <p className="text-xs text-muted-foreground -mt-0.5">No filter. No memory. No mercy.</p>
            </div>
          </div>
          <div className="hidden items-center gap-2 rounded-full border border-border bg-card/60 px-4 py-2 backdrop-blur sm:flex">
            <Sparkles className="h-4 w-4 text-electric" />
            <span className="font-display text-sm font-bold">{count}</span>
            <span className="text-xs text-muted-foreground">obliterated</span>
          </div>
        </header>

        {/* Hero */}
        <section className="mt-12 text-center md:mt-20">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary">
            <span className="h-2 w-2 rounded-full bg-primary animate-pulse" /> Live release valve
          </span>
          <h1 className="mt-6 font-display text-5xl font-extrabold leading-[0.95] tracking-tighter md:text-7xl lg:text-8xl">
            Let it <span className="text-chaos italic">all</span><br />
            out like<br />
            <span className="text-chaos">never before.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-base text-muted-foreground md:text-lg">
            Type the rage, the rant, the thing you can't say. Pick how to destroy it. Watch it disappear forever.
          </p>
        </section>

        {/* Vent box */}
        <section className="relative mt-12 md:mt-16">
          <div className="relative rounded-3xl border-2 border-border bg-card/70 p-6 shadow-chaos backdrop-blur md:p-8">
            <div className="absolute -top-3 left-6 rounded-full bg-chaos px-4 py-1 font-display text-xs font-bold uppercase tracking-widest text-primary-foreground">
              The Vent
            </div>

            <label htmlFor="vent" className="mb-3 block text-sm font-medium text-muted-foreground">
              {prompt}
            </label>
            <textarea
              id="vent"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="GO. ALL CAPS IF YOU NEED TO. NO ONE'S READING."
              rows={6}
              className="w-full resize-none rounded-2xl border border-border bg-background/60 p-5 font-body text-lg leading-snug text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none focus:ring-4 focus:ring-primary/20"
            />

            <div className="mt-2 flex items-center justify-between text-xs text-muted-foreground">
              <span>{text.length} characters of pure honesty</span>
              <span>Nothing is saved. Ever.</span>
            </div>

            {/* Method selector */}
            <div className="mt-6">
              <p className="mb-3 font-display text-xs font-bold uppercase tracking-widest text-muted-foreground">Choose your weapon</p>
              <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
                {METHODS.map((m) => {
                  const Icon = m.icon;
                  const active = method === m.id;
                  return (
                    <button
                      key={m.id}
                      onClick={() => setMethod(m.id)}
                      className={`group relative overflow-hidden rounded-2xl border-2 p-4 text-left transition-all ${
                        active
                          ? "border-primary bg-primary/15 shadow-glow"
                          : "border-border bg-background/40 hover:border-primary/50 hover:bg-primary/5"
                      }`}
                    >
                      <Icon className={`h-6 w-6 ${active ? "text-primary" : "text-foreground"}`} />
                      <p className="mt-3 font-display text-sm font-bold tracking-tight">{m.label}</p>
                      <p className="mt-0.5 text-[11px] text-muted-foreground">{m.desc}</p>
                      {active && <div className="absolute inset-x-0 bottom-0 h-1 bg-chaos" />}
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              onClick={obliterate}
              className="mt-6 group relative w-full overflow-hidden rounded-2xl bg-chaos px-6 py-5 font-display text-xl font-extrabold uppercase tracking-wider text-primary-foreground shadow-chaos transition-transform hover:scale-[1.02] active:scale-[0.98] md:text-2xl"
            >
              <span className="relative z-10">💥 OBLITERATE IT 💥</span>
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-electric/0 via-electric/40 to-electric/0 transition-transform duration-700 group-hover:translate-x-full" />
            </button>
          </div>
        </section>

        {/* How it feels */}
        <section className="mt-16 grid gap-4 md:grid-cols-3 md:mt-24">
          {[
            { n: "01", t: "Type it raw", d: "Whatever's burning a hole in your chest. Spelling? Don't care." },
            { n: "02", t: "Pick the chaos", d: "Burn, blow up, shred, or send it through a void. Your call." },
            { n: "03", t: "Watch it die", d: "It's gone. Forever. No screenshots, no logs, no evidence." },
          ].map((s) => (
            <div key={s.n} className="rounded-2xl border border-border bg-card/50 p-6 backdrop-blur transition-colors hover:border-primary/50">
              <span className="font-display text-3xl font-extrabold text-chaos">{s.n}</span>
              <h3 className="mt-3 font-display text-lg font-bold">{s.t}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{s.d}</p>
            </div>
          ))}
        </section>

        <footer className="mt-auto pt-16 text-center text-xs text-muted-foreground">
          Built for the worst days. <span className="text-primary">Stress Room</span> · 100% local · 0% judgmental
        </footer>
      </main>

      {/* Destruction overlay */}
      {destroying && <DestructionOverlay vented={destroying} />}
    </div>
  );
};

const DestructionOverlay = ({ vented }: { vented: Vented }) => {
  const { text, method } = vented;

  if (method === "shred") {
    const strips = 14;
    const arr = Array.from({ length: strips });
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm">
        <div className="relative flex w-[min(90vw,720px)] overflow-hidden">
          {arr.map((_, i) => (
            <div
              key={i}
              className="relative h-64 flex-1 overflow-hidden"
              style={{
                animation: `shred 1.4s cubic-bezier(.6,.04,.98,.34) ${i * 0.04}s forwards`,
                ["--r" as string]: `${(Math.random() - 0.5) * 40}deg`,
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
    const letters = text.split("");
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm">
        <div className="flex max-w-[90vw] flex-wrap justify-center font-display text-4xl font-extrabold text-chaos md:text-6xl">
          {letters.map((ch, i) => (
            <span
              key={i}
              className="inline-block"
              style={{
                animation: `explode 1.2s cubic-bezier(.5,.5,.2,1) ${i * 0.015}s forwards`,
                ["--tx" as string]: `${(Math.random() - 0.5) * 1200}px`,
                ["--ty" as string]: `${(Math.random() - 0.5) * 1000}px`,
                ["--rot" as string]: `${(Math.random() - 0.5) * 1440}deg`,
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

  // burn (default)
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

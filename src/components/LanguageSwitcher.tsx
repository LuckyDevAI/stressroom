import { useState, useRef, useEffect, useMemo } from "react";
import { Globe, Check } from "lucide-react";
import { LANGUAGES, LangCode, STORED_LANG_KEY, resolveInitialLang, getTranslation } from "@/lib/i18n";

interface Props {
  value?: LangCode;
  onChange?: (code: LangCode) => void;
  label?: string;
}

const LanguageSwitcher = ({ value: valueProp, onChange: onChangeProp, label: labelProp }: Props) => {
  const [open, setOpen] = useState(false);
  const [own, setOwn] = useState<LangCode>(() => resolveInitialLang());
  const value = valueProp ?? own;
  const label = labelProp ?? getTranslation(value).language;
  const onChange = (code: LangCode) => {
    if (onChangeProp) return onChangeProp(code);
    setOwn(code);
    try { localStorage.setItem(STORED_LANG_KEY, code); } catch {}
  };
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const current = LANGUAGES.find((l) => l.code === value) ?? LANGUAGES[0];
  const sortedLanguages = useMemo(
    () => [...LANGUAGES].sort((a, b) => a.native.localeCompare(b.native)),
    [],
  );

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-2 rounded-full border border-border bg-card/60 px-4 py-2 text-sm backdrop-blur transition-colors hover:border-primary/50"
        aria-label={label}
      >
        <Globe className="h-4 w-4 text-primary" />
        <span className="text-base leading-none">{current.flag}</span>
        <span className="hidden font-display font-bold sm:inline">{current.native}</span>
      </button>

      {open && (
        <div className="absolute right-0 z-50 mt-2 max-h-[70vh] w-72 overflow-y-auto rounded-2xl border-2 border-border bg-card/95 p-2 shadow-chaos backdrop-blur-xl animate-fade-in">
          <p className="px-3 py-2 font-display text-[11px] font-bold uppercase tracking-widest text-muted-foreground">
            {label}
          </p>
          {sortedLanguages.map((l) => {
            const active = l.code === value;
            return (
              <button
                key={l.code}
                onClick={() => { onChange(l.code); setOpen(false); }}
                className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors ${
                  active ? "bg-primary/15 text-foreground" : "text-foreground/90 hover:bg-primary/10"
                }`}
              >
                <span className="text-xl leading-none">{l.flag}</span>
                <div className="flex-1 min-w-0">
                  <div className="font-display text-sm font-bold leading-tight">{l.native}</div>
                  <div className="text-[11px] text-muted-foreground leading-tight">{l.name}</div>
                </div>
                {active && <Check className="h-4 w-4 text-primary" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default LanguageSwitcher;

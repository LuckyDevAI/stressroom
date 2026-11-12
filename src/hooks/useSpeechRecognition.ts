// Web Speech API hook — zero cost, no API keys
// Adapted from Gemello 3AI for ScreamRoom (28 languages)

import { useState, useRef, useCallback, useEffect } from "react";
import type { LangCode } from "@/lib/i18n";
import { logServiceStatus } from "@/lib/serviceStatus";

export type RecognitionStatus = "idle" | "listening" | "processing" | "error";

// Map our 28 short codes to BCP-47 locales accepted by Web Speech API
const BCP47: Record<LangCode, string> = {
  en: "en-US", zh: "zh-CN", hi: "hi-IN", es: "es-ES", fr: "fr-FR",
  ar: "ar-SA", bn: "bn-BD", ru: "ru-RU", pt: "pt-PT", ur: "ur-PK",
  id: "id-ID", de: "de-DE", ja: "ja-JP", sw: "sw-KE", mr: "mr-IN",
  te: "te-IN", tr: "tr-TR", ta: "ta-IN", yue: "yue-Hant-HK", vi: "vi-VN",
  ko: "ko-KR", it: "it-IT", tl: "fil-PH", pl: "pl-PL", uk: "uk-UA",
  ms: "ms-MY", fa: "fa-IR", th: "th-TH", nl: "nl-NL", ro: "ro-RO",
};

export interface UseSTTOptions {
  language: LangCode;
  onFinalText?: (text: string) => void;
}

export function useSpeechRecognition({ language, onFinalText }: UseSTTOptions) {
  const isSupported =
    typeof window !== "undefined" &&
    ("SpeechRecognition" in window || "webkitSpeechRecognition" in window);

  const [status, setStatus] = useState<RecognitionStatus>("idle");
  const [error, setError] = useState<string | null>(null);
  const [interim, setInterim] = useState("");

  const recognitionRef = useRef<any>(null);
  const manualStopRef = useRef(false);
  const retryRef = useRef(0);
  const onFinalRef = useRef(onFinalText);
  onFinalRef.current = onFinalText;

  useEffect(() => {
    if (!isSupported) return;
    const Ctor: any = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    const rec = new Ctor();
    rec.continuous = true;
    rec.interimResults = true;
    rec.maxAlternatives = 1;
    rec.lang = BCP47[language] ?? "en-US";
    recognitionRef.current = rec;

    rec.onresult = (event: any) => {
      let interimText = "";
      let finalText = "";
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const r = event.results[i];
        const t = r[0].transcript;
        if (r.isFinal) finalText += t + " ";
        else interimText += t;
      }
      if (finalText) {
        onFinalRef.current?.(finalText.toUpperCase());
      }
      setInterim(interimText.toUpperCase());
    };
    rec.onstart = () => { setStatus("listening"); setError(null); };
    rec.onresult = ((orig) => (e: any) => { retryRef.current = 0; orig(e); })(rec.onresult);
    rec.onspeechend = () => { logServiceStatus("stt", true); };
    rec.onaudioend = () => setStatus("processing");
    rec.onend = () => {
      if (!manualStopRef.current) {
        const delay = retryRef.current > 0 ? 600 * retryRef.current : 0;
        setTimeout(() => {
          if (manualStopRef.current) { setStatus("idle"); return; }
          try { rec.start(); } catch { setStatus("idle"); }
        }, delay);
        return;
      }
      setStatus("idle");
      setInterim("");
    };
    rec.onerror = (event: any) => {
      if (event.error === "no-speech" || event.error === "aborted") return;
      if (event.error === "network" && retryRef.current < 3 && !manualStopRef.current) {
        retryRef.current += 1;
        setStatus("processing");
        return; // onend will retry with backoff
      }
      const msg =
        event.error === "no-speech" ? "Nessun parlato rilevato." :
        event.error === "audio-capture" ? "Microfono non accessibile." :
        event.error === "not-allowed" ? "Permesso microfono negato." :
        event.error === "network"
          ? (/Electron|Brave/i.test(navigator.userAgent) || (navigator as any).brave
              ? "Riconoscimento vocale non disponibile in questo browser. Usa Chrome, Edge o Safari."
              : "Servizio vocale non raggiungibile. Controlla internet, VPN o blocchi e riprova.") :
        `Errore: ${event.error}`;
      setError(msg);
      setStatus("error");
      if (event.error !== "no-speech") logServiceStatus("stt", false, msg);
      if (["network", "not-allowed", "service-not-allowed", "audio-capture"].includes(event.error)) {
        manualStopRef.current = true;
      }
    };

    return () => {
      manualStopRef.current = true;
      try { rec.abort(); } catch {}
    };
  }, [language, isSupported]);

  const start = useCallback(async () => {
    const rec = recognitionRef.current;
    if (!rec) return;
    setError(null);
    setInterim("");
    try {
      const s = await navigator.mediaDevices?.getUserMedia({ audio: true });
      s?.getTracks().forEach((t) => t.stop());
    } catch {
      setError("Permesso microfono negato.");
      setStatus("error");
      return;
    }
    manualStopRef.current = false;
    retryRef.current = 0;
    try { rec.start(); } catch {}
  }, []);

  const stop = useCallback(() => {
    const rec = recognitionRef.current;
    if (!rec) return;
    manualStopRef.current = true;
    try { rec.stop(); } catch {}
    setStatus("idle");
    setInterim("");
  }, []);

  const toggle = useCallback(() => {
    if (status === "listening" || status === "processing") stop();
    else start();
  }, [status, start, stop]);

  return { isSupported, status, error, interim, start, stop, toggle };
}
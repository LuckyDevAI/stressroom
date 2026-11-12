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
    rec.onspeechend = () => { logServiceStatus("stt", true); };
    rec.onaudioend = () => setStatus("processing");
    rec.onend = () => {
      if (!manualStopRef.current) {
        try { rec.start(); return; } catch {}
      }
      setStatus("idle");
      setInterim("");
    };
    rec.onerror = (event: any) => {
      const msg =
        event.error === "no-speech" ? "Nessun parlato rilevato." :
        event.error === "audio-capture" ? "Microfono non accessibile." :
        event.error === "not-allowed" ? "Permesso microfono negato." :
        event.error === "network" ? "Errore di rete." :
        `Errore: ${event.error}`;
      setError(msg);
      setStatus("error");
      if (event.error !== "no-speech") logServiceStatus("stt", false, msg);
      if (["not-allowed", "service-not-allowed", "audio-capture"].includes(event.error)) {
        manualStopRef.current = true;
      }
    };

    return () => {
      manualStopRef.current = true;
      try { rec.abort(); } catch {}
    };
  }, [language, isSupported]);

  const start = useCallback(() => {
    const rec = recognitionRef.current;
    if (!rec) return;
    manualStopRef.current = false;
    setError(null);
    setInterim("");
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
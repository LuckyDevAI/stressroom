import { useCallback, useRef } from "react";
import { TextToSpeech } from "@capacitor-community/text-to-speech";
import { supabase } from "@/integrations/supabase/client";
import { isNativeApp } from "@/lib/platform";
import { logServiceStatus } from "@/lib/serviceStatus";
import type { LangCode } from "@/lib/i18n";

/**
 * Map our app LangCode to a BCP-47 tag the OS TTS engines expect.
 * iOS / Android both want region tags (e.g. it-IT, en-US).
 */
const BCP47: Record<LangCode, string> = {
  en: "en-US", zh: "zh-CN", hi: "hi-IN", es: "es-ES", fr: "fr-FR",
  ar: "ar-SA", bn: "bn-IN", ru: "ru-RU", pt: "pt-PT", ur: "ur-PK",
  id: "id-ID", de: "de-DE", ja: "ja-JP", sw: "sw-KE", mr: "mr-IN",
  te: "te-IN", tr: "tr-TR", ta: "ta-IN", yue: "zh-HK", vi: "vi-VN",
  ko: "ko-KR", it: "it-IT", tl: "fil-PH", pl: "pl-PL", uk: "uk-UA",
  ms: "ms-MY", fa: "fa-IR", th: "th-TH", nl: "nl-NL", ro: "ro-RO",
};

/**
 * Speak text. Strategy:
 *   1. Native app  → on-device TTS (free, offline, store-compliant)
 *   2. Web + premium on → cloud voice (paid, subscribers only)
 *   3. Fallback    → Web Speech API in the browser
 */
export const useTTS = () => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const speakingRef = useRef(false);

  const stop = useCallback(async () => {
    speakingRef.current = false;
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
    }
    if (isNativeApp()) {
      try { await TextToSpeech.stop(); } catch {}
    } else if (typeof window !== "undefined" && window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
  }, []);

  const speakWithBrowser = useCallback((text: string, lang: LangCode) => {
    if (typeof window === "undefined" || !window.speechSynthesis) return false;
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = BCP47[lang] ?? "en-US";
      u.rate = 1.05;
      u.pitch = 1;
      return new Promise<boolean>((resolve) => {
        u.onend = () => resolve(true);
        u.onerror = () => resolve(true);
        window.speechSynthesis.speak(u);
      });
    } catch {
      return false;
    }
  }, []);

  const speak = useCallback(
    async (text: string, lang: LangCode, premium = false) => {
      if (!text?.trim()) return;
      await stop();
      speakingRef.current = true;

      // 1) Native app → on-device TTS
      if (isNativeApp()) {
        try {
          await TextToSpeech.speak({
            text: text.slice(0, 600),
            lang: BCP47[lang] ?? "en-US",
            rate: 1.05,
            pitch: 1.0,
            volume: 1.0,
            category: "playback",
          });
          logServiceStatus("tts_mobile", true);
          return;
        } catch (e) {
          console.warn("[TTS] native failed, falling back:", e);
          logServiceStatus("tts_mobile", false, e);
        }
      }

      // 2) Premium cloud voice — only when explicitly enabled (costs money)
      if (premium) try {
        const { data, error } = await supabase.functions.invoke("tts-speak", {
          body: { text },
        });
        if (error) throw error;
        const blob = data instanceof Blob ? data : new Blob([data], { type: "audio/mpeg" });
        const url = URL.createObjectURL(blob);
        const audio = new Audio(url);
        audioRef.current = audio;
        const done = new Promise<void>((resolve) => {
          audio.onended = () => { URL.revokeObjectURL(url); resolve(); };
          audio.onerror = () => resolve();
          audio.onpause = () => resolve();
        });
        if (speakingRef.current) { await audio.play(); logServiceStatus("tts_web", true); await done; }
        return;
      } catch (e) {
        console.warn("[TTS] cloud failed, falling back to Web Speech:", e);
        logServiceStatus("tts_web", false, e);
      }

      // 3) Web Speech API fallback
      await speakWithBrowser(text, lang);
    },
    [stop, speakWithBrowser],
  );

  return { speak, stop };
};
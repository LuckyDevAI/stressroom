import { supabase } from "@/integrations/supabase/client";

export type ServiceKey = "roast" | "tts_web" | "tts_mobile" | "stt";

export interface ServiceStatusEvent {
  id: string;
  service: ServiceKey | string;
  provider: string;
  model: string | null;
  ok: boolean;
  error_message: string | null;
  created_at: string;
}

/** Static config: which provider/model each feature is wired to. */
export const SERVICE_CONFIG: Record<
  ServiceKey,
  { label: string; provider: string; model: string; note: string }
> = {
  roast: {
    label: "Roast (AI)",
    provider: "OpenRouter",
    model: "cognitivecomputations/dolphin-mistral-24b-venice-edition",
    note: "Edge function roast-validate · filtro anti-violenza server-side",
  },
  tts_web: {
    label: "TTS Web",
    provider: "ElevenLabs",
    model: "eleven_multilingual_v2 · voce Brian",
    note: "Edge function tts-speak · fallback Web Speech API",
  },
  tts_mobile: {
    label: "TTS Mobile nativo",
    provider: "Capacitor TTS (on-device)",
    model: "@capacitor-community/text-to-speech",
    note: "Motore vocale del sistema operativo · offline, costo zero",
  },
  stt: {
    label: "STT Microfono",
    provider: "Web Speech API (browser)",
    model: "SpeechRecognition nativa",
    note: "Riconoscimento vocale del browser · 28 lingue, costo zero",
  },
};

/** Fire-and-forget log. Never throws, never blocks the UX. */
export function logServiceStatus(
  service: ServiceKey,
  ok: boolean,
  errorMessage?: unknown,
  overrides?: { provider?: string; model?: string },
) {
  const cfg = SERVICE_CONFIG[service];
  const msg =
    errorMessage == null
      ? null
      : String(
          (errorMessage as any)?.message ?? errorMessage,
        ).slice(0, 500);

  void supabase
    .from("service_status_events")
    .insert({
      service,
      provider: overrides?.provider ?? cfg.provider,
      model: (overrides?.model ?? cfg.model).slice(0, 80),
      ok,
      error_message: msg,
    })
    .then(undefined, () => {});
}

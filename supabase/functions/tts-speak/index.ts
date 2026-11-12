import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "npm:@supabase/supabase-js@2";

const DAILY_TTS_LIMIT = 30;

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

// Adam — deep, dark, stable male; multilingual v2 handles all 30 languages
const DEFAULT_VOICE_ID = "pNInz6obpgDQGcFmaJgB";

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    const { text, voiceId, engine } = await req.json();
    if (!text || typeof text !== "string") {
      return new Response(JSON.stringify({ error: "text required" }), {
        status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }
    if (engine !== undefined && engine !== "fish" && engine !== "elevenlabs") {
      return new Response(JSON.stringify({ error: "engine must be fish or elevenlabs" }), {
        status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // Premium voice: only active subscribers/admins, with a daily cap.
    const sb = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_ANON_KEY")!, {
      global: { headers: { Authorization: req.headers.get("Authorization") ?? "" } },
    });
    const { data: u } = await sb.auth.getUser();
    if (!u?.user) {
      return new Response(JSON.stringify({ error: "login required" }), {
        status: 401, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }
    const [{ data: plan }, { data: admin }] = await Promise.all([
      sb.rpc("get_effective_plan", { _user_id: u.user.id }),
      sb.rpc("is_admin"),
    ]);
    if (plan !== "lifetime" && admin !== true) {
      return new Response(JSON.stringify({ error: "subscription required" }), {
        status: 403, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }
    const { data: allowed } = await sb.rpc("consume_ai_quota", { _kind: "tts", _limit: DAILY_TTS_LIMIT });
    if (allowed !== true) {
      return new Response(JSON.stringify({ error: "daily limit" }), {
        status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const FISH = Deno.env.get("FISH_AUDIO_API_KEY");
    if (FISH && engine !== "elevenlabs") {
      const body: Record<string, unknown> = { text: text.slice(0, 600), format: "mp3", mp3_bitrate: 128, latency: "balanced" };
      const ref = Deno.env.get("FISH_AUDIO_VOICE_ID");
      if (ref) body.reference_id = ref;
      const fr = await fetch("https://api.fish.audio/v1/tts", {
        method: "POST",
        headers: { Authorization: `Bearer ${FISH}`, "Content-Type": "application/json", model: "s2-pro" },
        body: JSON.stringify(body),
      });
      if (fr.ok) {
        return new Response(await fr.arrayBuffer(), { headers: { ...corsHeaders, "Content-Type": "audio/mpeg" } });
      }
      console.error("Fish Audio error:", fr.status, await fr.text());
    }

    const ELEVENLABS_API_KEY = Deno.env.get("ELEVENLABS_API_KEY");
    if (!ELEVENLABS_API_KEY) {
      return new Response(JSON.stringify({ error: "No TTS provider available" }), {
        status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const voice = voiceId || DEFAULT_VOICE_ID;

    const response = await fetch(
      `https://api.elevenlabs.io/v1/text-to-speech/${voice}?output_format=mp3_44100_128`,
      {
        method: "POST",
        headers: {
          "xi-api-key": ELEVENLABS_API_KEY,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          text: text.slice(0, 600),
          model_id: "eleven_multilingual_v2",
          voice_settings: {
            stability: 0.38,
            similarity_boost: 0.85,
            style: 0.7,
            use_speaker_boost: true,
            speed: 0.95,
          },
        }),
      }
    );

    if (!response.ok) {
      const errText = await response.text();
      console.error("ElevenLabs error:", response.status, errText);
      return new Response(JSON.stringify({ error: `ElevenLabs ${response.status}` }), {
        status: response.status, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const audioBuffer = await response.arrayBuffer();
    return new Response(audioBuffer, {
      headers: { ...corsHeaders, "Content-Type": "audio/mpeg" },
    });
  } catch (err) {
    console.error("tts-speak error:", err);
    return new Response(JSON.stringify({ error: (err as Error).message }), {
      status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
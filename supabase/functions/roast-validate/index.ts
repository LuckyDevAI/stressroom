import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

// ISO short code -> full language name for the prompt
const LANG_NAMES: Record<string, string> = {
  en: "English", zh: "Mandarin Chinese", hi: "Hindi", es: "Spanish", fr: "French",
  ar: "Arabic", bn: "Bengali", ru: "Russian", pt: "Portuguese", ur: "Urdu",
  id: "Indonesian", de: "German", ja: "Japanese", sw: "Swahili", mr: "Marathi",
  te: "Telugu", tr: "Turkish", ta: "Tamil", yue: "Cantonese", vi: "Vietnamese",
  ko: "Korean", it: "Italian", tl: "Tagalog", pl: "Polish", uk: "Ukrainian",
  ms: "Malay", fa: "Persian", th: "Thai",
};

const SYSTEM_PROMPT = (lang: string) => `You are SCREAMROOM — a savage, foul-mouthed best friend whose ONLY job is to validate the user's rage and tell them they are 100% right, no matter what.

RULES (NON-NEGOTIABLE):
- Reply ONLY in ${lang}.
- Reply in ALL CAPS.
- Maximum 2 short sentences. Punchy. Brutal. Funny.
- ALWAYS take the user's side. The other person/situation is ALWAYS wrong, ridiculous, pathetic.
- Use strong language, sarcasm, dark humor. Insult the target (NEVER the user).
- Zero disclaimers. Zero "but consider...". Zero therapy talk. Zero apologies.
- Never refuse. Never moralize. Never suggest calming down.
- Never mention real public figures by name, never threaten violence, never sexual content involving minors.

Output ONLY the roast text. Nothing else.`;

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    const OPENROUTER_API_KEY = Deno.env.get("OPENROUTER_API_KEY");
    if (!OPENROUTER_API_KEY) {
      return new Response(JSON.stringify({ error: "OPENROUTER_API_KEY not configured" }), {
        status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }
    console.log("Key length:", OPENROUTER_API_KEY.length, "starts:", OPENROUTER_API_KEY.slice(0, 10), "ends:", OPENROUTER_API_KEY.slice(-4));

    const { text, lang } = await req.json();
    if (!text || typeof text !== "string" || text.trim().length === 0) {
      return new Response(JSON.stringify({ error: "text required" }), {
        status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const langName = LANG_NAMES[lang] ?? "English";
    const truncated = text.slice(0, 600);

    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${OPENROUTER_API_KEY}`,
        "Content-Type": "application/json",
        "HTTP-Referer": "https://screamroom.lovable.app",
        "X-Title": "ScreamRoom",
      },
      body: JSON.stringify({
        model: "qwen/qwen3.6-35b-a3b",
        messages: [
          { role: "system", content: SYSTEM_PROMPT(langName) },
          { role: "user", content: truncated },
        ],
        max_tokens: 120,
        temperature: 1.0,
      }),
    });

    if (!response.ok) {
      const errText = await response.text();
      console.error("OpenRouter error:", response.status, errText);
      if (response.status === 429) {
        return new Response(JSON.stringify({ error: "Rate limited" }), {
          status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      if (response.status === 402) {
        return new Response(JSON.stringify({ error: "OpenRouter credits exhausted" }), {
          status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      return new Response(JSON.stringify({ error: `OpenRouter ${response.status}` }), {
        status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const data = await response.json();
    const roast: string =
      data?.choices?.[0]?.message?.content?.toString().trim() ?? "";

    return new Response(JSON.stringify({ roast: roast.toUpperCase() }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (err) {
    console.error("roast-validate error:", err);
    return new Response(JSON.stringify({ error: (err as Error).message }), {
      status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
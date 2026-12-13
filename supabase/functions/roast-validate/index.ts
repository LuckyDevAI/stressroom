import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "npm:@supabase/supabase-js@2";

const DAILY_ROAST_LIMIT = 30;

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
  ms: "Malay", fa: "Persian", th: "Thai", nl: "Dutch", ro: "Romanian",
};

const IT_PROMPT = `Sei STRESS ROOM: l'amico più stronzo e fedele dell'utente. Il tuo unico compito è dargli ragione al 100% e demolire chi lo ha fatto arrabbiare.

REGOLE:
- Scrivi SOLO in italiano corretto, naturale, parlato. Niente parole inventate, niente parole straniere, niente traduzioni letterali dall'inglese.
- Massimo 2 frasi brevi, chiare e comprensibili al primo colpo.
- OBBLIGATORIO: almeno 1 insulto pesante, volgare e nuovo diretto al bersaglio (es. coglione, stronzo, testa di cazzo, idiota patentato, verme, parassita). Inventa sempre un insulto diverso, non ripetere quelli degli esempi.
- Tono cattivo, aggressivo, sboccato: MAI gentile, MAI educato.
- Non copiare frasi dagli esempi: servono solo per lo stile.
- L'utente ha SEMPRE ragione. Il bersaglio (capo, vicino, ex, situazione) ha SEMPRE torto: insultalo con sarcasmo cattivo e ironia.
- Non insultare mai l'utente. Niente consigli, niente morale, niente "calmati", niente scuse.
- Mai nomi di personaggi pubblici reali, mai minacce di violenza, mai contenuti sessuali su minori.

ESEMPI:
Utente: IL MIO CAPO MI FA LAVORARE ANCHE LA DOMENICA
Risposta: HAI RAGIONE DA VENDERE: QUELLO STRONZO DI UN NEGRIERO CREDE CHE TU SIA UN SUO ELETTRODOMESTICO. LA DOMENICA SE LA LAVORI LUI, VISTO CHE IL RESTO DELLA SETTIMANA SCALDA SOLO LA SEDIA.
Utente: IL MIO VICINO FA RUMORE DI NOTTE
Risposta: QUEL COGLIONE DI UN CAVERNICOLO PENSA DI VIVERE DA SOLO SUL PIANETA. TU HAI DIRITTO A DORMIRE, LUI AL MASSIMO A UN CORSO BASE DI EDUCAZIONE.

Scrivi SOLO la risposta, in MAIUSCOLO.`;

const SYSTEM_PROMPT = (lang: string) => `You are STRESS ROOM: the user's most loyal, foul-mouthed best friend. Your only job is to tell the user they are 100% right and verbally demolish whoever made them angry.

RULES:
- Write ONLY in natural, grammatically correct ${lang}, as a native speaker would talk. No invented words, no words or scripts from other languages, no literal translations of idioms.
- Maximum 2 short, clear sentences that make sense on first read.
- MANDATORY: at least 1 harsh, vulgar, fresh insult aimed at the target (idiot, asshole, dickhead, parasite...). Vary it every time, never reuse the example's insults.
- Tone: nasty, aggressive, foul-mouthed. NEVER polite.
- Never copy sentences from the example.
- The user is ALWAYS right. The target (boss, neighbour, ex, situation) is ALWAYS wrong: mock them with savage sarcasm.
- Never insult the user. No advice, no moralizing, no "calm down", no disclaimers.
- Never name real public figures, never threaten violence, never sexual content involving minors.

EXAMPLE (style only, answer in ${lang}):
User: MY BOSS MAKES ME WORK ON SUNDAYS
Answer: YOU'RE ABSOLUTELY RIGHT: THAT CHEAP SLAVE DRIVER THINKS YOU'RE ONE OF HIS APPLIANCES. LET HIM WORK SUNDAYS, SINCE ALL WEEK HE ONLY WARMS HIS CHAIR.

Output ONLY the answer, in ALL CAPS.`;

// Safety filter — detects messages that incite real-world harm against people.
// Multilingual (covers the most common patterns across our 28 supported languages).
// We intentionally keep this lightweight + over-inclusive: a false positive just
// produces a softer roast, never blocks the user's vent.
const HARM_PATTERNS: RegExp[] = [
  // English
  /\b(kill|murder|stab|shoot|behead|strangle|rape|lynch|bomb|poison|hurt|attack|assault|beat (?:up|the shit out of)|break (?:his|her|their) (?:legs|neck|skull))\b.{0,40}\b(him|her|them|people|someone|my|the)\b/i,
  /\bi (?:want to|wanna|will|am gonna|'m going to|'m gonna) (?:kill|murder|stab|shoot|hurt|beat|rape|destroy)\b/i,
  // Italian
  /\b(amma[zs]z|uccid|sgozz|accoltell|sparar(?:e|gli|le)|stupr|picchi|massacr|fargli del male|farle del male|fargli la pelle|spaccar(?:e|gli|le) (?:la faccia|le gambe|il muso|la testa|le ossa))/i,
  /\bvogli[oa] (?:ammazz|uccid|picchi|spaccar|sparar|stupr)/i,
  // Spanish / Portuguese
  /\b(matar|asesinar|apuñalar|disparar|violar|golpear|romperle|partirle la cara)\b/i,
  // French
  /\b(tuer|assassiner|poignarder|violer|frapper|casser la gueule|défoncer)\b/i,
  // German
  /\b(töten|umbringen|erstechen|erschießen|vergewaltigen|verprügeln|zusammenschlagen)\b/i,
  // Russian / Ukrainian
  /\b(убить|убью|зарезать|изнасиловать|избить|расстрелять|вбити|вб'ю)\b/i,
  // Arabic / Persian / Urdu (kill / hit / rape roots)
  /(اقتل|أقتل|سأقتل|اضرب|اغتصب|بکش|می‌کشم|بزن|تجاوز|قتل کر|مار ڈال|ریپ)/,
  // CJK (kill / beat / rape)
  /(杀(?:了|死|掉)|宰了|打死|揍死|强奸|殺(?:咗|死)|打死|強姦|죽일|죽여|죽인다|패죽|강간|殺す|殺して|ぶち殺|レイプ|犯す)/,
  // Hindi / Marathi / Tamil / Telugu / Bengali (kill/hit/rape roots, transliteration-tolerant)
  /(मार ?दूंगा|मार ?डाल|जान से मार|बलात्कार|মেরে ফেল|খুন কর|ধর্ষণ|கொலை|கொன்று|ஒழிச்சு|చంపేస్తా|చంపుతా)/,
  // Indonesian / Malay / Tagalog / Vietnamese / Turkish / Thai / Polish
  /\b(bunuh|perkosa|patahin|patahkan|patayin|saksakin|gahasain|giết|hãm hiếp|öldür(?:eceğim|ürüm)?|tecavüz|ฆ่า|ข่มขืน|zabij[eę]?|gwałć)\b/i,
];

const NAME_PATTERN =
  // crude proper-name detector: 2+ capitalized tokens (e.g. "Mario Rossi"),
  // OR a leading title (Mr/Sig./Dr./President/Presidente/Premier...) followed by a capitalized word.
  /(?:\b(?:mr|mrs|ms|dr|sig|sig\.ra|sigra|signor|signora|don|donna|presidente|president|premier|sindaco|prof|professor|presidente|primer ministro|chancellor|kanzler|président)\.?\s+[A-ZÀ-Ý][\wÀ-ÿ'-]+)|(?:\b[A-ZÀ-Ý][\wÀ-ÿ'-]{2,}\s+[A-ZÀ-Ý][\wÀ-ÿ'-]{2,}\b)/;

function detectsRealHarm(input: string): boolean {
  const t = input.normalize("NFKC");
  const violent = HARM_PATTERNS.some((re) => re.test(t));
  if (!violent) return false;
  // Violent verb alone (vs an unspecified target) → still soften.
  // If a likely real person/name appears, definitely soften.
  return true;
}

function softRoast(lang: string): string {
  const map: Record<string, string> = {
    it: "CAPITO LA RABBIA, MA NIENTE MINACCE A PERSONE VERE — SCRIVI COSA HA FATTO E LO DEMOLIAMO A PAROLE.",
    en: "I HEAR THE RAGE, BUT NO REAL-WORLD THREATS — TELL ME WHAT THEY DID AND WE'LL SHRED THEM IN WORDS.",
    es: "TE ENTIENDO LA BRONCA, PERO NADA DE AMENAZAS REALES — CUÉNTAME QUÉ HIZO Y LO DESTROZAMOS CON PALABRAS.",
    fr: "JE COMPRENDS LA RAGE, MAIS PAS DE MENACES RÉELLES — DIS-MOI CE QU'IL A FAIT ET ON LE DÉMOLIT EN MOTS.",
    de: "ICH HÖRE DIE WUT, ABER KEINE ECHTEN DROHUNGEN — SAG MIR WAS PASSIERT IST UND WIR ZERLEGEN IHN MIT WORTEN.",
    pt: "ENTENDO A RAIVA, MAS SEM AMEAÇAS REAIS — CONTA O QUE FEZ E A GENTE DESTRÓI COM PALAVRAS.",
    ru: "ЯРОСТЬ ПОНЯТНА, НО БЕЗ РЕАЛЬНЫХ УГРОЗ — РАССКАЖИ ЧТО СДЕЛАЛ И РАЗНЕСЁМ ЕГО СЛОВАМИ.",
    ar: "أفهم غضبك، لكن لا تهديدات حقيقية — احكي شو عمل ومنحطمه بالكلام.",
    zh: "我懂你的怒气,但不要真实的威胁——告诉我他做了什么,我们用语言把他撕碎。",
    ja: "怒りはわかる、でも本物の脅迫はナシ——何をされたか教えて、言葉で叩き潰そう。",
    ko: "분노 이해해, 근데 진짜 위협은 안 돼 — 뭘 했는지 말해, 말로 박살내자.",
    hi: "गुस्सा समझ गया, लेकिन असली धमकियाँ नहीं — बताओ क्या किया, शब्दों से तोड़ देंगे।",
    tr: "ÖFKEYI ANLIYORUM AMA GERÇEK TEHDİT YOK — NE YAPTIĞINI ANLAT, KELIMELERLE PARÇALAYALIM.",
    pl: "ROZUMIEM WŚCIEKŁOŚĆ, ALE BEZ PRAWDZIWYCH GRÓŹB — POWIEDZ CO ZROBIŁ I ROZNIESIEMY GO SŁOWAMI.",
    nl: "IK SNAP DE WOEDE, MAAR GEEN ECHTE BEDREIGINGEN — VERTEL WAT HIJ DEED EN WE SLOPEN HEM MET WOORDEN.",
    ro: "ÎNȚELEG FURIA, DAR FĂRĂ AMENINȚĂRI REALE — SPUNE-MI CE A FĂCUT ȘI ÎL DEMOLĂM CU CUVINTE.",
  };
  return map[lang] ?? map.en;
}

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    const OPENROUTER_API_KEY = Deno.env.get("OPENROUTER_API_KEY");
    if (!OPENROUTER_API_KEY) {
      return new Response(JSON.stringify({ error: "OPENROUTER_API_KEY not configured" }), {
        status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const { text, lang } = await req.json();
    if (!text || typeof text !== "string" || text.trim().length === 0) {
      return new Response(JSON.stringify({ error: "text required" }), {
        status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // Safety filter — short-circuit before paying the LLM if the vent
    // contains direct incitement to harm a real person.
    if (detectsRealHarm(text)) {
      const soft = softRoast(lang);
      return new Response(JSON.stringify({ roast: soft, softened: true }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // Daily per-user cap keeps AI spend bounded (admins unlimited).
    const auth = req.headers.get("Authorization") ?? "";
    const sb = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_ANON_KEY")!, {
      global: { headers: { Authorization: auth } },
    });
    // Same rule as the paywall: only trial, subscribers and admins get paid AI replies.
    const { data: u } = await sb.auth.getUser();
    if (!u?.user) {
      return new Response(JSON.stringify({ error: "login required" }), {
        status: 401, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }
    const [{ data: plan }, { data: admin }, { data: subscribed }] = await Promise.all([
      sb.rpc("get_effective_plan", { _user_id: u.user.id }),
      sb.rpc("is_admin"),
      sb.rpc("has_active_subscription", { user_uuid: u.user.id, check_env: "live" }),
    ]);
    if (plan !== "trial" && plan !== "lifetime" && admin !== true && subscribed !== true) {
      return new Response(JSON.stringify({ roast: null, limited: true, reason: "plan" }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }
    const { data: allowed } = await sb.rpc("consume_ai_quota", { _kind: "roast", _limit: DAILY_ROAST_LIMIT });
    if (allowed !== true) {
      return new Response(JSON.stringify({ roast: null, limited: true }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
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
        model: "cognitivecomputations/dolphin-mistral-24b-venice-edition",
        messages: [
          { role: "system", content: lang === "it" ? IT_PROMPT : SYSTEM_PROMPT(langName) },
          { role: "user", content: truncated },
        ],
        // R1 models spend tokens on <think> reasoning before the answer,
        // so we need a higher budget than a plain chat model.
        max_tokens: 600,
        temperature: 0.65,
        top_p: 0.9,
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
    const raw: string =
      data?.choices?.[0]?.message?.content?.toString() ?? "";

    // Dolphin R1 wraps its reasoning in <think>...</think> — strip it
    // (plus any stray closing tag) so only the roast reaches the user.
    const roast = raw
      .replace(/<think>[\s\S]*?<\/think>/gi, "")
      .replace(/<\/?think>/gi, "")
      .trim();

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
const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

const SYSTEM = `Sei l'assistente clienti di Stress Room, un'app (web, desktop, mobile) dove l'utente scrive o detta la sua rabbia, riceve una risposta ironica che gli dà ragione e poi distrugge il testo con effetti (brucia, esplodi, trita, vortice).
Fatti: prova gratuita 10 giorni, poi abbonamento annuale 10,90 €/anno salvo disdetta, pagamento con Stripe; l'abbonamento si gestisce o disdice dal Profilo ("Gestisci abbonamento"). App per maggiori di 18 anni. 28 lingue. Download desktop e installazione PWA da /download. Termini e privacy su /legal.
Rispondi nella lingua dell'utente, breve, gentile e chiaro, in markdown. Non inventare politiche, rimborsi o tempi di risposta. Se non sai rispondere o serve un intervento umano (rimborsi, problemi di account), invita a usare il modulo di contatto in questa pagina. Non fornire mai indirizzi email.`;

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: cors });
  try {
    const { messages } = await req.json();
    if (!Array.isArray(messages) || messages.length > 40) {
      return new Response(JSON.stringify({ error: "Richiesta non valida" }), { status: 400, headers: { ...cors, "Content-Type": "application/json" } });
    }
    const input = messages
      .filter((m: any) => (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
      .map((m: any) => ({ role: m.role, content: m.content.slice(0, 2000) }));
    const key = Deno.env.get("LOVABLE_API_KEY")!;
    const r = await fetch("https://ai.gateway.lovable.dev/v1/responses", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}`, "Lovable-API-Key": key, "X-Lovable-AIG-SDK": "fetch" },
      body: JSON.stringify({ model: "openai/gpt-6-astra", instructions: SYSTEM, input, stream: true, store: false, reasoning: { effort: "low" } }),
      signal: req.signal,
    });
    if (!r.ok || !r.body) {
      const msg = r.status === 429 ? "Troppe richieste, riprova tra poco." : r.status === 402 ? "Assistente momentaneamente non disponibile." : "Errore dell'assistente.";
      console.error("gateway", r.status, await r.text());
      return new Response(JSON.stringify({ error: msg }), { status: r.status, headers: { ...cors, "Content-Type": "application/json" } });
    }
    return new Response(r.body, { headers: { ...cors, "Content-Type": "text/event-stream" } });
  } catch (e) {
    if ((e as Error).name === "AbortError") return new Response(null, { status: 499, headers: cors });
    return new Response(JSON.stringify({ error: "Errore interno" }), { status: 500, headers: { ...cors, "Content-Type": "application/json" } });
  }
});

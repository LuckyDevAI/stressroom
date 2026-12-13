import SiteHeader from "@/components/SiteHeader";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { useRef, useState, useEffect, FormEvent } from "react";
import { Link } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import { z } from "zod";
import { ArrowLeft, Send, Loader2, Bot, Mail, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import SiteFooter from "@/components/SiteFooter";
import iconSkull from "@/assets/icon-angry-1.png";
import { useAuth } from "@/hooks/useAuth";

type Msg = { role: "user" | "assistant"; content: string };

const contactSchema = z.object({
  name: z.string().trim().min(1, "Inserisci il nome").max(100),
  email: z.string().trim().email("Email non valida").max(255),
  message: z.string().trim().min(1, "Scrivi un messaggio").max(2000),
});

const CHAT_URL = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/support-chat`;

function SupportChat() {
  const [messages, setMessages] = useState<Msg[]>([
    { role: "assistant", content: "Ciao! Sono l'assistente di Stress Room. Come posso aiutarti?" },
  ]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const { session, loading: authLoading } = useAuth();
  const endRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [messages]);

  const send = async (e: FormEvent) => {
    e.preventDefault();
    const text = input.trim().slice(0, 2000);
    if (!text || busy) return;
    const history = [...messages, { role: "user" as const, content: text }];
    setMessages([...history, { role: "assistant", content: "" }]);
    setInput("");
    setBusy(true);
    try {
      const res = await fetch(CHAT_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          apikey: import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY,
          Authorization: `Bearer ${session?.access_token ?? ""}`,
        },
        body: JSON.stringify({ messages: history.filter((m) => m.role === "user").map((m) => m.content) }),
      });
      if (!res.ok || !res.body) {
        const j = await res.json().catch(() => ({}));
        throw new Error(j.error || "Assistente non disponibile");
      }
      const reader = res.body.getReader();
      const dec = new TextDecoder();
      let buf = "", out = "";
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        buf += dec.decode(value, { stream: true });
        const lines = buf.split("\n");
        buf = lines.pop() ?? "";
        for (const line of lines) {
          if (!line.startsWith("data:")) continue;
          try {
            const ev = JSON.parse(line.slice(5).trim());
            if (ev.type === "response.output_text.delta") {
              out += ev.delta;
              setMessages((m) => [...m.slice(0, -1), { role: "assistant", content: out }]);
            }
          } catch { /* ignore */ }
        }
      }
      if (!out) throw new Error("Nessuna risposta, riprova.");
    } catch (err) {
      setMessages((m) => [...m.slice(0, -1), { role: "assistant", content: `⚠️ ${(err as Error).message}` }]);
    } finally {
      setBusy(false);
    }
  };

  return (
    <section className="flex h-[520px] flex-col rounded-2xl border border-border bg-card">
      <div className="flex items-center gap-2 border-b border-border px-4 py-3 font-display font-bold">
        <Bot className="h-5 w-5 text-primary" /> Assistente
      </div>
      <div className="flex-1 space-y-3 overflow-y-auto p-4">
        {messages.map((m, i) => (
          <div key={i} className={m.role === "user" ? "flex justify-end" : "flex"}>
            <div className={m.role === "user"
              ? "max-w-[85%] rounded-2xl bg-primary px-4 py-2 text-sm text-primary-foreground"
              : "prose prose-sm prose-invert max-w-[90%] text-sm text-foreground"}>
              {m.content ? <ReactMarkdown>{m.content}</ReactMarkdown> : <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />}
            </div>
          </div>
        ))}
        <div ref={endRef} />
      </div>
      {!authLoading && !session ? (
        <div className="border-t border-border p-3 text-center text-sm text-muted-foreground">
          <Link to="/auth" className="font-semibold text-primary underline">Accedi</Link> per usare l'assistente, oppure scrivici con il modulo di contatto.
        </div>
      ) : (
        <form onSubmit={send} className="flex gap-2 border-t border-border p-3">
          <Input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Scrivi la tua domanda…" maxLength={2000} aria-label="Messaggio" />
          <Button type="submit" size="icon" disabled={busy || !input.trim()} aria-label="Invia">
            {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
          </Button>
        </form>
      )}
    </section>
  );
}

function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const parsed = contactSchema.safeParse(form);
    if (!parsed.success) return toast.error(parsed.error.issues[0].message);
    setSending(true);
    const { data, error } = await supabase.functions.invoke("support-contact", { body: parsed.data });
    if (error || !data?.ok) { setSending(false); return toast.error("Invio non riuscito, riprova."); }
    setSending(false);
    setSent(true);
  };

  if (sent) return (
    <section className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-border bg-card p-8 text-center">
      <Mail className="h-10 w-10 text-primary" />
      <h2 className="font-display text-xl font-bold">Messaggio inviato</h2>
      <p className="text-sm text-muted-foreground">Grazie! Ti risponderemo all'indirizzo email che hai indicato.</p>
    </section>
  );

  return (
    <form onSubmit={submit} className="space-y-3 rounded-2xl border border-border bg-card p-5">
      <h2 className="flex items-center gap-2 font-display text-lg font-bold"><Mail className="h-5 w-5 text-primary" /> Modulo di contatto</h2>
      <Input placeholder="Nome" value={form.name} maxLength={100} onChange={(e) => setForm({ ...form, name: e.target.value })} />
      <Input type="email" placeholder="La tua email" value={form.email} maxLength={255} onChange={(e) => setForm({ ...form, email: e.target.value })} />
      <Textarea placeholder="Come possiamo aiutarti?" rows={7} value={form.message} maxLength={2000} onChange={(e) => setForm({ ...form, message: e.target.value })} />
      <Button type="submit" className="w-full" disabled={sending}>
        {sending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Send className="mr-2 h-4 w-4" />} Invia messaggio
      </Button>
    </form>
  );
}

export default function Support() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main className="mx-auto max-w-5xl px-4 pb-32">
        <section className="py-8 text-center">
          <h1 className="font-display text-4xl font-bold">Support</h1>
          <p className="mt-2 text-muted-foreground">Chiedi all'assistente o scrivici con il modulo.</p>
        </section>
        <div className="grid gap-6 md:grid-cols-2">
          <SupportChat />
          <ContactForm />
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}

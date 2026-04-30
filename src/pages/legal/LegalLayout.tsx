import { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Props {
  title: string;
  updated: string;
  children: ReactNode;
}

const LegalLayout = ({ title, updated, children }: Props) => (
  <main className="min-h-screen bg-background px-4 py-8">
    <div className="mx-auto max-w-3xl space-y-8">
      <div className="flex items-center justify-between gap-3">
        <Button asChild variant="ghost" size="sm">
          <Link to="/" aria-label="Torna a Stress Room">
            <ArrowLeft className="h-4 w-4" /> Indietro
          </Link>
        </Button>
        <div className="flex gap-2 text-xs text-muted-foreground">
          <Link to="/terms" className="hover:text-foreground hover:underline">Termini</Link>
          <span aria-hidden>·</span>
          <Link to="/privacy" className="hover:text-foreground hover:underline">Privacy</Link>
          <span aria-hidden>·</span>
          <Link to="/eula" className="hover:text-foreground hover:underline">EULA</Link>
        </div>
      </div>

      <header className="space-y-2 border-b border-border pb-6">
        <h1 className="font-display text-3xl font-black uppercase tracking-tight sm:text-4xl">{title}</h1>
        <p className="text-xs text-muted-foreground">Ultimo aggiornamento: {updated}</p>
      </header>

      <article className="prose prose-invert max-w-none space-y-6 text-sm leading-relaxed text-foreground/90 [&_h2]:font-display [&_h2]:text-xl [&_h2]:font-bold [&_h2]:uppercase [&_h2]:tracking-tight [&_h2]:text-foreground [&_h2]:mt-8 [&_h3]:font-display [&_h3]:text-base [&_h3]:font-bold [&_h3]:text-foreground [&_h3]:mt-6 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1 [&_ol]:list-decimal [&_ol]:pl-5 [&_ol]:space-y-1 [&_a]:underline [&_a]:hover:text-foreground [&_strong]:text-foreground">
        {children}
      </article>

      <footer className="border-t border-border pt-6 text-xs text-muted-foreground">
        <p>
          Stress Room — Per domande scrivi a{" "}
          <a href="mailto:legal@stressroom.fun" className="underline hover:text-foreground">
            legal@stressroom.fun
          </a>
          .
        </p>
      </footer>
    </div>
  </main>
);

export default LegalLayout;
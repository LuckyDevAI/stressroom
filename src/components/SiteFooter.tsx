import { Link } from "react-router-dom";

const SiteFooter = () => (
  <footer className="fixed bottom-0 left-0 right-0 z-40 border-t border-border bg-background/95 pt-4 pb-3 backdrop-blur">
    <div className="mx-auto flex max-w-5xl flex-col items-center gap-2 px-4 text-[11px] text-muted-foreground sm:flex-row sm:justify-between sm:text-xs">
      <p>© 2026 Stress Room. All rights reserved.</p>
      <nav className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
        <Link to="/legal#terms" className="hover:text-foreground hover:underline">Termini</Link>
        <span aria-hidden>·</span>
        <Link to="/legal#privacy" className="hover:text-foreground hover:underline">Privacy</Link>
        <span aria-hidden>·</span>
        <Link to="/legal#eula" className="hover:text-foreground hover:underline">EULA</Link>
        <span aria-hidden>·</span>
        <Link to="/legal#content-rating" className="hover:text-foreground hover:underline">18+</Link>
        <span aria-hidden>·</span>
        <Link to="/pricing" className="hover:text-foreground hover:underline">Prezzi</Link>
        <span aria-hidden>·</span>
        <Link to="/download" className="hover:text-foreground hover:underline">Download</Link>
        <span aria-hidden>·</span>
        <a href="mailto:stressroom@mailcripty.com" className="hover:text-foreground hover:underline">Contatti</a>
      </nav>
    </div>
  </footer>
);

export default SiteFooter;

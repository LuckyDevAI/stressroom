import { Link } from "react-router-dom";

const SiteFooter = () => (
  <footer className="mt-auto border-t border-border pt-8 pb-6">
    <div className="mx-auto flex max-w-5xl flex-col items-center gap-3 px-4 text-xs text-muted-foreground sm:flex-row sm:justify-between">
      <p>© 2026 Stress Room — Algeri Luca. All rights reserved.</p>
      <nav className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
        <Link to="/legal#terms" className="hover:text-foreground hover:underline">Termini</Link>
        <span aria-hidden>·</span>
        <Link to="/legal#refund" className="hover:text-foreground hover:underline">Rimborsi</Link>
        <span aria-hidden>·</span>
        <Link to="/legal#privacy" className="hover:text-foreground hover:underline">Privacy</Link>
        <span aria-hidden>·</span>
        <Link to="/legal#eula" className="hover:text-foreground hover:underline">EULA</Link>
        <span aria-hidden>·</span>
        <Link to="/legal#content-rating" className="hover:text-foreground hover:underline">16+</Link>
        <span aria-hidden>·</span>
        <Link to="/pricing" className="hover:text-foreground hover:underline">Prezzi</Link>
        <span aria-hidden>·</span>
        <a href="mailto:info@fastiseasy.com" className="hover:text-foreground hover:underline">Contatti</a>
      </nav>
    </div>
  </footer>
);

export default SiteFooter;

import { Link } from "@tanstack/react-router";

export function SiteFooter() {
  return (
    <footer className="border-t border-border/60 bg-background">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 md:grid-cols-4">
        <div>
          <div className="font-serif text-2xl font-bold text-gradient-gold">LEGEND KITCHEN</div>
          <p className="mt-4 text-sm text-muted-foreground">A premium cloud kitchen in Hinjewadi crafting authentic Punjabi, North Indian and pan-Asian cuisine.</p>
        </div>
        <div>
          <h4 className="section-heading text-sm text-gold">Explore</h4>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            <li><Link to="/menu" className="hover:text-gold">Menu</Link></li>
            <li><Link to="/about" className="hover:text-gold">About</Link></li>
            <li><Link to="/contact" className="hover:text-gold">Contact & Location</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="section-heading text-sm text-gold">Hours</h4>
          <p className="mt-4 text-sm text-muted-foreground">Open Daily<br/>11:30 AM – 2:00 AM</p>
        </div>
        <div>
          <h4 className="section-heading text-sm text-gold">Contact</h4>
          <p className="mt-4 text-sm text-muted-foreground">Phase 1, Rajiv Gandhi Infotech Park,<br/>Hinjawadi, Pune 411057</p>
          <a href="tel:07507490014" className="mt-3 inline-block text-sm font-semibold text-gold">07507490014</a>
        </div>
      </div>
      <div className="border-t border-border/60 py-6 text-center text-xs uppercase tracking-widest text-muted-foreground">© {new Date().getFullYear()} Legend Kitchen · Hinjewadi, Pune</div>
    </footer>
  );
}

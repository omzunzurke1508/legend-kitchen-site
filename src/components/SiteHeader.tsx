import { Link } from "@tanstack/react-router";
import { useState } from "react";

const nav = [
  { to: "/", label: "Home" },
  { to: "/menu", label: "Menu" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5">
        <Link to="/" className="flex items-center gap-2">
          <span className="font-serif text-xl font-bold tracking-wide text-gradient-gold">LEGEND</span>
          <span className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Kitchen</span>
        </Link>
        <nav className="hidden items-center gap-8 md:flex">
          {nav.map((n) => (
            <Link key={n.to} to={n.to} className="text-sm font-medium uppercase tracking-wider text-muted-foreground transition-colors hover:text-gold" activeProps={{ className: "text-gold" }} activeOptions={{ exact: true }}>
              {n.label}
            </Link>
          ))}
          <a href="tel:07507490014" className="rounded-full bg-gold-gradient px-5 py-2 text-xs font-semibold uppercase tracking-widest text-primary-foreground shadow-[var(--shadow-gold)] transition-all duration-300 hover:-translate-y-0.5 hover:scale-105 hover:shadow-[var(--shadow-gold-lg)]">Order Now</a>
        </nav>
        <button onClick={() => setOpen(!open)} className="md:hidden text-gold" aria-label="Menu">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 6h18M3 12h18M3 18h18"/></svg>
        </button>
      </div>
      {open && (
        <div className="border-t border-border/60 bg-background md:hidden">
          <div className="flex flex-col p-5 gap-3">
            {nav.map((n) => (
              <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="text-sm uppercase tracking-wider text-muted-foreground">{n.label}</Link>
            ))}
            <a href="tel:07507490014" className="mt-2 rounded-full bg-gold-gradient px-5 py-2 text-center text-xs font-semibold uppercase tracking-widest text-primary-foreground transition-all duration-300 hover:-translate-y-0.5 hover:scale-105 hover:shadow-[var(--shadow-gold-lg)]">Order Now</a>
          </div>
        </div>
      )}
    </header>
  );
}

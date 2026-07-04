import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import heroImg from "@/assets/hero-tandoor.jpg";

export const Route = createFileRoute("/")({
  component: Home,
});

const trustPoints = [
  { title: "10–20 Years Chef Experience", desc: "Master chefs, master flavours." },
  { title: "Authentic Punjabi Recipes", desc: "Rooted in tradition, cooked with soul." },
  { title: "Fast Delivery", desc: "Piping hot at your door, often in minutes." },
  { title: "Fresh Ingredients Daily", desc: "No shortcuts — only the best." },
  { title: "Premium Packaging", desc: "Restaurant-grade, every single time." },
];

const testimonials = [
  { quote: "Finally, a place that serves real, authentic North Indian taste. It reminded me of home.", name: "Priya S." },
  { quote: "Best mutton rogan josh I've had in years of travelling. 200% recommended.", name: "Rahul M." },
  { quote: "Their butter chicken is unreal. My search literally ends here.", name: "Aditya K." },
  { quote: "The Paneer Taka Tak and Champaran Mutton are must-try. Absolute legends.", name: "Sneha R." },
  { quote: "Smoky, juicy tandoori chicken with the perfect char. Delivered in 10 minutes.", name: "Vikram J." },
  { quote: "Whatever you're craving — North Indian, Chinese, Italian — they nail it.", name: "Neha P." },
];

const hours = [
  ["Monday", "11:30 AM – 2:00 AM"],
  ["Tuesday", "11:30 AM – 2:00 AM"],
  ["Wednesday", "11:30 AM – 2:00 AM"],
  ["Thursday", "11:30 AM – 2:00 AM"],
  ["Friday", "11:30 AM – 2:00 AM"],
  ["Saturday", "11:30 AM – 2:00 AM"],
  ["Sunday", "11:30 AM – 2:00 AM"],
];

// Popular times bars 6a -> 12a (19 hours)
const popular = [30, 25, 35, 45, 55, 70, 85, 75, 55, 40, 45, 55, 70, 90, 95, 88, 72, 55, 38];
const popularLabels = ["6a", "9a", "12p", "3p", "6p", "9p", "12a"];
const currentHourIdx = 8; // ~2pm placeholder highlight

function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[92vh] w-full overflow-hidden">
        <img src={heroImg} alt="Signature tandoori feast at Legend Kitchen" width={1600} height={1000} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0" style={{ background: "var(--gradient-hero)" }} />
        <div className="relative mx-auto flex min-h-[92vh] max-w-6xl flex-col items-center justify-center px-5 text-center">
          <span className="mb-6 rounded-full border border-gold/40 bg-background/40 px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.3em] text-gold backdrop-blur">Est. Hinjewadi · Pune</span>
          <h1 className="font-serif text-5xl font-bold leading-[1.05] tracking-tight text-foreground md:text-7xl lg:text-8xl">
            A Legendary Feast,<br/>
            <span className="text-gradient-gold italic">Straight from Punjab</span>
          </h1>
          <p className="mt-6 max-w-2xl text-base text-muted-foreground md:text-lg">
            Smoky tandoors. Slow-cooked curries. Chefs with two decades of soul. A luxury cloud-kitchen experience delivered to your door.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <a href="https://wa.me/917507490014" target="_blank" rel="noreferrer" className="rounded-full bg-gold-gradient px-8 py-4 text-sm font-semibold uppercase tracking-widest text-primary-foreground shadow-[var(--shadow-gold)] transition-transform hover:scale-[1.02]">Order Now</a>
            <a href="tel:07507490014" className="rounded-full border border-gold/50 bg-background/40 px-8 py-4 text-sm font-semibold uppercase tracking-widest text-gold backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:scale-105 hover:bg-gold/10 hover:shadow-[var(--shadow-gold-lg)]">Call to Book</a>
          </div>
          <div className="mt-14 flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-muted-foreground">
            <span className="h-px w-10 bg-gold/50"/> Legendary since day one <span className="h-px w-10 bg-gold/50"/>
          </div>
        </div>
      </section>

      {/* Why Legend */}
      <section className="border-y border-border/60 bg-card/40 py-20">
        <div className="mx-auto max-w-7xl px-5">
          <div className="text-center">
            <p className="text-xs uppercase tracking-[0.3em] text-gold">Why Legend Kitchen</p>
            <h2 className="mt-4 font-serif text-4xl font-bold md:text-5xl">Built on Flavour. Backed by Trust.</h2>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-3 lg:grid-cols-5">
            {trustPoints.map((t) => (
              <div key={t.title} className="rounded-xl border border-border/60 bg-background/50 p-6 text-center transition-colors hover:border-gold/50">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-gold-gradient text-primary-foreground">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5"/></svg>
                </div>
                <h3 className="mt-4 font-serif text-lg font-semibold text-foreground">{t.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{t.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-5">
          <div className="text-center">
            <p className="text-xs uppercase tracking-[0.3em] text-gold">Loved by Legends</p>
            <h2 className="mt-4 font-serif text-4xl font-bold md:text-5xl">What Our Guests Say</h2>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((t) => (
              <figure key={t.name} className="rounded-2xl border border-border/60 bg-card/60 p-8 shadow-[var(--shadow-elegant)]">
                <div className="flex gap-1 text-gold">
                  {"★★★★★".split("").map((s, i) => <span key={i}>{s}</span>)}
                </div>
                <blockquote className="mt-5 font-serif text-lg italic leading-relaxed text-foreground">"{t.quote}"</blockquote>
                <figcaption className="mt-6 text-sm uppercase tracking-[0.2em] text-muted-foreground">— {t.name}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Times */}
      <section className="border-y border-border/60 bg-card/40 py-20">
        <div className="mx-auto max-w-3xl px-5">
          <div className="rounded-2xl border border-border/60 bg-background p-8 shadow-[var(--shadow-elegant)]">
            <div className="flex items-baseline justify-between">
              <h3 className="font-serif text-2xl font-semibold">Popular Times — Wednesdays</h3>
              <span className="inline-flex items-center gap-2 rounded-full bg-destructive/15 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-destructive">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-destructive"/> Live · Not too busy
              </span>
            </div>
            <div className="mt-8 flex h-40 items-end gap-1">
              {popular.map((h, i) => (
                <div key={i} className="flex-1 rounded-t" style={{
                  height: `${h}%`,
                  background: i === currentHourIdx ? "linear-gradient(180deg, oklch(0.7 0.19 40), oklch(0.6 0.22 30))" : "oklch(0.42 0.06 200)",
                }} />
              ))}
            </div>
            <div className="mt-2 flex justify-between text-[10px] uppercase tracking-widest text-muted-foreground">
              {popularLabels.map((l) => <span key={l}>{l}</span>)}
            </div>
          </div>
        </div>
      </section>

      {/* Menu CTA */}
      <section className="relative py-28">
        <div className="mx-auto max-w-4xl px-5 text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-gold">Hungry?</p>
          <h2 className="mt-4 font-serif text-4xl font-bold md:text-6xl">
            Explore the <span className="text-gradient-gold italic">full menu</span>
          </h2>
          <p className="mt-6 text-muted-foreground">From tandoori legends to hakka noodles — everything you're craving, in one kitchen.</p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link to="/menu" className="rounded-full bg-gold-gradient px-8 py-4 text-sm font-semibold uppercase tracking-widest text-primary-foreground shadow-[var(--shadow-gold)]">View Menu</Link>
            <a href="https://wa.me/917507490014" target="_blank" rel="noreferrer" className="rounded-full border border-gold/50 px-8 py-4 text-sm font-semibold uppercase tracking-widest text-gold hover:bg-gold/10">Order on WhatsApp</a>
          </div>
        </div>
      </section>

      {/* Location */}
      <section id="location" className="border-t border-border/60 bg-card/40 py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 md:grid-cols-2">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-gold">Find Us</p>
            <h2 className="mt-4 font-serif text-4xl font-bold md:text-5xl">Legend Kitchen, Hinjewadi</h2>
            <p className="mt-6 text-muted-foreground">Legend Stay Elite PG, Muktai Park, behind VIBGYOR School Road, nr. Guru Datt Mandir, Phase 1, Rajiv Gandhi Infotech Park, Hinjawadi, Maharashtra 411057</p>
            <div className="mt-8 space-y-2 text-sm">
              {hours.map(([d, h]) => (
                <div key={d} className="flex justify-between border-b border-border/40 py-2">
                  <span className="uppercase tracking-widest text-muted-foreground">{d}</span>
                  <span className="font-medium text-foreground">{h}</span>
                </div>
              ))}
            </div>
            <div className="mt-8 flex gap-4">
              <a href="tel:07507490014" className="rounded-full bg-gold-gradient px-6 py-3 text-xs font-semibold uppercase tracking-widest text-primary-foreground">Call · 07507490014</a>
              <a href="https://www.google.com/maps/search/?api=1&query=Legend+Kitchen+Hinjewadi+Pune" target="_blank" rel="noreferrer" className="rounded-full border border-gold/50 px-6 py-3 text-xs font-semibold uppercase tracking-widest text-gold hover:bg-gold/10">Directions</a>
            </div>
          </div>
          <div className="overflow-hidden rounded-2xl border border-border/60 shadow-[var(--shadow-elegant)]">
            <iframe
              title="Legend Kitchen location"
              src="https://www.google.com/maps?q=Rajiv+Gandhi+Infotech+Park+Phase+1+Hinjawadi+Pune+411057&output=embed"
              className="h-full min-h-[420px] w-full grayscale-[.4]"
              loading="lazy"
            />
          </div>
        </div>
      </section>
    </>
  );
}

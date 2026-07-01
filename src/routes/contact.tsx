import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact & Location — Legend Kitchen · Hinjewadi Pune" },
      { name: "description", content: "Reach Legend Kitchen in Hinjewadi, Pune. Call 07507490014 or order on WhatsApp. Open daily 11:30 AM – 2:00 AM." },
      { property: "og:title", content: "Contact — Legend Kitchen" },
      { property: "og:description", content: "Call, WhatsApp, or visit Legend Kitchen in Hinjewadi, Pune. Open until 2 AM." },
    ],
  }),
  component: ContactPage,
});

const hours = [
  ["Monday", "11:30 AM – 2:00 AM"],
  ["Tuesday", "11:30 AM – 2:00 AM"],
  ["Wednesday", "11:30 AM – 2:00 AM"],
  ["Thursday", "11:30 AM – 2:00 AM"],
  ["Friday", "11:30 AM – 2:00 AM"],
  ["Saturday", "11:30 AM – 2:00 AM"],
  ["Sunday", "11:30 AM – 2:00 AM"],
];

function ContactPage() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-20 md:py-28">
      <div className="text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-gold">Reach Us</p>
        <h1 className="mt-4 font-serif text-5xl font-bold md:text-6xl">Visit or Order</h1>
      </div>

      <div className="mt-16 grid gap-12 md:grid-cols-2">
        <div>
          <h2 className="section-heading text-sm text-gold">Address</h2>
          <p className="mt-3 text-muted-foreground">
            Legend Stay Elite PG, Muktai Park, behind VIBGYOR School Road, nr. Guru Datt Mandir, Phase 1, Rajiv Gandhi Infotech Park, Hinjawadi, Maharashtra 411057
          </p>

          <h2 className="section-heading mt-10 text-sm text-gold">Phone</h2>
          <a href="tel:07507490014" className="mt-3 block text-2xl font-serif font-bold text-gradient-gold">07507490014</a>

          <h2 className="section-heading mt-10 text-sm text-gold">Hours</h2>
          <div className="mt-3 space-y-2 text-sm">
            {hours.map(([d, h]) => (
              <div key={d} className="flex justify-between border-b border-border/40 py-2">
                <span className="uppercase tracking-widest text-muted-foreground">{d}</span>
                <span className="font-medium text-foreground">{h}</span>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <a href="tel:07507490014" className="rounded-full bg-gold-gradient px-7 py-3 text-xs font-semibold uppercase tracking-widest text-primary-foreground shadow-[var(--shadow-gold)]">Call Now</a>
            <a href="https://wa.me/917507490014" target="_blank" rel="noreferrer" className="rounded-full border border-gold/50 px-7 py-3 text-xs font-semibold uppercase tracking-widest text-gold hover:bg-gold/10">WhatsApp Order</a>
          </div>
        </div>
        <div className="overflow-hidden rounded-2xl border border-border/60 shadow-[var(--shadow-elegant)]">
          <iframe
            title="Legend Kitchen map"
            src="https://www.google.com/maps?q=Rajiv+Gandhi+Infotech+Park+Phase+1+Hinjawadi+Pune+411057&output=embed"
            className="h-full min-h-[500px] w-full grayscale-[.4]"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}

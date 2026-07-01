import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Legend Kitchen · Hinjewadi Pune" },
      { name: "description", content: "About Legend Kitchen — a premium cloud kitchen in Hinjewadi crafted by chefs with 10–20 years of experience. Service options, offerings and more." },
      { property: "og:title", content: "About — Legend Kitchen" },
      { property: "og:description", content: "Premium cloud kitchen in Hinjewadi. Discover our story, service options and atmosphere." },
    ],
  }),
  component: AboutPage,
});

const info = [
  { title: "Service Options", items: ["Kerbside pickup", "Delivery", "Drive-through", "Takeaway", "Dine-in"] },
  { title: "Popular For", items: ["Solo dining"] },
  { title: "Offerings", items: ["Quick bite", "Small plates"] },
  { title: "Atmosphere", items: ["Casual"] },
  { title: "Crowd", items: ["Groups"] },
  { title: "Payments", items: ["NFC mobile payments"] },
  { title: "Children", items: ["Good for kids"] },
  { title: "Parking", items: ["Plenty of parking"] },
];

function AboutPage() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-20 md:py-28">
      <div className="text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-gold">Our Story</p>
        <h1 className="mt-4 font-serif text-5xl font-bold md:text-6xl">
          A <span className="text-gradient-gold italic">Legendary</span> Kitchen in Hinjewadi
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
          Legend Kitchen is a premium cloud kitchen crafting authentic Punjabi, North Indian and pan-Asian cuisine. Our chefs bring 10–20 years of experience to every dish — smoky tandoors, slow-cooked curries, wok-tossed noodles, all delivered with care.
        </p>
      </div>

      <div className="mt-16 grid gap-8 md:grid-cols-3">
        {[
          { h: "Rooted in Punjab", p: "Recipes passed down through generations, honoured in every plate." },
          { h: "Cooked with Care", p: "Fresh ingredients, generous portions, restaurant-grade packaging." },
          { h: "Fast to Your Door", p: "Delivery as quick as 10 minutes across Hinjewadi." },
        ].map((c) => (
          <div key={c.h} className="rounded-2xl border border-border/60 bg-card/60 p-8 shadow-[var(--shadow-elegant)]">
            <h3 className="font-serif text-2xl font-semibold text-gradient-gold">{c.h}</h3>
            <p className="mt-4 text-muted-foreground">{c.p}</p>
          </div>
        ))}
      </div>

      <div className="mt-20">
        <div className="text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-gold">Good to Know</p>
          <h2 className="mt-4 font-serif text-4xl font-bold uppercase md:text-5xl">Service & Amenities</h2>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {info.map((block) => (
            <div key={block.title} className="rounded-xl border border-border/60 bg-card/60 p-6">
              <h3 className="section-heading text-sm text-gold">{block.title}</h3>
              <ul className="mt-4 space-y-2">
                {block.items.map((i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-foreground">
                    <span className="mt-1 text-gold">✦</span> {i}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { Reveal } from "@/components/site/Reveal";
import { PageHero, CTA } from "./about";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — Maison Aurelle" },
      { name: "description", content: "End-to-end couture wedding direction, destination atelier, royal & heritage events, and editorial film production." },
      { property: "og:title", content: "Services — Maison Aurelle" },
      { property: "og:description", content: "Couture wedding direction, destination atelier, royal & heritage events." },
      { property: "og:url", content: "/services" },
    ],
    links: [{ rel: "canonical", href: "/services" }],
  }),
  component: ServicesPage,
});

const GROUPS = [
  {
    kicker: "Direction",
    title: "Wedding Atelier",
    items: [
      ["Full Creative Direction", "A principal-led design conversation across twelve months."],
      ["Venue Selection", "Access to private estates, palaces and resorts unavailable to the public."],
      ["Decor & Floral Architecture", "Bespoke installations engineered in-house in Paris."],
      ["Stationery & Identity", "Hand-pressed invitation suites and a complete visual identity."],
    ],
  },
  {
    kicker: "Destination",
    title: "Across the Continents",
    items: [
      ["European Estates", "Como, Provence, Tuscany, Capri, the Costa Smeralda."],
      ["The Mediterranean", "Marrakech, Mallorca, Mykonos, Bodrum."],
      ["India & The Gulf", "Udaipur, Jaipur, Dubai, AlUla and the Red Sea."],
      ["Polar & Private", "Glacier, vineyard, château, private island."],
    ],
  },
  {
    kicker: "Production",
    title: "Hospitality & Film",
    items: [
      ["Guest Hospitality", "Multi-day cultural programmes, transport, security, concierge."],
      ["Entertainment Curation", "From the Royal Philharmonic to private contemporary acts."],
      ["Editorial Photography", "Curated artists from Paris, New York, Mumbai."],
      ["Cinematic Film", "Wedding films presented as short cinema, not highlight reels."],
    ],
  },
];

function ServicesPage() {
  return (
    <>
      <PageHero
        kicker="Services"
        title={<>Three disciplines, <em className="gold-text not-italic">one principal</em>.</>}
        sub="Every engagement is led personally by one of our principals — from the first sketch to the morning after."
      />

      {GROUPS.map((g, idx) => (
        <section key={g.title} className={`relative py-28 sm:py-36 ${idx % 2 ? "bg-noir" : "bg-background"}`}>
          <div className="mx-auto grid max-w-[1500px] gap-16 px-5 sm:px-8 lg:grid-cols-12 lg:px-14">
            <Reveal className="lg:col-span-4">
              <div className="text-[10px] uppercase tracking-[0.4em] text-gold/90">{g.kicker} · 0{idx + 1}</div>
              <h2 className="font-display mt-6 leading-[1.06] text-ivory" style={{ fontSize: "clamp(2rem, 3.6vw, 3.25rem)" }}>
                {g.title}
              </h2>
            </Reveal>
            <div className="lg:col-span-8">
              <div className="divide-y divide-border border-y border-border">
                {g.items.map(([t, d], i) => (
                  <Reveal key={t} delay={i * 70}>
                    <div className="group grid grid-cols-12 items-baseline gap-6 py-8 transition-colors duration-500 hover:bg-card/60">
                      <div className="col-span-12 sm:col-span-5">
                        <h3 className="font-display text-2xl text-ivory transition-colors group-hover:text-gold">{t}</h3>
                      </div>
                      <p className="col-span-12 text-sm leading-relaxed text-muted-foreground sm:col-span-7">{d}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>
      ))}

      <CTA />
    </>
  );
}
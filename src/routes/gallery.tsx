import { createFileRoute } from "@tanstack/react-router";
import { Reveal } from "@/components/site/Reveal";
import { PageHero, CTA } from "./about";
import hero from "@/assets/hero.jpg";
import como from "@/assets/destination-como.jpg";
import udaipur from "@/assets/destination-udaipur.jpg";
import table from "@/assets/tablescape.jpg";
import dance from "@/assets/couple-dance.jpg";
import bouquet from "@/assets/bouquet.jpg";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Portfolio — Maison Aurelle" },
      { name: "description", content: "Selected weddings published with family consent — from Lake Como to Udaipur." },
      { property: "og:title", content: "Portfolio — Maison Aurelle" },
      { property: "og:description", content: "Selected weddings published with family consent." },
      { property: "og:url", content: "/gallery" },
      { property: "og:image", content: hero },
    ],
    links: [{ rel: "canonical", href: "/gallery" }],
  }),
  component: GalleryPage,
});

const ITEMS = [
  { img: hero, t: "Candlelight Ballroom", p: "Paris · 2024", span: "lg:col-span-7 lg:row-span-2 aspect-[4/5] lg:aspect-auto" },
  { img: como, t: "Lakeside Ceremony", p: "Como · 2023", span: "lg:col-span-5 aspect-[4/5]" },
  { img: udaipur, t: "Palace Fireworks", p: "Udaipur · 2024", span: "lg:col-span-5 aspect-[4/3]" },
  { img: bouquet, t: "The First Look", p: "Provence · 2022", span: "lg:col-span-4 aspect-[3/4]" },
  { img: table, t: "Twelve at the Table", p: "Florence · 2023", span: "lg:col-span-8 aspect-[3/2]" },
  { img: dance, t: "First Dance", p: "Marrakech · 2024", span: "lg:col-span-12 aspect-[16/9]" },
];

function GalleryPage() {
  return (
    <>
      <PageHero
        kicker="Portfolio"
        title={<>A few <em className="gold-text not-italic">we are allowed</em> to share.</>}
        sub="Most of our weddings remain private. The following pieces have been published with the consent of the families."
      />

      <section className="bg-background py-20">
        <div className="mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-14">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-12">
            {ITEMS.map((it, i) => (
              <Reveal key={i} delay={i * 80} className={it.span}>
                <figure className="group relative h-full w-full overflow-hidden bg-card">
                  <img src={it.img} alt={it.t} loading="lazy" width={1280} height={1280}
                       className="absolute inset-0 size-full object-cover transition-transform duration-[1800ms] ease-out group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-background/10 to-transparent opacity-90 transition-opacity duration-700 group-hover:opacity-100" />
                  <figcaption className="absolute inset-x-6 bottom-6 text-ivory">
                    <div className="text-[10px] uppercase tracking-[0.4em] text-gold/80">{it.p}</div>
                    <div className="font-display mt-2 text-2xl">{it.t}</div>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
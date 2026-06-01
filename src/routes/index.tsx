import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Quote } from "lucide-react";
import heroImg from "@/assets/hero.jpg";
import comoImg from "@/assets/destination-como.jpg";
import udaipurImg from "@/assets/destination-udaipur.jpg";
import tableImg from "@/assets/tablescape.jpg";
import danceImg from "@/assets/couple-dance.jpg";
import bouquetImg from "@/assets/bouquet.jpg";
import { Reveal } from "@/components/site/Reveal";
import { CursorGlow } from "@/components/site/CursorGlow";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Maison Aurelle — Couture Wedding Atelier" },
      { name: "description", content: "An invitation-only atelier crafting cinematic weddings for discerning families across the world's most extraordinary destinations." },
      { property: "og:title", content: "Maison Aurelle — Couture Wedding Atelier" },
      { property: "og:description", content: "Cinematic, couture weddings for discerning families. By invitation." },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Home,
});

function Home() {
  return (
    <>
      <CursorGlow />
      <Hero />
      <Marquee />
      <Philosophy />
      <Signatures />
      <Destinations />
      <Testimonial />
      <Closing />
    </>
  );
}

function Hero() {
  return (
    <section className="relative isolate h-svh min-h-160 w-full overflow-hidden bg-background">
      <img
        src={heroImg}
        alt="A bride bathed in candlelight in a grand ballroom"
        width={1920}
        height={1080}
        className="absolute inset-0 size-full object-cover opacity-80 motion-safe:animate-[heroZoom_18s_ease-out_forwards]"
        style={{ transformOrigin: "center" }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,oklch(0.08_0.005_60/0.85)_85%)]" />
      <div className="absolute inset-x-0 bottom-0 h-2/3" style={{ background: "var(--gradient-veil)" }} />

      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
        <div className="mb-8 flex items-center gap-4 opacity-0 motion-safe:animate-[fadeIn_1.4s_0.4s_ease-out_forwards]">
          <span className="h-px w-10 bg-gold/60" />
          <span className="text-[10px] uppercase tracking-[0.5em] text-gold/90">Est. MMVII · By Invitation</span>
          <span className="h-px w-10 bg-gold/60" />
        </div>

        <h1 className="font-display text-balance text-ivory opacity-0 motion-safe:animate-[fadeUp_1.6s_0.6s_cubic-bezier(.2,.7,.2,1)_forwards]"
            style={{ fontSize: "clamp(2.6rem, 7vw, 6.75rem)", lineHeight: 1.02, letterSpacing: "-0.02em" }}>
          Crafting weddings that become
          <br className="hidden sm:block" />
          <em className="gold-text not-italic"> timeless stories.</em>
        </h1>

        <p className="mt-8 max-w-xl text-base leading-relaxed text-ivory/75 opacity-0 motion-safe:animate-[fadeUp_1.6s_1s_cubic-bezier(.2,.7,.2,1)_forwards] sm:text-lg">
          A couture wedding atelier producing private ceremonies and multi-day celebrations
          across Europe, the Mediterranean, India and the Gulf.
        </p>

        <div className="mt-12 flex flex-col items-center gap-4 opacity-0 motion-safe:animate-[fadeUp_1.6s_1.3s_cubic-bezier(.2,.7,.2,1)_forwards] sm:flex-row sm:gap-6">
          <Link
            to="/contact"
            className="group inline-flex items-center gap-3 bg-gold px-8 py-4 text-[11px] uppercase tracking-[0.36em] text-primary-foreground transition-all duration-500 hover:bg-[oklch(0.88_0.09_85)]"
          >
            Book Consultation
            <ArrowUpRight className="size-4 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
          <Link
            to="/gallery"
            className="group inline-flex items-center gap-3 border border-ivory/30 px-8 py-4 text-[11px] uppercase tracking-[0.36em] text-ivory transition-all duration-500 hover:border-gold hover:text-gold"
          >
            View Portfolio
          </Link>
        </div>
      </div>

      {/* scroll indicator */}
      <div className="absolute inset-x-0 bottom-8 z-10 flex flex-col items-center gap-3 text-ivory/60">
        <span className="text-[9px] uppercase tracking-[0.5em]">Scroll</span>
        <div className="relative h-12 w-px overflow-hidden bg-ivory/15">
          <span className="absolute inset-x-0 top-0 h-1/2 w-full bg-gold motion-safe:animate-[scrollLine_2.4s_ease-in-out_infinite]" />
        </div>
      </div>

      <style>{`
        @keyframes heroZoom { from { transform: scale(1.12); } to { transform: scale(1); } }
        @keyframes fadeIn { to { opacity: 1; } }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(28px); } to { opacity: 1; transform: none; } }
        @keyframes scrollLine { 0% { transform: translateY(-100%); } 100% { transform: translateY(200%); } }
      `}</style>
    </section>
  );
}

const ACCOLADES = [
  "Vogue Weddings", "Harper's Bazaar", "Condé Nast Traveler", "Tatler", "Architectural Digest",
  "Brides", "Town & Country", "Robb Report", "Awwwards · Honourable Mention",
];

function Marquee() {
  const items = [...ACCOLADES, ...ACCOLADES];
  return (
    <section className="relative border-y border-border bg-background py-8">
      <div className="overflow-hidden">
        <div className="marquee flex w-max items-center gap-16 whitespace-nowrap px-8">
          {items.map((label, i) => (
            <span key={i} className="flex items-center gap-16 text-[10px] uppercase tracking-[0.4em] text-ivory/55">
              {label}
              <span className="size-1 rounded-full bg-gold/60" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function Philosophy() {
  return (
    <section className="relative overflow-hidden bg-noir py-32 sm:py-40">
      <div className="mx-auto grid max-w-375 gap-20 px-5 sm:px-8 lg:grid-cols-12 lg:gap-24 lg:px-14">
        <div className="lg:col-span-5">
          <Reveal>
            <div className="mb-8 flex items-center gap-4">
              <span className="h-px w-10 bg-gold/60" />
              <span className="text-[10px] uppercase tracking-[0.4em] text-gold/90">Philosophy · 01</span>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <h2 className="font-display leading-[1.04] text-ivory" style={{ fontSize: "clamp(2.4rem, 4.8vw, 4.5rem)" }}>
              A wedding is not<br /> produced. It is <em className="gold-text not-italic">composed</em>.
            </h2>
          </Reveal>
          <Reveal delay={240}>
            <p className="mt-8 max-w-md text-base leading-relaxed text-muted-foreground">
              We accept fewer than twelve weddings each year. Each is treated as a singular
              work — a year of preparation, a thousand decisions, the discipline of a couture
              house and the patience of a great hotel.
            </p>
          </Reveal>
          <Reveal delay={360}>
            <Link to="/about" className="group mt-10 inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.36em] text-gold">
              <span className="border-b border-gold/40 pb-1 transition-colors group-hover:border-gold">The House of Aurelle</span>
              <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </Reveal>
        </div>

        <div className="relative lg:col-span-7">
          <Reveal className="relative">
            <div className="relative aspect-4/5 w-full overflow-hidden">
              <img src={danceImg} alt="A couple in their first dance under a single warm light"
                   loading="lazy" width={1280} height={1600}
                   className="size-full object-cover transition-transform duration-2200 ease-out hover:scale-[1.04]" />
              <div className="absolute inset-0 ring-1 ring-inset ring-gold/10" />
            </div>
            <div className="absolute -bottom-10 -left-10 hidden aspect-3/4 w-56 overflow-hidden border-8 border-background shadow-(--shadow-noir) sm:block lg:-left-16 lg:w-72">
              <img src={bouquetImg} alt="Bridal bouquet with gold ribbon"
                   loading="lazy" width={1280} height={1600}
                   className="size-full object-cover" />
            </div>
          </Reveal>

          <Reveal delay={200} className="mt-12 grid grid-cols-3 gap-6 border-t border-border pt-10">
            <Stat n="18" label="Years of practice" />
            <Stat n="42" label="Countries" />
            <Stat n="< 12" label="Weddings / year" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Stat({ n, label }: { n: string; label: string }) {
  return (
    <div>
      <div className="font-display text-4xl text-gold sm:text-5xl">{n}</div>
      <div className="mt-2 text-[10px] uppercase tracking-[0.32em] text-muted-foreground">{label}</div>
    </div>
  );
}

const SIGNATURES = [
  { kicker: "I.", title: "Wedding Direction", body: "End-to-end creative direction, design and production. One principal planner, one couple, twelve months." },
  { kicker: "II.", title: "Destination Atelier", body: "Private logistics for ceremonies in Como, Provence, Marrakech, Udaipur, Capri and beyond." },
  { kicker: "III.", title: "Royal & Heritage", body: "Discreet collaboration with families of state, palaces, and historic estates." },
  { kicker: "IV.", title: "Couture Décor", body: "Bespoke floral architecture, table compositions and lighting design by our in-house atelier." },
  { kicker: "V.", title: "Film & Photography", body: "Curated artists from Paris, New York and Mumbai. Editorial-grade storytelling." },
  { kicker: "VI.", title: "Guest Hospitality", body: "Multi-day cultural programmes — private chefs, transport, concierge, security." },
];

function Signatures() {
  return (
    <section id="signatures" className="relative bg-background py-32 sm:py-40">
      <div className="mx-auto max-w-375 px-5 sm:px-8 lg:px-14">
        <div className="flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-end">
          <Reveal>
            <div className="mb-6 flex items-center gap-4">
              <span className="h-px w-10 bg-gold/60" />
              <span className="text-[10px] uppercase tracking-[0.4em] text-gold/90">Signatures · 02</span>
            </div>
            <h2 className="font-display max-w-2xl leading-[1.04] text-ivory" style={{ fontSize: "clamp(2.2rem, 4.6vw, 4.25rem)" }}>
              Six disciplines, <em className="gold-text not-italic">one atelier</em>.
            </h2>
          </Reveal>
          <Reveal delay={150}>
            <Link to="/services" className="group inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.36em] text-gold">
              <span className="border-b border-gold/40 pb-1 group-hover:border-gold">All Services</span>
              <ArrowUpRight className="size-4" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-20 grid gap-px overflow-hidden border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {SIGNATURES.map((s, i) => (
            <Reveal key={s.title} delay={i * 70}>
              <Link to="/contact" className="group relative block h-full bg-background p-10 transition-colors duration-700 hover:bg-card sm:p-12">
                <div className="text-[10px] uppercase tracking-[0.4em] text-gold/80">{s.kicker}</div>
                <h3 className="mt-6 font-display text-3xl leading-tight text-ivory sm:text-[2rem]">{s.title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
                <div className="mt-10 flex items-center gap-2 text-[10px] uppercase tracking-[0.4em] text-gold/0 transition-colors duration-500 group-hover:text-gold">
                  Enquire <ArrowUpRight className="size-3" />
                </div>
                <span className="pointer-events-none absolute inset-x-10 bottom-0 h-px origin-left scale-x-0 bg-linear-to-r from-gold/80 to-transparent transition-transform duration-700 group-hover:scale-x-100 sm:inset-x-12" />
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const DESTINATIONS = [
  { img: comoImg, name: "Lake Como", note: "Villa d'Este · Villa Balbiano", n: "01" },
  { img: udaipurImg, name: "Udaipur", note: "Taj Lake Palace · City Palace", n: "02" },
  { img: tableImg, name: "Paris", note: "Hôtel de Crillon · Ritz Paris", n: "03" },
];

function Destinations() {
  return (
    <section className="relative overflow-hidden bg-noir py-32 sm:py-40">
      <div className="mx-auto max-w-375 px-5 sm:px-8 lg:px-14">
        <Reveal>
          <div className="mb-6 flex items-center gap-4">
            <span className="h-px w-10 bg-gold/60" />
            <span className="text-[10px] uppercase tracking-[0.4em] text-gold/90">Maisons · 03</span>
          </div>
          <h2 className="font-display max-w-3xl leading-[1.04] text-ivory" style={{ fontSize: "clamp(2.2rem, 4.6vw, 4.25rem)" }}>
            Where the world's most <em className="gold-text not-italic">private weddings</em> take place.
          </h2>
        </Reveal>

        <div className="mt-20 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {DESTINATIONS.map((d, i) => (
            <Reveal key={d.name} delay={i * 100}>
              <Link to="/gallery" className="group relative block overflow-hidden">
                <div className="relative aspect-3/4 overflow-hidden bg-card">
                  <img src={d.img} alt={d.name} loading="lazy" width={1280} height={1600}
                       className="size-full object-cover transition-transform duration-1600 ease-out group-hover:scale-110" />
                  <div className="absolute inset-0 bg-linear-to-t from-background via-background/20 to-transparent" />
                  <div className="absolute inset-x-6 bottom-6 flex items-end justify-between text-ivory">
                    <div>
                      <div className="text-[10px] uppercase tracking-[0.4em] text-gold/80">{d.n}</div>
                      <h3 className="font-display mt-2 text-3xl">{d.name}</h3>
                      <p className="mt-1 text-xs tracking-wide text-ivory/70">{d.note}</p>
                    </div>
                    <ArrowUpRight className="size-5 text-gold transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonial() {
  return (
    <section className="relative overflow-hidden bg-background py-32 sm:py-40">
      <div className="mx-auto max-w-4xl px-6 text-center">
        <Reveal>
          <Quote className="mx-auto size-8 text-gold/70" />
        </Reveal>
        <Reveal delay={150}>
          <p className="font-display mt-10 text-balance text-ivory" style={{ fontSize: "clamp(1.6rem, 3.3vw, 2.75rem)", lineHeight: 1.25 }}>
            "They built a city for us in three days — a village of light, music and people we love.
            Five years on, our friends still describe it as the most beautiful weekend of their lives."
          </p>
        </Reveal>
        <Reveal delay={300}>
          <div className="mx-auto mt-12 h-px w-16 bg-gold/50" />
          <div className="mt-6 text-[10px] uppercase tracking-[0.4em] text-muted-foreground">
            Mr. & Mrs. <span className="text-gold">D.</span> Andrade · Lake Como, 2023
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Closing() {
  return (
    <section className="relative overflow-hidden bg-noir py-32 sm:py-44">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 size-175 -translate-x-1/2 rounded-full opacity-40 blur-3xl float-y"
        style={{ background: "radial-gradient(closest-side, oklch(0.78 0.13 78 / 0.4), transparent 70%)" }}
      />
      <div className="relative mx-auto max-w-3xl px-6 text-center">
        <Reveal>
          <span className="text-[10px] uppercase tracking-[0.5em] text-gold/90">Begin your story</span>
        </Reveal>
        <Reveal delay={120}>
          <h2 className="font-display mt-8 text-balance leading-[1.04] text-ivory"
              style={{ fontSize: "clamp(2.5rem, 6vw, 5.5rem)" }}>
            Some weddings are <em className="gold-text not-italic">remembered</em>.
            Ours are inherited.
          </h2>
        </Reveal>
        <Reveal delay={260}>
          <p className="mx-auto mt-8 max-w-xl text-base leading-relaxed text-muted-foreground">
            We accept a limited number of consultations each season. Tell us a little about
            your celebration; one of our principals will respond personally within 48 hours.
          </p>
        </Reveal>
        <Reveal delay={400}>
          <Link to="/contact"
                className="mt-12 inline-flex items-center gap-3 bg-gold px-10 py-5 text-[11px] uppercase tracking-[0.36em] text-primary-foreground transition-all duration-500 hover:bg-[oklch(0.88_0.09_85)]">
            Request Private Consultation <ArrowUpRight className="size-4" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

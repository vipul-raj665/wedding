import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { PageHero } from "./about";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Private Consultation — Maison Aurelle" },
      { name: "description", content: "Begin a private conversation. One of our principals will respond personally within 48 hours." },
      { property: "og:title", content: "Private Consultation — Maison Aurelle" },
      { property: "og:description", content: "Begin a private conversation with our principals." },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [sent, setSent] = useState(false);
  return (
    <>
      <PageHero
        kicker="Consultation"
        title={<>Begin a <em className="gold-text not-italic">private</em> conversation.</>}
        sub="Tell us a little about your celebration. A principal will respond personally within 48 hours."
      />

      <section className="relative bg-background py-24">
        <div className="mx-auto grid max-w-[1400px] gap-16 px-5 sm:px-8 lg:grid-cols-12 lg:px-14">
          <aside className="space-y-10 lg:col-span-4">
            <Reveal>
              <Block label="By appointment">
                Maison Aurelle · 8 rue Saint-Honoré, Paris 75008<br />
                Lake Como · Villa atelier<br />
                Udaipur · Lake residency
              </Block>
            </Reveal>
            <Reveal delay={120}>
              <Block label="Direct">
                private@maisonaurelle.com<br />
                +33 1 84 88 24 00
              </Block>
            </Reveal>
            <Reveal delay={240}>
              <Block label="Discretion">
                All correspondence is treated in absolute confidence.
                NDAs available upon request prior to first conversation.
              </Block>
            </Reveal>
          </aside>

          <Reveal delay={120} className="lg:col-span-8">
            <form
              onSubmit={(e) => { e.preventDefault(); setSent(true); }}
              className="glass relative grid grid-cols-1 gap-7 p-8 sm:p-12 sm:grid-cols-2"
            >
              <Field label="Full Name" name="name" required />
              <Field label="Email" name="email" type="email" required />
              <Field label="Phone" name="phone" type="tel" />
              <Field label="Wedding Date" name="date" type="date" />
              <Field label="Location" name="location" placeholder="e.g. Lake Como, Italy" />
              <Field label="Guest Count" name="guests" type="number" placeholder="120" />
              <Field label="Estimated Budget" name="budget" placeholder="€ 250,000 +" wide />
              <div className="sm:col-span-2">
                <label className="text-[10px] uppercase tracking-[0.4em] text-gold/80">Your story</label>
                <textarea name="message" rows={5}
                  className="mt-3 w-full resize-none border-b border-border bg-transparent py-3 text-sm text-ivory placeholder:text-muted-foreground focus:border-gold focus:outline-none" />
              </div>
              <div className="flex items-center justify-between gap-4 sm:col-span-2">
                <p className="text-xs text-muted-foreground">By submitting you agree to our private correspondence policy.</p>
                <button type="submit"
                  className="group inline-flex items-center gap-3 bg-gold px-8 py-4 text-[11px] uppercase tracking-[0.36em] text-primary-foreground hover:bg-[oklch(0.88_0.09_85)] transition-colors disabled:opacity-50"
                  disabled={sent}>
                  {sent ? (<>Sent <Check className="size-4" /></>) : (<>Send Request <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></>)}
                </button>
              </div>
              {sent && (
                <div className="absolute inset-x-0 -bottom-12 text-center text-sm text-gold">
                  Thank you. A principal will be in touch within 48 hours.
                </div>
              )}
            </form>
          </Reveal>
        </div>
      </section>
    </>
  );
}

function Block({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="text-[10px] uppercase tracking-[0.4em] text-gold/80">{label}</div>
      <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{children}</p>
    </div>
  );
}

function Field({ label, name, type = "text", required, placeholder, wide }: {
  label: string; name: string; type?: string; required?: boolean; placeholder?: string; wide?: boolean;
}) {
  return (
    <div className={wide ? "sm:col-span-2" : ""}>
      <label htmlFor={name} className="text-[10px] uppercase tracking-[0.4em] text-gold/80">{label}</label>
      <input id={name} name={name} type={type} required={required} placeholder={placeholder}
        className="mt-3 w-full border-b border-border bg-transparent py-3 text-sm text-ivory placeholder:text-muted-foreground focus:border-gold focus:outline-none" />
    </div>
  );
}
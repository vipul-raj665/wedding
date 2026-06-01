import { Link } from "@tanstack/react-router";
import { Instagram, Youtube, Facebook, Linkedin } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-border bg-background">
      <div className="pointer-events-none absolute inset-x-0 -top-px h-px gold-line" />
      <div className="mx-auto max-w-[1600px] px-5 py-20 sm:px-8 lg:px-14">
        <div className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h3 className="font-display text-4xl leading-[1.05] text-ivory sm:text-5xl">
              Receive our private <em className="gold-text not-italic">correspondence</em>.
            </h3>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">
              A quarterly letter: unreleased portfolios, invitations to ateliers,
              and weddings published before they are public.
            </p>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="mt-8 flex max-w-md items-center gap-3 border-b border-gold/30 pb-3"
            >
              <input
                type="email"
                required
                placeholder="Your private email"
                className="w-full bg-transparent text-sm tracking-wide text-ivory placeholder:text-muted-foreground focus:outline-none"
              />
              <button className="text-[10px] uppercase tracking-[0.32em] text-gold hover:text-ivory transition-colors">
                Subscribe
              </button>
            </form>
          </div>

          <div className="grid grid-cols-2 gap-10 lg:col-span-7 lg:grid-cols-3">
            <FooterCol title="Atelier">
              <FooterLink to="/about">The House</FooterLink>
              <FooterLink to="/services">Services</FooterLink>
              <FooterLink to="/gallery">Portfolio</FooterLink>
              <FooterLink to="/contact">Contact</FooterLink>
            </FooterCol>
            <FooterCol title="Maisons">
              <span className="block text-sm text-muted-foreground">Paris · 8e</span>
              <span className="block text-sm text-muted-foreground">Como · Villa</span>
              <span className="block text-sm text-muted-foreground">Udaipur · Lake</span>
              <span className="block text-sm text-muted-foreground">Dubai · Marina</span>
            </FooterCol>
            <FooterCol title="Contact">
              <span className="block text-sm text-muted-foreground">private@maisonaurelle.com</span>
              <span className="block text-sm text-muted-foreground">+33 1 84 88 24 00</span>
              <div className="mt-4 flex items-center gap-4 text-ivory/70">
                <a aria-label="Instagram" href="#" className="hover:text-gold transition-colors"><Instagram className="size-4" /></a>
                <a aria-label="YouTube" href="#" className="hover:text-gold transition-colors"><Youtube className="size-4" /></a>
                <a aria-label="Facebook" href="#" className="hover:text-gold transition-colors"><Facebook className="size-4" /></a>
                <a aria-label="LinkedIn" href="#" className="hover:text-gold transition-colors"><Linkedin className="size-4" /></a>
              </div>
            </FooterCol>
          </div>
        </div>

        <div className="mt-20 flex flex-col items-start justify-between gap-6 border-t border-border pt-8 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <div className="font-display text-xl tracking-[0.2em] text-ivory">
            MAISON <span className="gold-text">AURELLE</span>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 tracking-wide">
            <span>© {new Date().getFullYear()} Maison Aurelle. By invitation.</span>
            <a href="#" className="hover:text-gold">Privacy</a>
            <a href="#" className="hover:text-gold">Terms</a>
            <span className="text-gold/70">Awwwards · Honourable Mention 2025</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="text-[10px] uppercase tracking-[0.32em] text-gold/80">{title}</div>
      <div className="mt-5 space-y-2.5">{children}</div>
    </div>
  );
}

function FooterLink({ to, children }: { to: string; children: React.ReactNode }) {
  return (
    <Link to={to} className="block text-sm text-ivory/80 hover:text-gold transition-colors">
      {children}
    </Link>
  );
}
import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const NAV = [
  { to: "/", label: "Atelier" },
  { to: "/services", label: "Services" },
  { to: "/gallery", label: "Gallery" },
  { to: "/about", label: "House" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-700 ${
        scrolled ? "py-3 backdrop-blur-xl bg-background/70 border-b border-border" : "py-6 bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-[1600px] items-center justify-between px-5 sm:px-8 lg:px-14">
        <Link to="/" className="group flex items-center gap-3">
          <span className="font-display text-2xl tracking-[0.18em] text-ivory">
            MAISON <span className="gold-text">AURELLE</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-10 md:flex">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: item.to === "/" }}
              activeProps={{ className: "text-gold" }}
              inactiveProps={{ className: "text-ivory/75 hover:text-gold" }}
              className="relative text-[11px] font-medium uppercase tracking-[0.32em] transition-colors duration-500"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Link
          to="/contact"
          className="hidden md:inline-flex items-center gap-2 border border-gold/40 px-5 py-2.5 text-[10px] uppercase tracking-[0.32em] text-gold transition-all duration-500 hover:bg-gold hover:text-primary-foreground"
        >
          Private Consultation
        </Link>

        <button
          aria-label="Open menu"
          onClick={() => setOpen((v) => !v)}
          className="md:hidden text-ivory"
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>

      {/* Mobile drawer */}
      <div
        className={`md:hidden fixed inset-0 top-0 z-40 bg-background/95 backdrop-blur-2xl transition-opacity duration-500 ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="flex h-full flex-col items-center justify-center gap-8 px-6">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              onClick={() => setOpen(false)}
              className="font-display text-4xl tracking-wide text-ivory hover:text-gold"
            >
              {item.label}
            </Link>
          ))}
          <div className="mt-6 h-px w-24 bg-gold/40" />
          <Link
            to="/contact"
            onClick={() => setOpen(false)}
            className="border border-gold/50 px-6 py-3 text-[11px] uppercase tracking-[0.32em] text-gold"
          >
            Private Consultation
          </Link>
        </div>
      </div>
    </header>
  );
}
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { NAV_LINKS, SITE } from "@/lib/constants";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const headerBg = scrolled
    ? "bg-navy/95 backdrop-blur-md shadow-lg shadow-navy/20"
    : "bg-navy/80 backdrop-blur-sm";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${headerBg}`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 md:px-6 lg:px-8">
        <Link href="#start" className="group shrink-0">
          <span className="font-display text-2xl font-bold tracking-wide text-white md:text-3xl">
            {SITE.name}
          </span>
          <span className="mt-0.5 block text-xs font-medium uppercase tracking-[0.18em] text-gold">
            {SITE.tagline}
          </span>
        </Link>

        <nav
          className="hidden items-center gap-8 lg:flex"
          aria-label="Hauptnavigation"
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-white/85 transition-colors hover:text-gold"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Button href={`tel:${SITE.phone.replace(/\s/g, "")}`} variant="outline" size="sm">
            Tisch reservieren
          </Button>
          <Button href={SITE.orderUrl} external size="sm">
            Jetzt bestellen
          </Button>
        </div>

        <button
          type="button"
          className="rounded-sm p-2 text-white lg:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Menü schließen" : "Menü öffnen"}
        >
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-white/10 bg-navy lg:hidden">
          <nav className="flex flex-col px-4 py-6" aria-label="Mobile Navigation">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="border-b border-white/10 py-4 text-lg font-medium text-white/90 transition-colors hover:text-gold"
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-6 flex flex-col gap-3">
              <Button
                href={`tel:${SITE.phone.replace(/\s/g, "")}`}
                variant="outline"
                size="lg"
                className="w-full"
              >
                Tisch reservieren
              </Button>
              <Button href={SITE.orderUrl} external size="lg" className="w-full">
                Jetzt bestellen
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

import Link from "next/link";
import { NAV_LINKS, OPENING_HOURS, SITE } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="bg-navy-light text-white/80">
      <div className="mx-auto max-w-7xl px-4 py-16 md:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-display text-2xl font-bold text-white">{SITE.name}</p>
            <p className="mt-1 text-sm uppercase tracking-wider text-gold">
              {SITE.tagline}
            </p>
            <address className="mt-6 not-italic text-sm leading-relaxed">
              {SITE.address}
              <br />
              {SITE.city}
            </address>
            <a
              href={SITE.phoneHref}
              className="mt-3 inline-block text-sm font-medium text-white hover:text-gold"
            >
              {SITE.phone}
            </a>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-gold">
              Navigation
            </h3>
            <ul className="space-y-2 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-gold transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/impressum" className="hover:text-gold transition-colors">
                  Impressum
                </Link>
              </li>
              <li>
                <Link href="/datenschutz" className="hover:text-gold transition-colors">
                  Datenschutz
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-gold">
              Öffnungszeiten
            </h3>
            <ul className="space-y-1 text-sm">
              {OPENING_HOURS.map((entry) => (
                <li key={entry.day} className="flex justify-between gap-4">
                  <span>{entry.day}</span>
                  <span className="tabular-nums text-white/60">{entry.hours}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-gold">
              Social Media
            </h3>
            <p className="text-sm text-white/60">
              Platzhalter – Social-Media-Links hier einfügen.
            </p>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-8 text-center text-xs text-white/50">
          <p>
            &copy; {new Date().getFullYear()} {SITE.fullName}. Alle Rechte vorbehalten.
          </p>
        </div>
      </div>
    </footer>
  );
}

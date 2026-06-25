import { MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SITE } from "@/lib/constants";

export function ContactCTA() {
  return (
    <section id="kontakt" className="relative overflow-hidden bg-navy py-20 md:py-28">
      <div
        className="absolute -left-1.5 top-0 right-0 bottom-0 opacity-10"
        style={{
          backgroundImage:
            "repeating-linear-gradient(45deg, transparent, transparent 20px, rgba(201,162,39,0.3) 20px, rgba(201,162,39,0.3) 21px)",
        }}
        aria-hidden
      />

      <div className="relative mx-auto max-w-4xl px-4 text-center md:px-6 lg:px-8">
        <ScrollReveal>
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-gold">
            Kontakt
          </p>
          <h2 className="font-display text-3xl text-white md:text-5xl">
            Lust auf griechisches Essen?
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/80">
            Besuche Restaurant Bacchus, reserviere deinen Tisch oder bestelle dein
            Lieblingsgericht bequem nach Hause oder zum Mitnehmen.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap">
            <Button href={SITE.orderUrl} external size="lg">
              Jetzt bestellen
            </Button>
            <Button
              href={SITE.phoneHref}
              variant="outline"
              size="lg"
              icon={<Phone size={18} />}
            >
              Tisch reservieren
            </Button>
            <Button
              href={SITE.mapsUrl}
              external
              variant="outline"
              size="lg"
              icon={<MapPin size={18} />}
            >
              Route öffnen
            </Button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

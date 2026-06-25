import { MapPin, Phone, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SITE } from "@/lib/constants";

const MAP_EMBED =
  "https://maps.google.com/maps?q=Restaurant+Bacchus,+Hamburger+Str.+34,+21339+L%C3%BCneburg&hl=de&z=16&output=embed";

export function MapSection() {
  return (
    <section id="standort" className="bg-cream py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        <ScrollReveal>
          <SectionHeading
            eyebrow="Standort"
            title="So findest du uns"
            description="Restaurant Bacchus in der Hamburger Straße – gut erreichbar in Lüneburg."
          />
        </ScrollReveal>

        <div className="grid gap-8 lg:grid-cols-2">
          <ScrollReveal delay={100}>
            <div className="rounded-sm bg-white p-8 shadow-lg shadow-navy/5 ring-1 ring-navy/5">
              <h3 className="font-display text-2xl text-navy">{SITE.fullName}</h3>
              <address className="mt-4 not-italic leading-relaxed text-anthracite/80">
                {SITE.address}
                <br />
                {SITE.city}
              </address>

              <div className="mt-6 flex items-center gap-3">
                <Phone size={20} className="text-gold" />
                <a
                  href={SITE.phoneHref}
                  className="text-lg font-semibold text-navy hover:text-aegean"
                >
                  {SITE.phone}
                </a>
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Button
                  href={SITE.mapsUrl}
                  external
                  variant="secondary"
                  size="md"
                  icon={<MapPin size={18} />}
                >
                  Route öffnen
                </Button>
                <Button href={SITE.phoneHref} variant="ghost" size="md" icon={<Phone size={18} />}>
                  Anrufen
                </Button>
                <Button href={SITE.orderUrl} external size="md" icon={<ShoppingBag size={18} />}>
                  Jetzt bestellen
                </Button>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <div className="overflow-hidden rounded-sm shadow-lg ring-1 ring-navy/5">
              <iframe
                title="Restaurant Bacchus auf Google Maps"
                src={MAP_EMBED}
                className="h-[400px] w-full border-0 lg:h-full lg:min-h-[420px]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

import Image from "next/image";
import { MapPin, Phone, UtensilsCrossed } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SITE } from "@/lib/constants";

export function Hero() {
  return (
    <section
      id="start"
      className="relative flex min-h-[92vh] items-center overflow-hidden pt-20"
    >
      <Image
        src="/images/terrace.png"
        alt="Terrasse mit mediterraner Atmosphäre im Restaurant Bacchus"
        fill
        priority
        className="object-cover object-[center_55%]"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-navy/95 via-navy/80 to-navy/50" />

      <div className="relative mx-auto grid w-full max-w-7xl gap-10 px-4 py-16 md:px-6 lg:grid-cols-2 lg:items-center lg:px-8 lg:py-24">
        <div>
          <div className="hero-animate mb-6 flex flex-wrap gap-3">
            <span className="rounded-sm border border-gold/40 bg-gold/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-gold">
              Griechisches Restaurant
            </span>
            <span className="rounded-sm border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white/90">
              Zum Mitnehmen verfügbar
            </span>
          </div>

          <h1 className="hero-animate hero-animate-delay-1 font-display text-4xl leading-[1.1] text-white md:text-5xl lg:text-6xl">
            Griechische Küche.
            <br />
            <span className="text-gold">Herzliche Gastfreundschaft.</span>
            <br />
            Lokaler Genuss.
          </h1>

          <p className="hero-animate hero-animate-delay-2 mt-6 max-w-xl text-lg leading-relaxed text-white/85">
            Genieße griechische Spezialitäten, gemütliche Atmosphäre und
            freundlichen Service im Restaurant Bacchus – vor Ort, zum Mitnehmen
            oder bequem zur Abholung bestellt.
          </p>

          <div className="hero-animate hero-animate-delay-3 mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button href="#speisekarte" variant="primary" size="lg" icon={<UtensilsCrossed size={18} />}>
              Speisekarte ansehen
            </Button>
            <Button href={SITE.orderUrl} external size="lg">
              Jetzt bestellen
            </Button>
            <Button href={SITE.mapsUrl} external variant="outline" size="lg" icon={<MapPin size={18} />}>
              Route öffnen
            </Button>
            <Button href={SITE.phoneHref} variant="outline" size="lg" icon={<Phone size={18} />}>
              Anrufen
            </Button>
          </div>
        </div>

        <ScrollReveal className="hidden lg:block" delay={200}>
          <div className="relative aspect-[4/5] overflow-hidden rounded-sm shadow-2xl shadow-black/30 ring-1 ring-white/20">
            <Image
              src="/images/exterior-night.png"
              alt="Restaurant Bacchus bei Abendlicht"
              fill
              className="object-cover object-center"
              sizes="(max-width: 1024px) 0vw, 40vw"
            />
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

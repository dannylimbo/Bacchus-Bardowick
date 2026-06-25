import Image from "next/image";
import { Check } from "lucide-react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TRUST_BADGES } from "@/lib/constants";

export function About() {
  return (
    <section id="ueber-uns" className="bg-cream py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <ScrollReveal>
            <div className="relative">
              <div className="relative aspect-[4/5] overflow-hidden rounded-sm shadow-xl">
                <Image
                  src="/images/restaurant-interior.png"
                  alt="Gemütliches Restaurant-Interieur mit griechischen Säulen"
                  fill
                  className="object-cover object-[center_35%]"
                  sizes="(max-width: 1024px) 100vw, 45vw"
                />
              </div>
              <div className="absolute -bottom-6 -right-4 hidden w-48 overflow-hidden rounded-sm shadow-lg ring-4 ring-cream md:block lg:-right-8">
                <div className="relative aspect-square">
                  <Image
                    src="/images/exterior-terrace-night.png"
                    alt="Terrasse am Abend"
                    fill
                    className="object-cover object-center"
                    sizes="200px"
                  />
                </div>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={150}>
            <div>
              <SectionHeading
                eyebrow="Über uns"
                title="Griechische Tradition mit lokalem Charakter"
                align="left"
              />
              <p className="text-lg leading-relaxed text-anthracite/85">
                Das Restaurant Bacchus steht für griechische Gastfreundschaft, gutes
                Essen und eine gemütliche Atmosphäre. Ob ein gemeinsames
                Abendessen mit Familie und Freunden, ein spontaner Besuch oder eine
                Bestellung zum Mitnehmen – Bacchus verbindet mediterranen Geschmack
                mit lokalem Charakter.
              </p>

              <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                {TRUST_BADGES.map((badge) => (
                  <li
                    key={badge}
                    className="flex items-center gap-3 text-sm font-medium text-navy"
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold/20 text-gold">
                      <Check size={14} strokeWidth={2.5} />
                    </span>
                    {badge}
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

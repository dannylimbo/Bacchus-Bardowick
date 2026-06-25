import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MENU_CATEGORIES, SITE } from "@/lib/constants";

export function MenuPreview() {
  return (
    <section id="speisekarte" className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <ScrollReveal>
            <div>
              <SectionHeading
                eyebrow="Speisekarte"
                title="Unsere griechischen Klassiker"
                description="Entdecke beliebte Gerichte aus der griechischen Küche – frisch zubereitet, herzhaft und perfekt zum Genießen vor Ort oder zum Mitnehmen."
                align="left"
              />

              <div className="mb-8 flex flex-wrap gap-2">
                {MENU_CATEGORIES.map((category) => (
                  <span
                    key={category}
                    className="rounded-sm border border-navy/10 bg-cream px-3 py-1.5 text-sm font-medium text-navy"
                  >
                    {category}
                  </span>
                ))}
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <Button href="#speisekarte" variant="secondary" size="lg">
                  Speisekarte ansehen
                </Button>
                <Button href={SITE.orderUrl} external size="lg">
                  Jetzt zum Mitnehmen bestellen
                </Button>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={150}>
            <div className="grid grid-cols-2 gap-4">
              <div className="relative col-span-2 aspect-[16/10] overflow-hidden rounded-sm shadow-lg">
                <Image
                  src="/images/food-souvlaki.png"
                  alt="Souvlaki mit Beilagen"
                  fill
                  className="object-cover object-center"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
              </div>
              <div className="relative aspect-square overflow-hidden rounded-sm shadow-md">
                <Image
                  src="/images/food-moussaka.png"
                  alt="Traditionelles Ofengericht"
                  fill
                  className="object-cover object-center"
                  sizes="(max-width: 1024px) 50vw, 20vw"
                />
              </div>
              <div className="relative aspect-square overflow-hidden rounded-sm shadow-md">
                <Image
                  src="/images/food-salad.png"
                  alt="Griechischer Salat"
                  fill
                  className="object-cover object-center"
                  sizes="(max-width: 1024px) 50vw, 20vw"
                />
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

import Image from "next/image";
import { Calendar, Home, ShoppingBag, Utensils } from "lucide-react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { HIGHLIGHTS } from "@/lib/constants";

const iconMap = {
  utensils: Utensils,
  home: Home,
  "shopping-bag": ShoppingBag,
  calendar: Calendar,
} as const;

export function Highlights() {
  return (
    <section className="bg-cream py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        <ScrollReveal>
          <SectionHeading
            eyebrow="Was uns ausmacht"
            title="Griechische Gastfreundschaft in Lüneburg"
            description="Traditionelle Küche, herzlicher Service und ein Ort zum Wohlfühlen – für Familie, Freunde und gute Momente."
          />
        </ScrollReveal>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {HIGHLIGHTS.map((item, index) => {
            const Icon = iconMap[item.icon];
            return (
              <ScrollReveal key={item.title} delay={index * 100}>
                <article className="group overflow-hidden rounded-sm bg-white shadow-md shadow-navy/5 ring-1 ring-navy/5 transition-shadow hover:shadow-xl">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover transition-transform duration-500 motion-reduce:transition-none motion-reduce:group-hover:scale-100 group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy/60 to-transparent" />
                    <span className="absolute bottom-4 left-4 flex h-10 w-10 items-center justify-center rounded-full bg-gold text-navy">
                      <Icon size={20} />
                    </span>
                  </div>
                  <div className="p-6">
                    <h3 className="font-display text-xl text-navy">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-anthracite/75">
                      {item.description}
                    </p>
                  </div>
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

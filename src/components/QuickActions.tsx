import { MapPin, Phone, ShoppingBag, UtensilsCrossed } from "lucide-react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SITE } from "@/lib/constants";

const actions = [
  {
    label: "Anrufen",
    href: SITE.phoneHref,
    icon: Phone,
    external: false,
  },
  {
    label: "Route",
    href: SITE.mapsUrl,
    icon: MapPin,
    external: true,
  },
  {
    label: "Bestellen",
    href: SITE.orderUrl,
    icon: ShoppingBag,
    external: true,
  },
  {
    label: "Speisekarte",
    href: "#speisekarte",
    icon: UtensilsCrossed,
    external: false,
  },
] as const;

export function QuickActions() {
  return (
    <section className="relative z-10 -mt-8 mx-4 md:mx-6 lg:mx-8" aria-label="Schnellzugriff">
      <ScrollReveal>
        <div className="mx-auto max-w-5xl rounded-sm bg-white p-2 shadow-xl shadow-navy/10 ring-1 ring-navy/5">
          <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
            {actions.map(({ label, href, icon: Icon, external }, index) => (
              <a
                key={label}
                href={href}
                {...(external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                className="group flex flex-col items-center gap-2 rounded-sm px-4 py-5 text-center transition-colors hover:bg-cream"
                style={{ transitionDelay: `${index * 50}ms` }}
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-navy text-gold transition-colors group-hover:bg-gold group-hover:text-navy">
                  <Icon size={22} strokeWidth={1.75} />
                </span>
                <span className="text-sm font-semibold text-navy">{label}</span>
              </a>
            ))}
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}

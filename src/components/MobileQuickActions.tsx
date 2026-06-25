"use client";

import { MapPin, Phone, ShoppingBag, UtensilsCrossed } from "lucide-react";
import { SITE } from "@/lib/constants";

const actions = [
  { label: "Anruf", href: SITE.phoneHref, icon: Phone },
  { label: "Route", href: SITE.mapsUrl, icon: MapPin, external: true },
  { label: "Bestellen", href: SITE.orderUrl, icon: ShoppingBag, external: true },
  { label: "Menü", href: "#speisekarte", icon: UtensilsCrossed },
] as const;

export function MobileQuickActions() {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 border-t border-navy/10 bg-white/95 backdrop-blur-md pb-[env(safe-area-inset-bottom)] lg:hidden"
      aria-label="Mobile Schnellzugriff"
    >
      <div className="grid grid-cols-4">
        {actions.map(({ label, href, icon: Icon, ...rest }) => (
          <a
            key={label}
            href={href}
            {...("external" in rest && rest.external
              ? { target: "_blank", rel: "noopener noreferrer" }
              : {})}
            className="flex flex-col items-center gap-1 py-3 text-[10px] font-semibold uppercase tracking-wide text-navy transition-colors active:bg-cream"
          >
            <Icon size={20} className="text-gold" strokeWidth={1.75} />
            {label}
          </a>
        ))}
      </div>
    </div>
  );
}

"use client";

import { Clock } from "lucide-react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { OPENING_HOURS } from "@/lib/constants";

export function OpeningHours() {
  const today = new Date().getDay();

  return (
    <section id="oeffnungszeiten" className="bg-cream py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        <ScrollReveal>
          <SectionHeading
            eyebrow="Öffnungszeiten"
            title="Wann wir für dich da sind"
            description="Besuche uns vor Ort oder bestelle bequem zum Mitnehmen. Öffnungszeiten vor Veröffentlichung prüfen."
          />
        </ScrollReveal>

        <ScrollReveal delay={120}>
          <div className="mx-auto max-w-lg">
            <div className="overflow-hidden rounded-sm bg-white shadow-lg shadow-navy/5 ring-1 ring-navy/5">
              <div className="flex items-center gap-3 border-b border-navy/10 bg-navy px-6 py-4">
                <Clock className="text-gold" size={22} />
                <h3 className="font-display text-lg text-white">Öffnungszeiten</h3>
              </div>
              <ul className="divide-y divide-navy/5">
                {OPENING_HOURS.map((entry) => {
                  const isToday = entry.index === today;
                  return (
                    <li
                      key={entry.day}
                      className={`flex items-center justify-between px-6 py-4 transition-colors ${
                        isToday ? "bg-gold/10" : ""
                      }`}
                    >
                      <span
                        className={`font-medium ${
                          isToday ? "text-navy" : "text-anthracite/80"
                        }`}
                      >
                        {entry.day}
                        {isToday && (
                          <span className="ml-2 text-xs font-semibold uppercase tracking-wider text-gold">
                            Heute
                          </span>
                        )}
                      </span>
                      <span
                        className={`tabular-nums ${
                          isToday
                            ? "font-semibold text-navy"
                            : "text-anthracite/70"
                        }`}
                      >
                        {entry.hours}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

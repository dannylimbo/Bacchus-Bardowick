"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FAQ_ITEMS } from "@/lib/constants";

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-3xl px-4 md:px-6 lg:px-8">
        <ScrollReveal>
          <SectionHeading
            eyebrow="FAQ"
            title="Häufig gestellte Fragen"
            description="Alles Wichtige auf einen Blick – von Standort bis Bestellung."
          />
        </ScrollReveal>

        <div className="space-y-3">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <ScrollReveal key={item.question} delay={index * 60}>
                <div className="overflow-hidden rounded-sm ring-1 ring-navy/10">
                  <button
                    type="button"
                    className="flex w-full items-center justify-between gap-4 bg-cream/50 px-6 py-5 text-left transition-colors hover:bg-cream"
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    aria-expanded={isOpen}
                  >
                    <span className="font-semibold text-navy">{item.question}</span>
                    <ChevronDown
                      size={20}
                      className={`shrink-0 text-gold transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-navy/5 bg-white px-6 py-5">
                      <p className="leading-relaxed text-anthracite/80">
                        {item.answer}
                      </p>
                    </div>
                  )}
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

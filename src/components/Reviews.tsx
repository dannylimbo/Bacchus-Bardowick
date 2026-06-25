import { Star } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { REVIEW_SNIPPETS, SITE } from "@/lib/constants";

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-1" aria-label={`${rating} von 5 Sternen`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={22}
          className={
            i < Math.floor(rating)
              ? "fill-gold text-gold"
              : i < rating
                ? "fill-gold/50 text-gold"
                : "text-white/30"
          }
        />
      ))}
    </div>
  );
}

export function Reviews() {
  return (
    <section className="bg-navy py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        <ScrollReveal>
          <SectionHeading
            eyebrow="Bewertungen"
            title="Beliebt bei Gästen aus der Region"
            description="Unsere Gäste schätzen die herzliche Atmosphäre und die authentische griechische Küche."
            light
          />
        </ScrollReveal>

        <div className="grid gap-8 lg:grid-cols-3">
          <ScrollReveal delay={100} className="lg:col-span-1">
            <div className="rounded-sm bg-white/5 p-8 ring-1 ring-white/10 h-full">
              <p className="text-5xl font-display font-bold text-gold">
                {SITE.rating}
              </p>
              <StarRating rating={SITE.rating} />
              <p className="mt-4 text-white/70">
                Basierend auf{" "}
                <span className="font-semibold text-white">
                  {SITE.reviewCount} Rezensionen
                </span>
              </p>
              <p className="mt-2 text-xs text-white/50">
                Platzhalter – vor Veröffentlichung prüfen
              </p>
              <div className="mt-6">
                <Button href={SITE.reviewsUrl} external variant="primary" size="md">
                  Bewertungen ansehen
                </Button>
              </div>
            </div>
          </ScrollReveal>

          <div className="grid gap-4 lg:col-span-2">
            {REVIEW_SNIPPETS.map((review, index) => (
              <ScrollReveal key={review.author} delay={120 + index * 80}>
                <blockquote className="rounded-sm bg-white/5 p-6 ring-1 ring-white/10">
                  <StarRating rating={5} />
                  <p className="mt-4 text-white/90 leading-relaxed">
                    &ldquo;{review.text}&rdquo;
                  </p>
                  <footer className="mt-4 text-sm font-medium text-gold">
                    — {review.author}
                  </footer>
                </blockquote>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

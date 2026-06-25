import Image from "next/image";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GALLERY_IMAGES } from "@/lib/constants";

const layoutClasses = [
  "col-span-2 row-span-2",
  "col-span-1 row-span-1",
  "col-span-1 row-span-1",
  "col-span-1 row-span-1",
  "col-span-1 row-span-1",
  "col-span-2 row-span-1",
  "col-span-1 row-span-1",
  "col-span-1 row-span-1",
] as const;

export function Gallery() {
  return (
    <section className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        <ScrollReveal>
          <SectionHeading
            eyebrow="Galerie"
            title="Einblicke in Restaurant Bacchus"
            description="Von herzhaften Spezialitäten bis zur gemütlichen Atmosphäre – so erlebst du Bacchus."
          />
        </ScrollReveal>

        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:grid-rows-[repeat(3,minmax(0,1fr))] lg:aspect-[16/10]">
          {GALLERY_IMAGES.map((image, index) => (
            <ScrollReveal
              key={image.src}
              delay={(index % 3) * 100}
              className={`relative overflow-hidden rounded-sm shadow-md aspect-[4/3] ${
                index === 0 ? "col-span-2" : "col-span-1"
              } lg:aspect-auto ${layoutClasses[index] ?? "col-span-1 row-span-1"}`}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover transition-transform duration-500 motion-reduce:transition-none hover:scale-105"
                style={{ objectPosition: image.position }}
                sizes={
                  index === 0
                    ? "(max-width: 1024px) 100vw, 50vw"
                    : "(max-width: 1024px) 50vw, 25vw"
                }
              />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

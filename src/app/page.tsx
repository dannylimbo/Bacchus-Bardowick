import { About } from "@/components/About";
import { ContactCTA } from "@/components/ContactCTA";
import { FAQ } from "@/components/FAQ";
import { Footer } from "@/components/Footer";
import { Gallery } from "@/components/Gallery";
import { Hero } from "@/components/Hero";
import { Highlights } from "@/components/Highlights";
import { MapSection } from "@/components/MapSection";
import { MenuPreview } from "@/components/MenuPreview";
import { OpeningHours } from "@/components/OpeningHours";
import { QuickActions } from "@/components/QuickActions";
import { Reviews } from "@/components/Reviews";

export default function Home() {
  return (
    <main>
      <Hero />
      <QuickActions />
      <Highlights />
      <MenuPreview />
      <About />
      <Gallery />
      <Reviews />
      <OpeningHours />
      <FAQ />
      <MapSection />
      <ContactCTA />
      <Footer />
    </main>
  );
}

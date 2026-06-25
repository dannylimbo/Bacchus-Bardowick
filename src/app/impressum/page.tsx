import Link from "next/link";
import { SITE } from "@/lib/constants";

export const metadata = {
  title: "Impressum – Restaurant Bacchus",
};

export default function ImpressumPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-32 md:px-6">
      <h1 className="font-display text-4xl text-navy">Impressum</h1>
      <p className="mt-6 text-anthracite/80">
        Platzhalter – bitte mit den rechtlichen Angaben des Restaurantbetreibers
        ergänzen.
      </p>
      <div className="mt-8 space-y-2 text-anthracite/80">
        <p className="font-semibold text-navy">{SITE.fullName}</p>
        <p>
          {SITE.address}
          <br />
          {SITE.city}
        </p>
        <p>Telefon: {SITE.phone}</p>
      </div>
      <Link href="/" className="mt-10 inline-block text-aegean hover:text-navy">
        ← Zurück zur Startseite
      </Link>
    </main>
  );
}

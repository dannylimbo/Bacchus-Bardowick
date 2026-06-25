import Link from "next/link";

export const metadata = {
  title: "Datenschutz – Restaurant Bacchus",
};

export default function DatenschutzPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-32 md:px-6">
      <h1 className="font-display text-4xl text-navy">Datenschutz</h1>
      <p className="mt-6 leading-relaxed text-anthracite/80">
        Platzhalter – bitte mit einer vollständigen Datenschutzerklärung ergänzen,
        insbesondere für die Einbindung von Google Maps und externen Bestelllinks.
      </p>
      <Link href="/" className="mt-10 inline-block text-aegean hover:text-navy">
        ← Zurück zur Startseite
      </Link>
    </main>
  );
}

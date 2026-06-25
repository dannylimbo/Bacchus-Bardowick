import type { Metadata } from "next";
import { Playfair_Display, Source_Sans_3 } from "next/font/google";
import { Header } from "@/components/Header";
import { MobileQuickActions } from "@/components/MobileQuickActions";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const sourceSans = Source_Sans_3({
  variable: "--font-source-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Restaurant Bacchus – Griechisches Restaurant in Lüneburg",
  description:
    "Restaurant Bacchus in Lüneburg: Griechische Spezialitäten, gemütliche Atmosphäre, Reservierung und Essen zum Mitnehmen. Jetzt bestellen oder Route öffnen.",
  keywords: [
    "Restaurant Bacchus",
    "Bacchus Bardowick",
    "Bacchus Lüneburg",
    "Griechisches Restaurant Lüneburg",
    "Griechisches Restaurant Bardowick",
    "Griechisch essen Lüneburg",
    "Griechisch bestellen Lüneburg",
    "Restaurant Hamburger Straße Lüneburg",
  ],
  openGraph: {
    title: "Restaurant Bacchus – Griechisches Restaurant in Lüneburg",
    description:
      "Griechische Spezialitäten, gemütliche Atmosphäre und Essen zum Mitnehmen in Lüneburg.",
    locale: "de_DE",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de" className={`${playfair.variable} ${sourceSans.variable} scroll-smooth`}>
      <body className="min-h-screen antialiased pb-16 lg:pb-0">
        <Header />
        {children}
        <MobileQuickActions />
      </body>
    </html>
  );
}

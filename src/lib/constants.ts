export const SITE = {
  name: "Bacchus",
  tagline: "Griechisches Restaurant",
  fullName: "Restaurant Bacchus",
  address: "Hamburger Str. 34",
  city: "21339 Lüneburg",
  phone: "04131 121614",
  phoneHref: "tel:+494131121614",
  orderUrl:
    "https://bacchus-liefert.de/?serviceType=Pickup&utm_source=GoogleRedirect&utm_medium=organic&rwg_token=AE37R_iMtSGXWu115j0DM9izin9uqmx1IhbuCLC-rs54d1JvFoH--RAe7vw2-_uJpNHjFs0h-f5SVwCHrvXqJazIvPCLInrVrw%3D%3D",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Restaurant+Bacchus+Hamburger+Str.+34+21339+L%C3%BCneburg",
  mapsEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2370.8!2d10.407!3d53.328!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47b1c8c8c8c8c8c9%3A0x0!2sHamburger%20Str.%2034%2C%2021339%20L%C3%BCneburg!5e0!3m2!1sde!2sde!4v1",
  reviewsUrl:
    "https://www.google.com/maps/search/?api=1&query=Restaurant+Bacchus+Lüneburg",
  rating: 4.5,
  reviewCount: 389,
} as const;

export const NAV_LINKS = [
  { href: "#start", label: "Start" },
  { href: "#speisekarte", label: "Speisekarte" },
  { href: "#ueber-uns", label: "Über uns" },
  { href: "#oeffnungszeiten", label: "Öffnungszeiten" },
  { href: "#standort", label: "Standort" },
  { href: "#kontakt", label: "Kontakt" },
] as const;

export const OPENING_HOURS = [
  { day: "Montag", hours: "11:00–22:00", index: 1 },
  { day: "Dienstag", hours: "11:00–22:00", index: 2 },
  { day: "Mittwoch", hours: "11:00–22:00", index: 3 },
  { day: "Donnerstag", hours: "11:00–22:00", index: 4 },
  { day: "Freitag", hours: "11:00–22:00", index: 5 },
  { day: "Samstag", hours: "12:00–22:00", index: 6 },
  { day: "Sonntag", hours: "12:00–22:00", index: 0 },
] as const;

export const MENU_CATEGORIES = [
  "Vorspeisen",
  "Grillgerichte",
  "Gyros",
  "Souvlaki",
  "Fischgerichte",
  "Salate",
  "Desserts",
  "Getränke",
] as const;

export const HIGHLIGHTS = [
  {
    title: "Griechische Spezialitäten",
    description:
      "Klassische Gerichte, mediterrane Zutaten und herzhafter Geschmack.",
    image: "/images/food-platter.png",
    icon: "utensils" as const,
  },
  {
    title: "Gemütlich vor Ort genießen",
    description:
      "Einladende Atmosphäre für Familie, Freunde und gemeinsame Abende.",
    image: "/images/table-spread.png",
    icon: "home" as const,
  },
  {
    title: "Zum Mitnehmen bestellen",
    description: "Bestelle dein Lieblingsgericht bequem zur Abholung.",
    image: "/images/food-souvlaki.png",
    icon: "shopping-bag" as const,
  },
  {
    title: "Reservierung möglich",
    description: "Plane deinen Besuch und sichere dir deinen Tisch.",
    image: "/images/terrace.png",
    icon: "calendar" as const,
  },
] as const;

export const TRUST_BADGES = [
  "Griechische Küche",
  "Lokales Restaurant",
  "Reservierung möglich",
  "Zum Mitnehmen verfügbar",
  "Sitzplätze im Freien",
  "Gemütliches Ambiente",
] as const;

export const GALLERY_IMAGES = [
  {
    src: "/images/exterior-night.png",
    alt: "Restaurant Bacchus bei Abendlicht",
    position: "center",
  },
  {
    src: "/images/table-spread.png",
    alt: "Gedeckter Tisch mit griechischen Spezialitäten",
    position: "center 45%",
  },
  {
    src: "/images/hero-grill.png",
    alt: "Griechischer Grillteller mit Gyros",
    position: "center",
  },
  {
    src: "/images/food-moussaka.png",
    alt: "Traditionelles Ofengericht",
    position: "center",
  },
  {
    src: "/images/food-souvlaki.png",
    alt: "Souvlaki mit Beilagen",
    position: "center",
  },
  {
    src: "/images/food-salad.png",
    alt: "Frischer griechischer Salat",
    position: "center",
  },
  {
    src: "/images/food-platter.png",
    alt: "Griechische Spezialitäten",
    position: "center",
  },
  {
    src: "/images/exterior-terrace-night.png",
    alt: "Terrasse am Abend",
    position: "center",
  },
] as const;

export const REVIEW_SNIPPETS = [
  {
    text: "Sehr leckeres griechisches Essen und freundlicher Service. Kommen gerne wieder!",
    author: "Maria K.",
  },
  {
    text: "Gemütliche Atmosphäre, große Portionen und authentischer Geschmack.",
    author: "Thomas S.",
  },
  {
    text: "Perfekt für Familien – lecker, unkompliziert und herzlich empfangen.",
    author: "Anna L.",
  },
] as const;

export const FAQ_ITEMS = [
  {
    question: "Wo befindet sich Restaurant Bacchus?",
    answer:
      "Restaurant Bacchus befindet sich in der Hamburger Str. 34, 21339 Lüneburg.",
  },
  {
    question: "Kann man bei Bacchus Essen zum Mitnehmen bestellen?",
    answer:
      "Ja, über den Bestellbutton kannst du bequem zur Abholung bestellen.",
  },
  {
    question: "Kann man einen Tisch reservieren?",
    answer:
      "Ja, eine Reservierung ist möglich. Bitte rufe direkt im Restaurant an.",
  },
  {
    question: "Welche Küche bietet Bacchus an?",
    answer: "Bacchus bietet griechische Spezialitäten und mediterrane Gerichte.",
  },
  {
    question: "Gibt es Sitzplätze im Freien?",
    answer:
      "Laut Google-Eintrag sind Sitzplätze im Freien vorhanden. Bitte vor Besuch prüfen.",
  },
  {
    question: "Wie kann ich Bacchus kontaktieren?",
    answer:
      "Telefonisch unter 04131 121614 oder über die Route-/Kontaktbuttons auf der Website.",
  },
] as const;

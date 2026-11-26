import type { QuoteProductId } from "@shared/quotes";

export interface NfcProduct {
  id: QuoteProductId;
  name: string;
  short: string;
  description: string;
  image: string;
  alt: string;
  uses: string[];
  customisation: string[];
}

/** Business NFC product range. Shown on the homepage and the /nfc-products catalogue. */
export const NFC_PRODUCTS: NfcProduct[] = [
  {
    id: "menu-tags",
    name: "Table menu tags",
    short: "Tap the table, open the menu.",
    description: "Discreet tabletop tags that open your menu, ordering page or Wi-Fi details with a tap or scan.",
    image: "/img/products/menu-tags.webp",
    alt: "A matte black NFC table tag on a restaurant table",
    uses: ["Restaurants & cafés", "Hotel rooms & bars", "Ordering & Wi-Fi access"],
    customisation: ["Your logo", "Brand colours", "Printed or engraved finish"],
  },
  {
    id: "wristbands",
    name: "Silicone NFC wristbands",
    short: "Entry, contacts and offers, on the wrist.",
    description: "Comfortable, water-resistant wristbands that link to tickets, schedules, profiles or sponsor offers.",
    image: "/img/products/wristbands.webp",
    alt: "Black, graphite and champagne silicone NFC wristbands",
    uses: ["Festivals & conferences", "Gyms & venues", "Staff and VIP access"],
    customisation: ["Your logo", "Band colours", "Debossed or printed"],
  },
  {
    id: "stickers",
    name: "NFC stickers",
    short: "Turn any surface into a link.",
    description: "Thin adhesive tags for packaging, counters, windows and products — each one opens the page you choose.",
    image: "/img/products/stickers.webp",
    alt: "Round black and gold NFC stickers",
    uses: ["Product packaging", "Shop windows & counters", "Marketing campaigns"],
    customisation: ["Your logo", "Shape and size", "Full-colour print"],
  },
  {
    id: "review-stands",
    name: "Google review stands & plates",
    short: "More reviews, less asking.",
    description: "Countertop stands and wall plates that take customers straight to your Google review page.",
    image: "/img/products/review-stand.webp",
    alt: "An acrylic NFC review stand on a marble counter",
    uses: ["Salons & clinics", "Restaurants & retail", "Reception desks"],
    customisation: ["Your logo", "Acrylic or metal", "Printed or engraved"],
  },
  {
    id: "key-fobs",
    name: "NFC key fobs",
    short: "Your link on every keyring.",
    description: "Durable fobs in leather or metal for profiles, property details, memberships or loyalty.",
    image: "/img/products/key-fobs.webp",
    alt: "Leather and brushed metal NFC key fobs",
    uses: ["Estate & letting agents", "Memberships & loyalty", "Branded gifts"],
    customisation: ["Your logo", "Leather or metal", "Engraved finish"],
  },
  {
    id: "poster-tags",
    name: "Smart poster & display tags",
    short: "Print that people can tap.",
    description: "Tags built into posters, displays and signage so passers-by can open your page instantly.",
    image: "/img/products/poster-tags.webp",
    alt: "A framed poster with an embedded NFC tag in a gallery",
    uses: ["Retail displays", "Property boards", "Events & exhibitions"],
    customisation: ["Your logo", "Embedded or surface-mounted", "Custom size"],
  },
];

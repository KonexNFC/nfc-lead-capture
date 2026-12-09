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
    image: "/img/products/menu-tags-v4.webp",
    alt: "A black NFC table stand reading “Tap to view menu”",
    uses: ["Restaurants & cafés", "Hotel rooms & bars", "Ordering & Wi-Fi access"],
    customisation: ["Your logo", "Brand colours", "Printed or engraved finish"],
  },
  {
    id: "wristbands",
    name: "Silicone NFC wristbands",
    short: "Entry, contacts and offers, on the wrist.",
    description: "Comfortable, water-resistant wristbands that link to tickets, schedules, profiles or sponsor offers.",
    image: "/img/products/wristbands-v3.webp",
    alt: "Six silicone NFC wristbands in white, pink, red, purple, blue and black",
    uses: ["Festivals & conferences", "Gyms & venues", "Staff and VIP access"],
    customisation: ["Your logo", "Band colours", "Debossed or printed"],
  },
  {
    id: "stickers",
    name: "NFC stickers",
    short: "Turn any surface into a link.",
    description: "Thin adhesive tags for packaging, counters, windows and products — each one opens the page you choose.",
    image: "/img/products/stickers-v3.webp",
    alt: "A thin, clear NFC sticker showing its antenna",
    uses: ["Product packaging", "Shop windows & counters", "Marketing campaigns"],
    customisation: ["Your logo", "Shape and size", "Full-colour print"],
  },
  {
    id: "review-stands",
    name: "Google review stands & plates",
    short: "More reviews, less asking.",
    description: "Countertop stands and wall plates that take customers straight to your Google review page.",
    image: "/img/products/review-stands-v5.webp",
    alt: "A white acrylic NFC stand reading “Review us on Google” with five stars",
    uses: ["Salons & clinics", "Restaurants & retail", "Reception desks"],
    customisation: ["Your logo", "Acrylic or metal", "Printed or engraved"],
  },
  {
    id: "key-fobs",
    name: "NFC key fobs",
    short: "Your link on every keyring.",
    description: "Durable fobs in leather or metal for profiles, property details, memberships or loyalty.",
    image: "/img/products/key-fobs-v4.webp",
    alt: "A tan leather NFC key fob on a metal key ring",
    uses: ["Estate & letting agents", "Memberships & loyalty", "Branded gifts"],
    customisation: ["Your logo", "Leather or metal", "Engraved finish"],
  },
  {
    id: "poster-tags",
    name: "Smart poster & display tags",
    short: "Print that people can tap.",
    description: "Tags built into posters, displays and signage so passers-by can open your page instantly.",
    image: "/img/products/poster-tags-v4.webp",
    alt: "An event poster with a round “Tap for info” NFC tag",
    uses: ["Retail displays", "Property boards", "Events & exhibitions"],
    customisation: ["Your logo", "Embedded or surface-mounted", "Custom size"],
  },
  {
    id: "pet-tags",
    name: "NFC pet ID tags",
    short: "A tap gets them home.",
    description: "Waterproof collar tags with NFC and a QR code. Whoever finds the pet taps or scans to see its name and photo, call or message the owner, and leave their details.",
    image: "/img/products/pet-tags-v1.webp",
    alt: "A round teal NFC pet tag reading “Biscuit, tap if found” on a dog collar",
    uses: ["Pet owners", "Vets & groomers", "Pet shops & rescues"],
    customisation: ["Pet's name or your logo", "Colour and shape", "QR code on the back"],
  },
  {
    id: "phone-tags",
    name: "NFC phone tags",
    short: "Your profile on the back of your phone.",
    description: "Small epoxy tags that stick to a phone or case and work on metal. Tap phone to phone to share your profile, without carrying a card.",
    image: "/img/products/phone-tags-v1.webp",
    alt: "A round navy NFC tag reading “Tap to connect” on the back of a phone",
    uses: ["Networking & sales teams", "Creators & freelancers", "Event giveaways"],
    customisation: ["Your logo", "Full-colour print", "Round or square"],
  },
  {
    id: "wooden-cards",
    name: "Wooden NFC cards",
    short: "The eco business card.",
    description: "Real wood cards in light and dark finishes, laser-engraved or printed with your design, with the NFC chip built in.",
    image: "/img/products/wooden-cards-v2.webp",
    alt: "A wooden NFC card printed with a colourful mountain illustration",
    uses: ["Sustainable brands", "Florists, cafés & salons", "Membership & loyalty cards"],
    customisation: ["Engraved or printed", "Choice of wood", "Your logo both sides"],
  },
  {
    id: "wooden-wristbands",
    name: "Wooden NFC wristbands",
    short: "Event entry, without the plastic.",
    description: "Fabric wristbands with a wooden NFC disc that links to tickets, schedules or offers — a lower-plastic option for events and venues.",
    image: "/img/products/wooden-wristbands-v1.webp",
    alt: "A green fabric wristband with an engraved wooden NFC disc",
    uses: ["Festivals & eco events", "Retreats & wellness", "Venue access"],
    customisation: ["Engraved logo", "Band colour", "Printed band text"],
  },
  {
    id: "authentication-labels",
    name: "Tamper-proof authentication labels",
    short: "Prove it's the real thing.",
    description: "Labels that break if peeled off. Customers tap to check a product is genuine and see its story, care details or warranty.",
    image: "/img/products/authentication-labels-v1.webp",
    alt: "A product box with a holographic NFC label reading “Genuine, tap to verify”",
    uses: ["Fashion & accessories", "Cosmetics & spirits", "Limited editions"],
    customisation: ["Your logo", "Holographic or matte", "Shape and size"],
  },
  {
    id: "hotel-key-cards",
    name: "Hotel key cards",
    short: "Room keys with your brand on.",
    description: "Key cards in PVC or wood for room and door access, with your hotel's design. Tell us your lock system and we'll match the chip.",
    image: "/img/products/hotel-key-cards-v1.webp",
    alt: "A navy key card sleeve and a wooden hotel key card for “The Harbour”",
    uses: ["Hotels & B&Bs", "Serviced apartments", "Gyms & offices"],
    customisation: ["PVC or wood", "Full-colour print", "Chip to match your locks"],
  },
  {
    id: "rfid-blocking",
    name: "RFID blocking cards & sleeves",
    short: "Protect contactless cards.",
    description: "Wallet cards and sleeves that block unwanted contactless reads — a useful branded giveaway for banks, travel and security brands.",
    image: "/img/products/rfid-blocking-v1.webp",
    alt: "A bank card next to a silver RFID blocking sleeve",
    uses: ["Branded giveaways", "Travel & banking", "Corporate gifts"],
    customisation: ["Your logo", "Full-colour print", "Card or sleeve"],
  },
  {
    id: "nfc-readers",
    name: "NFC readers",
    short: "Read and write tags at your desk.",
    description: "USB desktop readers for writing your own tags, checking in guests or running loyalty and access systems.",
    image: "/img/products/nfc-readers-v1.webp",
    alt: "A black USB NFC reader with a card resting on top",
    uses: ["Event check-in", "Programming your own tags", "Loyalty & access systems"],
    customisation: ["USB desktop", "Supplied with cable", "Bulk pricing"],
  },
];

/** Products shown in the homepage grid, in this order. */
export const HOMEPAGE_PRODUCT_IDS = ["menu-tags", "wristbands", "pet-tags", "review-stands", "key-fobs", "wooden-cards"] as const;

export const HOMEPAGE_PRODUCTS: NfcProduct[] = HOMEPAGE_PRODUCT_IDS.map((id) => NFC_PRODUCTS.find((p) => p.id === id)!);

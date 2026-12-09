import { z } from "zod";

/** Products a visitor can request a quote for. Shared by the public form, the API and the admin list. */
export const QUOTE_PRODUCTS = [
  { id: "team-cards", label: "Team NFC cards" },
  { id: "menu-tags", label: "Restaurant table menu tags" },
  { id: "wristbands", label: "Silicone NFC wristbands" },
  { id: "stickers", label: "NFC stickers" },
  { id: "review-stands", label: "Google review stands & plates" },
  { id: "key-fobs", label: "NFC key fobs" },
  { id: "poster-tags", label: "Smart poster & display tags" },
  { id: "pet-tags", label: "NFC pet ID tags" },
  { id: "phone-tags", label: "NFC phone tags" },
  { id: "wooden-cards", label: "Wooden NFC cards" },
  { id: "wooden-wristbands", label: "Wooden NFC wristbands" },
  { id: "authentication-labels", label: "Tamper-proof authentication labels" },
  { id: "hotel-key-cards", label: "Hotel key cards" },
  { id: "rfid-blocking", label: "RFID blocking cards & sleeves" },
  { id: "nfc-readers", label: "NFC readers" },
  { id: "custom", label: "Something custom" },
] as const;

export type QuoteProductId = (typeof QUOTE_PRODUCTS)[number]["id"];

export const QUANTITY_BANDS = ["10–49", "50–99", "100–499", "500+"] as const;

export const QUOTE_STATUSES = ["new", "contacted", "won", "lost"] as const;
export type QuoteStatus = (typeof QUOTE_STATUSES)[number];

const productIds = QUOTE_PRODUCTS.map((p) => p.id) as [QuoteProductId, ...QuoteProductId[]];

export function quoteProductLabel(id: string): string {
  return QUOTE_PRODUCTS.find((p) => p.id === id)?.label ?? id;
}

/** Validates a public quote request submission. */
export const quoteRequestInputSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name").max(120),
  company: z.string().trim().min(1, "Please enter your company").max(160),
  email: z.string().trim().email("Please enter a valid email").max(200),
  phone: z.string().trim().max(40).optional().or(z.literal("")),
  product: z.enum(productIds),
  quantityBand: z.enum(QUANTITY_BANDS),
  staffCount: z.coerce.number().int().min(1).max(100000).optional().nullable(),
  message: z.string().trim().max(2000).optional().or(z.literal("")),
  // Only accept paths produced by the existing upload endpoint.
  logoUrl: z.string().regex(/^\/objects\/uploads\/[A-Za-z0-9-]+$/).optional().nullable(),
  source: z.string().max(60).optional(),
});

export type QuoteRequestInput = z.infer<typeof quoteRequestInputSchema>;

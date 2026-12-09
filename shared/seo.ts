/**
 * Single source of truth for public-page SEO. The server injects these tags
 * into index.html (so crawlers and link previews see them) and builds the
 * sitemap from this list; the client applies the same values on navigation.
 */
export const SITE_URL = "https://konexnfc.com";
export const SITE_NAME = "KONEX";
export const DEFAULT_SHARE_IMAGE = { path: "/og/konex-share.jpg", width: 1200, height: 630, alt: "KONEX NFC business card — Every tap, a new lead." };
export const DEFAULT_TITLE = "KONEX | Premium NFC Business Cards with Lead Capture";
export const DEFAULT_DESCRIPTION = "Premium NFC business cards that share your profile in one tap and capture every lead. Free digital profile, no app needed.";

export interface PublicPageSeo {
  path: string;
  title: string;
  description: string;
  /** Share image path (absolute on SITE_URL). Defaults to the brand share image. */
  image?: { path: string; width: number; height: number; alt: string };
  /** Last meaningful content update (YYYY-MM-DD), used for the sitemap. */
  lastmod: string;
  changefreq: "weekly" | "monthly" | "yearly";
  priority: number;
}

const TIER_IMAGE = (tier: string, alt: string) => ({ path: `/og/card-${tier}.jpg`, width: 1200, height: 630, alt });

export const PUBLIC_PAGES: PublicPageSeo[] = [
  { path: "/", title: DEFAULT_TITLE, description: DEFAULT_DESCRIPTION, lastmod: "2026-11-26", changefreq: "weekly", priority: 1.0 },
  { path: "/konex-cards", title: "NFC Business Cards — Basic, Premium & Elite | KONEX", description: "Compare KONEX NFC business cards: Basic matte black from £19.99, brushed-metal Premium and carbon & gold Elite. One-time purchase, free delivery.", lastmod: "2026-11-26", changefreq: "weekly", priority: 0.9 },
  { path: "/konex-cards/basic", title: "KONEX Basic NFC Card — Matte Black | KONEX", description: "The KONEX Basic matte black NFC business card. Share your profile in one tap, capture leads and update anytime. £19.99 with free delivery.", image: TIER_IMAGE("basic", "KONEX Basic matte black NFC business card"), lastmod: "2026-11-26", changefreq: "monthly", priority: 0.8 },
  { path: "/konex-cards/premium", title: "KONEX Premium NFC Card — Brushed Metal | KONEX", description: "The KONEX Premium brushed-metal NFC card in silver, black or copper with logo engraving. £49.99, available to pre-order — ships in 4–6 weeks.", image: TIER_IMAGE("premium", "KONEX Premium brushed metal NFC business card"), lastmod: "2026-11-26", changefreq: "monthly", priority: 0.8 },
  { path: "/konex-cards/elite", title: "KONEX Elite NFC Card — Carbon & Gold | KONEX", description: "The KONEX Elite NFC card in carbon, gold or carbon-gold, with personal engraving and a presentation box. £79.99, pre-order — ships in 4–6 weeks.", image: TIER_IMAGE("elite", "KONEX Elite carbon and gold NFC business card"), lastmod: "2026-11-26", changefreq: "monthly", priority: 0.8 },
  { path: "/checkout", title: "Checkout — Order Your NFC Business Card | KONEX", description: "Order your KONEX NFC business card. Choose Basic, Premium or Elite, pay securely and set up your free digital profile.", lastmod: "2026-11-26", changefreq: "monthly", priority: 0.6 },
  { path: "/nfc-products", title: "NFC Menu Tags, Wristbands & Stickers for Business | KONEX", description: "Custom NFC products for business: menu tags, wristbands, stickers, review stands, key fobs, pet ID tags, wooden cards, authentication labels and hotel key cards with your branding.", lastmod: "2026-12-09", changefreq: "monthly", priority: 0.8 },
  { path: "/teams", title: "KONEX for Teams — NFC Business Cards for Your Whole Team", description: "Branded NFC business cards for every employee, managed from one dashboard. Assign cards, track taps and leads per person. Request a team quote.", lastmod: "2026-11-26", changefreq: "monthly", priority: 0.8 },
  { path: "/pricing", title: "Pricing — Free & Pro Plans | KONEX", description: "KONEX pricing: a free digital profile, Pro from £4.99/month for premium themes, custom team plans and NFC cards from £19.99. No subscription required.", lastmod: "2026-11-26", changefreq: "monthly", priority: 0.8 },
  { path: "/what-is-nfc", title: "What is NFC? How NFC Business Cards Work | KONEX", description: "Learn what NFC is, how NFC business cards work with iPhone and Android, and how KONEX cards share your details in one tap.", lastmod: "2026-11-26", changefreq: "monthly", priority: 0.7 },
  { path: "/terms", title: "Terms of Service | KONEX", description: "Read the KONEX Terms of Service to understand your rights and responsibilities when using our platform and NFC products.", lastmod: "2026-11-26", changefreq: "yearly", priority: 0.3 },
  { path: "/privacy", title: "Privacy Policy | KONEX", description: "Read the KONEX privacy policy to understand how we collect, use and protect your personal data.", lastmod: "2026-11-26", changefreq: "yearly", priority: 0.3 },
  { path: "/refund-policy", title: "Refund & Return Policy | KONEX", description: "KONEX refund and return policy for NFC business cards and digital profiles sold in the UK: 14-day returns, faulty items, pre-order cancellations and refund timing.", lastmod: "2026-11-26", changefreq: "yearly", priority: 0.3 },
];

/** Normalise a request path (strip query, hash and trailing slash). */
export function normalisePath(path: string): string {
  const clean = path.split(/[?#]/)[0] || "/";
  return clean.length > 1 ? clean.replace(/\/+$/, "") : "/";
}

export function getPublicPageSeo(path: string): PublicPageSeo | undefined {
  const p = normalisePath(path);
  return PUBLIC_PAGES.find((page) => page.path === p);
}

export function absoluteUrl(path: string): string {
  return `${SITE_URL}${path === "/" ? "/" : path}`;
}

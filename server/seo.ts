import {
  PUBLIC_PAGES, SITE_NAME, DEFAULT_SHARE_IMAGE, absoluteUrl, getPublicPageSeo,
  type PublicPageSeo,
} from "@shared/seo";
import { HOMEPAGE_FAQS, PRICING_FAQS, TEAMS_FAQS, type Faq } from "@shared/faqs";

function esc(s: string): string {
  return String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

/** JSON for a <script> tag; escapes "<" so content can't close the tag. */
function jsonLd(data: unknown): string {
  return `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, "\\u003c")}</script>`;
}

function faqPage(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
  };
}

// Prices and availability mirror the card catalogue (Basic in stock; Premium & Elite on pre-order).
const TIER_PRODUCTS: Record<string, { name: string; price: string; availability: "InStock" | "PreOrder"; description: string }> = {
  "/konex-cards/basic": { name: "KONEX Basic NFC Business Card", price: "19.99", availability: "InStock", description: "Matte black NFC business card that shares your KONEX profile in one tap, with lead capture and a QR code backup." },
  "/konex-cards/premium": { name: "KONEX Premium NFC Business Card", price: "49.99", availability: "PreOrder", description: "Brushed-metal NFC business card in silver, black or copper with micro-logo engraving." },
  "/konex-cards/elite": { name: "KONEX Elite NFC Business Card", price: "79.99", availability: "PreOrder", description: "Carbon, gold or carbon-gold NFC business card with personal engraving and a luxury presentation box." },
};

function structuredData(page: PublicPageSeo): string[] {
  const blocks: unknown[] = [];
  if (page.path === "/") {
    blocks.push({
      "@context": "https://schema.org",
      "@type": "Organization",
      name: SITE_NAME,
      url: absoluteUrl("/"),
      logo: absoluteUrl("/icons/icon-512.png"),
      email: "support@konexnfc.com",
      description: page.description,
    });
    blocks.push(faqPage(HOMEPAGE_FAQS));
  }
  if (page.path === "/pricing") blocks.push(faqPage(PRICING_FAQS));
  if (page.path === "/teams") blocks.push(faqPage(TEAMS_FAQS));
  const product = TIER_PRODUCTS[page.path];
  if (product) {
    blocks.push({
      "@context": "https://schema.org",
      "@type": "Product",
      name: product.name,
      description: product.description,
      image: absoluteUrl(page.image?.path ?? DEFAULT_SHARE_IMAGE.path),
      brand: { "@type": "Brand", name: SITE_NAME },
      url: absoluteUrl(page.path),
      offers: {
        "@type": "Offer",
        price: product.price,
        priceCurrency: "GBP",
        availability: `https://schema.org/${product.availability}`,
        url: absoluteUrl(page.path),
      },
    });
  }
  return blocks.map(jsonLd);
}

function headTags(page: PublicPageSeo): string {
  const url = absoluteUrl(page.path);
  const image = page.image ?? DEFAULT_SHARE_IMAGE;
  const imageUrl = absoluteUrl(image.path);
  const title = esc(page.title);
  const description = esc(page.description);
  return [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="${page.path.startsWith("/konex-cards/") ? "product" : "website"}" />`,
    `<meta property="og:site_name" content="${SITE_NAME}" />`,
    `<meta property="og:locale" content="en_GB" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${imageUrl}" />`,
    `<meta property="og:image:width" content="${image.width}" />`,
    `<meta property="og:image:height" content="${image.height}" />`,
    `<meta property="og:image:alt" content="${esc(image.alt)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${title}" />`,
    `<meta name="twitter:description" content="${description}" />`,
    `<meta name="twitter:image" content="${imageUrl}" />`,
    `<meta name="twitter:image:alt" content="${esc(image.alt)}" />`,
    ...structuredData(page),
  ].join("\n    ");
}

/**
 * Replace the default SEO block in index.html (between the `seo:start` and
 * `seo:end` markers) with page-specific tags for public routes. Other routes
 * (dashboard, auth, profiles) keep the default tags.
 */
export function injectSeo(html: string, requestPath: string): string {
  const page = getPublicPageSeo(requestPath);
  if (!page) return html;
  return html.replace(/<!-- seo:start -->[\s\S]*?<!-- seo:end -->/, `<!-- seo:start -->\n    ${headTags(page)}\n    <!-- seo:end -->`);
}

export function buildSitemap(): string {
  const urls = PUBLIC_PAGES.map((p) => [
    "  <url>",
    `    <loc>${absoluteUrl(p.path)}</loc>`,
    `    <lastmod>${p.lastmod}</lastmod>`,
    `    <changefreq>${p.changefreq}</changefreq>`,
    `    <priority>${p.priority.toFixed(1)}</priority>`,
    "  </url>",
  ].join("\n"));
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`;
}

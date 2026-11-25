/**
 * Google Fonts that users can pick for their profile branding.
 * These are loaded on demand (only on profiles that use them) instead of on every page.
 */
const BRAND_FONT_QUERIES: Record<string, string> = {
  Poppins: "Poppins:wght@400;500;600;700",
  Roboto: "Roboto:wght@400;500;700",
  "Playfair Display": "Playfair+Display:wght@400;600;700",
  Montserrat: "Montserrat:wght@400;500;600;700",
};

/** Adds a stylesheet link for a branding font if it isn't already on the page. Inter is always loaded. */
export function loadBrandFont(family: string | undefined | null): void {
  if (!family) return;
  const query = BRAND_FONT_QUERIES[family];
  if (!query) return;
  const id = `brand-font-${query.split(":")[0]}`;
  if (document.getElementById(id)) return;
  const link = document.createElement("link");
  link.id = id;
  link.rel = "stylesheet";
  link.href = `https://fonts.googleapis.com/css2?family=${query}&display=swap`;
  document.head.appendChild(link);
}

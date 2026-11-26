import { Link } from "wouter";
import { KonexLogo } from "@/components/konex/KonexLogo";
import "./site-chrome.css";

const CONTACT_EMAIL = "support@konexnfc.com";

/**
 * OWNER TO FILL: add the brand's social profiles here, e.g.
 * { label: "Instagram", href: "https://instagram.com/yourhandle" }.
 * The "Follow" column only appears once at least one link is added.
 */
const SOCIAL_LINKS: { label: string; href: string }[] = [];

const columns = [
  { title: "Products", links: [
    { href: "/konex-cards", label: "NFC Cards" },
    { href: "/nfc-products", label: "NFC Products" },
    { href: "/teams", label: "Teams" },
    { href: "/pricing", label: "Pricing" },
  ] },
  { title: "Explore", links: [
    { href: "/#how-it-works", label: "How it works", hash: true },
    { href: "/#use-cases", label: "Use cases", hash: true },
    { href: "/what-is-nfc", label: "What is NFC?" },
    { href: "/auth", label: "Log in" },
  ] },
];

/** Shared site footer used on the homepage and every public marketing page. */
export default function SiteFooter() {
  return (
    <footer className="kx-site-footer">
      <div className="kx-site-shell">
        <div className="kx-site-footer-top">
          <div className="kx-site-footer-brand">
            <Link href="/" className="kx-site-brand" aria-label="KONEX home"><KonexLogo height={30} /></Link>
            <p>Every tap, a new lead.</p>
            <a href={`mailto:${CONTACT_EMAIL}`} className="kx-site-footer-email" data-testid="link-footer-email">{CONTACT_EMAIL}</a>
          </div>
          {columns.map((col) => (
            <nav key={col.title} aria-label={col.title} className="kx-site-footer-col">
              <h2>{col.title}</h2>
              {col.links.map((l) => "hash" in l
                ? <a key={l.href} href={l.href}>{l.label}</a>
                : <Link key={l.href} href={l.href} data-testid={`link-footer-${l.label.toLowerCase().replace(/[^a-z]+/g, "-")}`}>{l.label}</Link>)}
            </nav>
          ))}
          {SOCIAL_LINKS.length > 0 && (
            <nav aria-label="Social" className="kx-site-footer-col">
              <h2>Follow</h2>
              {SOCIAL_LINKS.map((s) => <a key={s.href} href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a>)}
            </nav>
          )}
        </div>
        <div className="kx-site-footer-bottom">
          <span>© {new Date().getFullYear()} KONEX. All rights reserved.</span>
          <nav aria-label="Legal" className="kx-site-footer-links">
            <Link href="/terms" data-testid="link-footer-terms">Terms of Service</Link>
            <Link href="/privacy" data-testid="link-footer-privacy">Privacy Policy</Link>
            <Link href="/refund-policy" data-testid="link-footer-refund">Refund &amp; Return Policy</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}

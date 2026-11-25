import { Link } from "wouter";
import { KonexLogo } from "@/components/konex/KonexLogo";
import "./site-chrome.css";

/** Shared site footer used on the homepage and every public marketing page. */
export default function SiteFooter() {
  return (
    <footer className="kx-site-footer">
      <div className="kx-site-shell">
        <div className="kx-site-footer-top">
          <Link href="/" className="kx-site-brand" aria-label="KONEX home"><KonexLogo height={32} /></Link>
          <p>Real conversations.<br />Better-connected people.</p>
          <nav aria-label="Footer navigation" className="kx-site-footer-links">
            <Link href="/konex-cards">NFC Cards</Link>
            <Link href="/what-is-nfc">What is NFC?</Link>
            <Link href="/auth">Log in</Link>
          </nav>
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

import { useEffect } from "react";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";
import "@/components/site/premium.css";
import "./nfc-products.css";

/** Interim pricing page. The full plan comparison follows in a later release. */
export default function PricingPage() {
  useEffect(() => {
    const previous = document.title;
    document.title = "Pricing | KONEX";
    return () => { document.title = previous; };
  }, []);

  return (
    <div className="kx-dark kx-np">
      <SiteHeader />
      <main id="kx-main">
        <section className="kx-np-hero" aria-labelledby="pricing-title">
          <div className="kx-shell">
            <p className="kx-eyebrow">Pricing</p>
            <h1 id="pricing-title">Start free.<br /><span className="kx-accent">Add a card when you're ready.</span></h1>
            <div className="kx-np-hero-row">
              <p className="kx-lede">Your digital profile is free. KONEX cards are a one-time purchase from £19.99 with free delivery — no subscription required. Teams and business NFC products are quoted per order.</p>
              <div className="kx-np-hero-actions">
                <Link href="/konex-cards" className="kx-btn kx-btn-gold" data-testid="button-pricing-cards">Compare cards <ArrowRight aria-hidden="true" /></Link>
                <Link href="/auth?tab=register" className="kx-link" data-testid="link-pricing-start">Start free</Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}

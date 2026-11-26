import { useEffect } from "react";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";
import { QuoteRequestForm } from "@/components/site/QuoteRequestForm";
import "@/components/site/premium.css";
import "./nfc-products.css";

/** Interim KONEX for Teams page: intro plus the team quote form. The full page follows in a later release. */
export default function TeamsPage() {
  useEffect(() => {
    const previous = document.title;
    document.title = "KONEX for Teams — NFC Business Cards for Your Whole Team";
    if (window.location.hash === "#quote") requestAnimationFrame(() => document.getElementById("quote")?.scrollIntoView());
    return () => { document.title = previous; };
  }, []);

  return (
    <div className="kx-dark kx-np">
      <SiteHeader />
      <main id="kx-main">
        <section className="kx-np-hero" aria-labelledby="teams-title">
          <div className="kx-shell">
            <p className="kx-eyebrow">KONEX for Teams</p>
            <h1 id="teams-title">Your whole team,<br /><span className="kx-accent">one tap away.</span></h1>
            <div className="kx-np-hero-row">
              <p className="kx-lede">Branded NFC cards for every employee, managed from one dashboard, with every lead tracked. Tell us about your team and we'll put together a quote.</p>
              <div className="kx-np-hero-actions">
                <a href="#quote" className="kx-btn kx-btn-gold" data-testid="button-teams-hero-quote">Request a team quote <ArrowRight aria-hidden="true" /></a>
                <Link href="/nfc-products" className="kx-link">NFC products</Link>
              </div>
            </div>
          </div>
        </section>
        <section id="quote" className="kx-section kx-np-quote" aria-labelledby="teams-quote-title">
          <div className="kx-shell kx-np-quote-inner">
            <div className="kx-np-quote-intro">
              <p className="kx-eyebrow">Request a team quote</p>
              <h2 id="teams-quote-title" className="kx-display">Equip your whole team.</h2>
              <p className="kx-lede">Card assignment, team analytics and company branding are included.</p>
            </div>
            <div className="kx-np-quote-card">
              <QuoteRequestForm defaultProduct="team-cards" source="teams" idPrefix="teams-quote" />
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}

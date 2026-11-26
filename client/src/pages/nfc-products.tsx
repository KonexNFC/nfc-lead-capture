import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";
import { QuoteRequestForm } from "@/components/site/QuoteRequestForm";
import { NFC_PRODUCTS } from "@/components/site/nfc-products-data";
import { useReveal } from "@/hooks/use-reveal";
import type { QuoteProductId } from "@shared/quotes";
import "@/components/site/premium.css";
import "./nfc-products.css";

export default function NfcProductsPage() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [quoteProduct, setQuoteProduct] = useState<QuoteProductId>(() => {
    const hash = window.location.hash.slice(1);
    return (NFC_PRODUCTS.find((p) => p.id === hash)?.id ?? "menu-tags") as QuoteProductId;
  });
  useReveal(rootRef);

  useEffect(() => {
    const previous = document.title;
    document.title = "NFC Menu Tags, Wristbands & Stickers for Business | KONEX";
    const id = window.location.hash.slice(1);
    if (id) requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());
    return () => { document.title = previous; };
  }, []);

  function requestQuote(id: QuoteProductId) {
    setQuoteProduct(id);
    const quote = document.getElementById("quote");
    quote?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    // Move focus to the form for keyboard and screen reader users.
    window.setTimeout(() => document.getElementById("np-quote-name")?.focus({ preventScroll: true }), 400);
  }

  return (
    <div className="kx-dark kx-np" ref={rootRef}>
      <SiteHeader />
      <main id="kx-main">
        <section className="kx-np-hero" aria-labelledby="np-title">
          <div className="kx-shell">
            <p className="kx-eyebrow">NFC for business</p>
            <h1 id="np-title">Tap-ready products,<br /><span className="kx-accent">made for your brand.</span></h1>
            <div className="kx-np-hero-row">
              <p className="kx-lede">Menu tags, wristbands, stickers, review stands, key fobs and smart posters — each one opens the page you choose, with your logo and colours.</p>
              <div className="kx-np-hero-actions">
                <a href="#quote" className="kx-btn kx-btn-gold" data-testid="button-np-hero-quote">Request a quote <ArrowRight aria-hidden="true" /></a>
                <a href="#range" className="kx-link">View the range</a>
              </div>
            </div>
          </div>
        </section>

        <section id="range" className="kx-np-range" aria-label="NFC product range">
          <div className="kx-shell">
            {NFC_PRODUCTS.map((p, i) => (
              <article key={p.id} id={p.id} className="kx-np-item" data-reveal data-testid={`product-${p.id}`} aria-labelledby={`${p.id}-title`}>
                <div className="kx-np-image"><img src={p.image} alt={p.alt} loading={i < 2 ? "eager" : "lazy"} width={800} height={800} /></div>
                <div className="kx-np-body">
                  <span className="kx-np-index">{String(i + 1).padStart(2, "0")}</span>
                  <h2 id={`${p.id}-title`}>{p.name}</h2>
                  <p className="kx-np-description">{p.description}</p>
                  <div className="kx-np-details">
                    <div><h3>Typical uses</h3><ul>{p.uses.map((u) => <li key={u}>{u}</li>)}</ul></div>
                    <div><h3>Customisation</h3><ul>{p.customisation.map((c) => <li key={c}>{c}</li>)}</ul></div>
                  </div>
                  <button type="button" className="kx-btn kx-btn-ghost" onClick={() => requestQuote(p.id)} data-testid={`button-quote-${p.id}`}>
                    Request a quote <ArrowRight aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="kx-np-custom" aria-labelledby="np-custom-title">
          <div className="kx-shell kx-np-custom-inner" data-reveal>
            <div>
              <p className="kx-eyebrow">Custom NFC solutions</p>
              <h2 id="np-custom-title" className="kx-display">Need something else?</h2>
            </div>
            <div>
              <p className="kx-lede">We create custom NFC products for your brand — different shapes, materials, finishes and packaging. Tell us what you have in mind.</p>
              <button type="button" className="kx-btn kx-btn-gold" onClick={() => requestQuote("custom")} data-testid="button-quote-custom">Talk to us about a custom product <ArrowRight aria-hidden="true" /></button>
            </div>
          </div>
        </section>

        <section id="quote" className="kx-section kx-np-quote" aria-labelledby="np-quote-title">
          <div className="kx-shell kx-np-quote-inner">
            <div className="kx-np-quote-intro">
              <p className="kx-eyebrow">Request a quote</p>
              <h2 id="np-quote-title" className="kx-display">Tell us what you need.</h2>
              <p className="kx-lede">Share a few details and we'll come back with options, samples and pricing for your quantity.</p>
            </div>
            <div className="kx-np-quote-card">
              <QuoteRequestForm key={quoteProduct} defaultProduct={quoteProduct} source="nfc-products" idPrefix="np-quote" />
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}

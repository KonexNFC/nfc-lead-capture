import { useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import { ArrowRight, Check, Plus } from "lucide-react";
import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";
import { useReveal } from "@/hooks/use-reveal";
import "@/components/site/premium.css";
import "./nfc-products.css";
import "./pricing.css";

type Billing = "monthly" | "yearly";

const freeFeatures = [
  "Digital profile",
  "NFC & QR sharing",
  "Lead capture form",
  "Save contact (vCard)",
  "Analytics dashboard",
  "Free themes: Minimal Corporate and Personal Brand",
];

// Premium themes are the only Pro-gated features in the app today.
const proFeatures = [
  "Everything in Free",
  "All premium themes: Luxury Black, Social Hub, Rose Gold, Ocean and Neon Night",
  "Full appearance customisation on every theme",
];

const teamFeatures = ["Organisation dashboard", "Card assignment", "Team analytics", "Company branding"];

const cards = [
  { name: "Basic", price: "£19.99", note: "Buy now · free delivery", href: "/konex-cards/basic", image: "/img/card-basic.webp" },
  { name: "Premium", price: "£49.99", note: "Pre-order · ships in 4–6 weeks", href: "/konex-cards/premium", image: "/img/card-premium.webp" },
  { name: "Elite", price: "£79.99", note: "Pre-order · ships in 4–6 weeks", href: "/konex-cards/elite", image: "/img/card-elite.webp" },
];

const faqs = [
  { q: "Is there a contract?", a: "No. Pro is billed monthly or yearly and you can cancel at any time." },
  { q: "What happens to my card if I stop Pro?", a: "It keeps working. Your profile moves to the Free plan, so your card, lead form and analytics all carry on." },
  { q: "Which currency are prices in?", a: "All prices are in pounds sterling (GBP)." },
];

/** Plans (Free / Pro / Teams) plus one-time card prices. Pro billing isn't live yet — every user currently gets Pro. */
export default function PricingPage() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [billing, setBilling] = useState<Billing>("monthly");
  useReveal(rootRef);

  useEffect(() => {
    const previous = document.title;
    document.title = "Pricing — Free & Pro Plans, NFC Cards | KONEX";
    return () => { document.title = previous; };
  }, []);

  return (
    <div className="kx-dark kx-np kx-pricing" ref={rootRef}>
      <SiteHeader />
      <main id="kx-main">
        <section className="kx-np-hero kx-pr-hero" aria-labelledby="pricing-title">
          <div className="kx-shell">
            <p className="kx-eyebrow">Pricing</p>
            <h1 id="pricing-title">Start free.<br /><span className="kx-accent">Upgrade when it pays.</span></h1>
            <div className="kx-np-hero-row">
              <p className="kx-lede">Your profile is free. Pro adds premium themes. Cards are a one-time purchase.</p>
              <div className="kx-pr-toggle" role="group" aria-label="Billing period">
                <button type="button" aria-pressed={billing === "monthly"} onClick={() => setBilling("monthly")} data-testid="button-billing-monthly">Monthly</button>
                <button type="button" aria-pressed={billing === "yearly"} onClick={() => setBilling("yearly")} data-testid="button-billing-yearly">Yearly <span className="kx-pr-save">Save 18%</span></button>
              </div>
            </div>
          </div>
        </section>

        <section className="kx-pr-plans-section" aria-label="Plans">
          <div className="kx-shell kx-pr-plans">
            <article className="kx-pr-plan" data-reveal data-testid="plan-free" aria-labelledby="plan-free-title">
              <h2 id="plan-free-title">Free</h2>
              <p className="kx-pr-price"><span className="kx-pr-amount">£0</span><span className="kx-pr-period">forever</span></p>
              <p className="kx-pr-blurb">Everything you need to share and capture leads.</p>
              <Link href="/auth?tab=register" className="kx-btn kx-btn-ghost" data-testid="button-plan-free">Start free <ArrowRight aria-hidden="true" /></Link>
              <ul>{freeFeatures.map((f) => <li key={f}><Check aria-hidden="true" />{f}</li>)}</ul>
            </article>

            <article className="kx-pr-plan kx-pr-plan-pro" data-reveal data-testid="plan-pro" aria-labelledby="plan-pro-title">
              <h2 id="plan-pro-title">Pro</h2>
              <p className="kx-pr-price" aria-live="polite">
                <span className="kx-pr-amount" data-testid="text-pro-price">{billing === "monthly" ? "£4.99" : "£49"}</span>
                <span className="kx-pr-period">{billing === "monthly" ? "per month" : "per year"}</span>
              </p>
              <p className="kx-pr-blurb">{billing === "yearly" ? "Save 18% compared with paying monthly." : "Premium looks for a profile that stands out."}</p>
              <Link href="/auth?tab=register" className="kx-btn kx-btn-gold" data-testid="button-plan-pro">Try Pro free <ArrowRight aria-hidden="true" /></Link>
              <p className="kx-pr-launch">Pro is free for all users while we launch paid billing.</p>
              <ul>{proFeatures.map((f) => <li key={f}><Check aria-hidden="true" />{f}</li>)}</ul>
            </article>

            <article className="kx-pr-plan" data-reveal data-testid="plan-teams" aria-labelledby="plan-teams-title">
              <h2 id="plan-teams-title">Teams</h2>
              <p className="kx-pr-price"><span className="kx-pr-amount">Custom</span></p>
              <p className="kx-pr-blurb">For companies equipping 10 or more people.</p>
              <Link href="/teams#quote" className="kx-btn kx-btn-ghost" data-testid="button-plan-teams">Request a quote <ArrowRight aria-hidden="true" /></Link>
              <ul>{teamFeatures.map((f) => <li key={f}><Check aria-hidden="true" />{f}</li>)}</ul>
            </article>
          </div>
        </section>

        <section className="kx-section kx-rule" aria-labelledby="pricing-cards-title">
          <div className="kx-shell">
            <div className="kx-heading-row" data-reveal>
              <div><p className="kx-eyebrow">The cards</p><h2 id="pricing-cards-title" className="kx-display">One-time purchase.</h2></div>
              <p className="kx-lede">Every card works with the Free plan — no subscription required.</p>
            </div>
            <ul className="kx-pr-cards" role="list">
              {cards.map((c) => (
                <li key={c.name} data-reveal>
                  <Link href={c.href} className="kx-pr-card" data-testid={`link-pricing-card-${c.name.toLowerCase()}`}>
                    <img src={c.image} alt={`KONEX ${c.name} NFC business card`} loading="lazy" width={330} height={220} />
                    <span className="kx-pr-card-row">
                      <span className="kx-pr-card-name">{c.name}</span>
                      <span className="kx-pr-card-price">{c.price}</span>
                    </span>
                    <span className="kx-pr-card-note">{c.note}</span>
                    <span className="kx-pr-card-cta">View {c.name} <ArrowRight aria-hidden="true" /></span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/nfc-products" className="kx-pr-products" data-reveal data-testid="link-pricing-nfc-products">
              <span>
                <span className="kx-pr-products-title">Business NFC products</span>
                <span className="kx-pr-products-body">Menu tags, wristbands, stickers, review stands, key fobs and smart posters.</span>
              </span>
              <span className="kx-pr-products-price">Quoted per order <ArrowRight aria-hidden="true" /></span>
            </Link>
          </div>
        </section>

        <section className="kx-section kx-faq kx-rule" aria-labelledby="pricing-faq-title">
          <div className="kx-shell kx-faq-grid">
            <div data-reveal><p className="kx-eyebrow">Questions</p><h2 id="pricing-faq-title" className="kx-display">Pricing, answered.</h2></div>
            <div>{faqs.map((f) => <details key={f.q}><summary>{f.q}<Plus aria-hidden="true" /></summary><p>{f.a}</p></details>)}</div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}

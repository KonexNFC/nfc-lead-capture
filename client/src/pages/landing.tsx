import { useEffect, useRef } from "react";
import { Link } from "wouter";
import { ArrowRight, Check, Plus } from "lucide-react";
import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";
import { HomepageTestimonials } from "@/components/homepage/HomepageTestimonials";
import { AfterTheTapMockup } from "@/components/homepage/AfterTheTapMockup";
import { NFC_PRODUCTS } from "@/components/site/nfc-products-data";
import { useReveal } from "@/hooks/use-reveal";
import cardInHand from "@assets/IMG_7743_1771669634221.jpeg";
import "@/components/site/premium.css";
import "./homepage.css";

const essentials = ["No app needed", "Tap or scan", "Update anytime", "Leads straight to your dashboard"];

const afterTap = [
  { title: "Lead capture on your profile", body: "Visitors share their name, email and company back with you in a couple of taps." },
  { title: "Instant email alerts", body: "Every new lead lands in your inbox the moment it's captured, so you can follow up while it's warm." },
  { title: "Analytics that show what works", body: "Profile views, card taps, clicks on call, WhatsApp, email and links — and where your traffic comes from." },
  { title: "Save contact and export", body: "One-tap vCard so people keep your details, and a CSV export of every lead for your CRM." },
];

const steps = [
  { title: "Build your profile.", body: "Add your details, links and lead form. It's free." },
  { title: "Tap or scan.", body: "Your profile opens in their browser. No app, no typing." },
  { title: "Follow up.", body: "Their details arrive in your dashboard and inbox." },
];

const useCases = [
  { title: "Sales teams & reps", problem: "Business cards get binned and leads go cold.", solution: "Every meeting ends with their details in your dashboard." },
  { title: "Estate agents", problem: "Viewers leave without saying how to reach them.", solution: "A tap shares your details and captures theirs on the spot." },
  { title: "Founders & freelancers", problem: "Your work lives in too many places.", solution: "One profile for your portfolio, links and booking page." },
  { title: "Restaurants & hospitality", problem: "Printed menus are costly to update.", solution: "Table menu tags open your latest menu and review page." },
  { title: "Events & venues", problem: "Attendees juggle tickets, maps and schedules.", solution: "NFC wristbands open the right page at every stage." },
  { title: "Retail & marketing", problem: "Posters and packaging can't be clicked.", solution: "NFC stickers and smart posters turn print into a link." },
];

const cards = [
  { name: "Basic", price: "£19.99", note: "Free delivery", image: "/img/card-basic.webp", description: "Matte black. Clean and professional.", href: "/konex-cards/basic" },
  { name: "Premium", price: "£49.99", note: "Pre-order · ships in 4–6 weeks", image: "/img/card-premium.webp", description: "Brushed metal in Silver, Black or Copper.", href: "/konex-cards/premium" },
  { name: "Elite", price: "£79.99", note: "Pre-order · ships in 4–6 weeks", image: "/img/card-elite.webp", description: "Carbon, Gold or Carbon-Gold, personally engraved.", href: "/konex-cards/elite" },
];

const teamPoints = [
  { title: "Central card assignment", body: "Assign every card from one dashboard." },
  { title: "Team performance", body: "Taps and leads for each person, side by side." },
  { title: "Company branding", body: "Your logo, brand colour and a default profile theme." },
  { title: "Reassign when people leave", body: "Move a card to a new starter in seconds." },
];

const faqs = [
  { question: "Does the other person need an app?", answer: "No. A tap with an NFC-enabled phone opens your profile in their browser. They can also scan the QR code on your card." },
  { question: "What if their phone doesn’t support NFC?", answer: "They can scan the QR code instead, or you can share your profile link by message or email." },
  { question: "Can I change my details later?", answer: "Yes. Update your profile from your dashboard at any time. Your card points to the same profile, so there's nothing to reprint." },
  { question: "Do I need a subscription?", answer: "No. Your profile is free; Pro adds premium themes and extras." },
  { question: "Can I use KONEX for my team?", answer: "Yes. Assign cards to your team, brand every profile and see taps and leads per person from one dashboard." },
  { question: "Can you supply custom NFC products for my business?", answer: "Yes. We supply menu tags, wristbands, stickers, review stands, key fobs and smart poster tags with your logo and colours — and can create something bespoke. Request a quote and we'll come back with options." },
];

export default function LandingPage() {
  const rootRef = useRef<HTMLDivElement>(null);
  useReveal(rootRef);

  useEffect(() => {
    // Sections are rendered client-side, so scroll to a hash target (e.g. /#use-cases) after mount.
    const id = window.location.hash.slice(1);
    if (id) requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());
  }, []);

  return (
    <div className="kx-dark kx-home" ref={rootRef}>
      <SiteHeader />

      <main id="kx-main">
        <section className="kx-hero" aria-labelledby="kx-hero-title">
          <div className="kx-shell kx-hero-grid">
            <div className="kx-hero-copy">
              <p className="kx-eyebrow">NFC business cards · lead capture</p>
              <h1 id="kx-hero-title">Every tap,<br /><span className="kx-accent">a new lead.</span></h1>
              <p className="kx-lede">A premium NFC card that shares your profile in one tap — and captures the details of everyone you meet, so no opportunity is lost.</p>
              <div className="kx-hero-actions">
                <Link href="/konex-cards" className="kx-btn kx-btn-gold" data-testid="button-hero-get-card">Find your card <ArrowRight aria-hidden="true" /></Link>
                <Link href="/auth?tab=register" className="kx-btn kx-btn-ghost" data-testid="button-hero-start-free">Start free</Link>
              </div>
            </div>
            <figure className="kx-hero-visual">
              <img src={cardInHand} alt="A KONEX NFC business card held in hand" loading="eager" {...{ fetchpriority: "high" }} />
              <figcaption>Tap. Share. Capture.</figcaption>
            </figure>
          </div>
        </section>

        <div className="kx-essentials" aria-label="Essentials">
          <ul className="kx-shell kx-essentials-inner">
            {essentials.map((item) => <li key={item}><Check aria-hidden="true" />{item}</li>)}
          </ul>
        </div>

        <section id="after-the-tap" className="kx-section kx-after" aria-labelledby="kx-after-title">
          <div className="kx-shell kx-after-grid">
            <div className="kx-after-visual" data-reveal><AfterTheTapMockup /></div>
            <div className="kx-after-copy" data-reveal>
              <p className="kx-eyebrow">What happens after the tap</p>
              <h2 id="kx-after-title" className="kx-display">The card opens the conversation. The platform closes it.</h2>
              <ol className="kx-after-list">
                {afterTap.map((point, i) => <li key={point.title}><span>{String(i + 1).padStart(2, "0")}</span><div><h3>{point.title}</h3><p>{point.body}</p></div></li>)}
              </ol>
              <a href="#how-it-works" className="kx-link">See how it works <ArrowRight aria-hidden="true" /></a>
            </div>
          </div>
        </section>

        <section id="how-it-works" className="kx-section kx-how kx-rule" aria-labelledby="kx-how-title">
          <div className="kx-shell">
            <div className="kx-heading-row" data-reveal>
              <div><p className="kx-eyebrow">How it works</p><h2 id="kx-how-title" className="kx-display">Three steps. No app.</h2></div>
            </div>
            <ol className="kx-steps">
              {steps.map((step, i) => <li key={step.title} data-reveal><span className="kx-step-number">{String(i + 1).padStart(2, "0")}</span><h3>{step.title}</h3><p>{step.body}</p></li>)}
            </ol>
          </div>
        </section>

        <section id="use-cases" className="kx-section kx-uses kx-rule" aria-labelledby="kx-uses-title">
          <div className="kx-shell">
            <div className="kx-heading-row" data-reveal>
              <div><p className="kx-eyebrow">Use cases</p><h2 id="kx-uses-title" className="kx-display">Built for the moments that matter.</h2></div>
              <p className="kx-lede">From the first handshake to the restaurant table.</p>
            </div>
            <ul className="kx-uses-grid">
              {useCases.map((u) => <li key={u.title} data-reveal data-testid={`use-case-${u.title.split(" ")[0].toLowerCase()}`}>
                <h3>{u.title}</h3>
                <p className="kx-uses-problem">{u.problem}</p>
                <p className="kx-uses-solution">{u.solution}</p>
              </li>)}
            </ul>
          </div>
        </section>

        <section id="cards" className="kx-section kx-cards kx-rule" aria-labelledby="kx-cards-title">
          <div className="kx-shell">
            <div className="kx-heading-row" data-reveal>
              <div><p className="kx-eyebrow">The cards</p><h2 id="kx-cards-title" className="kx-display">A card you'll want to hand over.</h2></div>
              <p className="kx-lede">Every card works with your free profile. One-time purchase.</p>
            </div>
            <div className="kx-product-list">
              {cards.map((card) => <article key={card.name} className="kx-product" data-reveal data-testid={`card-tier-${card.name.toLowerCase()}`}>
                <Link href={card.href} className="kx-product-image" aria-label={`Explore KONEX ${card.name}`}>
                  <img src={card.image} alt={`KONEX ${card.name} NFC business card`} loading="lazy" width={330} height={220} />
                </Link>
                <div><h3>{card.name}</h3><p>{card.description}</p></div>
                <div className="kx-product-buy">
                  <div className="kx-product-price">{card.price}<small>{card.note}</small></div>
                  <Link href={card.href} className="kx-btn kx-btn-ghost" aria-label={`Explore ${card.name} card at ${card.price}`}>Explore <ArrowRight aria-hidden="true" /></Link>
                </div>
              </article>)}
            </div>
          </div>
        </section>

        <section id="more-than-cards" className="kx-section kx-range kx-rule" aria-labelledby="kx-range-title">
          <div className="kx-shell">
            <div className="kx-heading-row" data-reveal>
              <div><p className="kx-eyebrow">More than cards</p><h2 id="kx-range-title" className="kx-display">NFC for every corner of your business.</h2></div>
              <div className="kx-range-actions">
                <Link href="/nfc-products#quote" className="kx-btn kx-btn-gold" data-testid="button-range-quote">Request a quote <ArrowRight aria-hidden="true" /></Link>
                <Link href="/nfc-products" className="kx-link" data-testid="link-range-products">Explore NFC products <ArrowRight aria-hidden="true" /></Link>
              </div>
            </div>
            <ul className="kx-range-grid">
              {NFC_PRODUCTS.map((p) => <li key={p.id} data-reveal>
                <Link href={`/nfc-products#${p.id}`} className="kx-range-item" data-testid={`link-product-${p.id}`}>
                  <img src={p.image} alt={p.alt} loading="lazy" width={400} height={400} />
                  <h3>{p.name}</h3>
                  <p>{p.short}</p>
                </Link>
              </li>)}
            </ul>
          </div>
        </section>

        <section id="teams" className="kx-section kx-teams" aria-labelledby="kx-teams-title">
          <div className="kx-shell kx-teams-inner" data-reveal>
            <div>
              <p className="kx-eyebrow">KONEX for Teams</p>
              <h2 id="kx-teams-title" className="kx-display">Equip your whole team.</h2>
              <p className="kx-lede">Branded cards for every person, managed in one place, with every lead tracked.</p>
              <div className="kx-teams-actions">
                <Link href="/teams" className="kx-btn kx-btn-gold" data-testid="button-teams-explore">Explore KONEX for Teams <ArrowRight aria-hidden="true" /></Link>
                <Link href="/teams#quote" className="kx-btn kx-btn-ghost" data-testid="button-teams-quote">Request a team quote</Link>
              </div>
            </div>
            <dl className="kx-teams-list">
              {teamPoints.map((t) => <div key={t.title}><dt>{t.title}</dt><dd>{t.body}</dd></div>)}
            </dl>
          </div>
        </section>

        <HomepageTestimonials />

        <section id="faq" className="kx-section kx-faq kx-rule" aria-labelledby="kx-faq-title">
          <div className="kx-shell kx-faq-grid">
            <div data-reveal><p className="kx-eyebrow">Questions</p><h2 id="kx-faq-title" className="kx-display">Straight answers.</h2></div>
            <div>{faqs.map((faq) => <details key={faq.question}><summary>{faq.question}<Plus aria-hidden="true" /></summary><p>{faq.answer}</p></details>)}</div>
          </div>
        </section>

        <section className="kx-finale" aria-labelledby="kx-finale-title">
          <div className="kx-shell kx-finale-inner" data-reveal>
            <h2 id="kx-finale-title" className="kx-display">Make your next introduction count.</h2>
            <div className="kx-finale-actions">
              <Link href="/konex-cards" className="kx-btn kx-btn-gold" data-testid="button-footer-nfc">Find your card <ArrowRight aria-hidden="true" /></Link>
              <Link href="/auth?tab=register" className="kx-btn kx-btn-ghost" data-testid="button-footer-digital">Start free</Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}

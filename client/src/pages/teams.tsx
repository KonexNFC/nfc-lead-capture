import { useEffect, useRef } from "react";
import { Link } from "wouter";
import { ArrowRight, Plus } from "lucide-react";
import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";
import { QuoteRequestForm } from "@/components/site/QuoteRequestForm";
import { useReveal } from "@/hooks/use-reveal";
import { QUANTITY_BANDS } from "@shared/quotes";
import "@/components/site/premium.css";
import "./nfc-products.css";
import "./teams.css";

// Only features the Organisation system actually provides today.
const features = [
  { title: "Assign and reassign cards", body: "Give every person a card from one dashboard, and move it to someone new in seconds." },
  { title: "Team analytics", body: "Taps, leads and card activation for each person, side by side." },
  { title: "Company branding", body: "Your logo, brand colour and a default profile theme for your team." },
  { title: "Roles and permissions", body: "Owner, admin, manager and member roles control who can change what." },
  { title: "Every lead, counted centrally", body: "Leads from each member's profile roll up into one team view." },
];

const steps = [
  { title: "Tell us your team size and finish.", body: "Choose Basic, Premium or Elite and how many cards you need." },
  { title: "We produce cards with your logo.", body: "Premium and Elite cards are engraved with your logo." },
  { title: "Invite your team.", body: "Members join your organisation and their cards are assigned." },
  { title: "Track results.", body: "Watch taps and leads per person from the team dashboard." },
];

const industries = [
  { title: "Sales teams", body: "Every rep shares the same polished first impression and every lead is logged." },
  { title: "Estate agencies", body: "Agents share their details at viewings and capture buyers on the spot." },
  { title: "Recruitment", body: "Consultants swap details with candidates and clients in one tap." },
  { title: "Events & hospitality", body: "Front-of-house and event staff share bookings, menus and contacts." },
  { title: "Franchises", body: "One consistent brand across every location, managed centrally." },
];

const finishes = [
  { name: "Basic", body: "Matte black. Clean and professional.", note: "Available now", href: "/konex-cards/basic" },
  { name: "Premium", body: "Brushed metal with logo engraving.", note: "Pre-order · ships in 4–6 weeks", href: "/konex-cards/premium" },
  { name: "Elite", body: "Carbon and gold finishes with engraving.", note: "Pre-order · ships in 4–6 weeks", href: "/konex-cards/elite" },
];

const faqs = [
  { q: "Is there a minimum order?", a: "Team orders start at 10 cards. For fewer, you can order cards individually from the cards page." },
  { q: "How long does it take?", a: "Premium and Elite cards are on pre-order and ship in 4–6 weeks. Include your deadline in the quote request and we'll confirm timings." },
  { q: "What happens when someone leaves?", a: "Reassign their card to a new starter from the team dashboard. There's no need to order a new card." },
  { q: "Does my team need an app?", a: "No. Cards work with the phone's built-in NFC or camera, and the people they meet don't need an app either." },
];

/** KONEX for Teams & Business — bulk card orders with team management. */
export default function TeamsPage() {
  const rootRef = useRef<HTMLDivElement>(null);
  useReveal(rootRef);

  useEffect(() => {
    const previous = document.title;
    document.title = "KONEX for Teams — NFC Business Cards for Your Whole Team";
    if (window.location.hash === "#quote") requestAnimationFrame(() => document.getElementById("quote")?.scrollIntoView());
    return () => { document.title = previous; };
  }, []);

  function goToQuote(e: React.MouseEvent<HTMLAnchorElement>) {
    e.preventDefault();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById("quote")?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
    history.replaceState(null, "", "#quote");
    window.setTimeout(() => document.getElementById("teams-quote-name")?.focus({ preventScroll: true }), 400);
  }

  return (
    <div className="kx-dark kx-np kx-tm-page" ref={rootRef}>
      <SiteHeader />
      <main id="kx-main">
        <section className="kx-np-hero" aria-labelledby="teams-title">
          <div className="kx-shell">
            <p className="kx-eyebrow">KONEX for Teams &amp; Business</p>
            <h1 id="teams-title">Your whole team,<br /><span className="kx-accent">one tap away.</span></h1>
            <div className="kx-np-hero-row">
              <p className="kx-lede">Premium NFC cards for every employee, managed from one dashboard, with every lead tracked.</p>
              <div className="kx-np-hero-actions">
                <a href="#quote" onClick={goToQuote} className="kx-btn kx-btn-gold" data-testid="button-teams-hero-quote">Request a team quote <ArrowRight aria-hidden="true" /></a>
                <Link href="/pricing" className="kx-link" data-testid="link-teams-pricing">See pricing</Link>
              </div>
            </div>
          </div>
        </section>

        <section className="kx-section" aria-labelledby="teams-features-title">
          <div className="kx-shell">
            <div className="kx-heading-row" data-reveal>
              <div><p className="kx-eyebrow">What teams get</p><h2 id="teams-features-title" className="kx-display">One dashboard for every card.</h2></div>
            </div>
            <ul className="kx-tm-features" role="list">
              {features.map((f) => (
                <li key={f.title} data-reveal><h3>{f.title}</h3><p>{f.body}</p></li>
              ))}
            </ul>
          </div>
        </section>

        <section className="kx-section kx-rule kx-tm-surface" aria-labelledby="teams-rollout-title">
          <div className="kx-shell">
            <div className="kx-heading-row" data-reveal>
              <div><p className="kx-eyebrow">Rollout</p><h2 id="teams-rollout-title" className="kx-display">Live in four steps.</h2></div>
            </div>
            <ol className="kx-tm-steps">
              {steps.map((s, i) => (
                <li key={s.title} data-reveal>
                  <span className="kx-tm-num">{String(i + 1).padStart(2, "0")}</span>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="kx-section kx-rule" aria-labelledby="teams-industries-title">
          <div className="kx-shell kx-tm-split">
            <div data-reveal>
              <p className="kx-eyebrow">Industries</p>
              <h2 id="teams-industries-title" className="kx-display">Built for teams that meet people.</h2>
            </div>
            <ul className="kx-tm-list" role="list">
              {industries.map((it) => (
                <li key={it.title} data-reveal><h3>{it.title}</h3><p>{it.body}</p></li>
              ))}
            </ul>
          </div>
        </section>

        <section className="kx-section kx-rule kx-tm-surface" aria-labelledby="teams-volume-title">
          <div className="kx-shell">
            <div className="kx-heading-row" data-reveal>
              <div><p className="kx-eyebrow">Volume</p><h2 id="teams-volume-title" className="kx-display">Priced for your team size.</h2></div>
              <p className="kx-lede">Volume discounts available — request a quote.</p>
            </div>
            <ul className="kx-tm-bands" role="list">
              {QUANTITY_BANDS.map((band) => (
                <li key={band} data-reveal><span className="kx-tm-band">{band}</span><span className="kx-tm-band-label">cards</span></li>
              ))}
            </ul>
            <div className="kx-tm-band-cta" data-reveal>
              <a href="#quote" onClick={goToQuote} className="kx-btn kx-btn-gold" data-testid="button-teams-volume-quote">Request a quote <ArrowRight aria-hidden="true" /></a>
            </div>
          </div>
        </section>

        <section className="kx-section kx-rule" aria-labelledby="teams-finishes-title">
          <div className="kx-shell">
            <div className="kx-heading-row" data-reveal>
              <div><p className="kx-eyebrow">Card finishes</p><h2 id="teams-finishes-title" className="kx-display">Choose the finish. Add your logo.</h2></div>
              <Link href="/nfc-products" className="kx-link" data-testid="link-teams-nfc-products">Need menu tags, wristbands or stickers? See NFC products <ArrowRight aria-hidden="true" /></Link>
            </div>
            <ul className="kx-tm-finishes" role="list">
              {finishes.map((f) => (
                <li key={f.name} data-reveal>
                  <h3>{f.name}</h3>
                  <p>{f.body}</p>
                  <span className="kx-tm-note">{f.note}</span>
                  <Link href={f.href} className="kx-link" data-testid={`link-teams-finish-${f.name.toLowerCase()}`}>View {f.name} <ArrowRight aria-hidden="true" /></Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="kx-section kx-faq kx-rule" aria-labelledby="teams-faq-title">
          <div className="kx-shell kx-faq-grid">
            <div data-reveal><p className="kx-eyebrow">Questions</p><h2 id="teams-faq-title" className="kx-display">Team orders, answered.</h2></div>
            <div>{faqs.map((f) => <details key={f.q}><summary>{f.q}<Plus aria-hidden="true" /></summary><p>{f.a}</p></details>)}</div>
          </div>
        </section>

        <section id="quote" className="kx-section kx-np-quote kx-rule" aria-labelledby="teams-quote-title">
          <div className="kx-shell kx-np-quote-inner">
            <div className="kx-np-quote-intro">
              <p className="kx-eyebrow">Request a team quote</p>
              <h2 id="teams-quote-title" className="kx-display">Equip your whole team.</h2>
              <p className="kx-lede">Tell us your team size, the finish you like and when you need the cards. We'll reply with options and pricing.</p>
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

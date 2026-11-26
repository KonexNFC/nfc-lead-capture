import { useEffect, useState } from "react";
import { Link, useLocation } from "wouter";
import { ArrowRight, Menu, X } from "lucide-react";
import { KonexLogo } from "@/components/konex/KonexLogo";
import "./site-chrome.css";

const navigation = [
  { href: "/konex-cards", label: "NFC Cards", id: "konex-cards" },
  { href: "/nfc-products", label: "NFC Products", id: "nfc-products" },
  { href: "/teams", label: "Teams", id: "teams" },
  { href: "/pricing", label: "Pricing", id: "pricing" },
  { href: "/#use-cases", label: "Use cases", id: "use-cases" },
  { href: "/what-is-nfc", label: "What is NFC?", id: "what-is-nfc" },
];

/** Shared site header used on the homepage and every public marketing page. */
export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => { setMenuOpen(false); }, [location]);

  useEffect(() => {
    if (!menuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        document.getElementById("kx-menu-toggle")?.focus();
      }
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  const renderLink = (item: typeof navigation[number], prefix: string) => {
    const isCurrent = !item.href.includes("#") && (location === item.href || location.startsWith(`${item.href}/`));
    const props = {
      "data-testid": `${prefix}-${item.id}`,
      "aria-current": isCurrent ? ("page" as const) : undefined,
      onClick: () => setMenuOpen(false),
    };
    // Hash links target homepage sections, so use plain anchors for native scrolling.
    return item.href.includes("#")
      ? <a key={item.id} href={item.href} {...props}>{item.label}</a>
      : <Link key={item.id} href={item.href} {...props}>{item.label}</Link>;
  };

  return (
    <header className="kx-site-header">
      <a href="#kx-main" className="kx-site-skip">Skip to content</a>
      <div className="kx-site-shell kx-site-header-inner">
        <Link href="/" className="kx-site-brand" aria-label="KONEX home" data-testid="link-logo"><KonexLogo height={35} /></Link>
        <nav className="kx-site-nav" aria-label="Main navigation">
          {navigation.map((item) => renderLink(item, "nav"))}
        </nav>
        <div className="kx-site-account">
          <Link href="/auth" data-testid="button-login">Log in</Link>
          <Link href="/konex-cards" className="kx-site-cta" data-testid="button-nav-get-card">Get your card <ArrowRight aria-hidden="true" /></Link>
          <button id="kx-menu-toggle" className="kx-site-menu-button" type="button" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen} aria-controls="kx-mobile-menu" onClick={() => setMenuOpen(!menuOpen)} data-testid="button-nav-menu">
            {menuOpen ? <X size={21} aria-hidden="true" /> : <Menu size={21} aria-hidden="true" />}
          </button>
        </div>
      </div>
      {menuOpen && (
        <nav id="kx-mobile-menu" className="kx-site-mobile-nav" aria-label="Mobile navigation">
          {navigation.map((item) => renderLink(item, "menu"))}
          <Link href="/konex-cards" onClick={() => setMenuOpen(false)} data-testid="menu-get-card">Get your card</Link>
          <Link href="/auth?tab=register" onClick={() => setMenuOpen(false)}>Create your free digital profile</Link>
          <Link href="/auth" onClick={() => setMenuOpen(false)} data-testid="menu-login">Log in</Link>
        </nav>
      )}
    </header>
  );
}

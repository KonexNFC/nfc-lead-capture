import type { CSSProperties, ReactNode } from "react";
import {
  CalendarDays, ChevronRight, FileText, Globe, Instagram, Linkedin, Mail, MapPin,
  MessageCircle, Phone, PlayCircle, Star, UtensilsCrossed, Building2,
} from "lucide-react";

/**
 * Three floating phones showing example KONEX profiles in different themes.
 * Each screen scrolls by itself on a loop. Decorative only: made-up people and
 * businesses, and only features KONEX profiles really have (links, PDFs, menus,
 * booking, reviews, video, address, Save contact and the lead form).
 */

type Tile = { icon: ReactNode; label: string; sub?: string };
type Example = {
  theme: string;
  variant: "corporate" | "luxury" | "warm";
  initials: string;
  name: string;
  role: string;
  place: string;
  cta: string;
  tiles: Tile[];
};

const examples: Example[] = [
  {
    theme: "Minimal Corporate",
    variant: "corporate",
    initials: "HC",
    name: "Hannah Cole",
    role: "Head of Partnerships",
    place: "Fieldstone Logistics · Manchester",
    cta: "Book a meeting",
    tiles: [
      { icon: <Linkedin />, label: "LinkedIn" },
      { icon: <Mail />, label: "Email me" },
      { icon: <FileText />, label: "Company brochure", sub: "PDF" },
      { icon: <Globe />, label: "fieldstone-logistics.co.uk" },
    ],
  },
  {
    theme: "Luxury Black",
    variant: "luxury",
    initials: "MR",
    name: "Marcus Reid",
    role: "Property Consultant",
    place: "Mayfair, London",
    cta: "Book a viewing",
    tiles: [
      { icon: <Building2 />, label: "Current listings" },
      { icon: <PlayCircle />, label: "Watch the property tour", sub: "Video" },
      { icon: <MessageCircle />, label: "WhatsApp" },
      { icon: <Star />, label: "Read our Google reviews" },
    ],
  },
  {
    theme: "Personal Brand",
    variant: "warm",
    initials: "O&E",
    name: "Olive & Ember",
    role: "Wood-fired kitchen",
    place: "Park Row, Bristol",
    cta: "Book a table",
    tiles: [
      { icon: <UtensilsCrossed />, label: "See the menu" },
      { icon: <Star />, label: "Leave us a review" },
      { icon: <Instagram />, label: "Instagram" },
      { icon: <MapPin />, label: "12 Park Row, Bristol", sub: "Directions" },
    ],
  },
];

function PhoneScreen({ ex }: { ex: Example }) {
  return (
    <div className="kx-show-scroll">
      <div className="kx-show-cover" />
      <div className="kx-show-avatar">{ex.initials}</div>
      <strong className="kx-show-name">{ex.name}</strong>
      <span className="kx-show-role">{ex.role}</span>
      <span className="kx-show-place">{ex.place}</span>
      <div className="kx-show-quick">
        <i><Phone /></i><i><Mail /></i><i><MessageCircle /></i>
      </div>
      <span className="kx-show-cta"><CalendarDays />{ex.cta}</span>
      <span className="kx-show-save">Save contact</span>
      <ul className="kx-show-tiles">
        {ex.tiles.map((t) => (
          <li key={t.label}>{t.icon}<span>{t.label}{t.sub && <small>{t.sub}</small>}</span><ChevronRight /></li>
        ))}
      </ul>
      <div className="kx-show-form">
        <b>Share your details</b>
        <span>Your name</span>
        <span>Email</span>
        <em>Send</em>
      </div>
    </div>
  );
}

export function ProfileShowcase() {
  return (
    <figure className="kx-show" data-reveal>
      <div className="kx-show-stage" aria-hidden="true">
        {examples.map((ex, i) => (
          <div key={ex.name} className="kx-show-item" style={{ "--i": i } as CSSProperties}>
            <div className={`kx-show-phone kx-show-${ex.variant}`}>
              <div className="kx-show-notch" />
              <div className="kx-show-screen"><PhoneScreen ex={ex} /></div>
            </div>
            <span className="kx-show-label">{ex.theme}</span>
          </div>
        ))}
      </div>
      <figcaption>Illustrative examples. The people and businesses are made up.</figcaption>
    </figure>
  );
}

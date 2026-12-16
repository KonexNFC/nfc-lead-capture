import { Globe } from "lucide-react";
import { SiFacebook, SiInstagram, SiLinkedin, SiTiktok, SiX, SiYoutube } from "react-icons/si";
import type { IconType } from "react-icons";

/**
 * Social link tiles for the homepage illustrations. Mirrors how real KONEX
 * profiles show social links (brand-coloured tiles with a label underneath).
 */
const SOCIALS: Record<string, { icon: IconType | typeof Globe; label: string; bg: string }> = {
  linkedin: { icon: SiLinkedin, label: "LinkedIn", bg: "#0A66C2" },
  instagram: { icon: SiInstagram, label: "Instagram", bg: "radial-gradient(circle at 30% 107%, #fdf497 0%, #fd5949 45%, #d6249f 60%, #285AEB 90%)" },
  x: { icon: SiX, label: "X", bg: "#1a1a1a" },
  tiktok: { icon: SiTiktok, label: "TikTok", bg: "#1a1a1a" },
  facebook: { icon: SiFacebook, label: "Facebook", bg: "#1877F2" },
  youtube: { icon: SiYoutube, label: "YouTube", bg: "#FF0000" },
  website: { icon: Globe, label: "Website", bg: "#6366F1" },
};

export type MockSocialKey = keyof typeof SOCIALS;

export function MockSocials({ items, className = "" }: { items: MockSocialKey[]; className?: string }) {
  return (
    <ul className={`kx-socials ${className}`} style={{ gridTemplateColumns: `repeat(${items.length}, minmax(0, 1fr))` }}>
      {items.map((key) => {
        const s = SOCIALS[key];
        const Icon = s.icon;
        return (
          <li key={key}>
            <i style={{ background: s.bg }}><Icon /></i>
            <span>{s.label}</span>
          </li>
        );
      })}
    </ul>
  );
}

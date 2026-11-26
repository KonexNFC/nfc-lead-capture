/**
 * FAQ copy shown on public pages. Shared with the server so the FAQPage
 * structured data always matches what visitors see.
 */
export interface Faq {
  question: string;
  answer: string;
}

export const HOMEPAGE_FAQS: Faq[] = [
  { question: "Does the other person need an app?", answer: "No. A tap with an NFC-enabled phone opens your profile in their browser. They can also scan the QR code on your card." },
  { question: "What if their phone doesn’t support NFC?", answer: "They can scan the QR code instead, or you can share your profile link by message or email." },
  { question: "Can I change my details later?", answer: "Yes. Update your profile from your dashboard at any time. Your card points to the same profile, so there's nothing to reprint." },
  { question: "Do I need a subscription?", answer: "No. Your profile is free; Pro adds premium themes and extras." },
  { question: "Can I use KONEX for my team?", answer: "Yes. Assign cards to your team, add your company branding and see taps and leads per person from one dashboard." },
  { question: "Can you supply custom NFC products for my business?", answer: "Yes. We supply menu tags, wristbands, stickers, review stands, key fobs and smart poster tags with your logo and colours — and can create something bespoke. Request a quote and we'll come back with options." },
];

export const TEAMS_FAQS: Faq[] = [
  { question: "Is there a minimum order?", answer: "Team orders start at 10 cards. For fewer, you can order cards individually from the cards page." },
  { question: "How long does it take?", answer: "Premium and Elite cards are on pre-order and ship in 4–6 weeks. Include your deadline in the quote request and we'll confirm timings." },
  { question: "What happens when someone leaves?", answer: "Reassign their card to a new starter from the team dashboard. There's no need to order a new card." },
  { question: "Does my team need an app?", answer: "No. Cards work with the phone's built-in NFC or camera, and the people they meet don't need an app either." },
];

export const PRICING_FAQS: Faq[] = [
  { question: "Is there a contract?", answer: "No. Pro is billed monthly or yearly and you can cancel at any time." },
  { question: "What happens to my card if I stop Pro?", answer: "It keeps working. Your profile moves to the Free plan, so your card, lead form and analytics all carry on." },
  { question: "Which currency are prices in?", answer: "All prices are in pounds sterling (GBP)." },
];

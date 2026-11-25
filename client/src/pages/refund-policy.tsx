import { useEffect } from "react";
import { Link } from "wouter";
import { Shield, Mail, AlertCircle, CheckCircle2, Clock, CreditCard, PackageX, PenLine, CalendarX, Smartphone } from "lucide-react";
import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";

const LAST_UPDATED = "25 November 2026";
const SUPPORT_EMAIL = "support@konexnfc.com";
const PAGE_DESCRIPTION =
  "KONEX refund and return policy for NFC business cards and digital profiles sold in the UK: 14-day returns, faulty items, pre-order cancellations and refund timing.";

interface PolicySection {
  id: string;
  icon: typeof Shield;
  iconColor: string;
  title: string;
  intro?: string;
  items?: string[];
  body?: string;
}

const sections: PolicySection[] = [
  {
    id: "returns-window",
    icon: CheckCircle2,
    iconColor: "#34d399",
    title: "14-day returns on unused cards",
    intro:
      "In line with the UK Consumer Contracts Regulations, you can cancel your order and return a card for any reason within 14 days of the day you receive it, provided that:",
    items: [
      "The card is unused, undamaged and in its original packaging",
      "The card has not been engraved or personalised for you",
      "You tell us you want to return it within 14 days of delivery and send it back within 14 days of telling us",
    ],
    body: "Unless the card is faulty or we sent you the wrong item, you are responsible for the cost of returning it to us.",
  },
  {
    id: "personalised",
    icon: PenLine,
    iconColor: "#fbbf24",
    title: "Engraved and personalised cards",
    body:
      "Cards engraved with your name, title, logo or other custom details are made to your specification, so the 14-day change-of-mind right does not apply. Engraved or personalised cards can only be returned if they are faulty, damaged on arrival, or not as described. Please check your engraving text carefully before you pay.",
  },
  {
    id: "faulty",
    icon: PackageX,
    iconColor: "#f87171",
    title: "Faulty or damaged on arrival",
    intro: "If your card arrives damaged, does not tap or scan correctly, or is not what you ordered:",
    items: [
      "Email us within 30 days of delivery with your order number, a short description of the problem and a photo of the card",
      "We may first help you troubleshoot — many tap issues are fixed by checking the phone's NFC settings",
      "If the card is faulty, we will offer a free replacement or a full refund, including any reasonable return postage",
    ],
    body: "This does not affect your statutory rights under the Consumer Rights Act 2015.",
  },
  {
    id: "pre-orders",
    icon: CalendarX,
    iconColor: "#a78bfa",
    title: "Pre-order cancellations",
    body:
      "Premium and Elite cards are currently sold on pre-order and ship in 4–6 weeks. You can cancel a pre-order at any time before it is dispatched, including engraved orders, and receive a full refund. Once a pre-order has been dispatched, the returns rules above apply.",
  },
  {
    id: "digital-profiles",
    icon: Smartphone,
    iconColor: "#60a5fa",
    title: "Digital profiles",
    body:
      "Creating and using a KONEX digital profile is free, so there is nothing to refund. You can delete your profile at any time from your dashboard.",
  },
  {
    id: "how-to-return",
    icon: Mail,
    iconColor: "#60a5fa",
    title: "How to request a return or cancellation",
    intro: `Email ${SUPPORT_EMAIL} with:`,
    items: [
      "Your order number and the email address you used at checkout",
      "Whether you are returning, reporting a fault, or cancelling a pre-order",
      "For faulty or damaged cards, a photo of the problem",
    ],
    body: "We will reply with return instructions. Please do not send a card back before we have confirmed the return address.",
  },
  {
    id: "refund-timing",
    icon: CreditCard,
    iconColor: "#34d399",
    title: "When you will be refunded",
    body:
      "Once your return or cancellation is approved, we refund you within 3–5 business days to the PayPal account or card you paid with through PayPal. For returned cards, approval happens when the card reaches us and has been checked. Your bank or PayPal may take a little longer to show the refund.",
  },
  {
    id: "misuse",
    icon: AlertCircle,
    iconColor: "#f87171",
    title: "Fraud and misuse",
    body:
      "We may refuse a refund where there is clear evidence of fraud or misuse of this policy. This never limits your legal rights for faulty items.",
  },
];

export default function RefundPolicyPage() {
  useEffect(() => {
    document.title = "Refund & Return Policy | KONEX";
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.setAttribute("name", "description");
      document.head.appendChild(meta);
    }
    meta.setAttribute("content", PAGE_DESCRIPTION);
    return () => { document.title = "KONEX - Digital Business Cards"; };
  }, []);

  return (
    <div className="min-h-screen" style={{ background: "#13131A", color: "#fff" }}>
      <SiteHeader />

      <main id="kx-main" className="max-w-3xl mx-auto px-4 py-16">
        <div className="mb-12">
          <div
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium mb-5"
            style={{ background: "rgba(59,130,246,0.12)", color: "#60a5fa", border: "1px solid rgba(59,130,246,0.25)" }}
          >
            <Shield size={12} aria-hidden="true" /> Legal policy
          </div>
          <h1 className="text-3xl md:text-4xl font-bold mb-4" data-testid="heading-refund-policy">
            Refund &amp; Return Policy
          </h1>
          <p
            className="inline-flex items-center gap-2 text-sm rounded-lg px-3 py-2"
            style={{ color: "#d1d5db", background: "#1E1E28", border: "1px solid rgba(255,255,255,0.07)" }}
            data-testid="text-last-updated"
          >
            <Clock size={14} aria-hidden="true" /> Last updated: {LAST_UPDATED}
          </p>
        </div>

        <div
          className="rounded-2xl p-6 mb-10"
          style={{ background: "#1E1E28", border: "1px solid rgba(255,255,255,0.07)" }}
          data-testid="block-overview"
        >
          <h2 className="text-lg font-semibold mb-2">Overview</h2>
          <p className="text-sm leading-relaxed" style={{ color: "#9ca3af" }}>
            This policy covers KONEX NFC business cards and KONEX digital profiles bought from
            konexnfc.com by customers in the UK. It explains how to return a card, what happens if
            something arrives faulty, how pre-order cancellations work and when you will get your money
            back. It sits alongside, and does not reduce, your statutory rights as a consumer.
          </p>
        </div>

        <div className="space-y-6 mb-12">
          {sections.map((s) => {
            const Icon = s.icon;
            return (
              <section
                key={s.id}
                className="rounded-2xl p-6"
                style={{ background: "#1E1E28", border: "1px solid rgba(255,255,255,0.07)" }}
                aria-labelledby={`refund-${s.id}`}
                data-testid={`section-${s.id}`}
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0" style={{ background: `${s.iconColor}18` }}>
                    <Icon size={18} style={{ color: s.iconColor }} aria-hidden="true" />
                  </div>
                  <h2 id={`refund-${s.id}`} className="text-lg font-semibold">{s.title}</h2>
                </div>
                {s.intro && <p className="text-sm mb-3 leading-relaxed" style={{ color: "#9ca3af" }}>{s.intro}</p>}
                {s.items && (
                  <ul className="space-y-2 mb-3">
                    {s.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm" style={{ color: "#d1d5db" }}>
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0" style={{ background: s.iconColor }} />
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
                {s.body && <p className="text-sm leading-relaxed" style={{ color: "#9ca3af" }}>{s.body}</p>}
              </section>
            );
          })}
        </div>

        <div
          className="rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4"
          style={{ background: "rgba(59,130,246,0.07)", border: "1px solid rgba(59,130,246,0.2)" }}
          data-testid="block-contact"
        >
          <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ background: "rgba(59,130,246,0.15)" }}>
            <Mail size={20} style={{ color: "#60a5fa" }} aria-hidden="true" />
          </div>
          <div>
            <p className="font-semibold text-sm mb-1">Need help with an order?</p>
            <p className="text-sm" style={{ color: "#9ca3af" }}>
              Email us at{" "}
              <a href={`mailto:${SUPPORT_EMAIL}`} className="underline" style={{ color: "#60a5fa" }} data-testid="link-support-email">
                {SUPPORT_EMAIL}
              </a>{" "}
              with your order number.
            </p>
          </div>
        </div>

        <div className="mt-10 text-center">
          <Link href="/" className="text-sm underline" style={{ color: "#9ca3af" }} data-testid="link-back-home">
            ← Back to home
          </Link>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}

import { Link } from "wouter";
import { Shield, Database, Share2, Lock, UserCheck, Cookie, RefreshCw, Mail, PawPrint } from "lucide-react";
import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";

type PolicySection = {
  id: string;
  icon: typeof Shield;
  iconColor: string;
  title: string;
  body: string;
  items?: string[];
  after?: string;
  email?: boolean;
};

const sections: PolicySection[] = [
  {
    id: "information-we-collect",
    icon: Database,
    iconColor: "#60a5fa",
    title: "1. Information We Collect",
    body: "We collect the following types of information to provide and improve our services:",
    items: [
      "Personal details (name, email address, phone number)",
      "Profile content (links, social media handles, business information)",
      "Details that visitors choose to send through a profile's contact form (name, contact details, message)",
      "Device and browser data (IP address, cookies, analytics)",
      "When a KONEX card or tag is tapped or scanned, the approximate town and country it was opened from, worked out from the internet connection",
      "Payment data (processed securely by PayPal — we do not see or store your card details)",
    ],
  },
  {
    id: "how-we-use",
    icon: UserCheck,
    iconColor: "#34d399",
    title: "2. How We Use Your Information",
    body: "Your data is used to:",
    items: [
      "Deliver and manage your digital profile",
      "Enable NFC and QR sharing functionality",
      "Pass on messages and contact details that visitors send to a profile owner",
      "Email a visitor the profile owner's contact details, once, if they tick the box to ask for it",
      "Process payments and subscriptions",
      "Improve platform performance and user experience",
      "Communicate service updates and support responses",
    ],
  },
  {
    id: "pet-tags",
    icon: PawPrint,
    iconColor: "#2dd4bf",
    title: "3. Pet Tags & Finding a Lost Pet",
    body: "This section applies if you use a KONEX pet tag, or if you find a pet wearing one.",
    items: [
      "Pet owners: we store the pet details you add, such as name, photo, breed, health notes and vet details. Only the details you choose are shown on your pet's public page. Your home address is hidden unless you choose to show it.",
      "Lost mode: while you have marked your pet as lost, we email you when the tag is tapped or scanned, with the approximate town or area it was opened from. This is worked out from the finder's internet connection, so it is an estimate and can be miles out.",
      "If you find a pet and tap the \"I found\" button, we collect the name, phone number and message you enter and send them to the pet's owner so they can contact you.",
      "Your precise location is only collected if you tap \"Share my location\" and allow it on your phone. We record your location once, at that moment, and send it to the owner with a map link. We do not track you in the background or after you leave the page. Sharing your location is optional — you can contact the owner without it.",
      "Found reports, including any location you shared, are kept in the owner's account so they can follow up. They are deleted when the owner deletes the pet's profile or their account, or sooner if you ask us.",
      "We use finders' details with their consent, and in the owner's interest in getting their pet home. We do not use them for marketing and do not share them with anyone other than the pet's owner.",
    ],
    after: "If you shared your details or location as a finder and want them deleted, email",
    email: true,
  },
  {
    id: "data-sharing",
    icon: Share2,
    iconColor: "#a78bfa",
    title: "4. Data Sharing",
    body: "We do not sell your data. We only share data with:",
    items: [
      "The profile owner, for details a visitor or pet finder chooses to send them",
      "Payment processors (PayPal)",
      "Hosting, email and infrastructure providers that run the service for us",
      "Legal authorities if required by law",
    ],
  },
  {
    id: "data-storage-security",
    icon: Lock,
    iconColor: "#f87171",
    title: "5. Data Storage & Security",
    body: "Data is stored on secure servers with encryption protocols in place. We implement industry-standard security measures to protect your information. However, no system is 100% secure and we cannot guarantee absolute security of your data.",
  },
  {
    id: "your-rights",
    icon: UserCheck,
    iconColor: "#f59e0b",
    title: "6. Your Rights (UK GDPR)",
    body: "Under UK GDPR, you have the right to:",
    items: [
      "Access your personal data",
      "Correct inaccurate data",
      "Request deletion of your data",
      "Object to processing",
      "Withdraw your consent at any time, where we rely on it (for example, a location you shared as a pet finder)",
    ],
    after: "Requests can be sent to:",
    email: true,
  },
  {
    id: "cookies",
    icon: Cookie,
    iconColor: "#fb923c",
    title: "7. Cookies",
    body: "We use cookies for analytics and performance tracking. You can disable cookies at any time via your browser settings, though this may affect some functionality of the platform.",
  },
  {
    id: "updates",
    icon: RefreshCw,
    iconColor: "#60a5fa",
    title: "8. Updates to This Policy",
    body: "We may update this policy periodically to reflect changes in our practices or legal requirements. Continued use of the service after any update constitutes acceptance of the revised policy.",
  },
];

export default function PrivacyPolicyPage() {

  return (
    <div className="min-h-screen" style={{ background: "#13131A", color: "#fff" }}>
      <SiteHeader />

      <main id="kx-main" className="max-w-3xl mx-auto px-4 py-16">

        {/* Page header */}
        <div className="mb-12">
          <div
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium mb-5"
            style={{
              background: "rgba(59,130,246,0.12)",
              color: "#60a5fa",
              border: "1px solid rgba(59,130,246,0.25)",
            }}
          >
            <Shield size={12} /> Legal Policy
          </div>
          <h1 className="text-3xl md:text-4xl font-bold mb-4" data-testid="heading-privacy-policy">
            Privacy Policy
          </h1>
          <p className="text-sm leading-relaxed mb-1" style={{ color: "#9ca3af" }}>
            Effective Date: April 2025 · Last updated: 27 December 2026
          </p>
          <p className="text-sm leading-relaxed" style={{ color: "#9ca3af" }}>
            Company: Konex Digital Ltd (trading as KONEX NFC)
          </p>
        </div>

        {/* Intro block */}
        <div
          className="rounded-2xl p-6 mb-10"
          style={{ background: "#1E1E28", border: "1px solid rgba(255,255,255,0.07)" }}
          data-testid="block-overview"
        >
          <h2 className="text-lg font-semibold mb-2" style={{ color: "#fff" }}>Overview</h2>
          <p className="text-sm leading-relaxed" style={{ color: "#9ca3af" }}>
            KONEX NFC ("we", "our", "us") provides NFC-enabled digital profile services that allow users
            to share contact information and content via NFC or QR technology. This policy explains how
            we collect, use, and protect your personal information.
          </p>
        </div>

        {/* Policy sections */}
        <div className="space-y-6 mb-12">
          {sections.map((s) => {
            const Icon = s.icon;
            return (
              <div
                key={s.id}
                className="rounded-2xl p-6"
                style={{ background: "#1E1E28", border: "1px solid rgba(255,255,255,0.07)" }}
                data-testid={`section-${s.id}`}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                    style={{ background: `${s.iconColor}18` }}
                  >
                    <Icon size={18} style={{ color: s.iconColor }} />
                  </div>
                  <h2 className="text-lg font-semibold">{s.title}</h2>
                </div>
                <p className={`text-sm leading-relaxed ${s.items ? "mb-3" : ""}`} style={{ color: "#9ca3af" }}>{s.body}</p>
                {s.items && (
                  <ul className="space-y-2">
                    {s.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm" style={{ color: "#d1d5db" }}>
                        <span
                          className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0"
                          style={{ background: s.iconColor }}
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
                {s.after && (
                  <p className="text-sm mt-4" style={{ color: "#9ca3af" }}>
                    {s.after}{" "}
                    {s.email && (
                      <a
                        href="mailto:privacy@konexnfc.com"
                        className="underline"
                        style={{ color: "#60a5fa" }}
                        data-testid={`link-privacy-email-${s.id}`}
                      >
                        privacy@konexnfc.com
                      </a>
                    )}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        {/* Contact callout */}
        <div
          className="rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4"
          style={{
            background: "rgba(59,130,246,0.07)",
            border: "1px solid rgba(59,130,246,0.2)",
          }}
          data-testid="block-contact"
        >
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
            style={{ background: "rgba(59,130,246,0.15)" }}
          >
            <Mail size={20} style={{ color: "#60a5fa" }} />
          </div>
          <div>
            <p className="font-semibold text-sm mb-1">Data & Privacy Enquiries</p>
            <p className="text-sm" style={{ color: "#9ca3af" }}>
              To exercise your rights or for any privacy-related questions, contact us at{" "}
              <a
                href="mailto:privacy@konexnfc.com"
                className="underline"
                style={{ color: "#60a5fa" }}
                data-testid="link-contact-email"
              >
                privacy@konexnfc.com
              </a>
            </p>
          </div>
        </div>

        {/* Back link */}
        <div className="mt-10 text-center">
          <Link
            href="/"
            className="text-sm underline"
            style={{ color: "#6b7280" }}
            data-testid="link-back-home"
          >
            ← Back to home
          </Link>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}

import { Mail, MessageCircle, MessageSquare, Phone, Globe, Building2, Bell, Check, Nfc } from "lucide-react";

/**
 * Illustrative mockup of a KONEX profile (with lead form) and the leads dashboard.
 * Decorative only: example names, no real or invented statistics.
 */
export function AfterTheTapMockup() {
  return (
    <figure className="kx-mock">
      <div className="kx-mock-stage" aria-hidden="true">
        <div className="kx-mock-phone">
          <div className="kx-tap-flash" />
          <div className="kx-mock-notch" />
          <div className="kx-mock-cover" />
          <img className="kx-mock-photo" src="/img/alex-rivera.webp" alt="" width={72} height={72} loading="lazy" />
          <strong className="kx-mock-name">Alex Rivera</strong>
          <span className="kx-mock-role">Managing Partner</span>
          <span className="kx-mock-company"><Building2 />Rivera &amp; Co. Property · London</span>
          <div className="kx-mock-actions">
            <span><i className="kx-mock-call"><Phone /></i>Call</span>
            <span><i className="kx-mock-text"><MessageSquare /></i>Text</span>
            <span><i className="kx-mock-wa"><MessageCircle /></i>WhatsApp</span>
            <span><i className="kx-mock-mail"><Mail /></i>Email</span>
          </div>
          <ul className="kx-mock-contact">
            <li><Phone />+44 7700 900 418</li>
            <li><Mail />alex@riveraandco.co.uk</li>
            <li><Globe />riveraandco.co.uk</li>
          </ul>
          <div className="kx-mock-buttons">
            <span className="kx-mock-save">Save Contact</span>
            <span className="kx-mock-submit">Exchange Contact</span>
          </div>
        </div>

        <div className="kx-mock-dash">
          <div className="kx-mock-dash-head"><strong>Leads</strong><span className="kx-mock-pill">New</span></div>
          <ul className="kx-mock-leads">
            <li><span className="kx-mock-dot" /><div><b>Priya Shah</b><small>Northlane · via NFC tap</small></div><em>now</em></li>
            <li><span /><div><b>Tom Becker</b><small>Halden Group · via QR scan</small></div><em>2h</em></li>
            <li><span /><div><b>Ana Lima</b><small>Studio Lima · via link</small></div><em>1d</em></li>
          </ul>
          <div className="kx-mock-dash-head"><strong>Clicks</strong></div>
          <ul className="kx-mock-bars">
            <li><span>Call</span><i style={{ width: "78%" }} /></li>
            <li><span>WhatsApp</span><i style={{ width: "62%" }} /></li>
            <li><span>Email</span><i style={{ width: "44%" }} /></li>
            <li><span>Links</span><i style={{ width: "30%" }} /></li>
          </ul>
        </div>

        <div className="kx-mock-toast"><Bell /><div><b>New lead</b><small>Priya Shah shared her details</small></div></div>

        {/* Tap demo (animated on loop once in view): card taps the phone, then the contact is saved and the lead arrives. */}
        <span className="kx-tap-ring" />
        <span className="kx-tap-ring kx-tap-ring-2" />
        <div className="kx-tap-card"><span className="kx-tap-card-logo">KONEX</span><Nfc /></div>
        <div className="kx-tap-saved"><Check /><b>Contact saved</b></div>
      </div>
      <figcaption>Illustration of a KONEX profile and lead dashboard.</figcaption>
    </figure>
  );
}

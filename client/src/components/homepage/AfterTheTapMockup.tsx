import { Mail, MessageCircle, MessageSquare, Phone, Building2, Bell, Nfc, Compass, Flashlight, Camera, Lock, RotateCw } from "lucide-react";
import { MockSocials } from "./MockSocials";

/**
 * Illustrative mockup of a KONEX profile (with lead form) and the leads dashboard.
 * Decorative only: example names, no real or invented statistics.
 *
 * The phone is drawn as an iPhone. Once in view it loops a tap demo that follows the
 * real iOS flow: lock screen → card tapped at the top of the phone → "NFC Tag" banner
 * → Alex's profile opens in Safari → visitor taps Exchange Contact → new lead arrives.
 */

/** iOS-style status bar icons (filled, like the real ones). */
function StatusIcons() {
  return (
    <span className="kx-iph-icons">
      <svg viewBox="0 0 18 12" aria-hidden="true"><rect x="0" y="8" width="3" height="4" rx="1" /><rect x="5" y="5.5" width="3" height="6.5" rx="1" /><rect x="10" y="3" width="3" height="9" rx="1" /><rect x="15" y="0" width="3" height="12" rx="1" /></svg>
      <svg viewBox="0 0 16 12" aria-hidden="true"><path d="M8 2.2c2.3 0 4.4.9 6 2.4l1.2-1.3A10.4 10.4 0 0 0 8 .4 10.4 10.4 0 0 0 .8 3.3L2 4.6a8.6 8.6 0 0 1 6-2.4Zm0 3.6c1.3 0 2.5.5 3.4 1.3l1.2-1.3A6.8 6.8 0 0 0 8 4a6.8 6.8 0 0 0-4.6 1.8l1.2 1.3c.9-.8 2.1-1.3 3.4-1.3Zm0 3.5c-.5 0-1 .2-1.3.5L8 11.2l1.3-1.4c-.3-.3-.8-.5-1.3-.5Z" /></svg>
      <svg viewBox="0 0 27 12" aria-hidden="true"><rect x=".5" y=".5" width="23" height="11" rx="3.5" fill="none" stroke="currentColor" opacity=".4" /><rect x="2" y="2" width="20" height="8" rx="2" /><path d="M25 4v4c.8-.3 1.3-1.1 1.3-2S25.8 4.3 25 4Z" opacity=".45" /></svg>
    </span>
  );
}

export function AfterTheTapMockup() {
  return (
    <figure className="kx-mock">
      <div className="kx-mock-stage" aria-hidden="true">
        <div className="kx-mock-phone">
          <span className="kx-iph-btn kx-iph-action" />
          <span className="kx-iph-btn kx-iph-vol-up" />
          <span className="kx-iph-btn kx-iph-vol-down" />
          <span className="kx-iph-btn kx-iph-power" />

          <div className="kx-iph-screen">
            {/* Safari, showing Alex's KONEX profile */}
            <div className="kx-iph-safari">
              <span className="kx-iph-time">9:41</span>
              <div className="kx-mock-profile">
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
                <MockSocials items={["linkedin", "instagram", "x", "website"]} className="kx-mock-socials" />
                <div className="kx-mock-buttons">
                  <span className="kx-mock-save">Save Contact</span>
                  <span className="kx-mock-submit">Exchange Contact</span>
                </div>
              </div>
              <div className="kx-iph-urlbar">
                <span className="kx-iph-aa">AA</span>
                <span className="kx-iph-url"><Lock />konexnfc.com</span>
                <RotateCw />
              </div>
            </div>

            {/* Lock screen */}
            <div className="kx-tap-lock">
              <Lock className="kx-iph-lock-icon" />
              <span className="kx-iph-date">Wednesday 16 December</span>
              <span className="kx-iph-lock-time">9:41</span>
              <span className="kx-iph-quick kx-iph-quick-l"><Flashlight /></span>
              <span className="kx-iph-quick kx-iph-quick-r"><Camera /></span>
            </div>

            {/* iOS banner shown when an NFC tag is read */}
            <div className="kx-iph-banner">
              <i><Compass /></i>
              <div><b>NFC Tag</b><span>Open “konexnfc.com” in Safari</span></div>
              <em>now</em>
            </div>

            <StatusIcons />
            <div className="kx-iph-island" />
            <div className="kx-tap-flash" />
            <div className="kx-iph-home" />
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

        <span className="kx-tap-ring" />
        <span className="kx-tap-ring kx-tap-ring-2" />
        <div className="kx-tap-card"><span className="kx-tap-card-logo">KONEX</span><Nfc /></div>
      </div>
      <figcaption>Illustration of a KONEX profile and lead dashboard.</figcaption>
    </figure>
  );
}

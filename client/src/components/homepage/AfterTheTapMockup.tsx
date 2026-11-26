import { Mail, MessageCircle, Phone, Link2, Bell } from "lucide-react";

/**
 * Illustrative mockup of a KONEX profile (with lead form) and the leads dashboard.
 * Decorative only: example names, no real or invented statistics.
 */
export function AfterTheTapMockup() {
  return (
    <figure className="kx-mock">
      <div className="kx-mock-stage" aria-hidden="true">
        <div className="kx-mock-phone">
          <div className="kx-mock-notch" />
          <div className="kx-mock-avatar">AR</div>
          <strong className="kx-mock-name">Alex Rivera</strong>
          <span className="kx-mock-role">Partner · Rivera & Co.</span>
          <div className="kx-mock-actions">
            <span><Phone /></span><span><MessageCircle /></span><span><Mail /></span><span><Link2 /></span>
          </div>
          <div className="kx-mock-form">
            <small>Share your details with Alex</small>
            <span className="kx-mock-input">Priya Shah</span>
            <span className="kx-mock-input">priya@northlane.co</span>
            <span className="kx-mock-input kx-mock-input-muted">Company</span>
            <span className="kx-mock-submit">Exchange contact</span>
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
      </div>
      <figcaption>Illustration of a KONEX profile and lead dashboard.</figcaption>
    </figure>
  );
}

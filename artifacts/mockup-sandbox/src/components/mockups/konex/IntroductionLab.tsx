import { useState } from "react";
import { ArrowDown, ArrowRight, Check, CheckCheck, ContactRound, Download, Mail, MoveUpRight, Nfc, Radio, RotateCcw, ShieldCheck, Smartphone, Sparkles, Users } from "lucide-react";
import "./IntroductionLab.css";

const editions = [
  { name: "Basic", price: "£19.99", finish: "Matte finish. Everyday confidence.", material: "Durable PVC", delivery: "Free delivery", background: "#294139", url: "/konex-cards/basic" },
  { name: "Premium", price: "£49.99", finish: "Brushed metal. A little more presence.", material: "Brushed metal", delivery: "Pre-order · 4–6 weeks", background: "linear-gradient(125deg,#9daba2,#d6ddd1 46%,#84958b)", url: "/konex-cards/premium" },
  { name: "Elite", price: "£79.99", finish: "Personally engraved. Entirely yours.", material: "Carbon or gold", delivery: "Pre-order · 4–6 weeks", background: "linear-gradient(120deg,#786242,#c2a475,#8b7048)", url: "/konex-cards/elite" },
];

export function IntroductionLab() {
  const [step, setStep] = useState(0);
  const [edition, setEdition] = useState(0);
  const [saved, setSaved] = useState(false);
  const [lead, setLead] = useState({ name: "", email: "" });
  const [sent, setSent] = useState(false);
  const selected = editions[edition];
  const reset = () => { setStep(0); setSaved(false); setSent(false); };
  const saveContact = () => {
    const blob = new Blob(["BEGIN:VCARD\nVERSION:3.0\nFN:Alex Morgan\nORG:Form Studio\nEMAIL:alex@example.com\nEND:VCARD"], { type: "text/vcard" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = "alex-morgan-demo.vcf"; a.click(); URL.revokeObjectURL(url); setSaved(true);
  };
  return (
    <div className="intro-lab">
      <div className="il-shell">
        <header className="il-nav">
          <a className="il-brand" href="#" aria-label="KONEX home">konex<Nfc size={20} strokeWidth={2} /></a>
          <nav className="il-navlinks" aria-label="Main navigation">
            <a href="#il-experience">The experience</a><a href="#il-cards" className="il-navextra">Our cards</a><a href="#il-teams" className="il-navextra">For teams</a><a className="il-login" href="/auth">Log in <MoveUpRight size={11} style={{ display: "inline", marginLeft: 5 }} /></a>
          </nav>
        </header>
        <main>
          <section className="il-hero" id="il-experience">
            <div className="il-eyebrow"><span className="il-dot" /> Good connections start here</div>
            <h1>Less exchanging.<br /><em>More connecting.</em></h1>
            <p className="il-lede">Your details, shared in a tap. Their details, ready to follow up.<br className="il-navextra" /> A business card that keeps the conversation going.</p>
            <div className="il-lab">
              <div className="il-labbar"><span>A first introduction, reimagined</span><span className="il-live"><i /> Interactive demo</span></div>
              <div className="il-stage">
                <div className="il-object">
                  <button className="il-card" onClick={() => setStep(step === 0 ? 1 : 0)} aria-label="Tap KONEX card to open example profile">
                    <span className="il-cardword">konex</span><Nfc size={23} /><small>ONE CARD. EVERY CONNECTION.</small><span className="il-cardname">Alex M.</span>
                  </button>
                  <p className="il-taplabel"><Sparkles size={12} /> {step === 0 ? "Go on, tap the card" : "One tap. No app needed."}</p>
                </div>
                <ArrowRight className="il-connector" size={20} strokeWidth={1} />
                <div className="il-phone" aria-live="polite">
                  <div className="il-notch" />
                  {step === 0 ? <div className="il-phoneblank"><Radio size={31} strokeWidth={1} /><span>A new connection<br />is one tap away.</span><small style={{ fontSize: 7 }}>NO APP. NO TYPING.</small></div> :
                    step === 1 ? <div className="il-profile">
                      <div className="il-avatar">am</div><h3>Alex Morgan</h3><p>Founder · Form Studio</p><p className="il-profilebio">Thoughtful spaces.<br />Good people. Let's talk.</p>
                      <button className="il-phonebutton" onClick={saveContact}>{saved ? <Check size={10} /> : <Download size={10} />}{saved ? "Contact downloaded" : "Save my contact"}</button>
                      <button className="il-phonebutton il-quietbutton" onClick={() => setStep(2)}>Share your details <ArrowRight size={10} /></button>
                      <p style={{ marginTop: 11, fontSize: 6, letterSpacing: 1 }}>POWERED BY KONEX</p>
                    </div> :
                    <div className="il-profile">
                      <div className="il-avatar"><ContactRound size={23} strokeWidth={1} /></div>
                      {sent ? <><h3>Nice to meet you.</h3><div className="il-success"><CheckCheck size={24} />{lead.name}, your demo details are captured.</div><p style={{ marginTop: 10 }}>In real life, Alex gets an email.<br />Here, nothing leaves your browser.</p><button className="il-reset" onClick={reset}>Try another introduction</button></> :
                        <><h3>Keep in touch.</h3><p style={{ margin: "4px 0 8px" }}>Leave Alex your details.</p><form onSubmit={(e) => { e.preventDefault(); setSent(true); }}><label>Your name<input autoComplete="off" required value={lead.name} onChange={e => setLead({ ...lead, name: e.target.value })} placeholder="Sam Taylor" /></label><label>Email address<input autoComplete="off" type="email" required value={lead.email} onChange={e => setLead({ ...lead, email: e.target.value })} placeholder="sam@studio.co" /></label><button className="il-phonebutton" style={{ marginTop: 5 }} type="submit">Send details <ArrowRight size={10} /></button></form><p style={{ marginTop: 7, fontSize: 7 }}>Demo only. No data is sent.</p></>}
                    </div>}
                </div>
              </div>
              <div className="il-steps">
                {["Tap the card", "Meet the profile", "Make a connection"].map((label, i) => <button key={label} className={`il-step ${step === i ? "active" : ""}`} onClick={() => setStep(i)}><span>{step > i ? <Check size={10} /> : `0${i + 1}`}</span>{label}</button>)}
                {step > 0 && <button onClick={reset} aria-label="Reset demo" style={{ border: 0, background: "none", padding: 0 }}><RotateCcw size={12} /></button>}
              </div>
            </div>
            <div className="il-herocta"><a href="/auth?tab=register" className="il-btn">Build your free profile <ArrowRight size={15} /></a><a href="#il-cards" className="il-link">Find your card <ArrowDown size={13} /></a></div>
            <p className="il-finenote">Start digital. Add a physical card whenever you're ready.</p>
          </section>
          <div className="il-proof"><span><Smartphone /> No app to download</span><span><Nfc /> Tap or scan a QR code</span><span><CheckCheck /> Update your details anytime</span><span><ShieldCheck /> Your profile stays yours</span></div>
          <section className="il-section il-outcome">
            <div><p className="il-eyebrow">Beyond the first hello</p><h2>A handshake.<br />Not a dead end.</h2><p className="il-body">Paper cards stop at the exchange. KONEX brings the next step into the same moment—so you leave with more than a name.</p><a href="/auth?tab=register" className="il-link" style={{ marginTop: 23 }}>See what your profile can do <ArrowRight size={14} /></a></div>
            <div className="il-timeline">
              <div className="il-event"><time>THE INTRODUCTION</time><h3>Your card opens your world.</h3><p>Your contact details, portfolio and booking links. Together.</p></div>
              <div className="il-event"><time>THE CONNECTION</time><h3>They share their details back.</h3><p>No scribbled notes or “I'll find you on LinkedIn.”</p><div className="il-detail"><Mail size={11} /> New lead. Straight to your inbox.</div></div>
              <div className="il-event"><time>THE NEXT DAY</time><h3>Pick up where you left off.</h3><p>Every lead in your dashboard. Export to your CRM.</p></div>
            </div>
          </section>
        </main>
      </div>
      <section className="il-choice" id="il-cards"><div className="il-shell il-section il-chooser">
        <div><p className="il-eyebrow">One profile. Your kind of card.</p><h2>Make it feel<br />like you.</h2><p className="il-body">The same smart connection, in three different finishes. Buy it once. Keep it for every introduction.</p><div className="il-options" aria-label="Choose card edition">{editions.map((item, i) => <button key={item.name} className={`il-option ${edition === i ? "selected" : ""}`} onClick={() => setEdition(i)} aria-pressed={edition === i}>{item.name}</button>)}</div><p style={{ fontSize: 11, color: "#6e7870" }}>{selected.finish}</p></div>
        <div className="il-product">
          <div className="il-card" style={{ background: selected.background, color: edition === 1 ? "#263e35" : undefined }}><span className="il-cardword">konex</span><Nfc size={23} /><small>{selected.name.toUpperCase()} EDITION</small><span className="il-cardname">Your name.</span></div>
          <div className="il-productmeta"><div><strong>{selected.price}</strong><br /><small>{selected.delivery}</small></div><a href={selected.url} className="il-btn" style={{ padding: "10px 14px" }}>Choose {selected.name} <ArrowRight size={13} /></a></div>
          <div className="il-specs"><span>{selected.material}</span><span>NFC + QR included</span></div>
        </div>
      </div></section>
      <div className="il-shell">
        <section className="il-section il-split" id="il-teams">
          <div><div className="il-teamart"><span className="il-teamavatar">JL</span><span className="il-teamavatar">RS</span><span className="il-teamavatar">AM</span></div><p className="il-eyebrow">Better together</p><h2>One team.<br />A shared first impression.</h2><p className="il-body">Your brand on every card. Every person's leads in one place. A warm welcome for new starters, without starting over.</p><ul className="il-smalllist"><li><Check /> Assign and reassign cards in seconds</li><li><Check /> See team taps, profile views and leads</li><li><Check /> Keep every profile on brand</li></ul><a className="il-link" href="/teams">Meet KONEX for Teams <Users size={14} /></a></div>
          <div className="il-quote"><span className="il-quotemark">“</span><blockquote>The most useful thing you can leave a meeting with isn't a business card.<br /><em>It's a next step.</em></blockquote><small>THE IDEA BEHIND KONEX</small><a className="il-link" href="/nfc-products" style={{ marginTop: 24 }}>Explore NFC beyond business cards <ArrowRight size={13} /></a></div>
        </section>
        <section className="il-section il-faq"><p className="il-eyebrow">Before you say hello</p><h2>A few good questions.</h2>
          {[["Does the other person need an app?", "No. A tap opens your profile in their phone's browser. They can also scan the QR code on your card."], ["Do I need a physical card to get started?", "No. Create a free digital profile first and share its link or QR code. Add a KONEX card whenever you're ready."], ["What happens when my details change?", "Update your profile and keep using the same card. Your card always opens your current profile—no reprints required."], ["Is there a monthly subscription for the card?", "The physical card is a one-time purchase and works with your free profile. Optional paid plans are available for additional platform features."]].map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
        </section>
      </div>
      <section className="il-final"><p>FOR THE PEOPLE YOU HAVEN'T MET YET.</p><h2>Your next hello<br />could go somewhere.</h2><a href="/auth?tab=register" className="il-btn">Create your free profile <ArrowRight size={15} /></a><p style={{ margin: "15px 0 0", fontSize: 10 }}>No card required. Just you.</p></section>
      <div className="il-shell"><footer className="il-footer"><a href="#" className="il-brand" style={{ fontSize: 20 }}>konex<Nfc size={15} /></a><span>© {new Date().getFullYear()} KONEX</span><div><a href="/privacy-policy">Privacy</a><a href="/terms">Terms</a><a href="mailto:hello@konexnfc.com">Say hello <MoveUpRight size={9} style={{ display: "inline" }} /></a></div></footer></div>
    </div>
  );
}

import { useState } from "react";
import { ArrowRight, CheckCircle2, Paperclip, X } from "lucide-react";
import { QUOTE_PRODUCTS, QUANTITY_BANDS, type QuoteProductId } from "@shared/quotes";
import { useUpload } from "@/hooks/use-upload";
import "./quote-form.css";

const LOGO_TYPES = ["image/png", "image/jpeg", "image/svg+xml", "image/webp"];
const LOGO_MAX_BYTES = 5 * 1024 * 1024;

interface QuoteRequestFormProps {
  /** Product pre-selected when the form opens. */
  defaultProduct?: QuoteProductId;
  /** Where the form is shown, saved with the request for context. */
  source: string;
  /** Unique prefix for input ids when several forms could exist. */
  idPrefix?: string;
}

/** Shared business quote request form (NFC products and team cards). */
export function QuoteRequestForm({ defaultProduct = "team-cards", source, idPrefix = "quote" }: QuoteRequestFormProps) {
  const [form, setForm] = useState({
    name: "", company: "", email: "", phone: "",
    product: defaultProduct as string, quantityBand: "", staffCount: "", message: "",
  });
  const [logo, setLogo] = useState<{ name: string; path: string } | null>(null);
  const [logoError, setLogoError] = useState<string | null>(null);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const { uploadFile, isUploading } = useUpload();

  const id = (field: string) => `${idPrefix}-${field}`;
  const set = (field: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [field]: e.target.value }));

  async function handleLogo(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    setLogoError(null);
    if (!file) return;
    if (!LOGO_TYPES.includes(file.type)) return setLogoError("Please choose a PNG, JPG, SVG or WebP image.");
    if (file.size > LOGO_MAX_BYTES) return setLogoError("Please choose an image under 5 MB.");
    const result = await uploadFile(file);
    if (result) setLogo({ name: file.name, path: result.objectPath });
    else setLogoError("The logo couldn't be uploaded. You can send it by email later.");
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    setErrorMessage("");
    try {
      const res = await fetch("/api/quote-requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          staffCount: form.staffCount ? Number(form.staffCount) : null,
          logoUrl: logo?.path ?? null,
          source,
        }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.message || "We couldn't send your request. Please try again.");
      }
      setStatus("sent");
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : "We couldn't send your request. Please try again.");
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="kx-quote-done" role="status" data-testid="quote-confirmation">
        <CheckCircle2 aria-hidden="true" />
        <h3>Thank you — your request is with us.</h3>
        <p>We'll reply to <strong>{form.email}</strong> with options and pricing, usually within one working day.</p>
      </div>
    );
  }

  return (
    <form className="kx-quote-form" onSubmit={handleSubmit} noValidate={false} data-testid="form-quote-request">
      <div className="kx-quote-grid">
        <div className="kx-field">
          <label htmlFor={id("name")}>Your name</label>
          <input id={id("name")} required maxLength={120} autoComplete="name" value={form.name} onChange={set("name")} data-testid="input-quote-name" />
        </div>
        <div className="kx-field">
          <label htmlFor={id("company")}>Company</label>
          <input id={id("company")} required maxLength={160} autoComplete="organization" value={form.company} onChange={set("company")} data-testid="input-quote-company" />
        </div>
        <div className="kx-field">
          <label htmlFor={id("email")}>Work email</label>
          <input id={id("email")} type="email" required maxLength={200} autoComplete="email" value={form.email} onChange={set("email")} data-testid="input-quote-email" />
        </div>
        <div className="kx-field">
          <label htmlFor={id("phone")}>Phone <span>Optional</span></label>
          <input id={id("phone")} type="tel" maxLength={40} autoComplete="tel" value={form.phone} onChange={set("phone")} data-testid="input-quote-phone" />
        </div>
        <div className="kx-field">
          <label htmlFor={id("product")}>Product of interest</label>
          <select id={id("product")} required value={form.product} onChange={set("product")} data-testid="select-quote-product">
            {QUOTE_PRODUCTS.map((p) => <option key={p.id} value={p.id}>{p.label}</option>)}
          </select>
        </div>
        <div className="kx-field">
          <label htmlFor={id("quantity")}>Quantity</label>
          <select id={id("quantity")} required value={form.quantityBand} onChange={set("quantityBand")} data-testid="select-quote-quantity">
            <option value="" disabled>Choose a range</option>
            {QUANTITY_BANDS.map((b) => <option key={b} value={b}>{b}</option>)}
          </select>
        </div>
        <div className="kx-field">
          <label htmlFor={id("staff")}>Number of staff <span>Optional</span></label>
          <input id={id("staff")} type="number" inputMode="numeric" min={1} max={100000} value={form.staffCount} onChange={set("staffCount")} data-testid="input-quote-staff" />
        </div>
        <div className="kx-field">
          <span className="kx-field-label" id={id("logo-label")}>Logo <span>Optional</span></span>
          {logo ? (
            <div className="kx-logo-chip">
              <Paperclip aria-hidden="true" /><span>{logo.name}</span>
              <button type="button" onClick={() => setLogo(null)} aria-label={`Remove ${logo.name}`}><X aria-hidden="true" /></button>
            </div>
          ) : (
            <label className="kx-logo-upload" htmlFor={id("logo")}>
              <Paperclip aria-hidden="true" />{isUploading ? "Uploading…" : "Attach a logo"}
              <input id={id("logo")} type="file" accept={LOGO_TYPES.join(",")} onChange={handleLogo} disabled={isUploading} aria-labelledby={id("logo-label")} data-testid="input-quote-logo" />
            </label>
          )}
          {logoError && <p className="kx-field-error" role="alert">{logoError}</p>}
        </div>
        <div className="kx-field kx-field-wide">
          <label htmlFor={id("message")}>Tell us about your project <span>Optional</span></label>
          <textarea id={id("message")} rows={4} maxLength={2000} value={form.message} onChange={set("message")} data-testid="input-quote-message" />
        </div>
      </div>
      {status === "error" && <p className="kx-field-error" role="alert" data-testid="text-quote-error">{errorMessage}</p>}
      <div className="kx-quote-actions">
        <button type="submit" className="kx-btn kx-btn-gold" disabled={status === "sending" || isUploading} data-testid="button-quote-submit">
          {status === "sending" ? "Sending…" : <>Request a quote <ArrowRight aria-hidden="true" /></>}
        </button>
        <p>No obligation. We'll only use your details to reply to this request.</p>
      </div>
    </form>
  );
}

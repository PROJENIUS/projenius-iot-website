import { useEffect, useState } from "react";
import { X, Send, CheckCircle2 } from "lucide-react";
import "./EnquireModal.css";

const ENQUIRY_TYPES = [
  { id: "Product", label: "Product Enquiry" },
  { id: "Course", label: "Course Enquiry / Registration" },
  { id: "Institutional", label: "Institutional Enquiry" },
  { id: "General", label: "General Enquiry" },
];

export function openEnquireModal(type = "General") {
  window.dispatchEvent(new CustomEvent("open-enquire-modal", { detail: { type } }));
}

export default function EnquireModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [enquiryType, setEnquiryType] = useState("General");
  const [form, setForm] = useState({ name: "", email: "", phone: "", organization: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const handler = (e) => {
      const type = e.detail?.type || "General";
      setEnquiryType(type);
      setSubmitted(false);
      setIsOpen(true);
    };
    window.addEventListener("open-enquire-modal", handler);
    return () => window.removeEventListener("open-enquire-modal", handler);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="enquire-modal-backdrop" onClick={() => setIsOpen(false)} role="dialog" aria-modal="true" aria-labelledby="enquire-modal-title">
      <div className="enquire-modal-card" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="enquire-modal-close" onClick={() => setIsOpen(false)} aria-label="Close enquiry modal">
          <X size={20} />
        </button>

        {submitted ? (
          <div className="enquire-modal-success">
            <CheckCircle2 size={48} className="enquire-success-icon" />
            <h3 id="enquire-modal-title">Enquiry Received!</h3>
            <p>Thank you for reaching out about <strong>{ENQUIRY_TYPES.find((t) => t.id === enquiryType)?.label}</strong>. Our ProJenius team will get back to you shortly.</p>
            <button type="button" className="pj-btn-primary enquire-submit-btn" onClick={() => setIsOpen(false)}>
              Done
            </button>
          </div>
        ) : (
          <>
            <div className="enquire-modal-header">
              <span className="enquire-modal-badge">ProJenius Enquiry</span>
              <h2 id="enquire-modal-title">Enquire Now</h2>
              <p>Select your enquiry type and share your details. We will connect you with the right team.</p>
            </div>

            <div className="enquire-type-pills" role="group" aria-label="Enquiry Type">
              {ENQUIRY_TYPES.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  className={`enquire-type-pill ${enquiryType === t.id ? "active" : ""}`}
                  onClick={() => setEnquiryType(t.id)}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <form className="enquire-modal-form" onSubmit={handleSubmit}>
              <div className="enquire-form-row">
                <label>
                  Full Name *
                  <input type="text" required placeholder="Your name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                </label>
                <label>
                  Phone / WhatsApp *
                  <input type="tel" required placeholder="+91 98765 43210" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                </label>
              </div>
              <div className="enquire-form-row">
                <label>
                  Email Address *
                  <input type="email" required placeholder="you@example.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                </label>
                <label>
                  School / College / Organization
                  <input type="text" placeholder="Optional" value={form.organization} onChange={(e) => setForm({ ...form, organization: e.target.value })} />
                </label>
              </div>
              <label>
                Message / Requirements *
                <textarea rows={3} required placeholder={`Tell us about your ${enquiryType.toLowerCase()} needs...`} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
              </label>
              <button type="submit" className="pj-btn-coral enquire-submit-btn">
                <span>Submit {enquiryType} Enquiry</span>
                <Send size={16} />
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}

import { useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Cpu,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { trackedWhatsAppUrl, trackWhatsAppClick } from "../../../utils/whatsapp.js";
import "./ContactForm.css";

const WHATSAPP_NUMBER = "918925450473";
const GOOGLE_MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Madurai%2C+Tamil+Nadu+625003";

const ENQUIRY_ROLES = [
  "School Student",
  "College Student",
  "School",
  "College",
  "Institution",
  "Professional",
];

const INTEREST_OPTIONS = [
  "IoT Kits",
  "Robotics Kits",
  "Institutional Training",
  "Workshops",
  "Customised Solutions",
  "Other",
];

const CONTACT_DETAILS = [
  {
    label: "Phone",
    value: "+91 89254 50473",
    icon: Phone,
    href: "tel:+918925450473",
  },
  {
    label: "Email",
    value: "teamprojenius@gmail.com",
    icon: Mail,
    href: "mailto:teamprojenius@gmail.com",
  },
  {
    label: "Location",
    value: "Madurai, Tamil Nadu 625003",
    icon: MapPin,
    href: GOOGLE_MAPS_URL,
    external: true,
  },
  {
    label: "Working Hours",
    value: "Mon - Sat, 10:00 AM - 7:00 PM",
    icon: Clock,
    href: "#contact-form",
  },
];

const INITIAL_FORM = {
  fullName: "",
  email: "",
  phone: "",
  organisation: "",
  role: "School Student",
  interest: "IoT Kits",
  message: "",
};

export default function ContactForm() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validate = () => {
    const next = {};
    if (!form.fullName.trim()) next.fullName = "Please enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (!/^[+\d\s-]{8,15}$/.test(form.phone.trim())) {
      next.phone = "Please enter a valid phone number.";
    }
    if (!form.message.trim()) next.message = "Please share your enquiry or requirements.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    const summaryText = [
      `Hello ProJenius Team,`,
      `Name: ${form.fullName}`,
      `Email: ${form.email}`,
      `Phone: ${form.phone}`,
      form.organisation ? `Organisation: ${form.organisation}` : null,
      `Enquiring as: ${form.role}`,
      `Interested in: ${form.interest}`,
      `Message: ${form.message}`,
    ]
      .filter(Boolean)
      .join("\n");

    const waUrl = trackedWhatsAppUrl({
      number: WHATSAPP_NUMBER,
      source: "Contact Form",
      message: summaryText,
    });

    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
      window.open(waUrl, "_blank", "noopener,noreferrer");
    }, 350);
  };

  return (
    <section className="cf-section" id="contact-form" aria-labelledby="cf-heading">
      <div className="cf-shell">
        <div className="cf-split-panel">
          {/* LEFT PANEL */}
          <aside className="cf-left-panel">
            <div className="cf-circuit-bg" aria-hidden="true" />
            <div className="cf-left-inner">
              <span className="cf-kicker">
                <Cpu size={14} aria-hidden="true" />
                <span>DIRECT ENQUIRY DESK</span>
              </span>
              <h2 id="cf-heading">Start a conversation with ProJenius</h2>
              <p>
                Whether you are a student exploring IoT kits or an institution planning a campus lab, our team responds promptly.
              </p>

              <div className="cf-details-list">
                {CONTACT_DETAILS.map(({ label, value, icon: Icon, href, external }) => (
                  <a
                    key={label}
                    href={href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer" : undefined}
                    className="cf-detail-item"
                  >
                    <span className="cf-detail-icon" aria-hidden="true">
                      <Icon size={18} />
                    </span>
                    <div>
                      <small>{label}</small>
                      <strong>{value}</strong>
                    </div>
                  </a>
                ))}
              </div>

              <a
                href={trackedWhatsAppUrl({
                  number: WHATSAPP_NUMBER,
                  source: "Contact Left Panel",
                  message: "Hello ProJenius! I would like to discuss IoT kits and training.",
                })}
                target="_blank"
                rel="noopener noreferrer"
                className="cf-wa-btn"
                onClick={() => trackWhatsAppClick("Contact Left Panel")}
              >
                <MessageCircle size={18} aria-hidden="true" />
                <span>Chat on WhatsApp</span>
                <ArrowRight size={16} aria-hidden="true" />
              </a>
            </div>
          </aside>

          {/* RIGHT PANEL */}
          <div className="cf-right-panel">
            {submitted ? (
              <div className="cf-success-state" role="status">
                <span className="cf-success-icon" aria-hidden="true">
                  <CheckCircle2 size={36} />
                </span>
                <h3>Enquiry Ready to Send</h3>
                <p>
                  Thank you, <strong>{form.fullName}</strong>. Your enquiry details have been prepared for our team.
                </p>
                <button
                  type="button"
                  className="cf-reset-btn"
                  onClick={() => {
                    setForm(INITIAL_FORM);
                    setSubmitted(false);
                  }}
                >
                  Send Another Enquiry
                </button>
              </div>
            ) : (
              <form className="cf-form" onSubmit={handleSubmit} noValidate>
                <div className="cf-form-grid">
                  <div className={`cf-field${errors.fullName ? " has-error" : ""}`}>
                    <input
                      id="cf-fullName"
                      name="fullName"
                      type="text"
                      placeholder=" "
                      value={form.fullName}
                      onChange={handleChange}
                      required
                    />
                    <label htmlFor="cf-fullName">Full Name *</label>
                    {errors.fullName && <span className="cf-error">{errors.fullName}</span>}
                  </div>

                  <div className={`cf-field${errors.email ? " has-error" : ""}`}>
                    <input
                      id="cf-email"
                      name="email"
                      type="email"
                      placeholder=" "
                      value={form.email}
                      onChange={handleChange}
                      required
                    />
                    <label htmlFor="cf-email">Email Address *</label>
                    {errors.email && <span className="cf-error">{errors.email}</span>}
                  </div>

                  <div className={`cf-field${errors.phone ? " has-error" : ""}`}>
                    <input
                      id="cf-phone"
                      name="phone"
                      type="tel"
                      placeholder=" "
                      value={form.phone}
                      onChange={handleChange}
                      required
                    />
                    <label htmlFor="cf-phone">Phone Number *</label>
                    {errors.phone && <span className="cf-error">{errors.phone}</span>}
                  </div>

                  <div className="cf-field">
                    <input
                      id="cf-organisation"
                      name="organisation"
                      type="text"
                      placeholder=" "
                      value={form.organisation}
                      onChange={handleChange}
                    />
                    <label htmlFor="cf-organisation">Organisation / Institution Name</label>
                  </div>

                  <div className="cf-field cf-select-field">
                    <select id="cf-role" name="role" value={form.role} onChange={handleChange}>
                      {ENQUIRY_ROLES.map((role) => (
                        <option key={role} value={role}>
                          {role}
                        </option>
                      ))}
                    </select>
                    <label htmlFor="cf-role">I am enquiring as</label>
                  </div>

                  <div className="cf-field cf-select-field">
                    <select
                      id="cf-interest"
                      name="interest"
                      value={form.interest}
                      onChange={handleChange}
                    >
                      {INTEREST_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                    <label htmlFor="cf-interest">Interested In</label>
                  </div>
                </div>

                <div className={`cf-field cf-textarea-field${errors.message ? " has-error" : ""}`}>
                  <textarea
                    id="cf-message"
                    name="message"
                    rows={4}
                    placeholder=" "
                    value={form.message}
                    onChange={handleChange}
                    required
                  />
                  <label htmlFor="cf-message">Message / Requirements *</label>
                  {errors.message && <span className="cf-error">{errors.message}</span>}
                </div>

                <button type="submit" className="cf-submit-btn" disabled={submitting}>
                  <span>{submitting ? "Sending Enquiry..." : "Send Enquiry"}</span>
                  <ArrowRight size={17} aria-hidden="true" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

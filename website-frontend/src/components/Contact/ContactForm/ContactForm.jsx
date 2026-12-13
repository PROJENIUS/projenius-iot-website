import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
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
  parentName: "",
  studentAge: "",
  studyClass: "",
  email: "",
  phone: "",
  organisation: "",
  role: "School Student",
  interest: "IoT Kits",
  message: "",
};

function ContactSelect({ id, label, name, onValueChange, options, value }) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const rootRef = useRef(null);
  const triggerRef = useRef(null);
  const selectedIndex = Math.max(options.indexOf(value), 0);

  useEffect(() => {
    const handlePointerDown = (event) => {
      if (!rootRef.current?.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, []);

  const openMenu = (index = selectedIndex) => {
    setActiveIndex(index);
    setIsOpen(true);
  };

  const chooseOption = (index) => {
    const option = options[index];
    if (!option) return;

    onValueChange(option);
    setIsOpen(false);
    triggerRef.current?.focus();
  };

  const handleKeyDown = (event) => {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const direction = event.key === "ArrowDown" ? 1 : -1;

      if (!isOpen) {
        openMenu(selectedIndex);
        return;
      }

      setActiveIndex((current) =>
        (current + direction + options.length) % options.length
      );
      return;
    }

    if (event.key === "Home" || event.key === "End") {
      event.preventDefault();
      openMenu(event.key === "Home" ? 0 : options.length - 1);
      return;
    }

    if (event.key === "Escape" && isOpen) {
      event.preventDefault();
      setIsOpen(false);
      return;
    }

    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      if (isOpen) chooseOption(activeIndex);
      else openMenu();
      return;
    }

    if (event.key.length === 1 && /^[a-z0-9]$/i.test(event.key)) {
      const matchIndex = options.findIndex((option) =>
        option.toLowerCase().startsWith(event.key.toLowerCase())
      );
      if (matchIndex !== -1) openMenu(matchIndex);
    }
  };

  return (
    <div
      className="cf-field cf-select-field"
      ref={rootRef}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setIsOpen(false);
      }}
    >
      <button
        ref={triggerRef}
        id={id}
        type="button"
        className="cf-select-trigger"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls={`${id}-listbox`}
        aria-activedescendant={isOpen ? `${id}-option-${activeIndex}` : undefined}
        aria-labelledby={`${id}-label ${id}-value`}
        name={name}
        onClick={() => (isOpen ? setIsOpen(false) : openMenu())}
        onKeyDown={handleKeyDown}
      >
        <span className="cf-select-value" id={`${id}-value`}>{value}</span>
        <ChevronDown className="cf-select-chevron" size={17} aria-hidden="true" />
      </button>
      <label id={`${id}-label`}>{label}</label>
      <div
        className="cf-select-menu"
        id={`${id}-listbox`}
        role="listbox"
        aria-labelledby={`${id}-label`}
        hidden={!isOpen}
      >
        {options.map((option, index) => (
          <div
            key={option}
            id={`${id}-option-${index}`}
            className="cf-select-option"
            role="option"
            aria-selected={value === option}
            data-active={activeIndex === index}
            onMouseEnter={() => setActiveIndex(index)}
            onClick={() => chooseOption(index)}
          >
            <span>{option}</span>
            {value === option && <Check size={16} aria-hidden="true" />}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function ContactForm() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const isStudent = form.role.endsWith("Student");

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
    if (isStudent) {
      if (!form.parentName.trim()) next.parentName = "Please enter a parent or guardian name.";
      if (!form.studentAge || Number(form.studentAge) < 1 || Number(form.studentAge) > 100) {
        next.studentAge = "Please enter a valid student age.";
      }
      if (!form.studyClass.trim()) next.studyClass = "Please enter the student's class or year.";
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
      isStudent ? `Parent / Guardian: ${form.parentName}` : null,
      isStudent ? `Student Age: ${form.studentAge}` : null,
      isStudent ? `Class / Year of Study: ${form.studyClass}` : null,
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
                    <label htmlFor="cf-fullName">{isStudent ? "Student Name *" : "Full Name *"}</label>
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

                  {isStudent ? (
                    <>
                      <div className={`cf-field${errors.parentName ? " has-error" : ""}`}>
                        <input
                          id="cf-parentName"
                          name="parentName"
                          type="text"
                          placeholder=" "
                          value={form.parentName}
                          onChange={handleChange}
                          required
                        />
                        <label htmlFor="cf-parentName">Parent / Guardian Name *</label>
                        {errors.parentName && <span className="cf-error">{errors.parentName}</span>}
                      </div>

                      <div className={`cf-field${errors.studentAge ? " has-error" : ""}`}>
                        <input
                          id="cf-studentAge"
                          name="studentAge"
                          type="number"
                          min="1"
                          max="100"
                          step="1"
                          placeholder=" "
                          value={form.studentAge}
                          onChange={handleChange}
                          required
                        />
                        <label htmlFor="cf-studentAge">Student Age *</label>
                        {errors.studentAge && <span className="cf-error">{errors.studentAge}</span>}
                      </div>

                      <div className={`cf-field${errors.studyClass ? " has-error" : ""}`}>
                        <input
                          id="cf-studyClass"
                          name="studyClass"
                          type="text"
                          placeholder=" "
                          value={form.studyClass}
                          onChange={handleChange}
                          required
                        />
                        <label htmlFor="cf-studyClass">Class / Year of Study *</label>
                        {errors.studyClass && <span className="cf-error">{errors.studyClass}</span>}
                      </div>
                    </>
                  ) : (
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
                  )}

                  <ContactSelect
                    id="cf-role"
                    name="role"
                    label="I am enquiring as"
                    value={form.role}
                    options={ENQUIRY_ROLES}
                    onValueChange={(value) =>
                      setForm((prev) => ({ ...prev, role: value }))
                    }
                  />

                  <ContactSelect
                    id="cf-interest"
                    name="interest"
                    label="Interested In"
                    value={form.interest}
                    options={INTEREST_OPTIONS}
                    onValueChange={(value) =>
                      setForm((prev) => ({ ...prev, interest: value }))
                    }
                  />
                </div>

                <div className={`cf-field cf-textarea-field${errors.message ? " has-error" : ""}`}>
                  <textarea
                    id="cf-message"
                    name="message"
                    rows={3}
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

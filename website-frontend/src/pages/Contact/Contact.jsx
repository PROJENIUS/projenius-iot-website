import { useState } from "react";
import { ChevronDown, HelpCircle, MapPin } from "lucide-react";
import ContactForm from "../../components/Contact/ContactForm/ContactForm.jsx";
import "./Contact.css";

const CONTACT_FAQS = [
  {
    q: "How quickly does the ProJenius team respond to enquiries?",
    a: "We typically respond within one business day (Mon–Sat, 10:00 AM – 7:00 PM IST) via WhatsApp, phone, or email.",
  },
  {
    q: "What learning programmes and services do you offer?",
    a: "We offer hands-on learning in IoT, robotics, coding, electronics, and AI, along with workshops, learning kits, and institutional programmes.",
  },
  {
    q: "Can a student join without previous coding or electronics experience?",
    a: "Yes. Share the student's age, class, and interests in the enquiry form so our team can suggest a suitable starting point.",
  },
  {
    q: "How do I choose the right course or IoT kit?",
    a: "Tell us what the learner is interested in and their experience level. Our team can recommend an appropriate course or kit.",
  },
  {
    q: "Can schools or colleges request bulk kits or on-campus workshops?",
    a: "Yes. Select the relevant organisation type in the form and include your student count, preferred dates, and requirements.",
  },
  {
    q: "What is included in an on-campus workshop?",
    a: "Workshop plans depend on the topic and group. Contact us with your preferred subject, group size, and schedule to discuss the format and materials.",
  },
  {
    q: "Can institutions set up a STEM, IoT, or robotics lab?",
    a: "Yes. We can discuss lab setup, learning kits, curriculum, and mentor support based on your institution's needs.",
  },
  {
    q: "How do I enquire about course or kit availability and fees?",
    a: "Use the contact form and choose the course or kit you're interested in. Our team will follow up with the current options and details.",
  },
  {
    q: "Where is ProJenius based?",
    a: "Our innovation hub is in Madurai, Tamil Nadu. Contact us to discuss workshops and institutional support at your location.",
  },
];

export default function Contact() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <main className="contact-page">
      <ContactForm />

      <section className="contact-extras" aria-labelledby="contact-extras-title">
        <div className="cf-shell">
          <div className="ce-location-card">
            <span className="ce-badge">
              <MapPin size={14} aria-hidden="true" />
              <span>CAMPUS &amp; HUB</span>
            </span>
            <h2 id="contact-extras-title">Madurai Innovation Hub</h2>
            <p>
              Based in Madurai, Tamil Nadu (625003), supporting students, schools, and colleges with hands-on IoT &amp; robotics kits and on-campus workshops.
            </p>
            <a
              href="https://www.google.com/maps/search/?api=1&query=Madurai%2C+Tamil+Nadu+625003"
              target="_blank"
              rel="noopener noreferrer"
              className="ce-map-link"
            >
              Open in Google Maps →
            </a>
          </div>
        </div>
      </section>

      <section className="contact-faq-section" aria-labelledby="contact-faq-title">
        <div className="cf-shell">
          <div className="ce-faq-panel">
            <div className="ce-faq-heading">
              <span className="ce-badge">
                <HelpCircle size={14} aria-hidden="true" />
                <span>HELP &amp; SUPPORT</span>
              </span>
              <h2 id="contact-faq-title">Frequently Asked Questions</h2>
              <p>Answers about our courses, kits, workshops, and institutional services.</p>
            </div>
            <div className="ce-faq-list">
              {CONTACT_FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q} className={`ce-faq-item${isOpen ? " is-open" : ""}`}>
                    <button
                      type="button"
                      className="ce-faq-trigger"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                    >
                      <span>{item.q}</span>
                      <ChevronDown size={17} aria-hidden="true" />
                    </button>
                    {isOpen && <p className="ce-faq-answer">{item.a}</p>}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

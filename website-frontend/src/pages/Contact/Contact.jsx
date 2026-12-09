import { useState } from "react";
import { ChevronDown, MapPin } from "lucide-react";
import ContactHero from "../../components/Contact/ContactHero/ContactHero.jsx";
import ContactForm from "../../components/Contact/ContactForm/ContactForm.jsx";
import "./Contact.css";

const CONTACT_FAQS = [
  {
    q: "How quickly does the ProJenius team respond to enquiries?",
    a: "We typically respond within one business day (Mon–Sat, 10:00 AM – 7:00 PM IST) via WhatsApp, phone, or email.",
  },
  {
    q: "Can schools or colleges request bulk kits or on-campus workshops?",
    a: "Yes. Select 'School', 'College', or 'Institution' in the form above and share your student count and preferred dates.",
  },
  {
    q: "Do you help students choose the right kit or learning track?",
    a: "Yes — our mentors recommend age-appropriate kits and project tracks based on your current experience level.",
  },
];

export default function Contact() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <main className="contact-page">
      <ContactHero />
      <ContactForm />

      <section className="contact-extras" aria-labelledby="contact-extras-title">
        <div className="cf-shell">
          <div className="ce-grid">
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

            <div className="ce-faq-panel">
              <h3>Frequently Asked Contact Questions</h3>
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
        </div>
      </section>
    </main>
  );
}

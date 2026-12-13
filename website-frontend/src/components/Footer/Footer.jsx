/**
 * FILE: Footer.jsx
 * PATH: website-frontend/src/components/Footer/Footer.jsx
 * PROJECT: ProJenius
 * PURPOSE: Site footer with unified branding, navigation, and contact details.
 */

import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Clock3,
  ExternalLink,
  Facebook,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Youtube,
  Linkedin,
} from "lucide-react";

import { siteConfig } from "../../config/site.js";
import {
  trackedWhatsAppUrl,
  trackWhatsAppClick,
} from "../../utils/whatsapp.js";
import logo from "../../assets/logo.png";

import "./Footer.css";

const socialLinks = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/projenius_?stkn=OXEwaXF4Z3g4d3Zw",
    Icon: Instagram,
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/share/1DMJDDqupb/",
    Icon: Facebook,
  },
  {
    label: "YouTube",
    href: "https://youtube.com/@projenius-8?si=CXkflyhkB26A7jmT",
    Icon: Youtube,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/projenius/",
    Icon: Linkedin,
  },
];

const companyLinks = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
  { label: "Courses", to: "/courses" },
  { label: "Products & Kits", to: "/products" },
  { label: "For Institutions", to: "/institutions" },
  { label: "Pricing", to: "/pricing" },
  { label: "News & Insights", to: "/news" },
  { label: "FAQs", to: "/faqs" },
  { label: "Help Center", to: "/help" },
  { label: "Contact Us", to: "/contact" },
];

export default function Footer() {
  const year = new Date().getFullYear();
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterStatus, setNewsletterStatus] = useState("");

  const handleNewsletterSubmit = (event) => {
    event.preventDefault();
    const subject = encodeURIComponent("Newsletter subscription request");
    const body = encodeURIComponent(
      `Please add ${newsletterEmail.trim()} to the ProJenius newsletter.`
    );
    const mailtoUrl = `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;

    window.open(mailtoUrl, "_blank", "noopener,noreferrer");
    setNewsletterStatus(
      "Your email app will open with a subscription request ready to send."
    );
  };

  return (
    <footer className="footer">
      <div className="footer-grid">
        <div className="footer-about" role="group" aria-label="About ProJenius">
          <Link to="/" className="footer-brand" aria-label="ProJenius home">
            <img
              src={logo}
              alt=""
              className="footer-logo"
              width="56"
              height="56"
            />
            <span className="footer-brand-name">{siteConfig.companyName}</span>
          </Link>

          <p className="footer-company-name">{siteConfig.fullCompanyName}</p>
          <p className="footer-tagline">Innovate. Build. Deliver.</p>
          <p className="footer-description">
            Practical, hands-on technology education in Robotics, IoT,
            Programming, AI, and Electronics for students, colleges,
            institutions, and professionals.
          </p>

          <a
            className="footer-whatsapp"
            href={trackedWhatsAppUrl({
              source: "Website footer",
              message: `Hello ${siteConfig.companyName}! I would like to know more about your programs.`,
            })}
            onClick={() => trackWhatsAppClick({ source: "Website footer" })}
            target="_blank"
            rel="noreferrer"
          >
            <MessageCircle size={18} aria-hidden="true" />
            <span>Chat on WhatsApp</span>
            <ArrowRight size={16} aria-hidden="true" />
          </a>

          <h4 className="social-title">Follow Us</h4>
          <div className="socials" aria-label="Social media links">
            {socialLinks.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
              >
                <Icon size={18} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        <nav className="footer-col" aria-label="Company">
          <h4>Company</h4>
          <ul className="footer-nav-list">
            {companyLinks.map(({ label, to }) => (
              <li key={to}>
                <Link to={to}>{label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="footer-col footer-contact" role="group" aria-labelledby="footer-contact-title">
          <h4 id="footer-contact-title">Get in Touch</h4>
          <ul className="footer-contact-list">
            <li>
              <span className="footer-contact-icon" aria-hidden="true">
                <Phone size={17} />
              </span>
              <div>
                <small>Call us</small>
                <a href={`tel:${siteConfig.phone.replace(/\s+/g, "")}`}>
                  {siteConfig.phone}
                </a>
              </div>
            </li>
            <li>
              <span className="footer-contact-icon" aria-hidden="true">
                <Mail size={17} />
              </span>
              <div>
                <small>Email</small>
                <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
              </div>
            </li>
            <li>
              <span className="footer-contact-icon" aria-hidden="true">
                <MapPin size={17} />
              </span>
              <div>
                <small>Visit us</small>
                <a
                  href={siteConfig.locationUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  {siteConfig.location}
                  <ExternalLink size={12} aria-hidden="true" />
                </a>
              </div>
            </li>
          </ul>

          <div className="footer-hours">
            <span className="footer-contact-icon" aria-hidden="true">
              <Clock3 size={17} />
            </span>
            <div>
              <small>Working Hours</small>
              <span>{siteConfig.workingHours}</span>
            </div>
          </div>
        </div>

        <div className="footer-col footer-newsletter" role="group" aria-labelledby="footer-newsletter-title">
          <h4 id="footer-newsletter-title">Join Our Newsletter</h4>
          <p className="footer-newsletter-copy">
            Get occasional updates about new courses, workshops, and projects.
          </p>
          <form className="footer-newsletter-form" onSubmit={handleNewsletterSubmit}>
            <label className="sr-only" htmlFor="footer-newsletter-email">
              Email address
            </label>
            <input
              id="footer-newsletter-email"
              type="email"
              name="email"
              autoComplete="email"
              placeholder="Your email address"
              value={newsletterEmail}
              onChange={(event) => {
                setNewsletterEmail(event.target.value);
                setNewsletterStatus("");
              }}
              required
            />
            <button type="submit">
              <span>Subscribe</span>
              <ArrowRight size={16} aria-hidden="true" />
            </button>
          </form>
          <p className="footer-newsletter-status" role="status" aria-live="polite">
            {newsletterStatus}
          </p>
        </div>
      </div>

      <div className="footer-bottom">
        <p className="footer-copyright">
          © {year} {siteConfig.fullCompanyName}. All rights reserved.
        </p>
        <nav className="footer-legal" aria-label="Legal">
          <Link to="/privacy">Privacy Policy</Link>
          <Link to="/terms">Terms &amp; Conditions</Link>
        </nav>
      </div>
    </footer>
  );
}

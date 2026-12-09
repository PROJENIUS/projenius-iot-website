/**
 * FILE: Footer.jsx
 * PATH: website-frontend/src/components/Footer/Footer.jsx
 * PROJECT: ProJenius
 * PURPOSE: Site footer with unified branding, navigation, and contact details.
 */

import { Link } from "react-router-dom";
import {
  Instagram,
  Facebook,
  Youtube,
  Linkedin,
  MessageCircle,
  Phone,
  Mail,
  MapPin,
  ArrowRight,
  ExternalLink,
} from "lucide-react";

import { siteConfig } from "../../config/site.js";
import {
  trackedWhatsAppUrl,
  trackWhatsAppClick,
} from "../../utils/whatsapp.js";
import logo from "../../assets/logo.png";

import "./Footer.css";

const socialLinks = {
  instagram: "https://www.instagram.com/projenius_?stkn=OXEwaXF4Z3g4d3Zw",
  facebook: "https://www.facebook.com/share/1DMJDDqupb/",
  youtube: "https://youtube.com/@projenius-8?si=CXkflyhkB26A7jmT",
  linkedin: "https://www.linkedin.com/company/projenius/",
};

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-grid">
        <div className="footer-about">
          <Link to="/" className="footer-brand">
            <img
              src={logo}
              alt={`${siteConfig.companyName} Logo`}
              className="footer-logo"
            />
            <div className="footer-brand-content">
              <span>{siteConfig.companyName}</span>
              <small>Discover · Learn · Build · Innovate</small>
            </div>
          </Link>

          <p>
            Practical, hands-on technology education in Robotics, IoT, Programming,
            AI, and Electronics for students, colleges, institutions, and professionals.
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

          <div className="socials">
            <a href={socialLinks.instagram} target="_blank" rel="noreferrer" aria-label="Instagram">
              <Instagram size={18} />
            </a>
            <a href={socialLinks.facebook} target="_blank" rel="noreferrer" aria-label="Facebook">
              <Facebook size={18} />
            </a>
            <a href={socialLinks.youtube} target="_blank" rel="noreferrer" aria-label="YouTube">
              <Youtube size={18} />
            </a>
            <a href={socialLinks.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <Linkedin size={18} />
            </a>
          </div>
        </div>

        <div className="footer-col">
          <h4>Platform</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/courses">Courses</Link></li>
            <li><Link to="/products">Products &amp; Kits</Link></li>
            <li><Link to="/pricing">Pricing</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Resources</h4>
          <ul>
            <li><Link to="/faqs">FAQs</Link></li>
            <li><Link to="/help">Help Center</Link></li>
            <li><Link to="/contact">Contact Us</Link></li>
            <li><Link to="/contact?type=workshop">Book a Workshop</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Contact</h4>
          <ul className="footer-contact-list">
            <li>
              <Phone size={16} aria-hidden="true" />
              <a href={`tel:${siteConfig.phone.replace(/\s+/g, "")}`}>
                {siteConfig.phone}
              </a>
            </li>
            <li>
              <Mail size={16} aria-hidden="true" />
              <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
            </li>
            <li>
              <MapPin size={16} aria-hidden="true" />
              <a href={siteConfig.locationUrl} target="_blank" rel="noreferrer">
                {siteConfig.location} <ExternalLink size={12} aria-hidden="true" />
              </a>
            </li>
          </ul>
          <p className="footer-hours">{siteConfig.workingHours}</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {year} {siteConfig.companyName}. All rights reserved.</p>
        <div className="footer-legal">
          <Link to="/privacy">Privacy Policy</Link>
          <Link to="/terms">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
}

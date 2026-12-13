/**
 * FILE: Navbar.jsx
 * PATH: website-frontend/src/components/Navbar/Navbar.jsx
 * PROJECT: ProJenius
 * PURPOSE: Primary site navigation with responsive desktop bar, mobile drawer, and Explore Courses CTA.
 */

import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X, ArrowRight } from "lucide-react";

import { siteConfig } from "../../config/site.js";
import logo from "../../assets/logo.png";
import { openEnquireModal } from "../EnquireModal/EnquireModal.jsx";

import "./Navbar.css";

const navLinks = [
  ["/", "Home"],
  ["/about", "About Us"],
  ["/courses", "Courses"],
  ["/products", "Products"],
  ["/institutions", "For Institutions"],
  ["/news", "News & Insights"],
  ["/contact", "Contact"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [visible, setVisible] = useState(true);
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const target = hash
      ? document.getElementById(hash.slice(1))
      : null;

    if (target) {
      target.scrollIntoView({
        block: "start",
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "instant"
          : "smooth",
      });
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }

    setOpen(false);
  }, [pathname, hash]);

  useEffect(() => {
    let lastScrollY = window.scrollY;
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY <= 48) {
        setVisible(true);
      } else if (currentScrollY > lastScrollY + 6) {
        setVisible(false);
      } else if (currentScrollY < lastScrollY - 6) {
        setVisible(true);
      }
      lastScrollY = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className={`navbar ${visible || open ? "navbar-visible" : "navbar-hidden"}`}>
      <div className="navbar-inner">
        <Link to="/" className="navbar-brand" aria-label={`${siteConfig.companyName} Home`}>
          <img src={logo} alt={`${siteConfig.companyName} logo`} className="navbar-logo" />
          <span className="navbar-brand-text">{siteConfig.companyName}</span>
        </Link>

        <nav className="navbar-links" aria-label="Primary Navigation">
          {navLinks.map(([to, label]) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/"}
              className={({ isActive }) =>
                `navbar-link ${isActive ? "navbar-link-active" : ""}`
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="navbar-actions">
          <button
            type="button"
            className="navbar-cta"
            onClick={() => openEnquireModal("General")}
          >
            <span>Enquire Now</span>
            <ArrowRight size={16} aria-hidden="true" />
          </button>

          <button
            type="button"
            className="navbar-toggle"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
            onClick={() => setOpen((prev) => !prev)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="navbar-drawer" role="dialog" aria-modal="true" aria-label="Mobile Navigation">
          <nav className="navbar-drawer-links">
            {navLinks.map(([to, label]) => (
              <NavLink
                key={to}
                to={to}
                end={to === "/"}
                className={({ isActive }) =>
                  `navbar-drawer-link ${isActive ? "navbar-drawer-link-active" : ""}`
                }
                onClick={() => setOpen(false)}
              >
                {label}
              </NavLink>
            ))}
          </nav>

          <div className="navbar-drawer-footer">
            <button
              type="button"
              className="navbar-drawer-cta"
              onClick={() => {
                setOpen(false);
                openEnquireModal("General");
              }}
            >
              Enquire Now
              <ArrowRight size={18} aria-hidden="true" />
            </button>
            <Link to="/institutions" className="navbar-drawer-secondary" onClick={() => setOpen(false)}>
              For Institutions
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

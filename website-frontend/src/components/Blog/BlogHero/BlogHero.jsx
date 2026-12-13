/**
 * FILE: BlogHero.jsx
 * PATH: website-frontend/src/components/Blog/BlogHero/BlogHero.jsx
 * PROJECT: ProJenius Kids
 * PURPOSE: BlogHero module; inspect exported declarations and imports for exact responsibility.
 * EXPORTS/DECLARATIONS: BlogHero
 * IMPORTS: react, ../../../assets/Blog/BlogHero/blog-hero.png, ./BlogHero.css
 * HOOKS: useEffect, useRef, useState
 * API PATH LITERALS: No literal /api path detected; dynamic endpoint construction may still exist.
 * NOTES: Generated documentation header proposal; verify before inserting. No application logic is changed.
 */

import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowRight, Cpu, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import blogHeroImage from "../../../assets/Blog/BlogHero/children-visit.png";
import "./BlogHero.css";

export default function BlogHero() {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`blog-hero ${visible ? "blog-hero-visible" : ""}`}
      aria-labelledby="blog-hero-title"
    >
      <div
        className="blog-hero-decoration blog-hero-decoration-one"
        aria-hidden="true"
      />
      <div
        className="blog-hero-decoration blog-hero-decoration-three"
        aria-hidden="true"
      />

      <div className="blog-hero-container">
        <div className="blog-hero-content">
          <div className="blog-hero-eyebrow">
            <span className="blog-hero-eyebrow-line" aria-hidden="true" />
            <span>BLOG</span>
            <span className="blog-hero-eyebrow-line" aria-hidden="true" />
          </div>

          <h1 id="blog-hero-title">
            Simple technology
            <br className="blog-hero-desktop-break" />{" "}
            ideas for <span>curious minds.</span>
          </h1>

          <p className="blog-hero-description">
            Short, practical articles about IoT, robotics, coding,
            electronics, AI and STEM education.
          </p>
          <div className="blog-hero-actions">
            <a href="#blog-library" className="pj-btn pj-btn-primary">
              Browse Articles <ArrowDown size={17} aria-hidden="true" />
            </a>
            <Link to="/contact" className="pj-btn pj-btn-secondary">
              Talk to Our Team <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="blog-hero-visual">
          <div className="blog-hero-image-glow" aria-hidden="true" />
          <span className="blog-hero-float blog-hero-float-workshop">
            <Cpu size={17} aria-hidden="true" />
            <span>Hands-on IoT workshops</span>
          </span>
          <img
            src={blogHeroImage}
            alt="Students visiting the ProJenius innovation center"
            className="blog-hero-image"
            fetchPriority="high"
          />
          <span className="blog-hero-float blog-hero-float-learning">
            <Sparkles size={17} aria-hidden="true" />
            <span>Learning by building</span>
          </span>
        </div>
      </div>
    </section>
  );
}

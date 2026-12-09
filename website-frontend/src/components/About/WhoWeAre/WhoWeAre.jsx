/**
 * FILE: WhoWeAre.jsx
 * PATH: website-frontend/src/components/About/WhoWeAre/WhoWeAre.jsx
 * PROJECT: ProJenius Kids
 * PURPOSE: WhoWeAre module; inspect exported declarations and imports for exact responsibility.
 * EXPORTS/DECLARATIONS: WhoWeAre
 * IMPORTS: react, lucide-react, ../../../assets/About/WhoWeAre/who-we-are.png, ./WhoWeAre.css
 * HOOKS: useEffect, useRef, useState
 * API PATH LITERALS: No literal /api path detected; dynamic endpoint construction may still exist.
 * NOTES: Generated documentation header proposal; verify before inserting. No application logic is changed.
 */

import { useEffect, useRef, useState } from "react";
import { Cpu, Lightbulb, BarChart3 } from "lucide-react";

import whoWeAreImage from "../../../assets/About/WhoWeAre/who-we-are.png";
import "./WhoWeAre.css";

const featureCards = [
  {
    title: "Hands-on Learning",
    text: "Learn by doing and experimenting.",
    icon: Cpu,
    className: "who-feature-blue",
  },
  {
    title: "Learn by Creating",
    text: "Turn ideas into real projects.",
    icon: Lightbulb,
    className: "who-feature-yellow",
  },
  {
    title: "Future-Ready Skills",
    text: "Build skills for a brighter tomorrow.",
    icon: BarChart3,
    className: "who-feature-purple",
  },
];

export default function WhoWeAre() {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    if (!("IntersectionObserver" in window)) {
      setIsVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        // Reset when leaving so the complete reveal and counters replay on re-entry.
        setIsVisible(entry.isIntersecting);
      },
      {
        threshold: 0.2,
        rootMargin: "0px 0px -30px 0px",
      }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`who-we-are ${isVisible ? "who-is-visible" : ""}`}
      aria-labelledby="who-heading"
    >
      <div className="who-circle who-circle-top-left" aria-hidden="true" />
      <div className="who-circle who-circle-top-right" aria-hidden="true" />
      <div className="who-circle who-circle-bottom-left" aria-hidden="true" />
      <div className="who-circle who-circle-bottom-right" aria-hidden="true" />

      <div className="who-we-are-container">
        <header className="who-section-heading">
          <div className="who-heading-row">
            <span className="who-eyebrow-line" aria-hidden="true" />
            <span className="who-eyebrow">WHO WE ARE</span>
            <span className="who-eyebrow-line" aria-hidden="true" />
          </div>
        </header>

        <div className="who-copy-stack">
          <div className="who-content">
            <h2 id="who-heading">
              Learning becomes
              <br />
              powerful when kids
              <br />
              get to <strong>build.</strong>
            </h2>

            <p className="who-description">
              We create hands-on learning experiences around IoT, electronics,
              Arduino, sensors, robotics, coding and AI. Our goal is to make
              technology learning simple, practical and exciting for every child.
            </p>
          </div>

          <div className="who-feature-grid" aria-label="Learning benefits">
            {featureCards.map((item, index) => {
              const Icon = item.icon;

              return (
                <article
                  key={item.title}
                  className={`who-feature-card ${item.className} motion-card motion-card-lift`}
                  style={{ "--reveal-order": index }}
                >
                  <div className="who-feature-icon" aria-hidden="true">
                    <Icon size={27} />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              );
            })}
          </div>
        </div>

        <div className="who-visual">
          <div className="who-image-glow" aria-hidden="true" />
          <div className="who-orbit who-orbit-one" aria-hidden="true" />
          <div className="who-orbit who-orbit-two" aria-hidden="true" />
          <img
            src={whoWeAreImage}
            alt="Children learning and building technology projects"
            className="who-image"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}

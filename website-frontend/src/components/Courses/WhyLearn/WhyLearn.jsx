/**
 * FILE: WhyLearn.jsx
 * PATH: website-frontend/src/components/Courses/WhyLearn/WhyLearn.jsx
 * PROJECT: ProJenius Kids
 * PURPOSE: WhyLearn module; inspect exported declarations and imports for exact responsibility.
 * EXPORTS/DECLARATIONS: WhyLearn
 * IMPORTS: react, lucide-react, react-router-dom, ../../../assets/Courses/WhyLearn/Learn-1.png, ../../../assets/Courses/WhyLearn/Learn-2.png, ../../../assets/Courses/WhyLearn/Learn-3.png, ../../../assets/Courses/WhyLearn/Learn-4.png, ./WhyLearn.css
 * HOOKS: useEffect, useRef, useState
 * API PATH LITERALS: No literal /api path detected; dynamic endpoint construction may still exist.
 * NOTES: Generated documentation header proposal; verify before inserting. No application logic is changed.
 */

import { useEffect, useRef, useState } from "react";
import { ArrowRight, GraduationCap, Headphones, Rocket, Wrench } from "lucide-react";
import { Link } from "react-router-dom";

import "./WhyLearn.css";

const benefits = [
  {
    title: "Hands-on Projects",
    description: "Learn by actually building real projects.",
    icon: Wrench,
    theme: "blue",
  },
  {
    title: "Age-Based Learning",
    description:
      "Courses matched to different age groups and experience levels.",
    icon: GraduationCap,
    theme: "pink",
  },
  {
    title: "Guided Learning",
    description:
      "Clear explanations and expert support throughout every project.",
    icon: Headphones,
    theme: "green",
  },
  {
    title: "Future-Ready Skills",
    description:
      "Explore emerging technologies like IoT, AI, robotics and more.",
    icon: Rocket,
    theme: "purple",
  },
];

export default function WhyLearn() {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return undefined;

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setIsVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`why-learn ${
        isVisible ? "why-learn-visible" : ""
      }`}
      aria-labelledby="why-learn-title"
    >
      {/* Background decorations */}
      <div
        className="why-learn-decoration why-learn-decoration-left"
        aria-hidden="true"
      />

      <div
        className="why-learn-decoration why-learn-decoration-right"
        aria-hidden="true"
      />

      <div
        className="why-learn-dots why-learn-dots-left"
        aria-hidden="true"
      />

      <div
        className="why-learn-dots why-learn-dots-right"
        aria-hidden="true"
      />

      <div className="why-learn-container">
        {/* Section heading */}
        <header className="why-learn-heading">
          <div className="why-learn-eyebrow">
            <span aria-hidden="true" />
            <span>WHY LEARN WITH US?</span>
            <span aria-hidden="true" />
          </div>

          <h2 id="why-learn-title">
            More than just courses.
            <br />
            A better way <strong>to learn.</strong>
          </h2>

          <p>
            We make learning hands-on, fun and future-ready with
            practical projects and expert support.
          </p>
        </header>

        {/* Feature cards — no connecting line or paper aeroplane */}
        <div className="why-learn-grid">
          {benefits.map((item, index) => {
            const Icon = item.icon;
            return (
              <article
                key={item.title}
                className={`why-learn-card why-learn-${item.theme}`}
                style={{
                  "--card-delay": `${index * 160}ms`,
                }}
              >
                <div className="why-learn-icon-badge" aria-hidden="true">
                  <Icon size={28} strokeWidth={1.9} />
                </div>

              <div className="why-learn-card-content">
                <h3>{item.title}</h3>

                <p>{item.description}</p>

                <Link
                  to="/courses"
                  className="why-learn-card-link"
                  aria-label={`Explore courses: ${item.title}`}
                >
                  <ArrowRight size={18} />
                </Link>
              </div>
            </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

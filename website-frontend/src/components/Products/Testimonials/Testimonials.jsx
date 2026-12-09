import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import "./Testimonials.css";

const SAMPLE_TESTIMONIALS = [
  {
    quote:
      "Sample placeholder: Our Grade 8 students went from zero electronics experience to building working smart-irrigation prototypes in a single weekend workshop.",
    name: "Sample Educator A",
    designation: "STEM Coordinator",
    institution: "Sample Partner School",
  },
  {
    quote:
      "Sample placeholder: The structured ESP32 and sensor kits made it easy for our engineering freshmen to connect hardware with real-time cloud dashboards.",
    name: "Sample Faculty B",
    designation: "Assistant Professor, ECE",
    institution: "Sample Engineering College",
  },
  {
    quote:
      "Sample placeholder: Having pre-tested components and clear lab guides saved our lab mentors hours of setup time during our campus innovation sprint.",
    name: "Sample Lab Lead C",
    designation: "Innovation Lab Coordinator",
    institution: "Sample Technical Institute",
  },
];

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((i) => (i + 1) % SAMPLE_TESTIMONIALS.length);
    }, 2000);
    return () => clearInterval(timer);
  }, []);

  const prev = () =>
    setActiveIndex((i) => (i - 1 + SAMPLE_TESTIMONIALS.length) % SAMPLE_TESTIMONIALS.length);
  const next = () =>
    setActiveIndex((i) => (i + 1) % SAMPLE_TESTIMONIALS.length);

  return (
    <section
      className="products-testimonials"
      id="testimonials"
      aria-labelledby="testimonials-title"
    >
      <div className="products-shell">
        <header className="products-section-heading" data-animate="fade-up">
          <span className="section-kicker">
            <i aria-hidden="true" />
            <span>TESTIMONIALS</span>
            <i aria-hidden="true" />
          </span>
          <h2 id="testimonials-title">
            Trusted by <em>educators &amp; learners</em>
          </h2>
          <p>
            Sample testimonial placeholders illustrating feedback from schools, colleges, and innovation labs.
          </p>
        </header>

        <div className="pt-carousel-shell">
          <div
            className="pt-carousel-track"
            style={{ transform: `translateX(-${activeIndex * 100}%)` }}
          >
            {SAMPLE_TESTIMONIALS.map((item, idx) => (
              <article
                key={item.name}
                className={`pt-slide${idx === activeIndex ? " is-active" : ""}`}
                aria-hidden={idx !== activeIndex}
              >
                <div className="pt-card">
                  <span className="pt-quote-icon" aria-hidden="true">
                    <Quote size={24} />
                  </span>
                  <blockquote>{item.quote}</blockquote>
                  <div className="pt-author">
                    <div className="pt-avatar" aria-hidden="true">
                      {item.name.charAt(0)}
                    </div>
                    <div>
                      <strong>{item.name}</strong>
                      <span>
                        {item.designation} · {item.institution}
                      </span>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="pt-controls">
            <button
              type="button"
              className="pt-nav-btn"
              onClick={prev}
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              className="pt-nav-btn"
              onClick={next}
              aria-label="Next testimonial"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

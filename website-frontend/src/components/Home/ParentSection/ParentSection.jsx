import { useEffect, useRef, useState } from "react";
import { Lightbulb, ShieldCheck, Users, Settings } from "lucide-react";
import Reveal from "../Reveal.jsx";
import "./ParentSection.css";

const trustItems = [
  ["Safe Learning Environment", "A secure and supportive space for young learners.", ShieldCheck, "blue"],
  ["Practical Education", "Hands-on projects that build real skills for the future.", Lightbulb, "yellow"],
  ["Age-appropriate Learning", "Designed for different age groups and skill levels.", Users, "green"],
  ["Project-based Learning", "Turn ideas into working models through fun projects.", Settings, "purple"],
];

export default function ParentSection() {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || !("IntersectionObserver" in window)) {
      setIsVisible(true);
      return undefined;
    }
    const observer = new IntersectionObserver(([entry]) => setIsVisible(entry.isIntersecting), { threshold: 0.1 });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className={`parent-section${isVisible ? " parent-in-view" : ""}`}>
      <div className="parent-decor parent-one" />
      <div className="parent-decor parent-two" />
      <div className="parent-container">
        <Reveal>
          <header className="parent-heading">
            <div className="parent-eyebrow"><span className="parent-eyebrow-line" aria-hidden="true" /><span>WHY FAMILIES CHOOSE PROJENIUS</span><span className="parent-eyebrow-line" aria-hidden="true" /></div>
            <h2>Fun for kids. Meaningful <strong>for parents.</strong></h2>
            <p>A learning experience designed to be playful without becoming childish,<br className="desktop-break" /> and practical without becoming overwhelming.</p>
          </header>
        </Reveal>
        <div className="trust-marquee" aria-label="Why families choose ProJenius">
          <div className="trust-marquee-track">
            {[...trustItems, ...trustItems].map(([title, text, Icon, tone], index) => (
              <article
                className={`trust-flip-card ${tone}`}
                key={`${title}-${index}`}
                tabIndex={index < trustItems.length ? 0 : -1}
                aria-hidden={index >= trustItems.length}
              >
                <div className="trust-flip-inner">
                  <div className="trust-flip-face trust-flip-front">
                    <div className="trust-icon"><Icon size={30} /></div>
                    <span className="trust-card-number">0{(index % trustItems.length) + 1}</span>
                    <h3>{title}</h3><p>{text}</p>
                    <span className="trust-card-hint">Explore benefit <span aria-hidden="true">↗</span></span>
                  </div>
                  <div className="trust-flip-face trust-flip-back">
                    <span className="trust-card-kicker">PROJENIUS PROMISE</span>
                    <Icon className="trust-back-icon" size={34} aria-hidden="true" />
                    <h3>{title}</h3>
                    <p>{text}</p>
                    <span className="trust-card-hint">Built for confident learning</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

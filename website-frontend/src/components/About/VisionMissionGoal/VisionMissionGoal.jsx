import { useState } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Code2,
  Eye,
  Lightbulb,
  Rocket,
  Sparkles,
  Target,
  Users,
  Wrench,
  Brain,
} from "lucide-react";

import visionImage from "../../../assets/purpose-vision.png";
import missionImage from "../../../assets/purpose-mission.png";
import goalImage from "../../../assets/purpose-goal.png";

import "./VisionMissionGoal.css";
import "./PurposeSection.css";

const slides = [
  {
    id: "vision",
    number: "01",
    tab: "Vision",
    label: "OUR VISION",
    summary: "A future shaped by young creators.",
    imageCaption: "Young innovators, building what comes next",
    icon: Eye,
    heading: (
      <>
        A future where every child is a <span>creator,</span> not just a
        consumer.
      </>
    ),
    description:
      "We envision a world where every child has the confidence, skills and opportunities to use technology to solve real problems and create a better tomorrow.",
    image: visionImage,
    imageAlt: "Students celebrating a hands-on technology project",
    features: [
      { icon: Lightbulb, title: "Curious Minds", text: "Explore and discover" },
      { icon: Rocket, title: "Creative Ideas", text: "Imagine without limits" },
      { icon: Sparkles, title: "Bright Future", text: "Skills for tomorrow" },
    ],
  },
  {
    id: "mission",
    number: "02",
    tab: "Mission",
    label: "OUR MISSION",
    summary: "Make learning practical and accessible.",
    imageCaption: "Learning technology by making it real",
    icon: Lightbulb,
    heading: (
      <>
        To make technology learning <span>simple, practical</span> and{" "}
        <span>exciting</span> for every child.
      </>
    ),
    description:
      "We provide hands-on learning experiences that help children understand, build and explore technology in a fun and engaging way.",
    image: missionImage,
    imageAlt: "Students working together on a practical technology activity",
    features: [
      { icon: Wrench, title: "Learn by Doing", text: "Build instead of watching" },
      { icon: Code2, title: "Real Projects", text: "Turn ideas into reality" },
      { icon: Users, title: "Guided Learning", text: "Learn with support" },
    ],
  },
  {
    id: "goal",
    number: "03",
    tab: "Goal",
    label: "OUR GOAL",
    summary: "Equip every learner for the future.",
    imageCaption: "Confidence and skills for a changing world",
    icon: Target,
    heading: (
      <>
        To build a generation of <span>curious, creative</span> and{" "}
        <span>future-ready problem solvers.</span>
      </>
    ),
    description:
      "We aim to empower children with practical skills, innovative thinking and real-world knowledge to create meaningful solutions for a brighter future.",
    image: goalImage,
    imageAlt: "Students collaborating on a robotics project",
    features: [
      { icon: Brain, title: "Problem Solvers", text: "Think and find solutions" },
      { icon: Code2, title: "Future Skills", text: "Prepare for tomorrow" },
      { icon: Sparkles, title: "Real Impact", text: "Create ideas that matter" },
    ],
  },
];

export default function VisionMissionGoal() {
  const [activeIndex, setActiveIndex] = useState(0);

  const selectSlide = (index) => {
    setActiveIndex(index);
  };

  const moveSlide = (offset) => {
    setActiveIndex((current) => (current + offset + slides.length) % slides.length);
  };

  return (
    <section
      className="purpose-section"
      aria-labelledby="purpose-heading"
    >
      <div className="purpose-shell">
        <header className="purpose-heading">
          <p className="purpose-eyebrow">
            <span aria-hidden="true" />
            Our purpose
          </p>
          <h2 id="purpose-heading">
            Shaping the future, <span>one young innovator at a time.</span>
          </h2>
          <p className="purpose-intro">
            The vision, mission and goals that guide how we help learners
            understand and create with technology.
          </p>
        </header>

        <div className="purpose-stage" aria-label="Vision, mission and goal">
          {slides.map((slide, index) => {
            const isActive = index === activeIndex;
            const SlideIcon = slide.icon;

            return (
              <section
                key={slide.id}
                className={`purpose-panel${isActive ? " is-expanded" : ""}`}
                aria-label={slide.tab}
              >
                <button
                  key={isActive ? "expanded" : "collapsed"}
                  id={`purpose-control-${slide.id}`}
                  type="button"
                  className={`purpose-option${isActive ? " is-expanded" : ""}`}
                  onClick={() => selectSlide(index)}
                  aria-label={`${isActive ? "Selected" : "Expand"} ${slide.tab}: ${slide.summary}`}
                  aria-expanded={isActive}
                  aria-controls="purpose-active-content"
                >
                  {isActive ? (
                    <span className="purpose-slide-label">
                      <span className="purpose-label-icon">
                        <SlideIcon size={19} strokeWidth={1.8} />
                      </span>
                      <span>{slide.label}</span>
                      <span className="purpose-slide-number">
                        {slide.number} <i /> 03
                      </span>
                    </span>
                  ) : (
                    <>
                      <span className="purpose-option-label">
                        {slide.tab}
                      </span>
                      <span className="purpose-option-number">
                        {slide.number}
                      </span>
                    </>
                  )}
                </button>

                {isActive && (
                  <article
                    key={slide.id}
                    id="purpose-active-content"
                    className="purpose-featured"
                    aria-labelledby={`purpose-control-${slide.id}`}
                    aria-live="polite"
                  >
                    <div className="purpose-copy">
                      <h3>{slide.heading}</h3>
                      <p className="purpose-description">
                        {slide.description}
                      </p>

                      <ul className="purpose-features">
                        {slide.features.map((feature) => {
                          const FeatureIcon = feature.icon;
                          return (
                            <li key={feature.title}>
                              <span className="purpose-feature-icon">
                                <FeatureIcon size={17} strokeWidth={1.8} />
                              </span>
                              <span className="purpose-feature-copy">
                                <strong>{feature.title}</strong>
                                <small>{feature.text}</small>
                              </span>
                            </li>
                          );
                        })}
                      </ul>

                      <div className="purpose-controls">
                        <span className="purpose-control-caption">
                          Explore our purpose
                        </span>
                        <div className="purpose-control-buttons">
                          <button
                            type="button"
                            onClick={() => moveSlide(-1)}
                            aria-label="Show previous purpose"
                          >
                            <ChevronLeft size={18} />
                          </button>
                          <button
                            type="button"
                            onClick={() => moveSlide(1)}
                            aria-label="Show next purpose"
                          >
                            <ChevronRight size={18} />
                          </button>
                        </div>
                      </div>
                    </div>

                    <figure className="purpose-image">
                      <img src={slide.image} alt={slide.imageAlt} />
                      <figcaption>
                        <span
                          className="purpose-image-marker"
                          aria-hidden="true"
                        >
                          <ArrowDownRight size={16} />
                        </span>
                        {slide.imageCaption}
                      </figcaption>
                    </figure>
                  </article>
                )}
              </section>
            );
          })}
        </div>
      </div>
    </section>
  );
}

import { useState } from "react";
import {
  ArrowRight,
  Boxes,
  Cpu,
  Lightbulb,
  Rocket,
  Wrench,
} from "lucide-react";
import { Link } from "react-router-dom";

import "./LearningSection.css";

const learningSteps = [
  {
    number: "01",
    title: "Discover",
    text: "Notice how everyday devices sense, respond and connect.",
    label: "Start with curiosity",
    icon: Lightbulb,
  },
  {
    number: "02",
    title: "Learn",
    text: "Get to know circuits, sensors, coding and IoT concepts.",
    label: "Understand the system",
    icon: Cpu,
  },
  {
    number: "03",
    title: "Experiment",
    text: "Test components, change the code and learn from each result.",
    label: "Try it hands-on",
    icon: Boxes,
  },
  {
    number: "04",
    title: "Build",
    text: "Connect the pieces into a useful, working technology project.",
    label: "Make it real",
    icon: Wrench,
  },
  {
    number: "05",
    title: "Innovate",
    text: "Improve the idea and share a solution of your own.",
    label: "Keep exploring",
    icon: Rocket,
  },
];

export default function LearningSection() {
  const [activeStep, setActiveStep] = useState(0);
  const progress =
    (activeStep / (learningSteps.length - 1)) * 100;
  const currentStep = learningSteps[activeStep];

  return (
    <section
      className="learning-section"
      aria-labelledby="learning-journey-title"
    >
      <header className="learning-header">
        <div className="learning-eyebrow">
          <span className="learning-eyebrow-line" aria-hidden="true" />
          <span>THE MAKER JOURNEY</span>
          <span className="learning-eyebrow-line" aria-hidden="true" />
        </div>

        <h2 id="learning-journey-title">
          From curious question
          <br />
          to <span>connected creation</span>
        </h2>

        <p>
          A practical learning path that turns big technology ideas into
          projects kids can test, improve and proudly share.
        </p>
      </header>

      <div className="learning-journey">
        <div
          className="journey-progress"
          role="progressbar"
          aria-label="Learning journey progress"
          aria-valuemin={1}
          aria-valuemax={learningSteps.length}
          aria-valuenow={activeStep + 1}
          style={{ "--journey-progress": `${progress}%` }}
        >
          <span className="journey-progress-label">
            <span>YOUR PATH</span>
            <span>{String(activeStep + 1).padStart(2, "0")} / 05</span>
          </span>
          <span className="journey-progress-track" aria-hidden="true">
            <span />
          </span>
        </div>

        <ol className="learning-timeline" data-animate="fade-up" data-delay="2">
          {learningSteps.map((step, index) => {
            const Icon = step.icon;
            const isActive = activeStep === index;

            return (
              <li
                key={step.number}
                className={`learning-timeline-item${isActive ? " is-active" : ""}`}
              >
                <button
                  type="button"
                  className="learning-step-card"
                  aria-pressed={isActive}
                  aria-label={`Step ${index + 1}: ${step.title}. ${step.text}`}
                  onClick={() => setActiveStep(index)}
                >
                  <span className="learning-step-pin" aria-hidden="true" />
                  <span className="learning-step-topline">
                    <span className="learning-step-number">{step.number}</span>
                    <span className="learning-step-label">{step.label}</span>
                  </span>
                  <span className="learning-step-icon" aria-hidden="true">
                    <Icon size={25} strokeWidth={1.8} />
                  </span>
                  <span className="learning-step-copy">
                    <span className="learning-step-title">{step.title}</span>
                    <span className="learning-step-text">{step.text}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ol>

        <p className="journey-current" aria-live="polite">
          <span className="journey-current-dot" aria-hidden="true" />
          Now exploring: <strong>{currentStep.title}</strong>
        </p>
      </div>

      <div className="learning-cta">
        <div className="learning-cta-title">
          <Cpu size={23} aria-hidden="true" />
          <span>Ready to make something smart?</span>
        </div>

        <Link to="/courses" className="learning-cta-button">
          Explore Our Courses
          <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import "./KitLearningProcess.css";

const learningStages = [
  {
    step: "01",
    title: "Explore Components",
    text: "Unbox microcontrollers, breadboards, and sensor modules to see how each part works.",
  },
  {
    step: "02",
    title: "Understand Electronics",
    text: "Learn voltage, current, polarity, and circuit safety through guided mini-labs.",
  },
  {
    step: "03",
    title: "Connect Sensors",
    text: "Wire ultrasonic, temperature, motion, and light sensors onto your board.",
  },
  {
    step: "04",
    title: "Write & Upload Code",
    text: "Program logic in C++/Arduino or MicroPython and flash it directly to hardware.",
  },
  {
    step: "05",
    title: "Build Real Projects",
    text: "Combine sensors, actuators, and enclosures into working IoT and robotics prototypes.",
  },
  {
    step: "06",
    title: "Test & Innovate",
    text: "Benchmark performance, troubleshoot edge cases, and customize your own solution.",
  },
];

export default function KitLearningProcess() {
  const [activeStage, setActiveStage] = useState(0);

  return (
    <section
      className="kit-learning-process"
      id="kit-learning-process"
      aria-labelledby="kit-process-title"
    >
      <div className="products-shell">
        <header className="products-section-heading" data-animate="fade-up">
          <span className="section-kicker">
            <i aria-hidden="true" />
            <span>HOW KITS SUPPORT PRACTICAL LEARNING</span>
            <i aria-hidden="true" />
          </span>
          <h2 id="kit-process-title">
            A 6-stage journey from <em>parts to innovation</em>
          </h2>
          <p>
            Every ProJenius kit follows a structured hands-on progression designed for school learners and college builders alike.
          </p>
        </header>

        <div className="klp-pinned-board">
          <svg
            className="klp-zigzag-svg"
            viewBox="0 0 800 620"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              className="klp-zigzag-path"
              d="M 200 70 C 380 70, 420 140, 600 140 C 420 200, 380 260, 200 260 C 380 320, 420 380, 600 380 C 420 440, 380 500, 200 500 C 380 540, 420 570, 600 570"
            />
          </svg>
          {learningStages.map((stage, index) => {
            const isActive = activeStage === index;
            const isEven = index % 2 === 1;
            return (
              <button
                type="button"
                key={stage.step}
                className={`klp-pinned-card${isEven ? " klp-offset-down" : " klp-offset-up"}${isActive ? " is-active" : ""}`}
                onClick={() => setActiveStage(index)}
                onMouseEnter={() => setActiveStage(index)}
                aria-pressed={isActive}
              >
                <span className="klp-pin" aria-hidden="true" />
                <div className="klp-note-inner">
                  <span className="klp-note-num">{stage.step}</span>
                  <h3>{stage.title}</h3>
                  <p>{stage.text}</p>
                </div>
              </button>
            );
          })}
        </div>

        <div className="klp-footer-cta">
          <Link className="klp-pathway-link" to="/courses">
            <span>Explore learning pathways</span>
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

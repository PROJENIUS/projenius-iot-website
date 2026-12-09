import { Link } from "react-router-dom";
import { ArrowRight, Compass, Cpu, Rocket } from "lucide-react";
import "./WhyTechnology.css";

const transformSteps = [
  {
    number: "1",
    title: "Explore & Question",
    description:
      "Spark curiosity by observing how everyday technology works and asking bold questions.",
    icon: Compass,
  },
  {
    number: "2",
    title: "Build & Experiment",
    description:
      "Connect real sensors, circuits, and code to turn ideas into working prototypes.",
    icon: Cpu,
  },
  {
    number: "3",
    title: "Create & Lead",
    description:
      "Gain the confidence to solve real-world problems and present solutions clearly.",
    icon: Rocket,
  },
];

export default function WhyTechnology() {
  return (
    <section className="transform-section" aria-labelledby="transform-title">
      <div className="transform-shell">
        <header className="transform-header">
          <div className="transform-eyebrow">
            <span className="transform-line" aria-hidden="true" />
            <span>WHAT IT TRANSFORMS</span>
            <span className="transform-line" aria-hidden="true" />
          </div>

          <h2 id="transform-title">
            How hands-on technology <span>transforms young learners</span>
          </h2>

          <p>
            Technology projects encourage children to think, test, make
            mistakes, solve problems and explain what they build.
          </p>
        </header>

        <div className="transform-flow">
          {transformSteps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div className="transform-step-wrap" key={step.number}>
                <article className="transform-step">
                  <div className="transform-icon-outer">
                    <span className="transform-step-num">{step.number}</span>
                    <div className="transform-icon-ring">
                      <div className="transform-icon-inner">
                        <Icon size={28} strokeWidth={1.9} />
                      </div>
                    </div>
                  </div>

                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </article>

                {index < transformSteps.length - 1 && (
                  <svg
                    className={`transform-connector ${
                      index % 2 === 0 ? "is-down" : "is-up"
                    }`}
                    viewBox="0 0 120 40"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d={
                        index % 2 === 0
                          ? "M4 10 C 36 34, 84 34, 116 10"
                          : "M4 30 C 36 6, 84 6, 116 30"
                      }
                      stroke="#1671c8"
                      strokeOpacity="0.45"
                      strokeWidth="2"
                      strokeDasharray="5 5"
                      strokeLinecap="round"
                    />
                  </svg>
                )}
              </div>
            );
          })}
        </div>

        <div className="transform-cta-wrap">
          <Link to="/courses" className="transform-cta">
            <span>Explore Courses</span>
            <ArrowRight size={17} strokeWidth={2.2} />
          </Link>
        </div>
      </div>
    </section>
  );
}

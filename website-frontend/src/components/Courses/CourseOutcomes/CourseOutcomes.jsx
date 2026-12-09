import {
  BrainCircuit,
  Code2,
  Lightbulb,
  Wrench,
} from "lucide-react";

import "./CourseOutcomes.css";

const outcomes = [
  {
    icon: BrainCircuit,
    title: "Think logically",
    text: "Break a challenge into smaller steps and reason through possible solutions.",
    tone: "outcome-blue",
  },
  {
    icon: Wrench,
    title: "Build with components",
    text: "Explore how sensors, circuits, and connected devices work together.",
    tone: "outcome-teal",
  },
  {
    icon: Code2,
    title: "Create with code",
    text: "Use programming ideas to bring a device or project to life.",
    tone: "outcome-violet",
  },
  {
    icon: Lightbulb,
    title: "Experiment & improve",
    text: "Test an idea, learn from what happens, and make the next version better.",
    tone: "outcome-coral",
  },
];

export default function CourseOutcomes() {
  return (
    <section className="course-outcomes" aria-labelledby="course-outcomes-title">
      <header className="course-outcomes-heading" data-animate="fade-up">
        <span>LEARNING OUTCOMES</span>
        <h2 id="course-outcomes-title">Skills that turn ideas into <strong>projects.</strong></h2>
        <p>Learning outcomes depend on the selected course and project activities.</p>
      </header>
      <div className="course-outcomes-grid">
        {outcomes.map(({ icon: Icon, title, text, tone }, index) => (
          <article className={`course-outcome-card ${tone} motion-card motion-card-${index % 2 ? "tilt" : "lift"}`} key={title}>
            <span className="course-outcome-icon" aria-hidden="true"><Icon size={23} /></span>
            <span className="course-outcome-index">0{index + 1}</span>
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

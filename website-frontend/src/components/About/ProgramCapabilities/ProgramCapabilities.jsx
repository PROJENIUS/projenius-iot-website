import {
  ArrowRight,
  Bot,
  Boxes,
  BookOpenCheck,
  CircuitBoard,
} from "lucide-react";
import { Link } from "react-router-dom";

import "./ProgramCapabilities.css";

const capabilities = [
  {
    title: "IoT kits",
    description: "Explore sensors, boards, and connected devices through practical experiments.",
    link: "Explore kits",
    to: "/products#product-catalog",
    icon: Boxes,
    style: "capability-blue",
    motion: "lift",
  },
  {
    title: "Project building",
    description: "Take an idea from a first prototype to a project you can demonstrate.",
    link: "See project ideas",
    to: "/products#project-showcase",
    icon: CircuitBoard,
    style: "capability-violet",
    motion: "tilt",
  },
  {
    title: "Guided learning",
    description: "Learn new concepts with structured activities and support along the way.",
    link: "Find a course",
    to: "/courses",
    icon: BookOpenCheck,
    style: "capability-mint",
    motion: "pop",
  },
  {
    title: "Robotics",
    description: "Build and program robots while learning how hardware and code work together.",
    link: "Explore learning",
    to: "/courses#popular-learning",
    icon: Bot,
    style: "capability-amber",
    motion: "lift",
  },
];

export default function ProgramCapabilities() {
  return (
    <section className="program-capabilities" aria-labelledby="capabilities-title">
      <header className="capabilities-heading" data-animate="fade-up">
        <span className="capabilities-kicker">LEARN · BUILD · EXPLORE</span>
        <h2 id="capabilities-title">From the first component to a <strong>working idea.</strong></h2>
        <p>Explore the different ways learners can get hands-on with technology.</p>
      </header>

      <div className="capabilities-grid">
        {capabilities.map((capability, index) => {
          const Icon = capability.icon;

          return (
            <article
              className={`capability-card ${capability.style} motion-card motion-card-${capability.motion}`}
              key={capability.title}
              data-delay={index + 1}
            >
              <span className="capability-icon" aria-hidden="true">
                <Icon size={23} strokeWidth={2.1} />
              </span>
              <span className="capability-index">0{index + 1} / 04</span>
              <h3>{capability.title}</h3>
              <p>{capability.description}</p>
              <Link to={capability.to} className="capability-link">
                {capability.link}
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </article>
          );
        })}
      </div>
    </section>
  );
}

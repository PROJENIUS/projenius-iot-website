import {
  Bot,
  CircuitBoard,
  Code2,
  Cpu,
  Lightbulb,
  Wifi,
} from "lucide-react";
import { Link } from "react-router-dom";

import "./WhatCanYouLearn.css";

const topics = [
  { title: "Internet of Things", short: "IoT", icon: Wifi, tone: "cyan" },
  { title: "Robotics", short: "Robotics", icon: Bot, tone: "violet" },
  { title: "Electronics", short: "Electronics", icon: CircuitBoard, tone: "coral" },
  { title: "Coding", short: "Coding", icon: Code2, tone: "blue" },
  { title: "Sensors & circuits", short: "Sensors", icon: Cpu, tone: "mint" },
  { title: "Creative problem-solving", short: "Innovation", icon: Lightbulb, tone: "amber" },
];

export default function WhatCanYouLearn() {
  return (
    <section className="what-learn-section" aria-labelledby="what-learn-title">
      <header className="what-learn-heading" data-animate="fade-up">
        <span className="what-learn-kicker">EXPLORE THE SMART WORLD</span>
        <h2 id="what-learn-title">What can you <strong>learn?</strong></h2>
        <p>Discover the technology inside everyday devices, then put the ideas into practice.</p>
      </header>

      <div className="what-learn-grid" data-animate="fade-up" data-delay="2">
        {topics.map((topic, index) => {
          const Icon = topic.icon;
          return (
            <Link
              className={`what-learn-card learn-${topic.tone} motion-card motion-card-${index % 2 ? "tilt" : "lift"}`}
              to="/courses"
              key={topic.title}
              data-delay={(index % 4) + 1}
            >
              <span className="what-learn-icon" aria-hidden="true">
                <Icon size={25} strokeWidth={2} />
              </span>
              <span className="what-learn-card-title">{topic.short}</span>
              <span className="what-learn-card-detail">{topic.title}</span>
              <span className="what-learn-circuit" aria-hidden="true" />
              <span className="what-learn-reflection" aria-hidden="true" />
            </Link>
          );
        })}
      </div>
    </section>
  );
}

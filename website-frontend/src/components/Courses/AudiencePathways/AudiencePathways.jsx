import {
  ArrowUpRight,
  Bot,
  GraduationCap,
  Users,
} from "lucide-react";
import { Link } from "react-router-dom";

import "./AudiencePathways.css";

const pathways = [
  {
    title: "For students",
    description:
      "Start with the fundamentals, then turn curiosity into a working project.",
    label: "Find a learning path",
    to: "/courses#popular-learning",
    icon: GraduationCap,
    tone: "student",
    number: "01",
  },
  {
    title: "For colleges",
    description:
      "Bring practical IoT, electronics, and robotics sessions to your campus.",
    label: "Plan a workshop",
    to: "/contact?type=workshop",
    icon: Users,
    tone: "college",
    number: "02",
  },
  {
    title: "For makers",
    description:
      "Explore components and kits for prototypes, experiments, and new ideas.",
    label: "Explore the kits",
    to: "/products",
    icon: Bot,
    tone: "maker",
    number: "03",
  },
];

export default function AudiencePathways() {
  return (
    <section className="audience-pathways" aria-labelledby="pathways-title">
      <div className="audience-pathways-heading" data-animate="fade-up">
        <span className="audience-pathways-kicker">CHOOSE YOUR STARTING POINT</span>
        <h2 id="pathways-title">A path for every kind of <strong>curious mind.</strong></h2>
        <p>Find the right way to learn, collaborate, or start building.</p>
      </div>

      <div className="audience-pathways-grid">
        {pathways.map((pathway, index) => {
          const Icon = pathway.icon;

          return (
            <article
              className={`pathway-card pathway-${pathway.tone} motion-card motion-card-${index === 1 ? "tilt" : "lift"}`}
              key={pathway.title}
              data-delay={index + 1}
            >
              <div className="pathway-card-top">
                <span className="pathway-number">{pathway.number}</span>
                <span className="pathway-icon" aria-hidden="true">
                  <Icon size={23} strokeWidth={2.2} />
                </span>
              </div>
              <h3>{pathway.title}</h3>
              <p>{pathway.description}</p>
              <Link to={pathway.to} className="pathway-link">
                {pathway.label}
                <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
            </article>
          );
        })}
      </div>
    </section>
  );
}

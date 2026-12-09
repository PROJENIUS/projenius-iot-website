/**
 * FILE: Skill.jsx
 * PATH: website-frontend/src/components/About/Skill/Skill.jsx
 * PROJECT: ProJenius Kids
 * PURPOSE: Skill module; inspect exported declarations and imports for exact responsibility.
 * EXPORTS/DECLARATIONS: Skill
 * IMPORTS: lucide-react, ../../../assets/About/Skill/problem-solving.png, ../../../assets/About/Skill/creativity.png, ../../../assets/About/Skill/hands-on-building.png, ../../../assets/About/Skill/programming-skills.png, ../../../assets/About/Skill/automation-robotics.png, ../../../assets/About/Skill/experimentation.png, ../../../assets/About/Skill/innovation-mindset.png, ../../../assets/About/Skill/teamwork-collaboration.png, ./Skill.css
 * HOOKS: None detected by static scan.
 * API PATH LITERALS: No literal /api path detected; dynamic endpoint construction may still exist.
 * NOTES: Generated documentation header proposal; verify before inserting. No application logic is changed.
 */

import {
  ArrowRight,
  Lightbulb,
  Palette,
  Wrench,
  Code2,
  Settings,
  FlaskConical,
  Rocket,
  Users,
} from "lucide-react";

import problemSolvingImage from "../../../assets/About/Skill/problem-solving.png";
import creativityImage from "../../../assets/About/Skill/creativity.png";
import handsOnBuildingImage from "../../../assets/About/Skill/hands-on-building.png";
import programmingSkillsImage from "../../../assets/About/Skill/programming-skills.png";
import automationRoboticsImage from "../../../assets/About/Skill/automation-robotics.png";
import experimentationImage from "../../../assets/About/Skill/experimentation.png";
import innovationMindsetImage from "../../../assets/About/Skill/innovation-mindset.png";
import teamworkCollaborationImage from "../../../assets/About/Skill/teamwork-collaboration.png";

import "./Skill.css";

const skills = [
  {
    title: "Problem Solving",
    description:
      "Identify problems, analyze challenges and find creative solutions.",
    image: problemSolvingImage,
    icon: Lightbulb,
    tone: "blue",
  },
  {
    title: "Creativity",
    description:
      "Turn your ideas into innovative designs and working prototypes.",
    image: creativityImage,
    icon: Palette,
    tone: "purple",
  },
  {
    title: "Hands-on Building",
    description:
      "Gain practical experience by working on real projects.",
    image: handsOnBuildingImage,
    icon: Wrench,
    tone: "yellow",
  },
  {
    title: "Programming Skills",
    description:
      "Learn to code and build real-world applications.",
    image: programmingSkillsImage,
    icon: Code2,
    tone: "violet",
  },
  {
    title: "Automation & Robotics",
    description:
      "Understand how robots work and create automated systems using real components.",
    image: automationRoboticsImage,
    icon: Settings,
    tone: "green",
  },
  {
    title: "Experimentation",
    description:
      "Try, test and learn through hands-on experiments and real-world scenarios.",
    image: experimentationImage,
    icon: FlaskConical,
    tone: "lavender",
  },
  {
    title: "Innovation Mindset",
    description:
      "Think differently, explore new possibilities and build solutions for a better tomorrow.",
    image: innovationMindsetImage,
    icon: Rocket,
    tone: "pink",
  },
  {
    title: "Teamwork & Collaboration",
    description:
      "Work together, share ideas and build amazing projects as a team.",
    image: teamworkCollaborationImage,
    icon: Users,
    tone: "cyan",
  },
];

const rowOneSkills = skills.slice(0, 4);
const rowTwoSkills = skills.slice(4, 8);

function SkillCard({ skill }) {
  const Icon = skill.icon;

  return (
    <article className={`skill-card skill-${skill.tone}`}>
      <div className="skill-image-wrap">
        <img
          src={skill.image}
          alt={`${skill.title} skill`}
          className="skill-image"
          loading="lazy"
          decoding="async"
        />
      </div>

      <div className="skill-content">
        <div className="skill-badge" aria-hidden="true">
          <Icon size={24} strokeWidth={2.3} />
        </div>

        <div className="skill-copy">
          <h3>{skill.title}</h3>
          <p>{skill.description}</p>
        </div>

        <span className="skill-arrow" aria-hidden="true" title={skill.title}>
          <ArrowRight size={20} strokeWidth={2.5} />
        </span>
      </div>
    </article>
  );
}

function SkillMarqueeRow({ items, direction, duration, label }) {
  const loopItems = [...items, ...items];

  return (
    <div className="skill-marquee" aria-label={label}>
      <div
        className={`skill-track skill-track-${direction}`}
        style={{ "--skill-duration": `${duration}s` }}
      >
        {loopItems.map((skill, index) => (
          <div
            className="skill-track-item"
            key={`${skill.title}-${index}`}
            aria-hidden={index >= items.length}
          >
            <SkillCard skill={skill} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Skill() {
  return (
    <section className="skill-section" aria-labelledby="skill-title">
      <div
        className="skill-decoration skill-decoration-left"
        aria-hidden="true"
      />
      <div
        className="skill-decoration skill-decoration-right"
        aria-hidden="true"
      />
      <div className="skill-dots skill-dots-left" aria-hidden="true" />
      <div className="skill-dots skill-dots-right" aria-hidden="true" />

      <div className="skill-container">
        <header className="skill-heading">
          <div className="skill-eyebrow">
            <span className="skill-line" aria-hidden="true" />
            <span>SKILLS YOU'LL BUILD</span>
            <span className="skill-line" aria-hidden="true" />
          </div>

          <h2 id="skill-title">
            More than just learning,
            <br className="skill-desktop-break" />
            you'll build <strong>real skills for the future.</strong>
          </h2>

          <p>
            Develop practical skills that help you think, create, build and solve
            real-world problems.
          </p>
        </header>

        <div className="skill-rows">
          <SkillMarqueeRow
            items={skills}
            direction="left"
            duration={48}
            label="Skills you will build"
          />
        </div>
      </div>
    </section>
  );
}

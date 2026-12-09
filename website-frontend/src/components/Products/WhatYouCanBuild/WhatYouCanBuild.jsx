import { ArrowRight, Bot, Cloud, Cpu, Home, ShieldCheck, Sprout, Sun, Wind } from "lucide-react";
import { Link } from "react-router-dom";
import projectAirImg from "../../../assets/Products/project-air.webp";
import projectHomeImg from "../../../assets/Products/project-home.webp";
import projectRobotImg from "../../../assets/Products/project-robot.webp";
import projectIrrigationImg from "../../../assets/Products/project-irrigation.webp";
import projectSecurityImg from "../../../assets/Products/project-security.webp";
import projectSolarImg from "../../../assets/Products/project-solar.webp";
import projectWeatherImg from "../../../assets/Products/project-weather.webp";
import projectLineImg from "../../../assets/Products/project-line-follower.webp";
import "./WhatYouCanBuild.css";

const buildProjects = [
  {
    title: "Smart Home Automation",
    description: "Control lighting, fans, and appliances remotely via Wi-Fi dashboards.",
    image: projectHomeImg,
    icon: Home,
  },
  {
    title: "Autonomous Rover",
    description: "Build obstacle-avoiding robots with ultrasonic sensors and motor drivers.",
    image: projectRobotImg,
    icon: Bot,
  },
  {
    title: "Air Quality Monitor",
    description: "Track CO2, VOCs, and particulates in real time with cloud alerts.",
    image: projectAirImg,
    icon: Wind,
  },
  {
    title: "Smart Plant Irrigation",
    description: "Automate soil moisture sensing and precision water pump control.",
    image: projectIrrigationImg,
    icon: Sprout,
  },
  {
    title: "Smart Security System",
    description: "Create motion-triggered alarms and RFID access prototypes.",
    image: projectSecurityImg,
    icon: ShieldCheck,
  },
  {
    title: "Solar Energy Tracker",
    description: "Measure solar output and optimize panel angles with light sensors.",
    image: projectSolarImg,
    icon: Sun,
  },
  {
    title: "IoT Weather Station",
    description: "Log temperature, humidity, and pressure to live web charts.",
    image: projectWeatherImg,
    icon: Cloud,
  },
  {
    title: "Line-Following Bot",
    description: "Program PID-style infrared sensor tracking for high-speed paths.",
    image: projectLineImg,
    icon: Cpu,
  },
];

const rowOne = buildProjects.slice(0, 4);
const rowTwo = buildProjects.slice(4, 8);

function BuildCard({ item }) {
  const Icon = item.icon;
  return (
    <article className="wyb-card">
      <div className="wyb-image-wrap">
        <img
          src={item.image}
          alt={`${item.title} sample project`}
          className="wyb-image"
          loading="lazy"
          decoding="async"
        />
      </div>
      <div className="wyb-content">
        <div className="wyb-badge" aria-hidden="true">
          <Icon size={22} strokeWidth={2.2} />
        </div>
        <div className="wyb-copy">
          <h3>{item.title}</h3>
          <p>{item.description}</p>
        </div>
        <Link to="/products#project-showcase" className="wyb-arrow" aria-label={`Explore ${item.title}`}>
          <ArrowRight size={18} strokeWidth={2.4} />
        </Link>
      </div>
    </article>
  );
}

function BuildMarqueeRow({ items, direction, label }) {
  const loopItems = [...items, ...items];
  return (
    <div className="wyb-marquee-row" aria-label={label}>
      <div className={`wyb-marquee-track wyb-track-${direction}`}>
        {loopItems.map((item, idx) => (
          <BuildCard key={`${item.title}-${idx}`} item={item} />
        ))}
      </div>
    </div>
  );
}

export default function WhatYouCanBuild() {
  return (
    <section className="what-you-can-build" id="what-you-can-build" aria-labelledby="wyb-title">
      <div className="products-shell">
        <header className="products-section-heading" data-animate="fade-up">
          <span className="section-kicker">
            <i aria-hidden="true" />
            <span>WHAT YOU CAN BUILD</span>
            <i aria-hidden="true" />
          </span>
          <h2 id="wyb-title">
            Turn components into <em>real-world builds</em>
          </h2>
          <p>
            Sample projects students and makers can prototype using ProJenius kits — from smart homes to autonomous rovers.
          </p>
        </header>
      </div>

      <div className="wyb-marquee-stack">
        <BuildMarqueeRow items={rowOne} direction="left" label="Featured IoT and Robotics builds row 1" />
        <BuildMarqueeRow items={rowTwo} direction="right" label="Featured IoT and Robotics builds row 2" />
      </div>
    </section>
  );
}

import { useEffect, useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, Cpu, X } from "lucide-react";
import { Link } from "react-router-dom";
import { createPortal } from "react-dom";
import projectHomeImg from "../../../assets/Products/project-home.webp";
import projectRobotImg from "../../../assets/Products/project-robot.webp";
import projectAirImg from "../../../assets/Products/project-air.webp";
import projectIrrigationImg from "../../../assets/Products/project-irrigation.webp";
import projectSecurityImg from "../../../assets/Products/project-security.webp";
import projectSolarImg from "../../../assets/Products/project-solar.webp";
import "./ProjectShowcase.css";

const SAMPLE_PROJECTS = [
  {
    id: "smart-campus-energy",
    title: "Smart Campus Energy Grid",
    category: "IoT & Automation",
    image: projectHomeImg,
    description:
      "Illustrative student prototype automating classroom lighting and fans using occupancy sensors and live power telemetry.",
    technologies: ["ESP32", "PIR Sensors", "Relay Module"],
    outcome: "Demonstrates automated energy conservation for school & college labs.",
  },
  {
    id: "autonomous-delivery-rover",
    title: "Autonomous Rover",
    category: "Robotics",
    image: projectRobotImg,
    description:
      "Sample robotics build navigating indoor corridors with ultrasonic ranging and differential motor control.",
    technologies: ["Arduino Uno", "HC-SR04", "L298N Driver"],
    outcome: "Teaches sensor fusion, motor PWM, and autonomous path correction.",
  },
  {
    id: "campus-air-quality",
    title: "Real-Time Air Quality Node",
    category: "Environmental IoT",
    image: projectAirImg,
    description:
      "Compact desk-mounted monitor tracking temperature, humidity, and air particulates.",
    technologies: ["ESP8266", "MQ-135", "OLED"],
    outcome: "Visualizes environmental data on local displays and web charts.",
  },
  {
    id: "smart-greenhouse-irrigation",
    title: "Automated Irrigation",
    category: "Agri-Tech IoT",
    image: projectIrrigationImg,
    description:
      "Soil-moisture-driven micro-pump controller designed for school science exhibitions.",
    technologies: ["Moisture Sensor", "Relay", "Arduino"],
    outcome: "Applies closed-loop feedback to conserve water automatically.",
  },
  {
    id: "rfid-lab-access",
    title: "Smart Lab Access",
    category: "Embedded Systems",
    image: projectSecurityImg,
    description:
      "RFID-authenticated door lock prototype with buzzer alerts and entry logging.",
    technologies: ["RC522 RFID", "Servo Lock", "ESP32"],
    outcome: "Introduces authentication logic and hardware state machines.",
  },
  {
    id: "solar-tracking-array",
    title: "Dual-Axis Solar Tracker",
    category: "Renewable Tech",
    image: projectSolarImg,
    description:
      "Light-seeking solar panel mount that tilts toward peak illumination.",
    technologies: ["LDR Array", "Dual Servos", "Arduino Nano"],
    outcome: "Connects renewable energy concepts with servo control.",
  },
];

export default function ProjectShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedProject, setSelectedProject] = useState(null);
  const [paused, setPaused] = useState(false);
  const count = SAMPLE_PROJECTS.length;
  const angleStep = 360 / count;

  useEffect(() => {
    if (paused || selectedProject) return;
    const timer = setInterval(() => {
      setActiveIndex((i) => (i + 1) % count);
    }, 3000);
    return () => clearInterval(timer);
  }, [paused, selectedProject, count]);

  const prev = () => setActiveIndex((i) => (i - 1 + count) % count);
  const next = () => setActiveIndex((i) => (i + 1) % count);

  return (
    <section
      className="project-showcase"
      id="project-showcase"
      aria-labelledby="project-showcase-title"
    >
      <div className="products-shell">
        <header className="products-section-heading" data-animate="fade-up">
          <span className="section-kicker">
            <i aria-hidden="true" />
            <span>PAST PROJECTS &amp; EXPERIENCES</span>
            <i aria-hidden="true" />
          </span>
          <h2 id="project-showcase-title">
            3D showcase of <em>student builds</em>
          </h2>
          <p>
            Illustrative IoT and robotics project placeholders arranged in an interactive 3D carousel.
          </p>
        </header>

        <div
          className="ps-carousel-stage"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div
            className="ps-carousel-ring"
            style={{ transform: `rotateY(${-activeIndex * angleStep}deg)` }}
          >
            {SAMPLE_PROJECTS.map((project, index) => {
              const isCurrent = index === activeIndex;
              return (
                <article
                  key={project.id}
                  className={`ps-ring-card${isCurrent ? " is-current" : ""}`}
                  style={{
                    transform: `rotateY(${index * angleStep}deg) translateZ(340px)`,
                  }}
                  onClick={() => setActiveIndex(index)}
                >
                  <div className="ps-ring-media">
                    <img
                      src={project.image}
                      alt={`${project.title} sample project`}
                      loading="lazy"
                      decoding="async"
                    />
                    <span className="ps-ring-pill">{project.category}</span>
                  </div>
                  <div className="ps-ring-body">
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                    <button
                      type="button"
                      className="ps-detail-btn"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedProject(project);
                      }}
                    >
                      <span>View Project Details</span>
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        <div className="ps-carousel-controls">
          <button type="button" className="ps-nav-btn" onClick={prev} aria-label="Previous project">
            <ChevronLeft size={18} />
          </button>
          <span className="ps-carousel-counter">
            0{activeIndex + 1} / 0{count}
          </span>
          <button type="button" className="ps-nav-btn" onClick={next} aria-label="Next project">
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      {selectedProject && createPortal(
        <div
          className="ps-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="ps-modal-title"
          onClick={() => setSelectedProject(null)}
        >
          <div className="ps-modal-card" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="ps-modal-close"
              onClick={() => setSelectedProject(null)}
              aria-label="Close project details"
            >
              <X size={20} />
            </button>
            <div className="ps-modal-media">
              <img src={selectedProject.image} alt={selectedProject.title} />
            </div>
            <div className="ps-modal-body">
              <span className="ps-ring-pill">{selectedProject.category} · Sample Placeholder</span>
              <h3 id="ps-modal-title">{selectedProject.title}</h3>
              <p>{selectedProject.description}</p>
              <div className="ps-modal-outcome">
                <Cpu size={16} aria-hidden="true" />
                <span>{selectedProject.outcome}</span>
              </div>
              <ul className="ps-tech-list">
                {selectedProject.technologies.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>
              <Link to="/contact" className="ps-modal-cta">
                <span>Build This in Your Campus</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>,
        document.body
      )}
    </section>
  );
}

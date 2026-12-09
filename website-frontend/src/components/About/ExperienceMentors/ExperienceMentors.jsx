import {
  ArrowUpRight,
  BookOpenCheck,
  Compass,
  MessagesSquare,
  UsersRound,
  Wrench,
} from "lucide-react";
import { Link } from "react-router-dom";

import galleryProjects from "../../../assets/Products/gallery-projects.webp";
import galleryBuilding from "../../../assets/Products/gallery-building.webp";
import galleryRobotics from "../../../assets/Products/gallery-robotics.webp";
import galleryWorkshop from "../../../assets/Products/gallery-workshop.webp";
import galleryTraining from "../../../assets/Products/gallery-training.webp";
import galleryTeam from "../../../assets/Products/gallery-team.webp";

import "./ExperienceMentors.css";

const experienceGallery = [
  { src: galleryProjects, caption: "Student IoT & Robotics Showcase" },
  { src: galleryBuilding, caption: "Hands-On Circuit & Kit Building" },
  { src: galleryRobotics, caption: "Robotics Prototype Testing" },
  { src: galleryWorkshop, caption: "Interactive School Workshops" },
  { src: galleryTraining, caption: "Guided Mentor Sessions" },
  { src: galleryTeam, caption: "Collaborative Team Projects" },
];

const experiences = [
  {
    icon: BookOpenCheck,
    title: "Guided learning",
    text: "Learners explore IoT, robotics, coding, and electronics through structured lessons.",
  },
  {
    icon: Wrench,
    title: "Hands-on building",
    text: "Practical activities connect concepts with components, experiments, and project work.",
  },
  {
    icon: Compass,
    title: "Project exploration",
    text: "Learners can test ideas, improve prototypes, and share what they have made.",
  },
];

const support = [
  {
    icon: MessagesSquare,
    title: "Concept guidance",
    text: "Make new technology ideas easier to understand.",
  },
  {
    icon: Wrench,
    title: "Build support",
    text: "Get help as you connect components and test a project.",
  },
  {
    icon: UsersRound,
    title: "Program coordination",
    text: "Discuss the right learning format for your group or institution.",
  },
];

export default function ExperienceMentors() {
  const galleryLoop = [...experienceGallery, ...experienceGallery];

  return (
    <>
      <section className="about-curved-gallery" aria-label="Experiences and achievements gallery">
        <div className="about-curved-gallery-inner">
          <header className="about-curved-gallery-heading">
            <span>EXPERIENCES &amp; ACHIEVEMENTS</span>
            <h2>Moments from our <strong>hands-on journey.</strong></h2>
          </header>

          <div className="about-curved-viewport">
            <div className="about-curved-track">
              {galleryLoop.map((item, index) => (
                <figure
                  className="about-curved-card"
                  key={`${item.caption}-${index}`}
                  aria-hidden={index >= experienceGallery.length}
                >
                  <img
                    src={item.src}
                    alt={item.caption}
                    loading="lazy"
                    decoding="async"
                  />
                  <figcaption>{item.caption}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="about-experience" aria-labelledby="about-experience-title">
        <div className="about-experience-inner">
          <header className="about-experience-heading" data-animate="fade-up">
            <span>OUR EXPERIENCE &amp; ACHIEVEMENTS</span>
            <h2 id="about-experience-title">Learning made <strong>hands-on.</strong></h2>
            <p>
              Our work is best seen in the learning process: explore an idea,
              build something practical, then share what you learned.
            </p>
          </header>
          <div className="about-experience-grid">
            {experiences.map(({ icon: Icon, title, text }, index) => (
              <article
                className={`about-experience-card motion-card motion-card-${index === 1 ? "tilt" : "lift"}`}
                key={title}
              >
                <span className="about-experience-icon" aria-hidden="true"><Icon size={22} /></span>
                <span className="about-experience-index">0{index + 1}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
          <p className="about-experience-note">
            Published project photos and workshop experiences are available in our{" "}
            <Link to="/products#past-experiences">Products &amp; Kits experience collection</Link>.
            Awards and numerical achievements are not listed unless verified.
          </p>
        </div>
      </section>

      <section className="mentor-support" aria-labelledby="mentor-support-title">
        <div className="mentor-support-inner">
          <header className="mentor-support-heading" data-animate="fade-up">
            <span>TEAM &amp; MENTOR SUPPORT</span>
            <h2 id="mentor-support-title">Guidance at every <strong>build stage.</strong></h2>
            <p>
              Get in touch to learn about the mentors and facilitators assigned
              to your course or workshop.
            </p>
          </header>
          <div className="mentor-support-grid">
            {support.map(({ icon: Icon, title, text }) => (
              <article className="mentor-support-card" key={title}>
                <span aria-hidden="true"><Icon size={21} /></span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
          <Link className="mentor-support-link" to="/contact">
            Ask about our team <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}

import { useEffect } from "react";
import { ArrowRight, BookOpen, Cpu, GraduationCap, Play, Wrench } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import PageHero from "../../PageHero/PageHero.jsx";
import courseSessionOne from "../../../assets/Courses/Hero/course-session-1.png";
import courseSessionTwo from "../../../assets/Courses/Hero/course-session-2.png";
import courseSessionThree from "../../../assets/Courses/Hero/course-session-3.png";
import courseSessionFour from "../../../assets/Courses/Hero/course-session-4.png";
import "./CourseHero.css";

function CoursePhotoScene() {
  return (
    <div className="course-photo-scene" aria-hidden="true">
      <div className="course-photo-grid">
        <figure className="course-photo-card course-photo-card-main">
          <img src={courseSessionFour} alt="" loading="eager" />
          <figcaption>
            <span>Live classroom</span>
            <strong>Learning together</strong>
          </figcaption>
        </figure>
        <figure className="course-photo-card course-photo-card-one">
          <img src={courseSessionOne} alt="" loading="eager" />
        </figure>
        <figure className="course-photo-card course-photo-card-two">
          <img src={courseSessionTwo} alt="" loading="eager" />
        </figure>
        <figure className="course-photo-card course-photo-card-three">
          <img src={courseSessionThree} alt="" loading="eager" />
        </figure>
        <div className="course-photo-index">01—04</div>
      </div>
    </div>
  );
}

const learningFeatures = [
  { label: "Learn by doing", description: "Practical activities", icon: BookOpen },
  { label: "Build projects", description: "Guided challenges", icon: Wrench },
  { label: "Explore IoT", description: "Technology in action", icon: Cpu },
  { label: "Grow your skills", description: "Step-by-step learning", icon: GraduationCap },
];

export default function CourseHero() {
  const location = useLocation();

  useEffect(() => {
    if (
      location.pathname !== "/courses" ||
      location.hash !== "#popular-learning"
    ) {
      return undefined;
    }

    const frameId = requestAnimationFrame(() => {
      document.getElementById("popular-learning")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });

    return () => cancelAnimationFrame(frameId);
  }, [location.pathname, location.hash]);

  const handleExploreClick = (event) => {
    if (location.pathname !== "/courses") return;
    const target = document.getElementById("popular-learning");

    if (target) {
      event.preventDefault();
      window.history.replaceState(
        null,
        "",
        `${location.pathname}${location.search}#popular-learning`,
      );
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <PageHero
      variant="courses"
      eyebrow="Explore · Learn · Build"
      title={<>Build skills. <span>Create projects.</span> Shape the future.</>}
      description="Learn IoT, electronics, robotics, coding, and AI through practical, project-based courses designed for curious young learners."
      scene={<CoursePhotoScene />}
      sceneLabel="Students learning electronics and connected technology in ProJenius courses"
      actions={
        <>
          <Link
            to="/courses#popular-learning"
            onClick={handleExploreClick}
            className="pj-btn pj-btn-primary"
            aria-label="Explore courses and go to Popular Learning"
          >
            <GraduationCap size={19} aria-hidden="true" />
            Explore Courses
            <ArrowRight size={17} aria-hidden="true" />
          </Link>
          <a href="#course-discover" className="pj-btn pj-btn-secondary">
            <Play size={15} aria-hidden="true" />
            Discover Learning
          </a>
        </>
      }
      stats={learningFeatures}
    />
  );
}

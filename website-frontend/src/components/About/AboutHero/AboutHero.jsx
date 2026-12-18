import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import PageHero from "../../PageHero/PageHero.jsx";
import aboutSessionOne from "../../../assets/About/Hero/about-session-1.png";
import aboutSessionTwo from "../../../assets/About/Hero/about-session-2.png";
import aboutSessionThree from "../../../assets/About/Hero/about-session-3.png";
import "./AboutHero.css";

function AboutPhotoCollage() {
  return (
    <div className="about-photo-collage" aria-hidden="true">
      <figure className="about-photo-card about-photo-card-main">
        <img src={aboutSessionThree} alt="" loading="eager" />
        <span>Live learning</span>
      </figure>
      <figure className="about-photo-card about-photo-card-top">
        <img src={aboutSessionOne} alt="" loading="eager" />
      </figure>
      <figure className="about-photo-card about-photo-card-bottom">
        <img src={aboutSessionTwo} alt="" loading="eager" />
      </figure>
      <div className="about-photo-badge">
        <strong>Hands-on</strong>
        <span>Technology education</span>
      </div>
    </div>
  );
}

export default function AboutHero() {
  return (
    <PageHero
      variant="about"
      eyebrow="About ProJenius"
      title={<>From curious ideas to <span>real-world innovations.</span></>}
      description="We are a technology education initiative focused on helping children understand and build with modern technology."
      scene={<AboutPhotoCollage />}
      sceneLabel="ProJenius students and mentors participating in hands-on technology sessions"
      actions={
        <>
          <Link to="/courses" className="pj-btn pj-btn-primary">
            Explore Courses <ArrowRight size={17} aria-hidden="true" />
          </Link>
          <Link to="/about" className="pj-btn pj-btn-secondary">
            Learn More <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </>
      }
    />
  );
}

import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import PageHero from "../../PageHero/PageHero.jsx";
import { AboutScene } from "../../PageHero/HeroScenes.jsx";

export default function AboutHero() {
  return (
    <PageHero
      variant="about"
      eyebrow="About ProJenius"
      title={<>From curious ideas to <span>real-world innovations.</span></>}
      description="We are a technology education initiative focused on helping children understand and build with modern technology."
      scene={<AboutScene />}
      sceneLabel="Illustration showing a learning idea progressing into a circuit prototype and working innovation"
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

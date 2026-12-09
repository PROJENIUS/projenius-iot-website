import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import PageHero from "../../components/PageHero/PageHero.jsx";
import { NotFoundScene } from "../../components/PageHero/HeroScenes.jsx";
import { usePageMeta } from "../../hooks/usePageMeta.js";
import "./NotFound.css";

export default function NotFound() {
  usePageMeta({
    title: "Page Not Found",
    description: "The page you are looking for could not be found.",
  });

  return (
    <PageHero
      variant="not-found"
      eyebrow="404 · Page not found"
      title={<>We couldn’t find <span>that page.</span></>}
      description="The link may be outdated or moved. Explore our courses, kits, or return to the homepage."
      scene={<NotFoundScene />}
      sceneLabel="Interactive illustration of a disconnected node with a reconnect control"
      sceneInteractive
      actions={
        <>
          <Link to="/" className="pj-btn pj-btn-primary">
            <ArrowLeft size={16} aria-hidden="true" />
            Back to Home
          </Link>
          <Link to="/courses" className="pj-btn pj-btn-secondary">
            Explore Courses
          </Link>
        </>
      }
    />
  );
}

import { ArrowRight, BookOpen, GraduationCap, Lightbulb, Star } from "lucide-react";
import { Link } from "react-router-dom";
import PageHero from "../../PageHero/PageHero.jsx";
import { PricingScene } from "../../PageHero/HeroScenes.jsx";

const benefits = [
  { label: "Age-wise learning paths", icon: GraduationCap },
  { label: "Hands-on projects", icon: BookOpen },
  { label: "Practical skills", icon: Lightbulb },
  { label: "Flexible plans", icon: Star },
];

export default function PricingHero() {
  return (
    <PageHero
      variant="pricing"
      eyebrow="Pricing"
      title={<>Simple plans for every stage of <span>learning.</span></>}
      description="Compare learning options for individuals and institutions, then choose a path that fits your goals."
      scene={<PricingScene />}
      sceneLabel="Learning plan hub connecting courses, projects, mentors, and IoT kits"
      actions={
        <Link to="/courses" className="pj-btn pj-btn-primary">
          Explore Courses <ArrowRight size={17} aria-hidden="true" />
        </Link>
      }
      stats={benefits}
    />
  );
}

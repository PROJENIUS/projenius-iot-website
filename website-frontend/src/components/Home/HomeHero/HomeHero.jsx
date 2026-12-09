import { ArrowRight, Cpu, ShieldCheck, Sparkles, Wrench } from "lucide-react";
import { Link } from "react-router-dom";
import PageHero from "../../PageHero/PageHero.jsx";
import { HomeScene } from "../../PageHero/HeroScenes.jsx";

const highlights = [
  {
    label: "Hands-on learning",
    description: "Learn by making and experimenting.",
    icon: Cpu,
  },
  {
    label: "Real projects",
    description: "Turn concepts into working ideas.",
    icon: Wrench,
  },
  {
    label: "Expert guidance",
    description: "Build with clear, supportive guidance.",
    icon: ShieldCheck,
  },
  {
    label: "Future-ready skills",
    description: "Explore skills for tomorrow's technology.",
    icon: Sparkles,
  },
];

export default function HomeHero() {
  return (
    <PageHero
      variant="home"
      eyebrow="Kids · STEM · Connected Technology"
      title={<>Explore. Build. <span>Connect. Innovate.</span></>}
      description="Give your child hands-on experience with IoT, electronics, coding, robotics, and emerging technologies through fun, practical projects."
      scene={<HomeScene />}
      sceneLabel="Illustration of an IoT gateway connecting a classroom, smart lab, garden, and library"
      actions={
        <>
          <Link to="/courses" className="pj-btn pj-btn-primary">
            Explore Courses <ArrowRight size={17} aria-hidden="true" />
          </Link>
          <Link to="/products" className="pj-btn pj-btn-secondary">
            Explore IoT Kits <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </>
      }
      stats={highlights}
    />
  );
}

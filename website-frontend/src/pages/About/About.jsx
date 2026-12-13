import AboutHero from "../../components/About/AboutHero/AboutHero.jsx";
import WhoWeAre from "../../components/About/WhoWeAre/WhoWeAre.jsx";
import ProgramCapabilities from "../../components/About/ProgramCapabilities/ProgramCapabilities.jsx";
import VisionMissionGoal from "../../components/About/VisionMissionGoal/VisionMissionGoal.jsx";
import Teaching from "../../components/About/Teaching/Teaching.jsx";
import LearningApproach from "../../components/About/LearningApproach/LearningApproach.jsx";
import Skill from "../../components/About/Skill/Skill.jsx";
import WhyTechnology from "../../components/About/WhyTechnology/WhyTechnology.jsx";
import ExperienceMentors from "../../components/About/ExperienceMentors/ExperienceMentors.jsx";
import AboutHighlights from "../../components/About/AboutHighlights/AboutHighlights.jsx";
import CTASection from "../../components/CTASection/CTASection.jsx";

export default function About() {
  return (
    <main className="about-page">
      <AboutHero />
      <WhoWeAre />
      <ProgramCapabilities />
      <VisionMissionGoal />
      <Teaching />
      <Skill />
      <LearningApproach />
      <WhyTechnology />
      <ExperienceMentors />
      <AboutHighlights />
      <CTASection />
    </main>
  );
}

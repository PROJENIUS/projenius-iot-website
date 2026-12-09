import { ArrowRight, MessageSquare } from "lucide-react";
import PageHero from "../../PageHero/PageHero.jsx";
import { ContactScene } from "../../PageHero/HeroScenes.jsx";

export default function ContactHero() {
  return (
    <PageHero
      variant="contact"
      eyebrow="Contact ProJenius"
      title="Let's Connect & Build Something Innovative"
      description="Have questions about our IoT kits, training programs or institutional solutions? Our team is here to help you."
      actions={
        <>
          <a className="pj-btn pj-btn-primary" href="#contact-form">
            <span>Contact Our Team</span>
            <ArrowRight size={17} aria-hidden="true" />
          </a>
          <a className="pj-btn pj-btn-secondary" href="#contact-form">
            <MessageSquare size={17} aria-hidden="true" />
            <span>Discuss Your Requirements</span>
          </a>
        </>
      }
      scene={<ContactScene />}
      sceneLabel="ProJenius team communication and IoT support preview"
    />
  );
}

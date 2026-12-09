/**
 * FILE: CTASection.jsx
 * PATH: website-frontend/src/components/CTASection/CTASection.jsx
 * PROJECT: ProJenius Kids
 * PURPOSE: CTASection module; inspect exported declarations and imports for exact responsibility.
 * EXPORTS/DECLARATIONS: CTASection
 * IMPORTS: lucide-react, ../../utils/whatsapp.js, ./CTASection.css
 * HOOKS: None detected by static scan.
 * API PATH LITERALS: No literal /api path detected; dynamic endpoint construction may still exist.
 * NOTES: Generated documentation header proposal; verify before inserting. No application logic is changed.
 */

import { ArrowRight, MessageCircle } from "lucide-react";
import { trackedWhatsAppUrl, trackWhatsAppClick } from "../../utils/whatsapp.js";
import "./CTASection.css";

export default function CTASection() {
  return (
    <section className="cta-section" data-animate="pop">
      <div data-animate="fade-left">
        <span className="cta-eyebrow">Start today</span>
        <h2>Let Your Child Start Building the Future</h2>
        <p>Give your child the opportunity to explore technology through real projects and hands-on learning.</p>
      </div>
      <a href={trackedWhatsAppUrl({ source: "Call-to-action section", message: "Hello TechSprout Kids! I would like to enquire about your programs." })} onClick={() => trackWhatsAppClick({ source: "Call-to-action section" })} target="_blank" rel="noreferrer" data-animate="fade-right"><MessageCircle size={18}/> Enroll Now <ArrowRight size={17}/></a>
    </section>
  );
}

/**
 * FILE: FAQs.jsx
 * PATH: website-frontend/src/pages/FAQs/FAQs.jsx
 * PROJECT: ProJenius Kids
 * PURPOSE: Frequently asked questions page.
 * EXPORTS/DECLARATIONS: FAQs
 * IMPORTS: ../../data/content.js, ../../components/PageHero/PageHero.jsx, ../../components/SectionTitle/SectionTitle.jsx, ../../components/FAQAccordion/FAQAccordion.jsx, ../../components/CTASection/CTASection.jsx, ../../components/FAQ/FAQHero/FAQHero.jsx, ../../components/FAQ/FAQContact/FAQContact.jsx
 * HOOKS: None detected by static scan.
 * API PATH LITERALS: No literal /api path detected; dynamic endpoint construction may still exist.
 * NOTES: Generated documentation header proposal; verify before inserting. No application logic is changed.
 */

import CTASection from "../../components/CTASection/CTASection.jsx";
import "./FAQs.css";
import FAQHero from "../../components/FAQ/FAQHero/FAQHero.jsx";
import FAQContact from "../../components/FAQ/FAQContact/FAQContact.jsx";

export default function FAQs() {
  return (
    <>
      {/* <PageHero
        eyebrow="FAQs"
        title="Questions parents usually ask."
        text="Open a question to see a simple answer. Update these answers with your actual policies before launch."
      /> */}
      <FAQHero />
      <FAQContact />
      <CTASection />
      {/* <main className="faqs-page">
        <SectionTitle
          eyebrow="Need to know"
          title="Frequently asked questions"
        />
        <FAQAccordion items={faqs} />
      </main> */}
      
    </>
  );
}

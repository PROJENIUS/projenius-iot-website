/**
 * FILE: Legal.jsx
 * PATH: website-frontend/src/pages/Legal/Legal.jsx
 * PROJECT: ProJenius
 * PURPOSE: Privacy Policy and Terms of Service pages.
 */

import { usePageMeta } from "../../hooks/usePageMeta.js";
import { siteConfig } from "../../config/site.js";
import Breadcrumbs from "../../components/Breadcrumbs/Breadcrumbs.jsx";
import "./Legal.css";

export function Privacy() {
  usePageMeta({
    title: "Privacy Policy",
    description: `Privacy Policy for ${siteConfig.companyName} technology education platform.`,
    canonicalPath: "/privacy",
  });

  return (
    <main className="legal-page">
      <div className="legal-container">
        <Breadcrumbs items={[{ label: "Privacy Policy" }]} />
        <h1>Privacy Policy</h1>
        <p className="legal-updated">Last updated: December 2026</p>

        <section>
          <h2>1. Information We Collect</h2>
          <p>
            When you submit an enquiry, book a workshop, or request course/kit information on{" "}
            {siteConfig.companyName}, we collect only the contact details necessary to respond to
            your request—such as your name, email address, phone number, institution name (for
            institutional enquiries), and program preferences.
          </p>
          <p>
            For school-age learners, we collect parent or guardian contact details and only the
            minimum age or grade information needed to recommend an appropriate learning track.
          </p>
        </section>

        <section>
          <h2>2. How We Use Your Information</h2>
          <ul>
            <li>To respond to course, kit, and institutional workshop enquiries.</li>
            <li>To provide onboarding, schedule updates, and technical support.</li>
            <li>To improve our curriculum, kits, and educational resources.</li>
          </ul>
          <p>We never sell, rent, or trade your personal information to third parties.</p>
        </section>

        <section>
          <h2>3. Data Security &amp; Retention</h2>
          <p>
            Enquiry records are stored securely with restricted administrative access. You may
            request access to, correction of, or deletion of your enquiry data at any time by
            contacting us at <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.
          </p>
        </section>
      </div>
    </main>
  );
}

export function Terms() {
  usePageMeta({
    title: "Terms of Service",
    description: `Terms of Service for ${siteConfig.companyName} courses, kits, and workshops.`,
    canonicalPath: "/terms",
  });

  return (
    <main className="legal-page">
      <div className="legal-container">
        <Breadcrumbs items={[{ label: "Terms of Service" }]} />
        <h1>Terms of Service</h1>
        <p className="legal-updated">Last updated: December 2026</p>

        <section>
          <h2>1. Educational Programs &amp; Kits</h2>
          <p>
            {siteConfig.companyName} provides hands-on technology courses, educational hardware kits,
            and institutional workshops. Course schedules, curriculum modules, and kit specifications
            are subject to periodic updates to keep content current and accurate.
          </p>
        </section>

        <section>
          <h2>2. Enrollment &amp; Pricing</h2>
          <p>
            Course fees and physical hardware kit pricing are listed separately. Institutional
            workshops and bulk kit orders are quoted based on participant count, duration, and
            customization requirements.
          </p>
        </section>

        <section>
          <h2>3. Acceptable Use &amp; Safety</h2>
          <p>
            Hardware kits are designed for educational experimentation. Learners should follow
            provided wiring diagrams and safety guidelines, with adult or mentor supervision for
            younger students.
          </p>
        </section>

        <section>
          <h2>4. Contact</h2>
          <p>
            For questions regarding these terms, please contact{" "}
            <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a> or call{" "}
            {siteConfig.phone}.
          </p>
        </section>
      </div>
    </main>
  );
}

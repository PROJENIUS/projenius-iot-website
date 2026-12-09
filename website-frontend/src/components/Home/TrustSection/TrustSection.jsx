/**
 * FILE: TrustSection.jsx
 * PATH: website-frontend/src/components/Home/TrustSection/TrustSection.jsx
 * PROJECT: ProJenius Kids
 * PURPOSE: TrustSection module; inspect exported declarations and imports for exact responsibility.
 * EXPORTS/DECLARATIONS: TrustSection
 * IMPORTS: lucide-react, ./TrustSection.css
 * HOOKS: None detected by static scan.
 * API PATH LITERALS: No literal /api path detected; dynamic endpoint construction may still exist.
 * NOTES: Generated documentation header proposal; verify before inserting. No application logic is changed.
 */

import { ShieldCheck } from "lucide-react";

import "./TrustSection.css";

const trustItems = [
  "Safe Learning Environment",
  "Practical Education",
  "Age-appropriate Learning",
  "Project-based Learning",
];

export default function TrustSection() {
  return (
    <section className="home-section trust-section">

      <div
        className="trust-copy"
        data-animate="fade-left"
      >

        <span className="eyebrow">
          For parents
        </span>

        <h2>
          Fun for kids. Meaningful for parents.
        </h2>

        <p>
          Our learning experience is designed to be playful
          without becoming childish, and practical without
          becoming overwhelming.
        </p>

      </div>


      <div className="trust-grid">

        {trustItems.map((item, index) => (

          <div
            key={item}
            data-animate="pop"
            data-delay={index + 1}
          >

            <span>
              0{index + 1}
            </span>

            <ShieldCheck size={20} />

            <b>
              {item}
            </b>

          </div>

        ))}

      </div>

    </section>
  );
}
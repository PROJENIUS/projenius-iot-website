import { useState } from "react";
import {
  Check,
  CheckCircle2,
  ClipboardCheck,
  CreditCard,
  ListChecks,
  Minus,
  Rocket,
  UserCheck,
} from "lucide-react";
import PricingHero from "../../components/Pricing/PricingHero/PricingHero.jsx";
import PricingTable from "../../components/Pricing/PricingTable/PricingTable.jsx";
import CTASection from "../../components/CTASection/CTASection.jsx";
import { FEATURE_COMPARISON_ROWS } from "../../data/pricingPlans.js";
import { usePageMeta } from "../../hooks/usePageMeta.js";
import "./Pricing.css";

const ENROLLMENT_TIMELINE = [
  {
    step: "01",
    icon: ListChecks,
    title: "Choose Your Plan",
    text: "Explore available learning plans and select the suitable option.",
  },
  {
    step: "02",
    icon: UserCheck,
    title: "Submit Your Details",
    text: "Enter the required student or institutional information.",
  },
  {
    step: "03",
    icon: ClipboardCheck,
    title: "Confirm Your Selection",
    text: "Review the selected plan and enrollment details.",
  },
  {
    step: "04",
    icon: CreditCard,
    title: "Payment Process",
    text: "Complete the applicable payment process.",
  },
  {
    step: "05",
    icon: CheckCircle2,
    title: "Enrollment Confirmation",
    text: "Receive enrollment confirmation and relevant information.",
  },
  {
    step: "06",
    icon: Rocket,
    title: "Start Learning",
    text: "Get started with your IoT and practical learning journey.",
  },
];

function renderCell(value) {
  if (value === true) {
    return (
      <span className="pc-check" aria-label="Included">
        <Check size={16} />
      </span>
    );
  }
  if (value === false) {
    return (
      <span className="pc-minus" aria-label="Not included">
        <Minus size={16} />
      </span>
    );
  }
  return <span className="pc-text-val">{value}</span>;
}

export default function Pricing() {
  usePageMeta({
    title: "Pricing | ProJenius",
    description: "Explore ProJenius learning plans, feature comparison, and enrollment process.",
  });

  const [activeStage, setActiveStage] = useState(0);

  return (
    <main className="pricing-page">
      <PricingHero />
      <PricingTable />

      {/* Feature Comparison */}
      <section className="pc-section" id="feature-comparison" aria-labelledby="pc-heading">
        <div className="pt-shell">
          <header className="pt-header" data-animate="fade-up">
            <span className="pt-kicker">
              <i aria-hidden="true" />
              <span>COMPARE PLANS</span>
              <i aria-hidden="true" />
            </span>
            <h2 id="pc-heading">
              Feature <em>Comparison</em>
            </h2>
            <p>
              See what is included across Starter, Explorer, Innovator, and Institutional sample plans.
            </p>
          </header>

          <div className="pc-table-wrap">
            <table className="pc-table">
              <thead>
                <tr>
                  <th className="pc-sticky-col">Feature</th>
                  <th>Starter</th>
                  <th>Explorer</th>
                  <th className="pc-featured-col">Innovator</th>
                  <th>Institutional</th>
                </tr>
              </thead>
              <tbody>
                {FEATURE_COMPARISON_ROWS.map((row) => (
                  <tr key={row.feature}>
                    <td className="pc-sticky-col pc-feature-name">{row.feature}</td>
                    <td>{renderCell(row.starter)}</td>
                    <td>{renderCell(row.explorer)}</td>
                    <td className="pc-featured-col">{renderCell(row.innovator)}</td>
                    <td>{renderCell(row.institutional)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Payment & Enrollment Process - Horizontal Animated Timeline */}
      <section className="pe-section" id="enrollment-process" aria-labelledby="pe-heading">
        <div className="pt-shell">
          <header className="pt-header" data-animate="fade-up">
            <span className="pt-kicker">
              <i aria-hidden="true" />
              <span>HOW IT WORKS</span>
              <i aria-hidden="true" />
            </span>
            <h2 id="pe-heading">
              Payment &amp; <em>Enrollment Process</em>
            </h2>
            <p>
              An illustrative 6-stage onboarding journey from plan selection to your first IoT build.
            </p>
          </header>

          <div className="pe-timeline-wrap">
            <div className="pe-line-track" aria-hidden="true">
              <span
                className="pe-line-fill"
                style={{ width: `${((activeStage + 1) / ENROLLMENT_TIMELINE.length) * 100}%` }}
              />
            </div>

            <div className="pe-stages">
              {ENROLLMENT_TIMELINE.map((stage, idx) => {
                const Icon = stage.icon;
                const isActive = idx === activeStage;
                return (
                  <button
                    type="button"
                    key={stage.step}
                    className={`pe-stage${isActive ? " is-active" : ""}`}
                    onClick={() => setActiveStage(idx)}
                    onMouseEnter={() => setActiveStage(idx)}
                    aria-pressed={isActive}
                  >
                    <span className="pe-node" aria-hidden="true">
                      <Icon size={18} />
                    </span>
                    <span className="pe-step-num">{stage.step}</span>
                    <h3>{stage.title}</h3>
                    <p>{stage.text}</p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </main>
  );
}

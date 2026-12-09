import { useState } from "react";
import { ArrowRight, Building2, Check, Cpu, Crown, Layers, Rocket } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { SAMPLE_PRICING_PLANS } from "../../../data/pricingPlans.js";
import "./PricingTable.css";

const PLAN_ICONS = {
  starter: Cpu,
  explorer: Layers,
  innovator: Rocket,
  institutional: Building2,
};

export default function PricingTable() {
  const [selectedPlan, setSelectedPlan] = useState("innovator");
  const navigate = useNavigate();

  const handlePlanAction = (plan) => {
    setSelectedPlan(plan.id);
    navigate("/contact");
  };

  return (
    <section className="pt-section" id="pricing-plans" aria-labelledby="pt-heading">
      <div className="pt-shell">
        <header className="pt-header" data-animate="fade-up">
          <span className="pt-kicker">
            <i aria-hidden="true" />
            <span>CHOOSE A PLAN</span>
            <i aria-hidden="true" />
          </span>
          <h2 id="pt-heading">
            Flexible plans for <em>every learner</em>
          </h2>
          <p>
            Sample placeholder plans for individual students, makers, and institutional campuses.
          </p>
        </header>

        <div className="pt-grid">
          {SAMPLE_PRICING_PLANS.map((plan) => {
            const Icon = PLAN_ICONS[plan.id] || Cpu;
            const isSelected = selectedPlan === plan.id;

            return (
              <article
                key={plan.id}
                className={`pt-card pt-variant-${plan.variant}${isSelected ? " is-selected" : ""}`}
                onClick={() => setSelectedPlan(plan.id)}
              >
                {plan.badge && (
                  <span className="pt-popular-badge">
                    <Crown size={13} aria-hidden="true" />
                    <span>{plan.badge}</span>
                  </span>
                )}

                <div className="pt-card-head">
                  <span className="pt-icon-box" aria-hidden="true">
                    <Icon size={20} />
                  </span>
                  <span className="pt-period-tag">{plan.period}</span>
                </div>

                <h3>{plan.name}</h3>
                <div className="pt-price-row">
                  <strong className="pt-price">{plan.price}</strong>
                </div>
                <p className="pt-desc">{plan.description}</p>

                <ul className="pt-features">
                  {plan.features.map((feat) => (
                    <li key={feat}>
                      <Check size={15} aria-hidden="true" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  className="pt-cta-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    handlePlanAction(plan);
                  }}
                >
                  <span>{plan.cta}</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

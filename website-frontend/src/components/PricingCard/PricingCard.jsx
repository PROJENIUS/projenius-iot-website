/**
 * FILE: PricingCard.jsx
 * PATH: website-frontend/src/components/PricingCard/PricingCard.jsx
 * PROJECT: ProJenius Kids
 * PURPOSE: Pricing reusable card.
 * EXPORTS/DECLARATIONS: PricingCard
 * IMPORTS: No static imports detected.
 * HOOKS: None detected by static scan.
 * API PATH LITERALS: No literal /api path detected; dynamic endpoint construction may still exist.
 * NOTES: Generated documentation header proposal; verify before inserting. No application logic is changed.
 */

export default function PricingCard({ plan = {} }) {
  return <article className="pricing-card"><h3>{plan.name}</h3><strong>{plan.price}</strong><p>{plan.duration}</p><ul>{(plan.features||[]).map(feature=><li key={feature}>{feature}</li>)}</ul></article>;
}

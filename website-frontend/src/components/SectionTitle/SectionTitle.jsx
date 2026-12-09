/**
 * FILE: SectionTitle.jsx
 * PATH: website-frontend/src/components/SectionTitle/SectionTitle.jsx
 * PROJECT: ProJenius Kids
 * PURPOSE: SectionTitle module; inspect exported declarations and imports for exact responsibility.
 * EXPORTS/DECLARATIONS: SectionTitle
 * IMPORTS: No static imports detected.
 * HOOKS: None detected by static scan.
 * API PATH LITERALS: No literal /api path detected; dynamic endpoint construction may still exist.
 * NOTES: Generated documentation header proposal; verify before inserting. No application logic is changed.
 */

export default function SectionTitle({ eyebrow = "", title = "", text = "" }) {
  return (
    <header className="section-title">
      <div className="section-title-eyebrow">{eyebrow}</div>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </header>
  );
}

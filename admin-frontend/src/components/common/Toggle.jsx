/**
 * FILE: Toggle.jsx
 * PATH: admin-frontend/src/components/common/Toggle.jsx
 * PROJECT: ProJenius Kids
 * PURPOSE: Toggle module; inspect exported declarations and imports for exact responsibility.
 * EXPORTS/DECLARATIONS: Toggle
 * IMPORTS: ./Toggle.css
 * HOOKS: None detected by static scan.
 * API PATH LITERALS: No literal /api path detected; dynamic endpoint construction may still exist.
 * NOTES: Generated documentation header proposal; verify before inserting. No application logic is changed.
 */
import "./Toggle.css";
export default function Toggle({ label, checked, onChange }) {
  return (
    <label className="toggle-field">
      <input
        type="checkbox"
        checked={Boolean(checked)}
        onChange={(event) => onChange(event.target.checked)}
      />

      <span>{label}</span>
    </label>
  );
}

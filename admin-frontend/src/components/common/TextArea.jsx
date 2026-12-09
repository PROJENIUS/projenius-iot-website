/**
 * FILE: TextArea.jsx
 * PATH: admin-frontend/src/components/common/TextArea.jsx
 * PROJECT: ProJenius Kids
 * PURPOSE: TextArea module; inspect exported declarations and imports for exact responsibility.
 * EXPORTS/DECLARATIONS: TextArea
 * IMPORTS: ./TextArea.css
 * HOOKS: None detected by static scan.
 * API PATH LITERALS: No literal /api path detected; dynamic endpoint construction may still exist.
 * NOTES: Generated documentation header proposal; verify before inserting. No application logic is changed.
 */

import "./TextArea.css";
export default function TextArea({
  label,
  value,
  onChange,
  required = false,
  wide = false,
  rows = 3,
}) {
  return (
    <label className={`field ${wide ? "wide" : ""}`}>
      <span>
        {label}
        {required && " *"}
      </span>

      <textarea
        rows={rows}
        value={value ?? ""}
        onChange={(event) => onChange(event.target.value)}
        required={required}
      />
    </label>
  );
}

/**
 * FILE: Field.jsx
 * PATH: admin-frontend/src/components/common/Field.jsx
 * PROJECT: ProJenius Kids
 * PURPOSE: Field module; inspect exported declarations and imports for exact responsibility.
 * EXPORTS/DECLARATIONS: Field
 * IMPORTS: ./Field.css
 * HOOKS: None detected by static scan.
 * API PATH LITERALS: No literal /api path detected; dynamic endpoint construction may still exist.
 * NOTES: Generated documentation header proposal; verify before inserting. No application logic is changed.
 */

import "./Field.css";
export default function Field({
  label,
  value,
  onChange,
  type = "text",
  required = false,
  placeholder = "",
}) {
  return (
    <label className="field">
      <span>
        {label}
        {required && " *"}
      </span>

      <input
        type={type}
        value={value ?? ""}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
        required={required}
      />
    </label>
  );
}

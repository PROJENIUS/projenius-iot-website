/**
 * FILE: PanelHead.jsx
 * PATH: admin-frontend/src/components/common/PanelHead.jsx
 * PROJECT: ProJenius Kids
 * PURPOSE: PanelHead module; inspect exported declarations and imports for exact responsibility.
 * EXPORTS/DECLARATIONS: PanelHead
 * IMPORTS: ./PanelHead.css
 * HOOKS: None detected by static scan.
 * API PATH LITERALS: No literal /api path detected; dynamic endpoint construction may still exist.
 * NOTES: Generated documentation header proposal; verify before inserting. No application logic is changed.
 */

import "./PanelHead.css";
export default function PanelHead({
  title,
  description,
  actionLabel,
  onAction,
}) {
  return (
    <div className="panel-head">
      <div>
        <h2>{title}</h2>

        {description && <p>{description}</p>}
      </div>

      {actionLabel && onAction && (
        <button
          type="button"
          className="primary-button"
          onClick={onAction}
        >
          + {actionLabel}
        </button>
      )}
    </div>
  );
}

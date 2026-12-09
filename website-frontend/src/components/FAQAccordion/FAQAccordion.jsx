/**
 * FILE: FAQAccordion.jsx
 * PATH: website-frontend/src/components/FAQAccordion/FAQAccordion.jsx
 * PROJECT: ProJenius Kids
 * PURPOSE: FAQAccordion module; inspect exported declarations and imports for exact responsibility.
 * EXPORTS/DECLARATIONS: FAQAccordion
 * IMPORTS: react, lucide-react
 * HOOKS: useState
 * API PATH LITERALS: No literal /api path detected; dynamic endpoint construction may still exist.
 * NOTES: Generated documentation header proposal; verify before inserting. No application logic is changed.
 */
import { useState } from "react";
import { ChevronDown } from "lucide-react";
export default function FAQAccordion({ items = [] }) {
  const [open, setOpen] = useState(-1);
  return (
    <div className="faq-accordion">
      {items.map((item, index) => (
        <article key={item[0] || index}>
          <button
            type="button"
            aria-expanded={open === index}
            onClick={() => setOpen(open === index ? -1 : index)}
          >
            {item[0]}
            <ChevronDown size={18} />
          </button>
          {open === index && <p>{item[1]}</p>}
        </article>
      ))}
    </div>
  );
}

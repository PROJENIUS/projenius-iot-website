/**
 * FILE: Breadcrumbs.jsx
 * PATH: website-frontend/src/components/Breadcrumbs/Breadcrumbs.jsx
 * PROJECT: ProJenius
 * PURPOSE: Accessible breadcrumb navigation for deeper pages.
 */

import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import "./Breadcrumbs.css";

export default function Breadcrumbs({ items = [] }) {
  if (!items.length) return null;

  return (
    <nav className="pj-breadcrumbs" aria-label="Breadcrumb">
      <ol className="pj-breadcrumbs-list">
        <li className="pj-breadcrumbs-item">
          <Link to="/" className="pj-breadcrumbs-link">
            Home
          </Link>
        </li>
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={`${item.label}-${idx}`} className="pj-breadcrumbs-item">
              <ChevronRight size={14} className="pj-breadcrumbs-sep" aria-hidden="true" />
              {isLast || !item.to ? (
                <span className="pj-breadcrumbs-current" aria-current="page">
                  {item.label}
                </span>
              ) : (
                <Link to={item.to} className="pj-breadcrumbs-link">
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

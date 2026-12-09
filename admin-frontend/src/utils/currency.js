/**
 * FILE: currency.js
 * PATH: admin-frontend/src/utils/currency.js
 * PROJECT: ProJenius Kids
 * PURPOSE: currency module; inspect exported declarations and imports for exact responsibility.
 * EXPORTS/DECLARATIONS: Review module exports; no named React component detected by static scan.
 * IMPORTS: No static imports detected.
 * HOOKS: None detected by static scan.
 * API PATH LITERALS: No literal /api path detected; dynamic endpoint construction may still exist.
 * NOTES: Generated documentation header proposal; verify before inserting. No application logic is changed.
 */

const INR_SYMBOL = "₹";

function parsePriceAmount(value) {
  if (typeof value === "number") {
    return Number.isFinite(value) && value >= 0 ? value : null;
  }

  const raw = String(value ?? "").trim();

  if (!raw || /^contact\s+us$/i.test(raw)) {
    return null;
  }

  const match = raw
    .replace(/,/g, "")
    .match(/\d+(?:\.\d{1,2})?/);

  if (!match) return null;

  const amount = Number(match[0]);

  return Number.isFinite(amount) && amount >= 0
    ? amount
    : null;
}

export function formatINRPrice(value, fallback = "Contact us") {
  const amount = parsePriceAmount(value);

  if (amount === null) return fallback;

  return `${INR_SYMBOL} ${amount.toLocaleString("en-IN", {
    maximumFractionDigits: 2,
  })}`;
}

export function getNumericPriceInput(value) {
  const amount = parsePriceAmount(value);

  return amount === null ? "" : String(amount);
}
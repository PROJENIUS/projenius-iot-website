/**
 * FILE: currency.js
 * PATH: website-frontend/src/utils/currency.js
 * PROJECT: ProJenius Kids
 * PURPOSE: currency module; inspect exported declarations and imports for exact responsibility.
 * EXPORTS/DECLARATIONS: Review module exports; no named React component detected by static scan.
 * IMPORTS: No static imports detected.
 * HOOKS: None detected by static scan.
 * API PATH LITERALS: No literal /api path detected; dynamic endpoint construction may still exist.
 * NOTES: Generated documentation header proposal; verify before inserting. No application logic is changed.
 */

export function formatINRPrice(value, fallback = "Contact us") {
  if (value === null || value === undefined || String(value).trim() === "") {
    return fallback;
  }

  const raw = String(value).trim();
  const numericText = raw.replace(/,/g, "");

  const match = numericText.match(/\d+(?:\.\d{1,2})?/);

  if (!match) {
    return raw
      .replace(/[₹₱]/g, "Rs.")
      .replace(/\b(?:INR|PHP)\s*/gi, "Rs. ")
      .replace(/\bRs\.?\s*/gi, "Rs. ");
  }

  const amount = Number(match[0]);

  if (!Number.isFinite(amount)) {
    return fallback;
  }

  return `Rs. ${amount.toLocaleString("en-IN", {
    maximumFractionDigits: 2,
  })}`;
}
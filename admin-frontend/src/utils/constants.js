/**
 * FILE: constants.js
 * PATH: admin-frontend/src/utils/constants.js
 * PROJECT: ProJenius Kids
 * PURPOSE: constants module; inspect exported declarations and imports for exact responsibility.
 * EXPORTS/DECLARATIONS: Review module exports; no named React component detected by static scan.
 * IMPORTS: No static imports detected.
 * HOOKS: None detected by static scan.
 * API PATH LITERALS: No literal /api path detected; dynamic endpoint construction may still exist.
 * NOTES: Generated documentation header proposal; verify before inserting. No application logic is changed.
 */

export const ADMIN_SECTIONS = [
  { id: "overview", label: "Overview" },
  { id: "courses", label: "Courses" },
  { id: "blogs", label: "Blog posts" },
  { id: "pricing", label: "Pricing" },
  { id: "projects", label: "Project lab" },
  { id: "enquiries", label: "Enquiries" },
  { id: "notifications", label: "Notifications" },
  { id: "reviews", label: "Reviews" },
];

export const slugify = (value = "") =>
  String(value)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export const getArray = (value, ...keys) => {
  if (Array.isArray(value)) return value;

  for (const key of keys) {
    if (Array.isArray(value?.[key])) {
      return value[key];
    }
  }

  return [];
};

/**
 * FILE: adminKey.js
 * PATH: website-backend/src/middleware/adminKey.js
 * PROJECT: ProJenius Kids
 * PURPOSE: adminKey module; inspect exported declarations and imports for exact responsibility.
 * EXPORTS/DECLARATIONS: Review module exports; no named React component detected by static scan.
 * IMPORTS: No static imports detected.
 * HOOKS: None detected by static scan.
 * API PATH LITERALS: No literal /api path detected; dynamic endpoint construction may still exist.
 * NOTES: Generated documentation header proposal; verify before inserting. No application logic is changed.
 */

export function requireAdmin(req, res, next) {
  const expected = process.env.ADMIN_API_KEY;
  const supplied = req.get("x-admin-key");
  if (!expected || expected.length < 32) {
    return res.status(503).json({ message: "Admin API is not configured. Set ADMIN_API_KEY on the admin backend." });
  }
  if (!supplied || supplied.length !== expected.length || supplied !== expected) {
    return res.status(401).json({ message: "Unauthorized admin API request. Check the admin proxy key configuration." });
  }
  next();
}

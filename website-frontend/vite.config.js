/**
 * FILE: vite.config.js
 * PATH: website-frontend/vite.config.js
 * PROJECT: ProJenius Kids
 * PURPOSE: Vite development server and build configuration.
 * EXPORTS/DECLARATIONS: Review module exports; no named React component detected by static scan.
 * IMPORTS: vite, @vitejs/plugin-react
 * HOOKS: None detected by static scan.
 * API PATH LITERALS: No literal /api path detected; dynamic endpoint construction may still exist.
 * NOTES: Generated documentation header proposal; verify before inserting. No application logic is changed.
 */

import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()]
});

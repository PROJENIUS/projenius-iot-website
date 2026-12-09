/**
 * FILE: vite.config.js
 * PATH: admin-frontend/vite.config.js
 * PROJECT: ProJenius Kids
 * PURPOSE: Vite development server and build configuration.
 * EXPORTS/DECLARATIONS: Review module exports; no named React component detected by static scan.
 * IMPORTS: vite, @vitejs/plugin-react
 * HOOKS: None detected by static scan.
 * API PATH LITERALS: /api/admin
 * NOTES: Generated documentation header proposal; verify before inserting. No application logic is changed.
 */


import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");

  const target =
    env.ADMIN_API_TARGET || "http://localhost:5001";

  const adminKey = env.ADMIN_API_KEY || "";

  return {
    plugins: [react()],

    server: {
      port: 5174,
      strictPort: true,

      proxy: {
        "/api/admin": {
          target,
          changeOrigin: true,

          configure(proxy) {
            proxy.on("proxyReq", (proxyReq, req) => {
              const hasAuthorization =
                Boolean(req.headers.authorization);

              // Super Admin requests only.
              if (!hasAuthorization && adminKey) {
                proxyReq.setHeader(
                  "x-admin-key",
                  adminKey
                );
              }

              // Staff JWT requests must not receive Admin API key.
              if (hasAuthorization) {
                proxyReq.removeHeader("x-admin-key");
              }
            });
          },
        },
      },
    },
  };
});
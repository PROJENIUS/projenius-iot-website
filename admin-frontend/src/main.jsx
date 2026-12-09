/**
 * FILE: main.jsx
 * PATH: admin-frontend/src/main.jsx
 * PROJECT: ProJenius Kids
 * PURPOSE: Application bootstrap and root rendering.
 * EXPORTS/DECLARATIONS: Review module exports; no named React component detected by static scan.
 * IMPORTS: react, react-dom/client, ./App.jsx, ./styles/global.css
 * HOOKS: None detected by static scan.
 * API PATH LITERALS: No literal /api path detected; dynamic endpoint construction may still exist.
 * NOTES: Generated documentation header proposal; verify before inserting. No application logic is changed.
 */


import React from "react";
import ReactDOM from "react-dom/client";

import App from "./App.jsx";
import "./styles/global.css";

const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error('Root element "#root" not found.');
}

ReactDOM.createRoot(rootElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
/**
 * FILE: main.jsx
 * PATH: website-frontend/src/main.jsx
 * PROJECT: ProJenius Kids
 * PURPOSE: Application bootstrap and root rendering.
 * EXPORTS/DECLARATIONS: Review module exports; no named React component detected by static scan.
 * IMPORTS: react, react-dom/client, react-router-dom, ./App.jsx, ./styles/App.css
 * HOOKS: None detected by static scan.
 * API PATH LITERALS: No literal /api path detected; dynamic endpoint construction may still exist.
 * NOTES: Generated documentation header proposal; verify before inserting. No application logic is changed.
 */

import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import App from "./App.jsx";
import "./styles/App.css";
import "./styles/ContrastTheme.css";
import "./styles/BrandTheme.css";

// ======================================================
// ROOT ELEMENT
// ======================================================

const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error('Root element "#root" was not found in index.html.');
}

// ======================================================
// RENDER APPLICATION
// ======================================================

ReactDOM.createRoot(rootElement).render(
  <React.StrictMode>
    <BrowserRouter
      future={{
        v7_startTransition: true,
        v7_relativeSplatPath: true,
      }}
    >
      <App />
    </BrowserRouter>
  </React.StrictMode>,
);

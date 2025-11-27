import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.js";
import "./index.css";
import "../../../packages/ui/src/index.css";
import { ThemeProvider } from "@asset_pro/ui";
import { BrowserRouter } from "react-router-dom";

createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <ThemeProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </ThemeProvider>
  </React.StrictMode>
);

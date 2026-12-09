import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./assets/styles/global.css";
import "./assets/styles/components.css";
import "./assets/styles/responsive.css";
import "./assets/styles/projects.css";
import "./assets/styles/portfolioRedesign.css";
import "./assets/styles/portfolioAnimations.css";
import "./assets/styles/platinumSilver.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);

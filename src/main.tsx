import "@fontsource-variable/geist";
/* Geist Variable registers as "Geist Variable"; the theme lists Geist first to match cosign.co. */
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

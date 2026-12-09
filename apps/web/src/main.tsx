import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@portfolio/ui/styles.css";
import { App } from "./App";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource/vazirmatn/arabic-400.css";
import "@fontsource/vazirmatn/arabic-500.css";
import "@fontsource/vazirmatn/arabic-700.css";
import "@fontsource/fraunces/latin-ext-400.css";
import "@fontsource/fraunces/latin-ext-400-italic.css";
import "@fontsource/fraunces/latin-ext-600.css";
import { App } from "@/App";
import { initPro } from "@/pro";
import { registerServiceWorker } from "@/registerServiceWorker";
import "./index.css";

registerServiceWorker();

initPro("Free · today's couplet");

const root = document.getElementById("root");
if (!root) throw new Error("Missing root element.");

createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

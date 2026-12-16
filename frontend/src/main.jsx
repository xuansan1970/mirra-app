import React from "react";
import { createRoot } from "react-dom/client";
import "./styles/tokens.css";
import { initLiquidGlassPhysics } from "./lib/liquidGlass";
import App from "./App";

function syncViewportHeight() {
  document.documentElement.style.setProperty("--app-h", `${window.innerHeight}px`);
}
syncViewportHeight();
window.addEventListener("resize", syncViewportHeight);
initLiquidGlassPhysics();

if ("serviceWorker" in navigator && window.location.protocol.startsWith("http")) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  });
}

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

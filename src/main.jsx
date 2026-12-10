import React from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { captureInstallPrompt } from "./lib/install.js";
import { loadProducts } from "./data/products.js";
import { watchForUpdates } from "./lib/updates.js";

captureInstallPrompt();
watchForUpdates();
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js").catch(() => {}));
}

// Load the product list first (data/products.json, edited by the admin page), then show the app.
// The pages build lists from the products when they load, so the app is imported after the list is ready.
loadProducts().finally(async () => {
  const { default: App } = await import("./App.jsx");
  createRoot(document.getElementById("root")).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
});

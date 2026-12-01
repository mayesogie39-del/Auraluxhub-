import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./index.css";
import { captureInstallPrompt, isIOS, isStandalone } from "./lib/install.js";
import { isAndroid } from "./lib/statusbar.js";

captureInstallPrompt();
if (isAndroid()) document.documentElement.classList.add("android");
if (isIOS() && isStandalone()) document.documentElement.classList.add("ios-standalone");
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js").catch(() => {}));
}

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

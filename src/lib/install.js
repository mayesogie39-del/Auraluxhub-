import { useEffect, useState } from "react";

// "Install as app" support: Android/desktop Chrome gives us a prompt to trigger,
// iPhone Safari has no prompt, so we show the two-step instructions instead.
let deferred = null;
const listeners = new Set();
const notify = () => listeners.forEach((f) => f());

export const isStandalone = () => {
  try { return window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true; } catch { return false; }
};
export const isIOS = () => /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

export function captureInstallPrompt() {
  window.addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); deferred = e; notify(); });
  window.addEventListener("appinstalled", () => { deferred = null; try { localStorage.setItem("aura-installed", "1"); } catch { /* ignore */ } notify(); });
}

export function useInstall() {
  const [, tick] = useState(0);
  useEffect(() => { const f = () => tick((n) => n + 1); listeners.add(f); return () => listeners.delete(f); }, []);
  const installed = isStandalone();
  return {
    installed,
    canPrompt: !!deferred && !installed,
    ios: isIOS() && !installed,
    prompt: async () => {
      if (!deferred) return false;
      deferred.prompt();
      const choice = await deferred.userChoice.catch(() => null);
      deferred = null; notify();
      return choice?.outcome === "accepted";
    },
  };
}

import { useEffect, useState } from "react";

const KEY = "aura-theme"; // "auto" | "light" | "dark" | "black"
const META = { light: "#f5f7fa", dark: "#1c1f24", black: "#000000" };

export function resolve(pref) {
  if (pref === "light" || pref === "dark" || pref === "black") return pref;
  try { return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"; } catch { return "light"; }
}

export function applyTheme(pref) {
  const t = resolve(pref);
  // only touch the attribute when it really changes (writing the same value still counts as a change for observers)
  if (document.documentElement.getAttribute("data-theme") !== t) document.documentElement.setAttribute("data-theme", t);
  let m = document.querySelector('meta[name="theme-color"]');
  if (!m) { m = document.createElement("meta"); m.name = "theme-color"; document.head.appendChild(m); }
  m.content = META[t];
}

// page background colour of the theme that is currently shown
export function pageColor() { return META[document.documentElement.getAttribute("data-theme")] || META.light; }

export function readPref() {
  try { return localStorage.getItem(KEY) || "auto"; } catch { return "auto"; }
}

export function useTheme() {
  const [pref, setPref] = useState(readPref);
  useEffect(() => {
    applyTheme(pref);
    try { localStorage.setItem(KEY, pref); } catch { /* ignore */ }
    if (pref !== "auto") return;
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const on = () => applyTheme("auto");
    mq.addEventListener?.("change", on);
    return () => mq.removeEventListener?.("change", on);
  }, [pref]);
  return [pref, setPref];
}

// Keeps an open or installed app from showing an old copy of the shop. When the app comes back to the front (or every few
// minutes), it asks the server which version is current. If the files changed, it reloads once to pick them up.
const running = () => {
  const s = [...document.scripts].map((x) => x.src).find((u) => /\/assets\/site-[^/]+\.js/.test(u));
  return s ? s.split("/").pop().split("?")[0] : null;
};

let busy = false;
async function check() {
  if (busy || document.hidden) return;
  const now = running();
  if (!now) return;
  busy = true;
  try {
    const res = await fetch(`./index.html?u=${Date.now()}`, { cache: "no-store" });
    if (!res.ok) return;
    const m = (await res.text()).match(/assets\/(site-[A-Za-z0-9_-]+\.js)/);
    if (m && m[1] !== now) {
      if (window.location.hash.startsWith("#/admin")) return; // never reload under the admin page
      window.location.reload();
    }
  } catch { /* offline: try again later */ } finally { busy = false; }
}

export function watchForUpdates() {
  setTimeout(check, 3000);
  document.addEventListener("visibilitychange", () => { if (!document.hidden) check(); });
  window.addEventListener("pageshow", check);
  window.addEventListener("online", check);
  setInterval(check, 5 * 60 * 1000);
  // a new offline helper took over: reload once so the page and the helper agree
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.addEventListener("controllerchange", () => {
      if (sessionStorage.getItem("aura-sw-reloaded")) return;
      try { sessionStorage.setItem("aura-sw-reloaded", "1"); } catch { /* ignore */ }
      if (!window.location.hash.startsWith("#/admin")) window.location.reload();
    });
  }
}

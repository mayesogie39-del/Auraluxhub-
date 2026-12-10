import { useEffect, useState } from "react";

// Tiny hash router: "#/shop?cat=Toner" -> { path: "/shop", query: { cat: "Toner" } }
function parse() {
  const raw = window.location.hash.replace(/^#/, "") || "/";
  const [path, qs = ""] = raw.split("?");
  return { path: path || "/", query: Object.fromEntries(new URLSearchParams(qs)) };
}

export function useRoute() {
  const [route, setRoute] = useState(parse);
  useEffect(() => {
    const on = () => {
      setRoute(parse());
      document.getElementById("root")?.scrollTo({ top: 0 });
    };
    window.addEventListener("hashchange", on);
    return () => window.removeEventListener("hashchange", on);
  }, []);
  return route;
}

export const href = (path, query) => {
  const qs = query ? "?" + new URLSearchParams(query).toString() : "";
  return `#${path}${qs}`;
};

import { useEffect, useState } from "react";

// Saved products (the heart), kept on this phone.
const KEY = "aura-wishlist";
let ids = (() => { try { return JSON.parse(localStorage.getItem(KEY) || "[]"); } catch { return []; } })();
const subs = new Set();
const emit = () => subs.forEach((f) => f());

export function toggleWish(id) {
  ids = ids.includes(id) ? ids.filter((x) => x !== id) : [id, ...ids];
  try { localStorage.setItem(KEY, JSON.stringify(ids)); } catch { /* ignore */ }
  emit();
}

export default function useWishlist() {
  const [, tick] = useState(0);
  useEffect(() => { const f = () => tick((n) => n + 1); subs.add(f); return () => subs.delete(f); }, []);
  return { ids, has: (id) => ids.includes(id), toggle: toggleWish };
}

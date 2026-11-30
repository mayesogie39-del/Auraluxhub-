import { useEffect, useState } from "react";

const KEY = "aura-luxe-cart";

export default function useCart() {
  const [items, setItems] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(KEY)) || [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(items));
    } catch {
      /* storage unavailable: cart still works for this visit */
    }
  }, [items]);

  const keyOf = (i) => `${i.id}|${i.variant || ""}`;

  const add = (item) =>
    setItems((cur) => {
      const found = cur.find((c) => keyOf(c) === keyOf(item));
      if (found) return cur.map((c) => (keyOf(c) === keyOf(item) ? { ...c, qty: c.qty + 1 } : c));
      return [...cur, { ...item, qty: 1 }];
    });

  const setQty = (item, qty) =>
    setItems((cur) =>
      qty <= 0
        ? cur.filter((c) => keyOf(c) !== keyOf(item))
        : cur.map((c) => (keyOf(c) === keyOf(item) ? { ...c, qty } : c))
    );

  const clear = () => setItems([]);
  const count = items.reduce((s, i) => s + i.qty, 0);
  const total = items.reduce((s, i) => s + i.price * i.qty, 0);

  return { items, add, setQty, clear, count, total };
}

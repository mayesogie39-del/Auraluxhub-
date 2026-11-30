export const WHATSAPP_NUMBER = "2348161166945";
export const BUSINESS_NAME = "Aura Luxe Hub";
export const ADDRESS = "19, Allison Str., by Allison Market, off Ikorodu Garage, Lagos";

export const naira = (n) => "₦" + Number(n).toLocaleString("en-NG");

export const waLink = (text) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

export function orderMessage(items, note = "") {
  const lines = items.map(
    (i, idx) =>
      `${idx + 1}. ${i.name}${i.variant ? ` (${i.variant})` : ""}${i.size ? ` ${i.size}` : ""} x${i.qty} = ${naira(i.price * i.qty)}`
  );
  const total = items.reduce((s, i) => s + i.price * i.qty, 0);
  const n = note.trim() ? `\n\nNote: ${note.trim()}` : "";
  return `Hello ${BUSINESS_NAME}, I'd like to order:\n\n${lines.join("\n")}\n\nTotal: ${naira(total)}${n}`;
}

import { naira } from "../lib/whatsapp.js";
import { href } from "../lib/router.js";
import Img from "./Img.jsx";

// Flat product tile: photo + name + price on the page background. No card, no border, no shadow.
export default function Tile({ p, className = "" }) {
  return (
    <a href={href(`/product/${p.id}`)} className={`block ${className}`}>
      <Img id={p.id} alt={p.name} className="aspect-square w-full rounded-[22%]" />
      <h3 className="mt-2 line-clamp-2 text-[13px] font-medium leading-snug">{p.name}</h3>
      <p className="mt-0.5 text-base font-extrabold">{naira(p.price)}</p>
      {p.variants.length > 0 && <p className="text-[11px] text-mute">{p.variants.length} options</p>}
    </a>
  );
}

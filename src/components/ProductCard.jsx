import { useState } from "react";
import { naira } from "../lib/whatsapp.js";
import { href } from "../lib/router.js";
import useWishlist from "../hooks/useWishlist.js";
import Img from "./Img.jsx";
import { HeartIcon, CartIcon, CheckIcon } from "./Icons.jsx";

// Product card: photo, discount badge, heart, name, price (with the old price struck through), Add to Cart.
export default function ProductCard({ p, onAdd, className = "" }) {
  const { has, toggle } = useWishlist();
  const [added, setAdded] = useState(false);
  const off = p.oldPrice > p.price ? Math.round((1 - p.price / p.oldPrice) * 100) : 0;
  const liked = has(p.id);
  const hasOptions = p.variants.length > 0;

  const add = () => {
    if (hasOptions) { window.location.hash = href(`/product/${p.id}`); return; }
    onAdd({ id: p.id, name: p.name, size: p.size, price: p.price, variant: "", image: p.image });
    setAdded(true);
    setTimeout(() => setAdded(false), 1100);
  };

  return (
    <article className={`flex flex-col rounded-2xl border border-line bg-white p-1.5 shadow-[0_2px_12px_rgba(90,10,34,.07)] ${className}`}>
      <div className="relative">
        <a href={href(`/product/${p.id}`)} aria-label={p.name}>
          <Img id={p.id} alt={p.name} className="aspect-[1/1.05] w-full rounded-xl" />
        </a>
        {off > 0 && <span className="absolute left-1.5 top-1.5 z-[2] rounded-full bg-brand px-2 py-[3px] text-[10.5px] font-bold leading-none text-white">-{off}%</span>}
        <button onClick={() => toggle(p.id)} aria-label={liked ? `Remove ${p.name} from wishlist` : `Save ${p.name} to wishlist`} aria-pressed={liked}
          className="absolute right-1 top-1 z-[2] grid h-8 w-8 place-items-center">
          <HeartIcon className={`h-[21px] w-[21px] drop-shadow-sm ${liked ? "text-brand" : "text-ink/80"}`} strokeWidth={1.8} fill={liked ? "currentColor" : "rgba(255,255,255,.55)"} />
        </button>
      </div>
      <a href={href(`/product/${p.id}`)} className="mt-2 block flex-1 px-0.5">
        <h3 className="line-clamp-2 min-h-[2.5em] text-[12.5px] font-medium leading-[1.25]">{p.name}{p.size ? ` (${p.size.replace(/\s+/g, "")})` : ""}</h3>
        <p className="mt-1 flex flex-wrap items-baseline gap-x-1.5">
          <span className="text-[14px] font-bold">{naira(p.price)}</span>
          {off > 0 && <s className="text-[11px] text-mute">{naira(p.oldPrice)}</s>}
        </p>
      </a>
      <button onClick={add} className="mt-2 flex min-h-[2.3rem] items-center justify-center gap-1 whitespace-nowrap rounded-lg bg-brand px-1 text-[10.5px] font-semibold text-white active:opacity-90">
        {added ? <CheckIcon className="h-3.5 w-3.5" /> : <CartIcon className="h-3.5 w-3.5" strokeWidth={1.8} />}
        {added ? "Added" : hasOptions ? "Options" : "Add to Cart"}
      </button>
    </article>
  );
}

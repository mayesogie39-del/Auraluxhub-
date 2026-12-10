import { useState } from "react";
import { products } from "../data/products.js";
import { naira, waLink } from "../lib/whatsapp.js";
import { href } from "../lib/router.js";
import useWishlist from "../hooks/useWishlist.js";
import Img from "../components/Img.jsx";
import Shelf from "../components/Shelf.jsx";
import { PlusIcon, MinusIcon, BackIcon, ShareIcon, HeartIcon, CartIcon, ChatIcon } from "../components/Icons.jsx";

export default function Product({ id, onAdd }) {
  const product = products.find((p) => p.id === id);
  const { has, toggle } = useWishlist();
  const [variant, setVariant] = useState(product?.variants[0] || "");
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  if (!product) {
    return (
      <div className="px-4 pt-24 text-center">
        <p className="text-mute">That product wasn't found.</p>
        <a href={href("/shop")} className="btn btn-primary mt-4">Back to shop</a>
      </div>
    );
  }

  const off = product.oldPrice > product.price ? Math.round((1 - product.price / product.oldPrice) * 100) : 0;
  const liked = has(product.id);
  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 9);
  const add = () => {
    for (let n = 0; n < qty; n++) onAdd({ id: product.id, name: product.name, size: product.size, price: product.price, variant, image: product.image });
    setAdded(true);
    setTimeout(() => setAdded(false), 1400);
  };
  const share = async () => {
    const data = { title: product.name, url: window.location.href };
    try { if (navigator.share) await navigator.share(data); else await navigator.clipboard.writeText(data.url); } catch { /* cancelled */ }
  };
  const row = "flex items-center justify-between gap-4 border-b border-line py-3.5";

  return (
    <div style={{ paddingBottom: "calc(var(--nav-h) + 5.5rem)" }}>
      <div className="flex items-center justify-between px-4 pt-3">
        <a href={href("/shop")} onClick={(e) => { if (window.history.length > 1) { e.preventDefault(); window.history.back(); } }} aria-label="Back" className="grid h-10 w-10 place-items-center rounded-full bg-pink-100 text-brand"><BackIcon className="h-5 w-5" /></a>
        <div className="flex gap-2">
          <button onClick={share} aria-label="Share" className="grid h-10 w-10 place-items-center rounded-full bg-pink-100 text-brand"><ShareIcon className="h-5 w-5" /></button>
          <button onClick={() => toggle(product.id)} aria-pressed={liked} aria-label={liked ? "Remove from wishlist" : "Save to wishlist"} className="grid h-10 w-10 place-items-center rounded-full bg-pink-100 text-brand"><HeartIcon className="h-5 w-5" fill={liked ? "currentColor" : "none"} /></button>
        </div>
      </div>

      <div className="relative mx-4 mt-3 overflow-hidden rounded-3xl">
        <Img id={product.id} alt={product.name} eager className="aspect-square w-full" />
        {off > 0 && <span className="absolute left-3 top-3 z-[2] rounded-full bg-brand px-3 py-1 text-xs font-bold text-white">-{off}%</span>}
      </div>

      <div className="px-4">
        <p className="mt-4 text-[11px] font-semibold uppercase tracking-[.14em] text-brand">{product.category}</p>
        <h1 className="mt-1 text-[1.35rem] font-bold leading-tight">{product.name}</h1>
        {product.size && <p className="mt-1 text-sm text-mute">{product.size}</p>}
        <p className="mt-3 flex items-baseline gap-2.5"><span className="text-[1.9rem] font-bold leading-none">{naira(product.price)}</span>{off > 0 && <s className="text-base text-mute">{naira(product.oldPrice)}</s>}</p>

        {product.variants.length > 0 && (
          <div className="mt-5" role="radiogroup" aria-label="Choose an option">
            <p className="mb-2 text-sm font-bold">Choose an option</p>
            <div className="flex flex-wrap gap-2">
              {product.variants.map((v) => (
                <button key={v} role="radio" aria-checked={variant === v} onClick={() => setVariant(v)}
                  className={`rounded-full border px-4 py-2 text-[13px] font-semibold ${variant === v ? "border-brand bg-brand text-white" : "border-line bg-white"}`}>{v}</button>
              ))}
            </div>
          </div>
        )}

        <div className="mt-3">
          <div className={row}>
            <span className="font-bold">Quantity</span>
            <span className="flex items-center gap-1">
              <button onClick={() => setQty(Math.max(1, qty - 1))} aria-label="Decrease quantity" className="grid h-9 w-9 place-items-center rounded-full bg-pink-100 text-brand"><MinusIcon className="h-4 w-4" /></button>
              <span className="w-8 text-center font-bold">{qty}</span>
              <button onClick={() => setQty(qty + 1)} aria-label="Increase quantity" className="grid h-9 w-9 place-items-center rounded-full bg-pink-100 text-brand"><PlusIcon className="h-4 w-4" /></button>
            </span>
          </div>
          <dl className="border-b border-line pb-3 text-sm">
            <div className="flex justify-between py-1.5"><dt className="text-mute">Category</dt><dd className="font-medium">{product.category}</dd></div>
            {product.size && <div className="flex justify-between py-1.5"><dt className="text-mute">Size</dt><dd className="font-medium">{product.size}</dd></div>}
            <div className="flex justify-between py-1.5"><dt className="text-mute">Order</dt><dd className="font-medium">On WhatsApp</dd></div>
          </dl>
          <a href={waLink(`Hello Aura Luxe Hub, I'm interested in: ${product.name}${variant ? ` (${variant})` : ""} ${product.size}`.trim())} target="_blank" rel="noreferrer"
            className="flex items-center gap-2 py-4 text-sm font-semibold text-brand"><ChatIcon className="h-4 w-4" /> Ask about this on WhatsApp</a>
        </div>
      </div>

      {related.length > 0 && <Shelf title="You may also like" to={href("/shop", { cat: product.category })} items={related} onAdd={onAdd} />}

      <div className="fixed inset-x-0 z-30 border-t border-line bg-white px-4 py-3" style={{ bottom: "calc(var(--nav-h) + env(safe-area-inset-bottom, 0px))" }}>
        <div className="mx-auto flex max-w-3xl gap-3">
          <a href={href("/cart")} aria-label="Go to cart" className="btn btn-outline !px-4"><CartIcon className="h-5 w-5" /></a>
          <button onClick={add} className="btn btn-primary flex-1">{added ? "Added to cart" : `Add to Cart · ${naira(product.price * qty)}`}</button>
        </div>
      </div>
    </div>
  );
}

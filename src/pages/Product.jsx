import { useState } from "react";
import { products } from "../data/products.js";
import { naira, waLink } from "../lib/whatsapp.js";
import { href } from "../lib/router.js";
import Img from "../components/Img.jsx";
import Shelf from "../components/Shelf.jsx";
import { PlusIcon, MinusIcon, ChevronDownIcon, CartIcon, ChatIcon } from "../components/Icons.jsx";

export default function Product({ id, onAdd, navHidden }) {
  const product = products.find((p) => p.id === id);
  const [variant, setVariant] = useState(product?.variants[0] || "");
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const [about, setAbout] = useState(true);

  if (!product) {
    return (
      <div className="px-4 pt-28 text-center">
        <p className="text-mute">That product wasn't found.</p>
        <a href={href("/shop")} className="btn btn-primary mt-4">Back to shop</a>
      </div>
    );
  }

  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 10);
  const add = () => {
    for (let n = 0; n < qty; n++) onAdd({ id: product.id, name: product.name, size: product.size, price: product.price, variant, image: product.image });
    setAdded(true);
    setTimeout(() => setAdded(false), 1400);
  };
  const row = "flex items-center justify-between gap-4 border-b border-line py-3.5";

  return (
    <div style={{ paddingBottom: "calc(var(--nav-h) + 5.5rem)" }}>
      {/* photo runs from the very top and fades into the page at the top and the bottom */}
      <div className="blend relative w-full" style={{ height: "clamp(360px, 52vh, 480px)" }}>
        <Img id={product.id} alt={product.name} eager className="h-full w-full" />
      </div>

      <div className="-mt-16 px-4">
        <p className="text-[11px] font-extrabold uppercase tracking-[.09em] text-mute">{product.category}</p>
        <h1 className="mt-1 text-[1.5rem] font-extrabold leading-tight">{product.name}</h1>
        {product.size && <p className="mt-1 text-sm text-mute">{product.size}</p>}
        <p className="mt-3 text-[2rem] font-extrabold leading-none">{naira(product.price)}</p>

        {product.variants.length > 0 && (
          <div className="mt-5" role="radiogroup" aria-label="Choose an option">
            <p className="mb-1 text-sm font-extrabold">Choose an option</p>
            {product.variants.map((v) => (
              <button key={v} role="radio" aria-checked={variant === v} onClick={() => setVariant(v)} className={`${row} w-full text-left`}>
                <span className="text-[15px]">{v}</span>
                <span className={`grid h-5 w-5 shrink-0 place-items-center rounded-full border-2 ${variant === v ? "border-ink" : "border-mute/60"}`}>
                  {variant === v && <span className="h-2.5 w-2.5 rounded-full bg-ink" />}
                </span>
              </button>
            ))}
          </div>
        )}

        <div className="mt-2">
          <div className={row}>
            <span className="font-extrabold">Quantity</span>
            <span className="flex items-center gap-1">
              <button onClick={() => setQty(Math.max(1, qty - 1))} aria-label="Decrease quantity" className="grid h-9 w-9 place-items-center rounded-full border border-line"><MinusIcon className="h-4 w-4" /></button>
              <span className="w-8 text-center font-extrabold">{qty}</span>
              <button onClick={() => setQty(qty + 1)} aria-label="Increase quantity" className="grid h-9 w-9 place-items-center rounded-full border border-line"><PlusIcon className="h-4 w-4" /></button>
            </span>
          </div>
          <button onClick={() => setAbout(!about)} className={`${row} w-full`} aria-expanded={about}>
            <span className="font-extrabold">About this product</span>
            <ChevronDownIcon className={`h-5 w-5 text-mute transition-transform ${about ? "rotate-180" : ""}`} />
          </button>
          {about && (
            <dl className="border-b border-line pb-3 text-sm">
              <div className="flex justify-between py-1.5"><dt className="text-mute">Category</dt><dd className="font-medium">{product.category}</dd></div>
              {product.size && <div className="flex justify-between py-1.5"><dt className="text-mute">Size</dt><dd className="font-medium">{product.size}</dd></div>}
              <div className="flex justify-between py-1.5"><dt className="text-mute">Order</dt><dd className="font-medium">On WhatsApp</dd></div>
              <div className="flex justify-between py-1.5"><dt className="text-mute">Pickup</dt><dd className="font-medium">Lagos</dd></div>
            </dl>
          )}
          <a href={waLink(`Hello Aura Luxe Hub, I'm interested in: ${product.name}${variant ? ` (${variant})` : ""} ${product.size}`.trim())} target="_blank" rel="noreferrer"
            className={`${row} text-sm font-semibold underline`}><span className="flex items-center gap-2 no-underline"><ChatIcon className="h-4 w-4" /> Ask about this on WhatsApp</span></a>
        </div>
      </div>

      {related.length > 0 && <div className="mt-4"><Shelf title="You may also like" to={href("/shop", { cat: product.category })} items={related} /></div>}

      {/* sticky action bar sits just above the bottom navigation */}
      <div className="fixed inset-x-0 z-30 border-t border-line bg-page px-4 py-3 transition-[bottom] duration-200"
        style={{ bottom: navHidden ? "env(safe-area-inset-bottom)" : "calc(var(--nav-h) + env(safe-area-inset-bottom))" }}>
        <div className="mx-auto flex max-w-3xl gap-3">
          <a href={href("/cart")} aria-label="Go to cart" className="btn btn-outline !px-4"><CartIcon className="h-5 w-5" /></a>
          <button onClick={add} className="btn btn-primary flex-1">{added ? "Added to cart" : `Add to cart · ${naira(product.price * qty)}`}</button>
        </div>
      </div>
    </div>
  );
}

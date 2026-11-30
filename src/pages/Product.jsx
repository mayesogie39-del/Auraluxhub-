import { useRef, useState } from "react";
import { products } from "../data/products.js";
import { naira, waLink } from "../lib/whatsapp.js";
import { href } from "../lib/router.js";
import { BackIcon, CheckIcon, MinusIcon, PlusIcon, PackageIcon, ChatIcon } from "../components/Icons.jsx";
import SectionTitle from "../components/SectionTitle.jsx";
import HScroll from "../components/HScroll.jsx";

export default function Product({ id, onAdd }) {
  const product = products.find((p) => p.id === id);
  const [variant, setVariant] = useState(product?.variants[0] || "");
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const [imgOk, setImgOk] = useState(true);
  const timer = useRef(null);

  if (!product) {
    return (
      <div className="px-4 py-24 text-center">
        <p className="text-slate-500">That product wasn't found.</p>
        <a href={href("/shop")} className="mt-4 inline-block rounded-full bg-leaf-500 px-6 py-3 font-semibold text-white">Back to shop</a>
      </div>
    );
  }

  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 10);
  const add = () => {
    for (let n = 0; n < qty; n++) onAdd({ id: product.id, name: product.name, size: product.size, price: product.price, variant, image: product.image });
    setAdded(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setAdded(false), 1400);
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-5">
      <a href={href("/shop")} className="mb-4 inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-leaf-600">
        <BackIcon className="h-4 w-4" /> Back to shop
      </a>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="overflow-hidden rounded-3xl bg-white shadow-[0_2px_14px_rgba(15,23,42,.06)] ring-1 ring-slate-100">
          <div className="aspect-square bg-leaf-50">
            {imgOk ? <img src={product.image} alt={product.name} onError={() => setImgOk(false)} className="h-full w-full object-cover" /> : <div className="grid h-full place-items-center text-leaf-500"><PackageIcon className="h-16 w-16" strokeWidth={1.25} /></div>}
          </div>
        </div>

        <div className="rounded-3xl bg-white p-5 shadow-[0_2px_14px_rgba(15,23,42,.06)] ring-1 ring-slate-100 sm:p-7">
          <span className="rounded-full bg-leaf-50 px-3 py-1 text-xs font-bold text-leaf-700">{product.category}</span>
          <h1 className="mt-3 text-xl font-bold leading-snug text-slate-900 sm:text-2xl">{product.name}</h1>
          {product.size && <p className="mt-1 text-sm text-slate-500">{product.size}</p>}
          <p className="mt-4 text-3xl font-extrabold text-leaf-700">{naira(product.price)}</p>

          {product.variants.length > 0 && (
            <div className="mt-5">
              <p className="mb-2 text-sm font-semibold text-slate-700">Choose an option</p>
              <div className="flex flex-wrap gap-2">
                {product.variants.map((v) => (
                  <button key={v} onClick={() => setVariant(v)}
                    className={`rounded-full border px-4 py-2 text-sm font-medium transition ${variant === v ? "border-leaf-500 bg-leaf-500 text-white" : "border-slate-200 bg-white text-slate-700 hover:border-leaf-500"}`}>
                    {v}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="mt-6 flex items-center gap-3">
            <div className="flex items-center rounded-full bg-slate-100 px-1">
              <button onClick={() => setQty(Math.max(1, qty - 1))} aria-label="Decrease" className="grid h-10 w-10 place-items-center text-slate-700"><MinusIcon className="h-4 w-4" /></button>
              <span className="w-8 text-center font-semibold">{qty}</span>
              <button onClick={() => setQty(qty + 1)} aria-label="Increase" className="grid h-10 w-10 place-items-center text-slate-700"><PlusIcon className="h-4 w-4" /></button>
            </div>
            <button onClick={add} className={`flex-1 rounded-full py-3.5 font-semibold text-white shadow-lg transition ${added ? "bg-slate-800" : "bg-leaf-500 shadow-leaf-500/30 hover:bg-leaf-600"}`}>
              {added ? <span className="inline-flex items-center gap-2"><CheckIcon className="h-5 w-5" /> Added to cart</span> : `Add to cart · ${naira(product.price * qty)}`}
            </button>
          </div>

          <a href={waLink(`Hello Aura Luxe Hub, I'm interested in: ${product.name}${variant ? ` (${variant})` : ""} ${product.size}`.trim())} target="_blank" rel="noreferrer"
            className="mt-3 flex items-center justify-center gap-2 rounded-full border border-leaf-500 py-3 text-center text-sm font-semibold text-leaf-700 hover:bg-leaf-50">
            <ChatIcon className="h-4 w-4" /> Ask about this on WhatsApp
          </a>
          <a href={href("/cart")} className="mt-3 block text-center text-sm font-semibold text-slate-500 hover:text-leaf-600">Go to cart</a>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-10">
          <SectionTitle title="You may also like" to={href("/shop", { cat: product.category })} />
          <HScroll items={related} onAdd={onAdd} />
        </section>
      )}
    </div>
  );
}

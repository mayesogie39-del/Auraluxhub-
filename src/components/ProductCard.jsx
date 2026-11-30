import { useState } from "react";
import { naira } from "../lib/whatsapp.js";
import { href } from "../lib/router.js";
import { PlusIcon } from "./Icons.jsx";

export default function ProductCard({ product, onAdd, className = "" }) {
  const [added, setAdded] = useState(false);
  const [imgOk, setImgOk] = useState(true);

  const quickAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    onAdd({ id: product.id, name: product.name, size: product.size, price: product.price, variant: product.variants[0] || "", image: product.image });
    setAdded(true);
    setTimeout(() => setAdded(false), 1100);
  };

  return (
    <a href={href(`/product/${product.id}`)} className={`group flex flex-col overflow-hidden rounded-3xl bg-white shadow-[0_2px_14px_rgba(15,23,42,.06)] ring-1 ring-slate-100 transition hover:-translate-y-0.5 hover:shadow-lg ${className}`}>
      <div className="relative aspect-square overflow-hidden bg-leaf-50">
        {imgOk ? (
          <img src={product.image} alt={product.name} loading="lazy" onError={() => setImgOk(false)} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
        ) : (
          <div className="grid h-full place-items-center text-4xl">🧴</div>
        )}
        <span className="absolute left-2.5 top-2.5 rounded-full bg-white/95 px-2.5 py-1 text-[10px] font-bold text-leaf-700 shadow-sm">{product.category}</span>
      </div>
      <div className="flex flex-1 flex-col p-3">
        <h3 className="line-clamp-2 text-[13px] font-semibold leading-snug text-slate-900">{product.name}</h3>
        <p className="mt-0.5 min-h-4 text-[11px] text-slate-500">{product.size || (product.variants.length ? `${product.variants.length} options` : "")}</p>
        <div className="mt-2 flex items-center justify-between">
          <span className="text-base font-extrabold text-brand-600">{naira(product.price)}</span>
          <button onClick={quickAdd} aria-label={`Add ${product.name} to cart`}
            className={`grid h-8 w-8 place-items-center rounded-xl text-white transition ${added ? "bg-slate-800" : "bg-leaf-500 hover:bg-leaf-600"}`}>
            {added ? "✓" : <PlusIcon className="h-4 w-4" />}
          </button>
        </div>
      </div>
    </a>
  );
}

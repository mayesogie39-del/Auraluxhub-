import { useState } from "react";
import { naira } from "../lib/whatsapp.js";

export default function ProductCard({ product, onAdd }) {
  const [variant, setVariant] = useState(product.variants[0] || "");
  const [added, setAdded] = useState(false);
  const [imgOk, setImgOk] = useState(true);

  const handleAdd = () => {
    onAdd({ id: product.id, name: product.name, size: product.size, price: product.price, variant, image: product.image });
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl border border-rose-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl hover:shadow-brand-600/10">
      <div className="relative aspect-square overflow-hidden bg-rose-50">
        {imgOk ? (
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            onError={() => setImgOk(false)}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="grid h-full place-items-center text-4xl">🧴</div>
        )}
        <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold text-brand-700 shadow-sm">
          {product.category}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="flex-1">
          <h3 className="line-clamp-3 text-sm font-semibold leading-snug text-slate-900">{product.name}</h3>
          {product.size && <p className="mt-1 text-xs text-slate-500">{product.size}</p>}
        </div>
        {product.variants.length > 0 && (
          <select
            value={variant}
            onChange={(e) => setVariant(e.target.value)}
            aria-label={`Choose option for ${product.name}`}
            className="w-full rounded-xl border border-rose-100 bg-rose-50/40 px-3 py-2 text-xs text-slate-700 focus:border-brand-500 focus:outline-none"
          >
            {product.variants.map((v) => (
              <option key={v}>{v}</option>
            ))}
          </select>
        )}
        <div className="flex items-center justify-between gap-2">
          <span className="text-lg font-bold text-brand-600">{naira(product.price)}</span>
          <button
            onClick={handleAdd}
            className={`rounded-full px-4 py-2 text-sm font-semibold text-white transition ${
              added ? "bg-leaf-600" : "bg-brand-600 hover:bg-brand-700"
            }`}
          >
            {added ? "Added ✓" : "Add"}
          </button>
        </div>
      </div>
    </article>
  );
}

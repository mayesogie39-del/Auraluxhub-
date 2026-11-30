import { useMemo, useState } from "react";
import { products, categories } from "../data/products.js";
import ProductCard from "./ProductCard.jsx";

export default function Shop({ onAdd }) {
  const [cat, setCat] = useState("All");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("default");

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    let out = products.filter(
      (p) => (cat === "All" || p.category === cat) && (!q || p.name.toLowerCase().includes(q))
    );
    if (sort === "low") out = [...out].sort((a, b) => a.price - b.price);
    if (sort === "high") out = [...out].sort((a, b) => b.price - a.price);
    return out;
  }, [cat, query, sort]);

  return (
    <section id="shop" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-14">
      <div className="text-center">
        <h2 className="font-display text-3xl font-bold text-slate-900 sm:text-4xl">Shop our products</h2>
        <p className="mt-2 text-slate-600">Tap Add, then check out on WhatsApp.</p>
      </div>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <svg viewBox="0 0 24 24" className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products"
            className="w-full rounded-full border border-rose-100 bg-white py-3 pl-12 pr-4 text-sm shadow-sm focus:border-brand-500 focus:outline-none"
          />
        </div>
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          aria-label="Sort products"
          className="rounded-full border border-rose-100 bg-white px-4 py-3 text-sm shadow-sm focus:border-brand-500 focus:outline-none"
        >
          <option value="default">Sort: Featured</option>
          <option value="low">Price: low to high</option>
          <option value="high">Price: high to low</option>
        </select>
      </div>

      <div className="no-scrollbar -mx-4 mt-5 flex gap-2 overflow-x-auto px-4 pb-2">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setCat(c)}
            className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium transition ${
              cat === c ? "bg-brand-600 text-white shadow" : "bg-rose-50 text-slate-700 hover:bg-rose-100"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {list.length === 0 ? (
        <p className="py-20 text-center text-slate-500">No products match your search.</p>
      ) : (
        <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
          {list.map((p) => (
            <ProductCard key={p.id} product={p} onAdd={onAdd} />
          ))}
        </div>
      )}
    </section>
  );
}

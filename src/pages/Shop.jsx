import { useEffect, useMemo, useRef, useState } from "react";
import { products } from "../data/products.js";
import CategoryRail from "../components/CategoryRail.jsx";
import ProductGrid from "../components/ProductGrid.jsx";
import { SearchIcon } from "../components/Icons.jsx";

export default function Shop({ onAdd, query }) {
  const [cat, setCat] = useState(query.cat || "All");
  const [q, setQ] = useState("");
  const [sort, setSort] = useState("default");
  const input = useRef(null);

  useEffect(() => setCat(query.cat || "All"), [query.cat]);
  useEffect(() => { if (query.focus === "search") input.current?.focus(); }, [query.focus]);

  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    let out = products.filter((p) => (cat === "All" || p.category === cat) && (!s || p.name.toLowerCase().includes(s)));
    if (sort === "low") out = [...out].sort((a, b) => a.price - b.price);
    if (sort === "high") out = [...out].sort((a, b) => b.price - a.price);
    return out;
  }, [cat, q, sort]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-6">
      <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">Shop</h1>
      <p className="text-sm text-slate-500">{list.length} product{list.length === 1 ? "" : "s"}</p>

      <div className="mt-4 flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <SearchIcon className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
          <input ref={input} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search products"
            className="w-full rounded-full border border-slate-200 bg-white py-3 pl-12 pr-4 text-sm shadow-sm focus:border-leaf-500 focus:outline-none" />
        </div>
        <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort products"
          className="rounded-full border border-slate-200 bg-white px-4 py-3 text-sm shadow-sm focus:border-leaf-500 focus:outline-none">
          <option value="default">Sort: Featured</option>
          <option value="low">Price: low to high</option>
          <option value="high">Price: high to low</option>
        </select>
      </div>

      <div className="mt-4">
        <CategoryRail active={cat} onSelect={setCat} />
      </div>

      <div className="mt-5">
        {list.length === 0 ? (
          <p className="py-20 text-center text-slate-500">No products match your search.</p>
        ) : (
          <ProductGrid items={list} onAdd={onAdd} />
        )}
      </div>
    </div>
  );
}

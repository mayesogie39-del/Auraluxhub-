import { useEffect, useMemo, useRef, useState } from "react";
import { products, categories } from "../data/products.js";
import Tile from "../components/Tile.jsx";
import { SearchIcon, BackIcon } from "../components/Icons.jsx";
import { href } from "../lib/router.js";

export default function Shop({ query }) {
  const [cat, setCat] = useState(query.cat || "All");
  const [q, setQ] = useState("");
  const [sort, setSort] = useState("default");
  const [shown, setShown] = useState(30);
  const input = useRef(null);
  const end = useRef(null);
  const tabs = useRef(null);

  // keep the active category tab in view by moving only the tab row sideways (never the page)
  useEffect(() => {
    const row = tabs.current;
    const el = row?.querySelector(`[data-cat="${CSS.escape(cat)}"]`);
    if (row && el) row.scrollTo({ left: el.offsetLeft - (row.clientWidth - el.offsetWidth) / 2, behavior: "smooth" });
  }, [cat]);

  useEffect(() => { setCat(query.cat || "All"); setShown(30); }, [query.cat]);
  useEffect(() => { if (query.focus === "search") input.current?.focus(); }, [query.focus]);

  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    let out = products.filter((p) => (cat === "All" || p.category === cat) && (!s || p.name.toLowerCase().includes(s) || p.category.toLowerCase().includes(s)));
    if (sort === "low") out = [...out].sort((a, b) => a.price - b.price);
    if (sort === "high") out = [...out].sort((a, b) => b.price - a.price);
    return out;
  }, [cat, q, sort]);

  // load more as you scroll (30 at a time)
  useEffect(() => {
    const el = end.current;
    if (!el || !("IntersectionObserver" in window)) { setShown(999); return; }
    const io = new IntersectionObserver((e) => e[0].isIntersecting && setShown((n) => n + 30), { rootMargin: "400px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const inCat = cat !== "All";
  return (
    <div className="px-4">
      <div className="flex items-center gap-3 pt-1">
        {inCat && <a href={href("/shop")} aria-label="Back to all products" className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line"><BackIcon className="h-5 w-5" /></a>}
        <h1 className="text-[1.6rem] font-extrabold leading-tight">{inCat ? cat : "Shop"}</h1>
      </div>

      <div className="relative mt-3">
        <SearchIcon className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-mute" />
        <input ref={input} value={q} onChange={(e) => { setQ(e.target.value); setShown(30); }} placeholder="Search products" className="field !rounded-full !pl-11" aria-label="Search products" />
      </div>

      <div ref={tabs} className="no-scrollbar relative -mx-4 mt-3 flex gap-6 overflow-x-auto border-b border-line px-4">
        {categories.map((c) => (
          <button key={c} data-cat={c} onClick={() => { setCat(c); setShown(30); }}
            className={`relative shrink-0 py-3 text-sm font-bold ${cat === c ? "text-ink" : "text-mute"}`}>
            {c}
            {cat === c && <span className="absolute inset-x-0 -bottom-px h-[3px] rounded-full" style={{ background: "var(--accent)" }} />}
          </button>
        ))}
      </div>

      <div className="mt-3 flex items-center justify-between text-sm text-mute">
        <span>{list.length} product{list.length === 1 ? "" : "s"}</span>
        <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort" className="bg-transparent font-semibold text-ink outline-none">
          <option value="default">Featured</option>
          <option value="low">Price: low to high</option>
          <option value="high">Price: high to low</option>
        </select>
      </div>

      {list.length === 0 ? (
        <p className="py-20 text-center text-mute">No products match your search.</p>
      ) : (
        <div className="mt-4 grid grid-cols-3 gap-x-3 gap-y-5">
          {list.slice(0, shown).map((p) => <Tile key={p.id} p={p} />)}
        </div>
      )}
      <div ref={end} className="h-6" />
    </div>
  );
}

import { products, categories } from "../data/products.js";
import { href } from "../lib/router.js";
import { GridIcon } from "./Icons.jsx";

const thumb = (c) => products.find((p) => p.category === c)?.image;

export default function CategoryRail({ active = "All", linkToShop = true, onSelect }) {
  return (
    <div className="no-scrollbar fade-x -mx-4 flex gap-3 overflow-x-auto px-4 py-1">
      {categories.map((c) => {
        const on = active === c;
        const cls = `flex shrink-0 items-center gap-2 rounded-full border py-1.5 pl-1.5 pr-4 text-sm font-semibold transition ${
          on ? "border-leaf-500 bg-leaf-100 text-leaf-900 shadow-sm" : "border-slate-200 bg-white text-slate-700 hover:border-leaf-500"
        }`;
        const inner = (
          <>
            <span className={`grid h-8 w-8 place-items-center overflow-hidden rounded-full ${on ? "bg-white" : "bg-leaf-50"}`}>
              {c === "All" ? <GridIcon className="h-4 w-4 text-leaf-700" /> : <img src={thumb(c)} alt="" loading="lazy" onError={(e) => (e.currentTarget.style.display = "none")} className="h-full w-full object-cover" />}
            </span>
            {c}
          </>
        );
        return onSelect ? (
          <button key={c} onClick={() => onSelect(c)} className={cls}>{inner}</button>
        ) : (
          <a key={c} href={linkToShop ? href("/shop", c === "All" ? undefined : { cat: c }) : "#"} className={cls}>{inner}</a>
        );
      })}
    </div>
  );
}

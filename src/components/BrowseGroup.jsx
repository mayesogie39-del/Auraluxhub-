import SectionHead from "./SectionHead.jsx";
import Img from "./Img.jsx";
import { naira } from "../lib/whatsapp.js";
import { href } from "../lib/router.js";

// "Play-Store style" group: a sideways strip of columns, each column = 3 products stacked.
export default function BrowseGroup({ title, items }) {
  const cols = [];
  for (let i = 0; i < items.length && cols.length < 4; i += 3) cols.push(items.slice(i, i + 3));
  return (
    <section className="py-4">
      <SectionHead title={title} to={href("/shop", { cat: title })} round />
      <div className="no-scrollbar flex snap-x scroll-pl-4 gap-4 overflow-x-auto pl-4 pr-4">
        {cols.map((col, ci) => (
          <div key={ci} className="flex shrink-0 snap-start flex-col gap-3" style={{ flex: "0 0 calc(100% - 3.2rem)" }}>
            {col.map((p) => (
              <a key={p.id} href={href(`/product/${p.id}`)} className="flex items-center gap-3">
                <Img id={p.id} alt="" className="h-[3.8rem] w-[3.8rem] shrink-0 rounded-2xl" />
                <span className="min-w-0 flex-1">
                  <span className="line-clamp-2 block text-[13px] font-medium leading-snug">{p.name}</span>
                  <span className="mt-0.5 block text-sm font-extrabold">{naira(p.price)}</span>
                </span>
              </a>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

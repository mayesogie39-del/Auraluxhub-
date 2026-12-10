import SectionTitle from "./SectionTitle.jsx";
import ProductCard from "./ProductCard.jsx";

// A sideways row of product cards; three show at a time on a phone.
export default function Shelf({ title, to, items, onAdd }) {
  if (!items.length) return null;
  return (
    <section className="py-3">
      <SectionTitle title={title} to={to} />
      <div className="no-scrollbar flex snap-x scroll-pl-4 items-stretch gap-3 overflow-x-auto px-4 pb-2 pt-0.5">
        {items.map((p) => <ProductCard key={p.id} p={p} onAdd={onAdd} className="w-[calc((100%-2rem-1.5rem)/3)] shrink-0 snap-start" />)}
      </div>
    </section>
  );
}

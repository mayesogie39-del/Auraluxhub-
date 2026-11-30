import ProductCard from "./ProductCard.jsx";

export default function HScroll({ items, onAdd }) {
  return (
    <div className="no-scrollbar fade-x -mx-4 flex snap-x gap-3 overflow-x-auto px-4 pb-3 pt-1">
      {items.map((p) => (
        <div key={p.id} className="w-40 shrink-0 snap-start sm:w-48">
          <ProductCard product={p} onAdd={onAdd} className="h-full" />
        </div>
      ))}
    </div>
  );
}

import ProductCard from "./ProductCard.jsx";

export default function HScroll({ items, onAdd }) {
  return (
    <div className="no-scrollbar snap-row -mx-4 flex gap-3 overflow-x-auto px-4 pb-2">
      {items.map((p) => (
        <div key={p.id} className="w-40 shrink-0 sm:w-48">
          <ProductCard product={p} onAdd={onAdd} className="h-full" />
        </div>
      ))}
    </div>
  );
}

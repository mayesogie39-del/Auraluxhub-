import ProductCard from "./ProductCard.jsx";
import Reveal from "./Reveal.jsx";

// Two columns on phones with the right-hand column nudged down (the staggered
// "masonry" look from Levromart); more columns, no stagger, on bigger screens.
export default function ProductGrid({ items, onAdd }) {
  return (
    <div className="grid grid-cols-2 gap-3 pb-5 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
      {items.map((p, i) => (
        <Reveal key={p.id} delay={(i % 4) * 70} className="max-[767px]:even:translate-y-5 [&.reveal:not(.in)]:max-[767px]:even:translate-y-10">
          <ProductCard product={p} onAdd={onAdd} className="h-full" />
        </Reveal>
      ))}
    </div>
  );
}

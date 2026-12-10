import { products } from "../data/products.js";
import ProductCard from "../components/ProductCard.jsx";
import useWishlist from "../hooks/useWishlist.js";
import { href } from "../lib/router.js";

export default function Wishlist({ onAdd }) {
  const { ids } = useWishlist();
  const list = ids.map((id) => products.find((p) => p.id === id)).filter(Boolean);
  return (
    <div className="px-4 pt-4" style={{ paddingBottom: "calc(var(--nav-h) + var(--safe-b) + 1.5rem)" }}>
      <h1 className="flex items-center gap-2.5 text-[1.4rem] font-bold"><span className="h-6 w-[5px] rounded-full bg-brand" />Wishlist</h1>
      {list.length === 0 ? (
        <div className="py-20 text-center">
          <p className="font-bold">No saved products yet</p>
          <p className="mt-1 text-sm text-mute">Tap the heart on any product to save it here.</p>
          <a href={href("/shop")} className="btn btn-primary mt-5">Browse products</a>
        </div>
      ) : (
        <div className="mt-4 grid grid-cols-2 gap-x-3 gap-y-5 sm:grid-cols-3">{list.map((p) => <ProductCard key={p.id} p={p} onAdd={onAdd} />)}</div>
      )}
    </div>
  );
}

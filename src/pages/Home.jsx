import Hero from "../components/Hero.jsx";
import CategoryTiles from "../components/CategoryTiles.jsx";
import TrustStrip from "../components/TrustStrip.jsx";
import PromoBanner from "../components/PromoBanner.jsx";
import Shelf from "../components/Shelf.jsx";
import { products } from "../data/products.js";
import { href } from "../lib/router.js";
import { ADDRESS } from "../lib/whatsapp.js";

const inCat = (cat, n = 9) => products.filter((p) => p.category === cat).slice(0, n);

// "Featured Products": the ones the admin marked, topped up with discounted ones, then the newest.
function featured(n = 9) {
  const picked = products.filter((p) => p.featured);
  const rest = [...products].reverse().filter((p) => !p.featured);
  rest.sort((a, b) => (b.oldPrice > 0) - (a.oldPrice > 0));
  return [...picked, ...rest].slice(0, n);
}

export default function Home({ onAdd }) {
  return (
    <div>
      <Hero onAdd={onAdd} />
      <CategoryTiles />
      <div className="pt-1"><Shelf title="Featured Products" to={href("/shop")} items={featured()} onAdd={onAdd} /></div>
      <TrustStrip />
      <PromoBanner />
      <Shelf title="New Arrivals" to={href("/shop")} items={[...products].reverse().slice(0, 9)} onAdd={onAdd} />
      <Shelf title="Body Lotions" to={href("/shop", { cat: "Body Lotion" })} items={inCat("Body Lotion")} onAdd={onAdd} />
      <Shelf title="Serums & Treatments" to={href("/shop", { cat: "Serum & Treatment" })} items={inCat("Serum & Treatment")} onAdd={onAdd} />
      <Shelf title="Fragrance" to={href("/shop", { cat: "Fragrance" })} items={inCat("Fragrance")} onAdd={onAdd} />
      <footer className="mt-4 border-t border-line px-4 pt-6 text-center text-xs text-mute" style={{ paddingBottom: "calc(var(--nav-h) + var(--safe-b) + 1.5rem)" }}>
        <p className="font-display text-base font-semibold" style={{ color: "var(--brand-dark)" }}>Aura Luxe Hub</p>
        <p className="mt-1">{ADDRESS}</p>
        <p className="mt-3"><a className="underline" href={href("/reviews")}>Leave a review</a> · <a className="underline" href={href("/account")}>Contact us</a></p>
      </footer>
    </div>
  );
}

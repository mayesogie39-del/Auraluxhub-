import Carousel from "../components/Carousel.jsx";
import Shelf from "../components/Shelf.jsx";
import BrowseGroup from "../components/BrowseGroup.jsx";
import PromoCarousel from "../components/PromoCarousel.jsx";
import { products, categories } from "../data/products.js";
import { href } from "../lib/router.js";
import { waLink, ADDRESS } from "../lib/whatsapp.js";

const pick = (cat, n = 10) => products.filter((p) => p.category === cat).slice(0, n);
const cheap = products.filter((p) => p.price <= 6000).slice(0, 10);
const groups = categories.filter((c) => c !== "All");

const promos = [
  { id: "p54", tag: "ORDER IN A FEW TAPS", title: "Add to cart, check out on WhatsApp", to: href("/shop"), cta: "Start shopping" },
  { id: "p36", tag: "WHOLESALE", title: "Buying in bulk? Ask for wholesale prices", to: waLink("Hello Aura Luxe Hub, I'd like wholesale prices."), cta: "Ask on WhatsApp", external: true },
  { id: "p26", tag: "SKINCARE GUIDE", title: "Not sure what suits your skin? Ask Aura", to: href("/aura"), cta: "Ask Aura" },
];

export default function Home({ onAdd }) {
  return (
    <div>
      <Carousel onAdd={onAdd} />

      <section className="pb-1 pt-1">
        <div className="no-scrollbar flex gap-5 overflow-x-auto px-4 text-sm font-bold">
          {["All", ...groups].map((c) => (
            <a key={c} href={href("/shop", c === "All" ? undefined : { cat: c })} className="shrink-0 py-2 text-mute">{c}</a>
          ))}
        </div>
      </section>

      <Shelf title="Trending body lotions" to={href("/shop", { cat: "Body Lotion" })} items={pick("Body Lotion")} />
      <Shelf title="Serums & treatments" to={href("/shop", { cat: "Serum & Treatment" })} items={pick("Serum & Treatment")} />
      <Shelf title="Fragrance" to={href("/shop", { cat: "Fragrance" })} items={pick("Fragrance")} />
      <Shelf title="Pocket-friendly picks · ₦6,000 and under" to={href("/shop")} items={cheap} />

      <div className="px-4 pb-1 pt-6 text-[11px] font-extrabold uppercase tracking-[.09em] text-mute">Browse categories</div>
      {groups.map((c, i) => (
        <div key={c}>
          <BrowseGroup title={c} items={products.filter((p) => p.category === c)} />
          {i === 5 && <PromoCarousel slides={promos} />}
        </div>
      ))}

      <footer className="border-t border-line px-4 pb-8 pt-6 text-center text-xs text-mute">
        <p className="font-bold text-ink">Aura Luxe Hub</p>
        <p className="mt-1">{ADDRESS}</p>
        <p className="mt-3"><a className="underline" href={href("/reviews")}>Leave a review</a> · <a className="underline" href={href("/contact")}>Contact us</a></p>
      </footer>
    </div>
  );
}

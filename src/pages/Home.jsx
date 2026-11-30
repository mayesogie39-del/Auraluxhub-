import Carousel from "../components/Carousel.jsx";
import CategoryRail from "../components/CategoryRail.jsx";
import SectionTitle from "../components/SectionTitle.jsx";
import HScroll from "../components/HScroll.jsx";
import ProductGrid from "../components/ProductGrid.jsx";
import { products } from "../data/products.js";
import { href } from "../lib/router.js";
import { waLink } from "../lib/whatsapp.js";
import Reveal from "../components/Reveal.jsx";
import { ShieldIcon, ChatIcon, TruckIcon, SparklesIcon } from "../components/Icons.jsx";

const by = (id) => products.find((p) => p.id === id)?.image;

const slides = [
  { tag: "Skincare & body care", title: "Your beauty, our passion", text: "Brightening, dark-spot and barrier-care skincare.", cta: "Shop now", href: href("/shop"), bg: "from-leaf-600 to-leaf-900", image: by("p01") },
  { tag: "Dark-spot care", title: "Glow without the spots", text: "Serums and toners for an even, radiant tone.", cta: "See serums", href: href("/shop", { cat: "Serum & Treatment" }), bg: "from-leaf-700 to-leaf-900", image: by("p20") },
  { tag: "Fragrance", title: "Smell as good as you look", text: "Perfumes, body mists and roll-on oils from ₦1,500.", cta: "Explore scents", href: href("/shop", { cat: "Fragrance" }), bg: "from-slate-600 to-leaf-800", image: by("p12") },
  { tag: "Wholesale", title: "Buying in bulk?", text: "Message us for wholesale prices and custom orders.", cta: "Ask on WhatsApp", external: true, href: waLink("Hello Aura Luxe Hub, I'd like wholesale prices."), bg: "from-leaf-600 to-slate-700", image: by("p36") },
];

const pick = (cat, n = 10) => products.filter((p) => p.category === cat).slice(0, n);
const bestValue = [...products].filter((p) => p.price <= 6000).slice(0, 10);

const trust = [
  [ShieldIcon, "Genuine brands"],
  [ChatIcon, "Order on WhatsApp"],
  [TruckIcon, "Lagos pickup & delivery"],
];

export default function Home({ onAdd }) {
  return (
    <div className="space-y-10 pb-4">
      <div className="bg-gradient-to-b from-leaf-100 via-leaf-50 to-page pt-4">
        <div className="mx-auto max-w-6xl px-4">
          <Carousel slides={slides} />
        </div>
      </div>

      <Reveal as="section" className="mx-auto max-w-6xl px-4">
        <SectionTitle title="Browse categories" to={href("/shop")} />
        <CategoryRail />
      </Reveal>

      <Reveal as="section" className="mx-auto max-w-6xl px-4">
        <div className="grid grid-cols-3 gap-2 rounded-3xl bg-white p-3 shadow-[0_2px_14px_rgba(15,23,42,.06)] ring-1 ring-slate-100">
          {trust.map(([Icon, t]) => (
            <div key={t} className="flex flex-col items-center gap-2 rounded-2xl bg-leaf-50 px-2 py-3 text-center">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-white text-leaf-700 shadow-sm"><Icon className="h-5 w-5" /></span>
              <span className="text-[11px] font-semibold leading-tight text-leaf-900 sm:text-sm">{t}</span>
            </div>
          ))}
        </div>
      </Reveal>

      <Reveal as="section" className="mx-auto max-w-6xl px-4">
        <SectionTitle title="Trending body lotions" hint="Swipe to see more" to={href("/shop", { cat: "Body Lotion" })} />
        <HScroll items={pick("Body Lotion")} onAdd={onAdd} />
      </Reveal>

      <Reveal as="section" className="mx-auto max-w-6xl px-4">
        <div className="overflow-hidden rounded-3xl bg-gradient-to-r from-leaf-700 to-leaf-900 p-6 text-white shadow-lg sm:flex sm:items-center sm:justify-between sm:p-8">
          <div>
            <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-white/80"><SparklesIcon className="h-4 w-4" /> Order in a few taps</p>
            <h2 className="mt-1 font-display text-2xl font-bold sm:text-3xl">Add to cart, check out on WhatsApp</h2>
            <p className="mt-1 text-sm text-white/85">We confirm your order and delivery details right in the chat.</p>
          </div>
          <a href={href("/shop")} className="mt-4 inline-block rounded-full bg-white px-6 py-3 text-sm font-bold text-leaf-800 sm:mt-0">Start shopping</a>
        </div>
      </Reveal>

      <Reveal as="section" className="mx-auto max-w-6xl px-4">
        <SectionTitle title="Serums & treatments" to={href("/shop", { cat: "Serum & Treatment" })} />
        <HScroll items={pick("Serum & Treatment")} onAdd={onAdd} />
      </Reveal>

      <Reveal as="section" className="mx-auto max-w-6xl px-4">
        <SectionTitle title="Fragrance" to={href("/shop", { cat: "Fragrance" })} />
        <HScroll items={pick("Fragrance")} onAdd={onAdd} />
      </Reveal>

      <Reveal as="section" className="mx-auto max-w-6xl px-4">
        <SectionTitle title="Pocket-friendly picks" hint="₦6,000 and under" to={href("/shop")} />
        <ProductGrid items={bestValue.slice(0, 8)} onAdd={onAdd} />
      </Reveal>
    </div>
  );
}

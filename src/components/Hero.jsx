import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import Img from "./Img.jsx";
import { products } from "../data/products.js";
import { naira, waLink } from "../lib/whatsapp.js";
import { href } from "../lib/router.js";
import { ArrowIcon, CartIcon } from "./Icons.jsx";

const REFRESH_MS = 10 * 60 * 1000; // the spotlight product changes every 10 minutes

function seeded(seed) {
  let a = seed >>> 0;
  return () => { a = (a * 1664525 + 1013904223) % 4294967296; return a / 4294967296; };
}

const Sparkle = ({ className = "" }) => (
  <svg viewBox="0 0 24 24" className={`fill-none stroke-brand ${className}`} strokeWidth="1.1" aria-hidden="true"><path d="M12 1c.6 6 2.9 9.400 9 10-6.100.6-8.400 4-9 10-.6-6-2.900-9.400-9-10 6.100-.6 8.400-4 9-10Z" /></svg>
);

// The banner: slide 1 is the brand message with the model, slide 2 spotlights a random product,
// slide 3 is the wholesale call. Loops, slides on its own, small dots underneath like the design.
export default function Hero({ onAdd }) {
  const [spot] = useState(() => {
    if (!products.length) return null;
    const rnd = seeded(Math.floor(Date.now() / REFRESH_MS) * 2654435761);
    return products[Math.floor(rnd() * products.length)];
  });
  const slides = ["brand", ...(spot ? ["spot"] : []), "wholesale"];
  const n = slides.length;
  const items = [...slides, slides[0]];
  const vp = useRef(null);
  const resumeAt = useRef(0);
  const settle = useRef(null);
  const [active, setActive] = useState(0);
  const w = () => vp.current?.clientWidth || 1;

  useLayoutEffect(() => { if (vp.current) vp.current.scrollLeft = 0; }, []);

  const onScroll = () => {
    const v = vp.current;
    if (!v) return;
    setActive(Math.round(v.scrollLeft / w()) % n);
    resumeAt.current = Date.now() + 1500;
    clearTimeout(settle.current);
    settle.current = setTimeout(() => {
      if (Math.round(v.scrollLeft / w()) === n) {
        v.style.scrollSnapType = "none"; v.scrollLeft = 0;
        requestAnimationFrame(() => { v.style.scrollSnapType = ""; });
      }
    }, 120);
  };
  const goTo = useCallback((i) => vp.current?.scrollTo({ left: i * w(), behavior: "smooth" }), []);

  useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => {
      const v = vp.current;
      if (!v || document.hidden || Date.now() < resumeAt.current) return;
      const r = v.getBoundingClientRect();
      if (r.bottom < 0 || r.top > window.innerHeight) return;
      goTo(Math.round(v.scrollLeft / w()) + 1);
    }, 5200);
    return () => clearInterval(t);
  }, [goTo]);

  const off = spot && spot.oldPrice > spot.price ? Math.round((1 - spot.price / spot.oldPrice) * 100) : 0;
  const bg = "linear-gradient(100deg, #fde9ef 0%, #fadbe5 52%, #f6cadb 100%)";

  return (
    <section aria-label="Highlights" className="relative">
      <div ref={vp} onScroll={onScroll} onTouchStart={() => (resumeAt.current = Date.now() + 4000)}
        className="no-scrollbar flex snap-x snap-mandatory overflow-x-auto">
        {items.map((kind, idx) => {
          const clone = idx === n;
          const tab = clone ? -1 : 0;
          return (
            <div key={idx} aria-hidden={clone} className="relative aspect-[738/374] w-full min-h-[190px] shrink-0 snap-start overflow-hidden" style={{ background: bg }}>
              {kind === "brand" && (
                <>
                  <img src="ui/hero-woman.jpg" alt="" width="328" height="374" fetchpriority="high"
                    className="absolute bottom-0 right-0 h-full w-auto max-w-none object-cover [mask-image:linear-gradient(90deg,transparent_0,#000_26%)] [-webkit-mask-image:linear-gradient(90deg,transparent_0,#000_26%)]" />
                  <Sparkle className="absolute left-[53%] top-[17%] h-7 w-7" />
                  <div className="relative z-10 flex h-full w-[62%] flex-col justify-center pl-5">
                    <h2 className="font-sans text-[1.55rem] leading-[1.12] text-brand-dark" style={{ color: "var(--brand-dark)" }}>
                      <span className="font-normal italic">Look Good,</span><br />
                      <span className="font-extrabold italic">Feel Greater.</span>
                    </h2>
                    <svg viewBox="0 0 170 8" className="mt-1 h-2 w-[8.5rem]" aria-hidden="true"><path d="M2 5c40-4 90-5 166-1" fill="none" stroke="var(--brand)" strokeWidth="2.4" strokeLinecap="round" /></svg>
                    <p className="mt-2.5 max-w-[12rem] text-[11px] font-medium leading-snug text-ink/85">Original. Quality. Affordable.<br />Skincare for every you.</p>
                    <a href={href("/shop")} tabIndex={tab} className="mt-3 inline-flex w-fit items-center gap-2 rounded-xl bg-brand px-4 py-2.5 text-[12px] font-semibold text-white">Shop Now <ArrowIcon className="h-4 w-4" /></a>
                  </div>
                </>
              )}
              {kind === "spot" && spot && (
                <>
                  <a href={href(`/product/${spot.id}`)} tabIndex={tab} aria-label={spot.name} className="absolute bottom-3 right-4 top-3 aspect-square">
                    <Img id={spot.id} alt="" eager className="h-full w-full rounded-2xl shadow-lg ring-4 ring-white/70" />
                  </a>
                  <Sparkle className="absolute right-[44%] top-[14%] h-6 w-6" />
                  <div className="relative z-10 flex h-full w-[56%] flex-col justify-center pl-5">
                    <span className="mb-1.5 w-fit rounded-full bg-white/80 px-2.5 py-0.5 text-[9.5px] font-bold uppercase tracking-wider text-brand">Pick of the moment</span>
                    <h2 className="line-clamp-2 text-[1.12rem] font-extrabold leading-tight text-brand-dark" style={{ color: "var(--brand-dark)" }}>{spot.name}</h2>
                    <p className="mt-1 flex items-baseline gap-2"><b className="text-[1.15rem]">{naira(spot.price)}</b>{off > 0 && <s className="text-xs text-mute">{naira(spot.oldPrice)}</s>}</p>
                    <div className="mt-2.5 flex gap-2">
                      <button tabIndex={tab} onClick={() => spot.variants.length ? (window.location.hash = href(`/product/${spot.id}`)) : onAdd({ id: spot.id, name: spot.name, size: spot.size, price: spot.price, variant: "", image: spot.image })}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-brand px-3.5 py-2.5 text-[12px] font-semibold text-white"><CartIcon className="h-4 w-4" strokeWidth={1.8} />{spot.variants.length ? "Choose" : "Add to Cart"}</button>
                    </div>
                  </div>
                </>
              )}
              {kind === "wholesale" && (
                <>
                  <img src="ui/hero-woman.jpg" alt="" width="328" height="374" loading="lazy"
                    className="absolute bottom-0 right-0 h-full w-auto max-w-none -scale-x-100 object-cover opacity-90 [mask-image:linear-gradient(270deg,transparent_0,#000_26%)] [-webkit-mask-image:linear-gradient(270deg,transparent_0,#000_26%)]" />
                  <div className="relative z-10 flex h-full w-[62%] flex-col justify-center pl-5">
                    <h2 className="text-[1.4rem] font-extrabold italic leading-tight text-brand-dark" style={{ color: "var(--brand-dark)" }}>Buying in bulk?</h2>
                    <p className="mt-1.5 max-w-[12rem] text-[11px] font-medium leading-snug text-ink/85">Message us for wholesale prices and custom orders.</p>
                    <a href={waLink("Hello Aura Luxe Hub, I'd like wholesale prices.")} target="_blank" rel="noreferrer" tabIndex={tab}
                      className="mt-3 inline-flex w-fit items-center gap-2 rounded-xl bg-ok px-4 py-2.5 text-[12px] font-semibold text-white">Ask on WhatsApp <ArrowIcon className="h-4 w-4" /></a>
                  </div>
                </>
              )}
            </div>
          );
        })}
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-2.5 flex justify-center gap-2">
        {slides.map((s, i) => (
          <button key={s} onClick={() => goTo(i)} aria-label={`Go to slide ${i + 1}`} className="pointer-events-auto p-1">
            <span className={`block h-[9px] w-[9px] rounded-full transition-colors ${i === active ? "bg-brand" : "bg-white/80"}`} />
          </button>
        ))}
      </div>
    </section>
  );
}

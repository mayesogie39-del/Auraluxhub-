import { useEffect, useLayoutEffect, useRef, useState, useCallback } from "react";
import Img from "./Img.jsx";
import { naira, waLink } from "../lib/whatsapp.js";
import { href } from "../lib/router.js";
import { products } from "../data/products.js";
import { CartIcon } from "./Icons.jsx";

const SAVED = "lv-hero-saved-v1";
const byId = (id) => products.find((p) => p.id === id);

// Order changes every hour (seeded), wholesale always first. The list is saved so
// the carousel paints instantly on the next open.
function seeded(seed) {
  let a = seed;
  return () => { a = (a * 1664525 + 1013904223) % 4294967296; return a / 4294967296; };
}

function buildSlides() {
  const hour = Math.floor(Date.now() / 3600000);
  try {
    const raw = JSON.parse(localStorage.getItem(SAVED) || "null");
    if (raw && raw.hour === hour && raw.v === 2) return raw.slides;
  } catch { /* ignore */ }
  const rest = [
    { key: "brand", tag: "SKINCARE & BODY CARE", title: "Your beauty, our passion", sub: "Brightening, dark-spot and barrier-care skincare.", id: "p01", to: href("/shop"), cta: "Shop now" },
    { key: "dark", tag: "DARK-SPOT CARE", title: "Glow without the spots", sub: "Serums and toners for an even, radiant tone.", id: "p20", to: href("/shop", { cat: "Serum & Treatment" }), cta: "See serums" },
    { key: "frag", tag: "FRAGRANCE", title: "Smell as good as you look", sub: "Perfumes, body mists and roll-on oils from ₦1,500.", id: "p12", to: href("/shop", { cat: "Fragrance" }), cta: "Explore scents" },
  ];
  const rnd = seeded(hour);
  rest.sort(() => rnd() - 0.5);
  const slides = [
    { key: "wholesale", tag: "WHOLESALE", title: "Buying in bulk?", sub: "Message us for wholesale prices and custom orders.", id: "p36", wa: waLink("Hello Aura Luxe Hub, I'd like wholesale prices."), cta: "Ask on WhatsApp", to: href("/shop") },
    ...rest,
  ];
  try { localStorage.setItem(SAVED, JSON.stringify({ hour, v: 2, slides })); } catch { /* ignore */ }
  return slides;
}

// Full-bleed looping hero: runs to the very top of the screen, fades into the page at the
// top and bottom (the blend), auto-advances, pauses on touch, runs only while visible.
export default function Carousel({ onAdd }) {
  const [slides] = useState(buildSlides);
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
    const idx = Math.round(v.scrollLeft / w());
    setActive(idx % n);
    resumeAt.current = Date.now() + 1500;
    clearTimeout(settle.current);
    settle.current = setTimeout(() => {
      // reached the clone of the first slide: jump back to the real first slide, no animation
      if (Math.round(v.scrollLeft / w()) === n) {
        v.style.scrollSnapType = "none";
        v.scrollLeft = 0;
        requestAnimationFrame(() => { v.style.scrollSnapType = ""; });
      }
    }, 120);
  };

  const goTo = useCallback((i) => vp.current?.scrollTo({ left: i * w(), behavior: "smooth" }), []);

  useEffect(() => {
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const t = setInterval(() => {
      const v = vp.current;
      if (!v || document.hidden || Date.now() < resumeAt.current) return;
      const r = v.getBoundingClientRect();
      if (r.bottom < 0 || r.top > window.innerHeight) return;
      goTo(Math.round(v.scrollLeft / w()) + 1);
    }, 5000);
    return () => clearInterval(t);
  }, [goTo]);

  return (
    <section aria-label="Highlights" className="relative">
      <div ref={vp} onScroll={onScroll} onTouchStart={() => (resumeAt.current = Date.now() + 4000)}
        className="no-scrollbar flex snap-x snap-mandatory overflow-x-auto" style={{ height: "clamp(320px, 42vh, 420px)" }}>
        {items.map((s, idx) => {
          const p = byId(s.id);
          const clone = idx === n;
          return (
            <div key={idx} aria-hidden={clone} className="relative h-full w-full shrink-0 snap-start overflow-hidden">
              {/* the photo layer carries the blend; the text layer sits above it, unfaded */}
              <a href={s.to} tabIndex={clone ? -1 : 0} aria-label={s.title} className="blend absolute inset-0 block" style={{ background: "var(--accent)" }}>
                <Img id={s.id} alt="" eager={idx === 0} className="h-full w-full" />
                <span className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/15 via-black/35 to-black/65" />
              </a>
              <div className="pointer-events-none absolute inset-x-0 bottom-9 px-4 text-white">
                <span className="mb-2 inline-block rounded bg-badge px-2 py-0.5 text-[10px] font-extrabold tracking-[.09em]">{s.tag}</span>
                <h2 className="max-w-[88%] text-[1.7rem] font-extrabold leading-tight drop-shadow">{s.title}</h2>
                <p className="mt-1 max-w-[82%] text-sm text-white/90 drop-shadow">{s.sub}</p>
                {p && <p className="mt-1 text-[1.35rem] font-extrabold drop-shadow">{naira(p.price)}</p>}
                <div className="pointer-events-auto mt-3 flex flex-wrap gap-2.5">
                  {s.wa ? (
                    <a href={s.wa} target="_blank" rel="noreferrer" tabIndex={clone ? -1 : 0} className="btn btn-ok !min-h-11 !px-5 !text-sm">{s.cta}</a>
                  ) : (
                    <a href={s.to} tabIndex={clone ? -1 : 0} className="btn btn-primary !min-h-11 !px-5 !text-sm">{s.cta}</a>
                  )}
                  {p && (
                    <button tabIndex={clone ? -1 : 0} onClick={() => onAdd({ id: p.id, name: p.name, size: p.size, price: p.price, variant: p.variants[0] || "", image: p.image })}
                      className="btn !min-h-11 !px-4 !text-sm border-[1.5px] border-white/80 text-white"><CartIcon className="h-4 w-4" /> Add to cart</button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
      {/* small flat progress marks */}
      <div className="pointer-events-none absolute inset-x-0 bottom-3 flex justify-center gap-1.5">
        {slides.map((s, i) => <span key={s.key} className={`h-[3px] rounded-full transition-all duration-300 ${i === active ? "w-5 bg-ink" : "w-2 bg-ink/25"}`} />)}
      </div>
    </section>
  );
}

import { useEffect, useLayoutEffect, useRef, useState, useCallback } from "react";
import Img from "./Img.jsx";
import { naira, waLink } from "../lib/whatsapp.js";
import { href } from "../lib/router.js";
import { products } from "../data/products.js";
import { CartIcon } from "./Icons.jsx";
import { isAndroid, setStatusColor, topColor, mix, rgbHex } from "../lib/statusbar.js";

const SAVED = "lv-hero-saved-v3";
const REFRESH_MS = 10 * 60 * 1000; // new random products every 10 minutes
const byId = (id) => products.find((p) => p.id === id);
const safeId = (id) => (byId(id) ? id : products[0]?.id || id);

function seeded(seed) {
  let a = seed >>> 0;
  return () => { a = (a * 1664525 + 1013904223) % 4294967296; return a / 4294967296; };
}

const TAGS = ["TRENDING NOW", "PICKED FOR YOU", "NEW", "BEST SELLER", "GLOW PICK"];

// Wholesale first, then the brand slide, then a random set of products. The set changes every
// 10 minutes (seeded by the time window) and is saved so the carousel paints instantly next time.
function buildSlides() {
  const bucket = Math.floor(Date.now() / REFRESH_MS);
  try {
    const raw = JSON.parse(localStorage.getItem(SAVED) || "null");
    if (raw && raw.bucket === bucket && raw.slides.every((x) => byId(x.id))) return raw.slides;
  } catch { /* ignore */ }
  const rnd = seeded(bucket * 2654435761);
  const pool = [...products].sort(() => rnd() - 0.5).slice(0, 5);
  const slides = [
    { key: "wholesale", kind: "info", tag: "WHOLESALE", title: "Buying in bulk?", sub: "Message us for wholesale prices and custom orders.", id: "p36", wa: waLink("Hello Aura Luxe Hub, I'd like wholesale prices."), cta: "Ask on WhatsApp", to: href("/shop") },
    { key: "brand", kind: "info", tag: "SKINCARE & BODY CARE", title: "Your beauty, our passion", sub: "Brightening, dark-spot and barrier-care skincare.", id: "p01", to: href("/shop"), cta: "Shop now" },
    ...pool.map((p, i) => ({ key: p.id, kind: "product", tag: TAGS[i % TAGS.length], title: p.name, sub: p.size || p.category, id: p.id, to: href(`/product/${p.id}`) })),
  ];
  try { localStorage.setItem(SAVED, JSON.stringify({ bucket, slides })); } catch { /* ignore */ }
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

  const w = () => vp.current?.clientWidth || 1;

  useLayoutEffect(() => { if (vp.current) vp.current.scrollLeft = 0; }, []);

  const onScroll = () => {
    const v = vp.current;
    if (!v) return;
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

  // Android: the status bar follows the carousel continuously. Every slide's top-edge colour is sampled once,
  // then on every frame of the swipe the status bar gets the blend of the two slides on screen, in proportion to
  // how far the carousel has moved. So the bar and the photo change together, not one after the other.
  const [tops, setTops] = useState([]);
  const topsRef = useRef([]);

  const sampleAll = useCallback(() => {
    const v = vp.current;
    if (!v || !isAndroid()) return;
    let changed = false;
    for (let i = 0; i < n; i++) {
      if (topsRef.current[i]) continue;
      const img = v.children[i]?.querySelector("img");
      if (img && img.complete && img.naturalWidth) {
        const c = topColor(img, v.clientWidth, v.clientHeight);
        if (c) { topsRef.current[i] = c; changed = true; }
      }
    }
    if (changed) setTops([...topsRef.current]);
  }, [n]);

  const frame = useRef(0);
  const paintStatus = useCallback(() => {
    if (!isAndroid()) return;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      const v = vp.current;
      if (!v) return;
      const col = topsRef.current;
      if (window.scrollY > 120 || !col.length) { setStatusColor(null); return; }
      const pos = v.scrollLeft / w();
      const i0 = Math.floor(pos), t = pos - i0;
      const a = col[i0 % n] || col[(i0 + 1) % n];
      const b = col[(i0 + 1) % n] || a;
      if (!a) { setStatusColor(null); return; }
      setStatusColor(mix(a, b, t));
    });
  }, [n]);

  useEffect(() => {
    if (!isAndroid()) return;
    const v = vp.current;
    const tick = () => { sampleAll(); paintStatus(); };
    tick();
    const timers = [200, 600, 1500, 3500].map((ms) => setTimeout(tick, ms)); // photos finish loading at different times
    window.addEventListener("scroll", paintStatus, { passive: true });
    v.addEventListener("scroll", paintStatus, { passive: true });
    v.addEventListener("load", tick, true);
    const mo = new MutationObserver(paintStatus); // theme switched
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => {
      timers.forEach(clearTimeout);
      cancelAnimationFrame(frame.current);
      window.removeEventListener("scroll", paintStatus);
      v.removeEventListener("scroll", paintStatus);
      v.removeEventListener("load", tick, true);
      mo.disconnect();
      setStatusColor(null);
    };
  }, [paintStatus, sampleAll]);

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
              <a href={s.to} tabIndex={clone ? -1 : 0} aria-label={s.title} className="blend hero-photo absolute inset-0 block" style={{ background: "var(--accent)" }}>
                <Img id={safeId(s.id)} alt="" eager live className="h-full w-full" />
                <span className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-b from-black/15 via-black/35 to-black/65" />
              </a>
              <span aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: "linear-gradient(to bottom, rgba(0,0,0,0) 22%, rgba(0,0,0,.46) 62%, rgba(0,0,0,0) 100%)" }} />
              <span aria-hidden="true" className="hero-top-fade" style={tops[idx % n] ? { background: `linear-gradient(${rgbHex(tops[idx % n])}, transparent)` } : undefined} />
              <div className="pointer-events-none absolute inset-x-0 bottom-9 px-4 text-white">
                <span className="mb-2 inline-block rounded bg-badge px-2 py-0.5 text-[10px] font-extrabold tracking-[.09em]">{s.tag}</span>
                <h2 className="line-clamp-2 max-w-[88%] text-[1.6rem] font-extrabold leading-tight drop-shadow">{s.title}</h2>
                <p className="mt-1 max-w-[82%] text-sm text-white/90 drop-shadow">{s.sub}</p>
                {p && s.kind === "product" && <p className="mt-1 text-[1.35rem] font-extrabold drop-shadow">{naira(p.price)}</p>}
                <div className="pointer-events-auto mt-3 flex flex-wrap gap-2.5">
                  {s.wa ? (
                    <a href={s.wa} target="_blank" rel="noreferrer" tabIndex={clone ? -1 : 0} className="btn btn-ok !min-h-11 !px-5 !text-sm">{s.cta}</a>
                  ) : s.kind === "info" ? (
                    <a href={s.to} tabIndex={clone ? -1 : 0} className="btn btn-primary !min-h-11 !px-5 !text-sm">{s.cta}</a>
                  ) : null}
                  {p && s.kind === "product" && (
                    <button tabIndex={clone ? -1 : 0} onClick={() => onAdd({ id: p.id, name: p.name, size: p.size, price: p.price, variant: p.variants[0] || "", image: p.image })}
                      className="btn btn-primary !min-h-11 !px-5 !text-sm"><CartIcon className="h-4 w-4" /> Add to cart</button>
                  )}
                  {p && s.kind === "product" && (
                    <a href={s.to} tabIndex={clone ? -1 : 0} className="btn !min-h-11 !px-5 !text-sm border-[1.5px] border-white/90 bg-black/45 text-white">View</a>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

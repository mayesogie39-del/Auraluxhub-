import { useEffect, useRef } from "react";
import Img from "./Img.jsx";
import { ArrowIcon } from "./Icons.jsx";

// One sideways carousel of promo cards. Auto-advances, loops endlessly, swipe any time.
// No dots or lines: the next card peeking in shows there is more.
export default function PromoCarousel({ slides, interval = 5500 }) {
  const n = slides.length;
  const items = [...slides, slides[0]];
  const vp = useRef(null);
  const resumeAt = useRef(0);
  const settle = useRef(null);

  const step = () => {
    const v = vp.current;
    return v && v.children[1] ? v.children[1].offsetLeft - v.children[0].offsetLeft : 1;
  };

  const onScroll = () => {
    const v = vp.current;
    if (!v) return;
    resumeAt.current = Date.now() + 1500;
    clearTimeout(settle.current);
    settle.current = setTimeout(() => {
      if (Math.round(v.scrollLeft / step()) >= n) {
        v.style.scrollSnapType = "none";
        v.scrollLeft = 0;
        requestAnimationFrame(() => { v.style.scrollSnapType = ""; });
      }
    }, 120);
  };

  useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => {
      const v = vp.current;
      if (!v || document.hidden || Date.now() < resumeAt.current) return;
      const r = v.getBoundingClientRect();
      if (r.bottom < 0 || r.top > window.innerHeight) return;
      v.scrollTo({ left: (Math.round(v.scrollLeft / step()) + 1) * step(), behavior: "smooth" });
    }, interval);
    return () => clearInterval(t);
  }, [interval]);

  return (
    <section aria-label="Offers" className="py-4">
      <div ref={vp} onScroll={onScroll} onTouchStart={() => (resumeAt.current = Date.now() + 4000)}
        className="no-scrollbar flex snap-x snap-mandatory scroll-pl-4 gap-3 overflow-x-auto pl-4 pr-4">
        {items.map((s, i) => {
          const clone = i === n;
          return (
            <a key={i} href={s.to} aria-hidden={clone} tabIndex={clone ? -1 : 0}
              target={s.external ? "_blank" : undefined} rel={s.external ? "noreferrer" : undefined}
              className="relative block h-[9.5rem] w-[86%] shrink-0 snap-start overflow-hidden rounded-[18px]" style={{ background: "var(--accent)" }}>
              <Img id={s.id} alt="" className="absolute inset-0 h-full w-full" />
              <span className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-black/10" />
              <span className="absolute inset-x-4 bottom-3 text-white">
                <span className="mb-1 inline-block rounded bg-badge px-2 py-0.5 text-[10px] font-extrabold tracking-[.09em]">{s.tag}</span>
                <span className="block text-lg font-extrabold leading-tight">{s.title}</span>
                <span className={`btn mt-2 !min-h-9 !px-4 !text-xs ${s.external ? "btn-ok" : "btn-primary"}`}>{s.cta} <ArrowIcon className="h-3.5 w-3.5" /></span>
              </span>
            </a>
          );
        })}
      </div>
    </section>
  );
}

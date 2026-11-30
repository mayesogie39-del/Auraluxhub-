import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { ArrowIcon } from "./Icons.jsx";

// Seamless looping banner carousel (same approach as Levromart's home): a native
// scroll-snap row with a copy of the last banner before the first and a copy of the
// first after the last, so a banner always peeks in on both sides. It auto-slides,
// swipes with the finger, and the banner in focus is slightly larger and brighter.
export default function Carousel({ slides, interval = 4800 }) {
  const n = slides.length;
  const loop = n > 1;
  const items = loop ? [slides[n - 1], ...slides, slides[0]] : slides;
  const vp = useRef(null);
  const [active, setActive] = useState(0);
  const resumeAt = useRef(0);
  const settle = useRef(null);

  const step = () => {
    const v = vp.current;
    const first = v?.children[0];
    if (!v || !first) return 0;
    const second = v.children[1];
    return second ? second.offsetLeft - first.offsetLeft : first.offsetWidth;
  };

  const slideLeft = (idx) => {
    const v = vp.current;
    const el = v.children[idx];
    return el.offsetLeft - (v.clientWidth - el.offsetWidth) / 2;
  };

  const jump = (idx) => {
    const v = vp.current;
    v.style.scrollSnapType = "none";
    v.scrollLeft = slideLeft(idx);
    requestAnimationFrame(() => { v.style.scrollSnapType = ""; });
  };

  useLayoutEffect(() => { if (loop) jump(1); }, [loop, n]);

  useEffect(() => {
    if (!loop) return;
    const onResize = () => jump(active + 1);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  });

  const onScroll = () => {
    const v = vp.current;
    const s = step();
    if (!v || !s) return;
    const idx = Math.round((v.scrollLeft - slideLeft(0)) / s);
    setActive(loop ? (((idx - 1) % n) + n) % n : 0);
    resumeAt.current = Date.now() + 1800;
    clearTimeout(settle.current);
    settle.current = setTimeout(() => {
      // once motion stops on a copy, hop (invisibly) to the identical real banner
      const i2 = Math.round((v.scrollLeft - slideLeft(0)) / s);
      if (loop && i2 === 0) jump(n);
      else if (loop && i2 === n + 1) jump(1);
    }, 120);
  };

  const goTo = useCallback((idx) => {
    const v = vp.current;
    if (!v) return;
    v.scrollTo({ left: slideLeft(idx), behavior: "smooth" });
  }, []);

  useEffect(() => {
    if (!loop) return;
    const t = setInterval(() => {
      const v = vp.current;
      if (!v || document.hidden || Date.now() < resumeAt.current) return;
      const r = v.getBoundingClientRect();
      if (r.bottom < 0 || r.top > window.innerHeight) return;
      const s = step();
      const idx = Math.round((v.scrollLeft - slideLeft(0)) / s);
      goTo(idx + 1);
    }, interval);
    return () => clearInterval(t);
  }, [loop, interval, goTo]);

  return (
    <section aria-label="Promotions" className="relative">
      <div ref={vp} onScroll={onScroll} onTouchStart={() => (resumeAt.current = Date.now() + 4000)}
        className="no-scrollbar flex snap-x snap-mandatory gap-3 overflow-x-auto px-[8%] py-6 -my-3">
        {items.map((s, idx) => {
          const real = loop ? (((idx - 1) % n) + n) % n : idx;
          const on = real === active;
          return (
            <a key={idx} href={s.href} draggable={false} aria-hidden={loop && (idx === 0 || idx === n + 1)} tabIndex={loop && (idx === 0 || idx === n + 1) ? -1 : 0}
              target={s.external ? "_blank" : undefined} rel={s.external ? "noreferrer" : undefined}
              className={`group relative aspect-[16/10] w-[84%] shrink-0 snap-center overflow-hidden rounded-[26px] bg-gradient-to-br ${s.bg} p-5 text-white shadow-[0_12px_24px_-14px_rgba(58,15,30,.6)] transition-all duration-500 sm:aspect-[21/9] sm:p-8 ${on ? "scale-100 opacity-100" : "scale-[.93] opacity-60"}`}>
              {/* soft light blobs and a slow glass shine sweeping across */}
              <span className="pointer-events-none absolute -right-12 -top-16 h-52 w-52 rounded-full bg-white/10 blur-sm" />
              <span className="pointer-events-none absolute -bottom-20 left-1/3 h-48 w-48 rounded-full bg-white/10" />
              <span className="pointer-events-none absolute inset-y-0 left-0 w-1/4 animate-shine bg-gradient-to-r from-transparent via-white/25 to-transparent" />
              <div className="relative z-10 flex h-full max-w-[56%] flex-col justify-center">
                <span className="mb-2 w-fit rounded-full bg-white/20 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest backdrop-blur sm:text-xs">{s.tag}</span>
                <h3 className="font-display text-lg font-bold leading-tight min-[400px]:text-xl sm:text-4xl">{s.title}</h3>
                <p className="mt-1 hidden text-sm text-white/85 sm:block">{s.text}</p>
                <span className="mt-3 inline-flex w-fit items-center gap-1.5 rounded-full bg-white px-4 py-1.5 text-xs font-bold text-leaf-800 sm:text-sm">
                  {s.cta} <ArrowIcon className="h-3.5 w-3.5" />
                </span>
              </div>
              {s.image && (
                <span className="absolute bottom-4 right-3 z-10 h-[58%] animate-float sm:h-[78%]">
                  <img src={s.image} alt="" draggable={false} loading="lazy" onError={(e) => (e.currentTarget.parentElement.style.display = "none")}
                    className="h-full w-auto rounded-2xl object-cover shadow-2xl ring-4 ring-white/40" />
                  {/* reflection under the product photo */}
                  <img src={s.image} alt="" aria-hidden="true" draggable={false} loading="lazy"
                    className="pointer-events-none absolute left-0 top-[102%] h-full w-full -scale-y-100 rounded-2xl object-cover opacity-25 [mask-image:linear-gradient(to_bottom,transparent_62%,#000)]" />
                </span>
              )}
              {/* bottom blend into the next section */}
              <span className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/20 to-transparent" />
            </a>
          );
        })}
      </div>
      <div className="mt-1 flex justify-center gap-1.5">
        {slides.map((s, idx) => (
          <button key={s.title} onClick={() => goTo(idx + (loop ? 1 : 0))} aria-label={`Go to slide ${idx + 1}`}
            className={`h-2 rounded-full transition-all duration-300 ${idx === active ? "w-6 bg-leaf-600" : "w-2 bg-leaf-200"}`} />
        ))}
      </div>
    </section>
  );
}

import { useCallback, useEffect, useRef, useState } from "react";

// Looping banner carousel like Levromart's home: the next and previous banners
// peek in at the sides, it auto-slides, can be swiped, and has pill dots.
export default function Carousel({ slides, interval = 4500 }) {
  const n = slides.length;
  const [i, setI] = useState(0);
  const [drag, setDrag] = useState(0);
  const startX = useRef(null);
  const paused = useRef(false);

  const go = useCallback((to) => setI(((to % n) + n) % n), [n]);

  useEffect(() => {
    const t = setInterval(() => !paused.current && setI((c) => (c + 1) % n), interval);
    return () => clearInterval(t);
  }, [n, interval]);

  const onStart = (e) => { startX.current = e.touches ? e.touches[0].clientX : e.clientX; paused.current = true; };
  const onMove = (e) => {
    if (startX.current == null) return;
    setDrag((e.touches ? e.touches[0].clientX : e.clientX) - startX.current);
  };
  const onEnd = () => {
    if (startX.current == null) return;
    if (drag < -50) go(i + 1);
    else if (drag > 50) go(i - 1);
    setDrag(0); startX.current = null; paused.current = false;
  };

  // Slide width 84% so ~8% of neighbours show on both sides.
  const W = 84, GAP = 3;
  const offset = 50 - W / 2 - i * (W + GAP);

  return (
    <section aria-label="Promotions" className="relative">
      <div
        className="overflow-hidden py-1 touch-pan-y select-none"
        onTouchStart={onStart} onTouchMove={onMove} onTouchEnd={onEnd}
        onMouseDown={onStart} onMouseMove={onMove} onMouseUp={onEnd} onMouseLeave={onEnd}
      >
        <div
          className="flex"
          style={{
            gap: `${GAP}%`,
            transform: `translateX(calc(${offset}% + ${drag}px))`,
            transition: drag ? "none" : "transform .5s cubic-bezier(.22,.8,.2,1)",
          }}
        >
          {slides.map((s, idx) => (
            <a
              key={s.title}
              href={s.href}
              draggable={false}
              style={{ flex: `0 0 ${W}%` }}
              className={`relative block aspect-[16/9] overflow-hidden rounded-3xl bg-gradient-to-br ${s.bg} p-5 text-white shadow-lg transition duration-500 sm:aspect-[21/9] sm:p-8 ${idx === i ? "scale-100 opacity-100" : "scale-95 opacity-70"}`}
            >
              <div className="relative z-10 flex h-full max-w-[60%] flex-col justify-center">
                <span className="mb-2 w-fit rounded-full bg-white/20 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest backdrop-blur sm:text-xs">{s.tag}</span>
                <h3 className="font-display text-xl font-bold leading-tight sm:text-4xl">{s.title}</h3>
                <p className="mt-1 hidden text-sm text-white/85 sm:block">{s.text}</p>
                <span className="mt-3 w-fit rounded-full bg-white px-4 py-1.5 text-xs font-bold text-slate-900 sm:text-sm">{s.cta}</span>
              </div>
              {s.image && (
                <img src={s.image} alt="" draggable={false} loading="lazy" onError={(e) => (e.currentTarget.style.display = "none")}
                  className="absolute -bottom-2 right-3 h-[88%] w-auto rotate-6 rounded-2xl object-cover shadow-2xl ring-4 ring-white/40" />
              )}
              <span className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10" />
            </a>
          ))}
        </div>
      </div>
      <div className="mt-3 flex justify-center gap-1.5">
        {slides.map((s, idx) => (
          <button key={s.title} onClick={() => go(idx)} aria-label={`Go to slide ${idx + 1}`}
            className={`h-2 rounded-full transition-all ${idx === i ? "w-6 bg-leaf-500" : "w-2 bg-slate-300"}`} />
        ))}
      </div>
    </section>
  );
}

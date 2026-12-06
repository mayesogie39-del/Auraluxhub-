import { useEffect, useRef, useState } from "react";
import { imgSrc, photoVersion } from "../data/products.js";

// Product photo, kept deliberately simple so it works on every phone and browser:
// a plain <img> (no picture/webp tricks). If it fails it retries once with a fresh address
// (covers a cached "not found"), then tries the old address, then shows a tap-to-retry tile.
export default function Img({ id, alt = "", className = "", eager = false, live = false, ...rest }) {
  const s = imgSrc(id);
  const [stage, setStage] = useState(0); // 0 repo copy, 1 repo copy retried, 2 old address, 3 failed
  const [ok, setOk] = useState(false);
  const [tries, setTries] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (el && el.complete && el.naturalWidth > 0) setOk(true);
  });

  const fail = () => {
    if (stage === 0) setTimeout(() => setStage(1), 1200);
    else if (stage === 1) setStage(2);
    else setStage(3);
  };

  const src = stage === 0 ? `${s.jpg}?v=${photoVersion(id)}`
    : stage === 1 ? `${s.jpg}?v=${photoVersion(id)}&r=${Date.now()}`
    : `${s.remote}`;

  if (stage === 3) {
    return (
      <button type="button" onClick={(e) => { e.preventDefault(); e.stopPropagation(); setOk(false); setTries((t) => t + 1); setStage(0); }}
        aria-label="Photo didn't load. Tap to retry" className={`grid place-items-center text-[11px] font-bold text-mute ${className}`}
        style={{ background: "color-mix(in srgb, var(--text) 8%, transparent)" }}>
        Tap to retry
      </button>
    );
  }

  return (
    <span className={`block overflow-hidden ${ok ? "" : live ? "shimmer shimmer-live" : "shimmer"} ${className}`}>
      <img
        ref={ref}
        key={`${stage}-${tries}`}
        src={src}
        alt={alt}
        width="400" height="400"
        loading={eager ? "eager" : "lazy"}
        onLoad={() => setOk(true)}
        onError={fail}
        className="relative z-[1] h-full w-full object-cover"
        {...rest}
      />
    </span>
  );
}

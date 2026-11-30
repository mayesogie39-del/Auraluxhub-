import { useEffect, useRef, useState } from "react";
import { imgSrc, PHOTO_V } from "../data/products.js";

// Product photo. Sources are tried in order: the repo copy (webp, then jpg), then the old address.
// The picture is never hidden while loading (the silver shimmer only sits behind it), so a missed
// "load" signal on some phones can't leave a tile blank. If every source fails, a plain tile shows.
export default function Img({ id, alt = "", className = "", eager = false, live = false, ...rest }) {
  const s = imgSrc(id);
  const [stage, setStage] = useState(0); // 0 webp+jpg, 1 jpg only, 2 old address, 3 failed
  const [ok, setOk] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (el && el.complete && el.naturalWidth > 0) setOk(true);
  });

  const src = stage === 2 ? s.remote : `${s.jpg}?v=${PHOTO_V}`;
  return (
    <span className={`block overflow-hidden ${ok || stage === 3 ? "" : live ? "shimmer shimmer-live" : "shimmer"} ${className}`}
      style={stage === 3 ? { background: "color-mix(in srgb, var(--text) 8%, transparent)" } : undefined}>
      {stage < 3 && (
        <picture>
          {stage === 0 && <source srcSet={`${s.webp}?v=${PHOTO_V}`} type="image/webp" />}
          <img
            ref={ref}
            key={stage}
            src={src}
            alt={alt}
            width="400" height="400"
            loading={eager ? "eager" : "lazy"}
            onLoad={() => setOk(true)}
            onError={() => setStage((v) => v + 1)}
            className="relative z-[1] h-full w-full object-cover"
            {...rest}
          />
        </picture>
      )}
    </span>
  );
}

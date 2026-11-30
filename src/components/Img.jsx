import { useState } from "react";
import { imgSrc } from "../data/products.js";

// Product photo: tries the copy in this repo first (webp then jpg), then the original address.
// Shows a silver shimmer placeholder until loaded, and keeps its shape (no layout shift).
export default function Img({ id, alt = "", className = "", eager = false, ...rest }) {
  const s = imgSrc(id);
  const [stage, setStage] = useState(0); // 0 local, 1 remote, 2 failed
  const [ok, setOk] = useState(false);
  return (
    <span className={`block overflow-hidden ${ok ? "" : "shimmer"} ${className}`}>
      {stage < 2 && (
        <picture>
          {stage === 0 && <source srcSet={s.webp} type="image/webp" />}
          <img
            key={stage}
            src={stage === 0 ? s.jpg : s.remote}
            alt={alt}
            width="400" height="400"
            loading={eager ? "eager" : "lazy"}
            decoding="async"
            onLoad={() => setOk(true)}
            onError={() => setStage((v) => v + 1)}
            className={`h-full w-full object-cover transition-opacity duration-200 ${ok ? "opacity-100" : "opacity-0"}`}
            {...rest}
          />
        </picture>
      )}
    </span>
  );
}

import { useEffect, useState } from "react";

// Reports scroll direction for the bars: hide on scroll down past 60px, show on scroll up by 6px.
export default function useScroll() {
  const [s, setS] = useState({ hidden: false, solid: false });
  useEffect(() => {
    let last = window.scrollY;
    let ticking = false;
    const on = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        setS((cur) => {
          let hidden = cur.hidden;
          if (y > last + 6 && y > 60) hidden = true;
          else if (y < last - 6 || y < 60) hidden = false;
          const solid = y > 240;
          return hidden === cur.hidden && solid === cur.solid ? cur : { hidden, solid };
        });
        last = y;
        ticking = false;
      });
    };
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return s;
}

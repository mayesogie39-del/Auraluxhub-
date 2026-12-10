import { href } from "../lib/router.js";
import { ArrowIcon } from "./Icons.jsx";

export default function PromoBanner() {
  return (
    <section className="px-4 py-2">
      <a href={href("/shop")} className="relative flex h-[5.4rem] items-center overflow-hidden rounded-2xl bg-brand text-white" style={{ background: "#7d0b2d" }}>
        <img src="ui/promo-bottles.jpg" alt="" width="224" height="122" loading="lazy" className="h-full w-[6.6rem] shrink-0 max-w-none object-cover object-left [mask-image:linear-gradient(90deg,#000_70%,transparent)] [-webkit-mask-image:linear-gradient(90deg,#000_70%,transparent)]" />
        <span className="min-w-0 flex-1 whitespace-nowrap pl-0.5 pr-1 text-[11.5px] font-semibold leading-snug">
          Your Skincare<br />Glow-Up Starts Here!
          <svg viewBox="0 0 120 6" className="mt-0.5 h-1.5 w-20" aria-hidden="true"><path d="M2 4c30-3 70-3 116-1" fill="none" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" /></svg>
        </span>
        <span className="mr-2.5 inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-xl bg-white px-2.5 py-2 text-[10.5px] font-semibold text-brand">Shop the Glow <ArrowIcon className="h-3 w-3" /></span>
      </a>
    </section>
  );
}

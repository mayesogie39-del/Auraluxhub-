import Logo from "./Logo.jsx";
import { CartIcon, SearchIcon } from "./Icons.jsx";
import { href } from "../lib/router.js";

export default function Header({ count }) {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/70 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
        <a href={href("/")}><Logo /></a>
        <nav className="hidden items-center gap-7 text-sm font-semibold text-slate-600 md:flex">
          <a href={href("/")} className="hover:text-leaf-600">Home</a>
          <a href={href("/shop")} className="hover:text-leaf-600">Shop</a>
          <a href={href("/reviews")} className="hover:text-leaf-600">Reviews</a>
          <a href={href("/contact")} className="hover:text-leaf-600">Contact</a>
        </nav>
        <div className="flex items-center gap-2">
          <a href={href("/shop", { focus: "search" })} aria-label="Search" className="grid h-10 w-10 place-items-center rounded-full bg-slate-100 text-slate-700 hover:bg-leaf-50">
            <SearchIcon className="h-5 w-5" />
          </a>
          <a href={href("/cart")} aria-label="Cart" className="relative grid h-10 w-10 place-items-center rounded-full bg-leaf-500 text-white hover:bg-leaf-600">
            <CartIcon className="h-5 w-5" />
            {count > 0 && <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-brand-600 px-1 text-[11px] font-bold text-white ring-2 ring-white">{count}</span>}
          </a>
        </div>
      </div>
    </header>
  );
}

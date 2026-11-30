import Logo from "./Logo.jsx";
import { BackIcon, ShareIcon, CartIcon, SearchIcon, SunIcon, MoonIcon, ContrastIcon } from "./Icons.jsx";
import { href } from "../lib/router.js";
import { resolve } from "../lib/theme.js";

const NEXT = { auto: "light", light: "dark", dark: "black", black: "auto" };

export default function TopBar({ path, scroll, count, theme, setTheme }) {
  const isProduct = path.startsWith("/product/");
  const float = path === "/" || isProduct;
  const ThemeIcon = theme === "auto" ? ContrastIcon : resolve(theme) === "light" ? SunIcon : MoonIcon;

  const share = async () => {
    const data = { title: document.title, url: window.location.href };
    try { if (navigator.share) await navigator.share(data); else await navigator.clipboard.writeText(data.url); } catch { /* cancelled */ }
  };

  return (
    <header className={`tb fixed inset-x-0 top-0 z-40 ${float ? "float" : "solid"} ${scroll.solid ? "solid" : ""} ${scroll.hidden ? "-translate-y-[115%]" : ""}`}>
      <div className="mx-auto flex max-w-3xl items-center gap-2.5 px-3 py-2.5">
        {isProduct ? (
          <>
            <a href={href("/shop")} onClick={(e) => { if (window.history.length > 1) { e.preventDefault(); window.history.back(); } }} aria-label="Back" className="tb-btn grid h-10 w-10 place-items-center rounded-full"><BackIcon className="h-5 w-5" /></a>
            <span className="flex-1" />
            <button onClick={share} aria-label="Share" className="tb-btn grid h-10 w-10 place-items-center rounded-full"><ShareIcon className="h-5 w-5" /></button>
          </>
        ) : (
          <>
            <a href={href("/")} aria-label="Aura Luxe Hub home"><Logo size={40} /></a>
            {path === "/shop" ? <span className="flex-1" /> : (
              <a href={href("/shop", { focus: "search" })} className="tb-pill flex h-10 flex-1 items-center gap-2 rounded-full px-4 text-sm">
                <SearchIcon className="h-4 w-4 opacity-70" /> <span className="opacity-70">Search products</span>
              </a>
            )}
            <button onClick={() => setTheme(NEXT[theme])} aria-label={`Theme: ${theme}. Tap to change`} className="tb-btn grid h-10 w-10 place-items-center rounded-full"><ThemeIcon className="h-5 w-5" /></button>
          </>
        )}
        <a href={href("/cart")} aria-label="Cart" className="tb-btn relative grid h-10 w-10 place-items-center rounded-full">
          <CartIcon className="h-5 w-5" />
          {count > 0 && <span className="absolute -right-1 -top-1 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-badge px-1 text-[10px] font-extrabold text-white">{count}</span>}
        </a>
      </div>
    </header>
  );
}

import { HomeIcon, GridIcon, CartIcon, ChatIcon } from "./Icons.jsx";
import { href } from "../lib/router.js";

const tabs = [
  { path: "/", label: "Home", Icon: HomeIcon },
  { path: "/shop", label: "Shop", Icon: GridIcon },
  { path: "/cart", label: "Cart", Icon: CartIcon },
  { path: "/contact", label: "Contact", Icon: ChatIcon },
];

export default function BottomNav({ path, count }) {
  const active = (p) => (p === "/" ? path === "/" : path.startsWith(p));
  return (
    <nav className="fixed inset-x-0 bottom-0 z-30 border-t border-slate-200 bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden">
      <ul className="mx-auto grid max-w-md grid-cols-4">
        {tabs.map(({ path: p, label, Icon }) => (
          <li key={p}>
            <a href={href(p)} className={`relative flex flex-col items-center gap-0.5 py-2.5 text-[11px] font-semibold ${active(p) ? "text-leaf-600" : "text-slate-500"}`}>
              <span className={`relative grid h-8 w-14 place-items-center rounded-full transition ${active(p) ? "bg-leaf-100" : ""}`}>
                <Icon className="h-5 w-5" />
                {p === "/cart" && count > 0 && <span className="absolute right-2 top-0 grid h-4 min-w-4 place-items-center rounded-full bg-brand-600 px-1 text-[10px] font-bold text-white">{count}</span>}
              </span>
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

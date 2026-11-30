import { HomeIcon, GridIcon, CartIcon, AuraIcon, ChatIcon } from "./Icons.jsx";
import { href } from "../lib/router.js";

const tabs = [
  { path: "/", label: "Home", Icon: HomeIcon },
  { path: "/shop", label: "Shop", Icon: GridIcon },
  { path: "/cart", label: "Cart", Icon: CartIcon },
  { path: "/aura", label: "Aura", Icon: AuraIcon },
  { path: "/contact", label: "Contact", Icon: ChatIcon },
];

function indexOf(path) {
  if (path === "/") return 0;
  if (path.startsWith("/shop") || path.startsWith("/product")) return 1;
  if (path === "/cart") return 2;
  if (path === "/aura") return 3;
  if (path === "/contact" || path === "/reviews") return 4;
  return -1;
}

export default function BottomNav({ path, count, hidden }) {
  const i = indexOf(path);
  return (
    <nav aria-label="Main" style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-line bg-page transition-transform duration-200 ${hidden ? "translate-y-full" : ""}`}>
      <div className="relative mx-auto grid max-w-3xl grid-cols-5" style={{ height: "var(--nav-h)" }}>
        <span aria-hidden="true" className="absolute -top-px left-0 h-[3px] w-1/5 transition-transform duration-300"
          style={{ transform: `translateX(${Math.max(i, 0) * 100}%)`, opacity: i < 0 ? 0 : 1 }}>
          <span className="mx-auto block h-full w-10 rounded-b-full" style={{ background: "var(--accent)" }} />
        </span>
        {tabs.map(({ path: p, label, Icon }, idx) => (
          <a key={p} href={href(p)} aria-current={i === idx ? "page" : undefined}
            className={`flex flex-col items-center justify-center gap-1 text-[11px] font-semibold ${i === idx ? "text-accent" : "text-ink"}`}>
            <span className="relative">
              <Icon className="h-[22px] w-[22px]" />
              {p === "/cart" && count > 0 && <span className="absolute -right-2.5 -top-2 grid h-4 min-w-4 place-items-center rounded-full bg-badge px-1 text-[10px] font-extrabold text-white">{count}</span>}
            </span>
            {label}
          </a>
        ))}
      </div>
    </nav>
  );
}

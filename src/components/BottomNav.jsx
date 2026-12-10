import { HomeIcon, GridIcon, HeartIcon, UserIcon, ChatIcon } from "./Icons.jsx";
import { href } from "../lib/router.js";

const tabs = [
  { path: "/", label: "Home", Icon: HomeIcon },
  { path: "/shop", label: "Shop", Icon: GridIcon },
  { path: "/wishlist", label: "Wishlist", Icon: HeartIcon },
  { path: "/account", label: "Account", Icon: UserIcon },
  { path: "/aura", label: "Chat Us", Icon: ChatIcon },
];

function indexOf(path) {
  if (path === "/") return 0;
  if (path.startsWith("/shop") || path.startsWith("/product") || path === "/cart") return 1;
  if (path === "/wishlist") return 2;
  if (path === "/account" || path === "/contact" || path === "/reviews") return 3;
  if (path === "/aura") return 4;
  return -1;
}

export default function BottomNav({ path }) {
  const i = indexOf(path);
  return (
    <nav aria-label="Main" style={{ paddingBottom: "env(safe-area-inset-bottom, 0px)" }} className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white">
      <div className="mx-auto grid max-w-3xl grid-cols-5" style={{ height: "var(--nav-h)" }}>
        {tabs.map(({ path: p, label, Icon }, idx) => {
          const on = i === idx;
          return (
            <a key={p} href={href(p)} aria-current={on ? "page" : undefined} className={`relative flex flex-col items-center justify-center gap-1 text-[11.5px] ${on ? "font-bold text-brand" : "font-medium text-ink"}`}>
              <Icon className="h-[25px] w-[25px]" strokeWidth={on ? 1.9 : 1.6} fill={on && p === "/" ? "currentColor" : "none"} />
              {label}
              {on && <span className="absolute inset-x-3 bottom-0 h-[3px] rounded-full bg-brand" />}
            </a>
          );
        })}
      </div>
    </nav>
  );
}

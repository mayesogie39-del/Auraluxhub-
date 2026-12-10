import { useEffect, useState } from "react";
import Logo from "./Logo.jsx";
import { TruckIcon, ChevronIcon, SearchIcon, CartIcon, MenuIcon, CloseIcon, HomeIcon, GridIcon, HeartIcon, AuraIcon, UserIcon, DownloadIcon } from "./Icons.jsx";
import { href } from "../lib/router.js";
import { useInstall } from "../lib/install.js";

// A burgundy strip that always sits behind the phone's status bar (clock, battery), so it reads as one piece with the page.
export function SafeStrip() {
  return <div aria-hidden="true" className="fixed inset-x-0 top-0 z-[80] bg-brand" style={{ height: "env(safe-area-inset-top, 0px)" }} />;
}

export function AnnouncementBar() {
  return (
    <div className="bg-brand text-white" style={{ paddingTop: "env(safe-area-inset-top, 0px)" }}>
      <a href={href("/aura")} className="flex items-center justify-center gap-2.5 px-3 py-2.5 text-[12px] font-medium">
        <TruckIcon className="h-[18px] w-[18px]" strokeWidth={1.8} />
        <span>Nationwide Delivery</span>
        <span className="opacity-60">|</span>
        <span>Consult a Skincare Expert</span>
        <ChevronIcon className="h-4 w-4" />
      </a>
    </div>
  );
}

export function Header({ count, wishCount, onMenu }) {
  return (
    <header className="sticky z-40 border-b border-line bg-white" style={{ top: "env(safe-area-inset-top, 0px)" }}>
      <div className="mx-auto flex max-w-3xl items-center justify-between gap-3 px-4 py-2.5">
        <a href={href("/")} aria-label="Aura Luxe Hub home"><Logo /></a>
        <div className="flex items-center gap-4 text-ink">
          <a href={href("/shop", { focus: "search" })} aria-label="Search" className="grid h-9 w-7 place-items-center"><SearchIcon className="h-[23px] w-[23px]" strokeWidth={1.7} /></a>
          <a href={href("/cart")} aria-label={`Cart, ${count} items`} className="relative grid h-9 w-8 place-items-center">
            <CartIcon className="h-[24px] w-[24px]" strokeWidth={1.7} />
            <span className="absolute -right-0.5 top-0 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-brand px-1 text-[10px] font-bold text-white">{count}</span>
          </a>
          <button onClick={onMenu} aria-label="Menu" className="grid h-9 w-7 place-items-center"><MenuIcon className="h-[26px] w-[26px]" strokeWidth={1.7} /></button>
        </div>
      </div>
    </header>
  );
}

export function MenuSheet({ open, onClose }) {
  const inst = useInstall();
  useEffect(() => {
    const k = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [onClose]);
  const items = [
    ["/", "Home", HomeIcon], ["/shop", "Shop all products", GridIcon], ["/wishlist", "Wishlist", HeartIcon],
    ["/cart", "My cart", CartIcon], ["/aura", "Chat with Aura (skincare guide)", AuraIcon], ["/account", "Account & contact", UserIcon],
  ];
  return (
    <div className={`fixed inset-0 z-[90] ${open ? "" : "pointer-events-none"}`} aria-hidden={!open}>
      <div onClick={onClose} className={`absolute inset-0 bg-black/40 transition-opacity duration-200 ${open ? "opacity-100" : "opacity-0"}`} />
      <aside className={`absolute right-0 top-0 flex h-full w-[82%] max-w-xs flex-col bg-white transition-transform duration-250 ${open ? "translate-x-0" : "translate-x-full"}`}
        style={{ paddingTop: "env(safe-area-inset-top, 0px)" }}>
        <div className="flex items-center justify-between bg-brand px-4 py-3.5 text-white">
          <span className="font-display text-lg font-semibold">Aura Luxe Hub</span>
          <button onClick={onClose} aria-label="Close menu" className="grid h-9 w-9 place-items-center"><CloseIcon className="h-5 w-5" /></button>
        </div>
        <nav className="flex-1 overflow-y-auto px-2 py-2">
          {items.map(([p, label, Icon]) => (
            <a key={p} href={href(p)} onClick={onClose} className="flex items-center gap-3.5 rounded-xl px-3 py-3.5 text-[15px] font-medium active:bg-pink-50"><Icon className="h-5 w-5 text-brand" />{label}</a>
          ))}
          {!inst.installed && (inst.canPrompt || inst.ios) && (
            <button onClick={() => { onClose(); inst.canPrompt ? inst.prompt() : window.alert("Tap the Share button in Safari, then choose Add to Home Screen."); }}
              className="flex w-full items-center gap-3.5 rounded-xl px-3 py-3.5 text-left text-[15px] font-medium active:bg-pink-50"><DownloadIcon className="h-5 w-5 text-brand" />Install the app</button>
          )}
        </nav>
        <p className="px-5 pb-6 text-xs text-mute">Skincare • Beauty • You</p>
      </aside>
    </div>
  );
}

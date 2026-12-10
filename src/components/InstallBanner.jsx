import { useEffect, useState } from "react";
import { useInstall } from "../lib/install.js";
import { CloseIcon, ShareIcon, PlusIcon } from "./Icons.jsx";

const KEY = "aura-install-dismissed";
const DAYS = 7;

// Install pop-up like Levromart's: a flat bar above the bottom navigation with the app icon.
export default function InstallBanner({ navHidden }) {
  const { canPrompt, ios, installed, prompt } = useInstall();
  const [show, setShow] = useState(false);
  const [help, setHelp] = useState(false);

  useEffect(() => {
    if (installed) return;
    let dismissed = false;
    try { const t = Number(localStorage.getItem(KEY) || 0); dismissed = t && Date.now() - t < DAYS * 864e5; } catch { /* ignore */ }
    if (dismissed || !(canPrompt || ios)) { setShow(false); return; }
    const t = setTimeout(() => setShow(true), 3500);
    return () => clearTimeout(t);
  }, [canPrompt, ios, installed]);

  useEffect(() => {
    document.documentElement.classList.toggle("has-banner", show);
    return () => document.documentElement.classList.remove("has-banner");
  }, [show]);

  const close = () => { setShow(false); setHelp(false); try { localStorage.setItem(KEY, String(Date.now())); } catch { /* ignore */ } };
  if (!show) return null;

  return (
    <div role="dialog" aria-label="Install Aura Luxe Hub" className="dock fixed inset-x-0 z-50 border-t border-line bg-page px-4 py-3">
      <div className="mx-auto flex max-w-3xl items-center gap-3">
        <img src="icons/aura-192.png" alt="" width="44" height="44" className="h-11 w-11 shrink-0 rounded-[22%]" />
        <div className="min-w-0 flex-1">
          <p className="text-sm font-extrabold leading-tight">Install Aura Luxe Hub</p>
          <p className="text-xs text-mute">{help ? "Tap Share, then Add to Home Screen" : "Faster, full screen, works offline"}</p>
        </div>
        {canPrompt ? (
          <button onClick={async () => { const ok = await prompt(); if (ok) setShow(false); }} className="btn btn-primary !min-h-10 !px-5 !text-sm">Install</button>
        ) : help ? (
          <span className="flex items-center gap-1 text-mute" aria-hidden="true"><ShareIcon className="h-5 w-5" /><PlusIcon className="h-4 w-4" /></span>
        ) : (
          <button onClick={() => setHelp(true)} className="btn btn-primary !min-h-10 !px-5 !text-sm">How</button>
        )}
        <button onClick={close} aria-label="Not now" className="grid h-9 w-9 shrink-0 place-items-center text-mute"><CloseIcon className="h-5 w-5" /></button>
      </div>
    </div>
  );
}

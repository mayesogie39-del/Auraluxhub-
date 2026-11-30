import { useEffect, useRef, useState } from "react";
import { reply, STARTERS } from "../lib/skinAdvisor.js";
import { naira, waLink } from "../lib/whatsapp.js";
import { href } from "../lib/router.js";
import { SparklesIcon, CloseIcon, ArrowIcon, PlusIcon, CheckIcon, ChatIcon } from "./Icons.jsx";

const WELCOME = { from: "bot", text: "Hi, I'm Aura, your skincare guide. Tell me about your skin and I'll recommend products from our shop.", products: [] };

function MiniProduct({ p, onAdd }) {
  const [done, setDone] = useState(false);
  return (
    <div className="flex w-56 shrink-0 gap-2 rounded-2xl bg-white p-2 shadow-sm ring-1 ring-slate-200">
      <a href={href(`/product/${p.id}`)} className="h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-leaf-50">
        <img src={p.image} alt="" loading="lazy" className="h-full w-full object-cover" onError={(e) => (e.currentTarget.style.visibility = "hidden")} />
      </a>
      <div className="flex min-w-0 flex-1 flex-col justify-between">
        <a href={href(`/product/${p.id}`)} className="line-clamp-2 text-xs font-semibold leading-snug text-slate-900">{p.name}</a>
        <div className="flex items-center justify-between">
          <span className="text-xs font-extrabold text-leaf-700">{naira(p.price)}</span>
          <button onClick={() => { onAdd({ id: p.id, name: p.name, size: p.size, price: p.price, variant: p.variants[0] || "", image: p.image }); setDone(true); setTimeout(() => setDone(false), 1100); }}
            aria-label={`Add ${p.name} to cart`} className="grid h-6 w-6 place-items-center rounded-lg bg-leaf-500 text-white">
            {done ? <CheckIcon className="h-3.5 w-3.5" /> : <PlusIcon className="h-3.5 w-3.5" />}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function SkinBot({ onAdd }) {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState([WELCOME]);
  const [text, setText] = useState("");
  const [typing, setTyping] = useState(false);
  const end = useRef(null);

  useEffect(() => { end.current?.scrollIntoView({ behavior: "smooth", block: "end" }); }, [msgs, typing, open]);
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const send = (value) => {
    const q = (value ?? text).trim();
    if (!q || typing) return;
    setMsgs((m) => [...m, { from: "me", text: q }]);
    setText("");
    setTyping(true);
    const r = reply(q);
    setTimeout(() => {
      setMsgs((m) => [...m, { from: "bot", ...r }]);
      setTyping(false);
    }, 650);
  };

  return (
    <>
      <button onClick={() => setOpen(true)} aria-label="Ask Aura, the skincare guide"
        className={`fixed bottom-24 right-4 z-30 flex items-center gap-2 rounded-full bg-leaf-600 py-3 pl-4 pr-5 text-sm font-semibold text-white shadow-xl shadow-leaf-900/30 transition hover:bg-leaf-700 md:bottom-6 ${open ? "pointer-events-none scale-90 opacity-0" : "opacity-100"}`}>
        <span className="relative grid h-6 w-6 place-items-center"><SparklesIcon className="h-5 w-5" /><span className="absolute -right-0.5 -top-0.5 h-2 w-2 animate-pulse rounded-full bg-white" /></span>
        Ask Aura
      </button>

      <div className={`fixed inset-0 z-50 ${open ? "" : "pointer-events-none"}`} aria-hidden={!open}>
        <div onClick={() => setOpen(false)} className={`absolute inset-0 bg-slate-900/40 transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0"}`} />
        <section role="dialog" aria-label="Aura skincare guide"
          className={`absolute inset-x-0 bottom-0 flex h-[82vh] max-h-[640px] flex-col overflow-hidden rounded-t-[28px] bg-page shadow-2xl transition-transform duration-300 ease-out md:inset-x-auto md:bottom-6 md:right-6 md:w-[400px] md:rounded-[28px] ${open ? "translate-y-0" : "translate-y-full"}`}>
          <header className="flex items-center gap-3 bg-gradient-to-r from-leaf-700 to-leaf-900 px-4 py-3.5 text-white">
            <span className="grid h-10 w-10 place-items-center rounded-2xl bg-white/15"><SparklesIcon className="h-5 w-5" /></span>
            <div className="flex-1">
              <p className="font-display text-lg font-bold leading-none">Aura</p>
              <p className="mt-0.5 text-xs text-white/75">Skincare guide · picks from our shop</p>
            </div>
            <button onClick={() => setOpen(false)} aria-label="Close chat" className="grid h-9 w-9 place-items-center rounded-full bg-white/15 hover:bg-white/25"><CloseIcon className="h-5 w-5" /></button>
          </header>

          <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
            {msgs.map((m, i) => (
              <div key={i} className={`flex ${m.from === "me" ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-[88%] ${m.from === "me" ? "" : "w-full"}`}>
                  <div className={`whitespace-pre-line rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${m.from === "me" ? "ml-auto w-fit rounded-br-md bg-leaf-600 text-white" : "w-fit rounded-bl-md bg-white text-slate-800 shadow-sm ring-1 ring-slate-200"}`}>{m.text}</div>
                  {m.products?.length > 0 && (
                    <div className="no-scrollbar -mx-1 mt-2 flex gap-2 overflow-x-auto px-1 pb-1">
                      {m.products.map((p) => <MiniProduct key={p.id} p={p} onAdd={onAdd} />)}
                    </div>
                  )}
                  {m.whatsapp && (
                    <a href={waLink("Hello Aura Luxe Hub, I have a question.")} target="_blank" rel="noreferrer"
                      className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-leaf-600 px-4 py-2 text-xs font-semibold text-white"><ChatIcon className="h-4 w-4" /> Message us on WhatsApp</a>
                  )}
                </div>
              </div>
            ))}
            {typing && (
              <div className="flex"><div className="flex gap-1 rounded-2xl rounded-bl-md bg-white px-4 py-3 shadow-sm ring-1 ring-slate-200">
                {[0, 1, 2].map((d) => <span key={d} className="h-2 w-2 animate-bounce rounded-full bg-leaf-500" style={{ animationDelay: `${d * 120}ms` }} />)}
              </div></div>
            )}
            {msgs.length === 1 && (
              <div className="flex flex-wrap gap-2 pt-1">
                {STARTERS.map((s) => (
                  <button key={s} onClick={() => send(s)} className="rounded-full border border-leaf-200 bg-white px-3.5 py-2 text-xs font-semibold text-leaf-700 hover:bg-leaf-50">{s}</button>
                ))}
              </div>
            )}
            <div ref={end} />
          </div>

          <form onSubmit={(e) => { e.preventDefault(); send(); }} className="border-t border-slate-200 bg-white p-3 pb-[max(.75rem,env(safe-area-inset-bottom))]">
            <div className="flex items-center gap-2">
              <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Describe your skin or concern" aria-label="Message Aura"
                className="min-w-0 flex-1 rounded-full border border-slate-200 bg-page px-4 py-3 text-sm focus:border-leaf-500 focus:outline-none" />
              <button aria-label="Send" disabled={!text.trim() || typing} className="grid h-11 w-11 place-items-center rounded-full bg-leaf-600 text-white transition enabled:hover:bg-leaf-700 disabled:opacity-40"><ArrowIcon className="h-5 w-5" /></button>
            </div>
            <p className="mt-2 text-center text-[10px] text-slate-400">General skincare guidance, not medical advice.</p>
          </form>
        </section>
      </div>
    </>
  );
}

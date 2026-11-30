import { useEffect, useRef, useState } from "react";
import { reply, STARTERS } from "../lib/skinAdvisor.js";
import { naira, waLink } from "../lib/whatsapp.js";
import { href } from "../lib/router.js";
import Img from "../components/Img.jsx";
import { SendIcon, PlusIcon, CheckIcon, ChatIcon } from "../components/Icons.jsx";

// The conversation survives moving between pages (kept for this visit).
let store = [{ from: "bot", text: "Hi, I'm Aura, your skincare guide. Tell me about your skin (dark spots, dryness, breakouts, body care) and I'll recommend products from our shop. Add a budget if you like, e.g. \"under ₦10,000\".", products: [] }];

function MiniRow({ p, onAdd }) {
  const [done, setDone] = useState(false);
  return (
    <div className="flex items-center gap-3 py-2">
      <a href={href(`/product/${p.id}`)}><Img id={p.id} alt="" className="h-14 w-14 rounded-2xl" /></a>
      <a href={href(`/product/${p.id}`)} className="min-w-0 flex-1">
        <span className="line-clamp-2 block text-[13px] font-medium leading-snug">{p.name}</span>
        <span className="text-sm font-extrabold">{naira(p.price)}</span>
      </a>
      <button aria-label={`Add ${p.name} to cart`} onClick={() => { onAdd({ id: p.id, name: p.name, size: p.size, price: p.price, variant: p.variants[0] || "", image: p.image }); setDone(true); setTimeout(() => setDone(false), 1100); }}
        className="btn btn-outline !min-h-9 !px-3 !text-xs">{done ? <CheckIcon className="h-4 w-4" /> : <PlusIcon className="h-4 w-4" />} {done ? "Added" : "Add"}</button>
    </div>
  );
}

export default function Aura({ onAdd }) {
  const [msgs, setMsgs] = useState(store);
  const [text, setText] = useState("");
  const [typing, setTyping] = useState(false);
  const end = useRef(null);
  useEffect(() => { store = msgs; }, [msgs]);
  useEffect(() => { end.current?.scrollIntoView({ block: "end" }); }, [msgs, typing]);

  const send = (value) => {
    const q = (value ?? text).trim();
    if (!q || typing) return;
    setMsgs((m) => [...m, { from: "me", text: q }]);
    setText("");
    setTyping(true);
    const r = reply(q);
    setTimeout(() => { setMsgs((m) => [...m, { from: "bot", ...r }]); setTyping(false); }, 600);
  };

  return (
    <div className="px-4" style={{ paddingBottom: "calc(var(--nav-h) + 5.5rem)" }}>
      <h1 className="text-[1.6rem] font-extrabold leading-tight">Aura</h1>
      <p className="text-sm text-mute">Your skincare guide. Picks from our shop.</p>

      <div className="mt-4 space-y-4">
        {msgs.map((m, i) => (
          <div key={i} className={m.from === "me" ? "flex justify-end" : ""}>
            <div className={m.from === "me" ? "max-w-[85%]" : "max-w-full"}>
              <p className={`whitespace-pre-line text-[15px] leading-relaxed ${m.from === "me" ? "rounded-2xl rounded-br-md bg-ink px-4 py-2.5 text-page" : ""}`}>{m.text}</p>
              {m.products?.length > 0 && <div className="mt-1 divide-y divide-line border-y border-line">{m.products.map((p) => <MiniRow key={p.id} p={p} onAdd={onAdd} />)}</div>}
              {m.whatsapp && <a href={waLink("Hello Aura Luxe Hub, I have a question.")} target="_blank" rel="noreferrer" className="btn btn-ok mt-3 !min-h-10 !text-sm"><ChatIcon className="h-4 w-4" /> Message us on WhatsApp</a>}
            </div>
          </div>
        ))}
        {typing && <p className="text-sm text-mute">Aura is typing…</p>}
        {msgs.length === 1 && (
          <div className="flex flex-wrap gap-2">
            {STARTERS.map((s) => <button key={s} onClick={() => send(s)} className="rounded-full border border-line px-3.5 py-2 text-xs font-bold">{s}</button>)}
          </div>
        )}
        <div ref={end} />
      </div>

      <form onSubmit={(e) => { e.preventDefault(); send(); }} className="fixed inset-x-0 z-30 border-t border-line bg-page px-4 pt-3" style={{ bottom: "calc(var(--nav-h) + env(safe-area-inset-bottom))", paddingBottom: ".5rem" }}>
        <div className="mx-auto flex max-w-3xl items-center gap-2">
          <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Describe your skin or concern" aria-label="Message Aura" className="field !rounded-full" />
          <button aria-label="Send" disabled={!text.trim() || typing} className="btn btn-primary !min-h-11 !px-4"><SendIcon className="h-5 w-5" /></button>
        </div>
        <p className="mt-1.5 text-center text-[10px] text-mute">General skincare guidance, not medical advice.</p>
      </form>
    </div>
  );
}

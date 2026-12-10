import { useEffect, useRef, useState } from "react";
import { reply, STARTERS } from "../lib/skinAdvisor.js";
import { naira, waLink } from "../lib/whatsapp.js";
import { href } from "../lib/router.js";
import Img from "../components/Img.jsx";
import { SendIcon, PlusIcon, CheckIcon, ChatIcon, AuraIcon } from "../components/Icons.jsx";

// The conversation survives moving between pages (kept for this visit).
let store = [{ from: "bot", text: "Hi, I'm Aura. Tell me about your skin, like dark spots, dryness, breakouts or body care, and I'll pick products from our shop. Add a budget if you like, e.g. \"under ₦10,000\".", products: [] }];

const Mark = ({ size = 28 }) => (
  <span className="grid shrink-0 place-items-center rounded-xl text-white" style={{ width: size, height: size, background: "var(--accent)" }}>
    <AuraIcon style={{ width: size * 0.55, height: size * 0.55 }} />
  </span>
);

function ProductCard({ p, onAdd }) {
  const [done, setDone] = useState(false);
  return (
    <div className="w-[9.2rem] shrink-0 snap-start">
      <a href={href(`/product/${p.id}`)} className="block">
        <Img id={p.id} alt={p.name} className="aspect-square w-full rounded-[22%]" />
        <span className="mt-2 line-clamp-2 block text-[13px] font-medium leading-snug">{p.name}</span>
        <span className="mt-0.5 block text-base font-extrabold">{naira(p.price)}</span>
      </a>
      <button aria-label={`Add ${p.name} to cart`} onClick={() => { onAdd({ id: p.id, name: p.name, size: p.size, price: p.price, variant: p.variants[0] || "", image: p.image }); setDone(true); setTimeout(() => setDone(false), 1100); }}
        className="btn btn-outline mt-2 !min-h-9 w-full !px-3 !text-xs">{done ? <CheckIcon className="h-4 w-4" /> : <PlusIcon className="h-4 w-4" />} {done ? "Added" : "Add to cart"}</button>
    </div>
  );
}

export default function Aura({ onAdd }) {
  const [msgs, setMsgs] = useState(store);
  const [text, setText] = useState("");
  const [typing, setTyping] = useState(false);
  const end = useRef(null);
  useEffect(() => { store = msgs; }, [msgs]);
  useEffect(() => { if (msgs.length > 1 || typing) end.current?.scrollIntoView({ block: "end", behavior: "smooth" }); }, [msgs, typing]);

  const send = (value) => {
    const q = (value ?? text).trim();
    if (!q || typing) return;
    setMsgs((m) => [...m, { from: "me", text: q }]);
    setText("");
    setTyping(true);
    const r = reply(q);
    setTimeout(() => { setMsgs((m) => [...m, { from: "bot", ...r }]); setTyping(false); }, 650);
  };

  return (
    <div className="pt-2" style={{ paddingBottom: "calc(var(--nav-h) + 6.5rem)" }}>
      {/* soft burgundy glow melting into the page */}
      <div className="relative px-4 pb-5 pt-2">
        <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 -top-20 h-60 opacity-[.22]" style={{ background: "radial-gradient(60% 70% at 50% 0%, var(--accent-c), transparent 70%)" }} />
        <div className="relative flex items-center gap-3">
          <Mark size={46} />
          <div>
            <h1 className="font-display text-[1.9rem] font-bold leading-none">Aura</h1>
            <p className="mt-1 text-sm text-mute">Your personal skincare guide</p>
          </div>
        </div>
      </div>

      <div className="space-y-5 px-4">
        {msgs.map((m, i) => (
          <div key={i} className={m.from === "me" ? "flex justify-end" : "flex gap-2.5"}>
            {m.from === "bot" && <Mark size={28} />}
            <div className={m.from === "me" ? "max-w-[82%]" : "min-w-0 flex-1"}>
              <p className={`whitespace-pre-line text-[15px] leading-relaxed ${m.from === "me" ? "rounded-[20px] rounded-br-md px-4 py-2.5 text-white" : "pt-0.5"}`}
                style={m.from === "me" ? { background: "var(--accent)" } : undefined}>{m.text}</p>
              {m.products?.length > 0 && (
                <div className="no-scrollbar -mr-4 mt-3 flex snap-x gap-3.5 overflow-x-auto pr-4">
                  {m.products.map((p) => <ProductCard key={p.id} p={p} onAdd={onAdd} />)}
                </div>
              )}
              {m.whatsapp && <a href={waLink("Hello Aura Luxe Hub, I have a question.")} target="_blank" rel="noreferrer" className="btn btn-ok mt-3 !min-h-10 !text-sm"><ChatIcon className="h-4 w-4" /> Message us on WhatsApp</a>}
            </div>
          </div>
        ))}

        {typing && (
          <div className="flex items-center gap-2.5">
            <Mark size={28} />
            <span className="flex gap-1">{[0, 1, 2].map((d) => <span key={d} className="h-2 w-2 animate-bounce rounded-full bg-mute/60" style={{ animationDelay: `${d * 130}ms` }} />)}</span>
          </div>
        )}

        {msgs.length === 1 && (
          <div>
            <p className="mb-2 text-[11px] font-extrabold uppercase tracking-[.09em] text-mute">Try asking</p>
            <div className="grid grid-cols-2 gap-2.5">
              {STARTERS.map((s) => (
                <button key={s} onClick={() => send(s)} className="rounded-2xl border border-line px-3.5 py-3 text-left text-[13px] font-semibold leading-snug transition active:scale-[.98]">{s}</button>
              ))}
            </div>
          </div>
        )}
        <div ref={end} />
      </div>

      <form onSubmit={(e) => { e.preventDefault(); send(); }} className="fixed inset-x-0 z-30 bg-page px-4 pt-2.5" style={{ bottom: "calc(var(--nav-h) + env(safe-area-inset-bottom))", paddingBottom: ".4rem" }}>
        <div className="mx-auto max-w-3xl">
          <div className="flex items-center gap-2 rounded-full border border-line py-1.5 pl-4 pr-1.5 focus-within:border-ink">
            <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Describe your skin or concern" aria-label="Message Aura" className="min-w-0 flex-1 bg-transparent py-1.5 text-base outline-none placeholder:text-mute" />
            <button aria-label="Send" disabled={!text.trim() || typing} className="btn btn-primary !min-h-10 !w-10 !px-0"><SendIcon className="h-[18px] w-[18px]" /></button>
          </div>
          <p className="mt-1.5 text-center text-[10px] text-mute">General skincare guidance, not medical advice.</p>
        </div>
      </form>
    </div>
  );
}

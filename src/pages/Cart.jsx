import { useState } from "react";
import { naira, orderMessage, waLink } from "../lib/whatsapp.js";
import { href } from "../lib/router.js";
import Img from "../components/Img.jsx";
import { MinusIcon, PlusIcon, ChevronIcon } from "../components/Icons.jsx";

const NOTE = "aura-note";

export default function Cart({ cart }) {
  const { items, setQty, clear, total, count } = cart;
  const [note, setNote] = useState(() => { try { return localStorage.getItem(NOTE) || ""; } catch { return ""; } });
  const [openNote, setOpenNote] = useState(false);
  const saveNote = (v) => { setNote(v); try { localStorage.setItem(NOTE, v); } catch { /* ignore */ } };

  return (
    <div className="px-4 pt-4" style={{ paddingBottom: "calc(var(--nav-h) + var(--safe-b) + 6rem)" }}>
      <div className="flex items-center justify-between pt-1">
        <h1 className="text-[1.4rem] font-bold">My Cart ({count})</h1>
        {items.length > 0 && <button onClick={clear} className="text-sm font-bold text-danger">Clear cart</button>}
      </div>

      {items.length === 0 ? (
        <div className="py-24 text-center">
          <p className="font-extrabold">Your cart is empty</p>
          <p className="mt-1 text-sm text-mute">Add a few products and check out on WhatsApp.</p>
          <a href={href("/shop")} className="btn btn-primary mt-5">Start shopping</a>
        </div>
      ) : (
        <>
          <ul className="mt-2">
            {items.map((it) => (
              <li key={it.id + it.variant} className="flex gap-3 border-b border-line py-4">
                <a href={href(`/product/${it.id}`)}><Img id={it.id} alt="" className="h-[4.5rem] w-[4.5rem] rounded-2xl" /></a>
                <div className="min-w-0 flex-1">
                  <p className="line-clamp-2 text-sm font-medium leading-snug">{it.name}</p>
                  {it.variant && <p className="truncate text-xs text-mute">{it.variant}</p>}
                  <p className="mt-0.5 text-sm font-extrabold">{naira(it.price)}</p>
                  <div className="mt-2 flex items-center justify-between">
                    <span className="flex items-center rounded-full border border-line">
                      <button onClick={() => setQty(it, it.qty - 1)} aria-label="Decrease" className="grid h-8 w-8 place-items-center"><MinusIcon className="h-4 w-4" /></button>
                      <span className="w-6 text-center text-sm font-extrabold">{it.qty}</span>
                      <button onClick={() => setQty(it, it.qty + 1)} aria-label="Increase" className="grid h-8 w-8 place-items-center"><PlusIcon className="h-4 w-4" /></button>
                    </span>
                    <button onClick={() => setQty(it, 0)} className="text-sm font-bold text-danger">Remove</button>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <p className="mt-6 text-[11px] font-extrabold uppercase tracking-[.09em] text-mute">Order summary</p>
          <div className="flex justify-between border-b border-line py-3 text-sm"><span className="text-mute">Subtotal</span><span className="font-medium">{naira(total)}</span></div>
          <div className="flex justify-between border-b border-line py-3 text-sm"><span className="text-mute">Delivery</span><span className="font-medium">Confirmed on WhatsApp</span></div>
          <div className="flex justify-between py-3"><span className="font-extrabold">You'll pay</span><span className="text-lg font-extrabold">{naira(total)}</span></div>

          <button onClick={() => setOpenNote(!openNote)} className="flex w-full items-center justify-between border-y border-line py-3.5" aria-expanded={openNote}>
            <span className="font-extrabold">Note</span>
            <span className="flex min-w-0 items-center gap-1 text-sm text-mute"><span className="max-w-[12rem] truncate">{note || "Optional"}</span><ChevronIcon className="h-4 w-4" /></span>
          </button>
          {openNote && <textarea value={note} onChange={(e) => saveNote(e.target.value)} rows={3} placeholder="Note (optional), e.g. delivery area or scent choice" className="field mt-3" />}

          <a href={waLink(orderMessage(items, note))} target="_blank" rel="noreferrer" className="btn btn-ok mt-6 w-full">Checkout on WhatsApp</a>
          <a href={href("/shop")} className="mt-4 block text-center text-sm font-semibold text-mute underline">Keep shopping</a>
        </>
      )}
    </div>
  );
}

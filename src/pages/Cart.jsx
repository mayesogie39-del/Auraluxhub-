import { naira, orderMessage, waLink } from "../lib/whatsapp.js";
import { href } from "../lib/router.js";
import { CartIcon, MinusIcon, PlusIcon } from "../components/Icons.jsx";

export default function Cart({ cart }) {
  const { items, setQty, clear, total } = cart;
  return (
    <div className="mx-auto max-w-3xl px-4 py-6">
      <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">Your cart</h1>
      {items.length === 0 ? (
        <div className="mt-8 rounded-3xl bg-white p-10 text-center shadow-[0_2px_14px_rgba(15,23,42,.06)] ring-1 ring-slate-100">
          <span className="mx-auto grid h-16 w-16 place-items-center rounded-3xl bg-leaf-100 text-leaf-700"><CartIcon className="h-8 w-8" /></span>
          <p className="mt-3 text-slate-500">Your cart is empty.</p>
          <a href={href("/shop")} className="mt-5 inline-block rounded-full bg-leaf-500 px-6 py-3 font-semibold text-white">Start shopping</a>
        </div>
      ) : (
        <>
          <ul className="mt-5 space-y-3">
            {items.map((it) => (
              <li key={it.id + it.variant} className="flex gap-3 rounded-3xl bg-white p-3 shadow-[0_2px_14px_rgba(15,23,42,.06)] ring-1 ring-slate-100">
                <a href={href(`/product/${it.id}`)}><img src={it.image} alt="" className="h-20 w-20 rounded-2xl bg-leaf-50 object-cover" /></a>
                <div className="min-w-0 flex-1">
                  <p className="line-clamp-2 text-sm font-semibold text-slate-900">{it.name}</p>
                  {it.variant && <p className="truncate text-xs text-slate-500">{it.variant}</p>}
                  <div className="mt-2 flex items-center justify-between">
                    <div className="flex items-center rounded-full bg-slate-100 px-1">
                      <button onClick={() => setQty(it, it.qty - 1)} aria-label="Decrease" className="grid h-8 w-8 place-items-center"><MinusIcon className="h-4 w-4" /></button>
                      <span className="w-6 text-center text-sm font-semibold">{it.qty}</span>
                      <button onClick={() => setQty(it, it.qty + 1)} aria-label="Increase" className="grid h-8 w-8 place-items-center"><PlusIcon className="h-4 w-4" /></button>
                    </div>
                    <span className="font-extrabold text-leaf-700">{naira(it.price * it.qty)}</span>
                  </div>
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-5 rounded-3xl bg-white p-5 shadow-[0_2px_14px_rgba(15,23,42,.06)] ring-1 ring-slate-100">
            <div className="flex items-center justify-between text-lg font-bold">
              <span>Total</span><span className="text-leaf-700">{naira(total)}</span>
            </div>
            <p className="mt-1 text-xs text-slate-500">Delivery is confirmed with you on WhatsApp.</p>
            <a href={waLink(orderMessage(items))} target="_blank" rel="noreferrer"
              className="mt-4 block rounded-full bg-leaf-500 py-3.5 text-center font-semibold text-white shadow-lg shadow-leaf-500/30 hover:bg-leaf-600">
              Check out on WhatsApp
            </a>
            <button onClick={clear} className="mt-3 w-full text-sm text-slate-500 hover:text-leaf-700">Clear cart</button>
          </div>
        </>
      )}
    </div>
  );
}

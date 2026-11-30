import { naira, orderMessage, waLink } from "../lib/whatsapp.js";

export default function CartDrawer({ open, onClose, cart }) {
  const { items, setQty, clear, total } = cart;
  return (
    <div className={`fixed inset-0 z-40 ${open ? "" : "pointer-events-none"}`} aria-hidden={!open}>
      <div onClick={onClose} className={`absolute inset-0 bg-slate-900/40 transition-opacity ${open ? "opacity-100" : "opacity-0"}`} />
      <aside
        className={`absolute right-0 top-0 flex h-full w-full max-w-md flex-col rounded-l-3xl bg-white shadow-2xl transition-transform duration-300 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-rose-100 p-5">
          <h2 className="font-display text-2xl font-bold">Your cart</h2>
          <button onClick={onClose} aria-label="Close cart" className="grid h-9 w-9 place-items-center rounded-full bg-rose-50 text-lg hover:bg-rose-100">×</button>
        </div>

        {items.length === 0 ? (
          <div className="grid flex-1 place-items-center p-8 text-center text-slate-500">
            <div>
              <div className="text-5xl">🛍️</div>
              <p className="mt-3">Your cart is empty.</p>
              <button onClick={onClose} className="mt-4 rounded-full bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white">Keep shopping</button>
            </div>
          </div>
        ) : (
          <>
            <ul className="flex-1 space-y-3 overflow-y-auto p-5">
              {items.map((it) => (
                <li key={it.id + it.variant} className="flex gap-3 rounded-2xl border border-rose-100 p-3">
                  <img src={it.image} alt="" className="h-16 w-16 rounded-xl object-cover" />
                  <div className="min-w-0 flex-1">
                    <p className="line-clamp-2 text-sm font-semibold">{it.name}</p>
                    {it.variant && <p className="truncate text-xs text-slate-500">{it.variant}</p>}
                    <div className="mt-2 flex items-center justify-between">
                      <div className="flex items-center gap-2 rounded-full bg-rose-50 px-1">
                        <button onClick={() => setQty(it, it.qty - 1)} aria-label="Decrease" className="h-7 w-7 rounded-full font-bold text-brand-700">−</button>
                        <span className="w-4 text-center text-sm font-semibold">{it.qty}</span>
                        <button onClick={() => setQty(it, it.qty + 1)} aria-label="Increase" className="h-7 w-7 rounded-full font-bold text-brand-700">+</button>
                      </div>
                      <span className="text-sm font-bold text-brand-600">{naira(it.price * it.qty)}</span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <div className="space-y-3 border-t border-rose-100 p-5">
              <div className="flex items-center justify-between text-lg font-bold">
                <span>Total</span>
                <span className="text-brand-600">{naira(total)}</span>
              </div>
              <a
                href={waLink(orderMessage(items))}
                target="_blank"
                rel="noreferrer"
                className="block rounded-full bg-leaf-600 py-3.5 text-center font-semibold text-white shadow-lg shadow-leaf-600/25 transition hover:bg-leaf-700"
              >
                Check out on WhatsApp
              </a>
              <button onClick={clear} className="w-full text-sm text-slate-500 hover:text-brand-600">Clear cart</button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}

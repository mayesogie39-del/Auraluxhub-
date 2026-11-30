import { ADDRESS, waLink } from "../lib/whatsapp.js";
import { PinIcon, ChatIcon } from "../components/Icons.jsx";

export default function Contact() {
  const card = "rounded-3xl bg-white p-6 shadow-[0_2px_14px_rgba(15,23,42,.06)] ring-1 ring-slate-100";
  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">Contact us</h1>
      <p className="mt-1 text-slate-500">Questions, custom orders or wholesale prices? Message us.</p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className={card}>
          <span className="grid h-11 w-11 place-items-center rounded-2xl bg-leaf-100 text-leaf-700"><ChatIcon className="h-5 w-5" /></span>
          <h2 className="mt-3 font-bold">WhatsApp</h2>
          <p className="mt-1 text-sm text-slate-500">The fastest way to reach us and place an order.</p>
          <a href={waLink("Hello Aura Luxe Hub, I have a question.")} target="_blank" rel="noreferrer"
            className="mt-4 inline-block rounded-full bg-leaf-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-leaf-600">Message us on WhatsApp</a>
        </div>
        <div className={card}>
          <span className="grid h-11 w-11 place-items-center rounded-2xl bg-brand-100 text-brand-700"><PinIcon className="h-5 w-5" /></span>
          <h2 className="mt-3 font-bold">Visit us</h2>
          <p className="mt-1 text-sm text-slate-500">{ADDRESS}</p>
          <a href={`https://www.google.com/maps/search/${encodeURIComponent(ADDRESS)}`} target="_blank" rel="noreferrer"
            className="mt-4 inline-block rounded-full border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-700 hover:border-leaf-500">Open in Maps</a>
        </div>
      </div>
    </div>
  );
}

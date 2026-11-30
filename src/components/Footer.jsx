import { ADDRESS, waLink } from "../lib/whatsapp.js";

export default function Footer() {
  return (
    <footer id="contact" className="scroll-mt-20 bg-slate-900 px-4 py-14 text-slate-300">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-3">
        <div>
          <p className="font-display text-2xl font-bold text-white">
            Aura Luxe <span className="text-brand-500">Hub</span>
          </p>
          <p className="mt-3 text-sm text-slate-400">Your beauty, our passion. Skincare, body care and fragrance, wholesale and retail.</p>
        </div>
        <div>
          <h3 className="font-semibold text-white">Contact us</h3>
          <p className="mt-3 text-sm text-slate-400">Questions, custom orders or wholesale prices? Message us.</p>
          <a
            href={waLink("Hello Aura Luxe Hub, I have a question.")}
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-flex items-center gap-2 rounded-full bg-leaf-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-leaf-700"
          >
            Message us on WhatsApp
          </a>
        </div>
        <div>
          <h3 className="font-semibold text-white">Visit us</h3>
          <p className="mt-3 text-sm text-slate-400">{ADDRESS}</p>
        </div>
      </div>
      <p className="mx-auto mt-10 max-w-6xl border-t border-white/10 pt-6 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} Aura Luxe Hub. All rights reserved.
      </p>
    </footer>
  );
}

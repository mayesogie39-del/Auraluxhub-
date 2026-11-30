import Logo from "./Logo.jsx";
import { ADDRESS, waLink } from "../lib/whatsapp.js";
import { href } from "../lib/router.js";

export default function Footer() {
  return (
    <>
    <div className="mt-16 h-24 bg-gradient-to-b from-page to-leaf-900" aria-hidden="true" />
    <footer className="-mt-px bg-leaf-900 px-4 pb-28 pt-2 text-leaf-100 md:pb-12">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-3">
        <div>
          <Logo light />
          <p className="mt-3 text-sm text-leaf-100/70">Your beauty, our passion. Skincare, body care and fragrance, wholesale and retail.</p>
        </div>
        <div>
          <h3 className="font-semibold text-white">Quick links</h3>
          <ul className="mt-3 space-y-2 text-sm text-leaf-100/80">
            <li><a className="hover:text-white" href={href("/shop")}>Shop all products</a></li>
            <li><a className="hover:text-white" href={href("/reviews")}>Leave a review</a></li>
            <li><a className="hover:text-white" href={href("/contact")}>Contact us</a></li>
          </ul>
        </div>
        <div>
          <h3 className="font-semibold text-white">Visit us</h3>
          <p className="mt-3 text-sm text-leaf-100/80">{ADDRESS}</p>
          <a href={waLink("Hello Aura Luxe Hub, I have a question.")} target="_blank" rel="noreferrer" className="mt-4 inline-block rounded-full bg-leaf-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-leaf-600">
            Message us on WhatsApp
          </a>
        </div>
      </div>
      <p className="mx-auto mt-10 max-w-6xl border-t border-white/10 pt-6 text-center text-xs text-leaf-100/50">© {new Date().getFullYear()} Aura Luxe Hub. All rights reserved.</p>
    </footer>
    </>
  );
}

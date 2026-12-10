import { ADDRESS, WHATSAPP_NUMBER, waLink } from "../lib/whatsapp.js";
import { href } from "../lib/router.js";
import { useInstall } from "../lib/install.js";
import useWishlist from "../hooks/useWishlist.js";
import { DownloadIcon, ChevronIcon, ChatIcon, PinIcon, StarIcon, HeartIcon, CartIcon } from "../components/Icons.jsx";

const pretty = "+" + WHATSAPP_NUMBER.replace(/^(\d{3})(\d{3})(\d{3})(\d{4})$/, "$1 $2 $3 $4");

function Row({ Icon, title, sub, to, external, onClick }) {
  const inner = (
    <>
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-pink-100 text-brand"><Icon className="h-5 w-5" /></span>
      <span className="min-w-0 flex-1 text-left">
        <span className="block font-semibold">{title}</span>
        <span className="block truncate text-[13px] text-mute">{sub}</span>
      </span>
      <ChevronIcon className="h-4 w-4 shrink-0 text-mute" />
    </>
  );
  const cls = "flex w-full items-center gap-4 py-3.5";
  return onClick
    ? <button onClick={onClick} className={cls}>{inner}</button>
    : <a href={to} target={external ? "_blank" : undefined} rel={external ? "noreferrer" : undefined} className={cls}>{inner}</a>;
}

export default function Contact() {
  const inst = useInstall();
  const { ids } = useWishlist();
  return (
    <div className="px-4 pt-4" style={{ paddingBottom: "calc(var(--nav-h) + var(--safe-b) + 2rem)" }}>
      <h1 className="flex items-center gap-2.5 text-[1.4rem] font-bold"><span className="h-6 w-[5px] rounded-full bg-brand" />Account & contact</h1>

      <div className="mt-4 rounded-3xl bg-pink-100 p-5">
        <p className="font-display text-[1.45rem] font-semibold leading-tight" style={{ color: "var(--brand-dark)" }}>Let's talk skincare.</p>
        <p className="mt-1 text-[13px] text-ink/80">Questions, custom orders or wholesale prices? We reply fastest on WhatsApp.</p>
        <a href={waLink("Hello Aura Luxe Hub, I have a question.")} target="_blank" rel="noreferrer" className="btn btn-ok mt-4 w-full"><ChatIcon className="h-5 w-5" /> Chat on WhatsApp</a>
        <p className="mt-2 text-center text-xs text-mute">{pretty}</p>
      </div>

      <div className="mt-3 divide-y divide-line">
        <Row Icon={CartIcon} title="My cart" sub="See what you're about to order" to={href("/cart")} />
        <Row Icon={HeartIcon} title="Wishlist" sub={ids.length ? `${ids.length} saved product${ids.length > 1 ? "s" : ""}` : "Products you've saved"} to={href("/wishlist")} />
        <Row Icon={PinIcon} title="Visit us" sub={ADDRESS} to={`https://www.google.com/maps/search/${encodeURIComponent(ADDRESS)}`} external />
        <Row Icon={StarIcon} title="Leave a review" sub="Your review goes straight to us on WhatsApp" to={href("/reviews")} />
        <Row Icon={ChatIcon} title="Wholesale prices" sub="Ask about buying in bulk" to={waLink("Hello Aura Luxe Hub, I'd like wholesale prices.")} external />
        {!inst.installed && (inst.canPrompt || inst.ios) && (
          <Row Icon={DownloadIcon} title="Install the app" sub="Add Aura Luxe Hub to your home screen"
            onClick={() => (inst.canPrompt ? inst.prompt() : window.alert("Tap the Share button in Safari, then choose Add to Home Screen."))} />
        )}
      </div>
      <p className="mt-10 text-center text-xs text-mute">© {new Date().getFullYear()} Aura Luxe Hub</p>
    </div>
  );
}

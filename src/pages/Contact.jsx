import { ADDRESS, WHATSAPP_NUMBER, waLink } from "../lib/whatsapp.js";
import { href } from "../lib/router.js";
import { useInstall } from "../lib/install.js";
import { DownloadIcon, ChevronIcon, ChatIcon, PinIcon, StarIcon, ContrastIcon, SunIcon, MoonIcon } from "../components/Icons.jsx";

const THEMES = [["auto", "Auto", ContrastIcon], ["light", "Light", SunIcon], ["dark", "Dark", MoonIcon], ["black", "Black", MoonIcon]];
const pretty = "+" + WHATSAPP_NUMBER.replace(/^(\d{3})(\d{3})(\d{3})(\d{4})$/, "$1 $2 $3 $4");

function Row({ Icon, title, sub, to, external, tint }) {
  return (
    <a href={to} target={external ? "_blank" : undefined} rel={external ? "noreferrer" : undefined} className="flex items-center gap-4 py-4">
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl" style={{ background: `color-mix(in srgb, ${tint} 14%, transparent)`, color: tint }}><Icon className="h-5 w-5" /></span>
      <span className="min-w-0 flex-1">
        <span className="block font-extrabold">{title}</span>
        <span className="block truncate text-sm text-mute">{sub}</span>
      </span>
      <ChevronIcon className="h-4 w-4 shrink-0 text-mute" />
    </a>
  );
}

export default function Contact({ theme, setTheme }) {
  const inst = useInstall();
  return (
    <div style={{ paddingBottom: "calc(var(--nav-h) + 2rem)" }}>
      {/* banner that melts into the page: the colour layer fades, the text sits above it */}
      <div className="relative px-4 pb-24 pt-[calc(var(--bar-h)+env(safe-area-inset-top)+1.5rem)] text-white">
        <div aria-hidden="true" className="blend absolute inset-0 overflow-hidden" style={{ background: "var(--accent)" }}>
          <span className="absolute -right-10 top-10 h-52 w-52 rounded-full bg-white/10" />
          <span className="absolute -left-12 bottom-6 h-36 w-36 rounded-full bg-white/10" />
        </div>
        <p className="relative text-[11px] font-extrabold uppercase tracking-[.2em] text-white/80">Aura Luxe Hub</p>
        <h1 className="relative mt-2 font-display text-[2.2rem] font-bold leading-[1.1]">Let's talk<br />skincare.</h1>
        <p className="relative mt-2 max-w-xs text-sm text-white/85">Questions, custom orders or wholesale prices? We reply fastest on WhatsApp.</p>
      </div>

      <div className="-mt-14 px-4">
        <a href={waLink("Hello Aura Luxe Hub, I have a question.")} target="_blank" rel="noreferrer" className="btn btn-ok w-full"><ChatIcon className="h-5 w-5" /> Chat on WhatsApp</a>
        <p className="mt-2 text-center text-xs text-mute">{pretty}</p>

        <div className="mt-6 divide-y divide-line border-y border-line">
          <Row Icon={PinIcon} title="Visit us" sub={ADDRESS} to={`https://www.google.com/maps/search/${encodeURIComponent(ADDRESS)}`} external tint="var(--accent-text)" />
          <Row Icon={StarIcon} title="Leave a review" sub="Your review goes straight to us on WhatsApp" to={href("/reviews")} tint="var(--badge)" />
          {!inst.installed && (inst.canPrompt || inst.ios) && (
            <button onClick={() => (inst.canPrompt ? inst.prompt() : alert("Tap the Share button in Safari, then choose Add to Home Screen."))} className="flex w-full items-center gap-4 py-4 text-left">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl" style={{ background: "color-mix(in srgb, var(--accent-text) 14%, transparent)", color: "var(--accent-text)" }}><DownloadIcon className="h-5 w-5" /></span>
              <span className="min-w-0 flex-1"><span className="block font-extrabold">Install the app</span><span className="block truncate text-sm text-mute">Add Aura Luxe Hub to your home screen</span></span>
              <ChevronIcon className="h-4 w-4 shrink-0 text-mute" />
            </button>
          )}
          <Row Icon={ChatIcon} title="Wholesale prices" sub="Ask about buying in bulk" to={waLink("Hello Aura Luxe Hub, I'd like wholesale prices.")} external tint="var(--ok)" />
        </div>

        <p className="mt-8 text-[11px] font-extrabold uppercase tracking-[.09em] text-mute">Appearance</p>
        <div role="radiogroup" aria-label="Theme" className="mt-2 grid grid-cols-4 gap-1 rounded-2xl bg-ink/[.06] p-1">
          {THEMES.map(([k, label, Icon]) => (
            <button key={k} role="radio" aria-checked={theme === k} onClick={() => setTheme(k)}
              className={`flex flex-col items-center gap-1 rounded-xl py-2.5 text-xs font-bold transition ${theme === k ? "bg-page shadow-sm" : "text-mute"}`}>
              <Icon className="h-[18px] w-[18px]" />{label}
            </button>
          ))}
        </div>

        <p className="mt-10 text-center text-xs text-mute">© {new Date().getFullYear()} Aura Luxe Hub</p>
      </div>
    </div>
  );
}

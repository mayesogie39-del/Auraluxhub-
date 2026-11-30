import { ADDRESS, waLink } from "../lib/whatsapp.js";
import { href } from "../lib/router.js";
import { ChevronIcon } from "../components/Icons.jsx";

const THEMES = [["auto", "Match my phone"], ["light", "Light"], ["dark", "Dark"], ["black", "Black"]];

export default function Contact({ theme, setTheme }) {
  const row = "flex items-center justify-between gap-4 border-b border-line py-4";
  return (
    <div className="px-4" style={{ paddingBottom: "calc(var(--nav-h) + 2rem)" }}>
      <h1 className="text-[1.6rem] font-extrabold">Contact us</h1>
      <p className="text-sm text-mute">Questions, custom orders or wholesale prices? Message us.</p>

      <a href={waLink("Hello Aura Luxe Hub, I have a question.")} target="_blank" rel="noreferrer" className="btn btn-ok mt-5 w-full">Message us on WhatsApp</a>

      <div className="mt-6">
        <div className={row}><span className="font-extrabold">Visit us</span><span className="max-w-[60%] text-right text-sm text-mute">{ADDRESS}</span></div>
        <a href={`https://www.google.com/maps/search/${encodeURIComponent(ADDRESS)}`} target="_blank" rel="noreferrer" className={row}><span className="font-extrabold">Open in Maps</span><ChevronIcon className="h-4 w-4 text-mute" /></a>
        <a href={href("/reviews")} className={row}><span className="font-extrabold">Leave a review</span><ChevronIcon className="h-4 w-4 text-mute" /></a>
      </div>

      <p className="mt-8 text-[11px] font-extrabold uppercase tracking-[.09em] text-mute">Appearance</p>
      <div role="radiogroup" aria-label="Theme">
        {THEMES.map(([k, label]) => (
          <button key={k} role="radio" aria-checked={theme === k} onClick={() => setTheme(k)} className={`${row} w-full text-left`}>
            <span>{label}</span>
            <span className={`grid h-5 w-5 place-items-center rounded-full border-2 ${theme === k ? "border-ink" : "border-mute/60"}`}>{theme === k && <span className="h-2.5 w-2.5 rounded-full bg-ink" />}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

// Flat wordmark (no disc): serif "Aura" with a small spaced "LUXE HUB" line under it.
export default function Logo() {
  return (
    <span className="wm flex flex-col items-start leading-none">
      <span className="font-display text-[1.5rem] font-bold italic tracking-tight">Aura</span>
      <span className="mt-[3px] text-[7.5px] font-extrabold uppercase tracking-[.34em] opacity-80">Luxe Hub</span>
    </span>
  );
}

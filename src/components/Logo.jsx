// "AL" monogram with a sparkle, the name and the tagline, all in burgundy.
export default function Logo() {
  return (
    <span className="flex items-center gap-2.5">
      <span className="relative block h-11 w-[52px] shrink-0">
        <span className="absolute left-0 top-0 font-display text-[2.35rem] font-bold italic leading-none tracking-[-.06em] text-brand">AL</span>
        <svg viewBox="0 0 24 24" className="absolute -top-0.5 right-0 h-3.5 w-3.5 fill-brand" aria-hidden="true"><path d="M12 1c.6 6 2.9 9.400 9 10-6.100.6-8.400 4-9 10-.6-6-2.900-9.400-9-10 6.100-.6 8.400-4 9-10Z" /></svg>
        <span className="absolute bottom-0.5 left-0 h-[2px] w-[44px] -rotate-6 rounded-full bg-brand/70" />
      </span>
      <span className="leading-none">
        <span className="block font-display text-[1.28rem] font-semibold text-brand-dark" style={{ color: "var(--brand-dark)" }}>Aura Luxe Hub</span>
        <span className="mt-1 block text-[10px] font-medium italic text-brand">Skincare • Beauty • You</span>
      </span>
    </span>
  );
}

const perks = ["Genuine brands", "Wholesale & retail", "Order in a few taps"];

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-gradient-to-br from-brand-50 via-white to-leaf-50">
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand-100 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-leaf-100 blur-3xl" />
      <div className="relative mx-auto max-w-6xl px-4 py-16 text-center sm:py-24">
        <span className="inline-block rounded-full bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-brand-600 shadow-sm ring-1 ring-brand-100">
          Skincare & body care
        </span>
        <h1 className="mx-auto mt-5 max-w-2xl font-display text-4xl font-bold leading-tight text-slate-900 sm:text-6xl">
          Your beauty, <span className="text-brand-600">our passion</span>
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-base text-slate-600 sm:text-lg">
          Brightening, dark-spot and barrier-care skincare, plus body lotions, oils and fragrance. Order on WhatsApp in a few taps.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a href="#shop" className="rounded-full bg-brand-600 px-7 py-3.5 font-semibold text-white shadow-lg shadow-brand-600/25 transition hover:bg-brand-700">
            Shop now
          </a>
          <a href="#contact" className="rounded-full bg-white px-7 py-3.5 font-semibold text-leaf-700 ring-1 ring-leaf-600/30 transition hover:bg-leaf-50">
            Talk to us
          </a>
        </div>
        <ul className="mt-10 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm font-medium text-slate-600">
          {perks.map((p) => (
            <li key={p} className="flex items-center gap-2">
              <span className="grid h-5 w-5 place-items-center rounded-full bg-leaf-600 text-white">
                <svg viewBox="0 0 24 24" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12 5 5 9-10" /></svg>
              </span>
              {p}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

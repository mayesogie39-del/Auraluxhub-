export default function Header({ count, onCart }) {
  return (
    <header className="sticky top-0 z-30 border-b border-rose-100 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <a href="#top" className="flex items-center gap-2">
          <span className="grid h-10 w-10 place-items-center rounded-2xl bg-brand-600 font-display text-lg font-bold text-white">A</span>
          <span className="font-display text-xl font-bold leading-none text-slate-900">
            Aura Luxe <span className="text-brand-600">Hub</span>
          </span>
        </a>
        <nav className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex">
          <a href="#shop" className="hover:text-brand-600">Shop</a>
          <a href="#reviews" className="hover:text-brand-600">Reviews</a>
          <a href="#contact" className="hover:text-brand-600">Contact</a>
        </nav>
        <button
          onClick={onCart}
          aria-label="Open cart"
          className="relative flex items-center gap-2 rounded-full bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-700"
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 6h15l-1.5 9h-12z" /><path d="M6 6 5 3H2" /><circle cx="9" cy="20" r="1.5" /><circle cx="18" cy="20" r="1.5" /></svg>
          Cart
          {count > 0 && (
            <span className="grid h-5 min-w-5 place-items-center rounded-full bg-white px-1 text-xs font-bold text-brand-700">{count}</span>
          )}
        </button>
      </div>
    </header>
  );
}

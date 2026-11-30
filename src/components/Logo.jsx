export default function Logo({ light = false }) {
  return (
    <span className="flex items-center gap-2">
      <span className="grid h-10 w-10 place-items-center rounded-2xl bg-leaf-500 font-display text-lg font-bold text-white shadow-sm">A</span>
      <span className={`font-display text-xl font-bold leading-none ${light ? "text-white" : "text-slate-900"}`}>
        Aura Luxe <span className={light ? "text-leaf-200" : "text-leaf-600"}>Hub</span>
      </span>
    </span>
  );
}

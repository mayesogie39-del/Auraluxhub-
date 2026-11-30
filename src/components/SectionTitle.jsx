import { ArrowIcon } from "./Icons.jsx";

export default function SectionTitle({ title, hint, to }) {
  return (
    <div className="mb-4 flex items-end justify-between gap-3">
      <div>
        <h2 className="text-xl font-bold text-slate-900 sm:text-2xl">{title}</h2>
        {hint && <p className="text-sm text-slate-500">{hint}</p>}
      </div>
      {to && (
        <a href={to} className="flex shrink-0 items-center gap-1 text-sm font-semibold text-leaf-600 hover:text-leaf-700">
          See all <ArrowIcon className="h-4 w-4" />
        </a>
      )}
    </div>
  );
}

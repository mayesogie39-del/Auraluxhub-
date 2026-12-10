import { ArrowIcon } from "./Icons.jsx";

export default function SectionTitle({ title, to }) {
  return (
    <div className="mb-3 flex items-center justify-between gap-3 px-4">
      <h2 className="flex items-center gap-2.5 text-[1.3rem] font-bold leading-tight">
        <span className="h-6 w-[5px] rounded-full bg-brand" />{title}
      </h2>
      {to && <a href={to} className="flex shrink-0 items-center gap-1.5 text-[13px] font-semibold text-brand">View All <ArrowIcon className="h-4 w-4" strokeWidth={2} /></a>}
    </div>
  );
}

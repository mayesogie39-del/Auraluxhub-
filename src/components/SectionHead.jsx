import { ArrowIcon } from "./Icons.jsx";

export default function SectionHead({ title, to, round = false }) {
  return (
    <div className="mb-3 flex items-center justify-between gap-3 px-4">
      <h2 className="text-[1.15rem] font-extrabold">{title}</h2>
      {to && (round ? (
        <a href={to} aria-label={`Open ${title}`} className="grid h-8 w-8 place-items-center rounded-full border border-line text-ink"><ArrowIcon className="h-4 w-4" /></a>
      ) : (
        <a href={to} className="flex items-center gap-1 text-sm font-semibold text-mute">See all <ArrowIcon className="h-4 w-4" /></a>
      ))}
    </div>
  );
}

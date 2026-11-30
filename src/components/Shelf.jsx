import SectionHead from "./SectionHead.jsx";
import Tile from "./Tile.jsx";

// Sideways shelf of small flat tiles, fading at the right edge.
export default function Shelf({ title, to, items }) {
  return (
    <section className="py-5">
      <SectionHead title={title} to={to} />
      <div className="no-scrollbar fade-r flex snap-x scroll-pl-4 gap-3.5 overflow-x-auto pb-1 pl-4 pr-8">
        {items.map((p) => <Tile key={p.id} p={p} className="w-[8.6rem] shrink-0 snap-start" />)}
      </div>
    </section>
  );
}

import { href } from "../lib/router.js";
import { GridIcon } from "./Icons.jsx";

const tiles = [
  { label: "Sunscreen", cat: "Sun Care", img: "ui/cat-sunscreen.png" },
  { label: "Cleansers & Wash", cat: "Cleanser", img: "ui/cat-cleanser.png" },
  { label: "Serums", cat: "Serum & Treatment", img: "ui/cat-serum.png" },
  { label: "Moisturizers", cat: "Face Moisturiser", img: "ui/cat-moisturizer.png" },
  { label: "Toners", cat: "Toner", img: "ui/cat-toner.png" },
];

export default function CategoryTiles() {
  return (
    <section className="px-4 pt-4">
      <div className="grid grid-cols-6 gap-2">
        {tiles.map((t) => (
          <a key={t.cat} href={href("/shop", { cat: t.cat })} className="flex flex-col items-center gap-1.5 text-center">
            <span className="grid aspect-[1.04/1] w-full place-items-center overflow-hidden rounded-[14px] bg-pink-100">
              <img src={t.img} alt="" width="84" height="88" loading="lazy" className="h-full w-full object-cover" />
            </span>
            <span className="text-[10.5px] font-medium leading-tight">{t.label}</span>
          </a>
        ))}
        <a href={href("/shop")} className="flex flex-col items-center gap-1.5 text-center">
          <span className="grid aspect-[1.04/1] w-full place-items-center rounded-[14px] bg-pink-100 text-brand"><GridIcon className="h-7 w-7" fill="currentColor" strokeWidth={1.2} /></span>
          <span className="text-[10.5px] font-medium leading-tight">More</span>
        </a>
      </div>
    </section>
  );
}

import { ShieldIcon, TruckIcon, HeadsetIcon, CardIcon } from "./Icons.jsx";

const items = [
  [ShieldIcon, "100%", "Authentic"],
  [TruckIcon, "Fast & Reliable", "Delivery"],
  [HeadsetIcon, "Skincare", "Consultation"],
  [CardIcon, "Multiple", "Payments"],
];

export default function TrustStrip() {
  return (
    <section className="px-4 py-3">
      <div className="grid grid-cols-4 divide-x divide-brand/60 rounded-2xl bg-pink-100 py-3">
        {items.map(([Icon, a, b]) => (
          <div key={b} className="flex flex-col items-center gap-1.5 px-0.5 text-center text-[9.5px] font-medium leading-tight">
            <Icon className="h-7 w-7 text-brand" strokeWidth={1.5} />
            <span>{a}<br />{b}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

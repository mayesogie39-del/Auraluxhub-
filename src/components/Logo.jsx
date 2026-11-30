export default function Logo({ size = 40 }) {
  return (
    <span style={{ width: size, height: size, background: "var(--accent)" }} className="grid place-items-center rounded-full font-display text-lg font-bold text-white">A</span>
  );
}

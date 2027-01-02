// Ornate pieces shared by the itinerary and venue pages.
import Icon from "./Icons";

// /img/card-frame.webp (1050x300): notched corners with a double gold line and filigree
// top-right and bottom-left. The 130px corners keep their size; edges and middle stretch.
export const CARD = {
  borderStyle: "solid",
  borderWidth: 0,
  borderImage: "url(/img/card-frame.webp) 130 fill / 40px stretch",
};

// Beaded gold medallion with the event's icon inside
const BEADS = Array.from({ length: 30 }, (_, i) => {
  const t = (i / 30) * Math.PI * 2;
  return [24 + 19.6 * Math.cos(t), 24 + 19.6 * Math.sin(t)];
});

export function Medallion({ icon, live = false, size = 42 }) {
  return (
    <span className="relative grid shrink-0 place-items-center" style={{ width: size, height: size }}>
      <svg viewBox="0 0 48 48" className="absolute inset-0 h-full w-full drop-shadow-[0_2px_3px_rgba(110,75,25,0.3)]" aria-hidden>
        <defs>
          <radialGradient id="med-fill" cx="40%" cy="35%" r="70%">
            <stop offset="0" stopColor="#fffaf0" />
            <stop offset="1" stopColor="#f1e1bb" />
          </radialGradient>
          <linearGradient id="med-gold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#e9cd8a" />
            <stop offset="0.5" stopColor="#b98a3e" />
            <stop offset="1" stopColor="#8c6424" />
          </linearGradient>
        </defs>
        <circle cx="24" cy="24" r="22.6" fill={live ? "#7a1014" : "url(#med-fill)"} stroke="url(#med-gold)" strokeWidth="1.3" />
        {BEADS.map(([x, y], i) => (
          <circle key={i} cx={x.toFixed(2)} cy={y.toFixed(2)} r="1.05" fill="url(#med-gold)" />
        ))}
        <circle cx="24" cy="24" r="16.8" fill="none" stroke="url(#med-gold)" strokeWidth="1.1" />
        <circle cx="24" cy="24" r="15.2" fill="none" stroke="url(#med-gold)" strokeWidth="0.5" strokeOpacity="0.7" />
      </svg>
      <Icon name={icon} style={{ width: size * 0.385, height: size * 0.385 }} className={`relative ${live ? "text-gold-soft" : "text-[#8c6424]"}`} strokeWidth={1.6} />
      <span className="pointer-events-none absolute inset-0 overflow-hidden rounded-full" aria-hidden>
        <span className="sheen absolute inset-0" />
      </span>
    </span>
  );
}

// Small gold flourish: two loops and a diamond between hairlines
export function Flourish({ className }) {
  return (
    <svg viewBox="0 0 144 12" className={className} fill="none" stroke="currentColor" strokeWidth="1" aria-hidden>
      <path d="M2 6h50M92 6h50" strokeOpacity="0.7" />
      <path d="M52 6c6-5 12-5 14 0-2 5-8 5-14 0zM92 6c-6-5-12-5-14 0 2 5 8 5 14 0z" />
      <path d="M72 1.5l3 4.5-3 4.5-3-4.5z" fill="currentColor" />
    </svg>
  );
}

// The gold chain down the left of a card list (pl-7 on the list). The deeper gold
// copy (.t-progress) is revealed with clip-path as you scroll, so links never stretch.
export function Chain() {
  return (
    <>
      <span className="chain absolute bottom-3 left-[6px] top-0 w-[8px]" aria-hidden />
      <span className="t-progress chain-lit absolute bottom-3 left-[6px] top-0 w-[8px]" aria-hidden />
    </>
  );
}

// Double gold ring on the chain beside a card
export function ChainRing({ live = false, past = false }) {
  const tone = live ? "border-primary" : past ? "border-[#dcc58e]" : "border-[#b08636]";
  return (
    <span
      className={`t-dot absolute -left-7 top-[36px] z-10 grid h-[22px] w-[22px] -translate-x-px place-items-center rounded-full border-[2.5px] bg-[#fbf4e6] shadow-[0_1px_3px_rgba(90,55,10,0.35)] ${tone} ${live ? "live-ring" : ""}`}
      aria-hidden
    >
      <span className={`h-[12px] w-[12px] rounded-full border-2 ${tone} ${live ? "bg-gold-soft" : ""}`} />
    </span>
  );
}

// Shared building blocks for scenes made from the cut-out artwork in /public/img/art.
// Sizes are in cqw, so the parent needs `container-type: inline-size`.

// The velvet dome (/img/art/dome.webp, 484x929) drawn as a border-image: the crown
// (top 262px) and the gold sides keep their shape, only the plain velvet middle stretches.
const DOME = { w: 484, top: 262, side: 9, bottom: 10 };
export function Arch({ className, width, dim = false }) {
  const k = width / DOME.w;
  return (
    <div
      aria-hidden
      className={`absolute ${className}`}
      style={{
        width: `${width}cqw`,
        borderStyle: "solid",
        borderWidth: `${DOME.top * k}cqw ${DOME.side * k}cqw ${DOME.bottom * k}cqw`,
        borderImage: `url(/img/art/dome.webp) ${DOME.top} ${DOME.side} ${DOME.bottom} fill / ${DOME.top * k}cqw ${DOME.side * k}cqw ${DOME.bottom * k}cqw stretch`,
        filter: `${dim ? "brightness(0.72) saturate(0.9) " : ""}drop-shadow(1.4cqw 1.8cqw 2cqw rgb(12 2 2 / 0.75))`,
      }}
    />
  );
}

// One placed piece. The outer span is what GSAP moves; the img runs the CSS loop.
// Shadows: light falls from the upper left, so every piece casts down and to the right.
const SHADOW = {
  soft: "drop-shadow(0.7cqw 1.1cqw 1cqw rgb(12 3 2 / 0.65))",
  deep: "drop-shadow(1.1cqw 2cqw 1.6cqw rgb(12 3 2 / 0.75)) drop-shadow(0.3cqw 0.4cqw 0.3cqw rgb(12 3 2 / 0.5))",
  water: "drop-shadow(0 0.9cqw 0.8cqw rgb(3 10 18 / 0.75))",
};
export function Art({ name, w, h, className = "", loop = "", shadow = "soft", flip = false, style }) {
  return (
    <span
      className={`absolute block ${className}`}
      style={{ width: `${w}cqw`, height: h ? `${h}cqw` : undefined, filter: shadow ? SHADOW[shadow] : undefined, ...style }}
      aria-hidden
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`/img/art/${name}.webp`} alt="" draggable={false} className={`block w-full select-none ${h ? "h-full" : "h-auto"} ${loop}`} style={flip ? { scale: "-1 1" } : undefined} />
    </span>
  );
}

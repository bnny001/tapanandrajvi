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
export function Art({ name, w, h, className = "", loop = "", shadow = "soft", flip = false }) {
  return (
    <span
      className={`absolute block ${className}`}
      style={{ width: `${w}cqw`, height: h ? `${h}cqw` : undefined, filter: shadow ? SHADOW[shadow] : undefined }}
      aria-hidden
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`/img/art/${name}.webp`} alt="" draggable={false} className={`block w-full select-none ${h ? "h-full" : "h-auto"} ${loop}`} style={flip ? { scale: "-1 1" } : undefined} />
    </span>
  );
}

// The painted domes. Slices are in image pixels: the crown (top) and bottom keep their
// shape, the floral side borders repeat ("round") and the inside is a seamless mirrored tile.
export const DOMES = {
  vivah: { src: "/img/art/dome.webp", w: 484, h: 929, top: 262, side: 9, bottom: 10, textAt: 0.56, ink: "#f3d798", soft: "rgba(243,215,152,0.75)" },
  mehendi: { src: "/img/art/dome-mehendi.webp", w: 766, h: 1057, top: 410, side: 50, bottom: 45, textAt: 0.42, ink: "#2f2c0c", soft: "rgba(47,44,12,0.7)" },
  haldi: { src: "/img/art/dome-haldi.webp", w: 792, h: 1070, top: 470, side: 64, bottom: 12, textAt: 0.44, ink: "#4a1604", soft: "rgba(74,22,4,0.72)" },
  sangeet: { src: "/img/art/dome-sangeet.webp", w: 744, h: 1079, top: 450, side: 50, bottom: 46, textAt: 0.52, ink: "#f3d798", soft: "rgba(243,215,152,0.75)" },
};

// A dome that grows to fit whatever is inside it. `width` is in cqw.
// Passes children the crown height (cqw) so they can pull the title up into the crown.
export function DomeFrame({ dome, width, className = "", children }) {
  const d = DOMES[dome] ?? DOMES.vivah;
  const k = width / d.w;
  const [t, s, b] = [d.top * k, d.side * k, d.bottom * k];
  return (
    <div
      className={`relative ${className}`}
      style={{
        width: `${width}cqw`,
        borderStyle: "solid",
        borderWidth: `${t}cqw ${s}cqw ${b}cqw`,
        borderImage: `url(${d.src}) ${d.top} ${d.side} ${d.bottom} / ${t}cqw ${s}cqw ${b}cqw stretch round`,
        // longhands only: React re-applying a `background` shorthand on update would reset the clip
        backgroundImage: `url(/img/art/dome-${dome}-fill.webp)`,
        backgroundPosition: "center top",
        backgroundSize: "100% auto",
        backgroundRepeat: "repeat-y",
        backgroundClip: "padding-box",
        filter: "drop-shadow(1.2cqw 2cqw 2.2cqw rgb(12 3 2 / 0.6))",
      }}
    >
      {children(t)}
    </div>
  );
}

// A small whole dome, used as a badge or a day button.
export function MiniDome({ dome, className = "", children }) {
  const d = DOMES[dome] ?? DOMES.vivah;
  return (
    <span className={`relative inline-grid place-items-center ${className}`} style={{ aspectRatio: `${d.w} / ${d.h}` }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={d.src} alt="" className="absolute inset-0 h-full w-full" draggable={false} />
      <span className="relative" style={{ color: d.ink }}>{children}</span>
    </span>
  );
}

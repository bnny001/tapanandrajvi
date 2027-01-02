// Small, quiet pieces of motion shared by the opening page, Home and the itinerary
// posters: twinkling gold sparkles, swaying banana leaves, swinging chandeliers, the fountain's water flowing
// and light moving across water. Positions are fixed (no Math.random) so server and client
// markup match; every loop is switched off for reduced motion in globals.css.

// Gold sparkles that fade in and out, rising a little, scattered over the parent.
// spots: [left %, top %, size px, delay s]
const SPOTS = [
  [18, 22, 5, 0],
  [78, 16, 4, 1.3],
  [30, 48, 3, 2.1],
  [70, 40, 5, 0.6],
  [50, 12, 3, 3.0],
  [86, 58, 4, 1.8],
  [12, 62, 4, 2.6],
  [58, 66, 3, 0.9],
  [40, 30, 4, 3.6],
];
export function Sparkles({ className = "", count = SPOTS.length }) {
  return (
    <div aria-hidden className={`pointer-events-none absolute ${className}`}>
      {SPOTS.slice(0, count).map(([l, t, s, d], i) => (
        <span
          key={i}
          className="sparkle absolute rounded-full"
          style={{ left: `${l}%`, top: `${t}%`, width: s, height: s, animationDelay: `${d}s` }}
        />
      ))}
    </div>
  );
}

// Plants cut out of a painting (the painting underneath has them painted out), each
// swaying from where it is rooted or hangs. Placed in % of the painting.
// origin: the pivot inside the cut-out; amp: "a" sways from the foot, "h" hangs from the top.
export const OPENING_LEAVES = [
  { src: "/img/psd/leaves-left.webp", left: 0, top: 37.02, width: 25.92, origin: "48.5% 99%", dur: 6.83, delay: 0 },
  { src: "/img/psd/leaves-right.webp", left: 76.03, top: 40.72, width: 23.97, origin: "66% 99%", dur: 7.8, delay: -3.6 },
];
export const COVER_LEAVES = [
  { src: "/img/psd/cover-jasmine-top.webp", left: 27.1, top: 0, width: 33.8, origin: "60% 0", dur: 6.63, delay: -1.5, hang: true },
  { src: "/img/psd/cover-jasmine-right.webp", left: 70.33, top: 41.28, width: 25.62, origin: "50% 0", dur: 6.04, delay: -4, hang: true },
  { src: "/img/psd/cover-banana.webp", left: 0, top: 58.84, width: 38.24, origin: "12% 100%", dur: 7.41, delay: 0 },
];
export function SwayingLeaves({ items }) {
  return items.map((l) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      key={l.src}
      src={l.src}
      alt=""
      aria-hidden
      draggable={false}
      className={`${l.hang ? "vine-sway" : "leaf-sway"} pointer-events-none absolute h-auto select-none`}
      style={{ left: `${l.left}%`, top: `${l.top}%`, width: `${l.width}%`, transformOrigin: l.origin, filter: "drop-shadow(0.3cqw 0.5cqw 0.5cqw rgb(25 6 0 / 0.3))", animationDuration: `${l.dur}s`, animationDelay: `${l.delay}s` }}
    />
  ));
}

// Itinerary pictures: chandeliers and lanterns cut out of each picture, swinging from their
// chains over a copy with them painted out; on Garba the disco ball also glitters.
// Placed in % of the 900 x 700 picture.
const H = (name, left, top, width, origin, dur, delay) => ({ src: `/img/psd/${name}.webp`, left, top, width, origin, dur, delay });
export const POSTER_MOTION = {
  "/img/psd/day-mehendi.webp": { bg: "/img/psd/day-mehendi-bg.webp", hang: [H("day-mehendi-chandelier", 41, 5.14, 16.22, "48.6% 0", 5.46, 0)] },
  "/img/psd/day-vivah.webp": { bg: "/img/psd/day-vivah-bg.webp", hang: [H("day-vivah-chandelier", 37, 4.57, 25.11, "50.9% 0", 5.85, -2)] },
  "/img/psd/day-garba.webp": {
    bg: "/img/psd/day-garba-bg.webp",
    hang: [
      H("day-garba-lantern-l1", 25.78, 22.86, 4.89, "45.5% 0", 4.29, 0),
      H("day-garba-lantern-l2", 19.89, 30.71, 5.78, "50% 0", 5.07, -2.5),
      H("day-garba-lantern-r1", 72, 22.86, 4.89, "50% 0", 4.68, -1.5),
      H("day-garba-lantern-r2", 77.11, 31.43, 5.44, "51% 0", 5.46, -4),
    ],
    disco: { left: 45.6, top: 9.3, width: 11.1 },
  },
};
export function PosterMotion({ hang, disco }) {
  return (
    <>
      {hang.map((h) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={h.src}
          src={h.src}
          alt=""
          aria-hidden
          draggable={false}
          className="hang-swing pointer-events-none absolute h-auto select-none"
          style={{ left: `${h.left}%`, top: `${h.top}%`, width: `${h.width}%`, transformOrigin: h.origin, animationDuration: `${h.dur}s`, animationDelay: `${h.delay}s` }}
        />
      ))}
      {disco && (
        <div
          aria-hidden
          className="disco-glint pointer-events-none absolute aspect-square rounded-full"
          style={{ left: `${disco.left}%`, top: `${disco.top}%`, width: `${disco.width}%` }}
        />
      )}
    </>
  );
}

// Light running through the painted fountain's jet and sprays (masked to the water's shape).
export function FountainWater() {
  const mask = "url(/img/psd/fountain-water.webp) center / 100% 100% no-repeat";
  return (
    <div
      aria-hidden
      className="fountain-flow pointer-events-none absolute left-[34.27%] top-[66.84%] h-[26.92%] w-[31.15%]"
      style={{ mask, WebkitMask: mask }}
    />
  );
}

// Rings spreading over the pond from the fountain's foot; same % placing as the water above.
export function FountainRings() {
  return [0, -1.5, -3].map((d) => (
    <span
      key={d}
      aria-hidden
      className="pond-ring pointer-events-none absolute left-[31%] top-[90.6%] h-[4.6%] w-[38%]"
      style={{ animationDelay: `${d}s` }}
    />
  ));
}

// The wedding's gold emblem with light passing over it. Size it with className (a height).
export function Emblem({ className = "" }) {
  const mask = "url(/img/motif-gold.webp)";
  return (
    <span aria-hidden className={`relative block aspect-[480/620] ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/img/motif-gold.webp" alt="" draggable={false} className="h-full w-full select-none" />
      <span className="gleam absolute inset-0" style={{ maskImage: mask, WebkitMaskImage: mask }} />
    </span>
  );
}

// Soft bands of light sliding across water; lay it over a pond.
export function WaterShine({ className = "", style }) {
  return <div aria-hidden className={`water-shine pointer-events-none absolute ${className}`} style={style} />;
}

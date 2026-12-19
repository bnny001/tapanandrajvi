// Soft pink and ivory petals (the client's rose petal image, recoloured) drifting down over a page, fluttering as they fall. Deterministic
// (no Math.random), so server and client markup match; hidden for reduced motion
// (see .petal in globals.css). Kept sparse so the page stays clean.

// The petal image is deep rose red; these filters drain its colour, lighten it and re-tint it.
const SHADOW = "drop-shadow(0 1px 1.5px rgb(60 0 10 / 0.3))";
const PINK = `grayscale(1) brightness(3) sepia(0.5) hue-rotate(300deg) saturate(1.4) ${SHADOW}`;
const IVORY = `grayscale(1) brightness(3.6) sepia(0.3) ${SHADOW}`;

const LEFT = [6, 72, 30, 90, 50, 16, 82, 41, 62, 24];
const COUNT = LEFT.length;
const PETALS = LEFT.map((left, i) => {
  const dur = 13 + (i % 4) * 2.5; // 13-20.5s
  return {
    left,
    size: 9 + (i % 3) * 2, // 9-13px
    dur,
    delay: -((i / COUNT) * dur + (i % 3) * 1.3),
    sway: 24 + (i % 4) * 10,
    flip: 2.2 + (i % 3) * 0.8, // seconds per flutter
    ivory: i % 2 === 1, // alternate soft pink and ivory
    spin: i % 2 ? 1 : -1,
  };
});

export default function Petals({ className = "" }) {
  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      {PETALS.map((p, i) => (
        <span
          key={i}
          className="petal absolute -top-[40px]"
          style={{
            left: `${p.left}%`,
            "--dur": `${p.dur}s`,
            "--delay": `${p.delay}s`,
            "--sway": `${p.sway}px`,
            "--flip": `${p.flip}s`,
            "--spin": p.spin,
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/img/rose-petal.webp"
            alt=""
            draggable={false}
            width={p.size}
            height={p.size}
            className="petal-spin block select-none"
            style={{ filter: p.ivory ? IVORY : PINK }}
          />
        </span>
      ))}
    </div>
  );
}

"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Petals } from "./Decor";
import { Art } from "./Art";
import { Flourish } from "./Ornate";

gsap.registerPlugin(useGSAP);

// Deterministic random (so server and client markup match), one stream per curtain
function rng(seed) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Velvet drape: uneven folds whose edges sway as they fall, each with its own sheen
function drape(seed) {
  const r = rng(seed);
  const widths = [];
  for (let sum = 0; sum < 100; ) {
    const w = 5 + r() * 11;
    widths.push(w);
    sum += w;
  }
  const scale = 100 / widths.reduce((a, b) => a + b, 0);
  const bot = [0];
  widths.forEach((w) => bot.push(bot[bot.length - 1] + w * scale));
  const inner = (k) => k > 0 && k < bot.length - 1;
  // the pleats sit off-line at the rail, so the folds fan and lean as they fall
  const top = bot.map((x, k) => (inner(k) ? x + (r() - 0.5) * 5 : x));
  const sway = bot.map((_, k) => (inner(k) ? [(r() - 0.5) * 9, (r() - 0.5) * 7] : [0, 0]));
  const f = (n) => n.toFixed(2);
  const down = (k) => `${f(top[k])},0 C${f(top[k] + sway[k][0])},140 ${f(bot[k] + sway[k][1])},270 ${f(bot[k])},400`;
  const up = (k) => `${f(bot[k])},400 C${f(bot[k] + sway[k][1])},270 ${f(top[k] + sway[k][0])},140 ${f(top[k])},0`;
  return widths.map((_, k) => ({
    d: `M${down(k)} L${up(k + 1)} Z`,
    peak: 0.3 + r() * 0.4,
    light: ["#8d1820", "#a1232a", "#b22e33", "#97202a"][Math.floor(r() * 4)],
    gloss: r() > 0.55,
  }));
}
const DRAPES = { left: drape(7), right: drape(23) };

function Velvet({ side }) {
  const folds = DRAPES[side];
  const left = side === "left";
  return (
    <svg viewBox="0 0 100 400" preserveAspectRatio="none" aria-hidden className="absolute inset-0 h-full w-full">
      <defs>
        {folds.map((fold, i) => (
          <linearGradient key={i} id={`f-${side}-${i}`} x1="0" x2="1">
            <stop offset="0" stopColor="#2e0306" />
            <stop offset={fold.peak - 0.18} stopColor="#5c0a0f" />
            <stop offset={fold.peak} stopColor={fold.light} />
            {fold.gloss && <stop offset={fold.peak + 0.06} stopColor="#c4474a" />}
            <stop offset={Math.min(fold.peak + 0.24, 0.95)} stopColor="#5a0a0e" />
            <stop offset="1" stopColor="#2a0205" />
          </linearGradient>
        ))}
        <linearGradient id={`fall-${side}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#000" stopOpacity="0.45" />
          <stop offset="0.2" stopColor="#000" stopOpacity="0" />
          <stop offset="0.75" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity="0.4" />
        </linearGradient>
        {/* lit from the middle of the stage: the outer folds fall into shadow */}
        <linearGradient id={`lit-${side}`} x1={left ? "1" : "0"} x2={left ? "0" : "1"}>
          <stop offset="0" stopColor="#ffb0a0" stopOpacity="0.07" />
          <stop offset="1" stopColor="#000" stopOpacity="0.35" />
        </linearGradient>
      </defs>
      {folds.map((fold, i) => (
        <path key={i} d={fold.d} fill={`url(#f-${side}-${i})`} />
      ))}
      <rect width="100" height="400" fill={`url(#fall-${side})`} />
      <rect width="100" height="400" fill={`url(#lit-${side})`} />
    </svg>
  );
}

// Carved pillar, full height, a third of it off the screen edge: the capital and base keep
// their shape, only the fluted shaft stretches
const PILLAR = { w: 40, top: 38, bottom: 81 };
function Pillar({ side, w = 21 }) {
  const k = w / PILLAR.w;
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute bottom-0 -top-[20cqw]"
      style={{
        [side]: `${-w / 3}cqw`,
        width: `${w}cqw`,
        borderStyle: "solid",
        borderWidth: `${PILLAR.top * k}cqw 0 ${PILLAR.bottom * k}cqw`,
        borderImage: `url(/img/art/pillar-carved.webp) ${PILLAR.top} 0 ${PILLAR.bottom} fill / ${PILLAR.top * k}cqw 0 ${PILLAR.bottom * k}cqw stretch`,
        filter: "drop-shadow(1cqw 1.6cqw 1.6cqw rgb(12 3 2 / 0.7))",
      }}
    />
  );
}

// One half of the heavy velvet curtain: gold bullion fringe down the inner edge and along the hem
function Curtain({ side }) {
  const left = side === "left";
  return (
    <div
      className={`i-curtain i-curtain-${left ? "l" : "r"} absolute inset-y-0 w-1/2 ${left ? "left-0 origin-left" : "right-0 origin-right"}`}
      style={{
        filter: "drop-shadow(0 2cqw 3cqw rgb(0 0 0 / 0.55))",
        clipPath: left ? "polygon(0% 0%, 100% 0%, 100% 58%, 100% 100%, 0% 100%)" : "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%, 0% 58%)",
      }}
    >
      <Velvet side={side} />
      <div className={`curtain-fringe-v absolute inset-y-0 w-[1.8cqw] ${left ? "right-0" : "left-0 -scale-x-100"}`} />
      <div className="curtain-fringe absolute inset-x-0 bottom-0 h-[3.4cqw]" />
    </div>
  );
}

// Gold rope tieback with a pair of tassels, shown once the curtain is gathered
function Tieback({ side }) {
  const left = side === "left";
  return (
    <svg
      viewBox="0 0 40 90"
      aria-hidden
      className={`i-tie absolute top-[calc(58%-3cqw)] w-[12cqw] opacity-0 drop-shadow-[0_1cqw_1cqw_rgba(0,0,0,0.6)] ${left ? "left-[10cqw]" : "right-[10cqw] -scale-x-100"}`}
    >
      <defs>
        <linearGradient id={`rope-${side}`} x1="0" x2="1">
          <stop offset="0" stopColor="#8c6424" />
          <stop offset="0.5" stopColor="#f0d48a" />
          <stop offset="1" stopColor="#8c6424" />
        </linearGradient>
      </defs>
      <path d="M2 8 C 14 22, 26 22, 36 10" fill="none" stroke="#e0c27e" strokeWidth="3.2" strokeDasharray="3 1.4" />
      <circle cx="36" cy="10" r="3.4" fill="#c9a45c" stroke="#8c6424" />
      {[24, 32].map((x, i) => (
        <g key={x} transform={`translate(${x} ${20 + i * 6})`}>
          <line x1="0" y1="-4" x2="0" y2="2" stroke="#c9a45c" strokeWidth="1.4" />
          <ellipse cx="0" cy="5" rx="3.6" ry="4" fill={`url(#rope-${side})`} />
          <rect x="-2.6" y="9" width="5.2" height="3" rx="1" fill="#c9a45c" />
          <path d="M-4 12 L-6 40 L6 40 L4 12 Z" fill={`url(#rope-${side})`} />
          <path d="M-4 16 L-5 40 M-1.5 16 L-2 40 M1.5 16 L2 40 M4 16 L5 40" stroke="#8c6424" strokeWidth="0.6" />
        </g>
      ))}
    </svg>
  );
}

// Velvet curtains over the site: a tap parts them onto the Home page,
// which plays its own entrance as they open.
export default function Intro({ onOpen }) {
  const root = useRef(null);
  const s = useRef({ opened: false, tl: null, open: null });
  const tap = () => s.current.open?.();

  useGSAP(
    (ctx, contextSafe) => {
      const open = contextSafe(() => {
        const st = s.current;
        if (st.opened) {
          st.tl?.progress(1); // second tap skips to the site
          return;
        }
        st.opened = true;

        st.tl = gsap
          .timeline({ defaults: { ease: "power3.inOut" } })
          .to(".e-hint", { opacity: 0, y: 8, duration: 0.3 }, 0)
          .to(".e-top", { opacity: 0, y: -16, duration: 0.5, stagger: 0.05 }, 0)
          .to(".e-floor", { opacity: 0, y: 10, duration: 0.5 }, 0.1)
          // the site behind is released (Home starts its own entrance) as the curtains
          // sweep apart, draw in at the waist and are tied back; then it all fades away
          .add(() => onOpen(), 0.35)
          .addLabel("sweep", "<")
          .to(".i-curtain", { scaleX: 0.46, duration: 1.5, ease: "power3.inOut" }, "sweep")
          .to(".i-curtain-l", { clipPath: "polygon(0% 0%, 100% 0%, 72% 58%, 100% 100%, 0% 100%)", duration: 1.1 }, "sweep+=0.3")
          .to(".i-curtain-r", { clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%, 28% 58%)", duration: 1.1 }, "sweep+=0.3")
          .to(".i-tie", { opacity: 1, duration: 0.4 }, "sweep+=0.6")
          .to(root.current, { autoAlpha: 0, duration: 0.8, ease: "power2.out" }, "sweep+=1.4");
      });
      s.current.open = open;

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      // the closed curtains arrive
      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .from(".i-curtain", { scaleY: 0.92, transformOrigin: "50% 0", duration: 1.2, ease: "elastic.out(1, 0.6)" })
        .from(".i-hang", { y: -40, opacity: 0, duration: 0.9, stagger: 0.08, ease: "back.out(1.6)" }, 0.1)
        .from(".e-floor", { y: 24, opacity: 0, duration: 0.8, stagger: 0.08 }, 0.3)
        .from(".e-top", { y: 18, opacity: 0, duration: 0.8, stagger: 0.12 }, 0.4)
        .from(".e-hint", { y: 10, opacity: 0, duration: 0.5 }, 1.1);
    },
    { scope: root }
  );

  return (
    <div
      ref={root}
      onClick={tap}
      className="intro fixed inset-0 z-50 cursor-pointer overflow-hidden [container-type:inline-size]"
      role="dialog"
      aria-label="Welcome — tap to open your invitation"
    >
      {/* the velvet curtains, closed */}
      <Curtain side="left" />
      <Curtain side="right" />

      {/* carved pillars at the edges; peacock diyas hang between them, a jasmine toran across the top */}
      <Pillar side="left" />
      <Pillar side="right" />
      <Art name="peacock-diya" w={11} className="i-hang left-[30cqw] top-[6cqw]" loop="swing" />
      <Art name="peacock-diya" w={11} flip className="i-hang right-[30cqw] top-[6cqw]" loop="swing [animation-delay:-2s]" />
      <Art name="jasmine-toran" w={102} shadow="deep" className="i-hang -left-[1cqw] -top-[1cqw]" />
      <Tieback side="left" />
      <Tieback side="right" />
      <Petals count={6} />

      {/* on the floor: a brass urli of flowers between lit diyas, a kalash at each pillar */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0">
        <Art name="kalash" w={15} shadow="deep" className="e-floor bottom-[1cqw] left-[9cqw]" />
        <Art name="kalash" w={15} flip shadow="deep" className="e-floor bottom-[1cqw] right-[9cqw]" />
        <Art name="diya-2" w={14} shadow="deep" className="e-floor bottom-[1.5cqw] left-[22cqw]" />
        <Art name="diya-2" w={14} flip shadow="deep" className="e-floor bottom-[1.5cqw] right-[22cqw]" />
        <Art name="urli" w={30} shadow="deep" className="e-floor bottom-[1.5cqw] left-[35cqw]" />
      </div>

      {/* on the closed curtains */}
      <div className="pointer-events-none absolute inset-x-0 top-[max(30%,62cqw)] text-center drop-shadow-[0_2px_6px_rgba(40,0,0,0.85)]">
        <p className="e-top font-caps text-[11px] font-semibold tracking-[0.24em] text-gold-soft/90">|| Shri Ganeshay Namah ||</p>
        <p className="e-top gold-text mt-2 font-script text-[34px] font-bold leading-tight">You&apos;re Invited</p>
        <Flourish className="e-top mx-auto mt-1 h-3 w-32 text-[#e0c27e]" />
      </div>

      {/* hint, also the keyboard way in */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          tap();
        }}
        className="e-hint absolute bottom-[26cqw] left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full bg-maroon/80 px-4 py-2 text-[11px] font-semibold tracking-wide text-gold-soft ring-1 ring-gold/60 backdrop-blur"
      >
        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-gold-soft" />
        Tap anywhere to open
      </button>
    </div>
  );
}

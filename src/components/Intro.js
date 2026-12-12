"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { couple } from "@/data/wedding";
import { Petals } from "./Decor";
import { Art } from "./Art";
import { Flourish } from "./Ornate";

gsap.registerPlugin(useGSAP);

// Wavy wax-seal outline (deterministic, so server & client markup match)
const SEAL_PATH = (() => {
  let d = "";
  const n = 96;
  for (let i = 0; i <= n; i++) {
    const t = (i / n) * Math.PI * 2;
    const r = 45 + 3 * Math.sin(t * 13) + 1.4 * Math.sin(t * 5 + 1);
    d += `${i ? "L" : "M"}${(50 + r * Math.cos(t)).toFixed(2)},${(50 + r * Math.sin(t)).toFixed(2)}`;
  }
  return d + "Z";
})();

const AUTO_OPEN_AFTER = 2.8; // seconds — guests can also tap the seal

// Full-height carved pillar: the capital and base keep their shape, only the plain shaft stretches
const PILLAR = { w: 100, top: 132, bottom: 224 };
function Pillar({ className, w, flip = false }) {
  const k = w / PILLAR.w;
  return (
    <div
      aria-hidden
      className={`absolute top-0 bottom-0 ${className}`}
      style={{
        width: `${w}cqw`,
        borderStyle: "solid",
        borderWidth: `${PILLAR.top * k}cqw 0 ${PILLAR.bottom * k}cqw`,
        borderImage: `url(/img/art/pillar.webp) ${PILLAR.top} 0 ${PILLAR.bottom} fill / ${PILLAR.top * k}cqw 0 ${PILLAR.bottom * k}cqw stretch`,
        filter: "drop-shadow(1.1cqw 2cqw 1.6cqw rgb(12 3 2 / 0.75))",
        scale: flip ? "-1 1" : undefined,
      }}
    />
  );
}

// One half of the velvet stage curtain; the inner edge carries the gold vine trim
function Curtain({ side }) {
  const left = side === "left";
  return (
    <div
      className={`i-curtain absolute bottom-0 top-[14cqw] w-1/2 ${left ? "left-0 origin-left" : "right-0 origin-right"}`}
      style={{ filter: "drop-shadow(0 2cqw 3cqw rgb(0 0 0 / 0.55))" }}
    >
      <div className="velvet-curtain absolute inset-0" />
      <div className={`vine-border absolute inset-y-0 w-[4.6cqw] ${left ? "right-0" : "left-0"}`} />
      <div className="curtain-fringe absolute inset-x-0 bottom-0 h-[3.4cqw]" />
    </div>
  );
}

// Velvet curtains over the site: tapping the seal (or waiting) parts them onto the Home page,
// which plays its own entrance as they open.
export default function Intro({ onOpen }) {
  const root = useRef(null);
  const s = useRef({ opened: false, tl: null, auto: null, open: null });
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
        st.auto?.kill();

        st.tl = gsap
          .timeline({ defaults: { ease: "power3.inOut" } })
          .to(".e-hint", { opacity: 0, y: 8, duration: 0.3 }, 0)
          // 1. the seal breaks
          .to(".e-seal", { scale: 1.18, duration: 0.18, ease: "power2.out" }, 0)
          .to(".e-seal", { scale: 0, rotate: 140, opacity: 0, duration: 0.5, ease: "back.in(2)" })
          .to(".e-top", { opacity: 0, y: -16, duration: 0.5, stagger: 0.05 }, "<")
          // 2. the site behind is released (Home starts its own entrance) as the curtains
          //    sweep apart and gather behind the pillars; then the frame fades away
          .add(() => onOpen(), "-=0.15")
          .addLabel("sweep", "<")
          .to(".i-curtain", { scaleX: 0.16, duration: 1.5, ease: "power3.inOut" }, "sweep")
          .to(root.current, { autoAlpha: 0, duration: 0.8, ease: "power2.out" }, "sweep+=1");
      });
      s.current.open = open;

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        onOpen();
        gsap.to(root.current, { autoAlpha: 0, duration: 0.8, delay: 1.5 });
        return;
      }

      // the closed curtains arrive
      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .from(".i-curtain", { scaleY: 0.92, transformOrigin: "50% 0", duration: 1.2, ease: "elastic.out(1, 0.6)" })
        .from(".i-hang", { y: -40, opacity: 0, duration: 0.9, stagger: 0.08, ease: "back.out(1.6)" }, 0.1)
        .from(".e-top", { y: 18, opacity: 0, duration: 0.8, stagger: 0.12 }, 0.3)
        .from(".e-seal", { scale: 0, rotate: -120, duration: 0.8, ease: "back.out(2.2)" }, 0.7)
        .from(".e-hint", { y: 10, opacity: 0, duration: 0.5 }, 1.1);

      s.current.auto = gsap.delayedCall(AUTO_OPEN_AFTER, open);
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
      {/* the valance across the top */}
      <div className="valance-edge absolute inset-x-0 top-0 h-[22cqw]">
        <div className="valance h-full" />
      </div>

      {/* carved pillars, full height, half off each edge; garlands and lanterns from them */}
      <Pillar w={22} className="-left-[11cqw]" />
      <Pillar w={22} flip className="-right-[11cqw]" />
      <Art name="garland-corner" w={34} className="i-hang left-[6cqw] top-[1cqw]" />
      <Art name="garland-corner" w={34} flip className="i-hang right-[6cqw] top-[1cqw]" />
      <Art name="lantern" w={8} className="i-hang left-[13cqw] top-[22cqw]" loop="swing" />
      <Art name="lantern-big" w={8.5} className="i-hang right-[13cqw] top-[22cqw]" loop="swing [animation-delay:-2s]" />
      <Petals count={6} />

      {/* on the closed curtains */}
      <div className="pointer-events-none absolute inset-x-0 top-[62cqw] text-center drop-shadow-[0_2px_6px_rgba(40,0,0,0.85)]">
        <p className="e-top font-caps text-[11px] font-semibold tracking-[0.24em] text-gold-soft/90">|| Shri Ganeshay Namah ||</p>
        <p className="e-top gold-text mt-2 font-script text-[38px] font-bold leading-tight">You&apos;re Invited</p>
        <Flourish className="e-top mx-auto mt-1 h-3 w-32 text-[#e0c27e]" />
      </div>

      {/* the wax seal where the curtains meet */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          tap();
        }}
        className="e-seal absolute left-1/2 top-[max(52%,98cqw)] h-[22cqw] w-[22cqw] -translate-x-1/2 -translate-y-1/2"
        aria-label="Open invitation"
      >
        <span className="absolute inset-0 animate-ping rounded-full bg-gold-soft/30 [animation-duration:2.2s]" />
          <svg viewBox="0 0 100 100" className="relative h-full w-full drop-shadow-[0_6px_10px_rgba(0,0,0,0.45)]" aria-hidden>
            <defs>
              <radialGradient id="wax" cx="38%" cy="32%" r="75%">
                <stop offset="0" stopColor="#f4dca6" />
                <stop offset="0.55" stopColor="#c9a05a" />
                <stop offset="1" stopColor="#8e6a2f" />
              </radialGradient>
            </defs>
            <path d={SEAL_PATH} fill="url(#wax)" />
            <circle cx="50" cy="50" r="33" fill="none" stroke="#6a0a0c" strokeOpacity="0.55" strokeWidth="1.2" />
            <circle cx="50" cy="50" r="29" fill="none" stroke="#fff3d6" strokeOpacity="0.35" strokeWidth="2" />
            <text x="50" y="59" textAnchor="middle" fontFamily="var(--font-caps)" fontSize="26" fontWeight="700" fill="#6a0a0c" letterSpacing="1">
              {couple.initials}
            </text>
            <ellipse cx="36" cy="28" rx="12" ry="5" fill="#ffffff" opacity="0.18" transform="rotate(-30 36 28)" />
          </svg>
      </button>

      {/* hint */}
      <p className="e-hint absolute bottom-[9vh] left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full bg-maroon/80 px-4 py-2 text-[11px] font-semibold tracking-wide text-gold-soft ring-1 ring-gold/60 backdrop-blur">
        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-gold-soft" />
        Tap the seal to open
      </p>
    </div>
  );
}

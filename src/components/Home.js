"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { couple } from "@/data/wedding";
import { Divider } from "./Decor";
import { LiveBanner } from "./Itinerary";

gsap.registerPlugin(useGSAP);

// Home = the invitation's last page, rebuilt from separate pieces:
// CSS walls and ledge, the velvet dome and painted water, and the cut-out artwork in /img/art.
// Every word is live text. Units are cqw (% of screen width): the floor and pond are
// anchored to the bottom, the walls and arch crown to the top, and the arch body
// stretches in between, so taller phones simply get a taller arch.

// The velvet dome (/img/art/dome.webp, 484x929) drawn as a border-image: the crown
// (top 262px) and the gold sides keep their shape, only the plain velvet middle stretches.
const DOME = { w: 484, top: 262, side: 9, bottom: 10 };
function Arch({ className, width, dim = false }) {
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
function Art({ name, w, h, className = "", loop = "", shadow = "soft", flip = false }) {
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

export default function Home({ ready, live, onGo }) {
  const root = useRef(null);

  useGSAP(
    () => {
      if (!ready) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .from(".s-arch", { opacity: 0, y: 24, duration: 1.1 }, 0)
        .from(".s-garland", { yPercent: -40, opacity: 0, duration: 1.2 }, 0.2)
        .from(".s-jharokha", { x: 40, opacity: 0, duration: 1.1 }, 0.2)
        .from(".s-left", { x: -60, opacity: 0, duration: 1.1, stagger: 0.08 }, 0.3)
        .from(".s-right", { x: 60, opacity: 0, duration: 1.1, stagger: 0.08 }, 0.3)
        .from(".s-peacock", { y: 18, opacity: 0, duration: 1 }, 0.6)
        .from(".s-float", { y: 10, opacity: 0, duration: 0.8, stagger: 0.06 }, 0.7)
        .from(".s-line", { y: 14, opacity: 0, duration: 0.7, stagger: 0.08 }, 0.8)
        .from(".s-live", { y: 16, opacity: 0, duration: 0.7 }, 1.3);
    },
    { scope: root, dependencies: [ready] }
  );

  return (
    <div ref={root} className="[container-type:inline-size]">
      <section className="wall-green relative min-h-[max(100dvh,224cqw)] overflow-hidden">
        {/* left: gold-vine border strip and the maroon/ivory checker wall */}
        <div className="vine-border absolute bottom-[56.6cqw] left-0 top-0 w-[4cqw]" />
        <div className="wall-checker absolute bottom-[56.6cqw] left-[4cqw] top-0 w-[41cqw]" />
        {/* the second, deeper arch opening under the checker wall */}
        <Arch className="s-arch bottom-[56.6cqw] left-[4cqw] h-[70cqw]" width={58} dim />

        {/* the main arch */}
        <Arch className="s-arch bottom-[56.6cqw] left-[19cqw] top-[14cqw]" width={60} />

        {/* right: carved jharokha window, standing in front of the arch's edge */}
        <Art name="jharokha" w={30} shadow="deep" className="s-jharokha left-[76cqw] top-[19cqw]" />

        {/* jasmine vine hanging from the top-left corner */}
        <Art name="garland-corner" w={33} shadow="deep" className="s-garland -top-[1cqw] left-[3cqw]" />

        {/* ── live text inside the arch ── */}
        <div className="absolute bottom-[107cqw] left-[22cqw] right-[24cqw] top-[31cqw] z-20 flex flex-col items-center text-center">
          <p className="s-line font-caps text-[2.1cqw] font-semibold tracking-[0.14em] text-[#e6c483]">|| Shri Ganeshay Namah ||</p>
          <div className="flex flex-1 flex-col items-center justify-center py-[2cqw]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/img/motif-gold.webp" alt="" className="s-line h-[14cqw] w-auto" />
            <p className="s-line mt-[2.6cqw] font-caps text-[2.6cqw] font-semibold tracking-[0.16em] text-[#e6c483]">With love</p>
            <h1 className="mt-[1cqw] font-script font-bold leading-[0.95]">
              <span className="s-line gold-text block text-[8.2cqw]">{couple.groom}</span>
              <span className="s-line block font-serif text-[5cqw] font-medium italic text-[#e6c483]">&amp;</span>
              <span className="s-line gold-text block text-[8.2cqw]">{couple.bride}</span>
            </h1>
            <p className="s-line mt-[2.4cqw] font-caps text-[2.75cqw] font-semibold tracking-[0.08em] text-[#efd59f]">{couple.dateLine}</p>
            <p className="s-line mt-[0.6cqw] font-caps text-[2.75cqw] font-semibold tracking-[0.1em] text-[#efd59f]/90">{couple.location}</p>
            <Divider className="s-line mt-[1.6cqw] scale-[0.8]" tone="#e6c483" />
          </div>
          <button onClick={() => onGo("itinerary")} className="s-live block w-full text-left" aria-label="Open the itinerary">
            <LiveBanner live={live} centered />
          </button>
        </div>

        {/* right side greenery behind the railing */}
        <Art name="banana-small" w={32} className="s-right -right-[6cqw] bottom-[53cqw]" loop="sway-b [animation-delay:-3s]" />
        <Art name="lotus-plant-a" w={15} className="s-right bottom-[55.5cqw] left-[69cqw]" loop="sway-b [animation-delay:-1s]" />
        <Art name="lattice" w={27} shadow="deep" className="s-right -right-[3cqw] bottom-[56cqw]" />

        {/* peacock on its carved pedestal, lotuses beside it */}
        <Art name="lotus-plant-a" w={19} className="s-right bottom-[55.5cqw] left-[55cqw]" loop="sway-b [animation-delay:-4s]" />
        <Art name="lotus-plant-b" w={19} className="s-right bottom-[55cqw] left-[62cqw]" loop="sway-b [animation-delay:-2.5s]" />
        <Art name="pedestal" w={16} h={29} shadow="deep" className="s-peacock bottom-[56cqw] left-[44cqw]" />
        <Art name="peacock" w={28} shadow="deep" className="s-peacock bottom-[52.6cqw] left-[31.8cqw]" />

        {/* frieze + stone ledge */}
        <div className="frieze absolute inset-x-0 bottom-[50.8cqw] h-[5.8cqw]" />
        <div className="ledge absolute inset-x-0 bottom-[45cqw] h-[5.8cqw]" />

        {/* the pond: painted water with lily pads and reflections */}
        <div className="water absolute inset-x-0 bottom-0 h-[45cqw] overflow-hidden" />
        <Art name="fountain" w={32} shadow="water" className="s-right bottom-[32cqw] left-[67cqw]" loop="shimmer" />

        {/* left banana plant */}
        <Art name="banana-big" w={46} shadow="deep" className="s-left -left-[9cqw] bottom-[34cqw]" loop="sway-b" />
        {/* lotus bush in the front-left corner of the pond: leafy plants overlapped
            so leaves fill the gaps between the flowers */}
        <Art name="lotus-plant-b" w={22} flip className="s-left bottom-[24cqw] -left-[4cqw]" loop="sway-b [animation-delay:-1s]" />
        <Art name="lotus-plant-a" w={20} className="s-left bottom-[17cqw] left-[3cqw]" loop="sway-b [animation-delay:-2s]" />
        <Art name="lotus-plant-b" w={22} className="s-left bottom-[15cqw] left-[9cqw]" loop="sway-b [animation-delay:-3.5s]" />
        <Art name="lotus-plant-b" w={18} flip className="s-left bottom-[13cqw] -left-[2cqw]" loop="sway-b" />
      </section>
    </div>
  );
}

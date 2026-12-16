"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

// The carved pillar from the invitation PSD, full height and partly off the screen edge: its
// bracket, capital and base keep their shape, only the plain shaft stretches
const PILLAR = { w: 182, top: 740, bottom: 420 };
function Pillar({ side, w = 20 }) {
  const k = w / PILLAR.w;
  const left = side === "left";
  return (
    <div
      aria-hidden
      className={`e-pillar e-pillar-${left ? "l" : "r"} pointer-events-none absolute inset-y-0`}
      style={{ [side]: "-6cqw", width: `${w}cqw`, filter: "drop-shadow(0 1cqw 2cqw rgb(12 3 2 / 0.75))" }}
    >
      <div
        className={`h-full w-full ${left ? "" : "-scale-x-100"}`}
        style={{
          borderStyle: "solid",
          borderWidth: `${PILLAR.top * k}cqw 0 ${PILLAR.bottom * k}cqw`,
          borderImage: `url(/img/psd/pillar.webp) ${PILLAR.top} 0 ${PILLAR.bottom} fill / ${PILLAR.top * k}cqw 0 ${PILLAR.bottom * k}cqw stretch`,
        }}
      />
    </div>
  );
}

// The red arch (88cqw wide, its sides tucked behind the pillars): its scalloped head keeps its shape, the straight sides stretch
const FRAME = { top: 400, side: 30, bottom: 30 };
const FK = 88 / 679;

// The invitation's red arch on its green wall, over the site: a tap draws the pillars aside
// and the wall fades
// onto the Home page, which plays its own entrance as it opens.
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
          .to(".e-words", { opacity: 0, scale: 1.05, duration: 0.6 }, 0)
          // the site behind is released (Home starts its own entrance) as the wall clears
          .add(() => onOpen(), 0.35)
          .to(".e-flowers", { y: -40, opacity: 0, duration: 0.8 }, 0.2)
          .to(".e-pillar-l", { xPercent: -100, duration: 1.3 }, 0.35)
          .to(".e-pillar-r", { xPercent: 100, duration: 1.3 }, 0.35)
          .to(".e-wall", { opacity: 0, duration: 1.1, ease: "power2.inOut" }, 0.45)
          .set(root.current, { autoAlpha: 0 });
      });
      s.current.open = open;

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .from(".e-pillar-l", { xPercent: -60, duration: 1.1 }, 0)
        .from(".e-pillar-r", { xPercent: 60, duration: 1.1 }, 0)
        .from(".e-frame", { y: 40, opacity: 0, duration: 1 }, 0)
        .from(".e-flowers", { y: -30, opacity: 0, duration: 0.9 }, 0.3)
        .from(".e-words", { y: 20, opacity: 0, duration: 1 }, 0.4)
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
      {/* the green vine wall, and the gold-edged red arch filling the space between the pillars */}
      <div className="e-wall absolute inset-0 bg-forest bg-[url(/img/psd/green.webp)] bg-[length:50cqw_auto] bg-top">
        <div
          aria-hidden
          className="e-frame absolute bottom-[7cqw] left-[6cqw] top-[7cqw] w-[88cqw]"
          style={{
            borderStyle: "solid",
            borderWidth: `${FRAME.top * FK}cqw ${FRAME.side * FK}cqw ${FRAME.bottom * FK}cqw`,
            borderImage: `url(/img/psd/frame.webp) ${FRAME.top} ${FRAME.side} ${FRAME.bottom} fill / ${FRAME.top * FK}cqw ${FRAME.side * FK}cqw ${FRAME.bottom * FK}cqw stretch`,
            filter: "drop-shadow(0 1.2cqw 2cqw rgb(4 10 4 / 0.8))",
          }}
        />
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/img/psd/invite-lettering.webp"
        alt="Shri Ganeshay Namah. With the divine blessings of Pithad Maa, we invite you to share with us a celebration of love and commitment on the joyous occasion of the wedding ceremony of Tapan, son of Anju ben and Devshi bhai Bhatu, and Rajvi, daughter of Vijya ben and Kishor bhai Chavda."
        className="e-words absolute inset-x-0 bottom-[30cqw] top-[42cqw] m-auto w-[70cqw]"
      />

      <Pillar side="left" />
      <Pillar side="right" />

      {/* the jasmine from the invitation's corner, hanging over the pillar tops */}
      {["-left-[2cqw]", "-right-[2cqw] -scale-x-100"].map((c) => (
        <div key={c} aria-hidden className={`pointer-events-none absolute top-0 w-[42cqw] ${c}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/img/psd/corner-flowers.webp" alt="" className="e-flowers w-full drop-shadow-[0_0.8cqw_1cqw_rgba(0,0,0,0.6)]" />
        </div>
      ))}

      {/* hint, also the keyboard way in */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          tap();
        }}
        className="e-hint absolute bottom-[15cqw] left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full bg-maroon/80 px-4 py-2 text-[11px] font-semibold tracking-wide text-gold-soft ring-1 ring-gold/60 backdrop-blur"
      >
        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-gold-soft" />
        Tap anywhere to open
      </button>
    </div>
  );
}

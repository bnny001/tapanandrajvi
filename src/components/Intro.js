"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import Petals from "./Petals";
import { Art } from "./Art";
import { Emblem, FountainRings, FountainWater, OPENING_LEAVES, Sparkles, SwayingLeaves, WaterShine } from "./Motion";

gsap.registerPlugin(useGSAP);

// The opening page: the invitation's fountain card (1281 x 1761, from the client's 8x11 artwork, its
// lettering and the floral band behind the fountain cleared) with "You are Invited" and the emblem in the arch.
// It is a little wider than a phone screen; its pond carries on below it. A tap moves in through
// the arch onto the Home page, which plays its own entrance behind it.

const NAV = "(84px + env(safe-area-inset-bottom))"; // pond at the foot, as deep as the app's menu bar
const WATER = "76px"; // open water kept above that
// The card is drawn as large as the screen allows, so only a strip of water shows: wider
// than the screen if need be, trimming at most 6% off each side (the outer window edges).
const CARD_W = `clamp(100cqw, (100cqh - ${NAV} - ${WATER}) * 1281 / 1761, 113cqw)`;
const CARD_H = `(${CARD_W} * 1761 / 1281)`;

export default function Intro({ onTap, onOpen }) {
  const root = useRef(null);
  const s = useRef({ opened: false, tl: null, open: null });
  const tap = () => s.current.open?.();

  useGSAP(
    (ctx, contextSafe) => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      s.current.open = contextSafe(() => {
        const st = s.current;
        if (st.opened) {
          st.tl?.progress(1); // second tap skips to the site
          return;
        }
        st.opened = true;
        onTap?.(); // inside the tap itself, so the browser lets the music start
        st.tl = gsap.timeline({ defaults: { ease: "power2.inOut" } }).to(".e-hint", { opacity: 0, duration: 0.3 }, 0);
        st.tl.to(".e-petals", { opacity: 0, duration: 0.6 }, 0.2);
        if (!reduced) st.tl.to(".e-cover", { scale: 1.7, duration: 1.5 }, 0);
        st.tl.add(() => onOpen(), 0.5).to(root.current, { autoAlpha: 0, duration: 0.9 }, 0.6);
      });

      if (reduced) return;
      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .from(".e-art", { scale: 1.06, duration: 2.2, ease: "power2.out" }, 0)
        .from(".e-words", { opacity: 0, y: 16, duration: 1.2 }, 0.3)
        .from(".e-hang", { y: -30, opacity: 0, duration: 1, stagger: 0.1, ease: "back.out(1.6)" }, 0.5)
        .from(".e-hint", { opacity: 0, y: 10, duration: 0.5 }, 1.1);
    },
    { scope: root }
  );

  return (
    <div
      ref={root}
      onClick={tap}
      className="intro fixed inset-0 z-50 cursor-pointer overflow-hidden bg-[#26372d] [container-type:size]"
      role="dialog"
      aria-label="Welcome — tap to open your invitation"
    >
      <div className="e-cover absolute inset-0" style={{ transformOrigin: "50% 35%" }}>
        {/* the pond, continued below the card: open water from the same painting's larger page
            (only its upright lotuses, alternating with a mirrored copy), faded in over the card's foot */}
        <div
          aria-hidden
          className="absolute inset-x-0 bottom-0 z-10 [mask-image:linear-gradient(transparent,#000_6cqw)]"
          style={{
            top: `calc(${CARD_H} - 6cqw)`,
            background: `url(/img/psd/pond-tile.webp) 50% 0 / calc(${CARD_W}) auto repeat-y`,
          }}
        />
        <div aria-hidden className="pond-ripple absolute inset-x-0 bottom-0 z-10" style={{ top: `calc(${CARD_H} * 0.9)` }} />
        {/* light moving over the water */}
        <WaterShine className="inset-x-0 bottom-0 z-10" style={{ top: `calc(${CARD_H} * 0.9)` }} />
        <div
          className="absolute top-0"
          style={{ width: `calc(${CARD_W})`, height: `calc(${CARD_H})`, left: `calc(50% - ${CARD_W} / 2)` }}
        >
          {/* the art breathes slowly once it has settled */}
          <div className="breathe absolute inset-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/img/psd/opening-bg.webp" alt="" fetchPriority="high" draggable={false} className="e-art h-full w-full select-none" />
            {/* the painted banana leaves, cut out of the card so they sway from their stems,
                and the fountain's water flowing, rings spreading from its foot */}
            <SwayingLeaves items={OPENING_LEAVES} />
            <FountainRings />
            <FountainWater />
          </div>
          {/* jasmine garlands in the top corners and lanterns in the arch, gently swinging */}
          <Art name="garland-corner" w={24} className="e-hang left-0 top-0" loop="swing swing-slower" />
          <Art name="garland-corner" w={24} flip className="e-hang right-0 top-0" loop="swing swing-slower [animation-delay:-4.25s]" />
          <Art name="lantern" w={5.5} className="e-hang left-[15%] -top-[1%]" loop="swing swing-slow" />
          <Art name="lantern" w={5.5} className="e-hang right-[15%] -top-[1%]" loop="swing swing-slow [animation-delay:-3.5s]" />
          <Sparkles className="inset-x-[16%] top-[8%] h-[45%]" />
          <h1 className="e-words absolute inset-x-[14%] top-[12.5%] text-center">
            <span className="block font-caps text-[5.4cqw] font-semibold tracking-[0.16em] text-gold-soft">You are</span>
            <span className="gold-shine mt-[1cqw] block pb-[2cqw] font-script text-[12.5cqw] font-bold leading-none">Invited</span>
          </h1>
          {/* the wedding's paisley emblem, between the words and the fountain's jet, growing up from its stem */}
          <div className="grow-up absolute inset-x-0 top-[31%] h-[30%]">
            <Emblem className="mx-auto h-full" />
          </div>
        </div>
      </div>

      <Petals className="e-petals z-[15]" />

      {/* hint, also the keyboard way in */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          tap();
        }}
        className="e-hint absolute inset-x-0 z-20 bottom-[max(28px,env(safe-area-inset-bottom))] mx-auto flex w-fit items-center gap-2 whitespace-nowrap rounded-full bg-maroon/80 px-4 py-2 text-[11px] font-semibold tracking-wide text-gold-soft ring-1 ring-gold/60 backdrop-blur"
      >
        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-gold-soft" />
        Tap Anywhere To Open
      </button>
    </div>
  );
}

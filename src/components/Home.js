"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { couple } from "@/data/wedding";
import { LiveBanner } from "./Itinerary";

gsap.registerPlugin(useGSAP);

// Home = the invitation's first page (after the cover), exactly as printed: rendered from the client's
// 8x11 artwork (design/invitation-8x11.eps), its lettering included.
// The card is 1281 x 1761, a little wider than a phone screen; its pond carries on below
// it down to the menu, with the countdown floating on the water.

const NAV = "(84px + env(safe-area-inset-bottom))"; // room the fixed menu bar takes
const WATER = "76px"; // open water kept between the card and the menu
// The card is drawn as large as the screen allows, so only a strip of water shows: wider
// than the screen if need be, trimming at most 6% off each side (the outer window edges).
const CARD_W = `clamp(100cqw, (100cqh - ${NAV} - ${WATER}) * 1281 / 1761, 113cqw)`;
const CARD_H = `(${CARD_W} * 1761 / 1281)`;
const FREE = `(100cqh - ${CARD_H} - ${NAV})`; // pond showing between the card and the menu

export default function Home({ ready, live, onGo }) {
  const root = useRef(null);

  useGSAP(
    () => {
      if (!ready) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .from(".s-card", { opacity: 0, scale: 1.04, duration: 1.2 }, 0)
        .from(".s-live", { y: 16, opacity: 0, duration: 0.7 }, 0.8);
    },
    { scope: root, dependencies: [ready] }
  );

  return (
    <div ref={root} className="relative h-dvh overflow-hidden bg-[#26372d] [container-type:size]">
      {/* the pond, continued below the card down to the menu: open water from the same
          painting's larger page, faded in over the card's foot */}
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 z-10 [mask-image:linear-gradient(transparent,#000_6cqw)]"
        style={{
          top: `calc(${CARD_H} - 6cqw)`,
          background: `url(/img/psd/home-pond.webp) 50% 0 / calc(${CARD_W}) auto repeat-y`,
        }}
      />
      <div aria-hidden className="pond-ripple absolute z-10 inset-x-0 bottom-0" style={{ top: `calc(${CARD_H} * 0.9)` }} />

      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/img/psd/home-card.webp"
        alt=""
        draggable={false}
        className="s-card absolute top-0 block max-w-none select-none"
        style={{ width: `calc(${CARD_W})`, height: `calc(${CARD_H})`, left: `calc(50% - ${CARD_W} / 2)` }}
      />
      {/* the card's words, for screen readers (the printed lettering is part of the picture) */}
      <div className="sr-only">
        <p>Shri Ganeshay Namah</p>
        <p>
          With the divine blessings of Pithad Maa, we invite you to share with us a celebration of love &amp;
          commitment on the joyous occasion of the wedding ceremony of
        </p>
        <h1>
          {couple.groom} (son of Anju ben &amp; Devshi bhai Bhatu) &amp; {couple.bride} (daughter of Vijya ben
          &amp; Kishor bhai Chavda)
        </h1>
        <p>
          {couple.dateLine}, {couple.location}
        </p>
      </div>

      {/* the countdown: centred on the open water when there is room, else on the card's own pond */}
      <button
        onClick={() => onGo("itinerary")}
        aria-label="Open the itinerary"
        className="s-live absolute left-1/2 z-20 block w-[min(78%,340px)] -translate-x-1/2"
        style={{ bottom: `calc(${NAV} + max(10px, (${FREE} - 64px) / 2))` }}
      >
        <LiveBanner live={live} centered />
      </button>
    </div>
  );
}

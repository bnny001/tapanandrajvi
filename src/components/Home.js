"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { couple } from "@/data/wedding";
import { LiveBanner } from "./Itinerary";

gsap.registerPlugin(useGSAP);

// Home = the invitation's cover page (its text-free artwork, 1284 x 2500) filling the screen,
// with the client's motif, names, dates and venue set in the arch, and the countdown above the menu.
export default function Home({ ready, live, onGo }) {
  const root = useRef(null);

  useGSAP(
    () => {
      if (!ready) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .from(".s-art", { scale: 1.06, duration: 1.8, ease: "power2.out" }, 0)
        .from(".s-words", { opacity: 0, y: 16, duration: 1.1 }, 0.4)
        .from(".s-live", { y: 16, opacity: 0, duration: 0.7 }, 0.8);
    },
    { scope: root, dependencies: [ready] }
  );

  return (
    <div ref={root} className="relative h-dvh overflow-hidden bg-[#5c0303] [container-type:size]">
      {/* the page covers the screen from the top down; everything on it is placed in % of the page */}
      <div className="absolute left-1/2 top-0 aspect-[1284/2500] w-[max(100cqw,calc(100cqh*1284/2500))] -translate-x-1/2">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/img/psd/cover.webp" alt="" draggable={false} className="s-art absolute inset-0 h-full w-full select-none" />
        <h1 className="sr-only">
          {couple.groom} &amp; {couple.bride}, {couple.dateLine}, {couple.location}
        </h1>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/img/psd/cover-lettering.webp" alt="" draggable={false} className="s-words absolute left-[32%] top-[17%] w-[43%] select-none" />
      </div>

      <button
        onClick={() => onGo("itinerary")}
        aria-label="Open the itinerary"
        className="s-live absolute left-1/2 z-20 block w-[min(78%,340px)] -translate-x-1/2"
        style={{ bottom: "calc(84px + env(safe-area-inset-bottom) + 10px)" }}
      >
        <LiveBanner live={live} centered />
      </button>
    </div>
  );
}

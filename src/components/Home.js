"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { couple } from "@/data/wedding";
import { LiveBanner } from "./Itinerary";
import { Art } from "./Art";
import { COVER_LEAVES, Sparkles, SwayingLeaves, WaterShine } from "./Motion";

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
        .from(".s-hang", { y: -30, opacity: 0, duration: 1, stagger: 0.12, ease: "back.out(1.6)" }, 0.6)
        .from(".s-live", { y: 16, opacity: 0, duration: 0.7 }, 0.8);
    },
    { scope: root, dependencies: [ready] }
  );

  return (
    <div ref={root} className="relative h-dvh overflow-hidden bg-[#5c0303] [container-type:size]">
      {/* the page covers the screen from the top down; everything on it is placed in % of the page */}
      <div className="absolute left-1/2 top-0 aspect-[1284/2500] w-[max(100cqw,calc(100cqh*1284/2500))] -translate-x-1/2">
        <div className="breathe absolute inset-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/img/psd/cover-bg.webp" alt="" draggable={false} className="s-art absolute inset-0 h-full w-full select-none" />
          {/* the painted jasmine vines and banana plant, cut out so they sway */}
          <SwayingLeaves items={COVER_LEAVES} />
        </div>
        <h1 className="sr-only">
          {couple.groom} &amp; {couple.bride}, {couple.dateLine}, {couple.location}
        </h1>
        {/* the lettering unrolls once the invitation opens, then a soft gleam passes over its gold
            now and then (masked to its shapes) */}
        <div className={`absolute left-[32%] top-[17%] aspect-[560/760] w-[43%] ${ready ? "unroll" : ""}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/img/psd/cover-lettering.webp" alt="" draggable={false} className="h-full w-full select-none" />
          <div
            aria-hidden
            className="gleam absolute inset-0"
            style={{ maskImage: "url(/img/psd/cover-lettering.webp)", WebkitMaskImage: "url(/img/psd/cover-lettering.webp)" }}
          />
        </div>
        {/* lanterns swinging in the two side arches, sparkles in the velvet arch, light on the pond */}
        <Art name="lantern" w={6} className="s-hang left-[6.5%] top-[19.5%]" loop="swing swing-slow" />
        <Art name="lantern" w={6} className="s-hang right-[6.5%] top-[19.5%]" loop="swing swing-slow [animation-delay:-3.5s]" />
        <Sparkles className="left-[28%] right-[22%] top-[8%] h-[40%]" />
        <WaterShine className="right-0 top-[78%] h-[12%] w-[14%]" />
      </div>

      <button
        onClick={() => onGo("itinerary")}
        aria-label="Open the itinerary"
        className="s-live absolute left-1/2 z-20 block w-[min(78%,340px)] -translate-x-1/2"
        style={{ bottom: "calc(84px + env(safe-area-inset-bottom) + 10px)" }}
      >
        <LiveBanner live={live} centered ready={ready} />
      </button>
    </div>
  );
}

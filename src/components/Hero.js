"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { couple } from "@/data/wedding";
import { Divider } from "./Decor";

gsap.registerPlugin(useGSAP);

const titles = {
  itinerary: { title: "Itinerary", sub: "Your schedule, day by day" },
  venues: { title: "Venues", sub: "Tap any venue for directions" },
  dining: { title: "Dining", sub: "Menus for every meal, every day" },
};

export default function Hero({ tab, ready }) {
  const root = useRef(null);

  useGSAP(
    () => {
      if (!ready) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from(".h-motif", { scale: 0.6, opacity: 0, rotate: -8, duration: 1.2 }).from(
        ".h-item",
        { y: 18, opacity: 0, duration: 0.8, stagger: 0.08 },
        0.15
      );
    },
    { scope: root, dependencies: [ready, tab] }
  );

  return (
    <header ref={root} className="velvet relative overflow-hidden pt-[env(safe-area-inset-top)]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/img/motif-gold.webp"
        alt=""
        className="h-motif pointer-events-none absolute left-1/2 top-3 h-36 w-36 -translate-x-1/2 opacity-[0.13]"
      />
      <div className="relative px-6 pb-5 pt-9 text-center">
        <p className="h-item font-caps text-[13px] font-semibold tracking-[0.12em] text-gold-soft/85">
          {couple.groom} &amp; {couple.bride}
        </p>
        <h1 className="h-item gold-text mt-1 font-script text-[34px] font-bold leading-none">{titles[tab].title}</h1>
        <p className="h-item mt-1.5 font-serif text-[15px] italic text-[#f3e3c3]/80">{titles[tab].sub}</p>
        <Divider className="h-item mt-3" tone="var(--color-gold-soft)" />
      </div>

      {/* scalloped edge into the ivory page */}
      <svg className="relative block h-4 w-full text-[#fbf4e6]" viewBox="0 0 120 8" preserveAspectRatio="none" aria-hidden>
        <path
          fill="currentColor"
          d={"M0 8 V4 " + Array.from({ length: 12 }, (_, i) => `Q${i * 10 + 5} -2 ${i * 10 + 10} 4`).join(" ") + " V8 Z"}
        />
      </svg>
    </header>
  );
}

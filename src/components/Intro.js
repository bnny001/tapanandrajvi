"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

// The invitation's cover (its text-free page artwork, 1284 x 2500) fills the screen, with the
// client's own motif and lettering set in the arch. A tap moves in through the arch onto the
// Home page, which plays its own entrance behind it.
export default function Intro({ onOpen }) {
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
        st.tl = gsap.timeline({ defaults: { ease: "power2.inOut" } }).to(".e-hint", { opacity: 0, duration: 0.3 }, 0);
        if (!reduced) st.tl.to(".e-cover", { scale: 1.7, duration: 1.5 }, 0);
        st.tl.add(() => onOpen(), 0.5).to(root.current, { autoAlpha: 0, duration: 0.9 }, 0.6);
      });

      if (reduced) return;
      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .from(".e-art", { scale: 1.06, duration: 2.2, ease: "power2.out" }, 0)
        .from(".e-words", { opacity: 0, y: 16, duration: 1.2 }, 0.3)
        .from(".e-hint", { opacity: 0, y: 10, duration: 0.5 }, 1.1);
    },
    { scope: root }
  );

  return (
    <div
      ref={root}
      onClick={tap}
      className="intro fixed inset-0 z-50 cursor-pointer overflow-hidden bg-[#5c0303] [container-type:size]"
      role="dialog"
      aria-label="Welcome — tap to open your invitation"
    >
      {/* the page covers the screen; everything on it is placed in % of the page */}
      <div
        className="e-cover absolute left-1/2 top-1/2 aspect-[1284/2500] w-[max(100cqw,calc(100cqh*1284/2500))] -translate-x-1/2 -translate-y-1/2"
        style={{ transformOrigin: "52.5% 40%" }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/img/psd/cover.webp" alt="" fetchPriority="high" draggable={false} className="e-art absolute inset-0 h-full w-full select-none" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/img/psd/cover-lettering.webp"
          alt="Tapan & Rajvi. 26th, 27th & 28th January, 2027. ITC Mementos, Udaipur"
          draggable={false}
          className="e-words absolute left-[32%] top-[17%] w-[43%] select-none"
        />
      </div>

      {/* hint, also the keyboard way in */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          tap();
        }}
        className="e-hint absolute inset-x-0 bottom-[max(28px,env(safe-area-inset-bottom))] mx-auto flex w-fit items-center gap-2 whitespace-nowrap rounded-full bg-maroon/80 px-4 py-2 text-[11px] font-semibold tracking-wide text-gold-soft ring-1 ring-gold/60 backdrop-blur"
      >
        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-gold-soft" />
        Tap anywhere to open
      </button>
    </div>
  );
}

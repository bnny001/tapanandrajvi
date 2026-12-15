"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Arch, Art } from "./Art";

gsap.registerPlugin(useGSAP);

// Page header scene shared by Venues and Dining, a third of the screen: the damask wall, the velvet dome,
// carved pillars half off each edge with lanterns, flowers at their feet, and the
// maroon vine band below. `wide` tucks the dome's sides behind the pillars. Children go inside the dome (position them in cqw);
// give dome art the class "v-in" and text lines "v-line" to animate them in.
// Carved pillar, full height and half off the edge: the capital and base keep their shape,
// only the fluted shaft stretches
const PILLAR = { w: 40, top: 38, bottom: 81 };
function Pillar({ side, w = 18.6 }) {
  const k = w / PILLAR.w;
  return (
    <div
      aria-hidden
      className="v-side absolute inset-y-0"
      style={{
        [side]: `${-w / 2}cqw`,
        width: `${w}cqw`,
        borderStyle: "solid",
        borderWidth: `${PILLAR.top * k}cqw 0 ${PILLAR.bottom * k}cqw`,
        borderImage: `url(/img/art/pillar-carved.webp) ${PILLAR.top} 0 ${PILLAR.bottom} fill / ${PILLAR.top * k}cqw 0 ${PILLAR.bottom * k}cqw stretch`,
        filter: "drop-shadow(1cqw 1.6cqw 1.6cqw rgb(12 3 2 / 0.7))",
      }}
    />
  );
}

export default function SceneHeader({ children, wide = false }) {
  const root = useRef(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from(".v-arch", { y: 30, opacity: 0, duration: 0.9 })
        .from(".v-in", { y: 16, opacity: 0, duration: 0.9, stagger: 0.08 }, "-=0.5")
        .from(".v-side", { opacity: 0, duration: 0.8, stagger: 0.08 }, "-=0.7")
        .from(".v-flower", { y: 24, opacity: 0, duration: 0.8, stagger: 0.06, ease: "back.out(1.6)" }, "-=0.5")
        .from(".v-hang", { y: -40, opacity: 0, duration: 0.9, stagger: 0.1, ease: "back.out(1.6)" }, "-=0.8")
        .from(".v-line", { opacity: 0, duration: 0.8, stagger: 0.07, ease: "power1.out" }, "-=0.6");
    },
    { scope: root }
  );

  return (
    <div ref={root} className="[container-type:inline-size]">
      <header className="page-header wall-green relative overflow-hidden">
        <Arch
          className={`v-arch bottom-0 top-[2cqw] ${wide ? "left-[6cqw]" : "left-[22cqw]"}`}
          width={wide ? 88 : 56} // wide: the dome's sides tuck behind the pillars
        />
        {children}

        <Pillar side="left" />
        <Pillar side="right" />
        <Art name="lantern" w={7} className="v-hang left-[11cqw] -top-[1cqw]" loop="swing" />
        <Art name="lantern-big" w={7.5} className="v-hang right-[11cqw] -top-[1cqw]" loop="swing [animation-delay:-2s]" />

        {/* flowers at the pillars' feet */}
        <Art name="lotus-plant-b" w={20} className="v-flower -left-[5cqw] bottom-0" loop="sway-b" />
        <Art name="flower-bush" w={17} className="v-flower bottom-0 left-[8cqw]" loop="sway-b [animation-delay:-3s]" />
        <Art name="flower-bush" w={17} flip className="v-flower bottom-0 right-[8cqw]" loop="sway-b [animation-delay:-1s]" />
        <Art name="lotus-plant-b" w={20} flip className="v-flower -right-[5cqw] bottom-0" loop="sway-b [animation-delay:-4s]" />
      </header>
      <div className="vine-border-x relative h-[4.6cqw]" aria-hidden />
    </div>
  );
}

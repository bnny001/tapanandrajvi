"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Arch, Art } from "./Art";

gsap.registerPlugin(useGSAP);

// Page header scene shared by Venues and Dining: the damask wall, the velvet dome, carved
// pillars half off each edge with garlands and lanterns, flowers at their feet, and the
// maroon vine band below. `wide` tucks the dome's sides behind the pillars. Children go inside the dome (position them in cqw);
// give dome art the class "v-in" and text lines "v-line" to animate them in.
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
      <header className="wall-green relative h-[92cqw] overflow-hidden">
        <Arch
          className={`v-arch bottom-0 top-[4cqw] ${wide ? "left-[6cqw]" : "left-[22cqw]"}`}
          width={wide ? 88 : 56} // wide: the dome's sides tuck behind the pillars
        />
        {children}

        {/* carved pillars, full height and half off the edges; garlands start from them */}
        <Art name="pillar" w={18.6} h={92} shadow="deep" className="v-side -left-[9.3cqw] top-0" />
        <Art name="pillar" w={18.6} h={92} flip shadow="deep" className="v-side -right-[9.3cqw] top-0" />
        <Art name="garland-corner" w={27} className="v-hang left-[7cqw] top-[1cqw]" />
        <Art name="garland-corner" w={27} flip className="v-hang right-[7cqw] top-[1cqw]" />
        <Art name="lantern" w={7} className="v-hang left-[12cqw] top-[12cqw]" loop="swing" />
        <Art name="lantern-big" w={7.5} className="v-hang right-[12cqw] top-[12cqw]" loop="swing [animation-delay:-2s]" />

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

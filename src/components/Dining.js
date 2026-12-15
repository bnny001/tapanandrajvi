"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Icon from "./Icons";
import { Art } from "./Art";
import SceneHeader from "./SceneHeader";
import { CARD, Chain, ChainRing, Flourish, Medallion } from "./Ornate";
import { menus, venues, mealLabels } from "@/data/wedding";
import { fmtTime } from "@/lib/time";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const mealIcon = (m) => {
  const s = m.toLowerCase();
  if (s.includes("breakfast")) return "breakfast";
  if (s.includes("lunch")) return "lunch";
  if (s.includes("tea")) return "tea";
  return "dinner";
};

// "13:00 – 15:00" -> "01:00 PM – 03:00 PM"
const prettyTime = (s) =>
  s.replace(/\d{2}:\d{2}/g, (hhmm) => {
    const t = fmtTime(hhmm);
    return `${t.hm} ${t.ap}`;
  });

// A pool across the foot of the dome: painted water in a gold-rimmed curve
function Pool() {
  return (
    <div
      className="water v-in absolute inset-x-[6cqw] bottom-0 h-[21cqw] border-t-[0.7cqw] border-[#c9a45c] shadow-[inset_0_1.5cqw_2cqw_-1cqw_rgba(0,0,0,0.45)]"
      style={{ borderRadius: "50% 50% 0 0 / 30% 30% 0 0" }}
    />
  );
}

// Header: a palace terrace in the wide velvet dome, after the Mehendi invitation:
// the sofa and urli on the left, a peacock on the right, the lotus pond and fountain in front
export function DiningHeader() {
  return (
    <SceneHeader wide>
      {/* fireworks high in the sky: either side of the title and in the crown */}
      <Art name="firework-a" w={12} shadow={false} className="left-[19cqw] top-[19cqw]" loop="burst" />
      <Art name="firework-b" w={13} shadow={false} className="right-[19cqw] top-[17cqw]" loop="burst [animation-delay:-1.1s]" />
      <Art name="firework-a" w={8} shadow={false} className="left-[46cqw] top-[4cqw]" loop="burst [animation-delay:-2.2s]" />

      {/* the terrace scene, set low so the pond's near edge runs off the header's foot */}
      <div className="absolute inset-x-0 -bottom-[12cqw] top-0">
        {/* the far shore: the palace on the lake, banana palms at either side */}
        <Art name="palace" w={42} shadow={false} className="v-in bottom-[27cqw] left-[29cqw]" />
        <Art name="banana-big" w={17} shadow="soft" className="v-in bottom-[27cqw] left-[5cqw]" loop="sway-b" />
        <Art name="banana-small" w={13} shadow="soft" flip className="v-in bottom-[27cqw] right-[6cqw]" loop="sway-b [animation-delay:-3s]" />
        {/* the marble terrace and its lattice railing */}
        <div className="v-in absolute inset-x-[6cqw] bottom-[17cqw] h-[11cqw] bg-[linear-gradient(180deg,#f3e6c8,#dcc493_70%,#b8955a)] shadow-[inset_0_0.5cqw_0_#c9a45c]" />
        {[18, 33, 48, 63].map((x) => (
          <Art key={x} name="lattice" w={15.2} shadow="soft" className="v-in bottom-[26cqw]" style={{ left: `${x}cqw` }} />
        ))}

        {/* sofa on the left, a quarter behind the pillar; urli beside it */}
        <Art name="sofa" w={40} shadow="deep" className="v-in -left-[2cqw] bottom-[19cqw]" />
        <Art name="urli" w={12} shadow="deep" className="v-in bottom-[19.5cqw] left-[35cqw]" />
        {/* the peacock on a pedestal at the railing's end */}
        <Art name="pedestal" w={9} shadow="deep" className="v-in bottom-[21cqw] right-[14cqw]" />
        <Art name="peacock" w={14} shadow="deep" className="v-in bottom-[21.5cqw] right-[11.5cqw]" />
        <Art name="kalash" w={7} shadow="deep" className="v-in bottom-[20cqw] right-[26cqw]" />

        {/* the lotus pond in front, its fountain in the middle */}
        <Pool />
        <Art name="lily-pads" w={24} shadow={false} className="v-in bottom-[3cqw] left-[9cqw]" />
        <Art name="lily-pads" w={24} shadow={false} flip className="v-in bottom-[4cqw] right-[9cqw]" />
        <Art name="fountain" w={20} shadow="soft" className="v-in bottom-[13cqw] left-[40cqw]" />
        <Art name="lotus" w={6.5} className="v-in bottom-[12cqw] left-[24cqw]" loop="bob" />
        <Art name="lotus" w={6} className="v-in bottom-[11cqw] right-[22cqw]" loop="bob [animation-delay:-1.5s]" />
        <Art name="lotus" w={5} className="v-in bottom-[2cqw] left-[66cqw]" loop="bob [animation-delay:-2.5s]" />
      </div>

      <div className="absolute inset-x-[24cqw] top-[14.8cqw] text-center">
        <p className="v-line font-caps text-[2cqw] font-semibold uppercase tracking-[0.02em] text-gold-soft/85">From our kitchen</p>
        <h1 className="v-line gold-text font-script text-[6cqw] font-bold leading-[1.05]">Dining</h1>
        <Flourish className="v-line mx-auto h-[2.4cqw] w-[24cqw] text-[#e0c27e]" />
        <p className="v-line mt-[0.6cqw] font-caps text-[2.3cqw] font-semibold uppercase tracking-[0.12em] text-[#f3e3c3]/90">
          Menus for every meal
        </p>
      </div>
    </SceneHeader>
  );
}

export default function Dining({ dayId }) {
  const root = useRef(null);
  const list = menus[dayId] ?? [];
  const [open, setOpen] = useState(0); // first meal starts open

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.fromTo(
        ".t-progress",
        { clipPath: "inset(0 0 100% 0)" },
        { clipPath: "inset(0 0 0% 0)", ease: "none", scrollTrigger: { trigger: ".t-list", start: "top 75%", end: "max", scrub: 0.6 } }
      );
      gsap.set(".t-card", { opacity: 0, x: 40 });
      gsap.set(".t-dot", { scale: 0 });
      ScrollTrigger.batch(".t-item", {
        start: "top 94%",
        once: true,
        onEnter: (els) => {
          gsap.to(els.map((el) => el.querySelector(".t-card")), { opacity: 1, x: 0, duration: 0.8, stagger: 0.1, ease: "power3.out" });
          gsap.to(els.map((el) => el.querySelector(".t-dot")), { scale: 1, duration: 0.6, stagger: 0.1, ease: "back.out(3)" });
        },
      });
    },
    { scope: root }
  );

  // Dishes drift in when a menu opens
  const toggle = (i) => {
    const next = open === i ? null : i;
    setOpen(next);
    if (next === null) return;
    requestAnimationFrame(() => {
      const items = root.current?.querySelectorAll(`[data-menu="${i}"] .m-dish`);
      if (items?.length) gsap.fromTo(items, { opacity: 0, x: -10 }, { opacity: 1, x: 0, duration: 0.4, stagger: 0.025, ease: "power2.out" });
    });
  };

  return (
    <section ref={root} className="px-4 pt-1">
      <ol className="t-list relative mt-3 pl-7">
        <Chain />
        {list.map((m, i) => {
          const isOpen = open === i;
          const v = venues[m.venue];
          const [name, occasion] = m.meal.split(" · ");
          return (
            <li key={`${dayId}-${i}`} data-menu={i} className="t-item relative pb-3">
              <ChainRing />
              <div style={CARD} className="t-card px-[20px] py-[16px] drop-shadow-[0_6px_10px_rgba(110,75,25,0.16)]">
                <button onClick={() => toggle(i)} aria-expanded={isOpen} className="flex w-full items-center gap-3 text-left active:scale-[0.985]">
                  <Medallion icon={mealIcon(m.meal)} />
                  <span className="min-w-0 flex-1">
                    <span className="block font-caps text-[11.5px] font-bold tabular-nums tracking-wide text-primary">{prettyTime(m.time)}</span>
                    <span className="block font-serif text-[19px] font-bold leading-[1.15] text-primary">{name}</span>
                    {occasion && <span className="block font-serif text-[13.5px] italic leading-snug text-[#8a6a3c]">{occasion}</span>}
                    <span className="mt-0.5 flex items-center gap-1 text-[11px] text-ink/60">
                      <Icon name="pin" className="h-3.5 w-3.5 text-ink/50" />
                      {v.name}
                    </span>
                  </span>
                  <Icon name="chevron" className={`h-4 w-4 shrink-0 text-[#a8823f] transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
                </button>

                <div className="acc" data-open={isOpen}>
                  <div>
                    <div className="mx-[14px] mb-3 mt-3 border-t border-[#d9bf86]/70 pt-3">
                      {m.tags?.length > 0 && (
                        <div className="mb-3 flex justify-center gap-2">
                          {m.tags.map((t) => (
                            <span
                              key={t}
                              className={`rounded-full px-2.5 py-[3px] font-caps text-[8.5px] font-bold uppercase tracking-[0.12em] ring-1 ${
                                t === "jain" ? "bg-[#eef0dc] text-forest ring-[#b9bf8a]" : "bg-[#f8e4df] text-primary ring-[#e2b3aa]"
                              }`}
                            >
                              {mealLabels[t]}
                            </span>
                          ))}
                        </div>
                      )}
                      {m.sections.map((s) => (
                        <div key={s.name} className="mb-3 last:mb-0">
                          <p className="mb-1.5 flex items-center gap-2 font-caps text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#9a7030]">
                            <span className="h-px flex-1 bg-gradient-to-l from-[#c9a45c] to-transparent" />
                            {s.name}
                            <span className="h-px flex-1 bg-gradient-to-r from-[#c9a45c] to-transparent" />
                          </p>
                          <ul className="grid grid-cols-1 gap-y-0.5">
                            {s.items.map((it) => (
                              <li key={it} className="m-dish flex items-baseline gap-2 font-serif text-[15px] leading-snug text-ink/90">
                                <span className="h-[5px] w-[5px] shrink-0 translate-y-[-2px] rotate-45 bg-[#c49a4e]" />
                                {it}
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ol>

      <p className="mt-2 text-center text-[11px] leading-relaxed text-ink/60">
        Allergies or special dietary needs? Speak to any server or call the wedding planner.
      </p>
    </section>
  );
}

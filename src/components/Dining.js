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

// Header: a chandelier in the dome over the brass serving vessels
export function DiningHeader() {
  return (
    <SceneHeader>
      {/* a chandelier under the dome's crown */}
      <Art name="chandelier" w={15} className="v-in left-[42.5cqw] top-[6cqw]" loop="swing" />
      {/* the feast laid out: the flower urli on a garlanded chowki, flanked by the kalash and the jug */}
      <Art name="kalash" w={11.5} shadow="deep" className="v-in bottom-[0.8cqw] left-[24.5cqw]" />
      <Art name="jug" w={10} shadow="deep" className="v-in bottom-[0.8cqw] right-[24.5cqw]" />
      <Art name="chowki" w={30} shadow="deep" className="v-in bottom-[0.6cqw] left-[35cqw]" />
      <Art name="urli" w={22} shadow="deep" className="v-in bottom-[11.5cqw] left-[39cqw]" />

      <div className="absolute inset-x-[24cqw] top-[29cqw] text-center">
        <p className="v-line font-caps text-[9px] font-semibold uppercase tracking-[0.2em] text-gold-soft/80">From our kitchen</p>
        <h1 className="v-line gold-text font-script text-[23px] font-bold leading-[1.05]">Dining</h1>
        <Flourish className="v-line mx-auto mt-1 h-2.5 w-24 text-[#e0c27e]" />
        <p className="v-line mt-1 font-caps text-[9px] font-semibold uppercase tracking-[0.12em] text-[#f3e3c3]/90">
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
        Allergies or special dietary needs? Speak to any server or call the hospitality desk.
      </p>
    </section>
  );
}

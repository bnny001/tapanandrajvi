"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { days } from "@/data/wedding";

gsap.registerPlugin(useGSAP);

export default function DayTabs({ dayId, onChange, todayId }) {
  const root = useRef(null);

  useGSAP(
    () => {
      gsap.fromTo(`[data-day="${dayId}"]`, { scale: 0.92 }, { scale: 1, duration: 0.5, ease: "back.out(2.4)" });
    },
    { scope: root, dependencies: [dayId] }
  );

  return (
    <nav ref={root} className="sticky top-0 z-30 bg-[#fbf4e6]/92 px-4 pb-2.5 pt-3 backdrop-blur-md">
      <div className="grid gap-2.5" style={{ gridTemplateColumns: `repeat(${days.length}, minmax(0, 1fr))` }}>
        {days.map((d, i) => {
          const active = d.id === dayId;
          return (
            <button
              key={d.id}
              data-day={d.id}
              onClick={() => onChange(d.id)}
              aria-pressed={active}
              className={`relative flex flex-col items-center rounded-full px-1 py-1.5 transition-all duration-300 ${
                active
                  ? "bg-[linear-gradient(180deg,#f6e2a8,#d9b366_55%,#b98a3e)] text-ink shadow-[0_8px_18px_-8px_rgba(120,80,20,0.8)] ring-1 ring-[#a87a32]"
                  : "bg-white text-ink ring-1 ring-[#d9bf86]"
              }`}
            >
              {active && <span className="pointer-events-none absolute inset-[2px] rounded-full border border-white/45" aria-hidden />}
              <span className={`font-caps text-[15px] font-bold leading-none tracking-wide ${active ? "text-ink" : "text-primary"}`}>
                {d.id === todayId ? "Today" : `Day ${i + 1}`}
              </span>
              <span className="mt-1 text-[9px] font-medium leading-none tracking-wide text-ink/75">
                {d.day}
                {d.sup} {d.weekday.slice(0, 3).toUpperCase()} · {d.month.slice(0, 3).toUpperCase()}
              </span>
              {d.id === todayId && !active && <span className="absolute right-3 top-1.5 h-1.5 w-1.5 rounded-full bg-primary" />}
            </button>
          );
        })}
      </div>
    </nav>
  );
}

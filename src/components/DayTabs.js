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
    <nav ref={root} className="sticky top-0 z-30 bg-[#fbf4e6]/92 px-4 pb-2.5 pt-1.5 backdrop-blur-md">
      <div className="grid gap-2" style={{ gridTemplateColumns: `repeat(${days.length}, minmax(0, 1fr))` }}>
        {days.map((d, i) => {
          const active = d.id === dayId;
          return (
            <button
              key={d.id}
              data-day={d.id}
              onClick={() => onChange(d.id)}
              aria-pressed={active}
              className={`relative flex flex-col items-center rounded-[16px] px-1 py-[7px] transition-all duration-300 ${
                active
                  ? "bg-[linear-gradient(180deg,#c3a75f,#a8883f_55%,#94742f)] text-white shadow-[0_6px_14px_-6px_rgba(110,80,25,0.75)] ring-1 ring-[#8a6a2a]"
                  : "bg-[#fdf9f0] text-ink ring-1 ring-[#d4b878]"
              }`}
            >
              {active && <span className="pointer-events-none absolute inset-[3px] rounded-[13px] border border-[#f3e2b0]/70" aria-hidden />}
              <span className="font-caps text-[15px] font-bold leading-none tracking-wide">Day {i + 1}</span>
              <span className={`mt-[5px] text-[9px] font-medium leading-none tracking-wide ${active ? "text-white/90" : "text-ink/70"}`}>
                {/* every day is in January; with four tabs the month no longer fits */}
                {d.day}
                {d.sup} {d.weekday.slice(0, 3).toUpperCase()}
              </span>
              {d.id === todayId && <span className={`absolute right-2.5 top-2 h-1.5 w-1.5 rounded-full ${active ? "bg-white" : "bg-primary"}`} aria-label="Today" />}
            </button>
          );
        })}
      </div>
    </nav>
  );
}

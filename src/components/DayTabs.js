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
    <nav ref={root} className="sticky top-0 z-30 border-b border-sand/60 bg-[#fbf4e6]/92 px-4 pb-2 pt-2 backdrop-blur-md">
      <div className="grid gap-2" style={{ gridTemplateColumns: `repeat(${days.length}, minmax(0, 1fr))` }}>
        {days.map((d, i) => {
          const active = d.id === dayId;
          return (
            <button
              key={d.id}
              data-day={d.id}
              onClick={() => onChange(d.id)}
              aria-pressed={active}
              style={active ? { background: d.tone, color: d.toneInk } : undefined}
              className={`relative flex flex-col items-center rounded-t-[18px] rounded-b-xl pb-1.5 pt-1.5 transition-all duration-300 ${
                active
                  ? "shadow-[0_10px_22px_-12px_rgba(62,11,12,0.7)] ring-1 ring-gold/70"
                  : "bg-paper text-umber ring-1 ring-sand/80"
              }`}
            >
              {active && (
                <span className="pointer-events-none absolute inset-[3px] rounded-t-[15px] rounded-b-[9px] border border-current opacity-30" aria-hidden />
              )}
              <span className="text-[7.5px] font-semibold uppercase tracking-[0.16em] opacity-85">
                {d.id === todayId ? "Today" : `Day ${i + 1}`}
              </span>
              <span className={`font-caps text-[21px] font-semibold leading-none ${active ? "" : "text-ink"}`}>
                {d.day}
                <sup className="ml-px text-[9px]">{d.sup}</sup>
              </span>
              <span className="text-[8px] font-medium uppercase tracking-[0.14em] opacity-90">
                {d.weekday.slice(0, 3)} · {d.month.slice(0, 3)}
              </span>
              {d.id === todayId && !active && (
                <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-primary" />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
}

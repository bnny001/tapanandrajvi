"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { days, venues } from "@/data/wedding";
import { fmtTime } from "@/lib/time";

gsap.registerPlugin(useGSAP);

// The day's poster, full width, with the words set live on top.
// A day with two ceremonies (Haldi, then Garba) cross-fades between their posters.
export default function DayPoster({ dayId, ready }) {
  const root = useRef(null);
  const dayIndex = days.findIndex((d) => d.id === dayId);
  const day = days[dayIndex];

  const slides = day.events.filter((e) => e.poster);
  if (!slides.length) {
    // no poster yet for this day: fall back to its old banner and first ceremony
    const first = day.events.find((e) => e.tone) ?? day.events[0];
    slides.push({ ...first, title: day.title, poster: day.art });
  }

  const [idx, setIdx] = useState(0);
  const [prevDay, setPrevDay] = useState(dayId);
  if (prevDay !== dayId) {
    setPrevDay(dayId);
    setIdx(0);
  }

  useEffect(() => {
    if (slides.length < 2) return;
    const id = setInterval(() => setIdx((i) => (i + 1) % slides.length), 3500);
    return () => clearInterval(id);
  }, [dayId, slides.length]);

  useGSAP(
    () => {
      if (!ready || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.from(".p-line", { opacity: 0, duration: 0.9, stagger: 0.06, ease: "power1.out" });
      gsap.fromTo(".p-img", { scale: 1.08 }, { scale: 1, duration: 4.5, ease: "power1.out" });
    },
    { scope: root, dependencies: [dayId, idx, ready], revertOnUpdate: true }
  );

  const ev = slides[Math.min(idx, slides.length - 1)];
  const time = fmtTime(ev.t);
  const dateLine = `Day ${String(dayIndex + 1).padStart(2, "0")} · ${day.weekday}, ${day.day}${day.sup} ${day.month.replace(" ", "uary, ")}`;

  return (
    <>
    <header ref={root} className="relative aspect-[756/545] w-full overflow-hidden bg-forest">
      {slides.map((s, i) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={s.poster}
          src={s.poster}
          alt=""
          className={`absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-[1200ms] ease-in-out ${i === idx ? "p-img opacity-100" : "opacity-0"}`}
        />
      ))}
      {/* darken the floor so the words read */}
      <div className="absolute inset-x-0 bottom-0 h-[62%] bg-gradient-to-b from-transparent via-[rgba(28,20,8,0.55)] to-[rgba(20,12,4,0.85)]" aria-hidden />

      <div key={`${dayId}-${idx}`} className="absolute inset-x-0 bottom-0 px-6 pb-[4.5%] text-center">
        <p className="p-line font-caps text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#f7ead0] drop-shadow-[0_1px_3px_rgba(0,0,0,0.7)]">
          {dateLine}
        </p>
        <h1 className="p-line gold-text mt-1 font-script text-[30px] font-bold leading-[1.05] drop-shadow-[0_2px_6px_rgba(0,0,0,0.55)]">
          {ev.title}
        </h1>
        <Flourish className="p-line mx-auto mt-1.5 h-3 w-36 text-[#e9cf93]" />
        <p className="p-line mt-1.5 font-caps text-[10px] font-semibold uppercase tracking-[0.12em] text-[#f7ead0]/90 drop-shadow-[0_1px_3px_rgba(0,0,0,0.7)]">
          Venue: {venues[ev.venue].name} · {time.hm} {time.ap}
          {ev.onwards && " onwards"}
        </p>
      </div>

      {slides.length > 1 && (
        <div className="absolute right-3 top-3 flex gap-1.5 rounded-full bg-black/25 px-2 py-1.5 backdrop-blur-sm">
          {slides.map((s, i) => (
            <button
              key={s.poster}
              onClick={() => setIdx(i)}
              aria-label={`Show ${s.title}`}
              className={`h-1.5 rounded-full transition-all duration-300 ${i === idx ? "w-4 bg-[#f3d798]" : "w-1.5 bg-white/55"}`}
            />
          ))}
        </div>
      )}
    </header>
    {/* gold edge with a row of small hanging drops, as on the invitation */}
    <div className="lace h-[15px] bg-[#fbf4e6]" aria-hidden />
    </>
  );
}

function Flourish({ className }) {
  return (
    <svg viewBox="0 0 144 12" className={className} fill="none" stroke="currentColor" strokeWidth="1" aria-hidden>
      <path d="M2 6h50M92 6h50" strokeOpacity="0.7" />
      <path d="M52 6c6-5 12-5 14 0-2 5-8 5-14 0zM92 6c-6-5-12-5-14 0 2 5 8 5 14 0z" />
      <path d="M72 1.5l3 4.5-3 4.5-3-4.5z" fill="currentColor" />
    </svg>
  );
}

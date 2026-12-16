"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { days } from "@/data/wedding";

gsap.registerPlugin(useGSAP);

// The day's poster (that ceremony's arch from the invitation PSD), full width and without
// words, as in the PSD. The art is the poster with its plain middle taken out (900 x 700), so
// the header stays a little over a third of the screen.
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
      gsap.fromTo(".p-img", { scale: 1.08 }, { scale: 1, duration: 4.5, ease: "power1.out" });
    },
    { scope: root, dependencies: [dayId, idx, ready], revertOnUpdate: true }
  );

  return (
    <>
    <header
      ref={root}
      className="relative w-full overflow-hidden bg-forest [container-type:inline-size]"
      style={{ aspectRatio: day.posterAspect ?? "900 / 700" }}
    >
      {slides.map((s, i) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={s.poster}
          src={s.poster}
          alt=""
          className={`absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-[1200ms] ease-in-out ${i === idx ? "p-img opacity-100" : "opacity-0"}`}
        />
      ))}
      {/* the picture stands alone; its words are for screen readers (the cards below show them) */}
      <h1 className="sr-only">
        {slides.map((e) => e.posterTitle ?? e.title).join(", ")} · {day.weekday}, {day.day} {day.month}
      </h1>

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

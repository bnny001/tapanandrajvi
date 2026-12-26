"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { days } from "@/data/wedding";
import { Flourish } from "./Ornate";
import { POSTER_MOTION, PosterMotion, Sparkles } from "./Motion";

gsap.registerPlugin(useGSAP);

// The day's poster (that ceremony's arch from the invitation PSD), full width with
// only the function's name on it. The art is the poster with its plain middle taken out (900 x 700), so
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
    slides.push({ ...first, title: day.title, poster: day.art, posterMid: day.posterMid, posterLeading: day.posterLeading });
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
      gsap.from(".p-line", { opacity: 0, duration: 0.9, stagger: 0.1, ease: "power1.out" });
    },
    { scope: root, dependencies: [dayId, idx, ready], revertOnUpdate: true }
  );

  const ev = slides[idx] ?? slides[0];
  const name = ev.posterTitle ?? ev.title;
  const ink = ev.posterInk;

  return (
    <>
    <header
      ref={root}
      className="relative w-full overflow-hidden bg-forest [container-type:inline-size]"
      style={{ aspectRatio: day.posterAspect ?? "900 / 700" }}
    >
      {/* the pictures breathe slowly under their entrance zoom */}
      <div className="breathe absolute inset-0">
        {slides.map((s, i) => {
          // pictures with chandeliers or lanterns show them swinging (cut out of a copy of the
          // picture that has them painted out)
          const motion = POSTER_MOTION[s.poster];
          return (
            <div
              key={s.poster}
              className={`absolute inset-0 transition-opacity duration-[1200ms] ease-in-out ${i === idx ? "p-img opacity-100" : "opacity-0"}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={motion?.bg ?? s.poster} alt="" className="absolute inset-0 h-full w-full object-cover object-top" />
              {motion && <PosterMotion {...motion} />}
            </div>
          );
        })}
      </div>
      {/* gold sparkles twinkling over the picture */}
      <Sparkles className="inset-x-[12%] top-[6%] h-[70%]" />
      {/* only the function's name; its time and venue are on the cards below */}
      <div
        key={`${dayId}-${idx}`}
        className="absolute left-[21%] right-[23%] -translate-y-1/2 text-center"
        style={{ top: ev.posterMid ?? "44%", color: ink }}
      >
        <h1
          style={{
            ...(ink && { textShadow: ev.posterInkDark ? "0 1px 2px rgb(255 240 200 / 0.45)" : "0 1px 4px rgb(0 0 0 / 0.65)" }),
            ...(ev.posterLeading && { lineHeight: ev.posterLeading }),
          }}
          className={`p-line whitespace-pre-line font-script ${name.length > 18 ? "text-[4cqw]" : "text-[5.1cqw]"} font-bold leading-[1.12] ${ink ? "" : "gold-shine drop-shadow-[0_2px_6px_rgba(0,0,0,0.55)]"}`}
        >
          {name.replace(" & ", "\n& ").replace(" ki ", " ki\n")}
        </h1>
        <Flourish className={`p-line mx-auto mt-[0.8cqw] h-[2.3cqw] w-[26cqw] ${ink ? "" : "text-[#e9cf93]"}`} />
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

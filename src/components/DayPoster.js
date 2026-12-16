"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { days, venues } from "@/data/wedding";
import { fmtTime } from "@/lib/time";
import { Flourish } from "./Ornate";

gsap.registerPlugin(useGSAP);

// The day's poster (that ceremony's arch from the invitation PSD), full width, with the
// words set live inside the coloured arch, as on the printed card. The art is the poster with
// its plain middle taken out (900 x 700), so the header stays a little over a third of the screen.
// A day with two ceremonies (Haldi, then Garba) cross-fades between their posters.
export default function DayPoster({ dayId, ready }) {
  const root = useRef(null);
  const dayIndex = days.findIndex((d) => d.id === dayId);
  const day = days[dayIndex];

  const slides = day.events.filter((e) => e.poster);
  if (!slides.length) {
    // no poster yet for this day: fall back to its old banner and first ceremony
    const first = day.events.find((e) => e.tone) ?? day.events[0];
    slides.push({ ...first, title: day.title, poster: day.art, posterMid: day.posterMid });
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
  const ink = ev.posterInk;
  // dark ink gets a soft light halo, light ink a dark shadow
  const darkInk = ink && parseInt(ink.slice(1, 3), 16) < 128;
  // the day number and month are on the tabs right below, so this stays short enough for the arch
  const dateLine = `${day.weekday}, ${day.day}${day.sup} ${day.month.split(" ")[0]}uary`;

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
      <div
        key={`${dayId}-${idx}`}
        className="absolute left-[22%] right-[24%] -translate-y-1/2 text-center"
        style={{ top: ev.posterMid ?? "45%", color: ink ?? "#f7ead0", textShadow: darkInk ? "0 1px 2px rgb(255 240 200 / 0.45)" : "0 1px 4px rgb(0 0 0 / 0.65)" }}
      >
        <p className="p-line whitespace-nowrap font-caps text-[2.3cqw] font-semibold uppercase tracking-[0.08em]">{dateLine}</p>
        {/* gold-text letters are transparent, so an inherited text-shadow would show through them */}
        <h1
          style={ink ? undefined : { textShadow: "none" }}
          className={`p-line mt-[0.8cqw] whitespace-pre-line text-balance font-script ${(ev.posterTitle ?? ev.title).length > 18 ? "text-[4.7cqw]" : "text-[5.4cqw]"} font-bold leading-[1.05] ${ink ? "" : "gold-text drop-shadow-[0_2px_6px_rgba(0,0,0,0.55)]"}`}
        >
          {/* a pair of ceremonies breaks before its "&", keeping the longer line above the pavilion */}
          {(ev.posterTitle ?? ev.title).replace(" & ", "\n& ")}
        </h1>
        <Flourish className={`p-line mx-auto mt-[0.8cqw] h-[2.6cqw] w-[30cqw] ${ink ? "" : "text-[#e9cf93]"}`} />
        <p className="p-line mt-[0.8cqw] whitespace-nowrap font-caps text-[2.4cqw] font-semibold uppercase tracking-[0.04em]">
          {venues[ev.venue].name}
          <br />
          {time.hm} {time.ap}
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

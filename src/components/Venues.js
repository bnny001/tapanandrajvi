"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { couple, days, venues, HOTEL_MAP } from "@/data/wedding";
import { fmtTime } from "@/lib/time";
import Icon from "./Icons";
import { CARD, Flourish, Medallion } from "./Ornate";

gsap.registerPlugin(useGSAP, ScrollTrigger);

// Every venue with its events, grouped by day, in schedule order.
const byVenue = Object.entries(venues)
  .map(([id, v]) => ({
    id,
    ...v,
    days: days
      .map((d) => ({ day: d, events: d.events.filter((e) => e.venue === id) }))
      .filter((g) => g.events.length > 0),
  }))
  .filter((v) => v.days.length > 0);

export default function Venues() {
  const root = useRef(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.from(".v-line", { opacity: 0, duration: 0.9, stagger: 0.07, ease: "power1.out" });
      gsap.fromTo(".v-img", { scale: 1.08 }, { scale: 1, duration: 5, ease: "power1.out" });
      gsap.set(".v-card", { opacity: 0, y: 30 });
      ScrollTrigger.batch(".v-card", {
        start: "top 94%",
        once: true,
        onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 0.7, stagger: 0.1, ease: "power3.out" }),
      });
    },
    { scope: root }
  );

  return (
    <section ref={root}>
      {/* the courtyard, with the hotel set on it */}
      <header className="relative aspect-[756/470] w-full overflow-hidden bg-forest">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/img/poster-mehendi.webp" alt="" className="v-img absolute inset-0 h-full w-full object-cover object-top" />
        <div className="absolute inset-x-0 bottom-0 h-[66%] bg-gradient-to-b from-transparent via-[rgba(28,20,8,0.55)] to-[rgba(20,12,4,0.88)]" aria-hidden />
        <div className="absolute inset-x-0 bottom-0 px-6 pb-[4.5%] text-center">
          <p className="v-line font-caps text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#f7ead0] drop-shadow-[0_1px_3px_rgba(0,0,0,0.7)]">
            {couple.dateLine}
          </p>
          <h1 className="v-line gold-text mt-1 font-script text-[32px] font-bold leading-[1.05] drop-shadow-[0_2px_6px_rgba(0,0,0,0.55)]">
            Our Venues
          </h1>
          <Flourish className="v-line mx-auto mt-1.5 h-3 w-36 text-[#e9cf93]" />
          <a
            href={HOTEL_MAP}
            target="_blank"
            rel="noopener noreferrer"
            className="v-line mt-1.5 inline-flex items-center gap-1 font-caps text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#f7ead0]/90 drop-shadow-[0_1px_3px_rgba(0,0,0,0.7)]"
          >
            <Icon name="pin" className="h-3.5 w-3.5" /> {couple.location}
          </a>
        </div>
      </header>
      <div className="lace h-[15px] bg-[#fbf4e6]" aria-hidden />

      <div className="space-y-3.5 px-4 pt-3">
        {byVenue.map((v) => (
          <article key={v.id} style={CARD} className="v-card px-[20px] pb-[18px] pt-[16px] drop-shadow-[0_6px_10px_rgba(110,75,25,0.16)]">
            <div className="flex items-center gap-3">
              <Medallion icon={v.icon} />
              <div className="min-w-0 flex-1">
                <h2 className="font-serif text-[20px] font-bold leading-tight text-primary">{v.name}</h2>
                <p className="mt-0.5 flex items-center gap-1 text-[11px] text-ink/60">
                  <Icon name="pin" className="h-3.5 w-3.5 text-ink/50" />
                  {v.area}
                </p>
              </div>
            </div>

            {/* what happens here, day by day */}
            <ul className="mt-3 space-y-2 border-t border-[#d9bf86]/70 pt-3">
              {v.days.map(({ day, events }) => (
                <li key={day.id} className="flex items-start gap-3">
                  <span className="w-[52px] shrink-0 text-center leading-none">
                    <span className="block font-caps text-[17px] font-bold text-primary">
                      {day.day}
                      <sup className="text-[8px]">{day.sup}</sup>
                    </span>
                    <span className="mt-1 block text-[8.5px] font-semibold uppercase leading-[1.25] tracking-[0.12em] text-[#9a7030]">
                      {day.weekday.slice(0, 3)}
                      <br />
                      {day.month.slice(0, 3)}
                    </span>
                  </span>
                  <span className="min-w-0 flex-1 space-y-0.5 pt-px">
                    {events.map((e) => {
                      const t = fmtTime(e.t);
                      return (
                        <span key={e.t + e.title} className="flex items-baseline gap-2">
                          <span className="font-serif text-[15px] font-semibold leading-snug text-ink">{e.title}</span>
                          <span className="h-px flex-1 translate-y-[-3px] border-b border-dotted border-[#c9a45c]/70" aria-hidden />
                          <span className="font-caps text-[10.5px] font-semibold tabular-nums text-[#9a7030]">
                            {t.hm} {t.ap}
                          </span>
                        </span>
                      );
                    })}
                  </span>
                </li>
              ))}
            </ul>

            <a
              href={v.map}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3.5 flex w-full items-center justify-center gap-1.5 rounded-full bg-primary py-2.5 text-[11.5px] font-semibold text-gold-soft shadow-[0_8px_18px_-10px_rgba(122,16,20,0.9)] active:scale-[0.97]"
            >
              <Icon name="arrow" className="h-4 w-4" strokeWidth={2} /> Directions
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}

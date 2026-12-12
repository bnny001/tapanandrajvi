"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { couple, days, venues, HOTEL_MAP } from "@/data/wedding";
import { fmtTime } from "@/lib/time";
import Icon from "./Icons";
import { Arch, Art } from "./Art";
import { CARD, Chain, ChainRing, Flourish, Medallion } from "./Ornate";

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

const shortDate = (d) => `${d.day} ${d.month.slice(0, 3)}`;

export default function Venues() {
  const root = useRef(null);
  const [open, setOpen] = useState(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from(".v-arch", { y: 30, opacity: 0, duration: 0.9 })
        .from(".v-palace", { y: 16, opacity: 0, duration: 0.9 }, "-=0.5")
        .from(".v-side", { opacity: 0, duration: 0.8, stagger: 0.08 }, "-=0.7")
        .from(".v-flower", { y: 24, opacity: 0, duration: 0.8, stagger: 0.06, ease: "back.out(1.6)" }, "-=0.5")
        .from(".v-hang", { y: -40, opacity: 0, duration: 0.9, stagger: 0.1, ease: "back.out(1.6)" }, "-=0.8")
        .from(".v-line", { opacity: 0, duration: 0.8, stagger: 0.07, ease: "power1.out" }, "-=0.6");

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

  return (
    <section ref={root} className="[container-type:inline-size]">
      {/* the hotel: Udaipur's palace on the lake, framed by the velvet dome on the damask wall */}
      <header className="wall-green relative h-[92cqw] overflow-hidden [container-type:inline-size]">
        <Arch className="v-arch bottom-0 left-[22cqw] top-[4cqw]" width={56} />
        {/* the palace among its cypress trees, at the foot of the dome */}
        <Art name="palace-trees" w={53} shadow={false} className="v-palace bottom-[0.6cqw] left-[23.5cqw]" />

        {/* carved pillars, full height and half off the edges; garlands start from them */}
        <Art name="pillar" w={18.6} h={92} shadow="deep" className="v-side -left-[9.3cqw] top-0" />
        <Art name="pillar" w={18.6} h={92} flip shadow="deep" className="v-side -right-[9.3cqw] top-0" />
        <Art name="garland-corner" w={27} className="v-hang left-[7cqw] top-[1cqw]" />
        <Art name="garland-corner" w={27} flip className="v-hang right-[7cqw] top-[1cqw]" />
        <Art name="lantern" w={7} className="v-hang left-[12cqw] top-[12cqw]" loop="swing" />
        <Art name="lantern-big" w={7.5} className="v-hang right-[12cqw] top-[12cqw]" loop="swing [animation-delay:-2s]" />

        {/* flowers at the pillars' feet */}
        <Art name="lotus-plant-b" w={20} className="v-flower -left-[5cqw] bottom-0" loop="sway-b" />
        <Art name="flower-bush" w={17} className="v-flower bottom-0 left-[8cqw]" loop="sway-b [animation-delay:-3s]" />
        <Art name="flower-bush" w={17} flip className="v-flower bottom-0 right-[8cqw]" loop="sway-b [animation-delay:-1s]" />
        <Art name="lotus-plant-b" w={20} flip className="v-flower -right-[5cqw] bottom-0" loop="sway-b [animation-delay:-4s]" />

        <div className="absolute inset-x-[24cqw] top-[29cqw] text-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/img/motif-gold.webp" alt="" className="v-line mx-auto h-[9cqw] w-[9cqw]" />
          <p className="v-line mt-1 font-caps text-[9px] font-semibold uppercase tracking-[0.2em] text-gold-soft/80">Welcome to</p>
          <h1 className="v-line gold-text font-script text-[23px] font-bold leading-[1.05]">Our Venues</h1>
          <Flourish className="v-line mx-auto mt-1 h-2.5 w-24 text-[#e0c27e]" />
          <a
            href={HOTEL_MAP}
            target="_blank"
            rel="noopener noreferrer"
            className="v-line mt-1 inline-flex items-center gap-1 font-caps text-[9px] font-semibold uppercase tracking-[0.12em] text-[#f3e3c3]/90"
          >
            <Icon name="pin" className="h-3 w-3" /> {couple.location}
          </a>
        </div>
      </header>
      <div className="vine-border-x relative h-[4.6cqw]" aria-hidden />

      <ol className="t-list relative mx-4 mt-4 pl-7">
        <Chain />
        {byVenue.map((v) => {
          const isOpen = open === v.id;
          const toggle = () => setOpen(isOpen ? null : v.id);
          const count = v.days.reduce((n, g) => n + g.events.length, 0);
          const first = v.days[0].day;
          const last = v.days[v.days.length - 1].day;
          return (
            <li key={v.id} className="t-item relative pb-3">
              <ChainRing />
              <div
                role="button"
                tabIndex={0}
                aria-expanded={isOpen}
                onClick={toggle}
                onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), toggle())}
                style={CARD}
                className="t-card cursor-pointer px-[20px] py-[16px] drop-shadow-[0_6px_10px_rgba(110,75,25,0.16)] active:scale-[0.985]"
              >
                <div className="flex items-center gap-3">
                  <Medallion icon={v.icon} />
                  <div className="min-w-0 flex-1">
                    <p className="font-caps text-[11px] font-bold uppercase tracking-wide text-[#9a7030]">
                      {count} {count === 1 ? "event" : "events"} · {first === last ? shortDate(first) : `${first.day}–${shortDate(last)}`}
                    </p>
                    <h2 className="font-serif text-[19px] font-bold leading-[1.15] text-primary">{v.name}</h2>
                    <p className="mt-0.5 flex items-center gap-1 text-[11px] text-ink/60">
                      <Icon name="pin" className="h-3.5 w-3.5 text-ink/50" />
                      {v.area}
                    </p>
                  </div>
                  <Icon name="chevron" className={`h-4 w-4 shrink-0 text-[#a8823f] transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
                </div>

                <div className="acc" data-open={isOpen}>
                  <div>
                    {/* what happens here, day by day */}
                    <ul className="mt-3 space-y-2 border-t border-[#d9bf86]/70 pt-3">
                      {v.days.map(({ day, events }) => (
                        <li key={day.id} className="flex items-start gap-3">
                          <span className="w-[44px] shrink-0 text-center leading-none">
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
                      onClick={(e) => e.stopPropagation()}
                      className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-full bg-primary py-2 text-[11px] font-semibold text-gold-soft shadow-[0_8px_18px_-10px_rgba(122,16,20,0.9)] active:scale-95"
                    >
                      <Icon name="arrow" className="h-3.5 w-3.5" strokeWidth={2} /> Directions
                    </a>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

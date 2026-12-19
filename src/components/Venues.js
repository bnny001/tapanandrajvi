"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { couple, days, venues, HOTEL_MAP } from "@/data/wedding";
import { fmtTime } from "@/lib/time";
import Icon from "./Icons";
import { Art } from "./Art";
import SceneHeader from "./SceneHeader";
import VenueMap from "./VenueMap";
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

// map place id -> the venues there, for the maroon pins
const eventPlaces = {};
for (const v of byVenue) {
  if (!v.place) continue;
  const count = v.days.reduce((n, g) => n + g.events.length, 0);
  (eventPlaces[v.place] ??= []).push({ id: v.id, name: v.name, count });
}

const shortDate = (d) => `${d.day} ${d.month.slice(0, 3)}`;

export default function Venues() {
  const root = useRef(null);
  const [open, setOpen] = useState(byVenue[0].id); // first card starts open
  const [place, setPlace] = useState(null); // the pin picked on the resort map
  const map = useRef(null);

  // a pin where events happen opens that venue's card below the map
  const pickPlace = (id) => {
    setPlace(id);
    if (id && eventPlaces[id]) setOpen(eventPlaces[id][0].id);
  };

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

  return (
    <section ref={root} className="[container-type:inline-size]">
      {/* the hotel: Udaipur's palace among its cypress trees, at the foot of the dome */}
      <SceneHeader>
        <Art name="palace-trees" w={48} shadow={false} className="v-in bottom-[0.6cqw] left-[26cqw]" />
        <div className="absolute inset-x-[24cqw] top-[10cqw] text-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/img/motif-gold.webp" alt="" className="v-line mx-auto h-[7cqw] w-auto" />
          <p className="v-line mt-[0.8cqw] font-caps text-[2.2cqw] font-semibold uppercase tracking-[0.14em] text-gold-soft/85">Welcome to</p>
          <h1 className="v-line gold-text whitespace-nowrap font-script text-[6cqw] font-bold leading-[1.05]">Our Venues</h1>
          <Flourish className="v-line mx-auto mt-[0.4cqw] h-[2.4cqw] w-[24cqw] text-[#e0c27e]" />
          <a
            href={HOTEL_MAP}
            target="_blank"
            rel="noopener noreferrer"
            className="v-line mt-[0.6cqw] inline-flex items-center gap-1 whitespace-nowrap font-caps text-[2.3cqw] font-semibold uppercase tracking-[0.08em] text-[#f3e3c3]/90"
          >
            <Icon name="pin" className="h-[2.8cqw] w-[2.8cqw]" /> {couple.location}
          </a>
        </div>
      </SceneHeader>

      <VenueMap ref={map} selected={place} onSelect={pickPlace} eventPlaces={eventPlaces} />

      <ol className="t-list relative mx-4 mt-4 pl-7">
        <Chain />
        {byVenue.map((v) => {
          const isOpen = open === v.id;
          const toggle = () => {
            setOpen(isOpen ? null : v.id);
            if (!isOpen && v.place) setPlace(v.place); // light its pin on the map
          };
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
                    <ul className={`mt-3 space-y-3 border-t border-[#d9bf86]/70 pt-3 ${v.place ? "" : "pb-3"}`}>
                      {v.days.map(({ day, events }) => (
                        <li key={day.id}>
                          {/* the day, then what happens here that day */}
                          <p className="font-caps text-[10px] font-semibold uppercase tracking-[0.14em] text-[#9a7030]">
                            {day.weekday.slice(0, 3)} · {day.day} {day.month.slice(0, 3)}
                          </p>
                          <span className="mt-0.5 block space-y-0.5">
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
                    {v.place && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setPlace(v.place);
                          map.current?.show(v.place);
                        }}
                        className="mx-[18px] mb-2 mt-3 flex w-[calc(100%-36px)] items-center justify-center gap-1.5 rounded-full bg-primary py-2 text-[11px] font-semibold text-gold-soft shadow-[0_8px_18px_-10px_rgba(122,16,20,0.9)] active:scale-95"
                      >
                        <Icon name="pin" className="h-3.5 w-3.5" strokeWidth={2} /> Show on resort map
                      </button>
                    )}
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

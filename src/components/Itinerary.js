"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { couple, days, venues } from "@/data/wedding";
import { eventMs, fmtTime } from "@/lib/time";
import Icon from "./Icons";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function Itinerary({ dayId, live, ready, onMenu }) {
  const root = useRef(null);
  const dayIndex = days.findIndex((d) => d.id === dayId);
  const day = days[dayIndex];
  const [open, setOpen] = useState(null);

  useGSAP(
    () => {
      if (!ready) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      gsap.from(".d-head", { y: 20, opacity: 0, duration: 0.7, stagger: 0.08, ease: "power3.out" });

      // Rail fills as you scroll, reaching the last card at the very bottom of the page
      gsap.fromTo(
        ".t-progress",
        { clipPath: "inset(0 0 100% 0)" },
        { clipPath: "inset(0 0 0% 0)", ease: "none", scrollTrigger: { trigger: ".t-list", start: "top 75%", end: "max", scrub: 0.6 } }
      );

      // Cards glide in from the right as they enter
      gsap.set(".t-card", { opacity: 0, x: 40 });
      gsap.set(".t-dot", { scale: 0 });
      ScrollTrigger.batch(".t-item", {
        start: "top 92%",
        once: true,
        onEnter: (els) => {
          gsap.to(els.map((el) => el.querySelector(".t-card")), {
            opacity: 1, x: 0, duration: 0.8, stagger: 0.1, ease: "power3.out",
          });
          gsap.to(els.map((el) => el.querySelector(".t-dot")), {
            scale: 1, duration: 0.6, stagger: 0.1, ease: "back.out(3)",
          });
        },
      });
    },
    { scope: root, dependencies: [dayId, ready], revertOnUpdate: true }
  );

  return (
    <section ref={root} className="px-4">
      {day.theme && (
        <p className="d-head mx-auto mt-2 flex max-w-[330px] items-start gap-2 rounded-xl bg-ivory px-3 py-1.5 text-left text-[11px] leading-snug text-ink/80 ring-1 ring-sand/70">
          <Icon name="hanger" className="mt-px h-4 w-4 shrink-0 text-primary" />
          <span>
            <b className="font-semibold text-primary">Dress theme · </b>
            {day.theme}
          </span>
        </p>
      )}

      {/* Timeline */}
      <ol className="t-list relative mt-4 pl-7">
        <span className="chain absolute bottom-3 left-[6px] top-0 w-[8px]" aria-hidden />
        <span className="t-progress chain-lit absolute bottom-3 left-[6px] top-0 w-[8px]" aria-hidden />

        {day.events.map((ev, i) => {
          const key = `${day.id}-${i}`;
          const ms = eventMs(day, ev);
          const isLive = live?.nowMs != null && ms === live.nowMs;
          const isNext = !isLive && live?.nextItem?.ms === ms;
          const isPast = live?.now != null && ms < live.now && !isLive;
          const time = fmtTime(ev.t);
          const v = venues[ev.venue];
          const isOpen = open === key;
          const toggle = () => setOpen(isOpen ? null : key);

          return (
            <li key={key} className="t-item relative pb-3">
              {/* double gold ring on the chain */}
              <span
                className={`t-dot absolute -left-7 top-[36px] z-10 grid h-[22px] w-[22px] -translate-x-px place-items-center rounded-full border-[2.5px] bg-[#fbf4e6] shadow-[0_1px_3px_rgba(90,55,10,0.35)] ${
                  isLive ? "live-ring border-primary" : isPast ? "border-[#dcc58e]" : "border-[#b08636]"
                }`}
                aria-hidden
              >
                <span className={`h-[12px] w-[12px] rounded-full border-2 ${isLive ? "border-primary bg-gold-soft" : isPast ? "border-[#dcc58e]" : "border-[#b08636]"}`} />
              </span>

              <div
                role="button"
                tabIndex={0}
                aria-expanded={isOpen}
                onClick={toggle}
                onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), toggle())}
                style={CARD}
                className={`t-card cursor-pointer px-[20px] py-[16px] transition-[filter] duration-300 active:scale-[0.985] ${
                  isLive
                    ? "drop-shadow-[0_8px_16px_rgba(122,16,20,0.35)]"
                    : "drop-shadow-[0_6px_10px_rgba(110,75,25,0.16)]"
                } ${isPast ? "opacity-60" : ""}`}
              >
                <div className="flex items-center gap-3">
                  {/* gold medallion */}
                  <Medallion icon={ev.icon} live={isLive} />

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="font-caps text-[12px] font-bold tabular-nums tracking-wide text-primary">
                        {time.hm} {time.ap}
                        {ev.onwards && <span className="font-semibold text-[#9a7030]"> ONWARDS</span>}
                      </span>
                      {(isLive || isNext) && (
                        <span
                          className={`rounded-full px-2 py-[2px] text-[8.5px] font-semibold uppercase tracking-[0.14em] ${
                            isLive ? "bg-primary text-gold-soft" : "bg-cream text-ink/70"
                          }`}
                        >
                          {isLive ? "Now" : "Up next"}
                        </span>
                      )}
                    </div>
                    <h3 className="font-serif text-[19px] font-bold leading-[1.15] text-primary">{ev.title}</h3>
                    {ev.note && <p className="font-serif text-[13.5px] italic leading-snug text-[#8a6a3c]">{ev.note}</p>}
                    <p className="mt-0.5 flex items-center gap-1 text-[11px] text-ink/60">
                      <Icon name="pin" className="h-3.5 w-3.5 text-ink/50" />
                      {v.name}
                    </p>
                  </div>

                  <Icon
                    name="chevron"
                    className={`h-4 w-4 shrink-0 text-[#a8823f] transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                  />
                </div>

                <div className="acc" data-open={isOpen}>
                  <div>
                    <div className="mt-3 space-y-2 border-t border-[#d9bf86]/70 pt-3">
                      {ev.dress && (
                        <p className="flex items-start gap-2 text-[11.5px] leading-snug text-ink/80">
                          <Icon name="hanger" className="h-4 w-4 shrink-0 text-primary" />
                          <span>
                            <b className="font-semibold text-ink">Dress code: </b>
                            {ev.dress}
                          </span>
                        </p>
                      )}
                      <p className="flex items-start gap-2 text-[11.5px] leading-snug text-ink/80">
                        <Icon name="pin" className="h-4 w-4 shrink-0 text-primary" />
                        <span>
                          <b className="font-semibold text-ink">Venue: </b>
                          {v.name}, {v.area}
                        </span>
                      </p>
                      <div className="flex gap-2 pt-1">
                        <a
                          href={v.map}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-primary px-3 py-2 text-[11px] font-semibold text-gold-soft shadow-[0_8px_18px_-10px_rgba(122,16,20,0.9)] active:scale-95"
                        >
                          <Icon name="arrow" className="h-3.5 w-3.5" strokeWidth={2} /> Directions
                        </a>
                        {ev.meal && (
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              onMenu(day.id);
                            }}
                            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-cream px-3 py-2 text-[11px] font-semibold text-primary ring-1 ring-sand active:scale-95"
                          >
                            <Icon name="menu" className="h-3.5 w-3.5" strokeWidth={2} /> View menu
                          </button>
                        )}
                      </div>
                    </div>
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

// /img/card-frame.webp (1050x300): notched corners with a double gold line and filigree
// top-right and bottom-left. The 130px corners keep their size; edges and middle stretch.
const CARD = {
  borderStyle: "solid",
  borderWidth: 0,
  borderImage: "url(/img/card-frame.webp) 130 fill / 40px stretch",
};

// Beaded gold medallion with the event's icon inside
const BEADS = Array.from({ length: 30 }, (_, i) => {
  const t = (i / 30) * Math.PI * 2;
  return [24 + 19.6 * Math.cos(t), 24 + 19.6 * Math.sin(t)];
});

function Medallion({ icon, live }) {
  return (
    <span className="relative grid h-[52px] w-[52px] shrink-0 place-items-center">
      <svg viewBox="0 0 48 48" className="absolute inset-0 h-full w-full drop-shadow-[0_2px_3px_rgba(110,75,25,0.3)]" aria-hidden>
        <defs>
          <radialGradient id="med-fill" cx="40%" cy="35%" r="70%">
            <stop offset="0" stopColor="#fffaf0" />
            <stop offset="1" stopColor="#f1e1bb" />
          </radialGradient>
          <linearGradient id="med-gold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#e9cd8a" />
            <stop offset="0.5" stopColor="#b98a3e" />
            <stop offset="1" stopColor="#8c6424" />
          </linearGradient>
        </defs>
        <circle cx="24" cy="24" r="22.6" fill={live ? "#7a1014" : "url(#med-fill)"} stroke="url(#med-gold)" strokeWidth="1.3" />
        {BEADS.map(([x, y], i) => (
          <circle key={i} cx={x.toFixed(2)} cy={y.toFixed(2)} r="1.05" fill="url(#med-gold)" />
        ))}
        <circle cx="24" cy="24" r="16.8" fill="none" stroke="url(#med-gold)" strokeWidth="1.1" />
        <circle cx="24" cy="24" r="15.2" fill="none" stroke="url(#med-gold)" strokeWidth="0.5" strokeOpacity="0.7" />
      </svg>
      <Icon name={icon} className={`relative h-[20px] w-[20px] ${live ? "text-gold-soft" : "text-[#8c6424]"}`} strokeWidth={1.6} />
    </span>
  );
}

export function LiveBanner({ live, compact = false, centered = false }) {
  if (!live) return <div className={compact ? "h-[78px]" : "mt-4 h-[78px]"} />;
  let top, main, sub, icon = "heart", pulse = false;
  if (live.phase === "before") {
    top = "The celebrations begin in";
    main = `${live.daysToGo} ${live.daysToGo === 1 ? "day" : "days"}`;
    sub = "We can't wait to celebrate with you";
  } else if (live.phase === "after") {
    top = "Thank you";
    main = "for being part of our story";
    sub = `With love, ${couple.families}`;
  } else if (live.nowItem) {
    const n = live.nextItem && fmtTime(live.nextItem.e.t);
    top = "Happening now";
    main = live.nowItem.e.title;
    sub = venues[live.nowItem.e.venue].name + (n ? ` · Next at ${n.hm} ${n.ap}` : "");
    icon = live.nowItem.e.icon;
    pulse = true;
  } else if (live.nextItem) {
    const t = fmtTime(live.nextItem.e.t);
    top = `Up next · ${t.hm} ${t.ap}`;
    main = live.nextItem.e.title;
    sub = venues[live.nextItem.e.venue].name;
    icon = live.nextItem.e.icon;
  } else {
    top = "That's all for today";
    main = "Rest well";
    sub = "See you tomorrow";
  }
  if (centered) {
    // Home-arch version: a gold medallion (day count, or the event's icon) beside the text,
    // framed like a little velvet plaque with a "view itinerary" cue.
    const before = live.phase === "before";
    return (
      <div className="group relative flex items-center gap-3 rounded-[16px] bg-gradient-to-b from-[#6a0a0d] to-[#4a0507] p-2 pr-3 shadow-[0_16px_26px_-14px_rgba(0,0,0,0.95),inset_0_1px_0_rgba(255,226,170,0.18)] ring-1 ring-gold/80">
        <span className="pointer-events-none absolute inset-[3px] rounded-[13px] border border-gold-soft/25" aria-hidden />
        {/* medallion */}
        <span className={`relative grid h-[58px] w-[58px] shrink-0 place-items-center rounded-full bg-gradient-to-br from-[#fbe7b4] via-[#e2bd72] to-[#a87a32] p-[2.5px] shadow-[0_4px_10px_-3px_rgba(0,0,0,0.7)] ${pulse ? "live-ring" : ""}`}>
          <span className="grid h-full w-full place-items-center rounded-full bg-[radial-gradient(circle_at_35%_30%,#9a1c20,#5a0709)] text-gold-soft">
            {before ? (
              <span className="flex flex-col items-center leading-none">
                <span className="gold-text font-serif text-[22px] font-bold">{live.daysToGo}</span>
                <span className="mt-[2px] font-caps text-[7px] font-bold tracking-[0.14em] text-gold-soft/85">{live.daysToGo === 1 ? "DAY" : "DAYS"}</span>
              </span>
            ) : (
              <Icon name={icon} className="h-6 w-6" />
            )}
          </span>
        </span>
        <span className="relative min-w-0 flex-1 text-left">
          <span className="flex items-center gap-1.5 font-caps text-[8.5px] font-semibold tracking-[0.12em] text-gold-soft/80">
            {pulse && <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-gold-soft" />}
            {before ? "To the celebrations" : top}
          </span>
          <span className="gold-text block truncate font-serif text-[17px] font-bold leading-tight">
            {before ? `${days[0].day} ${days[0].month}` : main}
          </span>
          <span className="mt-[3px] flex items-center gap-1 font-caps text-[8.5px] font-semibold tracking-[0.1em] text-[#f3d798]">
            <span className="truncate">{before ? "View itinerary" : sub}</span>
            <span className="shrink-0 transition-transform group-hover:translate-x-0.5" aria-hidden>›</span>
          </span>
        </span>
      </div>
    );
  }
  return (
    <div className={`velvet relative ${compact ? "" : "mt-4"} flex items-center gap-4 overflow-hidden rounded-[22px] p-3.5 shadow-[0_18px_36px_-20px_rgba(62,11,12,0.85)] ring-1 ring-gold/60`}>
      <span className="pointer-events-none absolute inset-[5px] rounded-[18px] border border-gold-soft/30" aria-hidden />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/img/motif-gold.webp" alt="" className="pointer-events-none absolute -right-5 -top-4 h-28 w-28 opacity-[0.16]" />
      <span className={`relative grid h-11 w-11 shrink-0 place-items-center rounded-full bg-gradient-to-br from-gold-soft to-accent text-maroon ${pulse ? "live-ring" : ""}`}>
        <Icon name={icon} className="h-5 w-5" />
      </span>
      <div className="relative min-w-0">
        <p className="flex items-center gap-1.5 font-caps text-[10px] font-semibold tracking-[0.16em] text-gold-soft/80">
          {pulse && <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-gold-soft" />}
          {top}
        </p>
        <p className="gold-text truncate font-serif text-[21px] font-bold leading-tight">{main}</p>
        <p className="truncate text-[10.5px] text-[#f3e3c3]/75">{sub}</p>
      </div>
    </div>
  );
}

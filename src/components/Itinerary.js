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

      // Rail draws as you scroll
      gsap.fromTo(
        ".t-progress",
        { scaleY: 0 },
        { scaleY: 1, ease: "none", scrollTrigger: { trigger: ".t-list", start: "top 70%", end: "bottom 60%", scrub: 0.6 } }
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
        <span className="absolute bottom-8 left-[9px] top-8 w-[1.5px] rounded bg-sand/60" aria-hidden />
        <span className="t-progress absolute bottom-8 left-[9px] top-8 w-[1.5px] origin-top rounded bg-gradient-to-b from-[#e8c97c] via-gold to-[#a87a32]" aria-hidden />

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
              {/* gold knot on the rail */}
              <span className="t-dot absolute -left-7 top-[26px] z-10 grid h-[20px] w-[20px] place-items-center" aria-hidden>
                <span
                  className={`absolute h-[13px] w-[13px] rotate-45 rounded-[3px] ring-1 ${
                    isLive ? "live-ring bg-primary ring-primary" : isPast ? "bg-sand ring-sand" : "bg-[linear-gradient(135deg,#fbe9b8,#c9a45c)] ring-[#a87a32]"
                  }`}
                />
                <span className={`relative h-[5px] w-[5px] rounded-full ${isLive ? "bg-gold-soft" : "bg-white/90"}`} />
              </span>

              <div
                role="button"
                tabIndex={0}
                aria-expanded={isOpen}
                onClick={toggle}
                onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), toggle())}
                className={`t-card cursor-pointer rounded-[18px] bg-white p-3 transition-shadow duration-300 active:scale-[0.985] ${
                  isLive
                    ? "shadow-[0_18px_40px_-20px_rgba(122,16,20,0.6)] ring-[1.5px] ring-primary/60"
                    : isOpen
                      ? "shadow-[0_16px_36px_-22px_rgba(62,11,12,0.5)] ring-1 ring-sand"
                      : "shadow-[0_10px_24px_-16px_rgba(62,11,12,0.45)] ring-1 ring-[#ecdcb5]"
                } ${isPast ? "opacity-60" : ""}`}
              >
                <div className="flex items-start gap-3">
                  {/* gold coin */}
                  <span
                    className={`grid h-11 w-11 shrink-0 place-items-center rounded-full ring-1 shadow-[inset_0_1px_2px_rgba(255,255,255,0.7),0_4px_8px_-4px_rgba(90,55,10,0.7)] ${
                      isLive
                        ? "bg-[radial-gradient(circle_at_35%_30%,#a3262b,#7a1014_60%,#4e080a)] text-gold-soft ring-[#c9a45c]"
                        : "bg-[radial-gradient(circle_at_35%_30%,#fdf0c8,#e2bf72_50%,#b4873a)] text-[#5c3a0e] ring-[#a87a32]"
                    }`}
                  >
                    <span className="grid h-[34px] w-[34px] place-items-center rounded-full border border-[#8a6224]/35">
                      <Icon name={ev.icon} className="h-[18px] w-[18px]" />
                    </span>
                  </span>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="font-caps text-[11px] font-semibold tabular-nums tracking-wide text-[#9a7030]">
                        {time.hm} {time.ap}
                        {ev.onwards && <span className="font-medium text-umber"> onwards</span>}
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
                    <h3 className="font-serif text-[18px] font-bold leading-[1.15] text-primary">{ev.title}</h3>
                    {ev.note && <p className="font-serif text-[13.5px] italic leading-snug text-accent">{ev.note}</p>}
                    <p className="mt-1 flex items-center gap-1 text-[10.5px] text-ink/70">
                      <Icon name="pin" className="h-3 w-3 text-accent" />
                      {v.name}
                    </p>
                  </div>

                  <Icon
                    name="chevron"
                    className={`mt-1 h-4 w-4 shrink-0 text-accent transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                  />
                </div>

                <div className="acc" data-open={isOpen}>
                  <div>
                    <div className="mt-3 space-y-2 border-t border-dashed border-gold/50 pt-3">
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

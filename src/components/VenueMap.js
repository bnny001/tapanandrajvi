"use client";

import { forwardRef, useEffect, useImperativeHandle, useRef } from "react";
import { resortMap } from "@/data/wedding";
import Icon from "./Icons";

// The resort's aerial photo with tappable pins. It is wider than a phone, so it pans
// sideways under the finger; selecting a place (here or from a venue card) glides the
// photo to bring that pin into the middle. Places where wedding events happen wear a
// maroon pin; the hotel's other places and villas keep the gold of its own map.
//
// props: selected = place id or null, onSelect(placeId), eventPlaces = { placeId: [venue, ...] }
const eventsLine = (here) => {
  const n = here.reduce((sum, v) => sum + v.count, 0);
  return `${n} ${n === 1 ? "event" : "events"} here · see below`;
};

const VenueMap = forwardRef(function VenueMap({ selected, onSelect, eventPlaces }, ref) {
  const box = useRef(null);
  const frame = useRef(null);

  const centerOn = (id, smooth = true) => {
    const el = box.current;
    const p = resortMap.places[id];
    if (!el || !p) return;
    const left = (p.x / 100) * el.scrollWidth - el.clientWidth / 2;
    el.scrollTo({ left: Math.max(0, left), behavior: smooth ? "smooth" : "auto" });
  };

  // the parent calls this from a venue card's "Show on map"
  useImperativeHandle(ref, () => ({
    show(id) {
      frame.current?.scrollIntoView({ behavior: "smooth", block: "center" });
      centerOn(id);
    },
  }));

  // open on the middle of the resort, where the villas cluster
  useEffect(() => {
    const el = box.current;
    if (el) el.scrollLeft = (el.scrollWidth - el.clientWidth) * 0.42;
  }, []);

  useEffect(() => {
    if (selected) centerOn(selected);
  }, [selected]);

  const place = selected ? resortMap.places[selected] : null;
  const here = selected ? eventPlaces[selected] : null;

  return (
    <div ref={frame} className="mx-4 mt-4 overflow-hidden rounded-[18px] bg-ivory shadow-[0_10px_22px_-14px_rgba(110,75,25,0.6)] ring-1 ring-[#d9bf86]">
      <div className="relative">
        <div ref={box} className="no-scrollbar h-[min(300px,70vw)] overflow-x-auto overflow-y-hidden overscroll-x-contain">
          <div className="relative h-full" style={{ aspectRatio: `${resortMap.width} / ${resortMap.height}` }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={resortMap.src} alt="Aerial view of ITC Mementos, Udaipur" draggable={false} className="h-full w-full select-none" />
            {Object.entries(resortMap.places).map(([id, p]) => {
              const isEvent = Boolean(eventPlaces[id]);
              const isSel = selected === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => onSelect(isSel ? null : id)}
                  aria-label={p.name}
                  aria-pressed={isSel}
                  className={`absolute grid -translate-x-1/2 -translate-y-1/2 place-items-center transition-transform duration-300 ${
                    isSel ? "z-20 scale-125" : isEvent ? "z-10" : "z-0"
                  }`}
                  style={{ left: `${p.x}%`, top: `${p.y}%` }}
                >
                  {/* a bigger invisible target for fingers */}
                  <span className="absolute -inset-2.5" aria-hidden />
                  {isSel && <span className="map-ping absolute inset-0 rounded-full" aria-hidden />}
                  <span
                    className={`relative grid place-items-center rounded-full font-caps font-bold leading-none shadow-[0_2px_6px_rgba(0,0,0,0.55)] ${
                      isEvent
                        ? "h-[24px] min-w-[24px] bg-primary px-1 text-[10px] text-gold-soft ring-2 ring-[#e2bd72]"
                        : "h-[19px] min-w-[19px] bg-gradient-to-b from-[#f3dc9f] to-[#c9a45c] px-[3px] text-[9px] text-[#4a2c08] ring-1 ring-white/70"
                    }`}
                  >
                    {p.no ?? <Icon name="pin" className="h-3 w-3" strokeWidth={2} />}
                  </span>
                  {isSel && (
                    <span className="pointer-events-none absolute bottom-full mb-1.5 whitespace-nowrap rounded-full bg-[#2b1a0c]/85 px-2 py-[3px] text-[9px] font-semibold text-gold-soft backdrop-blur">
                      {p.name}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
        <span className="pointer-events-none absolute bottom-2 right-2 flex items-center gap-1 rounded-full bg-[#2b1a0c]/60 px-2 py-[3px] text-[9px] font-semibold text-gold-soft/90 backdrop-blur">
          ‹ swipe to explore ›
        </span>
      </div>

      {/* what's at the selected pin */}
      <div className="flex min-h-[58px] items-center gap-3 border-t border-[#d9bf86]/70 px-4 py-2.5">
        {place ? (
          <>
            <span
              className={`grid h-8 min-w-8 shrink-0 place-items-center rounded-full px-1 font-caps text-[11px] font-bold ${
                here ? "bg-primary text-gold-soft" : "bg-gradient-to-b from-[#f3dc9f] to-[#c9a45c] text-[#4a2c08]"
              }`}
            >
              {place.no ?? <Icon name="pin" className="h-4 w-4" strokeWidth={2} />}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate font-serif text-[16px] font-bold leading-tight text-primary">
                {here ? here.map((v) => v.name).join(" · ") : place.name}
              </span>
              <span className="block truncate text-[11px] text-ink/60">
                {here ? eventsLine(here) : place.sub ?? "ITC Mementos"}
              </span>
            </span>
          </>
        ) : (
          <span className="flex items-center gap-2 text-[11.5px] text-ink/70">
            <span className="grid h-5 w-5 place-items-center rounded-full bg-primary text-[8px] font-bold text-gold-soft ring-1 ring-[#e2bd72]">●</span>
            Tap a pin. Maroon pins are where our celebrations happen.
          </span>
        )}
      </div>
    </div>
  );
});

export default VenueMap;

"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { couple, days } from "@/data/wedding";
import { getNow, liveState } from "@/lib/time";
import Intro from "./Intro";
import Home from "./Home";
import Hero from "./Hero";
import DayTabs from "./DayTabs";
import DayPoster from "./DayPoster";
import Itinerary from "./Itinerary";
import Venues from "./Venues";
import Dining from "./Dining";
import BottomNav from "./BottomNav";
import ContactSheet from "./ContactSheet";
import { Petals } from "./Decor";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function WeddingApp() {
  const [ready, setReady] = useState(false);
  const [tab, setTab] = useState("home");
  const [dayId, setDayId] = useState(days[0].id);
  const [live, setLive] = useState(null);
  const [helpOpen, setHelpOpen] = useState(false);
  const main = useRef(null);

  // Live "now / next" state, refreshed every minute. Opens today's tab automatically.
  useEffect(() => {
    const tick = (first) => {
      const s = liveState(getNow());
      setLive(s);
      if (first && s.todayId) setDayId(s.todayId);
    };
    tick(true);
    const id = setInterval(() => tick(false), 60_000);
    return () => clearInterval(id);
  }, []);

  const go = (next, opts = {}) => {
    if (opts.dayId) setDayId(opts.dayId);
    if (next !== tab) setTab(next);
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  // Page transition between tabs
  useGSAP(
    () => {
      if (!ready) return;
      gsap.fromTo(
        ".page",
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.6, ease: "power3.out", clearProps: "transform" }
      );
      ScrollTrigger.refresh();
    },
    { scope: main, dependencies: [tab, ready] }
  );

  return (
    <>
      <Intro onDone={() => setReady(true)} />
      <Petals />

      <div ref={main} className={`paper relative z-10 mx-auto min-h-dvh overflow-x-clip max-w-[480px] ${tab === "home" ? "" : "pb-[92px]"} shadow-[0_0_60px_rgba(62,11,12,0.12)]`}>
        {tab !== "home" && tab !== "itinerary" && <Hero tab={tab} ready={ready} />}

        {tab === "itinerary" && <DayPoster dayId={dayId} ready={ready} />}

        {(tab === "itinerary" || tab === "dining") && (
          <DayTabs dayId={dayId} onChange={setDayId} todayId={live?.todayId} />
        )}

        <main className="page">
          {tab === "home" && (
            <Home ready={ready} live={live} onGo={(t) => go(t)} />
          )}
          {tab === "itinerary" && <Itinerary dayId={dayId} live={live} ready={ready} onMenu={(d) => go("dining", { dayId: d })} />}
          {tab === "venues" && <Venues />}
          {tab === "dining" && <Dining key={dayId} dayId={dayId} />}
        </main>

        {tab !== "home" && (
        <footer className="mt-12 [container-type:inline-size]">
          {/* footer-card.webp: frieze with a dome on top, pond at the foot; only the plain velvet middle stretches */}
          <div
            className="relative px-8 text-center"
            style={{
              borderStyle: "solid",
              borderWidth: "10.6cqw 0 10cqw",
              borderImage: "url(/img/footer-card.webp) 92 0 86 fill / 10.6cqw 0 10cqw stretch",
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/img/motif-gold.webp" alt="" className="absolute left-1/2 top-[-8.6cqw] h-[11cqw] w-[11cqw] -translate-x-1/2 opacity-95" />
            <div className="pb-[5cqw] pt-[4cqw]">
              <p className="font-caps text-[11px] font-semibold tracking-[0.2em] text-gold-soft/85">With love from</p>
              <p className="gold-text mt-1 font-caps text-[21px] font-bold leading-tight tracking-wide">{couple.families}</p>
              <p className="mt-2 font-serif text-[15px] italic leading-snug text-[#f3e3c3]/85">{couple.welcome}</p>
              <p className="label mt-2.5 text-[9.5px] text-gold-soft/70">{couple.hashtag}</p>
            </div>
          </div>
        </footer>
        )}
      </div>

      <BottomNav tab={tab} ready={ready} onChange={(t) => go(t)} onHelp={() => setHelpOpen(true)} />
      <ContactSheet open={helpOpen} onClose={() => setHelpOpen(false)} />
    </>
  );
}

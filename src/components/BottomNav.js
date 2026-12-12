"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import Icon from "./Icons";

gsap.registerPlugin(useGSAP);

const items = [
  { id: "home", label: "Home", icon: "home" },
  { id: "itinerary", label: "Itinerary", icon: "heart" },
  { id: "venues", label: "Venues", icon: "pin" },
  { id: "dining", label: "Dining", icon: "menu" },
  { id: "help", label: "Help", icon: "phone" },
];

// Floating velvet capsule, icons only. The active item sits on a gold pill.
export default function BottomNav({ tab, onChange, onHelp, ready = true }) {
  const root = useRef(null);

  useGSAP(
    () => {
      gsap.fromTo(`[data-nav="${tab}"] .nav-pill`, { scale: 0.6, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.5, ease: "back.out(2)" });
    },
    { scope: root, dependencies: [tab] }
  );

  // Capsule rises in once the invitation has opened
  useGSAP(
    () => {
      if (!ready) return;
      gsap.from(root.current, { y: 90, opacity: 0, duration: 0.9, ease: "back.out(1.4)", delay: 0.9 });
    },
    { scope: root, dependencies: [ready] }
  );

  return (
    <nav
      ref={root}
      aria-label="Sections"
      className="fixed inset-x-0 bottom-[max(12px,env(safe-area-inset-bottom))] z-40 mx-auto w-[calc(100%-24px)] max-w-[440px]"
    >
      <ul className="velvet relative flex items-center justify-between gap-1 rounded-full p-1.5 shadow-[0_14px_30px_-10px_rgba(20,2,3,0.75)] ring-1 ring-gold/80">
        <span className="pointer-events-none absolute inset-[3px] rounded-full border border-gold-soft/25" aria-hidden />
        {items.map(({ id, label, icon }) => {
          const active = tab === id;
          return (
            <li key={id} className="flex-1">
              <button
                data-nav={id}
                onClick={() => (id === "help" ? onHelp() : onChange(id))}
                aria-current={active ? "page" : undefined}
                aria-label={label}
                title={label}
                className="relative flex h-11 w-full items-center justify-center rounded-full"
              >
                {active && (
                  <span className="nav-pill absolute inset-y-0 left-1/2 w-[58px] -translate-x-1/2 rounded-full bg-gradient-to-b from-[#f6dfaa] to-[#d3ac62] shadow-[inset_0_1px_0_#fff3d0,0_4px_10px_-4px_rgba(0,0,0,0.5)]" />
                )}
                <span className={`relative ${active ? "text-maroon" : "text-gold-soft/70"}`}>
                  <Icon name={icon} className="h-[21px] w-[21px]" strokeWidth={active ? 1.8 : 1.5} />
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

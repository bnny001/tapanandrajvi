"use client";

import { useEffect } from "react";
import { contacts } from "@/data/wedding";
import Icon from "./Icons";
import { CARD, Flourish, Medallion } from "./Ornate";

export default function ContactSheet({ open, onClose }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <div className={`fixed inset-0 z-[60] ${open ? "" : "pointer-events-none"}`} inert={!open}>
      <div
        onClick={onClose}
        className={`absolute inset-0 bg-ink/30 backdrop-blur-[2px] transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0"}`}
      />
      <div
        role="dialog"
        aria-label="Contacts"
        className={`paper absolute inset-x-0 bottom-0 mx-auto max-w-[480px] overflow-hidden rounded-t-[32px] border-t-[3px] border-[#c9a45c] px-4 pb-[max(24px,env(safe-area-inset-bottom))] pt-3 shadow-[0_-20px_50px_-20px_rgba(62,11,12,0.6)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          open ? "translate-y-0" : "translate-y-full"
        }`}
      >
        <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-[#c9a45c]/70" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/img/motif-gold.webp" alt="" className="mx-auto h-9 w-9" />
        <h2 className="mt-1 text-center font-script text-[24px] font-bold leading-tight text-primary">For your convenience</h2>
        <Flourish className="mx-auto mt-1 h-2.5 w-28 text-[#b08636]" />
        <p className="mb-3 mt-1 text-center font-serif text-[14px] italic text-[#8a6a3c]">We&apos;re here for anything you need</p>

        <ul className="space-y-1.5">
          {contacts.map((c) => (
            <li key={c.label}>
              <Row
                href={c.short ? undefined : `tel:${c.phone.replace(/\s/g, "")}`}
                style={CARD}
                className="flex items-center gap-3 py-[13px] pl-[28px] pr-[30px] drop-shadow-[0_5px_8px_rgba(110,75,25,0.14)] transition active:scale-[0.98]"
              >
                <Medallion icon={c.icon} />
                <span className="min-w-0 flex-1">
                  <span className="block font-serif text-[16.5px] font-bold leading-tight text-primary">{c.label}</span>
                  <span className="block text-[11px] text-ink/60">{c.sub}</span>
                  {!c.short && <span className="mt-0.5 block font-caps text-[11.5px] font-bold tabular-nums tracking-wide text-[#9a7030]">{c.phone}</span>}
                </span>
                {c.short ? (
                  <span className="mt-2 shrink-0 rounded-full bg-[#fdf9f0] px-2.5 py-1 font-caps text-[10.5px] font-bold uppercase tracking-[0.1em] text-primary ring-1 ring-[#d4b878]">
                    Dial {c.phone}
                  </span>
                ) : (
                  <span className="mt-2 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-primary text-gold-soft shadow-[0_8px_18px_-10px_rgba(122,16,20,0.9)] ring-2 ring-[#d4b878]/60">
                    <Icon name="phone" className="h-3.5 w-3.5" strokeWidth={1.8} />
                  </span>
                )}
              </Row>
            </li>
          ))}
        </ul>

        <button
          onClick={onClose}
          className="mt-4 w-full rounded-full bg-primary py-3 font-caps text-[11px] font-bold uppercase tracking-[0.18em] text-gold-soft shadow-[0_8px_18px_-10px_rgba(122,16,20,0.9)] active:scale-[0.98]"
        >
          Close
        </button>
      </div>
    </div>
  );
}

// Room-phone extensions aren't callable from a mobile, so they render as plain rows.
function Row({ href, children, className, style }) {
  return href ? (
    <a href={href} className={className} style={style}>{children}</a>
  ) : (
    <div className={className} style={style}>{children}</div>
  );
}

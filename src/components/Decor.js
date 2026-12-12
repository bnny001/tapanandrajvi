// Decorative SVGs: Mughal arches, lotus posies, gold dividers and petals.
// Everything is deterministic (no Math.random) so server & client markup match.

export const ARCH_PATH =
  "M0,140 L0,78 C0,52 26,44 52,38 C76,32 90,22 96,8 C97.5,4 99,1.5 100,0 C101,1.5 102.5,4 104,8 C110,22 124,32 148,38 C174,44 200,52 200,78 L200,140 Z";

export function ArchShape({ className = "", fill = "#ffffff", stroke }) {
  return (
    <svg viewBox="0 0 200 140" preserveAspectRatio="none" className={className} aria-hidden>
      <path d={ARCH_PATH} fill={fill} />
      {stroke && (
        <path
          d={ARCH_PATH.replace(/ L200,140 Z$/, "").replace(/^M0,140 L/, "M")}
          transform="translate(8 8) scale(0.92 0.95)"
          fill="none"
          stroke={stroke}
          strokeWidth="0.8"
          vectorEffect="non-scaling-stroke"
        />
      )}
    </svg>
  );
}

// Layered lotus-pink / ivory bloom.
export function Bloom({ className = "", tone = "lotus" }) {
  const tones = {
    ivory: ["#fff8ea", "#f6e7c8", "#ecd5a3", "#c9a45c"],
    rose: ["#f3b9bb", "#e2898f", "#c9606a", "#8f2a30"],
    lotus: ["#fbe3e1", "#f4c3c3", "#e9a0a4", "#d98a2b"],
  }[tone];
  return (
    <svg viewBox="-50 -50 100 100" className={className} aria-hidden>
      {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
        <ellipse key={`o${a}`} cx="0" cy="-26" rx="15" ry="25" fill={tones[0]} transform={`rotate(${a})`} />
      ))}
      {[22, 82, 142, 202, 262, 322].map((a) => (
        <ellipse key={`m${a}`} cx="0" cy="-17" rx="12" ry="18" fill={tones[1]} transform={`rotate(${a})`} />
      ))}
      {[0, 72, 144, 216, 288].map((a) => (
        <ellipse key={`i${a}`} cx="0" cy="-9" rx="8" ry="11" fill={tones[2]} transform={`rotate(${a})`} />
      ))}
      <circle r="6" fill={tones[3]} />
      {[0, 60, 120, 180, 240, 300].map((a) => (
        <circle key={`s${a}`} cx="0" cy="-3.4" r="1.1" fill="#f6dd9e" transform={`rotate(${a})`} />
      ))}
    </svg>
  );
}

// A small cluster: lotus, ivory jasmine bloom and banana-leaf greens.
export function Posy({ className = "", flip = false }) {
  return (
    <div className={`pointer-events-none ${className}`} style={flip ? { transform: "scaleX(-1)" } : undefined} aria-hidden>
      <svg viewBox="0 0 120 90" className="absolute inset-0 h-full w-full">
        <ellipse cx="30" cy="62" rx="24" ry="7" fill="#4f6b32" transform="rotate(-25 30 62)" />
        <ellipse cx="88" cy="58" rx="22" ry="6" fill="#3f5a28" transform="rotate(28 88 58)" />
        <ellipse cx="60" cy="80" rx="18" ry="5" fill="#64813f" transform="rotate(-6 60 80)" />
        <path d="M10 70 Q30 60 50 64 M70 62 Q90 50 112 54" stroke="#c9d7a3" strokeOpacity="0.5" strokeWidth="0.6" fill="none" />
      </svg>
      <Bloom className="absolute left-[18%] top-[8%] h-[62%] w-[52%] drop-shadow-[0_4px_8px_rgba(62,11,12,0.25)]" />
      <Bloom tone="ivory" className="absolute right-[6%] top-[38%] h-[40%] w-[34%] drop-shadow-[0_3px_6px_rgba(62,11,12,0.25)]" />
      <Bloom tone="rose" className="absolute left-[2%] top-[48%] h-[34%] w-[28%]" />
    </div>
  );
}

// Gold hairlines with a small paisley-diamond in the middle.
export function Divider({ className = "", tone = "var(--color-accent)" }) {
  return (
    <div className={`flex items-center justify-center gap-2.5 ${className}`} aria-hidden>
      <span className="h-px w-14" style={{ background: `linear-gradient(to right, transparent, ${tone})` }} />
      <svg width="30" height="12" viewBox="0 0 30 12" fill={tone}>
        <circle cx="3" cy="6" r="1.2" />
        <path d="M15 0.5 L20 6 L15 11.5 L10 6Z" />
        <path d="M15 3.4 L17.4 6 L15 8.6 L12.6 6Z" fill="#fdf8ee" />
        <circle cx="27" cy="6" r="1.2" />
      </svg>
      <span className="h-px w-14" style={{ background: `linear-gradient(to left, transparent, ${tone})` }} />
    </div>
  );
}

// Mughal multifoil arch outline (viewBox 0 0 100 60): used to crown day banners & cards.
export const FOIL_ARCH =
  "M0,60 L0,34 C0,26 6,22 12,21 C14,15 20,12 26,13 C29,7 35,4 41,5 C44,1 47,0 50,0 C53,0 56,1 59,5 C65,4 71,7 74,13 C80,12 86,15 88,21 C94,22 100,26 100,34 L100,60";

export function Petals({ count = 8 }) {
  const cfg = [
    [6, 14, 0], [18, 18, 4], [31, 12, 8], [47, 20, 2],
    [59, 16, 11], [72, 13, 6], [84, 19, 9], [93, 15, 13],
  ].slice(0, count);
  return (
    <div className="pointer-events-none fixed inset-0 z-20 overflow-hidden" aria-hidden>
      {cfg.map(([left, dur, delay], i) => (
        <span
          key={i}
          className="petal"
          style={{
            left: `${left}%`,
            animationDuration: `${dur}s`,
            animationDelay: `-${delay}s`,
            scale: i % 2 ? "0.75" : "1",
            opacity: i % 3 === 0 ? 0.5 : 0.75,
          }}
        />
      ))}
    </div>
  );
}

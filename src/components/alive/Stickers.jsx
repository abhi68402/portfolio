import { useState } from "react";
import { m } from "motion/react";

// Inspired by Fancy Components' "Drag Elements" (and Magic UI's circling text):
// three die-cut stickers slapped around the hero polaroid that you can peel
// off and move anywhere in the hero. Whatever you pick up comes to the top of
// the pile. Pure decoration, hidden from screen readers.
let top = 10;

function Sticker({ constraints, className, rotate, delay, onGrab, children, label }) {
  const [z, setZ] = useState(1);
  return (
    <m.div
      aria-hidden="true"
      title={label}
      drag
      dragConstraints={constraints}
      dragElastic={0.18}
      dragTransition={{ bounceStiffness: 300, bounceDamping: 18, power: 0.25 }}
      onDragStart={() => { setZ(++top); onGrab(); }}
      initial={{ opacity: 0, scale: 1.6, rotate: rotate - 14 }}
      animate={{ opacity: 1, scale: 1, rotate }}
      transition={{ delay, type: "spring", stiffness: 260, damping: 16 }}
      whileHover={{ scale: 1.06, rotate: rotate + 4 }}
      whileDrag={{ scale: 1.14, rotate: rotate + 9 }}
      style={{ zIndex: z }}
      className={`sticker absolute touch-none select-none ${className}`}
    >
      {children}
    </m.div>
  );
}

export default function Stickers({ constraints }) {
  const [grabbed, setGrabbed] = useState(false);
  const grab = () => setGrabbed(true);
  return (
    <>
      <Sticker constraints={constraints} onGrab={grab} rotate={-12} delay={0.9} label="Drag me" className="-left-4 top-[34%] sm:-left-16">
        <Stamp />
      </Sticker>
      <Sticker constraints={constraints} onGrab={grab} rotate={10} delay={1.05} label="Drag me" className="-right-3 top-[14%] sm:-right-12">
        <HoloStar />
      </Sticker>
      <Sticker constraints={constraints} onGrab={grab} rotate={-6} delay={1.2} label="Drag me" className="-left-3 bottom-[13%] sm:-left-10">
        <Paw />
      </Sticker>
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -top-9 left-0 -rotate-3 font-hand text-xl leading-none text-red transition-opacity duration-500 sm:-left-20 sm:top-[25%] sm:-rotate-6 sm:text-lg ${grabbed ? "opacity-0" : "opacity-100"}`}
      >
        psst, these peel off ↓
      </span>
    </>
  );
}

// Round "open to work" sticker; the ring of text slowly turns.
function Stamp() {
  return (
    <svg viewBox="0 0 120 120" className="h-[78px] w-[78px] sm:h-[100px] sm:w-[100px]">
      <defs>
        <path id="stamp-ring" d="M60 60m-42 0a42 42 0 1 1 84 0a42 42 0 1 1 -84 0" />
      </defs>
      <circle cx="60" cy="60" r="57" fill="var(--card)" />
      <circle cx="60" cy="60" r="54" fill="none" stroke="var(--red)" strokeWidth="2.5" />
      <circle cx="60" cy="60" r="30" fill="none" stroke="var(--red)" strokeWidth="1.5" strokeDasharray="2 3" />
      <g className="stamp-spin">
        <text fill="var(--red)" fontFamily="JetBrains Mono Variable, monospace" fontSize="10.5" fontWeight="700" letterSpacing="2.2">
          <textPath href="#stamp-ring">OPEN TO WORK ✦ CLASS OF 2026 ✦</textPath>
        </text>
      </g>
      <text x="60" y="58" textAnchor="middle" fill="var(--red)" fontFamily="Fraunces Variable, serif" fontWeight="800" fontSize="17">HIRE</text>
      <text x="60" y="76" textAnchor="middle" fill="var(--red)" fontFamily="Fraunces Variable, serif" fontWeight="800" fontSize="17">ME?</text>
    </svg>
  );
}

// Holographic foil star: the rainbow sheen turns when you hover or drag it.
function HoloStar() {
  return (
    <div className="holo-star grid h-[74px] w-[74px] place-items-center sm:h-[92px] sm:w-[92px]">
      <span className="relative z-10 mt-1 text-center font-mono text-[8px] font-bold leading-tight tracking-[0.12em] text-[#1b2232] sm:text-[9.5px]">
        100%<br />HUMAN<br />MADE
      </span>
    </div>
  );
}

// "Street-dog approved" paw sticker (from the hobbies list).
function Paw() {
  return (
    <div className="flex items-center gap-1.5 rounded-full bg-[#ffe066] py-1.5 pl-2 pr-3 text-[#1b2232]">
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor" aria-hidden="true">
        <ellipse cx="12" cy="16" rx="5" ry="4.2" />
        <ellipse cx="5.2" cy="10.6" rx="2.1" ry="2.7" transform="rotate(-18 5.2 10.6)" />
        <ellipse cx="9.4" cy="6.6" rx="2.1" ry="2.8" transform="rotate(-6 9.4 6.6)" />
        <ellipse cx="14.6" cy="6.6" rx="2.1" ry="2.8" transform="rotate(6 14.6 6.6)" />
        <ellipse cx="18.8" cy="10.6" rx="2.1" ry="2.7" transform="rotate(18 18.8 10.6)" />
      </svg>
      <span className="font-hand text-lg leading-none sm:text-xl">street-dog approved</span>
    </div>
  );
}

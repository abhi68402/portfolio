import { useState } from "react";
import { m } from "motion/react";

// Inspired by Fancy Components' "Drag Elements": a die-cut holographic star
// stuck on the hero polaroid that you can peel off and move anywhere in the
// hero. Pure decoration, hidden from screen readers.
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
  return (
    <>
      <Sticker constraints={constraints} onGrab={() => setGrabbed(true)} rotate={10} delay={0.9} label="Drag me" className="-right-3 top-[14%] sm:-right-12">
        <HoloStar />
      </Sticker>
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -top-9 left-0 -rotate-3 font-hand text-xl leading-none text-red transition-opacity duration-500 sm:left-full sm:top-[30%] sm:ml-2 sm:w-24 sm:rotate-6 sm:leading-tight ${grabbed ? "opacity-0" : "opacity-100"}`}
      >
        psst, that star peels off <span className="max-sm:hidden">↑</span>
      </span>
    </>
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

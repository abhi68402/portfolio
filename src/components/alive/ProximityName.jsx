import { useEffect, useRef } from "react";
import { finePointer, reducedMotion } from "./motionPrefs";

// Inspired by Fancy Components' "Variable Font & Cursor" / text proximity.
// Each letter of the name is a span. On load the ink "soaks in" (weight
// 200 → 600, staggered). After that, letters near the mouse swell toward the
// heaviest weight of Fraunces (900), like pressing harder with the pen.
// Mouse/trackpad only; no re-renders (styles are set straight on the spans).
const MIN = 600, MAX = 900, RADIUS = 210;

// One word, split into letters; the word never breaks across lines.
export function Letters({ text, start = 0 }) {
  return (
    <span className="whitespace-nowrap">
      {[...text].map((ch, i) => (
        <span key={i} data-l="" className="ink-letter" style={{ "--i": start + i }}>{ch}</span>
      ))}
    </span>
  );
}

export function useProximityWeight() {
  const ref = useRef(null);
  useEffect(() => {
    const root = ref.current;
    if (!root || reducedMotion() || !finePointer()) return;
    const letters = [...root.querySelectorAll("[data-l]")];
    let raf = 0, x = -1e4, y = -1e4, dirty = false;

    const paint = () => {
      raf = 0;
      const box = root.getBoundingClientRect();
      const near = x > box.left - RADIUS && x < box.right + RADIUS && y > box.top - RADIUS && y < box.bottom + RADIUS;
      if (!near) {
        if (dirty) { letters.forEach((el) => (el.style.fontWeight = "")); dirty = false; }
        return;
      }
      dirty = true;
      for (const el of letters) {
        const r = el.getBoundingClientRect();
        const d = Math.hypot(x - (r.left + r.width / 2), y - (r.top + r.height / 2));
        const t = Math.max(0, 1 - d / RADIUS);
        el.style.fontWeight = String(Math.round(MIN + (MAX - MIN) * t * t * (3 - 2 * t)));
      }
    };
    const onMove = (e) => { x = e.clientX; y = e.clientY; if (!raf) raf = requestAnimationFrame(paint); };
    const onLeave = () => { x = y = -1e4; if (!raf) raf = requestAnimationFrame(paint); };
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(raf);
    };
  }, []);
  return ref;
}

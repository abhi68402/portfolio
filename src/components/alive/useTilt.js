import { useCallback } from "react";
import { finePointer, reducedMotion } from "./motionPrefs";

// Inspired by Aceternity's "3D Card Effect" and Magic UI's "Magic Card": an
// index card leans toward the cursor like paper picked up by one corner, and a
// soft lamp spot plus an ink-blue rim follow the pointer (see .glare in
// index.css). Uses the CSS `rotate` property, so it adds to the card's own
// tilt and hover lift instead of replacing them. Mouse/trackpad only.
const MAX_DEG = 7;

export default function useTilt() {
  const onPointerMove = useCallback((e) => {
    if (e.pointerType !== "mouse" || !finePointer() || reducedMotion()) return;
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
    const dx = px - 0.5, dy = py - 0.5;
    const mag = Math.min(1, Math.hypot(dx, dy) * 2);
    el.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
    el.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
    // axis (−dy, dx): the edge under the cursor dips away from the viewer
    el.style.rotate = mag < 0.02 ? "" : `${(-dy).toFixed(3)} ${dx.toFixed(3)} 0 ${(mag * MAX_DEG).toFixed(2)}deg`;
    el.dataset.tilting = "";
  }, []);
  const onPointerLeave = useCallback((e) => {
    const el = e.currentTarget;
    el.style.rotate = "";
    delete el.dataset.tilting;
  }, []);
  return { onPointerMove, onPointerLeave };
}

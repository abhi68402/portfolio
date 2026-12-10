import { useEffect } from "react";
import { reducedMotion } from "./motionPrefs";

// Inspired by Magic UI's "Cool Mode": pressing a button flicks a few ink
// stars and dots off the nib. Also adds the magnetic pull on [data-magnetic]
// buttons (inspired by Hover.dev / Fancy Components' magnetic buttons): they
// lean toward a nearby cursor. One listener each for the whole page; plain DOM,
// no React re-renders. Both sit out when reduced motion is on.
const GLYPHS = ["✦", "✧", "★", "•", "✶", "•"];
const INKS = ["var(--blue)", "var(--red)", "#f2b705", "var(--ink)"];
const MAGNET_RADIUS = 90, MAGNET_PULL = 0.22;

export default function InkBurst() {
  useEffect(() => {
    if (reducedMotion()) return;
    let live = 0;

    const burst = (e) => {
      if (e.button !== 0 || live > 4) return;
      const target = e.target.closest?.(".btn, [data-burst]");
      if (!target) return;
      const layer = document.createElement("div");
      layer.className = "ink-burst";
      layer.setAttribute("aria-hidden", "true");
      layer.style.left = `${e.clientX}px`;
      layer.style.top = `${e.clientY}px`;
      const n = 9;
      for (let i = 0; i < n; i++) {
        const s = document.createElement("span");
        const a = (i / n) * Math.PI * 2 + Math.random() * 0.6;
        const d = 34 + Math.random() * 46;
        s.textContent = GLYPHS[i % GLYPHS.length];
        s.style.setProperty("--dx", `${Math.cos(a) * d}px`);
        s.style.setProperty("--dy", `${Math.sin(a) * d - 18}px`);
        s.style.setProperty("--rot", `${(Math.random() - 0.5) * 260}deg`);
        s.style.setProperty("--size", `${10 + Math.random() * 10}px`);
        s.style.color = INKS[i % INKS.length];
        layer.appendChild(s);
      }
      document.body.appendChild(layer);
      live++;
      setTimeout(() => { layer.remove(); live--; }, 900);
    };
    document.addEventListener("pointerdown", burst);

    // Magnetic buttons (mouse/trackpad only)
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    let raf = 0, x = 0, y = 0;
    const pull = () => {
      raf = 0;
      for (const el of document.querySelectorAll("[data-magnetic]")) {
        const r = el.getBoundingClientRect();
        const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
        const dx = x - cx, dy = y - cy;
        const near = Math.abs(dx) < r.width / 2 + MAGNET_RADIUS && Math.abs(dy) < r.height / 2 + MAGNET_RADIUS;
        el.style.translate = near ? `${(dx * MAGNET_PULL).toFixed(1)}px ${(dy * MAGNET_PULL).toFixed(1)}px` : "";
      }
    };
    const onMove = (e) => { x = e.clientX; y = e.clientY; if (!raf) raf = requestAnimationFrame(pull); };
    if (fine) window.addEventListener("pointermove", onMove, { passive: true });

    return () => {
      document.removeEventListener("pointerdown", burst);
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);
  return null;
}

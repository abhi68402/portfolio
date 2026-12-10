import { useEffect, useRef, useState } from "react";
import { reducedMotion } from "./motionPrefs";

// Inspired by Magic UI's "Hyper Text": a mono HUD label that decodes out of
// random characters, left to right, the first time it scrolls into view, like
// a readout settling on a mission-control screen. Screen readers get the real
// text; the animated copy is hidden from them.
const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&*+=/<>";

export default function ScrambleText({ text, className = "" }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(text);
  useEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion() || !("IntersectionObserver" in window)) return;
    let raf = 0;
    setShown(text.replace(/\S/g, "·"));
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const dur = 380 + text.length * 22;
      const tick = (now) => {
        const done = Math.floor(((now - t0) / dur) * text.length);
        let out = text.slice(0, Math.max(0, done));
        for (let i = Math.max(0, done); i < text.length; i++) {
          out += /\s|·/.test(text[i]) ? text[i] : i < done + 5 ? GLYPHS[(Math.random() * GLYPHS.length) | 0] : "·";
        }
        setShown(out);
        if (done < text.length) raf = requestAnimationFrame(tick);
        else setShown(text);
      };
      raf = requestAnimationFrame(tick);
    }, { rootMargin: "0px 0px -10% 0px" });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [text]);
  return (
    <span ref={ref} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">{shown}</span>
    </span>
  );
}

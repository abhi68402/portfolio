import { useEffect, useRef } from "react";
import { profile, skillGroups, stats } from "../../data/content";
import { reducedMotion } from "./motionPrefs";

// Inspired by Magic UI's "Marquee" and "Scroll Based Velocity": two strips of
// masking tape stuck across the page in an X. They creep along on their own,
// speed up while you scroll, and run backwards when you scroll up. Built from
// content.js, so they never say anything the rest of the site doesn't.
// CSS does the moving (compositor only); JS just nudges playbackRate, and
// only while the tapes are on screen.
const skills = skillGroups.flatMap((g) => g.skills.map((s) => s.name));
const facts = [
  profile.status,
  `${profile.education.degree.split(",")[0]} · ${profile.education.school} · CGPA ${profile.education.cgpa}`,
  `based in ${profile.location}`,
  ...stats.map((s) => `${s.value.toLocaleString("en-IN")}${s.suffix} ${s.label.split(" · ")[0]}`),
];

function Strip({ items, className, sep }) {
  const row = (
    <span className="tape-row">
      {items.map((t, i) => (
        <span key={i} className="tape-item">{t}<span className="tape-sep">{sep}</span></span>
      ))}
    </span>
  );
  return (
    <div className={`tape-strip ${className}`}>
      <div className="tape-track">{row}{row}</div>
    </div>
  );
}

export default function TapeMarquee() {
  const ref = useRef(null);
  useEffect(() => {
    const root = ref.current;
    if (!root || reducedMotion() || !("IntersectionObserver" in window)) return;
    const anims = () => root.getAnimations({ subtree: true });
    let raf = 0, lastY = window.scrollY, lastT = performance.now(), boost = 0, dir = 1, visible = false;

    const tick = (now) => {
      const dt = Math.max(16, now - lastT);
      const dy = window.scrollY - lastY;
      lastY = window.scrollY; lastT = now;
      if (dy) dir = Math.sign(dy);
      boost = Math.max(boost * 0.92, Math.min(6, (Math.abs(dy) / dt) * 3));
      const rate = dir * (1 + boost);
      for (const a of anims()) a.playbackRate = rate;
      raf = visible ? requestAnimationFrame(tick) : 0;
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      root.classList.toggle("is-paused", !visible);
      if (visible && !raf) { lastY = window.scrollY; lastT = performance.now(); raf = requestAnimationFrame(tick); }
    });
    io.observe(root);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, []);

  return (
    <div ref={ref} aria-hidden="true" className="tape-cross">
      <Strip items={skills} className="tape-a" sep="✦" />
      <Strip items={facts} className="tape-b" sep="✶" />
    </div>
  );
}

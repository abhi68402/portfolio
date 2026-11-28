import { useEffect, useState } from "react";
import { experience } from "../../data/content";
import useDeck from "../../hooks/useDeck";
import SectionFrame from "../layout/SectionFrame";
import DeckNav from "../ui/DeckNav";

// LOG ENTRY 05 · Flight record. A dashed flight path with a little rocket
// that climbs along it as you scroll through the entries.
export default function Experience() {
  const [progress, setProgress] = useState(0);
  const { ref: listRef, cur, goTo, deckProps } = useDeck();

  useEffect(() => {
    const el = listRef.current;
    const onScroll = () => {
      const r = el.getBoundingClientRect();
      const p = (window.innerHeight * 0.6 - r.top) / Math.max(1, r.height);
      setProgress(Math.max(0, Math.min(1, p)));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <SectionFrame id="experience" title="Flight record" doodle="satellite">
      {/* the flight path + the rocket riding it (desktop timeline only; phones get a deck) */}
      <div className="relative md:ml-[9rem]">
        <span aria-hidden="true" className="max-md:hidden absolute bottom-0 left-0 top-0 border-l-2 border-dashed border-line-strong" />
        <span aria-hidden="true" className="max-md:hidden absolute left-0 top-0 w-0.5 -translate-x-[1px] bg-blue transition-[height] duration-150" style={{ height: `${progress * 100}%` }} />
        <span aria-hidden="true" className="max-md:hidden absolute left-0 -translate-x-1/2 -translate-y-1/2 text-xl transition-[top] duration-150" style={{ top: `${progress * 100}%` }}>🚀</span>

        <ol {...deckProps("Experience")} className="deck focus-list">
          {experience.map((e, i) => (
            <li key={`${e.org}-${i}`} className="deck-card relative pb-12 pl-8 last:pb-0 max-md:flex max-md:flex-col max-md:!p-0 md:pl-10">
              <span aria-hidden="true" className="max-md:hidden absolute -left-[7px] top-2 h-3.5 w-3.5 rounded-full border-2 border-ink bg-hl" />
              <p className="hud-label tabular mb-1 md:absolute md:-left-[9rem] md:top-1.5 md:w-28 md:text-right">{e.period}</p>
              <div className={`card lift rise p-5 max-md:flex-1 ${i % 2 ? "tilt-r" : "tilt-l"}`}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-serif text-xl font-semibold">{e.role}</h3>
                  {e.location && <span className="hud-label">{e.location}</span>}
                </div>
                <p className="font-medium text-blue">{e.org}</p>
                <ul className="mt-3 space-y-2">
                  {e.bullets.map((b) => (
                    <li key={b} className="flex gap-3 text-muted">
                      <span aria-hidden="true" className="text-red">✦</span>
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
      <DeckNav labels={experience.map((e, i) => `Role ${i + 1}: ${e.role}, ${e.org}`)} cur={cur} goTo={goTo} groupLabel="Go to role" />
    </SectionFrame>
  );
}

import { useState } from "react";
import { projects } from "../../data/content";
import { scrollToSection } from "../../hooks/scrollTo";
import useDeck from "../../hooks/useDeck";
import DeckNav from "../ui/DeckNav";
import Photo from "../ui/Photo";

// A pile of taped project snapshots. The top card opens the Projects section;
// any other card comes to the front first. Hover or keyboard focus fans the pile out.
const picks = projects.filter((p) => p.photo).slice(0, 4);
// resting rotation / offset per slot (0 = top of the pile), then the fanned-out version
const REST = [{ r: -2, x: "0%", y: "2.4rem" }, { r: 5, x: "-9%", y: "1rem" }, { r: -6, x: "9%", y: "0.4rem" }, { r: 3, x: "-3%", y: "0rem" }];
// fanned out: four cards side by side, kept inside the column (fc = centre as % of the pile's width)
const FAN = [{ r: -2, c: "40%", y: "1.6rem" }, { r: -4, c: "20%", y: "2.4rem" }, { r: 3, c: "60%", y: "2rem" }, { r: 4, c: "80%", y: "2.6rem" }];

export default function ProjectStack() {
  const [order, setOrder] = useState(() => picks.map((_, i) => i));
  const front = (i) => setOrder((o) => [i, ...o.filter((x) => x !== i)]);
  const shuffle = () => setOrder((o) => [...o.slice(1), o[0]]);
  const { cur, goTo, isDeck, deckProps } = useDeck();

  // Phones: the pile is too small to read, so the snapshots become a sideways deck.
  if (isDeck) {
    return (
      <div>
        <h3 className="hud-label mb-1">Project snapshots</h3>
        <ul {...deckProps("Project snapshots")} className="deck">
          {picks.map((p, i) => (
            <li key={p.id} className="deck-card flex">
              <button
                type="button"
                onClick={() => scrollToSection("projects")}
                aria-label={`${p.title}: go to projects`}
                className={`card block w-full text-left ${i === 0 ? "tape" : ""} ${i % 2 ? "tape-blue" : ""}`}
                style={{ padding: "0.5rem", transform: `rotate(${REST[i].r / 3}deg)` }}
              >
                <div className="aspect-[4/3] overflow-hidden rounded-sm bg-card-2">
                  <Photo name={p.photo} alt="" width={800} height={600} sizes="84vw" />
                </div>
                <div className="mt-2 flex items-baseline justify-between gap-2">
                  <span className="font-hand text-2xl leading-tight">{p.title}</span>
                  <span className="hud-label">{p.year}</span>
                </div>
              </button>
            </li>
          ))}
        </ul>
        <DeckNav labels={picks.map((p, i) => `Snapshot ${i + 1}: ${p.title}`)} cur={cur} goTo={goTo} groupLabel="Go to snapshot" className="mt-0" />
      </div>
    );
  }

  return (
    <div className="flex flex-col lg:min-h-0 lg:flex-1">
      <div className="flex items-baseline justify-between gap-3">
        <h3 className="hud-label">Project snapshots</h3>
        <button type="button" onClick={shuffle} className="squiggle min-h-11 px-1 text-sm font-medium text-blue">Shuffle the pile</button>
      </div>
      <div className="pstack relative">
        {picks.map((p, i) => {
          const slot = order.indexOf(i);
          const top = slot === 0;
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => (top ? scrollToSection("projects") : front(i))}
              aria-label={top ? `${p.title}: go to projects` : `Bring ${p.title} to the front`}
              className={`card pstack-card ${top ? "tape" : ""} ${i % 2 ? "tape-blue" : ""}`}
              style={{ "--r": `${REST[slot].r}deg`, "--x": REST[slot].x, "--y": REST[slot].y, "--fr": `${FAN[slot].r}deg`, "--fc": FAN[slot].c, "--fy": FAN[slot].y, zIndex: 10 - slot }}
            >
              <div className="aspect-[4/3] overflow-hidden rounded-sm bg-card-2">
                <Photo name={p.photo} alt="" width={800} height={600} sizes="(min-width: 1024px) 300px, 60vw" />
              </div>
              <div className="mt-2 flex items-baseline justify-between gap-2">
                <span className="font-hand text-2xl leading-tight">{p.title}</span>
                <span className="hud-label">{p.year}</span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

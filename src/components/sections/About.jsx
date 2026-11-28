import { useId, useState } from "react";
import { about, profile, rightNow } from "../../data/content";
import { safeGet, safeSet } from "../../hooks/storage";
import useDeck from "../../hooks/useDeck";
import SectionFrame from "../layout/SectionFrame";
import Highlight from "../notebook/Highlight";
import MarginNote from "../notebook/MarginNote";
import DeckNav from "../ui/DeckNav";
import Photo from "../ui/Photo";
import ProjectStack from "../projects/ProjectStack";

// LOG ENTRY 02 · Crew profile. Left: "Graduated and open to work", who I am and
// the key facts, then a pile of project snapshots. Right: the dog photo, plus side quests.
function withLinks(line) {
  const terms = Object.keys(about.links || {});
  if (!terms.length) return line;
  return line.split(new RegExp(`(${terms.join("|")})`)).map((part, i) =>
    about.links[part]
      ? <a key={i} href={about.links[part]} target="_blank" rel="noopener noreferrer" className="squiggle text-ink hover:text-blue">{part}</a>
      : part
  );
}

export default function About() {
  const [more, setMore] = useState(false);
  const moreId = useId();
  const { cur, goTo, deckProps } = useDeck();
  return (
    <SectionFrame id="about" title="Crew profile" doodle="moon">
      {/* lg: a 2x2 grid so each row's cards share top and bottom edges:
          intro | dog photo, then project pile | side quests. The phone deck
          wrapper uses lg:contents, so the dog and side quests join that grid. */}
      <div className="grid items-stretch gap-6 sm:gap-8 lg:grid-cols-[1.35fr_1fr] [&>*]:min-w-0">
        <div className="card flex flex-col p-5 sm:p-8 lg:order-1">
          <p className="hud-label flex items-center gap-2">
            <span className="pulse-dot h-2 w-2 rounded-full bg-blue" /> Right now
          </p>
          <p className="mt-2 font-serif text-2xl font-semibold leading-tight sm:text-[2.1rem]">
            <Highlight>Graduated and open to work</Highlight>
          </p>
          <p className="mt-2 text-base text-muted">Looking for {rightNow.lookingFor.charAt(0).toLowerCase() + rightNow.lookingFor.slice(1)}.</p>
          <p className="mt-4 border-t border-dashed border-line-strong pt-4 font-serif text-lg font-medium leading-snug sm:mt-6 sm:pt-6 sm:text-2xl">{about.lines[0]}</p>
          <div id={moreId} className="mt-3 space-y-3 text-base leading-relaxed text-muted sm:mb-6 sm:mt-5 sm:space-y-4 sm:text-lg">
            {about.lines.slice(1).map((line, i) => <p key={line} className={!more && i >= 1 ? "max-sm:hidden" : ""}>{withLinks(line)}</p>)}
          </div>
          <button
            type="button"
            aria-expanded={more}
            aria-controls={moreId}
            onClick={() => setMore((v) => !v)}
            className="-ml-1 mt-1 flex min-h-11 items-center self-start px-1 text-sm font-medium text-muted hover:text-ink sm:hidden"
          >
            {more ? "Show less ↑" : "Show more ↓"}
          </button>
          {/* mt-auto pins the facts to the bottom when the row is taller than the text */}
          <dl className="mt-4 grid grid-cols-2 gap-3 border-t border-dashed border-line-strong pt-4 text-sm sm:mt-auto sm:grid-cols-4 sm:pt-5">
            <Fact k="Degree" v="B.Tech CSE" />
            <Fact k="University" v={profile.education.school} />
            <Fact k="Graduated" v={profile.education.year} />
            <Fact k="CGPA" v={profile.education.cgpa} />
          </dl>
        </div>

        <div className="flex flex-col lg:order-3">
          <ProjectStack />
        </div>

        {/* phones: the dog photo and the side quests are a two-card deck */}
        <div className="lg:contents">
          <div {...deckProps("Off duty")} className="deck grid content-start gap-6 sm:gap-8 lg:contents">
            <PetTheDog />
            <ul className="card deck-card tape flex flex-col p-4 sm:p-6 lg:order-4" aria-label="Side quests">
              <li className="hud-label">Side quests</li>
              {about.hobbies.map((h) => (
                <li key={h.label} className="flex flex-1 items-center gap-3 border-b border-dashed border-line py-2 last:border-0 sm:gap-4 sm:py-3">
                  <span aria-hidden="true" className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-card-2 text-lg sm:h-11 sm:w-11 sm:text-xl">{h.icon}</span>
                  <span className="leading-tight">
                    <span className="font-medium">{h.label}</span>
                    <span className="mt-0.5 block text-sm text-muted max-sm:hidden">{h.note}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <DeckNav labels={["Pet the dog", "Side quests"].map((l, i) => `Card ${i + 1}: ${l}`)} cur={cur} goTo={goTo} groupLabel="Go to card" />
        </div>
      </div>
    </SectionFrame>
  );
}

function Fact({ k, v }) {
  return (
    <div>
      <dt className="hud-label">{k}</dt>
      <dd className="mt-0.5 font-medium">{v}</dd>
    </div>
  );
}

// Click the dog photo: hearts float up and a pet counter goes up.
function PetTheDog() {
  const [pets, setPets] = useState(() => Number(safeGet("pets", 0)) || 0);
  const [hearts, setHearts] = useState([]);
  const pet = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX || r.left + r.width / 2) - r.left, y = (e.clientY || r.top + r.height / 2) - r.top;
    const id = Math.random();
    setHearts((h) => [...h.slice(-6), { id, x, y }]);
    setTimeout(() => setHearts((h) => h.filter((q) => q.id !== id)), 1100);
    setPets((c) => { safeSet("pets", String(c + 1)); return c + 1; });
  };
  return (
    <figure className="card deck-card relative flex flex-col p-3 lg:order-2">
      <button type="button" onClick={pet} aria-label="Pet the dog" className="relative block w-full flex-1 cursor-pointer overflow-hidden rounded-md">
        <div className="aspect-[4/3] lg:aspect-auto lg:h-full">
          <Photo name="fun" alt="Harshit crouching under a red umbrella in the rain, petting a street dog" sizes="(min-width: 1024px) 400px, 90vw" />
        </div>
        {hearts.map((h) => (
          <span key={h.id} aria-hidden="true" className="float-up pointer-events-none absolute text-2xl" style={{ left: h.x - 12, top: h.y - 16 }}>❤️</span>
        ))}
      </button>
      <figcaption className="mt-3 flex items-center justify-between gap-3">
        <span className="font-hand text-2xl">monsoon patrol</span>
        <span className="text-sm text-muted" aria-live="polite">{pets ? `pets given: ${pets}` : "tap to pet 🐾"}</span>
      </figcaption>
      <MarginNote arrow="down" className="absolute -top-12 right-6 max-md:hidden">good boy!</MarginNote>
    </figure>
  );
}

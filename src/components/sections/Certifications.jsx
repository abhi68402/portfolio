import { certifications } from "../../data/content";
import useDeck from "../../hooks/useDeck";
import SectionFrame from "../layout/SectionFrame";
import DeckNav from "../ui/DeckNav";

// LOG ENTRY 07 · Badges. Each certification is a round mission patch.
// Hidden automatically if the list in content.js is empty.
export default function Certifications() {
  const { cur, goTo, deckProps } = useDeck();
  if (!certifications.length) return null;
  return (
    <SectionFrame id="certifications" title="Badges earned" doodle="star">
      <ul {...deckProps("Certifications")} className="deck grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {certifications.map((c, i) => {
          const body = (
            <>
              <span aria-hidden="true" className="mx-auto grid h-16 w-16 place-items-center rounded-full border-2 border-dashed border-blue bg-hl/40 font-mono text-sm font-bold tracking-wide text-ink transition-transform duration-500 group-hover:rotate-[360deg]">
                {c.badge || c.issuer.slice(0, 3).toUpperCase()}
              </span>
              <h3 className="mt-4 font-serif text-lg font-semibold leading-tight">{c.name}</h3>
              <p className="mt-1 text-sm font-medium text-blue">{[c.issuer, c.year].filter(Boolean).join(" · ")}</p>
              {c.focus && <p className="mt-2 text-sm leading-snug text-muted">{c.focus}</p>}
            </>
          );
          const cls = "card lift group block h-full p-5 text-center max-md:flex-1";
          return (
            <li key={`${c.name}-${i}`} className="deck-card flex flex-col">
              {c.url ? <a href={c.url} target="_blank" rel="noopener noreferrer" className={cls}>{body}</a> : <div className={cls}>{body}</div>}
            </li>
          );
        })}
      </ul>
      <DeckNav labels={certifications.map((c, i) => `Badge ${i + 1}: ${c.name}`)} cur={cur} goTo={goTo} groupLabel="Go to badge" />
    </SectionFrame>
  );
}

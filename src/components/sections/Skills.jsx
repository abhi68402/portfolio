import { useId, useRef, useState } from "react";
import { AnimatePresence, m } from "motion/react";
import { learning, profile, strengths, projects, skillGroups } from "../../data/content";
import { proof } from "../../data/proof";
import { scrollToSection } from "../../hooks/scrollTo";
import useDeck from "../../hooks/useDeck";
import SectionFrame from "../layout/SectionFrame";
import MarginNote from "../notebook/MarginNote";
import DeckNav from "../ui/DeckNav";

// LOG ENTRY 03 · Toolkit. Every skill, grouped, as plain text a recruiter can
// scan. Skills with a receipt are clickable: the card on the right shows the
// project that proves it and how it was used (data in src/data/proof.js).
const SITE = { id: "site", title: "This portfolio", github: `${profile.links.github}/portfolio` };
const byId = Object.fromEntries(projects.map((p) => [p.id, p]));
const receiptsFor = (skill) => (proof[skill] || []).map((r) => ({ ...r, p: r.project === "site" ? SITE : byId[r.project] })).filter((r) => r.p);

export default function Skills() {
  const [skill, setSkill] = useState("PyTorch");
  const uid = useId();
  const receipts = receiptsFor(skill);
  const [tab, setTab] = useState(skillGroups[0].id);
  const tabsRef = useRef(null);
  const { cur, goTo, isDeck, deckProps } = useDeck();
  // Chips for one group; shared by the desktop list and the mobile tab panel.
  const chips = (g) => (
    <ul className="flex flex-wrap gap-2">
      {g.skills.map((s) => {
        const base = "rounded-full border px-3 py-1 text-sm leading-6";
        if (!proof[s.name]) return <li key={s.name} className={`${base} border-line-strong bg-card-2 text-ink`}>{s.name}</li>;
        const on = skill === s.name;
        return (
          <li key={s.name}>
            <button
              type="button"
              aria-pressed={on}
              onClick={() => setSkill(s.name)}
              className={`${base} font-medium transition-[transform,background-color,border-color,box-shadow] duration-300 ease-[cubic-bezier(.34,1.56,.64,1)] hover:-translate-y-0.5 ${
                on
                  ? "border-ink bg-hl text-ink shadow-[2px_2px_0_var(--ink)]"
                  : g.core
                    ? "border-blue/50 bg-blue/10 text-ink hover:border-blue"
                    : "border-line-strong bg-card-2 text-ink hover:border-ink"
              }`}
            >
              {s.name}
              <span aria-hidden="true" className="ml-1 text-xs text-blue">↗</span>
            </button>
          </li>
        );
      })}
    </ul>
  );

  // WAI-ARIA tabs: arrows/Home/End move between groups (roving tabindex).
  const onTabKey = (e) => {
    const i = skillGroups.findIndex((g) => g.id === tab);
    const n = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: skillGroups.length - 1 }[e.key];
    if (n === undefined) return;
    e.preventDefault();
    const next = skillGroups[(n + skillGroups.length) % skillGroups.length];
    setTab(next.id);
    tabsRef.current?.querySelector(`#${CSS.escape(`${uid}-tab-${next.id}`)}`)?.focus();
  };
  const active = skillGroups.find((g) => g.id === tab);

  const skillsCard = (
    <div className="card deck-card relative flex flex-col p-5 sm:p-7">
      <dl className="max-md:hidden flex flex-1 flex-col max-lg:[&>div:nth-last-child(2)]:pb-1 divide-y divide-dashed divide-line-strong">
        {skillGroups.map((g) => (
          <div key={g.id} className="grid content-center gap-2 py-3 first:pt-1 sm:py-4 lg:py-3 md:grid-cols-[10rem_1fr] md:gap-6 lg:flex-1">
            <dt className={`font-serif text-lg font-semibold leading-tight md:pt-1 ${g.core ? "text-blue" : ""}`}>
              {g.name}
              {g.core && <span className="hud-label mt-1 block !text-[0.68rem] !text-muted">Core focus</span>}
            </dt>
            <dd>{chips(g)}                </dd>
          </div>
        ))}
        {/* lg+: "Currently learning" lives here so the left card ends level with the right column */}
        <div className="grid content-center gap-2 py-3 sm:py-4 lg:py-3 md:grid-cols-[10rem_1fr] md:gap-6 max-lg:hidden lg:flex-1 lg:pb-1">
          <dt className="hud-label md:pt-2">Currently learning</dt>
          <dd>
            <ul className="flex flex-wrap gap-2">
              {learning.map((l) => (
                <li key={l} className="rounded-lg border-2 border-dashed border-blue/60 px-3 py-0.5 text-sm text-blue">{l}</li>
              ))}
            </ul>
          </dd>
        </div>
      </dl>

      {/* phones: one group at a time behind a tab strip */}
      <div className="md:hidden">
        {/* wrapping chips, not a scroller: a sideways strip would fight the deck swipe */}
        <div ref={tabsRef} role="tablist" aria-label="Skill groups" onKeyDown={onTabKey} className="flex flex-wrap gap-2">
          {skillGroups.map((g) => {
            const on = g.id === tab;
            return (
              <button
                key={g.id}
                type="button"
                role="tab"
                id={`${uid}-tab-${g.id}`}
                aria-selected={on}
                aria-controls={`${uid}-panel`}
                tabIndex={on ? 0 : -1}
                onClick={() => setTab(g.id)}
                className={`min-h-11 rounded-full border px-3.5 text-sm font-medium transition-colors ${on ? "border-ink bg-hl text-ink shadow-[2px_2px_0_var(--ink)]" : "border-line-strong bg-card-2 text-muted hover:text-ink"} ${g.core && !on ? "!text-blue" : ""}`}
              >
                {g.name}
              </button>
            );
          })}
        </div>
        <div role="tabpanel" id={`${uid}-panel`} aria-labelledby={`${uid}-tab-${active.id}`} tabIndex={0} className="mt-3 min-h-[6rem] rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue">
          {active.core && <p className="hud-label mb-2 !text-[0.68rem] !text-muted">Core focus</p>}
          {chips(active)}
        </div>
        <div className="mt-4 border-t border-dashed border-line-strong pt-3">
          <p className="hud-label">Currently learning</p>
          <ul className="mt-2 flex flex-wrap gap-1.5">
            {learning.map((l) => (
              <li key={l} className="rounded-lg border-2 border-dashed border-blue/60 px-2.5 py-0.5 text-sm text-blue">{l}</li>
            ))}
          </ul>
        </div>
      </div>
      <MarginNote arrow="down" className="absolute -top-12 right-6 hidden sm:inline-flex">click a ↗ skill</MarginNote>
    </div>
  );
  // Phone-only paper-receipt extras, all built from existing data: shop header
  // (name, location), item count, skill level, a status stamp (project status + year),
  // tech tags and a barcode. Desktop keeps the plain card.
  const level = skillGroups.flatMap((g) => g.skills).find((s) => s.name === skill)?.level;
  const stack = [...new Set(receipts.flatMap(({ p }) => p.tech || []))].filter((t) => t !== skill).slice(0, 6);
  // one-line receipts leave a gap, so they get a status stamp; longer ones are already full
  const stamp = receipts.length === 1 && receipts[0].p.status ? receipts[0].p : null;
  const totals = [
    ["Items", String(receipts.length).padStart(2, "0")],
    ...(level ? [["Skill level", `${level}/100`]] : []),
  ];
  const receiptCard = (
    <div className="card deck-card tape receipt flex flex-col p-4 sm:p-6" aria-live="polite">
      <p className="mb-3 border-b-2 border-dashed border-line-strong pb-2 text-center font-mono text-[0.68rem] uppercase tracking-[0.16em] text-muted md:hidden">
        <span className="font-semibold text-ink">{profile.name}</span> · {profile.location.split(",")[0]}
      </p>
      <p className="hud-label">Receipt</p>
      <h3 className="mt-1 font-serif text-2xl font-semibold">{skill}</h3>
      <AnimatePresence mode="popLayout" initial={false}>
        <m.ul
          key={skill}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ type: "spring", stiffness: 420, damping: 32 }}
          className="mt-4 space-y-4"
        >
          {receipts.map(({ p, how }) => (
            <li key={p.id} className="border-l-2 border-blue pl-3">
              <p className="font-semibold">
                {p.id === "site" ? (
                  <a href={p.github} target="_blank" rel="noopener noreferrer" className="squiggle text-ink hover:text-blue">{p.title} ↗</a>
                ) : (
                  <a href="#projects" onClick={(e) => { e.preventDefault(); scrollToSection("projects"); }} className="squiggle text-ink hover:text-blue">{p.title} →</a>
                )}
              </p>
              <p className="text-sm text-muted">{how}</p>
            </li>
          ))}
        </m.ul>
      </AnimatePresence>
      {/* the stamp sits in whatever space the card has left, so short receipts don't look empty */}
      {stamp && (
        <div className="flex min-h-16 flex-1 items-center justify-center py-3 md:hidden">
          <p className="receipt-stamp -rotate-6 rounded-md border-[3px] border-double border-red px-4 py-1 text-center font-mono text-base font-bold uppercase tracking-[0.25em] text-red">
            {stamp.status}
            {stamp.year && <span className="block text-[0.65rem] font-semibold tracking-[0.3em]">{stamp.year}</span>}
          </p>
        </div>
      )}
      <div className="mt-auto pt-4 md:hidden">
        <dl className="border-t-2 border-dashed border-line-strong pt-3 font-mono text-sm">
          {totals.map(([k, v]) => (
            <div key={k} className="flex items-baseline gap-2 py-0.5">
              <dt className="uppercase tracking-wide text-muted">{k}</dt>
              <span aria-hidden="true" className="flex-1 border-b border-dotted border-line-strong" />
              <dd className="font-semibold text-ink">{v}</dd>
            </div>
          ))}
        </dl>
        {stack.length > 0 && (
          <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Also used with">
            {stack.map((t) => <li key={t} className="rounded-md border border-dashed border-line-strong px-2 py-0.5 font-mono text-xs text-muted">{t}</li>)}
          </ul>
        )}
        <div aria-hidden="true" className="mt-4 h-9 opacity-70" style={{ backgroundImage: "repeating-linear-gradient(90deg, var(--ink) 0 2px, transparent 2px 4px, var(--ink) 4px 5px, transparent 5px 9px, var(--ink) 9px 12px, transparent 12px 14px)" }} />
        <p className="mt-2 text-center font-mono text-xs uppercase tracking-[0.12em] text-muted">Thank you · keep this receipt</p>
      </div>
    </div>
  );
  const learningCard = (
    <div className="card p-4 sm:p-5 max-md:hidden lg:hidden">
      <p className="hud-label">Currently learning</p>
      <ul className="mt-2 flex flex-wrap gap-1.5 sm:mt-3 sm:gap-2">
        {learning.map((l) => (
          <li key={l} className="rounded-lg border-2 border-dashed border-blue/60 px-2.5 py-0.5 text-sm text-blue sm:px-3 sm:py-1">{l}</li>
        ))}
      </ul>
    </div>
  );
  const strengthsCard = (
    <div className="card deck-card flex flex-1 flex-col p-4 sm:p-5">
      <div className="flex flex-wrap items-baseline justify-between gap-x-3">
        <p className="hud-label">Strengths</p>
        <p className="font-hand text-xl leading-none text-red">what projects taught me</p>
      </div>
      <ul className="mt-3 flex flex-1 flex-col justify-between gap-3">
        {strengths.map((st) => (
          <li key={st.title} className="border-l-2 border-hl pl-3">
            <span className="block font-serif text-base font-semibold leading-snug">{st.title}</span>
            <span className="block text-sm leading-snug text-muted">{st.text}</span>
          </li>
        ))}
      </ul>
    </div>
  );

  const gridCls = "deck grid items-stretch gap-4 sm:gap-6 lg:grid-cols-[1.9fr_1fr] [&>*]:min-w-0";
  return (
    <SectionFrame id="skills" title="Toolkit" kicker="Every skill comes with receipts. Click one to see the project where I used it." doodle="satellite">
      {/* phones: the cards are a sideways deck; md and up: skills left, receipt + strengths right */}
      {isDeck ? (
        <div {...deckProps("Toolkit")} className={gridCls}>
          {skillsCard}
          {receiptCard}
          {strengthsCard}
        </div>
      ) : (
        <div className={gridCls}>
          {skillsCard}
          <div className="flex flex-col gap-4 sm:gap-6">
            {receiptCard}
            {learningCard}
            {strengthsCard}
          </div>
        </div>
      )}
      <DeckNav labels={["Skills", "Receipt", "Strengths"].map((l, i) => `Card ${i + 1}: ${l}`)} cur={cur} goTo={goTo} groupLabel="Go to card" />
    </SectionFrame>
  );
}

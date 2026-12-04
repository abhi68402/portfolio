import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence } from "motion/react";
import { posts } from "../../data/log";
import useDeck from "../../hooks/useDeck";
import SectionFrame from "../layout/SectionFrame";
import DeckNav from "../ui/DeckNav";
import LogModal, { fmt, minutes } from "../log/LogModal";

// LOG ENTRY 05 · Mission log. Short build write-ups from src/data/log.js. Each has its
// own address, /log/<slug>, with a real-text page for search engines (scripts/seo-plugin.mjs).
export default function MissionLog() {
  const [open, setOpen] = useState(null);
  const close = useCallback(() => setOpen(null), []);
  const { cur, goTo, deckProps } = useDeck();

  const linked = useRef(false);
  useEffect(() => {
    const slug = location.pathname.match(/^\/log\/([\w-]+)\/?$/)?.[1];
    const p = posts.find((x) => x.slug === slug);
    if (!p) return;
    linked.current = true;
    document.getElementById("log")?.scrollIntoView({ block: "start" });
    setOpen(p);
  }, []);
  useEffect(() => {
    if (open) {
      linked.current = true;
      history.replaceState(null, "", `/log/${open.slug}`);
    } else if (linked.current) {
      linked.current = false;
      history.replaceState(null, "", "/#log");
    }
  }, [open]);

  // "Read the project report" closes this post and asks the Projects section to open that report.
  const toProject = useCallback((proj) => {
    setOpen(null);
    setTimeout(() => window.dispatchEvent(new CustomEvent("open-project", { detail: proj.id })), 250);
  }, []);

  if (!posts.length) return null;
  return (
    <SectionFrame id="log" title="Mission log" kicker="Short write-ups of how things were built: the maths, the dead ends, the numbers." doodle="orbit">
      <ul {...deckProps("Mission log")} className="deck grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((p, i) => (
          <li key={p.slug} className={`deck-card card lift flex flex-col p-5 ${i % 2 ? "tilt-r" : "tilt-l"}`}>
            <p className="hud-label">{fmt(p.date)} · {minutes(p)} min read</p>
            <h3 className="mt-2 font-serif text-xl font-semibold leading-snug">{p.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{p.summary}</p>
            <p className="mt-3 font-mono text-xs text-muted">{p.tags.join(" · ")}</p>
            <button type="button" onClick={() => setOpen(p)} aria-label={`Read: ${p.title}`} className="squiggle mt-auto self-start pt-4 font-medium text-blue">
              Read the log →
            </button>
          </li>
        ))}
      </ul>
      <DeckNav labels={posts.map((p, i) => `Post ${i + 1}: ${p.title}`)} cur={cur} goTo={goTo} groupLabel="Go to post" />
      <AnimatePresence>{open && <LogModal key={open.slug} post={open} onClose={close} onProject={toProject} />}</AnimatePresence>
    </SectionFrame>
  );
}

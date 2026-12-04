import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence } from "motion/react";
import { projects, projectFilters } from "../../data/content";
import useDeck from "../../hooks/useDeck";
import DeckNav from "../ui/DeckNav";
import SectionFrame from "../layout/SectionFrame";
import FilterTabs from "../projects/FilterTabs";
import ProjectCard from "../projects/ProjectCard";
import ProjectModal from "../projects/ProjectModal";

// The Vyu demo pulls in three.js, so it loads only when someone opens it.
const VyuDemo = lazy(() => import("../vyu/VyuDemo"));

// LOG ENTRY 04 · Missions flown. Featured projects first, filterable by category.
export default function Projects() {
  const [filter, setFilter] = useState("all");
  const [open, setOpen] = useState(null);
  const close = useCallback(() => setOpen(null), []);
  const [demo, setDemo] = useState(false);
  const closeDemo = useCallback(() => setDemo(false), []);
  const openDemo = useCallback(() => { setOpen(null); setDemo(true); }, []);

  // Every project has its own address, /projects/<id>, with its own link preview
  // (built by scripts/seo-plugin.mjs). Arriving there opens that project's report.
  const linked = useRef(false);
  useEffect(() => {
    const id = location.pathname.match(/^\/projects\/([\w-]+)\/?$/)?.[1];
    const p = projects.find((x) => x.id === id);
    if (!p) return;
    linked.current = true;
    document.getElementById("projects")?.scrollIntoView({ block: "start" });
    setOpen(p);
  }, []);
  // Other sections (the mission log, the terminal) can ask for a report by id.
  useEffect(() => {
    const onOpen = (e) => {
      const p = projects.find((x) => x.id === e.detail);
      if (!p) return;
      document.getElementById("projects")?.scrollIntoView({ block: "start" });
      setOpen(p);
    };
    window.addEventListener("open-project", onOpen);
    return () => window.removeEventListener("open-project", onOpen);
  }, []);
  // Keep the address bar in step with the open report, so it can be copied and shared.
  useEffect(() => {
    if (open) {
      linked.current = true;
      history.replaceState(null, "", `/projects/${open.id}`);
    } else if (linked.current) {
      linked.current = false;
      history.replaceState(null, "", "/#projects");
    }
  }, [open]);

  // Featured first, keep the order from content.js otherwise.
  const ordered = useMemo(() => [...projects].sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0)), []);
  const counts = useMemo(
    () => Object.fromEntries(projectFilters.map((f) => [f.id, f.id === "all" ? projects.length : projects.filter((p) => p.category.includes(f.id)).length])),
    []
  );
  const shown = filter === "all" ? ordered : ordered.filter((p) => p.category.includes(filter));

  // Mobile deck: shared hook tracks the snapped card for the "2 / 6" counter and dots.
  const { cur, goTo, deckProps } = useDeck(filter);

  return (
    <SectionFrame id="projects" title="Missions flown" kicker="What I built, why, and how. The red scribbles are my own notes." doodle="rocket">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <FilterTabs value={filter} onChange={setFilter} counts={counts} />
        <p className="font-hand text-xl text-muted" aria-live="polite">{shown.length} missions on this page</p>
      </div>

      <ul {...deckProps("Projects")} className="deck focus-list grid gap-x-7 gap-y-10 pt-3 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {shown.map((p) => (
            <ProjectCard key={p.id} project={p} index={ordered.indexOf(p)} onOpen={setOpen} onDemo={p.id === "vyu" ? openDemo : undefined} />
          ))}
        </AnimatePresence>
      </ul>

      <DeckNav labels={shown.map((p, i) => `Project ${i + 1}: ${p.title}`)} cur={cur} goTo={goTo} groupLabel="Go to project" />

      <AnimatePresence>{open && <ProjectModal key={open.id} project={open} onClose={close} onDemo={open.id === "vyu" ? openDemo : undefined} />}</AnimatePresence>
      <Suspense fallback={null}>
        <AnimatePresence>{demo && <VyuDemo key="vyu-demo" onClose={closeDemo} />}</AnimatePresence>
      </Suspense>
    </SectionFrame>
  );
}

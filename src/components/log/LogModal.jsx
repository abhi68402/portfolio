import Modal, { CloseButton } from "../ui/Modal";
import Badge from "../ui/Badge";
import { projects } from "../../data/content";

// One mission log post, opened from the Mission log section (or straight from /log/<slug>).
export default function LogModal({ post: p, onClose, onProject }) {
  const proj = projects.find((x) => x.id === p.project);
  return (
    <Modal onClose={onClose} labelledBy="log-modal-title" className="max-w-2xl">
      <div className="sticky top-0 z-10 flex items-center justify-between border-b border-line bg-card/95 px-5 py-3 backdrop-blur">
        <span className="hud-label">Mission log · {fmt(p.date)} · {minutes(p)} min read</span>
        <CloseButton onClick={onClose} />
      </div>
      <article className="p-5 sm:p-7">
        <h3 id="log-modal-title" className="font-serif text-3xl font-semibold leading-tight sm:text-4xl">{p.title}</h3>
        <p className="mt-2 text-muted">{p.summary}</p>
        <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Tags">{p.tags.map((t) => <li key={t}><Badge>{t}</Badge></li>)}</ul>
        <div className="mt-6 space-y-4 leading-relaxed">
          {p.body.map((b, i) =>
            b.h ? <h4 key={i} className="pt-2 font-serif text-xl font-semibold">{b.h}</h4>
            : b.code ? <pre key={i} className="overflow-x-auto rounded-lg border border-line bg-card-2 p-3 font-mono text-[0.8rem] leading-snug">{b.code}</pre>
            : b.list ? <ul key={i} className="space-y-2">{b.list.map((li) => <li key={li} className="flex gap-3"><span aria-hidden="true" className="text-red">✦</span><span>{li}</span></li>)}</ul>
            : <p key={i}>{b.p}</p>
          )}
        </div>
        {proj && (
          <div className="mt-8 flex flex-wrap items-center gap-2 border-t border-dashed border-line-strong pt-5">
            <span className="font-hand text-xl text-red">from the {proj.title} mission</span>
            <button type="button" onClick={() => onProject(proj)} className="squiggle ml-auto font-medium text-blue">Read the project report →</button>
          </div>
        )}
      </article>
    </Modal>
  );
}

export const fmt = (d) => new Date(`${d}T12:00:00`).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
export const minutes = (p) => Math.max(1, Math.round(p.body.reduce((n, b) => n + String(b.p || b.h || b.code || (b.list || []).join(" ")).split(/\s+/).length, 0) / 220));

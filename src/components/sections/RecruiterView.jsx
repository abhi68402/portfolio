import { useEffect, useRef } from "react";
import { certifications, experience, profile, projects, rightNow, skillGroups } from "../../data/content";

// Recruiter mode: everything a recruiter scans for, laid out to be read in seconds.
// Order of the eye: who + available → four key facts → projects with their numbers in
// bold → experience timeline → skills as chips. No toys, no animation; prints cleanly
// (Ctrl/Cmd+P). Same content.js as the full site, so the two never disagree.
const host = (u) => u.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

// Bold the numbers in a result line ("MAE of 9.77 cycles", "95% smaller") so the eye lands on them.
const METRIC = /((?<![\w.])~?\d[\d,.]*(?:\s?[×x]\s?\d[\d,.]*)?(?:%|p\b|\s?(?:MB|FPS|km²|km|cycles|seats|theatres|visitors|days|landmarks)\b)?(?![\w]))/g;
function Metrics({ text }) {
  return text.split(METRIC).map((part, i) => (i % 2 ? <strong key={i} className="font-semibold text-ink">{part}</strong> : part));
}

const STATUS = {
  LIVE: "border-blue bg-blue/10 text-blue",
  SHIPPED: "border-[#2f9e44]/60 bg-[#2f9e44]/10 text-[#237a35] r-shipped",
  "R&D": "border-line-strong bg-card-2 text-muted",
};

const ICON = {
  doc: <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M12 11v6m0 0-2.5-2.5M12 17l2.5-2.5" />,
  mail: <><rect x="3.5" y="5.5" width="17" height="13" rx="2" /><path d="m4 7 8 6 8-6" /></>,
  in: <><rect x="3.5" y="3.5" width="17" height="17" rx="3" /><path d="M8 10.5V16M8 7.5v.01M12 16v-3.2a2.3 2.3 0 0 1 4.6 0V16M12 10.5V16" /></>,
  gh: <path d="M9 19c-4 1.3-4-2-6-2.5m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1-.3-3.4 1.3a11.7 11.7 0 0 0-6.2 0C6.6 2.3 5.6 2.6 5.6 2.6a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4.2 9c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />,
};
const Icon = ({ name }) => (
  <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{ICON[name]}</svg>
);

function Section({ id, title, children, className = "" }) {
  return (
    <section aria-labelledby={id} className={`card p-4 sm:p-5 ${className}`}>
      <h2 id={id} className="flex items-center gap-2 font-mono text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-ink">
        <span aria-hidden="true" className="h-3 w-1 rounded-full bg-blue" />
        {title}
      </h2>
      {children}
    </section>
  );
}

export default function RecruiterView({ onExit }) {
  const ref = useRef(null);
  useEffect(() => { ref.current?.focus({ preventScroll: true }); }, []);
  const ordered = [...projects].sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
  const core = skillGroups.filter((g) => ["ai", "dl", "lang", "web"].includes(g.id));
  const rest = skillGroups.filter((g) => !core.includes(g));
  const live = projects.filter((p) => p.status === "LIVE").length;

  const glance = [
    { value: profile.education.cgpa, label: "CGPA", sub: `B.Tech CSE, ${profile.education.school.replace(" University", "")} ${profile.education.year}` },
    { value: experience.length, label: experience.length === 1 ? "Internship" : "Internships", sub: experience.map((e) => e.org.split(" ")[0]).join(", ") },
    { value: projects.length, label: "Projects", sub: `${live} live, ${projects.filter((p) => p.status === "SHIPPED").length} shipped` },
    ...(certifications.length ? [{ value: certifications.length, label: "Certifications", sub: certifications.map((c) => c.badge || c.issuer).join(", ") }] : []),
  ];

  return (
    <main id="main" className="recruiter mx-auto max-w-6xl px-4 py-4 sm:px-6">
      {/* who, available, how to reach */}
      <header className="card overflow-hidden p-0">
        <div className="flex flex-col gap-4 p-4 sm:p-5 lg:flex-row lg:items-start lg:justify-between">
          <div className="min-w-0">
            <p className="inline-flex items-center gap-2 rounded-full border border-[#2f9e44]/50 bg-[#2f9e44]/10 px-2.5 py-1 text-xs font-semibold text-[#237a35] r-shipped">
              <span className="pulse-dot h-2 w-2 rounded-full bg-[#2f9e44]" aria-hidden="true" />
              Open to work · {rightNow.lookingFor}
            </p>
            <h1 ref={ref} tabIndex={-1} style={{ outline: "none" }} className="mt-3 font-serif text-4xl font-semibold leading-none tracking-tight sm:text-[2.75rem]">{profile.name}</h1>
            <p className="mt-2 text-lg">
              <span className="font-semibold">{profile.roles[0]}</span>
              <span className="text-muted"> · {profile.location} (IST) · Graduated {profile.education.year}</span>
            </p>
          </div>
          <div className="grid shrink-0 grid-cols-2 gap-2 sm:flex sm:flex-wrap lg:flex-nowrap print:hidden">
            <a href={profile.resume} download target="_blank" rel="noopener noreferrer" className="btn btn-primary justify-center !px-3 !py-2 text-sm"><Icon name="doc" /> Resume PDF</a>
            <a href={`mailto:${profile.email}`} className="btn btn-ghost justify-center !px-3 !py-2 text-sm"><Icon name="mail" /> Email</a>
            <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-ghost justify-center !px-3 !py-2 text-sm"><Icon name="in" /> LinkedIn</a>
            <a href={profile.links.github} target="_blank" rel="noopener noreferrer" className="btn btn-ghost justify-center !px-3 !py-2 text-sm"><Icon name="gh" /> GitHub</a>
          </div>
          <p className="hidden text-sm print:block">{profile.email} · {host(profile.links.linkedin)} · {host(profile.links.github)}</p>
        </div>

        {/* four facts at a glance */}
        <dl className="grid grid-cols-2 gap-px border-t border-line bg-line sm:grid-cols-4">
          {glance.map((g) => (
            <div key={g.label} className="bg-card-2 px-4 py-3 sm:px-5">
              <dt className="sr-only">{g.label}</dt>
              <dd>
                <span className="flex items-baseline gap-2">
                  <span className="font-serif text-3xl font-semibold leading-none tabular text-blue">{g.value}</span>
                  <span className="text-sm font-semibold">{g.label}</span>
                </span>
                <span className="mt-1 block truncate text-xs text-muted">{g.sub}</span>
              </dd>
            </div>
          ))}
        </dl>
      </header>

      <div className="mt-3 grid gap-3 lg:grid-cols-[1.6fr_1fr] print:grid-cols-[1.6fr_1fr]">
        <Section id="r-projects" title="Projects">
          <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
            {ordered.map((p) => (
              <li key={p.id} className={`flex flex-col rounded-lg border bg-card p-3 ${p.featured ? "border-line-strong" : "border-line"}`}>
                <div className="flex items-baseline gap-2">
                  <a href={`/projects/${p.id}`} target="_blank" rel="noopener noreferrer" className="text-[1.02rem] font-semibold leading-tight hover:text-blue">{p.title}</a>
                  <span className={`shrink-0 rounded border px-1.5 py-px font-mono text-[0.62rem] font-semibold tracking-wider ${STATUS[p.status] || STATUS["R&D"]}`}>{p.status}</span>
                  <span className="ml-auto shrink-0 font-mono text-xs text-muted">{p.year}</span>
                </div>
                <p className="mt-1 text-[0.9rem] leading-snug text-muted"><Metrics text={p.result || p.subtitle} /></p>
                <div className="mt-auto flex items-center gap-2 pt-2">
                  <p className="min-w-0 truncate font-mono text-[0.68rem] text-muted">{p.tech.slice(0, 4).join(" · ")}</p>
                  {p.demo && <a href={p.demo} target="_blank" rel="noopener noreferrer" className="ml-auto shrink-0 text-xs font-semibold text-blue print:hidden">Live ↗</a>}
                </div>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="r-exp" title="Experience">
          <ol className="relative mt-3 space-y-3 border-l-2 border-line pl-4">
            {experience.map((e) => (
              <li key={e.org} className="relative">
                <span aria-hidden="true" className="absolute -left-[1.4rem] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-card bg-blue" />
                <p className="flex flex-wrap items-baseline justify-between gap-x-3">
                  <span className="font-semibold leading-tight">{e.role}</span>
                  <span className="font-mono text-[0.7rem] text-muted">{e.period}</span>
                </p>
                <p className="text-sm text-muted">{e.org}</p>
                <p className="mt-1 text-[0.9rem] leading-snug"><Metrics text={e.bullets[0]} /></p>
              </li>
            ))}
            <li className="relative">
              <span aria-hidden="true" className="absolute -left-[1.4rem] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-card bg-hl" />
              <p className="flex flex-wrap items-baseline justify-between gap-x-3">
                <span className="font-semibold leading-tight">{profile.education.degree}</span>
                <span className="font-mono text-[0.7rem] text-muted">Class of {profile.education.year}</span>
              </p>
              <p className="text-sm text-muted">{profile.education.school} · CGPA <strong className="font-semibold text-ink">{profile.education.cgpa}</strong></p>
            </li>
          </ol>
        </Section>
      </div>

      <Section id="r-skills" title="Skills" className="mt-3">
          <dl className="mt-3 grid gap-x-6 gap-y-2 sm:grid-cols-2 lg:grid-cols-4 print:grid-cols-4">
            {core.map((g) => (
              <div key={g.id}>
                <dt className="text-xs font-semibold text-muted">{g.name}</dt>
                <dd className="mt-1 flex flex-wrap gap-1">
                  {g.skills.map((s) => (
                    <span key={s.name} className="rounded-md border border-line bg-card-2 px-1.5 py-0.5 text-[0.8rem] leading-tight">{s.name}</span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-2.5 text-[0.8rem] leading-snug text-muted"><span className="font-semibold text-ink">Also: </span>{rest.flatMap((g) => g.skills.map((s) => s.name)).join(", ")}</p>
          {certifications.length > 0 && (
            <p className="mt-2 flex flex-wrap items-center gap-1.5 text-[0.8rem]">
              <span className="font-semibold">Certified:</span>
              {certifications.map((c) => (
                <span key={c.name} className="rounded-full border border-blue/40 px-2 py-0.5 text-blue">{c.name}</span>
              ))}
            </p>
          )}
      </Section>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-3 print:hidden">
        <button type="button" onClick={onExit} className="squiggle font-medium text-blue">← Back to the full notebook (mission log, terminal, more)</button>
        <button type="button" onClick={() => window.print()} className="hud-label rounded border border-line-strong px-2 py-1 hover:border-ink hover:text-ink">Print / save as PDF</button>
      </div>
    </main>
  );
}

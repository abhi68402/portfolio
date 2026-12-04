import { useEffect, useRef } from "react";
import { certifications, experience, profile, projects, rightNow, skillGroups } from "../../data/content";

// Recruiter mode: everything a recruiter scans for, on one screen, as plain text.
// No toys, no animation; prints cleanly to one page (Ctrl/Cmd+P). Same content.js as the
// full site, so the two never disagree.
const host = (u) => u.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

export default function RecruiterView({ onExit }) {
  const ref = useRef(null);
  useEffect(() => { ref.current?.focus({ preventScroll: true }); }, []);
  const ordered = [...projects].sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
  const core = skillGroups.filter((g) => ["ai", "dl", "lang", "web"].includes(g.id));
  const rest = skillGroups.filter((g) => !core.includes(g));

  return (
    <main id="main" className="recruiter mx-auto max-w-6xl px-4 py-4 sm:px-6">
      <header className="card flex flex-col gap-4 p-4 sm:flex-row sm:items-end sm:justify-between sm:px-5">
        <div>
          <p className="hud-label flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-[#2f9e44]" aria-hidden="true" /> Recruiter mode · one-screen résumé</p>
          <h1 ref={ref} tabIndex={-1} style={{ outline: "none" }} className="mt-2 font-serif text-4xl font-semibold leading-none tracking-tight outline-none">{profile.name}</h1>
          <p className="mt-1.5 text-lg">{profile.roles[0]} <span className="text-muted">· {profile.location}</span></p>
          <p className="mt-1 text-sm text-muted">{profile.status}. Looking for: {rightNow.lookingFor}.</p>
        </div>
        <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap print:hidden">
          <a href={profile.resume} download className="btn btn-primary !px-3 !py-2 text-sm">Resume PDF</a>
          <a href={`mailto:${profile.email}`} className="btn btn-ghost !px-3 !py-2 text-sm">Email</a>
          <a href={profile.links.linkedin} target="_blank" rel="noreferrer" className="btn btn-ghost !px-3 !py-2 text-sm">LinkedIn</a>
          <a href={profile.links.github} target="_blank" rel="noreferrer" className="btn btn-ghost !px-3 !py-2 text-sm">GitHub</a>
        </div>
        <p className="hidden text-sm print:block">{profile.email} · {host(profile.links.linkedin)} · {host(profile.links.github)}</p>
      </header>

      <div className="mt-3 grid gap-3 lg:grid-cols-[1.7fr_1fr_1fr]">
        <section aria-labelledby="r-projects" className="card p-4 sm:px-5">
          <h2 id="r-projects" className="hud-label !text-ink">Projects</h2>
          <ul className="mt-2 grid gap-x-5 divide-y divide-dashed divide-line-strong sm:grid-cols-2 sm:divide-y-0">
            {ordered.map((p) => (
              <li key={p.id} className="flex flex-wrap content-start items-baseline gap-x-3 gap-y-0.5 py-2 max-sm:first:pt-0 max-sm:last:pb-0 sm:border-t sm:border-dashed sm:border-line-strong sm:[&:nth-child(-n+2)]:border-t-0 sm:[&:nth-child(-n+2)]:pt-0">
                <a href={`/projects/${p.id}`} className="font-semibold hover:text-blue">{p.title}</a>
                <span className="font-mono text-[0.68rem] tracking-wider text-muted">{p.status} · {p.year}</span>
                {p.demo && <a href={p.demo} target="_blank" rel="noreferrer" className="ml-auto text-xs font-semibold text-blue print:hidden">live ↗</a>}
                <p className="w-full text-sm leading-snug">{p.result || p.subtitle}</p>
                <p className="w-full font-mono text-[0.7rem] text-muted">{p.tech.join(" · ")}</p>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="r-exp" className="card p-4 sm:px-5">
            <h2 id="r-exp" className="hud-label !text-ink">Experience</h2>
            <ul className="mt-2 space-y-2.5">
              {experience.map((e) => (
                <li key={e.org}>
                  <p className="font-semibold leading-tight">{e.role}</p>
                  <p className="text-sm text-muted">{e.org} · {e.period}</p>
                  <p className="mt-1 text-sm leading-snug">{e.bullets[0]}</p>
                </li>
              ))}
            </ul>
            <h2 className="hud-label mt-4 !text-ink">Education</h2>
            <p className="mt-1 text-sm"><span className="font-semibold">{profile.education.degree}</span>, {profile.education.school}, {profile.education.year} · CGPA {profile.education.cgpa}</p>
          </section>

          <section aria-labelledby="r-skills" className="card p-4 sm:px-5">
            <h2 id="r-skills" className="hud-label !text-ink">Skills</h2>
            <dl className="mt-2 space-y-1 text-sm">
              {core.map((g) => (
                <div key={g.id} className="leading-snug"><dt className="inline font-semibold">{g.name}: </dt><dd className="inline">{g.skills.map((s) => s.name).join(", ")}</dd></div>
              ))}
              <div className="leading-snug"><dt className="inline font-semibold">Also: </dt><dd className="inline text-muted">{rest.flatMap((g) => g.skills.map((s) => s.name)).join(", ")}</dd></div>
            </dl>
            {certifications.length > 0 && (
              <>
                <h2 className="hud-label mt-4 !text-ink">Certifications</h2>
                <p className="mt-1 text-sm leading-snug">{certifications.map((c) => c.name).join(" · ")}</p>
              </>
            )}
          </section>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-3 print:hidden">
        <button type="button" onClick={onExit} className="squiggle font-medium text-blue">← Back to the full notebook (projects, 3D demo, mission log)</button>
        <button type="button" onClick={() => window.print()} className="hud-label rounded border border-line-strong px-2 py-1 hover:border-ink hover:text-ink">Print / save as PDF</button>
      </div>
    </main>
  );
}

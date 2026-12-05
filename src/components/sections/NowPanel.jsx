import { useEffect, useState } from "react";
import { about, profile, projects } from "../../data/content";

// "Live telemetry": three real channels fed by /api/now (api/now.js), cached at the edge
// for 10 minutes. Each channel falls back on its own: a film or commit that can't be
// fetched shows a link instead, and Vyu shows its launch figure until the analytics
// token is set in Vercel. Nothing here is made up.
const VYU = projects.find((p) => p.id === "vyu");
const LETTERBOXD = about.links?.Letterboxd;

export default function NowPanel() {
  const [data, setData] = useState(null);
  const [state, setState] = useState("loading"); // loading | ok | offline

  useEffect(() => {
    const ctrl = new AbortController();
    fetch("/api/now", { signal: ctrl.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(r.status))))
      .then((d) => { setData(d); setState("ok"); })
      .catch((e) => { if (e.name !== "AbortError") setState("offline"); });
    return () => ctrl.abort();
  }, []);

  return (
    <div className="mx-auto max-w-6xl px-4 pb-10 sm:px-6">
      <section aria-labelledby="now-title" className="card relative overflow-hidden p-0">
        <header className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-b border-dashed border-line-strong px-5 py-3">
          <h2 id="now-title" className="hud-label flex items-center gap-2 !text-ink">
            <span className={`h-2 w-2 rounded-full ${state === "ok" ? "pulse-dot bg-[#2f9e44]" : state === "loading" ? "pulse-dot bg-hl" : "bg-line-strong"}`} aria-hidden="true" />
            Live telemetry
          </h2>
          <p className="hud-label" aria-live="polite">
            {state === "loading" ? "Acquiring signal…" : state === "ok" ? <>Signal {ago(data.at)}<span className="max-sm:hidden"> · refreshes every 10 min</span></> : "No signal right now · links below still work"}
          </p>
        </header>
        <div className="grid divide-y divide-dashed divide-line-strong md:grid-cols-3 md:divide-x md:divide-y-0">
          <Commit commit={data?.commit} loading={state === "loading"} />
          <Vyu vyu={data?.vyu} loading={state === "loading"} />
          <Film film={data?.film} loading={state === "loading"} />
        </div>
      </section>
    </div>
  );
}

function Channel({ ch, label, children }) {
  return (
    <div className="flex min-w-0 flex-col gap-1.5 px-5 py-4">
      <p className="hud-label"><span className="text-red">{ch}</span> · {label}</p>
      {children}
    </div>
  );
}

function Skeleton() {
  return (
    <div aria-hidden="true" className="space-y-2 py-1">
      <div className="h-5 w-3/4 animate-pulse rounded bg-card-2" />
      <div className="h-3.5 w-1/2 animate-pulse rounded bg-card-2" />
    </div>
  );
}

function Film({ film, loading }) {
  return (
    <Channel ch="CH-3" label="Last film logged">
      {loading ? <Skeleton /> : film ? (
        <a href={film.url} target="_blank" rel="noopener noreferrer" className="group flex min-w-0 gap-3">
          {film.poster && (
            <img src={film.poster} alt="" width="46" height="69" loading="lazy" referrerPolicy="no-referrer" className="h-[69px] w-[46px] shrink-0 rounded border border-line object-cover" />
          )}
          <span className="min-w-0">
            <span className="block truncate font-serif text-xl font-semibold leading-tight group-hover:text-blue">
              {film.title} {film.year && <span className="font-sans text-sm font-normal text-muted">({film.year})</span>}
            </span>
            <span className="mt-1 block text-sm text-muted">
              {film.rating ? <Stars value={film.rating} /> : "No rating"}
              {film.liked && <span className="text-red" aria-label="liked"> ♥</span>}
              {film.rewatch && " · rewatch"}
            </span>
            {film.watched && <span className="block font-mono text-xs text-muted">watched {day(film.watched)} · on Letterboxd</span>}
          </span>
        </a>
      ) : (
        <Fallback href={LETTERBOXD} text="See my film diary on Letterboxd" />
      )}
    </Channel>
  );
}

function Commit({ commit, loading }) {
  return (
    <Channel ch="CH-1" label="Last commit pushed">
      {loading ? <Skeleton /> : commit ? (
        <a href={commit.url} target="_blank" rel="noopener noreferrer" className="group block min-w-0">
          <span className="block truncate font-mono text-sm font-semibold group-hover:text-blue">
            {commit.repo}{commit.sha && <span className="font-normal text-muted"> @ {commit.sha}</span>}
          </span>
          {commit.message && <span className="mt-1 line-clamp-2 block text-sm leading-snug">“{commit.message}”</span>}
          <span className="mt-1 block font-mono text-xs text-muted">pushed {ago(commit.at)} · public repos only</span>
        </a>
      ) : (
        <Fallback href={profile.links.github} text="See what I'm pushing on GitHub" />
      )}
    </Channel>
  );
}

function Vyu({ vyu, loading }) {
  return (
    <Channel ch="CH-2" label="Vyu traffic">
      {loading ? <Skeleton /> : vyu ? (
        <a href={VYU.demo} target="_blank" rel="noopener noreferrer" className="group block">
          <span className="block font-serif text-3xl font-semibold leading-none tabular text-blue">{vyu.visitors.toLocaleString("en-IN")}</span>
          <span className="mt-1 block text-sm">visitors in the last {vyu.days} days</span>
          <span className="block font-mono text-xs text-muted">{vyu.pageviews.toLocaleString("en-IN")} page views · Vercel Analytics</span>
        </a>
      ) : (
        <a href={VYU.demo} target="_blank" rel="noopener noreferrer" className="group block">
          <span className="block font-serif text-3xl font-semibold leading-none tabular text-blue">~2,700</span>
          <span className="mt-1 block text-sm">visitors in its first 9 days</span>
          <span className="block font-mono text-xs text-muted group-hover:text-blue">cinevyu.site ↗</span>
        </a>
      )}
    </Channel>
  );
}

function Fallback({ href, text }) {
  return <a href={href} target="_blank" rel="noopener noreferrer" className="squiggle text-sm font-medium text-blue">{text} ↗</a>;
}

function Stars({ value }) {
  const full = Math.floor(value), half = value % 1 >= 0.5;
  return <span aria-label={`${value} out of 5 stars`} className="stars tracking-wider">{"★".repeat(full)}{half ? "½" : ""}</span>;
}

function ago(iso) {
  const s = Math.max(0, (Date.now() - new Date(iso).getTime()) / 1000);
  if (s < 90) return "just now";
  const units = [[86400 * 30, "month"], [86400 * 7, "week"], [86400, "day"], [3600, "hour"], [60, "min"]];
  for (const [sec, name] of units) if (s >= sec) { const n = Math.floor(s / sec); return `${n} ${name}${n > 1 ? "s" : ""} ago`; }
  return "just now";
}

function day(ymd) {
  const d = new Date(`${ymd}T12:00:00`);
  const diff = Math.round((new Date().setHours(12, 0, 0, 0) - d) / 864e5);
  if (diff === 0) return "today";
  if (diff === 1) return "yesterday";
  if (diff < 7) return `${diff} days ago`;
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "short" });
}

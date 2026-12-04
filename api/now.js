// Vercel serverless function: GET /api/now
// The "Live telemetry" strip under the hero. Three channels, each fetched on the
// server (so there are no CORS problems and nothing secret reaches the browser):
//   film    latest diary entry on Letterboxd (public RSS feed)
//   commit  latest public push on GitHub (public events API)
//   vyu     Vyu's visitors over the last 30 days (Vercel Web Analytics API)
// The CDN caches the answer for 10 minutes, so visitors never hit the sources directly.
//
// Env vars (all optional; set in Vercel, never in code):
//   GITHUB_TOKEN             raises GitHub's rate limit (60/hour without one is plenty with the cache)
//   VERCEL_ANALYTICS_TOKEN   a Vercel access token for the team that owns Vyu. Without it the
//                            vyu channel is null and the strip shows the launch figure instead.
//   VYU_PROJECT_ID, VERCEL_TEAM_ID  override the defaults below if the project ever moves.
// A channel that fails comes back as null; the page hides or falls back per channel.

const LETTERBOXD_USER = "abhinav47";
const GITHUB_USER = "abhi68402";
const VYU_PROJECT = "prj_2kXiUbMBFHAjkv1c2RB7DOrcyviH";
const VERCEL_TEAM = "team_lbZsu2r5wzBfGxCfFGikNWXj";
const TIMEOUT = 4500;

const get = (url, headers = {}) => fetch(url, { headers: { "User-Agent": "abhinavdev.site now-panel", ...headers }, signal: AbortSignal.timeout(TIMEOUT) });

const decode = (s = "") =>
  s
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&")
    .trim();
const tag = (xml, name) => {
  const m = xml.match(new RegExp(`<${name}[^>]*>([\\s\\S]*?)</${name}>`));
  return m ? decode(m[1]) : "";
};

export async function film() {
  const r = await get(`https://letterboxd.com/${LETTERBOXD_USER}/rss/`);
  if (!r.ok) throw new Error(`letterboxd ${r.status}`);
  const xml = await r.text();
  // Lists also appear in the feed; diary entries are the items with a film title.
  const item = [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].map((m) => m[1]).find((i) => i.includes("<letterboxd:filmTitle>"));
  if (!item) return null;
  const rating = Number(tag(item, "letterboxd:memberRating"));
  const poster = tag(item, "description").match(/<img src="([^"]+)"/)?.[1] || "";
  return {
    title: tag(item, "letterboxd:filmTitle"),
    year: tag(item, "letterboxd:filmYear"),
    rating: Number.isFinite(rating) && rating > 0 ? rating : null, // out of 5, in halves
    rewatch: tag(item, "letterboxd:rewatch") === "Yes",
    liked: tag(item, "letterboxd:memberLike") === "Yes",
    watched: tag(item, "letterboxd:watchedDate") || null, // YYYY-MM-DD
    url: tag(item, "link"),
    poster: poster.startsWith("https://") ? poster : "",
  };
}

export async function commit() {
  const auth = process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {};
  const h = { Accept: "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28", ...auth };
  const r = await get(`https://api.github.com/users/${GITHUB_USER}/events/public?per_page=50`, h);
  if (!r.ok) throw new Error(`github ${r.status}`);
  const pushes = (await r.json()).filter((e) => e.type === "PushEvent");
  // skip the profile README repo (abhi68402/abhi68402) when there's real project work to show
  const push = pushes.find((e) => e.repo.name.toLowerCase() !== `${GITHUB_USER}/${GITHUB_USER}`.toLowerCase()) || pushes[0];
  if (!push) return null;
  const repo = push.repo.name;
  const sha = push.payload?.head;
  const out = { repo: repo.split("/")[1], sha: sha?.slice(0, 7) || "", at: push.created_at, message: "", url: `https://github.com/${repo}` };
  // The events feed no longer carries commit messages, so ask for the head commit itself.
  if (sha) {
    const c = await get(`https://api.github.com/repos/${repo}/commits/${sha}`, h).catch(() => null);
    if (c?.ok) {
      const data = await c.json();
      out.message = (data.commit?.message || "").split("\n")[0].slice(0, 120);
      out.url = data.html_url || out.url;
    }
  }
  return out;
}

export async function vyu() {
  const token = process.env.VERCEL_ANALYTICS_TOKEN;
  if (!token) return null;
  const until = new Date();
  const since = new Date(until.getTime() - 30 * 864e5);
  const q = new URLSearchParams({
    projectId: process.env.VYU_PROJECT_ID || VYU_PROJECT,
    teamId: process.env.VERCEL_TEAM_ID || VERCEL_TEAM,
    since: since.toISOString(),
    until: until.toISOString(),
  });
  const r = await get(`https://api.vercel.com/v1/query/web-analytics/visits/count?${q}`, { Authorization: `Bearer ${token}` });
  if (!r.ok) throw new Error(`vercel ${r.status}`);
  const { data } = await r.json();
  if (!data || typeof data.visitors !== "number") return null;
  return { visitors: data.visitors, pageviews: data.pageviews, days: 30 };
}

const settle = (p) => p.then((v) => v ?? null, (err) => { console.error("[api/now]", err.message); return null; });

export default async function handler(req, res) {
  if (req.method !== "GET" && req.method !== "HEAD") {
    res.setHeader("Allow", "GET, HEAD");
    return res.status(405).json({ error: "method_not_allowed" });
  }
  const [f, c, v] = await Promise.all([settle(film()), settle(commit()), settle(vyu())]);
  // Fresh for 10 minutes at the edge, then served stale for up to a day while it refreshes.
  res.setHeader("Cache-Control", "public, max-age=60, s-maxage=600, stale-while-revalidate=86400");
  return res.status(200).json({ film: f, commit: c, vyu: v, at: new Date().toISOString() });
}

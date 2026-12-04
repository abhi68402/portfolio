// "Ask my portfolio": answers questions in the terminal using only what this site says.
// Everything it can say is built from content.js (and the mission log), split into small
// facts, and matched with a BM25 keyword search plus a few synonyms. No AI service and
// no network: if the answer isn't on the site, it says so instead of guessing.
import { about, certifications, experience, learning, profile, projects, rightNow, skillGroups, strengths, transmissions } from "../../data/content";
import { posts } from "../../data/log";

const STOP = new Set("a an and are as at be been by can could did do does for from had has have he her his how i if in into is it its me my of on or our she so that the their them then there these they this to was we were what when where which who whom whose why will with would you your yours about any anything tell show give list use used using".split(" "));

// Words people use for the same thing. Each group collapses to its first word.
const SYNONYMS = [
  ["threejs", "3d", "webgl"],
  ["ml", "machine", "ai", "artificial", "model", "models"],
  ["vision", "image", "images", "opencv"],
  ["deep", "dl", "neural", "network", "networks"],
  ["lstm", "bilstm", "rnn", "sequence"],
  ["kernel", "os", "operating", "riscv", "risc-v", "risc"],
  ["iot", "esp32", "sensor", "sensors", "hardware", "embedded"],
  ["job", "work", "intern", "internship", "internships", "experience", "worked", "role", "roles", "company"],
  ["hire", "hiring", "available", "availability", "open", "looking", "opportunity", "opportunities"],
  ["contact", "email", "reach", "mail", "message"],
  ["education", "degree", "college", "university", "school", "study", "studied", "graduate", "graduated", "cgpa", "gpa", "gitam"],
  ["film", "films", "movie", "movies", "letterboxd", "cinema"],
  ["seat", "seats", "theatre", "theatres", "theater", "hall", "halls"],
  ["lead", "led", "leader", "leadership", "team", "teams"],
  ["web", "website", "frontend", "front-end", "react", "javascript", "js"],
  ["backend", "server", "node", "express", "api", "apis"],
  ["skill", "skills", "stack", "tech", "technologies", "know"],
  ["project", "projects", "build", "built", "made", "make", "building", "create", "created"],
  ["cert", "certs", "certification", "certifications", "certificate", "certified", "badge", "badges"],
  ["hobby", "hobbies", "fun", "free", "outside", "interests"],
  ["learn", "learning", "studying"],
  ["resume", "cv", "pdf"],
  ["where", "location", "based", "city"],
];
const CANON = new Map(SYNONYMS.flatMap((g) => g.map((w) => [w, g[0]])));
// Words that say what kind of thing is wanted, not which one. A match on these alone isn't an answer.
const GENERIC = new Set(["skill", "project", "job", "learn", "ml", "web"]);

function stem(w) {
  if (w.length > 4 && w.endsWith("ies")) return w.slice(0, -3) + "y";
  if (w.length > 4 && w.endsWith("ing")) return w.slice(0, -3);
  if (w.length > 3 && w.endsWith("ed")) return w.slice(0, -2);
  if (w.length > 3 && w.endsWith("s") && !w.endsWith("ss")) return w.slice(0, -1);
  return w;
}
export function tokens(text) {
  return String(text)
    .toLowerCase()
    .replace(/three\.?js/g, "threejs")
    .replace(/risc-v/g, "riscv")
    .split(/[^a-z0-9+#]+/)
    .filter((w) => w && !STOP.has(w))
    .map((w) => CANON.get(w) || CANON.get(stem(w)) || stem(w));
}

// ── the facts ──
// Each fact: { title, text (what gets searched), say (lines printed), link?, weight? }
const host = (u) => u.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

function buildFacts() {
  const f = [];
  for (const p of projects) {
    const base = { kind: "project", id: p.id, title: p.title, link: `/projects/${p.id}`, linkText: `→ full write-up: /projects/${p.id}` };
    f.push({ ...base, text: `${p.title} ${p.subtitle} ${p.problem} ${p.solution} ${p.tech.join(" ")} ${p.category.join(" ")} project`, say: [`${p.title} (${p.year}, ${p.status}): ${p.subtitle}.`, p.solution, `Stack: ${p.tech.join(", ")}.`], weight: 1.15 });
    p.details.forEach((d) => f.push({ ...base, text: `${p.title} ${p.tech.join(" ")} ${d}`, say: [`${p.title}: ${d}`] }));
    if (p.demo) f.push({ ...base, text: `${p.title} live demo try link url`, say: [`${p.title} is live at ${host(p.demo)}.`], link: p.demo, linkText: `→ ${host(p.demo)}` });
  }
  f.push({ kind: "list", title: "All projects", text: "project list all portfolio", say: [`${projects.length} projects: ${projects.map((p) => `${p.title} (${p.status})`).join(", ")}.`], link: "/#projects", linkText: "→ see them all: /#projects", weight: 0.9 });
  f.push({ kind: "list", title: "All jobs", text: "job list all", say: experience.map((e) => `${e.role}, ${e.org} (${e.period}).`), weight: 0.9 });
  if (transmissions.length) f.push({ kind: "list", title: "What people said", text: `testimonial testimonials review reviews feedback people say said think reddit comment comments ${[...new Set(transmissions.map((t) => t.about))].join(" ")}`, say: transmissions.slice(0, 3).map((t) => `"${t.quote}" (u/${t.author} on r/${t.subreddit})`), link: "/#transmissions", linkText: "→ all of them: /#transmissions", weight: 1.2 });
  if (certifications.length) f.push({ kind: "list", title: "Certifications", text: "cert list all", say: [`Certifications: ${certifications.map((c) => `${c.name} (${c.issuer})`).join(", ")}.`], weight: 1.3 });
  for (const e of experience) {
    f.push({ kind: "job", title: e.org, text: `${e.role} ${e.org} ${e.period} job ${e.bullets.join(" ")}`, say: [`${e.role} at ${e.org} (${e.period}${e.location ? `, ${e.location}` : ""}).`, ...e.bullets.slice(0, 2)] });
  }
  for (const g of skillGroups) {
    f.push({ kind: "skills", title: g.name, text: `${g.name} skill ${g.skills.map((s) => s.name).join(" ")}`, say: [`${g.name}: ${g.skills.map((s) => s.name).join(", ")}.`] });
  }
  f.push({ kind: "skills", title: "Languages", text: "language languages programming code python java javascript c sql", say: [`Languages: ${skillGroups.find((g) => g.id === "lang")?.skills.map((s) => s.name).join(", ")}.`] });
  f.push({ kind: "about", title: "About", text: `who is harshit abhinav about yourself introduce ${about.lines.join(" ")}`, say: [`${profile.name}: ${profile.tagline}`, about.lines[1]] });
  f.push({ kind: "about", title: "Education", text: `education ${profile.education.degree} ${profile.education.school} ${profile.education.year} cgpa`, say: [`${profile.education.degree}, ${profile.education.school}, class of ${profile.education.year}, CGPA ${profile.education.cgpa}.`] });
  f.push({ kind: "about", title: "Availability", text: `hire job full-time available looking open ${profile.status} ${rightNow.lookingFor}`, say: [`${profile.status}.`, `Looking for: ${rightNow.lookingFor}.`], link: `mailto:${profile.email}`, linkText: `→ ${profile.email}`, weight: 1.1 });
  f.push({ kind: "about", title: "Contact", text: "contact email linkedin github reach talk", say: [`Email ${profile.email}, LinkedIn ${host(profile.links.linkedin)}, GitHub ${host(profile.links.github)}.`], link: `mailto:${profile.email}`, linkText: `→ ${profile.email}` });
  f.push({ kind: "about", title: "Location", text: `where location based live ${profile.location} timezone`, say: [`Based in ${profile.location} (IST).`] });
  f.push({ kind: "about", title: "Resume", text: "resume pdf download", say: ["The resume is a one-page PDF."], link: profile.resume, linkText: "→ Harshit_Abhinav_Resume.pdf" });
  f.push({ kind: "about", title: "Learning", text: `learning next currently ${learning.join(" ")}`, say: [`Currently learning: ${learning.join(", ")}.`] });
  strengths.forEach((s) => f.push({ kind: "about", title: s.title, text: `strength ${s.title} ${s.text}`, say: [`${s.title}: ${s.text}`] }));
  about.hobbies.forEach((h) => f.push({ kind: "about", title: h.label, text: `hobby ${h.label} ${h.note}`, say: [`${h.icon} ${h.label} (${h.note}).`] }));
  f.push({ kind: "about", title: "Films", text: `film movie favourite comedy letterboxd ${about.lines[3]}`, say: [about.lines[3]], link: about.links?.Letterboxd, linkText: "→ letterboxd.com/abhinav47" });
  certifications.forEach((c) => f.push({ kind: "cert", title: c.name, text: `cert ${c.name} ${c.issuer} ${c.focus}`, say: [`${c.name} (${c.issuer}): ${c.focus}.`] }));
  posts.forEach((p) => {
    const link = `/log/${p.slug}`;
    f.push({ kind: "log", title: p.title, text: `${p.title} ${p.summary} ${p.tags.join(" ")} write-up blog post log`, say: [`Mission log: "${p.title}". ${p.summary}`], link, linkText: `→ read it: ${link}`, weight: 1.05 });
    p.body.forEach((b, i) => {
      if (!b.p) return;
      // a paragraph that introduces a list ("…the foundations every kernel needs:") carries the list with it
      const next = b.p.trim().endsWith(":") ? p.body[i + 1]?.list || [] : [];
      f.push({ kind: "log", title: p.title, text: `${p.title} ${p.tags.join(" ")} ${b.p} ${next.join(" ")}`, say: [b.p, ...next.map((li) => `  · ${li}`)], link, linkText: `→ from "${p.title}": ${link}` });
    });
  });
  return f.map((x) => ({ ...x, toks: tokens(x.text) }));
}

let INDEX = null;
function index() {
  if (INDEX) return INDEX;
  const facts = buildFacts();
  const df = new Map();
  facts.forEach((x) => new Set(x.toks).forEach((t) => df.set(t, (df.get(t) || 0) + 1)));
  const avg = facts.reduce((n, x) => n + x.toks.length, 0) / facts.length;
  INDEX = { facts, df, avg, N: facts.length };
  return INDEX;
}

function bm25(q, x, I) {
  const k1 = 1.3, b = 0.6;
  let s = 0;
  const hit = [];
  for (const t of new Set(q)) {
    const tf = x.toks.filter((w) => w === t).length;
    if (!tf) continue;
    hit.push(t);
    const n = I.df.get(t) || 0;
    const idf = Math.log(1 + (I.N - n + 0.5) / (n + 0.5));
    s += idf * ((tf * (k1 + 1)) / (tf + k1 * (1 - b + (b * x.toks.length) / I.avg)));
  }
  return { s: s * (x.weight || 1), hit };
}

// Returns terminal lines for a question.
export function ask(question) {
  const q = tokens(question);
  if (!q.length) return [{ text: "Ask me something about Harshit, e.g. ask what did you build with three.js?", tone: "muted" }];
  const I = index();
  // words the site never uses ("kubernetes"): say so rather than answering around them
  const unknown = [...new Set(question.toLowerCase().split(/[^a-z0-9+#.]+/).filter((w) => w.length > 2 && !STOP.has(w)))].filter((w) => !I.df.has(tokens(w)[0] ?? w));
  const specific = new Set(q.filter((t) => !GENERIC.has(t) && I.df.has(t)));
  const ranked = I.facts
    .map((x) => {
      const r = { x, ...bm25(q, x, I) };
      if (!specific.size && x.kind === "list") r.s *= 2; // "what have you built?" wants the whole list
      return r;
    })
    .filter((r) => r.s > 0 && (!specific.size || r.hit.some((t) => specific.has(t))))
    .sort((a, b) => b.s - a.s);
  const top = ranked[0];
  if (!specific.size && unknown.length) {
    return [
      { text: `Nothing on this site mentions ${unknown.map((w) => `'${w}'`).join(" or ")}, so I won't guess.`, tone: "muted" },
      ...(top ? [`Closest thing here: ${top.x.say[0]}`] : []),
      { link: `mailto:${profile.email}?subject=${encodeURIComponent(`Question: ${question.slice(0, 80)}`)}`, text: `→ ask Harshit directly: ${profile.email}` },
    ];
  }
  if (!top || top.s < 1.2) {
    return [
      { text: "I only answer from what's on this site, and I couldn't find that here.", tone: "muted" },
      "Try: ask what did you build with three.js? · ask have you led a team? · ask are you open to work?",
      { link: `mailto:${profile.email}?subject=${encodeURIComponent(`Question: ${question.slice(0, 80)}`)}`, text: `→ or ask Harshit directly: ${profile.email}` },
    ];
  }
  // the best fact, then up to two more from different sources that scored close to it
  const picked = [top];
  const seen = new Set([top.x.id || top.x.title]);
  for (const r of ranked.slice(1)) {
    if (picked.length >= 3 || r.s < top.s * 0.55) break;
    const key = r.x.id || r.x.title;
    if (seen.has(key)) continue;
    seen.add(key);
    picked.push(r);
  }
  const out = [{ text: `Found ${picked.length === 1 ? "this" : `${picked.length} things`} on the site:`, tone: "accent" }];
  picked.forEach(({ x }, i) => {
    out.push(...x.say.map((line, j) => (j === 0 ? `${picked.length > 1 ? `${i + 1}. ` : ""}${line}` : `   ${line}`)));
    if (x.link) out.push({ link: x.link, text: `   ${x.linkText}` });
  });
  out.push({ text: "Answers come only from this site's content.", tone: "muted" });
  return out;
}

// Does free text look like a question rather than a mistyped command?
export const looksLikeQuestion = (input) => /\?\s*$/.test(input) || input.trim().split(/\s+/).length >= 3;

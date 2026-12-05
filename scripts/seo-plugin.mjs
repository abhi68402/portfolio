// Build-time discoverability, generated from src/data/content.js so it never
// drifts from what the page shows:
//   · JSON-LD (Person, ProfilePage, WebSite, one entry per project) for search engines
//   · a real-text <noscript> version of the page for crawlers that don't run JavaScript
//   · /projects/<id>  one static page per project, each with its own link preview
//   · /log/<slug>     one static page per mission log post (src/data/log.js), full text included
//   · /sitemap.xml    every page with a last-modified date
//   · /llms.txt       a plain summary for AI assistants and answer engines
//   · /card.txt       the business card that `curl -sL abhinavdev.site` prints (see vercel.json)
import { runnerImport } from "vite";
import { readFile, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";

export const SITE = "https://www.abhinavdev.site";

const esc = (s = "") => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
// JSON inside <script> must not be able to close the tag.
const jsonLd = (data) => `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, "\\u003c")}</script>`;

async function loadContent(root) {
  const load = async (f) => (await runnerImport(path.join(root, f), { configFile: false, root, logLevel: "error" })).module;
  const [content, log] = await Promise.all([load("src/data/content.js"), load("src/data/log.js")]);
  return { ...content, posts: log.posts };
}

const projectUrl = (p) => `${SITE}/projects/${p.id}`;
const postUrl = (p) => `${SITE}/log/${p.slug}`;

function structuredData(c) {
  const { profile, about, skillGroups, projects, experience } = c;
  const person = {
    "@type": "Person",
    "@id": `${SITE}/#person`,
    name: profile.name,
    givenName: profile.firstName,
    familyName: profile.lastName,
    url: `${SITE}/`,
    image: `${SITE}/photos/hero.jpg`,
    jobTitle: profile.roles[0],
    description: profile.tagline,
    email: `mailto:${profile.email}`,
    address: { "@type": "PostalAddress", addressLocality: profile.location.split(",")[0].trim(), addressCountry: "IN" },
    alumniOf: { "@type": "CollegeOrUniversity", name: profile.education.school },
    knowsAbout: [...new Set(skillGroups.flatMap((g) => g.skills.map((s) => s.name)))],
    sameAs: [profile.links.github, profile.links.linkedin, ...Object.values(about.links ?? {})],
    hasOccupation: experience.map((e) => ({ "@type": "Occupation", name: e.role, description: `${e.org} · ${e.period}` })),
  };
  return {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebSite", "@id": `${SITE}/#website`, url: `${SITE}/`, name: profile.name, author: { "@id": person["@id"] } },
      { "@type": "ProfilePage", "@id": `${SITE}/#profile`, url: `${SITE}/`, name: `${profile.name} · ${profile.roles[0]}`, mainEntity: { "@id": person["@id"] }, isPartOf: { "@id": `${SITE}/#website` } },
      person,
      ...projects.map((p) => projectLd(p, person["@id"])),
      ...(c.posts || []).map((p) => postLd(p, person["@id"])),
    ],
  };
}

function projectLd(p, personId) {
  return {
    "@type": p.github ? "SoftwareSourceCode" : "CreativeWork",
    "@id": `${projectUrl(p)}#project`,
    name: p.title,
    headline: p.subtitle,
    description: `${p.problem} ${p.solution}`,
    url: projectUrl(p),
    image: `${SITE}/og/${p.id}.jpg`,
    dateCreated: p.year,
    keywords: p.tech.join(", "),
    author: { "@id": personId },
    ...(p.github && { codeRepository: p.github }),
    ...(p.demo && { sameAs: p.demo }),
  };
}

// Links that leave the page (other sites, the résumé PDF) open in a new tab.
const NEW_TAB = ' target="_blank" rel="noopener noreferrer"';

// The whole page as plain HTML, for crawlers and readers without JavaScript.
function noscriptHtml(c, { project, post } = {}) {
  const { profile, about, projects, experience, skillGroups, certifications, transmissions = [], posts = [] } = c;
  const proj = (p) => `<article><h3><a href="/projects/${p.id}">${esc(p.title)}</a>: ${esc(p.subtitle)}</h3><p>${esc(p.problem)} ${esc(p.solution)}</p><ul>${p.details.map((d) => `<li>${esc(d)}</li>`).join("")}</ul><p>Stack: ${esc(p.tech.join(", "))}${p.github ? ` · <a href="${esc(p.github)}"${NEW_TAB}>source</a>` : ""}${p.demo ? ` · <a href="${esc(p.demo)}"${NEW_TAB}>live demo</a>` : ""}</p></article>`;
  return `<noscript><div style="max-width:42rem;margin:2rem auto;padding:0 1rem;font-family:system-ui,sans-serif;line-height:1.55">
<h1>${esc(profile.name)} · ${esc(profile.roles[0])}</h1>
<p>${esc(profile.tagline)}</p>
<p>${esc(profile.location)} · ${esc(profile.status)} · <a href="mailto:${esc(profile.email)}">${esc(profile.email)}</a> · <a href="${esc(profile.links.github)}"${NEW_TAB}>GitHub</a> · <a href="${esc(profile.links.linkedin)}"${NEW_TAB}>LinkedIn</a> · <a href="${esc(profile.resume)}"${NEW_TAB}>Resume (PDF)</a></p>
${project ? `<h2>Project</h2>${proj(project)}<p><a href="/">See the full portfolio</a></p>` : ""}
${post ? `<article><h2>${esc(post.title)}</h2><p><time datetime="${esc(post.date)}">${esc(post.date)}</time> · ${esc(post.summary)}</p>${postBody(post)}</article><p><a href="/">See the full portfolio</a></p>` : ""}
<h2>About</h2>${about.lines.map((l) => `<p>${esc(l)}</p>`).join("")}
<p>${esc(profile.education.degree)}, ${esc(profile.education.school)} (${esc(profile.education.year)}), CGPA ${esc(profile.education.cgpa)}</p>
<h2>Skills</h2><ul>${skillGroups.map((g) => `<li>${esc(g.name)}: ${esc(g.skills.map((s) => s.name).join(", "))}</li>`).join("")}</ul>
<h2>Projects</h2>${projects.filter((p) => p !== project).map(proj).join("")}
<h2>Experience</h2>${experience.map((e) => `<article><h3>${esc(e.role)}, ${esc(e.org)}</h3><p>${esc(e.period)}</p><ul>${e.bullets.map((b) => `<li>${esc(b)}</li>`).join("")}</ul></article>`).join("")}
${transmissions.length ? `<h2>What people said</h2>${transmissions.map((t) => `<blockquote cite="${esc(t.url)}"><p>${esc(t.quote)}</p><footer><a href="${esc(t.url)}"${NEW_TAB}>u/${esc(t.author)} on r/${esc(t.subreddit)}</a></footer></blockquote>`).join("")}` : ""}
${posts.length ? `<h2>Mission log</h2><ul>${posts.filter((p) => p !== post).map((p) => `<li><a href="/log/${p.slug}">${esc(p.title)}</a>: ${esc(p.summary)}</li>`).join("")}</ul>` : ""}
${certifications.length ? `<h2>Certifications</h2><ul>${certifications.map((x) => `<li>${esc(x.name)} (${esc(x.issuer)})</li>`).join("")}</ul>` : ""}
</div></noscript>`;
}

const postBody = (p) => p.body.map((b) => (b.h ? `<h3>${esc(b.h)}</h3>` : b.code ? `<pre>${esc(b.code)}</pre>` : b.list ? `<ul>${b.list.map((li) => `<li>${esc(li)}</li>`).join("")}</ul>` : `<p>${esc(b.p)}</p>`)).join("");

function postLd(p, personId) {
  return {
    "@type": "BlogPosting",
    "@id": `${postUrl(p)}#post`,
    headline: p.title,
    description: p.summary,
    url: postUrl(p),
    datePublished: p.date,
    keywords: p.tags.join(", "),
    author: { "@id": personId },
    mainEntityOfPage: postUrl(p),
    ...(p.project && { about: { "@id": `${SITE}/projects/${p.project}#project` } }),
  };
}

// ── plain-text outputs ──
function llmsTxt(c) {
  const { profile, about, projects, experience, skillGroups } = c;
  return `# ${profile.name}

> ${profile.roles[0]} based in ${profile.location}. ${profile.tagline}

${about.lines.join(" ")}

- Education: ${profile.education.degree}, ${profile.education.school} (${profile.education.year}), CGPA ${profile.education.cgpa}
- Status: ${profile.status}
- Email: ${profile.email}
- GitHub: ${profile.links.github}
- LinkedIn: ${profile.links.linkedin}
- Resume (PDF): ${SITE}${profile.resume}

## Projects

${projects.map((p) => `- [${p.title}](${projectUrl(p)}): ${p.subtitle}. ${p.details[0]}${p.demo ? ` Live: ${p.demo}` : ""}${p.github ? ` Code: ${p.github}` : ""}`).join("\n")}

${c.posts?.length ? `## Mission log (build write-ups)

${c.posts.map((p) => `- [${p.title}](${postUrl(p)}): ${p.summary}`).join("\n")}

` : ""}## Experience

${experience.map((e) => `- ${e.role}, ${e.org} (${e.period}): ${e.bullets[0]}`).join("\n")}

## Skills

${skillGroups.map((g) => `- ${g.name}: ${g.skills.map((s) => s.name).join(", ")}`).join("\n")}
`;
}

// The terminal business card. ANSI colours; widths are measured without escape codes.
function cardTxt(c) {
  const { profile, projects } = c;
  const W = 66;
  const host = (u) => u.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
  // Cut at a word boundary so nothing ends mid-word.
  const fit = (str, n) => (str.length <= n ? str : str.slice(0, str.lastIndexOf(" ", n - 1)) + "…");
  const A = { b: "\x1b[1m", d: "\x1b[2m", blue: "\x1b[38;5;69m", red: "\x1b[38;5;167m", yel: "\x1b[38;5;221m", r: "\x1b[0m" };
  const vis = (s) => s.replace(/\x1b\[[0-9;]*m/g, "").length;
  const row = (s = "") => `  ${A.d}│${A.r} ${s}${" ".repeat(Math.max(0, W - 2 - vis(s)))} ${A.d}│${A.r}`;
  const featured = projects.filter((p) => p.featured);
  const lines = [
    "",
    `  ${A.d}╭${"─".repeat(W)}╮${A.r}`,
    row(),
    row(`${A.b}${profile.name}${A.r}  ${A.d}·${A.r}  ${A.blue}${profile.roles[0]}${A.r}`),
    row(`${A.d}${profile.location} · ${profile.status}${A.r}`),
    row(),
    row(`${A.yel}missions flown${A.r}`),
    ...featured.map((p) => row(`  ${A.red}✦${A.r} ${A.b}${fit(p.title, 15).padEnd(16)}${A.r}${A.d}${fit(p.subtitle, W - 24)}${A.r}`)),
    ...projects.filter((p) => p.demo).map((p) => row(`  ${A.d}try ${p.title} live:${A.r} ${A.blue}${host(p.demo)}${A.r}`)),
    row(),
    row(`${A.d}email${A.r}     ${profile.email}`),
    row(`${A.d}github${A.r}    ${host(profile.links.github)}`),
    row(`${A.d}linkedin${A.r}  ${host(profile.links.linkedin)}`),
    row(`${A.d}resume${A.r}    ${host(SITE)}${profile.resume}`),
    row(`${A.d}web${A.r}       ${host(SITE)}  ${A.d}(press \` there for a terminal)${A.r}`),
    row(),
    row(`${A.d}Opened in a terminal? You're my kind of person. Say hi.${A.r}`),
    `  ${A.d}╰${"─".repeat(W)}╯${A.r}`,
    "",
  ];
  return lines.join("\n") + "\n";
}

function sitemap(c, date) {
  const urls = [`${SITE}/`, ...c.projects.map(projectUrl), ...(c.posts || []).map(postUrl)];
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u, i) => `  <url><loc>${u}</loc><lastmod>${date}</lastmod><priority>${i ? "0.7" : "1.0"}</priority></url>`).join("\n")}
</urlset>
`;
}

// A copy of the built index.html with one post's title, description and full text.
function postPage(html, c, p) {
  const title = `${p.title} · ${c.profile.name}`;
  const set = (re, value) => { html = html.replace(re, (_m, a, b) => `${a}${value}${b}`); };
  set(/(<title>)[^<]*(<\/title>)/, esc(title));
  set(/(<meta name="description" content=")[^"]*(")/, esc(p.summary));
  set(/(<meta property="og:title" content=")[^"]*(")/, esc(title));
  set(/(<meta property="og:description" content=")[^"]*(")/, esc(p.summary));
  set(/(<meta property="og:url" content=")[^"]*(")/, postUrl(p));
  set(/(<link rel="canonical" href=")[^"]*(")/, postUrl(p));
  set(/(<meta property="og:type" content=")[^"]*(")/, "article");
  if (p.project) {
    set(/(<meta property="og:image" content=")[^"]*(")/, `${SITE}/og/${p.project}.jpg`);
    set(/(<meta property="og:image:alt" content=")[^"]*(")/, esc(p.title));
  }
  set(/(<meta name="twitter:title" content=")[^"]*(")/, esc(title));
  set(/(<meta name="twitter:description" content=")[^"]*(")/, esc(p.summary));
  html = html.replace(/<noscript>[\s\S]*?<\/noscript>/, () => noscriptHtml(c, { post: p }));
  html = html.replace("</head>", () => `    ${jsonLd({ "@context": "https://schema.org", ...postLd(p, `${SITE}/#person`) })}\n  </head>`);
  return html;
}

// A copy of the built index.html with one project's title, description and preview image.
function projectPage(html, c, p) {
  const title = `${p.title}: ${p.subtitle} · ${c.profile.name}`;
  const desc = `${p.problem} ${p.solution}`;
  const set = (re, value) => { html = html.replace(re, (_m, a, b) => `${a}${value}${b}`); };
  set(/(<title>)[^<]*(<\/title>)/, esc(title));
  set(/(<meta name="description" content=")[^"]*(")/, esc(desc));
  set(/(<meta property="og:title" content=")[^"]*(")/, esc(title));
  set(/(<meta property="og:description" content=")[^"]*(")/, esc(desc));
  set(/(<meta property="og:url" content=")[^"]*(")/, projectUrl(p));
  set(/(<link rel="canonical" href=")[^"]*(")/, projectUrl(p));
  set(/(<meta property="og:image" content=")[^"]*(")/, `${SITE}/og/${p.id}.jpg`);
  set(/(<meta property="og:image:alt" content=")[^"]*(")/, esc(`${p.title}: ${p.subtitle}`));
  set(/(<meta name="twitter:title" content=")[^"]*(")/, esc(title));
  set(/(<meta name="twitter:description" content=")[^"]*(")/, esc(desc));
  html = html.replace(/<noscript>[\s\S]*?<\/noscript>/, () => noscriptHtml(c, { project: p }));
  html = html.replace("</head>", () => `    ${jsonLd({ "@context": "https://schema.org", ...projectLd(p, `${SITE}/#person`) })}\n  </head>`);
  return html;
}

export default function seo() {
  let root, outDir, content;
  return {
    name: "portfolio-seo",
    configResolved(cfg) {
      root = cfg.root;
      outDir = path.resolve(cfg.root, cfg.build.outDir);
    },
    async buildStart() {
      content = await loadContent(root);
    },
    async transformIndexHtml(html) {
      content ??= await loadContent(root);
      return html
        .replace(/<noscript>[\s\S]*?<\/noscript>/, () => noscriptHtml(content))
        .replace("</head>", () => `    ${jsonLd(structuredData(content))}\n  </head>`);
    },
    async closeBundle() {
      if (!content) return;
      const date = new Date().toISOString().slice(0, 10);
      const html = await readFile(path.join(outDir, "index.html"), "utf8");
      await Promise.all([
        writeFile(path.join(outDir, "sitemap.xml"), sitemap(content, date)),
        writeFile(path.join(outDir, "llms.txt"), llmsTxt(content)),
        writeFile(path.join(outDir, "card.txt"), cardTxt(content)),
        ...content.projects.map(async (p) => {
          const dir = path.join(outDir, "projects", p.id);
          await mkdir(dir, { recursive: true });
          await writeFile(path.join(dir, "index.html"), projectPage(html, content, p));
        }),
        ...(content.posts || []).map(async (p) => {
          const dir = path.join(outDir, "log", p.slug);
          await mkdir(dir, { recursive: true });
          await writeFile(path.join(dir, "index.html"), postPage(html, content, p));
        }),
      ]);
    },
  };
}

export { cardTxt, loadContent };

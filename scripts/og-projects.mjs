// Link-preview images for the per-project pages (/projects/<id>), 1200×630.
// Same paper-and-ink look as public/og-image.jpg, with the project's cover on the right.
// Run with: npm run images (or node scripts/og-projects.mjs on its own).
import sharp from "sharp";
import { mkdir } from "node:fs/promises";
import { loadContent } from "./seo-plugin.mjs";

const OUT = "public/og";
const { profile, projects } = await loadContent(process.cwd());
const esc = (s) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;" })[c]);

// Break text into lines of at most `max` characters, at word boundaries.
function wrap(text, max) {
  const lines = [];
  let cur = "";
  for (const w of text.split(" ")) {
    if ((cur + " " + w).trim().length > max) { lines.push(cur); cur = w; } else cur = (cur + " " + w).trim();
  }
  return [...lines, cur];
}

await mkdir(OUT, { recursive: true });
for (const p of projects) {
  const title = wrap(p.title, 16).slice(0, 2);
  const sub = wrap(p.subtitle, 34).slice(0, 3);
  const titleSize = title.length > 1 ? 72 : 88;
  const titleY = 255;
  // Status line stays left of the cover: as many stack items as fit in ~30 characters.
  const tech = p.tech.reduce((acc, t) => ((acc.join(" · ") + " · " + t).length <= 30 ? [...acc, t] : acc), []);
  const subY = titleY + title.length * (titleSize + 6) + 20;
  const svg = `
<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
  <defs><pattern id="g" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="#E4DCCB" stroke-width="1"/></pattern></defs>
  <rect width="1200" height="630" fill="#F8F5EE"/><rect width="1200" height="630" fill="url(#g)"/>
  <g font-family="Menlo, monospace" font-size="20" letter-spacing="3">
    <text x="64" y="92" fill="#586174">MISSION REPORT · ${esc(p.year)}</text>
    <circle cx="72" cy="133" r="7" fill="${p.status === "LIVE" ? "#1F8A4C" : "#2448B8"}"/>
    <text x="92" y="140" fill="${p.status === "LIVE" ? "#1F8A4C" : "#2448B8"}">${esc(p.status)} · ${esc(tech.join(" · ").toUpperCase())}</text>
    <text x="64" y="572" fill="#586174">${esc(profile.name.toUpperCase())} · ABHINAVDEV.SITE</text>
  </g>
  <g font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-weight="700" fill="#1B2232" font-size="${titleSize}" letter-spacing="-2">
    ${title.map((t, i) => `<text x="60" y="${titleY + i * (titleSize + 6)}">${esc(t)}</text>`).join("")}
  </g>
  <g font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-size="30" fill="#1B2232">
    ${sub.map((t, i) => `<text x="64" y="${subY + i * 40}">${esc(t)}</text>`).join("")}
  </g>
  <path d="M60 530H600" stroke="#2448B8" stroke-width="2"/>
  <rect x="664" y="135" width="480" height="360" fill="#fff" stroke="#CFC3AA" stroke-width="2" transform="rotate(2 904 315)"/>
  <rect x="840" y="118" width="120" height="34" fill="rgb(255,214,102)" fill-opacity="0.8" transform="rotate(-4 900 135)"/>
</svg>`;
  const cover = await sharp(`public/photos/proj-${p.id}.jpg`).resize(456, 342).toBuffer();
  const tilted = await sharp(cover).rotate(2, { background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer();
  await sharp(Buffer.from(svg))
    .composite([{ input: tilted, left: 670, top: 136 }])
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(`${OUT}/${p.id}.jpg`);
  console.log("✓ og/" + p.id);
}

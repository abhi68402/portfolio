// Copies the seat data and scoring maths for the "Try Vyu here" demo from a local
// checkout of github.com/abhi68402/vyu, so the demo uses exactly Vyu's numbers.
//   node scripts/vyu-snapshot.mjs ../vyu
// Writes src/components/vyu/data.js (seat types + the halls listed in HALLS) and
// src/components/vyu/layout.js (Vyu's js/layout.js, unchanged apart from a header).
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { execFileSync } from "node:child_process";

// [theatre id, hall index]: India's largest screen, a premium multiplex hall, and a
// single screen with two balconies (where the under-balcony maths shows).
const HALLS = [["prasads", 0], ["amb", 0], ["sudarshan", 0]];

const vyu = path.resolve(process.argv[2] || "../vyu");
const out = path.resolve("src/components/vyu");
const { TIERS, THEATRES } = await import(pathToFileURL(path.join(vyu, "js/data.js")).href);
let sha = "";
try { sha = execFileSync("git", ["-C", vyu, "rev-parse", "--short", "HEAD"], { encoding: "utf8" }).trim(); } catch { /* not a git checkout */ }

const theatres = HALLS.map(([id, i]) => {
  const t = THEATRES.find((x) => x.id === id);
  if (!t) throw new Error(`no theatre ${id}`);
  const hall = (t.screens || [t.hall])[i];
  // keep Vyu's hall index so "Open in Vyu" links land on the same hall
  return { id: t.id, name: t.name, short: t.short, area: t.area, source: t.source, tags: t.tags, vyuHall: i, screens: [hall] };
});

const head = `// Snapshot of Vyu's seat data (github.com/abhi68402/vyu${sha ? ` @ ${sha}` : ""}, js/data.js), written by
// scripts/vyu-snapshot.mjs. Do not edit by hand; re-run the script to refresh.\n`;
await writeFile(path.join(out, "data.js"), `${head}\nexport const TIERS = ${JSON.stringify(TIERS, null, 1)};\n\nexport const THEATRES = ${JSON.stringify(theatres)};\n`);

const layout = await readFile(path.join(vyu, "js/layout.js"), "utf8");
await writeFile(path.join(out, "layout.js"), `// Vyu's seat geometry and scoring (github.com/abhi68402/vyu, js/layout.js), copied unchanged by
// scripts/vyu-snapshot.mjs so the demo's scores match cinevyu.site exactly. Do not edit by hand.\n${layout}`);
console.log(`vyu snapshot: ${theatres.map((t) => t.id).join(", ")}${sha ? ` @ ${sha}` : ""}`);

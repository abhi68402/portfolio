# Harshit Abhinav · Space Notebook Portfolio

A personal portfolio styled as an engineer's mission notebook: dot-grid paper, ink text, a highlighter, taped index cards, red-pen margin notes, and hand-drawn space doodles that sketch themselves in as you scroll. It's built to be read first: everything a recruiter needs is plain, high-contrast text. The fun is light: a few toys (real numbers, a live local-time sky, pet the dog, skills with receipts), an optional night-sky dark mode and hidden easter eggs.

**Stack:** React 19 · Vite · Tailwind CSS v4 · Motion (Framer Motion) · HTML5 Canvas · fully static.

---

## 1. Run it locally

You need Node.js 22 or newer (`node -v` to check).

```bash
npm install
```

```bash
npm run dev
```

Open http://localhost:5173. Edits show up instantly.

To check the production build:

```bash
npm run build
```

```bash
npm run preview
```

---

## Discoverability (generated at build time)

`scripts/seo-plugin.mjs` reads `src/data/content.js` during `npm run build` and writes:

- **Structured data** (JSON-LD: Person, ProfilePage, WebSite, one entry per project) and a plain-text `<noscript>` copy of the page, so search engines and link crawlers see real content.
- **One page per project** at `/projects/<id>` with its own title, description and link-preview image (`public/og/<id>.jpg`, drawn by `scripts/og-projects.mjs`). Opening one jumps straight to that project's report; the report's "Share this project" button copies the link.
- **`/sitemap.xml`** (home plus every project, with today's date) and **`/llms.txt`**, a short summary for AI assistants.
- **`/card.txt`**, the business card that `curl -sL abhinavdev.site` prints. `vercel.json` sends requests from curl, Wget, HTTPie and xh to it.

Edit `content.js` and all of these update on the next deploy. After changing a project's title or cover, run `npm run images` to redraw its preview image.

---

## 2. Edit your content (no React knowledge needed)

Almost everything lives in **`src/data/content.js`**.

| What | Where in `content.js` |
| --- | --- |
| Name, roles that rotate in the hero, tagline, location, email, links | `profile` |
| About text and hobbies | `about` |
| Skill groups and levels (0–100); listed in the Toolkit section | `skillGroups` |
| The "now building" tile in the hero | `nowBuilding` |
| What you're looking for (under "Graduated and open to work" in About) | `rightNow` |
| Hero "By the numbers" figures | `stats` |
| "Strengths" (personal skills) in the Skills section | `strengths` |
| Which project proves each skill (receipts) | `src/data/proof.js` |
| Projects (add, remove, reorder; `featured: true` gets tape; `note` is the red-pen scribble; `photo` names the cover used in the About photo pile) | `projects` |
| Internships and jobs | `experience` |
| Certifications (set to `[]` to hide the section) | `certifications` |
| Navbar labels and stage names | `sections` |

**Other things you can change:**

- **Resume:** the PDF lives at `public/resume/Harshit_Abhinav_Resume.pdf`. To update it, overwrite that file and keep the same name.
- **Contact form:** sends through `/api/contact` (see [Contact form](#contact-form) below). The fallback is FormSubmit; to use Formspree instead, make a free form at [formspree.io](https://formspree.io), copy the ID (the part after `/f/`), and paste it into `profile.formspreeId`.
- **Photos:** originals live in `assets-src/photos/` (`hero`, `fun`). Replace one with the same name, then run `npm run images` to rebuild the compressed versions and the link-preview image.
- **Project photos:** these appear in the About section's project photo pile. All six (`vyu`, `sigrun`, `clearsight`, `ecobin`, `nasa-rul`, `hyd-days`) are illustrated covers drawn in `scripts/project-covers.mjs` (tagged "Illustration"). The real screenshots/photos live in `assets-src/projects/real/`; to use one (or your own image) instead of a cover, save it as `assets-src/projects/<project id>.png`, then run `npm run images`. Each project's `photo` field in `content.js` names the output (`proj-<id>`).
- **Your URL:** the site lives at `https://www.abhinavdev.site/` (Vercel; `abhinavdev.site` redirects to `www`). To change domains, replace the URL in `index.html`, `public/robots.txt` and `SITE` in `scripts/seo-plugin.mjs`.

---

## 3. How the code is organised

```
index.html                 title, SEO + LinkedIn preview tags
public/                    files served as-is: photos, resume, og-image, favicon, robots
scripts/optimize-images.mjs  crops + compresses photos, builds og-image.jpg
src/
  main.jsx                 starts the app, loads fonts and CSS
  App.jsx                  page order; loads the terminal; backtick shortcut
  index.css                paper/ink colour tokens (light + night), cards, buttons, highlighter, doodle animation
  data/content.js          ALL your text and data
  hooks/                   active section, safe localStorage, scrolling
  components/
    layout/                Navbar, Footer, SectionFrame (the "Log entry 0X" header + highlighter title)
    notebook/              Sketch (hand-drawn space doodles), Highlight, MarginNote, useInViewOnce
    sections/              Hero (+ HeroTiles), About, Skills, Projects, Experience, Certifications, Contact
    skills/                (skills now live in sections/Skills.jsx + data/proof.js)
    projects/              index-card ProjectCard, filters, details modal
    fun/                   Toasts, Konami Rocket, useVisitorReactions
    terminal/              commands.js (what each command prints) + Terminal.jsx
    ui/                    Button, Badge, Modal, Photo
```

**In plain words:**

- **`content.js` is the database.** Components just read it and draw it.
- **Theme:** light notebook by default; the moon button switches to a night-sky mode with a starfield (`notebook/Starfield.jsx`). The choice is remembered. Every colour is a token at the top of `index.css`.
- **Doodles** (`notebook/Sketch.jsx`) are small SVG drawings. Each path has `pathLength="1"`, so CSS can animate the stroke from hidden to drawn when it scrolls into view.
- **The highlighter** (`Highlight.jsx`) is a yellow background that grows from 0% to 100% width the first time the words are seen.

### Fun bits

- **Live telemetry** (`sections/NowPanel.jsx`, under the hero tiles): my latest public GitHub commit, Vyu's visitors over the last 30 days and my latest Letterboxd film, fetched by `api/now.js` and cached at Vercel's edge for 10 minutes. Each channel falls back to a plain link if its source is down. See [Live telemetry](#live-telemetry) for the one setting it needs.
- Hero tiles: **Now building** progress, **By the numbers** (real figures that count up), and **My local time** (a sun or moon crosses a little sky as the day passes in India, with what I'm probably doing and how far ahead or behind the visitor is; time zone is `profile.timezone`).
- **Pet the dog** in About (hearts + a pet counter).
- **Toolkit:** click a skill marked ↗ to see the project that proves it.
- **Polish:** cards you hover come forward while the rest fade back, a soft desk-lamp glow follows the cursor, buttons have a springy feel, the email copy button morphs to "Copied", and the footer links to every earlier version of the site.
- **Flight record:** a little rocket climbs the dashed flight path as you scroll.
- **Contact:** sending folds your note into a paper plane.
- **Badges** spin when you hover them.

### Easter eggs

- Press `` ` `` anywhere (or click `>_` in the footer) for the terminal. Try `help`, then the hidden ones: `sudo hire harshit`, `goto projects`, `hello`, `launch`.
- The Konami code (↑↑↓↓←→←→BA) launches a doodle rocket.
- Switch tabs and the title waves at you; returning visitors get a welcome back.

---

## 4. Deploy to Vercel (free)

1. **Put the code on GitHub.** In this folder:
   ```bash
   git init
   ```
   ```bash
   git add . && git commit -m "Portfolio"
   ```
   Then create an empty repo on github.com (for example `portfolio`) and run the two commands GitHub shows you (`git remote add origin ...` and `git push -u origin main`).
2. Go to [vercel.com](https://vercel.com) and sign in with GitHub.
3. Click **Add New → Project**, pick your `portfolio` repo, and click **Import**.
4. Vercel detects Vite automatically (build command `npm run build`, output folder `dist`). Click **Deploy**.
5. In about a minute you get a URL like `portfolio-xyz.vercel.app`. Under **Settings → Domains** you can rename it (for example `harshit-abhinav.vercel.app`) or add your own domain.
6. Put that final URL into `index.html`, `public/robots.txt` and `public/sitemap.xml`, commit and push. Vercel redeploys on every push.
7. Check the LinkedIn preview at [linkedin.com/post-inspector](https://www.linkedin.com/post-inspector/).

**Analytics:** the site uses Vercel Web Analytics (`<Analytics />` in `src/main.jsx`). Turn it on once under your project's **Analytics** tab in the Vercel dashboard; it only records on Vercel deployments.

---

## Contact form

The form posts to `/api/contact` (`api/contact.js`, a Vercel serverless function that sends through [Resend](https://resend.com)). If the function is not configured (503), missing (local `npm run dev`) or fails, the page falls back to FormSubmit, and shows a mailto link only if both fail.

1. Sign up at resend.com and create an API key (**API Keys**).
2. In Vercel: **Project → Settings → Environment Variables**, add for **Production** `RESEND_API_KEY` (the key) and `CONTACT_TO_EMAIL` (where messages should arrive). Redeploy.
3. Out of the box mail is sent from `onboarding@resend.dev`, which Resend only delivers to the email you signed up with. To deliver anywhere, verify a domain: Resend → **Domains → Add Domain** (`abhinavdev.site`), add the DNS records it shows at your DNS host, wait for "Verified", then add `CONTACT_FROM` = `Portfolio <hello@abhinavdev.site>` in Vercel and redeploy.

See `.env.example`. Never commit real keys. To try the function locally use `vercel dev` with a git-ignored `.env.local`.

---

## Live telemetry

`/api/now` (`api/now.js`) reads three public sources on the server: the Letterboxd RSS feed for `abhinav47`, GitHub's public events for `abhi68402`, and Vyu's Web Analytics. The first two need nothing. For Vyu's visitor count:

1. In Vercel: **Account Settings → Tokens → Create**, scope it to the team that owns Vyu, and give it an expiry. Copy it.
2. In this project: **Settings → Environment Variables**, add `VERCEL_ANALYTICS_TOKEN` for **Production** and **Preview**. Redeploy.

Until it is set, the Vyu channel shows the launch figure (about 2,700 visitors in its first 9 days). `GITHUB_TOKEN` is optional (only raises GitHub's rate limit). Hobby plans keep 31 days of analytics, so the count covers the last 30 days.

---

## Alive effects (v6)

Ideas borrowed from copy-paste UI libraries, redrawn in the notebook's own ink, paper and tape (no new dependencies; code in `src/components/alive/`):

| Effect | Where | Inspired by |
| --- | --- | --- |
| Name letters soak up ink on load, then thicken near the cursor | Hero heading | Fancy Components, Variable Font & Cursor |
| Draggable stickers ("hire me?" stamp with turning text, holographic "100% human made" star, street-dog paw) | Around the hero photo | Fancy Components, Drag Elements; Magic UI, circling text |
| HUD labels decode out of random characters | Every "Log entry" label | Magic UI, Hyper Text |
| Cards lean toward the cursor with a lamp spot and ink rim | Project cards, hero tiles | Aceternity, 3D Card; Magic UI, Magic Card |
| Ink stars flick off a pressed button | Every `.btn` | Magic UI, Cool Mode |
| Hero buttons lean toward a nearby cursor | Hero buttons | Hover.dev / Fancy Components, magnetic buttons |
| Two crossed masking-tape strips that speed up (and reverse) with your scroll | Between Toolkit and Projects | Magic UI, Marquee and Scroll Based Velocity |
| A pen inks the red margin line as you read | Wide screens (1280px+) | Aceternity, Tracing Beam |
| The footer sign-off writes itself in, word by word | Footer | Aceternity / Magic UI text reveal |

Cursor effects run only with a mouse or trackpad. With "reduce motion" turned on, all of them stay still and the text shows straight away. The tape text is built from `content.js`.

---

## 5. Quality notes

- Everything a recruiter needs is plain, high-contrast text on solid paper; the doodles are decoration in the margins.
- Everything works with the keyboard; Esc closes every overlay; focus returns where it was.
- With "reduce motion" turned on in the OS, doodles and highlights appear already drawn and all animations are instant.
- Photos are served as WebP in three sizes; only the hero loads eagerly.

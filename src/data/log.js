// ─────────────────────────────────────────────────────────────────────────────
//  MISSION LOG: short build write-ups. Each post gets its own page at
//  /log/<slug> (built by scripts/seo-plugin.mjs) and a card in the Mission log
//  section. Body blocks: { h } heading · { p } paragraph · { list: [] } bullets
//  · { code } preformatted text. `draft: true` hides a post everywhere.
//  Every number here comes from the project's own repo; keep it that way.
// ─────────────────────────────────────────────────────────────────────────────

export const posts = [
  {
    slug: "vyu-director-seat",
    project: "vyu",
    title: "Finding the director's seat with a bit of trigonometry",
    date: "2026-12-04",
    summary: "How Vyu scores 26,556 cinema seats from 0 to 100, and why more than half the seats facing India's largest screen strain your neck.",
    tags: ["Vyu", "three.js", "geometry", "UX"],
    body: [
      { p: "Booking sites show a seat map as a grid of squares. Every square looks the same, but the seats don't: some leave you craning at the top of the screen, some sit behind a balcony lip, some put a head right where the subtitles are. Vyu gives every seat in a hall a score from 0 to 100 and lets you sit in it in 3D before you pick it." },
      { h: "Step 1: where should the best seat be?" },
      { p: "Films are mixed and checked from a reference position, the director's seat. Vyu works it out from the screen itself. A screen W metres wide should fill a target angle θ of your view (50°, or 60° for immersive formats like PCX and IMAX), which gives an ideal distance:" },
      { code: "D = W / (2 · tan(θ / 2))" },
      { p: "That distance is blended half and half with the old two-thirds-back rule, kept inside a band 60 to 72% of the way back, pushed back if looking at the top edge would need more than 30° of tilt, and kept in the stalls clear of any balcony." },
      { p: "For Prasads' PCX screen (30.05 m wide, θ = 60°) the formula alone says 26 m back. The two-thirds rule says 17.9 m. The blend lands at the back of the band, 19.3 m from the screen, which is row I. Seat I24 there scores 94." },
      { h: "Step 2: score every seat" },
      { p: "Each seat gets five parts, all computed from the hall's real geometry: how close it is to the director's seat (32%), how much of your view the screen fills (22%), whether the row in front blocks the bottom of the screen (18%), how far off to the side you are (14%) and how far you look up (14%). A seat under a balcony that cuts off part of the screen is multiplied down." },
      { list: [
        "Screen size gets full marks from 36° (THX's recommendation) up to the format's target plus 12°, and falls steeply below SMPTE's 30° minimum.",
        "Sightlines use the C-value that theatre designers use: how far your line to the bottom of the screen passes above the head in front. 100 mm or more is clean.",
        "The director's seat has to come out as number 1 in every hall. A check script fails if it doesn't.",
      ] },
      { h: "What the numbers showed" },
      { p: "At Prasads PCX, 347 of the 629 seats get the NECK STRAIN label: from the front rows you look up as much as 60° to see the top of a screen that big. The front-row centre seat scores 33. None of that is visible on a booking-site grid, which is exactly why I built Vyu." },
      { p: "You can try this page's version (three real halls, Vyu's own scoring code) from the Vyu card, or the full app with 50 Hyderabad theatres at cinevyu.site." },
    ],
  },
  {
    slug: "vyu-reading-seat-maps",
    project: "vyu",
    title: "Getting 45 real seat maps into Vyu",
    date: "2026-12-04",
    summary: "Vyu's scores are only as good as its seat maps. How I moved from hand-transcribing screenshots to reading layouts exactly, and why the app labels which halls are approximate.",
    tags: ["Vyu", "data", "JavaScript"],
    body: [
      { p: "A seat score means nothing if the seats are in the wrong place. Vyu covers 50 Hyderabad theatres, 54 halls and 26,556 seats, and 45 of those theatres are matched to the seat maps on BookMyShow, the booking site most people here use." },
      { h: "Round 1: screenshots by hand" },
      { p: "The first 8 theatres were transcribed from screenshots of BookMyShow's seat map. I wrote a tiny text format so a row could be copied column by column, keeping the aisles lined up:" },
      { code: "'o' = seat   '.' = empty column   '-' on its own = walkway\nF:4  oooo..oooooooooooooooo..oooo   (row F, first seat numbered 4)" },
      { p: "It works, but it's slow, and it's easy to drop a seat. Every hall goes through a check script that compares the seat count against the source." },
      { h: "Round 2: reading the layout itself" },
      { p: "BookMyShow draws its seat maps on a canvas, and every seat it draws already carries its row letter, its printed number and its price class. So instead of looking at a picture of the map, a small script in my own browser session reads those seat objects for a cinema's screens, picks the biggest, and writes it straight into Vyu's format, including right-to-left numbering and blocks that each start at their own number." },
      { p: "37 theatres were added that way in one batch on 20 November 2026, one hall each. Balcony classes on single screens become a stacked balcony behind the stalls, so the 3D hall and the sightline maths get the height right." },
      { h: "Being honest about the rest" },
      { p: "5 theatres are still approximate reconstructions. Vyu says so in the app, and every published fact it shows (screen width, projector, sound, rating) carries a link to its source. I'd rather show a smaller number I can stand behind than a bigger one I can't." },
    ],
  },
  {
    slug: "sigrun-consent-faults",
    project: "sigrun",
    title: "Sigrun: what if the CPU asked before a program acted?",
    date: "2026-12-04",
    summary: "Why I'm writing a RISC-V kernel from scratch around one idea, consent faults, and what works so far.",
    tags: ["Sigrun", "C", "RISC-V", "operating systems"],
    body: [
      { p: "AI agents are starting to delete files, send messages and call APIs on our behalf. The usual safety net is an \"ask before acting\" prompt, but it lives inside the agent's own app, so the agent has to choose to ask. Sigrun is my attempt to move that question somewhere a program can't skip: the hardware." },
      { h: "The idea: permission works like memory" },
      { p: "Operating systems already freeze programs mid-instruction all the time. When a program touches memory that isn't mapped yet, the CPU traps, the kernel maps the page, and the exact same instruction runs again as if nothing happened. A consent fault is the same trick for permission: nothing is granted up front, and the first time a program touches something new, the CPU traps, Sigrun freezes it and asks you." },
      { code: "⏸  agent \"organizer\" was frozen while trying to:\n     DELETE  downloads/old.zip\n   [allow once]  [allow for this task]  [deny]  [deny + stop agent]" },
      { p: "Because the trap comes from the CPU, it works on unmodified programs. When I looked in November 2026, I couldn't find an OS that pauses programs at the trap level for consent and then resumes them." },
      { h: "What works today" },
      { p: "Sigrun is written in C for 64-bit RISC-V and boots on QEMU's virt machine through OpenSBI. There are no libraries and no OS underneath, so the first milestones are the foundations every kernel needs:" },
      { list: [
        "M0: boot, a serial console driver over memory-mapped I/O, and echoing keys.",
        "M1: kernel printf and panic, and trap handling. Crashes print a readable report, and the `break` command already freezes, reports and resumes, which is the seed of a consent fault.",
        "M2: timer interrupts, a 100-per-second heartbeat that always hands control back to the kernel.",
      ] },
      { h: "What's next" },
      { p: "M3 is a physical memory allocator, and M4 is paging, where the first real consent fault lands: touch an unmapped page, get asked, get mapped, resume. After that come processes, user mode and system calls, so real programs can be frozen until you answer." },
      { p: "Every milestone gets a beginner-friendly lesson in the repo, because I learned RISC-V, OpenSBI and QEMU from scratch for this and want the next person to have it easier." },
    ],
  },
  {
    // DRAFT: needs Harshit's own details before it can go live (hardware, model, what it does).
    slug: "sidekick",
    project: null,
    draft: true,
    title: "SIDEKICK: my own AI sidekick on a mini computer",
    date: "2026-12-04",
    summary: "TODO(Harshit): one line on what SIDEKICK does day to day.",
    tags: ["SIDEKICK", "AI"],
    body: [
      { p: "TODO(Harshit): which mini computer, which model(s), what it can do, what you learned. The only fact on the site so far is that it's your own AI sidekick running on a mini computer." },
    ],
  },
].filter((p) => !p.draft);

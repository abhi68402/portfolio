// ─────────────────────────────────────────────────────────────────────────────
//  ALL SITE CONTENT LIVES HERE.
//  Edit text, links, skills, projects, experience and certifications in this
//  file only. Components read from it, so you never need to touch them.
// ─────────────────────────────────────────────────────────────────────────────

export const profile = {
  name: "Harshit Abhinav",
  firstName: "Harshit",
  lastName: "Abhinav",
  // The hero cycles through these, so the page works for any role you apply to.
  roles: ["AI / ML Engineer", "Deep Learning Builder", "Computer Vision Engineer", "Full Stack Developer", "Systems Tinkerer"],
  tagline: "Computer Science graduate who trains models that see, predict and adapt, and builds the software around them. Now looking for my first full-time role.",
  location: "Hyderabad, India",
  timezone: "Asia/Kolkata",
  education: {
    degree: "B.Tech, Computer Science & Engineering",
    school: "GITAM University",
    year: "2026",
    cgpa: "8.33",
  },
  email: "gompaharshit7@gmail.com",
  links: {
    github: "https://github.com/abhi68402",
    linkedin: "https://www.linkedin.com/in/harshit-abhinav-29ba54232/",
  },
  resume: `${import.meta.env.BASE_URL}resume/Harshit_Abhinav_Resume.pdf`, // file lives in public/resume/
  status: "Graduated 2026 · open to full-time roles",
  // The contact form posts to /api/contact (Resend) first. If that fails and
  // formspreeId is "", it falls back to FormSubmit (free, no signup), whose FIRST
  // message sends an "Activate form" email to the address above.
  // Prefer Formspree as the fallback? Create a free form at formspree.io and paste its ID here.
  formspreeId: "",
};

export const about = {
  lines: [
    "I'm a Computer Science graduate from GITAM University who loves building AI that works outside the notebook.",
    "I'm happiest where an idea meets real people: working out what actually needs solving, then learning whatever it takes to build it.",
    "I do my best work in small teams that move fast, explain things plainly and care about the details.",
    "Off the clock I'm usually rewatching a Jonah Hill or Seth Rogen comedy, and I log everything on Letterboxd.",
  ],
  links: { Letterboxd: "https://letterboxd.com/abhinav47/" },
  hobbies: [
    { icon: "🐕", label: "Befriending every street dog", note: "rain or shine" },
    { icon: "🌌", label: "Star Wars & sci-fi", note: "can quote the original trilogy on demand" },
    { icon: "🎮", label: "Gaming", note: "hence the easter eggs on this site" },
    { icon: "📷", label: "Photography & travel", note: "mostly cities and skies" },
    { icon: "🤖", label: "Building SIDEKICK", note: "my own AI sidekick, running on a mini computer" },
  ],
};

// level: 0–100. Be honest; recruiters respect calibrated numbers.
export const skillGroups = [
  { id: "ai", name: "AI / ML", core: true, level: 84, skills: [
    { name: "TensorFlow / Keras", level: 84 }, { name: "PyTorch", level: 70 }, { name: "Pandas / NumPy", level: 86 },
    { name: "scikit-learn", level: 76 }, { name: "OpenCV", level: 72 },
  ] },
  { id: "dl", name: "Deep learning", core: true, level: 78, skills: [
    { name: "CNNs", level: 80 }, { name: "LSTM / BiLSTM", level: 78 }, { name: "Knowledge distillation", level: 70 }, { name: "Computer vision", level: 74 },
  ] },
  { id: "lang", name: "Languages", level: 85, skills: [
    { name: "Python", level: 90 }, { name: "Java", level: 78 }, { name: "JavaScript", level: 85 }, { name: "SQL", level: 75 }, { name: "C", level: 70 },
  ] },
  { id: "web", name: "Web", level: 82, skills: [
    { name: "HTML / CSS", level: 88 }, { name: "React", level: 82 }, { name: "Tailwind CSS", level: 80 }, { name: "three.js", level: 62 },
    { name: "Node.js", level: 74 }, { name: "Express.js", level: 72 }, { name: "RESTful APIs", level: 74 },
  ] },
  { id: "db", name: "Databases", level: 72, skills: [
    { name: "MongoDB", level: 70 }, { name: "SQL (MySQL)", level: 76 }, { name: "SQLite", level: 72 },
  ] },
  { id: "iot", name: "IoT", level: 70, skills: [
    { name: "ESP32", level: 75 }, { name: "Sensors", level: 72 }, { name: "ThingSpeak", level: 66 },
  ] },
  { id: "tools", name: "Tools", level: 86, skills: [
    { name: "Git", level: 85 }, { name: "GitHub", level: 88 }, { name: "VS Code", level: 90 }, { name: "QEMU", level: 60 }, { name: "Vercel", level: 72 },
  ] },
  { id: "cs", name: "CS fundamentals", level: 80, skills: [
    { name: "Data structures & algorithms", level: 80 }, { name: "OOP", level: 80 },
  ] },
];

// "Strengths" card in the Skills section: how I work on projects and what
// they taught me. Personal skills, in my own words.
export const strengths = [
  { title: "Leading small teams", text: "Split ClearSight across three of us and merged it into one system." },
  { title: "Learning fast, from scratch", text: "Taught myself RISC-V, OpenSBI and QEMU for Sigrun." },
  { title: "Owning it end to end", text: "From wiring a sensor to shipping the dashboard people use." },
  { title: "Patient, methodical debugging", text: "Isolate it, test one idea at a time, even for kernel freezes." },
  { title: "Thinking about the user", text: "Vyu began with a real seat-map frustration, accessible from day one." },
];

// Shown in the Skills section as "Currently learning".
export const learning = ["LLMs & RAG", "Model deployment (MLOps)", "Transformers for vision"];

// The "Graduated and open to work" line at the top of the About section.
export const rightNow = {
  lookingFor: "Full-time roles in AI / ML or software engineering",
};

// The "now building" tile in the hero. Update it whenever you like.
export const nowBuilding = { title: "Sigrun", what: "a RISC-V kernel that makes AI agents ask before they act", progress: 62 };

// "By the numbers" tile in the hero: real figures from the projects.
export const stats = [
  { value: 60, suffix: " FPS", label: "real-time sharpening · ClearSight" },
  { value: 50, suffix: "", label: "cinemas you can sit in, in 3D · Vyu" },
  { value: 2346, suffix: " km²", label: "of real Hyderabad, in pixel art · 8bitHyd" },
  { value: 1, suffix: " OS", label: "kernel written from scratch · Sigrun" },
];

// Short skill names (used in the terminal).
export const gameSkills = ["Python", "React", "Java", "JS", "SQL", "C", "Keras", "PyTorch", "ESP32", "Git", "MongoDB", "Tailwind", "three.js", "Pandas", "Linux"];

export const projectFilters = [
  { id: "all", label: "All" },
  { id: "ai", label: "AI / ML" },
  { id: "web", label: "Web" },
  { id: "iot", label: "IoT" },
  { id: "systems", label: "Systems" },
];

// status: "LIVE" | "SHIPPED" | "R&D"   ·   featured: shown larger at the top
// `result` is the one-line outcome shown in recruiter mode (the single-screen résumé view)
// `photo` is the image name in public/photos (built by `npm run images`). All six are illustrated
// covers; to use a real screenshot instead, see scripts/optimize-images.mjs.
export const projects = [
  {
    id: "vyu",
    result: "50 theatres and 26,556 seats in 3D; about 2,700 visitors in its first 9 days", // one line for recruiter mode
    photo: "proj-vyu",
    note: "live! go try it →", // handwritten margin note on the card
    title: "Vyu",
    subtitle: "See your cinema seat in 3D before you book it",
    category: ["web"],
    status: "LIVE",
    featured: true,
    year: "2026",
    problem: "Booking-site seat maps are grids of squares that hide neck strain, blocked views and balcony overhangs.",
    solution: "A three.js explorer: pick a Hyderabad theatre and seat, then fly into the hall to see that exact view.",
    tech: ["JavaScript", "three.js", "PWA", "Vercel", "WCAG 2.1"],
    github: "https://github.com/abhi68402/vyu",
    demo: "https://www.cinevyu.site/",
    details: [
      "Offline-first PWA rendering 50 Hyderabad theatres (54 halls, 26,556 seats) in 3D; 45 halls mapped to BookMyShow layouts.",
      "A seat-scoring algorithm rates every seat 0 to 100 on viewing angle, distance and sightlines.",
      "Runs fully offline, targets WCAG 2.1 AA, and reached about 2,700 visitors and 3,900 page views in its first 9 days.",
      "Deliberately not a booking app: no showtimes, payments or tickets, just the view.",
    ],
  },
  {
    id: "sigrun",
    result: "Kernel written from scratch in C; boots on QEMU through OpenSBI", // one line for recruiter mode
    photo: "proj-sigrun",
    note: "wrote an OS from scratch!", // handwritten margin note on the card
    title: "Sigrun",
    subtitle: "A RISC-V OS where the CPU asks before anything touches something new",
    category: ["systems"],
    status: "R&D",
    featured: true,
    year: "2026",
    problem: "AI agents and programs act first and ask later, because 'ask before acting' lives inside the app.",
    solution: "A kernel in C for 64-bit RISC-V that traps on first access and freezes the program until you allow it.",
    tech: ["C", "RISC-V", "QEMU", "OpenSBI"],
    github: "https://github.com/abhi68402/sigrun",
    demo: "",
    details: [
      "Written from scratch: no libraries, no OS underneath. Boots on QEMU's virt machine through OpenSBI.",
      "'Consent faults': permission works like memory paging. The first touch of a new resource traps, the kernel freezes the program mid-instruction and resumes the exact same instruction if you allow it.",
      "Works on unmodified programs, because the hardware forces the question, not the app.",
    ],
  },
  {
    id: "nasa-rul",
    result: "BiLSTM predicts remaining engine life with an MAE of 9.77 cycles", // one line for recruiter mode
    photo: "proj-nasa-rul",
    note: "predicts engine failures", // handwritten margin note on the card
    title: "Jet Engine RUL Prediction",
    subtitle: "NASA C-MAPSS predictive maintenance",
    category: ["ai"],
    status: "SHIPPED",
    featured: true,
    year: "2025",
    problem: "Engines get serviced on fixed schedules, either too early (wasted money) or too late (failures).",
    solution: "A BiLSTM model reads multivariate sensor time series and predicts each engine's Remaining Useful Life.",
    tech: ["Python", "TensorFlow / Keras", "BiLSTM", "Pandas"],
    github: "https://github.com/abhi68402/NASA-CMAPSS-RUL-Predictions",
    demo: "",
    details: [
      "Trained on NASA's C-MAPSS FD001 turbofan degradation dataset.",
      "A Python and Pandas pipeline with sliding-window sequences and feature scaling feeds a bidirectional LSTM regressor.",
      "Reaches an MAE of 9.77 cycles on test data; Group K-Fold validation improves generalisation.",
    ],
  },
  {
    id: "hyd-days",
    result: "~51 × 46 km of real OpenStreetMap Hyderabad, 38 hand-drawn landmarks", // one line for recruiter mode
    photo: "proj-hyd-days",
    note: "real OpenStreetMap data", // handwritten margin note on the card
    title: "8bitHyd",
    subtitle: "A living pixel-art city on real map data",
    category: ["web"],
    status: "R&D",
    year: "2026",
    problem: "Maps show where things are, not what a city feels like.",
    solution: "A 2:1 dimetric pixel-art simulation of real Hyderabad geography with traffic, metro and live weather.",
    tech: ["TypeScript", "Canvas 2D", "OpenStreetMap"],
    github: "https://github.com/abhi68402/8bithyd",
    demo: "",
    details: [
      "~51 × 46 km of real OpenStreetMap building footprints streamed as binary tiles.",
      "38 hand-drawn pixel landmarks, from Charminar to Cyber Towers.",
      "Simulated traffic signals, emergency vehicles, the three metro lines, festivals, and real-time weather and air quality.",
    ],
  },
  {
    id: "clearsight",
    result: "Led a team of 3: 1080p at 30–60 FPS, model 95% smaller (38 MB to 1.8 MB)", // one line for recruiter mode
    photo: "proj-clearsight",
    note: "led the team ★", // handwritten margin note on the card
    title: "Project ClearSight",
    subtitle: "Real-time image sharpening via knowledge distillation",
    category: ["ai"],
    status: "SHIPPED",
    year: "2025",
    problem: "Video calls get blurry on weak networks, and good restoration models are too heavy for real time.",
    solution: "Distil a SwinIR teacher into a tiny IMDN student that sharpens frames at 30–60 FPS.",
    tech: ["PyTorch", "SwinIR", "IMDN", "Computer Vision"],
    github: "https://github.com/abhi68402/Team-ClearSight",
    demo: "",
    details: [
      "Intel Unnati Industrial Training project; I led a team of three.",
      "Trained on DIV2K and Unsplash with GPU training: SSIM above 0.90 and a Mean Opinion Score of 4.0/5 or higher.",
      "Real-time 1080p at 30–60 FPS; model size cut from 38 MB to 1.8 MB (95% smaller).",
    ],
  },
  {
    id: "ecobin",
    result: "ESP32 sensors stream bin fill levels to a live campus map", // one line for recruiter mode
    photo: "proj-ecobin",
    note: "real sensors, real campus", // handwritten margin note on the card
    title: "EcoBin Smart Dustbins",
    subtitle: "IoT fill-level monitoring for a whole campus",
    category: ["iot", "web"],
    status: "SHIPPED",
    year: "2024",
    problem: "Bins overflow in some places while trucks visit empty ones in others.",
    solution: "ESP32 + ultrasonic modules stream fill levels to ThingSpeak; a dashboard maps them for smarter pickup routes.",
    tech: ["ESP32", "HC-SR04", "ThingSpeak", "Python", "HTML/JS"],
    github: "https://github.com/abhi68402/EcoBin",
    demo: "",
    details: [
      "Custom sensor module installed inside each bin measures fill level ultrasonically.",
      "Readings go to ThingSpeak in real time; the web dashboard shows every bin on a campus map.",
      "Helps plan collection routes around bins that are actually full.",
    ],
  },
];

export const experience = [
  {
    role: "AI/ML Intern (Team Lead)",
    org: "Intel Unnati Industrial Training Program",
    period: "May 2025 – Jul 2025",
    location: "Remote",
    bullets: [
      "Led a 3-person team building Project ClearSight, a real-time image sharpener that distils a SwinIR teacher into a lightweight IMDN student in PyTorch.",
      "Trained on DIV2K and Unsplash to reach SSIM above 0.90 and a MOS of 4.0/5 or higher.",
      "Optimised for real-time 1080p at 30–60 FPS and cut model size from 38 MB to 1.8 MB (95% smaller).",
    ],
  },
  {
    role: "Software Engineering Intern",
    org: "SmartKnower",
    period: "Oct 2022 – Dec 2022",
    location: "",
    bullets: [
      "Trained a CNN on the MNIST dataset in TensorFlow/Keras, applying data pre-processing to reach 95% accuracy and reduce training errors.",
      "Directed a 5-member team through the deep learning workflow: pre-processing, training, evaluation and tuning.",
    ],
  },
];

// Leave this array empty ([]) to hide the section entirely.
// From the GitHub profile README. Add `year` and a credential `url` when you have them
// (the card hides the year if it's empty and becomes a link if `url` is set).
export const certifications = [
  { name: "AWS Solutions Architect", issuer: "Amazon Web Services", badge: "AWS", focus: "Cloud-native infrastructure and scalable deployment of AI systems", year: "", url: "" },
  { name: "Cisco CCNA", issuer: "Cisco", badge: "CCNA", focus: "Networking, routing, switching and secure connectivity for scalable systems", year: "", url: "" },
  { name: "PwC Launchpad", issuer: "PwC", badge: "PwC", focus: "Salesforce CRM, workflow automation and business process optimization", year: "", url: "" },
  { name: "PepsiCo Job Simulation", issuer: "PepsiCo", badge: "PEP", focus: "Continuous integration and deployment (CI/CD) practices", year: "", url: "" },
];

// Incoming transmissions: real comments other people left on my Reddit posts.
// Copy each comment WORD FOR WORD (typos included) and link the comment itself.
//   quote:     the comment text, exactly as written
//   author:    Reddit username without "u/"
//   subreddit: without "r/"
//   url:       the comment's permalink (… > Share > Copy link on the comment)
//   date:      "YYYY-MM" the comment was posted
//   about:     which project it's about (matches a project title), optional
//   highlight: a phrase copied from the quote to mark with the highlighter, optional
//   upvotes:   the comment's Reddit score; shown when it's 2 or more, optional
// Leave this array empty ([]) to hide the section and its nav link.
export const transmissions = [
  { quote: "Hey...Wow.. That will very very very useful. Thanks", author: "ReallyReallyLuckyGuy", subreddit: "hyderabad", url: "https://www.reddit.com/r/hyderabad/comments/1y1uozt/comment/19syxcaa5jsas/", date: "2026-11", about: "Vyu", highlight: "very very very useful", upvotes: 14 },
  { quote: "This is crazy high effort", author: "Scary_Telephone8337", subreddit: "Visakhapatnam", url: "https://www.reddit.com/r/Visakhapatnam/comments/1xyqyp3/comment/19t0yx49ey7et/", date: "2026-11", about: "Vyu", highlight: "crazy high effort", upvotes: 1 },
  { quote: "Good idea. Particularly in movie mad country like ours.", author: "Spare_Connection_918", subreddit: "hyderabad", url: "https://www.reddit.com/r/hyderabad/comments/1xrivl4/comment/19sczld6cj5ph/", date: "2026-11", about: "Vyu", highlight: "movie mad country", upvotes: 2 },
  { quote: "Wish you add more cities", author: "West-Security6691", subreddit: "hyderabad", url: "https://www.reddit.com/r/hyderabad/comments/1y1uozt/comment/19szcshk3eqyq/", date: "2026-11", about: "Vyu", highlight: "add more cities", upvotes: 6 },
  { quote: "Really good website!", author: "Monitor-Hairy", subreddit: "hyderabad", url: "https://www.reddit.com/r/hyderabad/comments/1y2n1ts/comment/19t4st5q5e5et/", date: "2026-11", about: "Vyu", highlight: "Really good website!", upvotes: 1 },
  { quote: "Dude it's amazing and I really like it", author: "FirmFootball8314", subreddit: "ProgrammingBondha", url: "https://www.reddit.com/r/ProgrammingBondha/comments/1xyg0k7/comment/19ss3i0ma7uwz/", date: "2026-11", about: "Vyu", highlight: "amazing", upvotes: 1 },
];

// Navbar + section order. Each section is a "log entry" in the mission notebook.
// Codes are numbered in order, so a hidden section doesn't leave a gap.
export const sections = [
  { id: "hero", label: "Home", codename: "Mission brief" },
  { id: "about", label: "About", codename: "Crew profile" },
  { id: "skills", label: "Skills", codename: "Toolkit" },
  { id: "projects", label: "Projects", codename: "Missions flown" },
  { id: "transmissions", label: "Signals", codename: "Incoming transmissions", show: transmissions.length > 0 },
  { id: "experience", label: "Experience", codename: "Flight record" },
  { id: "certifications", label: "Certs", codename: "Badges", show: certifications.length > 0 },
  { id: "contact", label: "Contact", codename: "Radio" },
]
  .filter((s) => s.show !== false)
  .map(({ show, ...s }, i) => ({ ...s, code: String(i + 1).padStart(2, "0") }));

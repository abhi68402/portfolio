// ─────────────────────────────────────────────────────────────────────────────
//  ALL SITE CONTENT LIVES HERE.
//  Edit text, links, skills, projects, experience and certifications in this
//  file only. Components read from it, so you never need to touch them.
//  Lines marked  // TODO  are placeholders for you to replace.
// ─────────────────────────────────────────────────────────────────────────────

export const profile = {
  name: "Harshit Abhinav",
  firstName: "Harshit",
  lastName: "Abhinav",
  // The hero cycles through these, so the page works for any role you apply to.
  roles: ["AI / ML Engineer", "Deep Learning Builder", "Computer Vision Engineer", "Full Stack Developer", "Systems Tinkerer"],
  tagline: "I train models that see, predict and adapt, then ship them inside real software: a BiLSTM that forecasts jet-engine failure, a vision model distilled to run at 60 FPS, and the apps around them.",
  location: "India", // TODO: e.g. "Visakhapatnam, IN"
  timezone: "Asia/Kolkata",
  education: {
    degree: "B.Tech, Computer Science & Engineering",
    school: "GITAM University",
    year: "2026",
  },
  email: "gompaharshit7@gmail.com",
  links: {
    github: "https://github.com/abhi68402",
    linkedin: "https://www.linkedin.com/in/harshit-abhinav-29ba54232/",
  },
  resume: "/resume/Harshit_Abhinav_Resume.pdf", // drop your PDF at public/resume/
  status: "Open to full-time roles · 2026",
};

export const about = {
  lines: [
    "I'm a CSE student at GITAM (B.Tech, 8.10 GPA) who builds AI that leaves the notebook and runs in the real world.",
    "As an AI/ML intern at Intel I distilled a SwinIR model into a real-time sharpener, shrinking it from 38 MB to 1.8 MB. I've also predicted jet-engine failures with BiLSTMs and built a campus-wide smart-bin network. Around the models I build the rest: web apps, IoT sensors, even a RISC-V kernel.",
    "I care about models that are fast enough to use, measured honestly, and wrapped in software people actually open.",
    "Right now I'm looking for an AI / ML or software team where I can ship, learn fast and own real problems.",
  ],
  hobbies: [
    { icon: "🐕", label: "Befriending every street dog", note: "rain or shine" },
    { icon: "🌌", label: "Star Wars & sci-fi", note: "can quote the original trilogy on demand" },
    { icon: "🎬", label: "Dune & David Fincher films", note: "Fight Club, Se7en, Zodiac, The Social Network, Gone Girl" },
    { icon: "🎮", label: "Gaming", note: "hence the minigame" },
    { icon: "📷", label: "Photography & travel", note: "mostly cities and skies" },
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
  ] },
  { id: "db", name: "Databases", level: 72, skills: [
    { name: "MongoDB", level: 70 }, { name: "SQL (MySQL)", level: 76 },
  ] },
  { id: "iot", name: "IoT", level: 70, skills: [
    { name: "ESP32", level: 75 }, { name: "Sensors", level: 72 }, { name: "ThingSpeak", level: 66 },
  ] },
  { id: "tools", name: "Tools", level: 86, skills: [
    { name: "Git", level: 85 }, { name: "GitHub", level: 88 }, { name: "VS Code", level: 90 }, { name: "QEMU", level: 60 },
  ] },
];

// Shown in the Skills section as "currently learning". TODO: edit to match what you're actually exploring.
// "Strengths" card in the Skills section: how I work on projects and what
// they taught me. Personal skills, in my own words.
export const strengths = [
  { title: "Leading small teams", text: "Split ClearSight across three of us and merged it into one system." },
  { title: "Learning fast, from scratch", text: "Taught myself RISC-V, OpenSBI and QEMU for Sigrun." },
  { title: "Owning it end to end", text: "From wiring a sensor to shipping the dashboard people use." },
  { title: "Patient, methodical debugging", text: "Isolate it, test one idea at a time, even for kernel freezes." },
  { title: "Thinking about the user", text: "Vyu began with a real seat-map frustration, accessible from day one." },
];

export const learning = ["LLMs & RAG", "Model deployment (MLOps)", "Transformers for vision"];

// Bolt, the tiny robot co-pilot in the corner. Change what it says here.
export const robot = {
  name: "Bolt",
  hello: "Hi! I'm Bolt, Harshit's co-pilot. Click me for tips.",
  // said once per visit when each section comes into view
  lines: {
    about: "That's my engineer. He shares his umbrella with street dogs.",
    skills: "Every skill here comes with receipts. Click one!",
    projects: "Sigrun is a whole operating system. I run on it. (Not really.)",
    experience: "Flight record: where he's been on missions so far.",
    certifications: "Badges earned. Shiny.",
    contact: "Send a message and watch it fly. ✈️",
  },
  tips: [
    "His resume is one click away, top of the page.",
    "Psst: press ` (backtick) for a secret terminal.",
    "Click a skill to see the project that proves it.",
    "Try the Konami code: ↑ ↑ ↓ ↓ ← → ← → B A",
    "Vyu is live. Go pick a cinema seat in 3D!",
    "Pet the dog in the About section. Trust me.",
    "Type 'sudo hire harshit' in the terminal.",
  ],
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
// `photo` is the image name in public/photos (built by `npm run images`): vyu is a real screenshot,
// the rest are generated covers. TODO: swap in your own screenshots (see scripts/optimize-images.mjs).
export const projects = [
  {
    id: "vyu",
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
    tech: ["JavaScript", "three.js", "HTML/CSS", "WCAG 2.1"],
    github: "https://github.com/abhi68402/vyu",
    demo: "https://www.cinevyu.site/",
    details: [
      "Seat-by-seat 3D views for 50 Hyderabad cinemas, built with ES modules and three.js.",
      "Runs fully offline and targets WCAG 2.1 AA accessibility.",
      "Deliberately not a booking app: no showtimes, payments or tickets, just the view.",
    ],
  },
  {
    id: "sigrun",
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
      "Sliding-window sequences, sensor selection and normalisation feed a bidirectional LSTM regressor.",
      "Evaluated with RMSE and the asymmetric NASA scoring function that punishes late predictions harder.", // TODO verify metrics/add numbers
    ],
  },
  {
    id: "hyd-days",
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
      "Teacher–student knowledge distillation keeps most of the teacher's quality at a fraction of the compute.",
      "Targets real-time video conferencing workloads.",
    ],
  },
  {
    id: "ecobin",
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
    role: "AI/ML Intern, Team Lead",
    org: "Intel Corp · Unnati Industrial Training",
    period: "May 2025 – Jul 2025",
    location: "Remote",
    bullets: [
      "Led a 3-person team building a real-time image sharpening model with knowledge distillation (SwinIR → IMDN).",
      "Delivered a lightweight student model aimed at 30–60 FPS for video conferencing, cut from 38 MB to 1.8 MB (SSIM > 0.90).",
    ],
  },
  {
    role: "Software Engineering Intern",
    org: "SmartKnower",
    period: "Oct 2022 – Dec 2022",
    location: "",
    bullets: [
      "Built a CNN on the MNIST dataset, with normalization and categorical encoding, reaching 95% accuracy.",
      "Led a 5-member team, coordinating tasks across project management, communication and cross-functional work.",
    ],
  },
];

// Leave this array empty ([]) to hide the section entirely.
export const certifications = [
  { name: "PwC Launchpad", issuer: "PwC", note: "Salesforce CRM, workflow automation and process optimization.", url: "" },
  { name: "Power BI", issuer: "PwC Switzerland", note: "Data visualization through Power BI dashboards.", url: "" },
  { name: "CCNA", issuer: "Cisco", note: "Networking, routing, switching and secure connectivity for scalable systems.", url: "" },
  { name: "Data Science", issuer: "BCG", note: "Efficient data analysis with Python, including Pandas and NumPy.", url: "" },
];

// Navbar + section order. Each section is a "log entry" in the mission notebook.
export const sections = [
  { id: "hero", code: "01", label: "Home", codename: "Mission brief" },
  { id: "about", code: "02", label: "About", codename: "Crew profile" },
  { id: "skills", code: "03", label: "Skills", codename: "Toolkit" },
  { id: "projects", code: "04", label: "Projects", codename: "Missions flown" },
  { id: "experience", code: "05", label: "Experience", codename: "Flight record" },
  { id: "certifications", code: "06", label: "Certs", codename: "Badges" },
  { id: "contact", code: "07", label: "Contact", codename: "Radio" },
];

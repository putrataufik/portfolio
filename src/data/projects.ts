// Semua isi proyek ada di file ini. Halaman /projects/<slug>/ dibuat otomatis dari data ini.
//
// Screenshot: buat folder src/assets/screenshots/<slug>/ lalu isi dengan file
// yang namanya sama dengan `file` di bawah (png, jpg, atau webp).
// contoh: src/assets/screenshots/oplearning/admin-dashboard.png
// File `cover.png` di folder itu dipakai di kartu beranda.
// Selama file belum ada, yang tampil kotak placeholder.

export type Device = "desktop" | "mobile";
export type Screen = {
  file: string;
  caption: string;
  device: Device;
  group?: string;
};
export type Feature =
  | "tenants"
  | "compare"
  | "steps"
  | "receipt"
  | "api"
  | "dashboard"
  | "workshop";

export type Project = {
  slug: string;
  name: string;
  nameAccent: string; // bagian nama yang diberi warna aksen di halaman detail
  label: string;
  description: string; // teks singkat di kartu beranda
  tags: string[];
  size: "large" | "small";
  color: string; // warna kartu dan latar pembuka
  numberColor: string;
  heroText: string;
  accent: string;
  badges: string[];
  summary: string;
  meta: { label: string; value: string }[];
  links: { label: string; href: string }[];
  devices: Device[];
  showcase: { desktop?: string; mobile?: string[]; url?: string };
  problem: string;
  solution: string;
  chatStyle?: boolean;
  confidential?: boolean; // aplikasi internal: tanpa screenshot, diganti ilustrasi
  groups?: { name: string; note: string }[];
  screens: Screen[];
  feature: Feature;
  hood: { title: string; text: string }[];
  learned: string[];
};

const allProjects: Project[] = [
  {
    slug: "oplearning",
    name: "OpLearning",
    nameAccent: "",
    label: "Own product",
    description:
      "SaaS for online exams and classes. One app serves many tutoring centers, with each one's data isolated in the database.",
    tags: ["NestJS", "Next.js", "PostgreSQL"],
    size: "large",
    color: "#2F5BFF",
    numberColor: "#000000",
    heroText: "#FFFFFF",
    accent: "#111111",
    badges: ["Own product", "In development", "Desktop · Mobile"],
    summary:
      "An online exam and class platform for tutoring centers and course institutions. One app, each institution with its own space.",
    meta: [
      { label: "Role", value: "Software Engineer, UI/UX Design" },
      {
        label: "Backend",
        value: "NestJS, Prisma, PostgreSQL, Redis, Biznet Geo S3",
      },
      { label: "Frontend", value: "Next.js, React, TypeScript, Tailwind CSS" },
      {
        label: "Infrastructure",
        value:
          "Ubuntu VPS Server, Docker, Cloudflare, Github Action, Uptime, Sentry, Caddy",
      },
    ],
    links: [], // contoh: [{ label: 'Visit site ↗', href: 'https://...' }, { label: 'GitHub', href: 'https://github.com/...' }]
    devices: ["desktop", "mobile"],
    showcase: {
      desktop: "admin-dashboard",
      mobile: ["student-exam"],
      url: "oplearning.oplearning.com/dashboard",
    },
    problem:
      "Tutoring centers still run tests on paper or juggle separate tools for classes, questions and scores.",
    solution:
      "One platform where admins manage classes, teachers build exams and students take them on any device.",
    groups: [
      {
        name: "Admin",
        note: "Admins set up the institution: classes, teachers, students and the exam schedule.",
      },
      {
        name: "Teacher",
        note: "Teachers write questions once and reuse them across exams, then review the scores.",
      },
      {
        name: "Student",
        note: "Students join their classes and take exams from a laptop or phone.",
      },
    ],
    screens: [
      {
        group: "Admin",
        device: "desktop",
        file: "admin-dashboard",
        caption: "Dashboard overview",
      },
      {
        group: "Admin",
        device: "desktop",
        file: "admin-classes",
        caption: "Manage classes",
      },
      {
        group: "Admin",
        device: "desktop",
        file: "admin-schedule",
        caption: "Schedule Activity",
      },
      {
        group: "Admin",
        device: "mobile",
        file: "admin-dashboard-m",
        caption: "Dashboard overview",
      },
      {
        group: "Admin",
        device: "mobile",
        file: "admin-classes-m",
        caption: "Manage classes",
      },
      {
        group: "Admin",
        device: "mobile",
        file: "admin-schedule-m",
        caption: "Student list",
      },
      {
        group: "Teacher",
        device: "desktop",
        file: "teacher-questions",
        caption: "Question bank",
      },
      {
        group: "Teacher",
        device: "desktop",
        file: "teacher-create-exam",
        caption: "Create an exam",
      },
      {
        group: "Teacher",
        device: "desktop",
        file: "teacher-results",
        caption: "Exam results",
      },
      {
        group: "Teacher",
        device: "mobile",
        file: "teacher-questions-m",
        caption: "Question bank",
      },
      {
        group: "Teacher",
        device: "mobile",
        file: "teacher-create-exam-m",
        caption: "Create an exam",
      },
      {
        group: "Teacher",
        device: "mobile",
        file: "teacher-results-m",
        caption: "Exam results",
      },
      {
        group: "Student",
        device: "desktop",
        file: "student-classes",
        caption: "My classes",
      },
      {
        group: "Student",
        device: "desktop",
        file: "student-exam-d",
        caption: "Taking an exam",
      },
      {
        group: "Student",
        device: "desktop",
        file: "student-scores",
        caption: "My scores",
      },
      {
        group: "Student",
        device: "mobile",
        file: "student-classes-m",
        caption: "My classes",
      },
      {
        group: "Student",
        device: "mobile",
        file: "student-exam",
        caption: "Taking an exam",
      },
      {
        group: "Student",
        device: "mobile",
        file: "student-scores-m",
        caption: "My scores",
      },
    ],
    feature: "tenants",
    hood: [
      {
        title: "Subdomain routing",
        text: "The app reads the subdomain to know which institution is visiting.",
      },
      {
        title: "Row-Level Security",
        text: "Tenant isolation enforced by PostgreSQL, not only by app code.",
      },
      {
        title: "Argon2id passwords",
        text: "A modern hashing algorithm that is slow to crack by design.",
      },
      {
        title: "Three roles",
        text: "Admin, teacher and student each see only what their role allows.",
      },
    ],
    learned: [
      "Designing for many customers from day one is cheaper than splitting one database later.",
      "Security belongs in more than one layer: app checks, database policies and safe password storage.",
      "Building a real product means thinking about pricing, onboarding and support, not only code.",
    ],
  },
  {
    slug: "chatbot-sop",
    name: "Chatbot SOP",
    nameAccent: "SOP",
    label: "Thesis",
    description:
      "A chatbot that answers from SOP documents using a Recursive Language Model, cutting input tokens by 80% at the same accuracy.",
    tags: ["NestJS", "Angular", "OpenAI"],
    size: "large",
    color: "#111111",
    numberColor: "#BFD0FF",
    heroText: "#EDEAE2",
    accent: "#BFD0FF",
    badges: ["Thesis", "Desktop"],
    summary:
      "A web chatbot that answers questions from SOP documents. My thesis applies a Recursive Language Model to cut token use and cost without losing accuracy.",
    meta: [
      { label: "Role", value: "Software developer, Prompt engineering" },
      { label: "Backend", value: "NestJS, TypeORM, MySQL, JWT" },
      { label: "Frontend", value: "Angular" },
      { label: "AI", value: "OpenAI GPT-5, GPT-5-mini, GPT-5-nano" },
    ],
    links: [
      {
        label: "GitHub · Frontend",
        href: "https://github.com/putrataufik/chatbot-sop",
      },
      {
        label: "GitHub · Backend",
        href: "https://github.com/putrataufik/chatbot-sop-backend",
      },
    ],
    devices: ["desktop"],
    showcase: { desktop: "chat", url: "localhost:4200/chat" },
    problem:
      '"Our SOPs are long and complex. Nobody can find the right step when they need it."',
    solution:
      "Ask me in plain language. I search the SOP step by step and read only the parts that answer your question.",
    chatStyle: true,
    screens: [
      { device: "desktop", file: "dashboard", caption: "Dasboard" },
      {
        device: "desktop",
        file: "chat",
        caption: "Chat with the SOP assistant",
      },
      {
        device: "desktop",
        file: "documents",
        caption: "SOP document management (admin)",
      },
      {
        device: "desktop",
        file: "token-comparison",
        caption: "Token comparison, RLM vs conventional",
      },
    ],
    feature: "compare",
    hood: [
      {
        title: "PDF to tagged text",
        text: "Uploaded SOPs are extracted into structured text with tags like [STEP] and [INFO].",
      },
      {
        title: "REPL environment",
        text: "The Root LM explores the document with code, then calls FINAL() with the answer.",
      },
      {
        title: "Three model tiers",
        text: "GPT-5 plans, GPT-5-mini reads fragments, GPT-5-nano sorts small talk from real questions.",
      },
      {
        title: "Paired token logs",
        text: "Every question runs both methods in parallel and logs tokens, cost and time for each.",
      },
    ],
    learned: [
      "An AI feature is only as good as its measurement. Logging both methods on the same question made the comparison fair.",
      "Every optimization has a price: RLM was about 78% cheaper but 5.45 times slower, so the right choice depends on the use case.",
      "Results have a scope. With a 70-page document the conventional method was still accurate; larger documents are the next test.",
    ],
  },
  {
    slug: "petguardian",
    name: "PetGuardian",
    nameAccent: "Guardian",
    label: "4th semester",
    description:
      "Detects pet skin diseases from a photo and gives AI care advice.",
    tags: ["Express", "Gemini", "React"],
    size: "small",
    color: "#BFD0FF",
    numberColor: "#111111",
    heroText: "#111111",
    accent: "#ff528b",
    badges: ["4th semester", "Team project", "PWA APP"],
    summary:
      "A pet care app that checks skin problems from a photo and explains what to do next.",
    meta: [
      { label: "Role", value: "Backend and Frontend" },
      { label: "Backend", value: "Express, Firestore, Cloudinary" },
      { label: "App and AI", value: "React PWA, Roboflow, Gemini" },
    ],
    links: [
      {
        label: "GitHub · Frontend",
        href: "https://github.com/putrataufik/petguardian",
      },
      {
        label: "GitHub · Backend",
        href: "https://github.com/putrataufik/backend-petguardian",
      },
    ],
    devices: ["mobile"],
    showcase: { mobile: ["home", "skin-result", "pet-profile"] },
    problem:
      "Pet owners often can't tell whether a skin problem is serious until it gets worse.",
    solution:
      "Snap a photo, get the likely condition and first care steps, then decide whether to visit a vet.",
    screens: [
      { device: "mobile", file: "home", caption: "Home" },
      { device: "mobile", file: "schedule", caption: "Add a scedule" },
      { device: "mobile", file: "skin-result", caption: "Skin check result" },
      { device: "mobile", file: "pet-profile", caption: "Add a pet rofile" },
    ],
    feature: "steps",
    hood: [
      {
        title: "Installable PWA",
        text: "Add it to the home screen and it opens full screen, like a native app.",
      },
      {
        title: "Two AI models",
        text: "A vision model spots the condition, a language model explains it.",
      },
      {
        title: "AI fallback",
        text: "When the main model is busy, the app switches to a lighter one instead of failing.",
      },
      {
        title: "Cloud images",
        text: "Pet photos are stored and resized on Cloudinary.",
      },
    ],
    learned: [
      "Chaining two AI services needs clean data between them: the label from one is the prompt for the next.",
      "External APIs change and go down. Timeouts and fallbacks keep the app usable.",
      "Working in a team taught me to agree on API contracts before writing code.",
    ],
  },
  {
    slug: "catat-uangku",
    name: "Catat Uangku",
    nameAccent: "Uangku",
    label: "5th semester",
    description: "Track expenses by snapping a receipt or just speaking.",
    tags: ["Express", "MongoDB", "Flutter"],
    size: "small",
    color: "#F7F5EF",
    numberColor: "#111111",
    heroText: "#111111",
    accent: "#2F5BFF",
    badges: ["5th semester", "Mobile"],
    summary:
      "An expense tracker where you snap a receipt or simply say what you spent.",
    meta: [
      { label: "Role", value: "Software Developer" },
      { label: "Frontend", value: "Flutter" },
      { label: "Backend", value: "Express, MongoDB, Docker" },
      { label: "AI", value: "Gemini" },
    ],
    links: [{ label: 'GitHub · Backend', href: 'https://github.com/putrataufik/be-catat-uangku' }],
    devices: ["mobile"],
    showcase: { mobile: ["home", "scan", "voice"] },
    problem:
      "Writing down every expense is tedious, so most people give up after a week.",
    solution:
      "Take a photo of the receipt or just say it out loud. The app fills in the transaction for you.",
    screens: [
      { device: "mobile", file: "home", caption: "Home and balance" },
      { device: "mobile", file: "scan", caption: "Scan a receipt" },
      { device: "mobile", file: "voice", caption: "Voice Note" },
      { device: "mobile", file: "history", caption: "Transaction history" },
    ],
    feature: "receipt",
    hood: [
      {
        title: "Receipt reading",
        text: "Gemini reads the photo and returns structured data, not free text.",
      },
      {
        title: "Voice input",
        text: "A spoken sentence becomes an amount, a category and a note.",
      },
      {
        title: "Budgets",
        text: "Set a limit per category and see how much is left this month.",
      },
      {
        title: "Automated deploy",
        text: "Docker and GitHub Actions ship every change to the server.",
      },
    ],
    learned: [
      "Asking an AI for a fixed JSON shape makes its answers safe to save in a database.",
      "The less typing a habit needs, the longer people keep it.",
      "A CI/CD pipeline turns deploying from a risky chore into a routine push.",
    ],
  },
  {
    slug: "ucm-portal",
    name: "UCM Portal",
    nameAccent: "Portal",
    label: "2nd semester",
    description:
      "REST API for a campus portal where student organizations publish activities, now documented with Swagger.",
    tags: ["Spring Boot", "MySQL", "Swagger"],
    size: "small",
    color: "#111111",
    numberColor: "#000000",
    heroText: "#EDEAE2",
    accent: "#ff751f",
    badges: ["2nd semester", "Team project", "Desktop"],
    summary:
      "A campus portal where student organizations publish their activities, admins approve them and students find what to join.",
    meta: [
      { label: "Role", value: "Backend developer" },
      { label: "Backend", value: "Java, Spring Boot, MySQL" },
      { label: "Frontend (team)", value: "HTML, CSS, jQuery" },
    ],
    links: [{ label: 'GitHub · Backend', href: 'https://github.com/putrataufik/backendUcmPortal' }],
    devices: ["desktop"],
    showcase: { desktop: "admin-review", url: "UCM Portal · admin" },
    problem:
      "Student activities were announced in scattered posts, so students missed them and admins had no single place to approve them.",
    solution:
      "One API behind the portal: organizations submit a form, admins accept or reject it, students see only accepted activities.",
    screens: [
      {
        device: "desktop",
        file: "home",
        caption: "Home with accepted activities",
      },
      {
        device: "desktop",
        file: "admin-review",
        caption: "Admin Approval Page",
      },
      { device: "desktop", file: "submit", caption: "Submit an activity form" },
      { device: "desktop", file: "swagger", caption: "API docs in Swagger" },
    ],
    feature: "api",
    hood: [
      {
        title: "Layered structure",
        text: "Controllers, services and repositories each have one job.",
      },
      {
        title: "BCrypt passwords",
        text: "Passwords are hashed before they reach the database.",
      },
      {
        title: "File uploads",
        text: "Organizations upload their logo together with the form.",
      },
      {
        title: "Swagger docs",
        text: "Every endpoint can be read and tried in the browser.",
      },
    ],
    learned: [
      "My first REST API taught me how a frontend and a backend agree on requests and responses.",
      "DTOs keep the API clean: send only the fields a screen needs, never the whole table.",
      "Good API docs save a team more time than any other single thing.",
    ],
  },
  {
    slug: "galesong-dashboard",
    name: "Galesong Dashboard",
    nameAccent: "Dashboard",
    label: "Internship · Freelance",
    description:
      "Sales and after-sales dashboards for company directors, filtered by date, company and branch.",
    tags: ["Angular", "Angular Material", "Chart.js"],
    size: "large",
    color: "#C8F03C",
    numberColor: "#111111",
    heroText: "#111111",
    accent: "#2F5BFF",
    badges: ["Internship · Freelance", "Jul 2025 – Mar 2026", "Desktop"],
    summary:
      "An internal dashboard for the directors of PT Sinar Galesong Pratama, showing sales and after-sales performance across companies and branches.",
    meta: [
      { label: "Role", value: "Frontend Developer" },
      {
        label: "Frontend",
        value: "Angular, TypeScript, Angular Material, Chart.js",
      },
      { label: "Tools", value: "GitHub, FileZilla, WinSCP" },
    ],
    links: [],
    devices: ["desktop"],
    showcase: { url: "Galesong Dashboard · internal" },
    problem:
      "Directors needed one place to follow sales and after-sales performance across several companies and branches.",
    solution:
      "A director-only dashboard where every chart follows the same filters: date range, company and branch.",
    confidential: true,
    screens: [],
    feature: "dashboard",
    hood: [
      {
        title: "Role-based access",
        text: "Only the director role can open the dashboards. Other roles never reach the data.",
      },
      {
        title: "Linked filters",
        text: "Date range, company and branch filters update every card and chart at once.",
      },
      {
        title: "Chart.js charts",
        text: "Monthly trends and comparisons drawn with Chart.js.",
      },
      {
        title: "Angular Material",
        text: "Consistent tables, selects and date pickers built on Angular Material.",
      },
    ],
    learned: [
      "Working on a real company product taught me to build for daily users, not for a grade.",
      "A dashboard is only useful when its filters behave the same everywhere on the page.",
      "Being asked to continue as a freelancer after the internship showed me that reliable work earns trust.",
    ],
  },
  {
    slug: "vehicle-service-app",
    name: "Vehicle Service App",
    nameAccent: "Service App",
    label: "Internship · Freelance",
    description:
      "A workshop management app covering every role in a car service, from booking to payment and spare parts.",
    tags: ["Angular", "Angular Material", "TypeScript"],
    size: "large",
    color: "#FFD166",
    numberColor: "#111111",
    heroText: "#111111",
    accent: "#2F5BFF",
    badges: ["Internship · Freelance", "Jul 2025 – Mar 2026", "Desktop · TV"],
    summary:
      "An internal workshop management app for PT Sinar Galesong Pratama. Each role in a vehicle service has its own module, from the service advisor to the cashier.",
    meta: [
      { label: "Role", value: "Frontend Developer" },
      { label: "Frontend", value: "Angular, TypeScript, Angular Material" },
      { label: "Tools", value: "GitHub, FileZilla, WinSCP" },
    ],
    links: [],
    devices: ["desktop"],
    showcase: { url: "Vehicle Service App · internal" },
    problem:
      "A car service involves advisors, foremen, mechanics, parts staff and cashiers, and each of them needs to see the same work order.",
    solution:
      "One app with a module per role, so a work order moves from booking to payment without paper.",
    confidential: true,
    screens: [],
    feature: "workshop",
    hood: [
      {
        title: "Foreman kanban",
        text: "Work orders move across a board as they are assigned, worked on and checked.",
      },
      {
        title: "Waiting-room TV",
        text: "A large-screen page that shows customers the live status of their vehicle.",
      },
      {
        title: "KPI checklist",
        text: "Mechanics tick off each task in the work order, which also feeds their KPI.",
      },
      {
        title: "Parts and stock",
        text: "Part requests, purchasing, transfers, stock management and stock opname.",
      },
    ],
    learned: [
      "Big apps are easier to build when each user role becomes its own module.",
      "Designing for a TV across the room is very different from designing for a laptop.",
      "Talking with the people who use the app every day shaped the screens more than any spec.",
    ],
  },
];

// Urutan tampil di beranda dan nomor 01, 02, ... di halaman detail.
// Ubah urutan cukup dengan menukar slug di daftar ini.
const order = [
  "oplearning",
  "galesong-dashboard",
  "vehicle-service-app",
  "chatbot-sop",
  "petguardian",
  "catat-uangku",
  "ucm-portal",
];

export const projects: Project[] = [
  ...order.map((slug) => allProjects.find((p) => p.slug === slug)).filter((p): p is Project => !!p),
  ...allProjects.filter((p) => !order.includes(p.slug)),
];

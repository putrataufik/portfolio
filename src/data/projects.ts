// Semua isi proyek ada di file ini. Halaman /projects/<slug>/ dibuat otomatis dari data ini.
//
// Screenshot: buat folder src/assets/screenshots/<slug>/ lalu isi dengan file
// yang namanya sama dengan `file` di bawah (png, jpg, atau webp).
// contoh: src/assets/screenshots/oplearning/admin-dashboard.png
// File `cover.png` di folder itu dipakai di kartu beranda.
// Selama file belum ada, yang tampil kotak placeholder.

export type Device = 'desktop' | 'mobile';
export type Screen = { file: string; caption: string; device: Device; group?: string };
export type Feature = 'tenants' | 'compare' | 'steps' | 'receipt' | 'api';

export type Project = {
  slug: string;
  name: string;
  nameAccent: string; // bagian nama yang diberi warna aksen di halaman detail
  label: string;
  description: string; // teks singkat di kartu beranda
  tags: string[];
  size: 'large' | 'small';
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
  groups?: { name: string; note: string }[];
  screens: Screen[];
  feature: Feature;
  hood: { title: string; text: string }[];
  learned: string[];
};

export const projects: Project[] = [
  {
    slug: 'oplearning',
    name: 'OpLearning',
    nameAccent: '',
    label: 'Own product',
    description: "SaaS for online exams and classes. One app serves many tutoring centers, with each one's data isolated in the database.",
    tags: ['NestJS', 'Next.js', 'PostgreSQL'],
    size: 'large',
    color: '#2F5BFF',
    numberColor: '#000000',
    heroText: '#FFFFFF',
    accent: '#111111',
    badges: ['Own product', 'In development', 'Desktop · Mobile'],
    summary: 'An online exam and class platform for tutoring centers and course institutions. One app, each institution with its own space.',
    meta: [
      { label: 'Role', value: 'Software Engineer, UI/UX Design' },
      { label: 'Backend', value: 'NestJS, Prisma, PostgreSQL, Redis, Biznet Geo S3' },
      { label: 'Frontend', value: 'Next.js, React, TypeScript, Tailwind CSS' },
      { label: 'Infrastructure', value: 'Ubuntu VPS Server, Docker, Cloudflare, Github Action, Uptime, Sentry, Caddy' },
    ],
    links: [], // contoh: [{ label: 'Visit site ↗', href: 'https://...' }, { label: 'GitHub', href: 'https://github.com/...' }]
    devices: ['desktop', 'mobile'],
    showcase: { desktop: 'admin-dashboard', mobile: ['student-exam'], url: 'oplearning.oplearning.com/dashboard' },
    problem: 'Tutoring centers still run tests on paper or juggle separate tools for classes, questions and scores.',
    solution: 'One platform where admins manage classes, teachers build exams and students take them on any device.',
    groups: [
      { name: 'Admin', note: 'Admins set up the institution: classes, teachers, students and the exam schedule.' },
      { name: 'Teacher', note: 'Teachers write questions once and reuse them across exams, then review the scores.' },
      { name: 'Student', note: 'Students join their classes and take exams from a laptop or phone.' },
    ],
    screens: [
      { group: 'Admin', device: 'desktop', file: 'admin-dashboard', caption: 'Dashboard overview' },
      { group: 'Admin', device: 'desktop', file: 'admin-classes', caption: 'Manage classes' },
      { group: 'Admin', device: 'desktop', file: 'admin-schedule', caption: 'Schedule Activity' },
      { group: 'Admin', device: 'mobile', file: 'admin-dashboard-m', caption: 'Dashboard overview' },
      { group: 'Admin', device: 'mobile', file: 'admin-classes-m', caption: 'Manage classes' },
      { group: 'Admin', device: 'mobile', file: 'admin-schedule-m', caption: 'Student list' },
      { group: 'Teacher', device: 'desktop', file: 'teacher-questions', caption: 'Question bank' },
      { group: 'Teacher', device: 'desktop', file: 'teacher-create-exam', caption: 'Create an exam' },
      { group: 'Teacher', device: 'desktop', file: 'teacher-results', caption: 'Exam results' },
      { group: 'Teacher', device: 'mobile', file: 'teacher-questions-m', caption: 'Question bank' },
      { group: 'Teacher', device: 'mobile', file: 'teacher-create-exam-m', caption: 'Create an exam' },
      { group: 'Teacher', device: 'mobile', file: 'teacher-results-m', caption: 'Exam results' },
      { group: 'Student', device: 'desktop', file: 'student-classes', caption: 'My classes' },
      { group: 'Student', device: 'desktop', file: 'student-exam-d', caption: 'Taking an exam' },
      { group: 'Student', device: 'desktop', file: 'student-scores', caption: 'My scores' },
      { group: 'Student', device: 'mobile', file: 'student-classes-m', caption: 'My classes' },
      { group: 'Student', device: 'mobile', file: 'student-exam', caption: 'Taking an exam' },
      { group: 'Student', device: 'mobile', file: 'student-scores-m', caption: 'My scores' },
    ],
    feature: 'tenants',
    hood: [
      { title: 'Subdomain routing', text: 'The app reads the subdomain to know which institution is visiting.' },
      { title: 'Row-Level Security', text: 'Tenant isolation enforced by PostgreSQL, not only by app code.' },
      { title: 'Argon2id passwords', text: 'A modern hashing algorithm that is slow to crack by design.' },
      { title: 'Three roles', text: 'Admin, teacher and student each see only what their role allows.' },
    ],
    learned: [
      'Designing for many customers from day one is cheaper than splitting one database later.',
      'Security belongs in more than one layer: app checks, database policies and safe password storage.',
      'Building a real product means thinking about pricing, onboarding and support, not only code.',
    ],
  },
  {
    slug: 'chatbot-sop',
    name: 'Chatbot SOP',
    nameAccent: 'SOP',
    label: 'Thesis',
    description: 'A chatbot that answers from SOP documents, comparing the RLM method with a conventional approach.',
    tags: ['NestJS', 'OpenAI', 'Angular'],
    size: 'large',
    color: '#111111',
    numberColor: '#000000',
    heroText: '#EDEAE2',
    accent: '#BFD0FF',
    badges: ['Thesis', 'Desktop'],
    summary: 'An assistant that answers questions from company SOP documents, and my thesis on making those answers cheaper to produce.',
    meta: [
      { label: 'Role', value: 'Research, backend, frontend' },
      { label: 'Backend', value: 'NestJS, TypeORM, MySQL, JWT' },
      { label: 'Frontend and AI', value: 'Angular, OpenAI' },
    ],
    links: [],
    devices: ['desktop'],
    showcase: { desktop: 'chat', url: 'localhost:4200/chat' },
    problem: '"Our SOPs are long and spread across files. Nobody can find the answer when they need it."',
    solution: 'So ask me in plain language. I read the SOP documents and answer with the source, so you can check it.',
    chatStyle: true,
    screens: [
      { device: 'desktop', file: 'dashboard', caption: 'Dashboard' },
      { device: 'desktop', file: 'chat', caption: 'Chat with SOP sources' },
      { device: 'desktop', file: 'documents', caption: 'SOP document library' },
      { device: 'desktop', file: 'swagger', caption: 'API docs in Swagger' },
    ],
    feature: 'compare',
    hood: [
      { title: 'Reads PDF and DOCX', text: 'SOP files are extracted to text before the model uses them.' },
      { title: 'RLM engine', text: 'Splits a question, answers each part, then combines the result.' },
      { title: 'Token logging', text: 'Every answer stores its token count and cost for the comparison.' },
      { title: 'JWT and roles', text: 'Users sign in, and each role only reaches what it is allowed to.' },
    ],
    learned: [
      'An AI feature is only as good as its measurement. Logging tokens made the comparison honest.',
      'Research and engineering need each other: the app produced the data the thesis needed.',
      'Showing the source of an answer builds more trust than a confident answer alone.',
    ],
  },
  {
    slug: 'petguardian',
    name: 'PetGuardian',
    nameAccent: 'Guardian',
    label: '4th semester',
    description: 'Detects pet skin diseases from a photo and gives AI care advice.',
    tags: ['Express', 'Gemini', 'React'],
    size: 'small',
    color: '#BFD0FF',
    numberColor: '#111111',
    heroText: '#111111',
    accent: '#ff528b',
    badges: ['4th semester', 'Team project', 'PWA APP'],
    summary: 'A pet care app that checks skin problems from a photo and explains what to do next.',
    meta: [
      { label: 'Role', value: 'Backend and Frontend' },
      { label: 'Backend', value: 'Express, Firestore, Cloudinary' },
      { label: 'App and AI', value: 'React PWA, Roboflow, Gemini' },
    ],
    links: [],
    devices: ['mobile'],
    showcase: { mobile: ['home', 'skin-result', 'pet-profile'] },
    problem: "Pet owners often can't tell whether a skin problem is serious until it gets worse.",
    solution: 'Snap a photo, get the likely condition and first care steps, then decide whether to visit a vet.',
    screens: [
      { device: 'mobile', file: 'home', caption: 'Home' },
      { device: 'mobile', file: 'schedule', caption: 'Add a scedule' },
      { device: 'mobile', file: 'skin-result', caption: 'Skin check result' },
      { device: 'mobile', file: 'pet-profile', caption: 'Add a pet rofile' },
    ],
    feature: 'steps',
    hood: [
      { title: 'Installable PWA', text: 'Add it to the home screen and it opens full screen, like a native app.' },
      { title: 'Two AI models', text: 'A vision model spots the condition, a language model explains it.' },
      { title: 'AI fallback', text: 'When the main model is busy, the app switches to a lighter one instead of failing.' },
      { title: 'Cloud images', text: 'Pet photos are stored and resized on Cloudinary.' },
    ],
    learned: [
      'Chaining two AI services needs clean data between them: the label from one is the prompt for the next.',
      'External APIs change and go down. Timeouts and fallbacks keep the app usable.',
      'Working in a team taught me to agree on API contracts before writing code.',
    ],
  },
  {
    slug: 'catat-uangku',
    name: 'Catat Uangku',
    nameAccent: 'Uangku',
    label: '5th semester',
    description: 'Track expenses by snapping a receipt or just speaking.',
    tags: ['Express', 'MongoDB', 'Flutter'],
    size: 'small',
    color: '#F7F5EF',
    numberColor: '#111111',
    heroText: '#111111',
    accent: '#2F5BFF',
    badges: ['5th semester', 'Mobile'],
    summary: 'An expense tracker where you snap a receipt or simply say what you spent.',
    meta: [
      { label: 'Role', value: '[Your role]' },
      { label: 'Backend', value: 'Express, MongoDB, Docker' },
      { label: 'App and AI', value: 'Flutter, Gemini' },
    ],
    links: [],
    devices: ['mobile'],
    showcase: { mobile: ['home', 'scan', 'voice'] },
    problem: 'Writing down every expense is tedious, so most people give up after a week.',
    solution: 'Take a photo of the receipt or just say it out loud. The app fills in the transaction for you.',
    screens: [
      { device: 'mobile', file: 'home', caption: 'Home and balance' },
      { device: 'mobile', file: 'scan', caption: 'Scan a receipt' },
      { device: 'mobile', file: 'voice', caption: 'Voice Note' },
      { device: 'mobile', file: 'history', caption: 'Transaction history' },
    ],
    feature: 'receipt',
    hood: [
      { title: 'Receipt reading', text: 'Gemini reads the photo and returns structured data, not free text.' },
      { title: 'Voice input', text: 'A spoken sentence becomes an amount, a category and a note.' },
      { title: 'Budgets', text: 'Set a limit per category and see how much is left this month.' },
      { title: 'Automated deploy', text: 'Docker and GitHub Actions ship every change to the server.' },
    ],
    learned: [
      'Asking an AI for a fixed JSON shape makes its answers safe to save in a database.',
      'The less typing a habit needs, the longer people keep it.',
      'A CI/CD pipeline turns deploying from a risky chore into a routine push.',
    ],
  },
  {
    slug: 'ucm-portal',
    name: 'UCM Portal',
    nameAccent: 'Portal',
    label: '2nd semester',
    description: 'REST API for a campus portal where student organizations publish activities, now documented with Swagger.',
    tags: ['Spring Boot', 'MySQL', 'Swagger'],
    size: 'small',
    color: '#111111',
    numberColor: '#000000',
    heroText: '#EDEAE2',
    accent: '#ff751f',
    badges: ['2nd semester', 'Team project', 'Desktop'],
    summary: 'A campus portal where student organizations publish their activities, admins approve them and students find what to join.',
    meta: [
      { label: 'Role', value: 'Backend developer, REST API' },
      { label: 'Backend', value: 'Java, Spring Boot, MySQL' },
      { label: 'Frontend (team)', value: 'HTML, CSS, jQuery' },
    ],
    links: [],
    devices: ['desktop'],
    showcase: { desktop: 'admin-review', url: 'UCM Portal · admin' },
    problem: 'Student activities were announced in scattered posts, so students missed them and admins had no single place to approve them.',
    solution: 'One API behind the portal: organizations submit a form, admins accept or reject it, students see only accepted activities.',
    screens: [
      { device: 'desktop', file: 'home', caption: 'Home with accepted activities' },
      { device: 'desktop', file: 'admin-review', caption: 'Admin Approval Page' },
      { device: 'desktop', file: 'submit', caption: 'Submit an activity form' },
      { device: 'desktop', file: 'swagger', caption: 'API docs in Swagger' },
    ],
    feature: 'api',
    hood: [
      { title: 'Layered structure', text: 'Controllers, services and repositories each have one job.' },
      { title: 'BCrypt passwords', text: 'Passwords are hashed before they reach the database.' },
      { title: 'File uploads', text: 'Organizations upload their logo together with the form.' },
      { title: 'Swagger docs', text: 'Every endpoint can be read and tried in the browser.' },
    ],
    learned: [
      'My first REST API taught me how a frontend and a backend agree on requests and responses.',
      'DTOs keep the API clean: send only the fields a screen needs, never the whole table.',
      'Good API docs save a team more time than any other single thing.',
    ],
  },
];

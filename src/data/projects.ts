// Semua isi proyek ada di file ini. Halaman /projects/<slug>/ (English) dan
// /id/projects/<slug>/ (Bahasa Indonesia) dibuat otomatis dari data ini.
//
// DUA BAHASA: kalimat ditulis { en: '...', id: '...' }. Teks biasa ('...') berarti
// sama untuk kedua bahasa, misalnya nama teknologi atau istilah seperti "Frontend".
// Istilah teknis tetap bahasa Inggris di versi Indonesia.
//
// Screenshot: buat folder src/assets/screenshots/<slug>/ lalu isi dengan file
// yang namanya sama dengan `file` di bawah (png, jpg, atau webp).
// contoh: src/assets/screenshots/oplearning/admin-dashboard.png
// File `cover.png` di folder itu dipakai di kartu beranda.
// Selama file belum ada, yang tampil kotak placeholder.
import { pick, type Lang, type Localized } from '../i18n';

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
};

const allProjects: Localized<Project>[] = [
  {
    slug: "oplearning",
    name: "OpLearning",
    nameAccent: "",
    label: "Own product",
    description: {
      en: "SaaS for online exams and classes. One app serves many tutoring centers, with each one's data isolated in the database.",
      id: "SaaS ujian dan kelas online. Satu aplikasi dipakai banyak lembaga bimbel, dan data tiap lembaga dipisah langsung di database.",
    },
    tags: ["NestJS", "Next.js", "PostgreSQL"],
    size: "large",
    color: "#2F5BFF",
    numberColor: "#000000",
    heroText: "#FFFFFF",
    accent: "#111111",
    badges: ["Own product", { en: "In development", id: "Dalam pengembangan" }, "Desktop · Mobile"],
    summary: {
      en: "An online exam and class platform for tutoring centers and course institutions. One app, each institution with its own space.",
      id: "Platform ujian dan kelas online untuk bimbel dan lembaga kursus. Aplikasinya satu, tapi tiap lembaga punya ruangnya sendiri.",
    },
    meta: [
      { label: { en: "Role", id: "Peran" }, value: "Software Engineer, UI/UX Design" },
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
    problem: {
      en: "Tutoring centers still run tests on paper or juggle separate tools for classes, questions and scores.",
      id: "Banyak bimbel masih ujian pakai kertas, atau memakai aplikasi yang berbeda-beda untuk kelas, soal, dan nilai.",
    },
    solution: {
      en: "One platform where admins manage classes, teachers build exams and students take them on any device.",
      id: "Semuanya ada di satu tempat. Admin mengatur kelas, guru menyusun ujian, dan siswa mengerjakannya dari HP atau laptop.",
    },
    groups: [
      {
        name: "Admin",
        note: {
          en: "Admins set up the institution: classes, teachers, students and the exam schedule.",
          id: "Admin menyiapkan kebutuhan lembaga: kelas, guru, siswa, dan jadwal ujian.",
        },
      },
      {
        name: { en: "Teacher", id: "Guru" },
        note: {
          en: "Teachers write questions once and reuse them across exams, then review the scores.",
          id: "Guru cukup membuat soal sekali, lalu bisa memakainya lagi di ujian lain. Nilai siswa juga dicek dari sini.",
        },
      },
      {
        name: { en: "Student", id: "Siswa" },
        note: {
          en: "Students join their classes and take exams from a laptop or phone.",
          id: "Siswa masuk ke kelasnya dan ikut ujian dari laptop atau HP.",
        },
      },
    ],
    screens: [
      { group: "Admin", device: "desktop", file: "admin-dashboard", caption: { en: "Dashboard overview", id: "Ringkasan dashboard" } },
      { group: "Admin", device: "desktop", file: "admin-classes", caption: { en: "Manage classes", id: "Kelola kelas" } },
      { group: "Admin", device: "desktop", file: "admin-schedule", caption: { en: "Schedule activity", id: "Jadwal kegiatan" } },
      { group: "Admin", device: "mobile", file: "admin-dashboard-m", caption: { en: "Dashboard overview", id: "Ringkasan dashboard" } },
      { group: "Admin", device: "mobile", file: "admin-classes-m", caption: { en: "Manage classes", id: "Kelola kelas" } },
      { group: "Admin", device: "mobile", file: "admin-schedule-m", caption: { en: "Student list", id: "Daftar siswa" } },
      { group: { en: "Teacher", id: "Guru" }, device: "desktop", file: "teacher-questions", caption: { en: "Question bank", id: "Bank soal" } },
      { group: { en: "Teacher", id: "Guru" }, device: "desktop", file: "teacher-create-exam", caption: { en: "Create an exam", id: "Buat ujian" } },
      { group: { en: "Teacher", id: "Guru" }, device: "desktop", file: "teacher-results", caption: { en: "Exam results", id: "Hasil ujian" } },
      { group: { en: "Teacher", id: "Guru" }, device: "mobile", file: "teacher-questions-m", caption: { en: "Question bank", id: "Bank soal" } },
      { group: { en: "Teacher", id: "Guru" }, device: "mobile", file: "teacher-create-exam-m", caption: { en: "Create an exam", id: "Buat ujian" } },
      { group: { en: "Teacher", id: "Guru" }, device: "mobile", file: "teacher-results-m", caption: { en: "Exam results", id: "Hasil ujian" } },
      { group: { en: "Student", id: "Siswa" }, device: "desktop", file: "student-classes", caption: { en: "My classes", id: "Kelas saya" } },
      { group: { en: "Student", id: "Siswa" }, device: "desktop", file: "student-exam-d", caption: { en: "Taking an exam", id: "Mengerjakan ujian" } },
      { group: { en: "Student", id: "Siswa" }, device: "desktop", file: "student-scores", caption: { en: "My scores", id: "Nilai saya" } },
      { group: { en: "Student", id: "Siswa" }, device: "mobile", file: "student-classes-m", caption: { en: "My classes", id: "Kelas saya" } },
      { group: { en: "Student", id: "Siswa" }, device: "mobile", file: "student-exam", caption: { en: "Taking an exam", id: "Mengerjakan ujian" } },
      { group: { en: "Student", id: "Siswa" }, device: "mobile", file: "student-scores-m", caption: { en: "My scores", id: "Nilai saya" } },
    ],
    feature: "tenants",
    hood: [
      {
        title: "Subdomain routing",
        text: {
          en: "The app reads the subdomain to know which institution is visiting.",
          id: "Dari subdomain, aplikasi tahu lembaga mana yang sedang dibuka.",
        },
      },
      {
        title: "Row-Level Security",
        text: {
          en: "Tenant isolation enforced by PostgreSQL, not only by app code.",
          id: "Pemisahan data antarlembaga dijaga langsung oleh PostgreSQL, bukan cuma lewat kode aplikasi.",
        },
      },
      {
        title: { en: "Argon2id passwords", id: "Password Argon2id" },
        text: {
          en: "A modern hashing algorithm that is slow to crack by design.",
          id: "Algoritma hashing modern yang sengaja dibuat lambat supaya sulit dibobol.",
        },
      },
      {
        title: { en: "Three roles", id: "Tiga role" },
        text: {
          en: "Admin, teacher and student each see only what their role allows.",
          id: "Admin, guru, dan siswa hanya bisa melihat bagian yang memang jadi haknya.",
        },
      },
    ],
  },
  {
    slug: "chatbot-sop",
    name: "Chatbot SOP",
    nameAccent: "SOP",
    label: { en: "Thesis", id: "Skripsi" },
    description: {
      en: "A chatbot that answers from SOP documents using a Recursive Language Model, cutting input tokens by 80% at the same accuracy.",
      id: "Chatbot yang menjawab dari dokumen SOP memakai Recursive Language Model. Input token turun 80% dengan akurasi yang sama.",
    },
    tags: ["NestJS", "Angular", "OpenAI"],
    size: "large",
    color: "#111111",
    numberColor: "#BFD0FF",
    heroText: "#EDEAE2",
    accent: "#BFD0FF",
    badges: [{ en: "Thesis", id: "Skripsi" }, "Desktop"],
    summary: {
      en: "A web chatbot that answers questions from SOP documents. My thesis applies a Recursive Language Model to cut token use and cost without losing accuracy.",
      id: "Chatbot web untuk tanya-jawab seputar dokumen SOP. Di skripsi ini saya memakai Recursive Language Model supaya pemakaian token dan biaya turun, tanpa mengorbankan akurasi.",
    },
    meta: [
      { label: { en: "Role", id: "Peran" }, value: "Software developer, Prompt engineering" },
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
    problem: {
      en: '"Our SOPs are long and complex. Nobody can find the right step when they need it."',
      id: '"SOP kami panjang dan rumit. Begitu dibutuhkan, susah sekali mencari langkah yang benar."',
    },
    solution: {
      en: "Ask me in plain language. I search the SOP step by step and read only the parts that answer your question.",
      id: "Tanya saja pakai bahasa biasa. Saya akan menelusuri SOP-nya pelan-pelan dan hanya membaca bagian yang menjawab pertanyaanmu.",
    },
    chatStyle: true,
    screens: [
      { device: "desktop", file: "dashboard", caption: "Dashboard" },
      {
        device: "desktop",
        file: "chat",
        caption: { en: "Chat with the SOP assistant", id: "Chat dengan asisten SOP" },
      },
      {
        device: "desktop",
        file: "documents",
        caption: { en: "SOP document management (admin)", id: "Manajemen dokumen SOP (admin)" },
      },
      {
        device: "desktop",
        file: "token-comparison",
        caption: { en: "Token comparison, RLM vs conventional", id: "Perbandingan token, RLM vs konvensional" },
      },
    ],
    feature: "compare",
    hood: [
      {
        title: "PDF to tagged text",
        text: {
          en: "Uploaded SOPs are extracted into structured text with tags like [STEP] and [INFO].",
          id: "SOP yang diunggah diubah jadi teks terstruktur dengan tag seperti [STEP] dan [INFO].",
        },
      },
      {
        title: "REPL environment",
        text: {
          en: "The Root LM explores the document with code, then calls FINAL() with the answer.",
          id: "Root LM menelusuri dokumen lewat kode, lalu memanggil FINAL() begitu jawabannya ketemu.",
        },
      },
      {
        title: { en: "Three model tiers", id: "Tiga tingkat model" },
        text: {
          en: "GPT-5 plans, GPT-5-mini reads fragments, GPT-5-nano sorts small talk from real questions.",
          id: "GPT-5 menyusun rencana, GPT-5-mini membaca potongan dokumen, dan GPT-5-nano memisahkan obrolan ringan dari pertanyaan yang serius.",
        },
      },
      {
        title: "Paired token logs",
        text: {
          en: "Every question runs both methods in parallel and logs tokens, cost and time for each.",
          id: "Setiap pertanyaan dijalankan dengan kedua metode sekaligus, lalu token, biaya, dan waktunya dicatat.",
        },
      },
    ],
  },
  {
    slug: "petguardian",
    name: "PetGuardian",
    nameAccent: "Guardian",
    label: { en: "4th semester", id: "Semester 4" },
    description: {
      en: "Detects pet skin diseases from a photo and gives AI care advice.",
      id: "Deteksi penyakit kulit hewan peliharaan dari foto, lengkap dengan saran perawatan dari AI.",
    },
    tags: ["Express", "Gemini", "React"],
    size: "small",
    color: "#BFD0FF",
    numberColor: "#111111",
    heroText: "#111111",
    accent: "#ff528b",
    badges: [{ en: "4th semester", id: "Semester 4" }, { en: "Team project", id: "Proyek tim" }, "PWA APP"],
    summary: {
      en: "A pet care app that checks skin problems from a photo and explains what to do next.",
      id: "Aplikasi untuk pemilik hewan peliharaan. Foto bagian kulit yang bermasalah, lalu aplikasi menjelaskan apa yang perlu dilakukan.",
    },
    meta: [
      { label: { en: "Role", id: "Peran" }, value: { en: "Backend and Frontend", id: "Backend dan Frontend" } },
      { label: "Backend", value: "Express, Firestore, Cloudinary" },
      { label: { en: "App and AI", id: "Aplikasi dan AI" }, value: "React PWA, Roboflow, Gemini" },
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
    problem: {
      en: "Pet owners often can't tell whether a skin problem is serious until it gets worse.",
      id: "Pemilik hewan sering tidak tahu masalah kulit peliharaannya serius atau tidak, sampai kondisinya makin parah.",
    },
    solution: {
      en: "Snap a photo, get the likely condition and first care steps, then decide whether to visit a vet.",
      id: "Cukup ambil foto. Aplikasi menunjukkan kemungkinan kondisinya dan perawatan awal, jadi kamu bisa memutuskan perlu ke dokter hewan atau belum.",
    },
    screens: [
      { device: "mobile", file: "home", caption: { en: "Home", id: "Beranda" } },
      { device: "mobile", file: "schedule", caption: { en: "Add a schedule", id: "Tambah jadwal" } },
      { device: "mobile", file: "skin-result", caption: { en: "Skin check result", id: "Hasil cek kulit" } },
      { device: "mobile", file: "pet-profile", caption: { en: "Add a pet profile", id: "Tambah profil hewan" } },
    ],
    feature: "steps",
    hood: [
      {
        title: "Installable PWA",
        text: {
          en: "Add it to the home screen and it opens full screen, like a native app.",
          id: "Bisa dipasang di home screen dan terbuka layar penuh, rasanya seperti aplikasi native.",
        },
      },
      {
        title: { en: "Two AI models", id: "Dua model AI" },
        text: {
          en: "A vision model spots the condition, a language model explains it.",
          id: "Vision model mengenali kondisinya, lalu language model menjelaskannya.",
        },
      },
      {
        title: "AI fallback",
        text: {
          en: "When the main model is busy, the app switches to a lighter one instead of failing.",
          id: "Kalau model utama sedang sibuk, aplikasi pindah ke model yang lebih ringan supaya tidak error.",
        },
      },
      {
        title: "Cloud images",
        text: {
          en: "Pet photos are stored and resized on Cloudinary.",
          id: "Foto hewan disimpan dan di-resize di Cloudinary.",
        },
      },
    ],
  },
  {
    slug: "catat-uangku",
    name: "Catat Uangku",
    nameAccent: "Uangku",
    label: { en: "5th semester", id: "Semester 5" },
    description: {
      en: "Track expenses by snapping a receipt or just speaking.",
      id: "Catat pengeluaran cukup dengan foto struk atau bicara.",
    },
    tags: ["Express", "MongoDB", "Flutter"],
    size: "small",
    color: "#F7F5EF",
    numberColor: "#111111",
    heroText: "#111111",
    accent: "#2F5BFF",
    badges: [{ en: "5th semester", id: "Semester 5" }, "Mobile"],
    summary: {
      en: "An expense tracker where you snap a receipt or simply say what you spent.",
      id: "Aplikasi pencatat pengeluaran. Tinggal foto struknya, atau sebutkan saja kamu habis beli apa.",
    },
    meta: [
      { label: { en: "Role", id: "Peran" }, value: "Software Developer" },
      { label: "Frontend", value: "Flutter" },
      { label: "Backend", value: "Express, MongoDB, Docker" },
      { label: "AI", value: "Gemini" },
    ],
    links: [{ label: 'GitHub · Backend', href: 'https://github.com/putrataufik/be-catat-uangku' }],
    devices: ["mobile"],
    showcase: { mobile: ["home", "scan", "voice"] },
    problem: {
      en: "Writing down every expense is tedious, so most people give up after a week.",
      id: "Mencatat setiap pengeluaran itu melelahkan, makanya banyak orang berhenti setelah seminggu.",
    },
    solution: {
      en: "Take a photo of the receipt or just say it out loud. The app fills in the transaction for you.",
      id: "Foto struknya atau ucapkan saja. Biar aplikasi yang mengisi transaksinya.",
    },
    screens: [
      { device: "mobile", file: "home", caption: { en: "Home and balance", id: "Beranda dan saldo" } },
      { device: "mobile", file: "scan", caption: { en: "Scan a receipt", id: "Scan struk" } },
      { device: "mobile", file: "voice", caption: "Voice note" },
      { device: "mobile", file: "history", caption: { en: "Transaction history", id: "Riwayat transaksi" } },
    ],
    feature: "receipt",
    hood: [
      {
        title: { en: "Receipt reading", id: "Membaca struk" },
        text: {
          en: "Gemini reads the photo and returns structured data, not free text.",
          id: "Gemini membaca foto struk dan mengembalikan data terstruktur, bukan teks bebas.",
        },
      },
      {
        title: "Voice input",
        text: {
          en: "A spoken sentence becomes an amount, a category and a note.",
          id: "Satu kalimat yang diucapkan langsung jadi nominal, kategori, dan catatan.",
        },
      },
      {
        title: "Budgets",
        text: {
          en: "Set a limit per category and see how much is left this month.",
          id: "Atur batas pengeluaran per kategori, lalu lihat sisanya bulan ini.",
        },
      },
      {
        title: "Automated deploy",
        text: {
          en: "Docker and GitHub Actions ship every change to the server.",
          id: "Setiap perubahan otomatis dikirim ke server lewat Docker dan GitHub Actions.",
        },
      },
    ],
  },
  {
    slug: "ucm-portal",
    name: "UCM Portal",
    nameAccent: "Portal",
    label: { en: "2nd semester", id: "Semester 2" },
    description: {
      en: "REST API for a campus portal where student organizations publish activities, now documented with Swagger.",
      id: "REST API untuk portal kampus, tempat organisasi mahasiswa mengumumkan kegiatannya. Sekarang sudah ada dokumentasi Swagger.",
    },
    tags: ["Spring Boot", "MySQL", "Swagger"],
    size: "small",
    color: "#111111",
    numberColor: "#000000",
    heroText: "#EDEAE2",
    accent: "#ff751f",
    badges: [{ en: "2nd semester", id: "Semester 2" }, { en: "Team project", id: "Proyek tim" }, "Desktop"],
    summary: {
      en: "A campus portal where student organizations publish their activities, admins approve them and students find what to join.",
      id: "Portal kampus untuk kegiatan organisasi mahasiswa. Organisasi mengumumkan kegiatan, admin menyetujuinya, dan mahasiswa tinggal memilih mana yang mau diikuti.",
    },
    meta: [
      { label: { en: "Role", id: "Peran" }, value: "Backend developer" },
      { label: "Backend", value: "Java, Spring Boot, MySQL" },
      { label: { en: "Frontend (team)", id: "Frontend (tim)" }, value: "HTML, CSS, jQuery" },
    ],
    links: [{ label: 'GitHub · Backend', href: 'https://github.com/putrataufik/backendUcmPortal' }],
    devices: ["desktop"],
    showcase: { desktop: "admin-review", url: "UCM Portal · admin" },
    problem: {
      en: "Student activities were announced in scattered posts, so students missed them and admins had no single place to approve them.",
      id: "Info kegiatan tersebar di banyak postingan. Mahasiswa sering ketinggalan, dan admin tidak punya satu tempat untuk menyetujuinya.",
    },
    solution: {
      en: "One API behind the portal: organizations submit a form, admins accept or reject it, students see only accepted activities.",
      id: "Satu API di balik portal. Organisasi mengirim formulir, admin menerima atau menolaknya, dan mahasiswa hanya melihat kegiatan yang sudah disetujui.",
    },
    screens: [
      {
        device: "desktop",
        file: "home",
        caption: { en: "Home with accepted activities", id: "Beranda dengan kegiatan yang disetujui" },
      },
      {
        device: "desktop",
        file: "admin-review",
        caption: { en: "Admin approval page", id: "Halaman persetujuan admin" },
      },
      { device: "desktop", file: "submit", caption: { en: "Submit an activity form", id: "Kirim formulir kegiatan" } },
      { device: "desktop", file: "swagger", caption: { en: "API docs in Swagger", id: "Dokumentasi API di Swagger" } },
    ],
    feature: "api",
    hood: [
      {
        title: "Layered structure",
        text: {
          en: "Controllers, services and repositories each have one job.",
          id: "Controller, service, dan repository punya tugasnya masing-masing.",
        },
      },
      {
        title: { en: "BCrypt passwords", id: "Password BCrypt" },
        text: {
          en: "Passwords are hashed before they reach the database.",
          id: "Password di-hash dulu sebelum masuk ke database.",
        },
      },
      {
        title: "File uploads",
        text: {
          en: "Organizations upload their logo together with the form.",
          id: "Organisasi bisa mengunggah logo bersamaan dengan formulirnya.",
        },
      },
      {
        title: "Swagger docs",
        text: {
          en: "Every endpoint can be read and tried in the browser.",
          id: "Semua endpoint bisa dibaca dan dicoba langsung dari browser.",
        },
      },
    ],
  },
  {
    slug: "galesong-dashboard",
    name: "Galesong Dashboard",
    nameAccent: "Dashboard",
    label: "Internship · Freelance",
    description: {
      en: "Sales and after-sales dashboards for company directors, filtered by date, company and branch.",
      id: "Dashboard sales dan after-sales untuk jajaran direktur, bisa difilter per tanggal, perusahaan, dan cabang.",
    },
    tags: ["Angular", "Angular Material", "Chart.js"],
    size: "large",
    color: "#C8F03C",
    numberColor: "#111111",
    heroText: "#111111",
    accent: "#2F5BFF",
    badges: ["Internship · Freelance", { en: "Jul 2025 – Mar 2026", id: "Jul 2025 – Mar 2026" }, "Desktop"],
    summary: {
      en: "An internal dashboard for the directors of PT Sinar Galesong Pratama, showing sales and after-sales performance across companies and branches.",
      id: "Dashboard internal untuk direktur PT Sinar Galesong Pratama. Isinya performa sales dan after-sales dari beberapa perusahaan dan cabang.",
    },
    meta: [
      { label: { en: "Role", id: "Peran" }, value: "Frontend Developer" },
      {
        label: "Frontend",
        value: "Angular, TypeScript, Angular Material, Chart.js",
      },
      { label: "Tools", value: "GitHub, FileZilla, WinSCP" },
    ],
    links: [],
    devices: ["desktop"],
    showcase: { url: "Galesong Dashboard · internal" },
    problem: {
      en: "Directors needed one place to follow sales and after-sales performance across several companies and branches.",
      id: "Direktur butuh satu tempat untuk memantau sales dan after-sales dari beberapa perusahaan dan cabang sekaligus.",
    },
    solution: {
      en: "A director-only dashboard where every chart follows the same filters: date range, company and branch.",
      id: "Dashboard khusus direktur. Semua grafiknya mengikuti filter yang sama: rentang tanggal, perusahaan, dan cabang.",
    },
    confidential: true,
    screens: [],
    feature: "dashboard",
    hood: [
      {
        title: "Role-based access",
        text: {
          en: "Only the director role can open the dashboards. Other roles never reach the data.",
          id: "Hanya role direktur yang bisa membuka dashboard. Role lain tidak akan sampai ke datanya.",
        },
      },
      {
        title: "Linked filters",
        text: {
          en: "Date range, company and branch filters update every card and chart at once.",
          id: "Begitu filter tanggal, perusahaan, atau cabang diubah, semua kartu dan grafik ikut berubah.",
        },
      },
      {
        title: "Chart.js charts",
        text: {
          en: "Monthly trends and comparisons drawn with Chart.js.",
          id: "Tren bulanan dan perbandingannya digambar dengan Chart.js.",
        },
      },
      {
        title: "Angular Material",
        text: {
          en: "Consistent tables, selects and date pickers built on Angular Material.",
          id: "Tabel, select, dan date picker dibuat seragam dengan Angular Material.",
        },
      },
    ],
  },
  {
    slug: "vehicle-service-app",
    name: "Vehicle Service App",
    nameAccent: "Service App",
    label: "Internship · Freelance",
    description: {
      en: "A workshop management app covering every role in a car service, from booking to payment and spare parts.",
      id: "Aplikasi manajemen bengkel untuk semua peran dalam servis mobil, dari booking sampai pembayaran dan spare part.",
    },
    tags: ["Angular", "Angular Material", "TypeScript"],
    size: "large",
    color: "#FFD166",
    numberColor: "#111111",
    heroText: "#111111",
    accent: "#2F5BFF",
    badges: ["Internship · Freelance", { en: "Jul 2025 – Mar 2026", id: "Jul 2025 – Mar 2026" }, "Desktop · TV"],
    summary: {
      en: "An internal workshop management app for PT Sinar Galesong Pratama. Each role in a vehicle service has its own module, from the service advisor to the cashier.",
      id: "Aplikasi manajemen bengkel internal untuk PT Sinar Galesong Pratama. Tiap peran punya modul sendiri, dari service advisor sampai kasir.",
    },
    meta: [
      { label: { en: "Role", id: "Peran" }, value: "Frontend Developer" },
      { label: "Frontend", value: "Angular, TypeScript, Angular Material" },
      { label: "Tools", value: "GitHub, FileZilla, WinSCP" },
    ],
    links: [],
    devices: ["desktop"],
    showcase: { url: "Vehicle Service App · internal" },
    problem: {
      en: "A car service involves advisors, foremen, mechanics, parts staff and cashiers, and each of them needs to see the same work order.",
      id: "Satu servis mobil melibatkan service advisor, foreman, mekanik, partman, dan kasir. Semuanya perlu melihat work order yang sama.",
    },
    solution: {
      en: "One app with a module per role, so a work order moves from booking to payment without paper.",
      id: "Satu aplikasi dengan modul untuk tiap peran. Work order bisa berjalan dari booking sampai pembayaran tanpa kertas.",
    },
    confidential: true,
    screens: [],
    feature: "workshop",
    hood: [
      {
        title: { en: "Foreman kanban", id: "Kanban foreman" },
        text: {
          en: "Work orders move across a board as they are assigned, worked on and checked.",
          id: "Work order pindah kolom di board saat dibagikan, dikerjakan, lalu dicek.",
        },
      },
      {
        title: { en: "Waiting-room TV", id: "TV ruang tunggu" },
        text: {
          en: "A large-screen page that shows customers the live status of their vehicle.",
          id: "Halaman khusus layar besar, supaya customer bisa melihat status kendaraannya secara langsung.",
        },
      },
      {
        title: "KPI checklist",
        text: {
          en: "Mechanics tick off each task in the work order, which also feeds their KPI.",
          id: "Mekanik mencentang tiap pekerjaan di work order, dan datanya sekaligus dipakai untuk KPI mereka.",
        },
      },
      {
        title: { en: "Parts and stock", id: "Part dan stok" },
        text: {
          en: "Part requests, purchasing, transfers, stock management and stock opname.",
          id: "Permintaan part, purchasing, transfer, manajemen stok, dan stock opname.",
        },
      },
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

const sorted = [
  ...order.map((slug) => allProjects.find((p) => p.slug === slug)).filter((p) => !!p),
  ...allProjects.filter((p) => !order.includes(p.slug as string)),
];

/** Daftar proyek dalam satu bahasa. */
export function getProjects(lang: Lang): Project[] {
  return sorted.map((p) => pick<Project>(lang, p));
}

/** Daftar proyek versi English (untuk bagian yang tidak bergantung bahasa, misalnya jumlah proyek). */
export const projects = getProjects('en');

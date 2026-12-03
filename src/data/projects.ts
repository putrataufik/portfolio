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
import { pick, type Lang, type Localized } from "../i18n";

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
    label: "Independent Product",
    description: { en: "A multi-tenant LMS for tutoring centers and course providers.", id: "LMS multi-tenant untuk lembaga kursus dan bimbingan belajar." },
    tags: ["NestJS", "Next.js", "PostgreSQL"],
    size: "large",
    color: "#2F5BFF",
    numberColor: "#000000",
    heroText: "#FFFFFF",
    accent: "#111111",
    badges: [
      "Independent Product",
      { en: "In development", id: "Dalam pengembangan" },
      "Desktop · Mobile",
    ],
    summary: { en: "OpLearning brings classes, learning materials, online exams and student scores into one SaaS platform. Each institution has its own workspace for admins, teachers and students.", id: "OpLearning menyatukan kelas, materi pembelajaran, ujian online, dan nilai siswa dalam satu platform SaaS. Setiap lembaga memiliki ruang kerja sendiri untuk admin, guru, dan siswa." },
    meta: [
      {
        label: { en: "Role", id: "Peran" },
        value: "Software Engineer & UI/UX Designer",
      },
      {
        label: "Backend",
        value: "NestJS, Prisma, PostgreSQL, Redis, Biznet Geo S3",
      },
      { label: "Frontend", value: "Next.js, React, TypeScript, Tailwind CSS" },
      {
        label: "Infrastructure",
        value:
          "Ubuntu VPS, Docker, Cloudflare, GitHub Actions, Uptime, Sentry, Caddy",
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
      en: "Many tutoring centers still rely on paper-based exams or use separate tools to manage classes, questions, and student scores.",
      id: "Banyak lembaga kursus masih menggunakan ujian berbasis kertas atau aplikasi yang berbeda untuk mengelola kelas, soal, dan nilai siswa.",
    },
    solution: { en: "I developed a multi-tenant application with separate institution workspaces and interfaces for each user role.", id: "Saya mengembangkan aplikasi multi-tenant dengan ruang kerja terpisah untuk setiap lembaga dan tampilan sesuai role pengguna." },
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
      {
        group: "Admin",
        device: "desktop",
        file: "admin-dashboard",
        caption: { en: "Dashboard overview", id: "Ringkasan dashboard" },
      },
      {
        group: "Admin",
        device: "desktop",
        file: "admin-classes",
        caption: { en: "Manage classes", id: "Kelola kelas" },
      },
      {
        group: "Admin",
        device: "desktop",
        file: "admin-schedule",
        caption: { en: "Schedule activity", id: "Jadwal kegiatan" },
      },
      {
        group: "Admin",
        device: "mobile",
        file: "admin-dashboard-m",
        caption: { en: "Dashboard overview", id: "Ringkasan dashboard" },
      },
      {
        group: "Admin",
        device: "mobile",
        file: "admin-classes-m",
        caption: { en: "Manage classes", id: "Kelola kelas" },
      },
      {
        group: "Admin",
        device: "mobile",
        file: "admin-schedule-m",
        caption: { en: "Student list", id: "Daftar siswa" },
      },
      {
        group: { en: "Teacher", id: "Guru" },
        device: "desktop",
        file: "teacher-questions",
        caption: { en: "Question bank", id: "Bank soal" },
      },
      {
        group: { en: "Teacher", id: "Guru" },
        device: "desktop",
        file: "teacher-create-exam",
        caption: { en: "Create an exam", id: "Buat ujian" },
      },
      {
        group: { en: "Teacher", id: "Guru" },
        device: "desktop",
        file: "teacher-results",
        caption: { en: "Exam results", id: "Hasil ujian" },
      },
      {
        group: { en: "Teacher", id: "Guru" },
        device: "mobile",
        file: "teacher-questions-m",
        caption: { en: "Question bank", id: "Bank soal" },
      },
      {
        group: { en: "Teacher", id: "Guru" },
        device: "mobile",
        file: "teacher-create-exam-m",
        caption: { en: "Create an exam", id: "Buat ujian" },
      },
      {
        group: { en: "Teacher", id: "Guru" },
        device: "mobile",
        file: "teacher-results-m",
        caption: { en: "Exam results", id: "Hasil ujian" },
      },
      {
        group: { en: "Student", id: "Siswa" },
        device: "desktop",
        file: "student-classes",
        caption: { en: "My classes", id: "Kelas saya" },
      },
      {
        group: { en: "Student", id: "Siswa" },
        device: "desktop",
        file: "student-exam-d",
        caption: { en: "Taking an exam", id: "Mengerjakan ujian" },
      },
      {
        group: { en: "Student", id: "Siswa" },
        device: "desktop",
        file: "student-scores",
        caption: { en: "My scores", id: "Nilai saya" },
      },
      {
        group: { en: "Student", id: "Siswa" },
        device: "mobile",
        file: "student-classes-m",
        caption: { en: "My classes", id: "Kelas saya" },
      },
      {
        group: { en: "Student", id: "Siswa" },
        device: "mobile",
        file: "student-exam",
        caption: { en: "Taking an exam", id: "Mengerjakan ujian" },
      },
      {
        group: { en: "Student", id: "Siswa" },
        device: "mobile",
        file: "student-scores-m",
        caption: { en: "My scores", id: "Nilai saya" },
      },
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
    description: { en: "A web chatbot that uses a Recursive Language Model to answer questions from SOP documents.", id: "Chatbot web yang menggunakan Recursive Language Model untuk menjawab pertanyaan berdasarkan dokumen SOP." },
    tags: ["NestJS", "Angular", "OpenAI"],
    size: "large",
    color: "#111111",
    numberColor: "#BFD0FF",
    heroText: "#EDEAE2",
    accent: "#BFD0FF",
    badges: [{ en: "Thesis", id: "Skripsi" }, "Desktop"],
    summary: { en: "This thesis project compares recursive document exploration with a conventional LLM approach, recording token usage and processing costs.", id: "Proyek skripsi ini membandingkan penelusuran dokumen secara rekursif dengan pendekatan LLM konvensional, dengan mencatat penggunaan token dan biaya pemrosesan." },
    meta: [
      {
        label: { en: "Role", id: "Peran" },
        value: "Software Developer · Prompt Engineering",
      },
      { label: "Backend", value: "NestJS, TypeORM, MySQL, JWT" },
      { label: "Frontend", value: "Angular" },
      { label: "AI", value: "OpenAI GPT models" },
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
    problem: { en: "Long SOP documents can be difficult to navigate. Sending the entire document to a language model can also increase input token usage.", id: "Dokumen SOP yang panjang sulit ditelusuri. Memasukkan seluruh dokumen ke language model juga dapat meningkatkan penggunaan input token." },
    solution: { en: "The RLM explores structured SOP text through a REPL environment and uses sub-queries to gather relevant information before composing an answer.", id: "RLM menelusuri teks SOP terstruktur melalui REPL environment dan menggunakan sub-query untuk mengumpulkan informasi yang relevan sebelum menyusun jawaban." },
    chatStyle: true,
    screens: [
      { device: "desktop", file: "dashboard", caption: "Dashboard" },
      {
        device: "desktop",
        file: "chat",
        caption: {
          en: "Chat with the SOP assistant",
          id: "Chat dengan asisten SOP",
        },
      },
      {
        device: "desktop",
        file: "documents",
        caption: {
          en: "SOP document management (admin)",
          id: "Manajemen dokumen SOP (admin)",
        },
      },
      {
        device: "desktop",
        file: "token-comparison",
        caption: {
          en: "Token comparison, RLM vs conventional",
          id: "Perbandingan token, RLM vs konvensional",
        },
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
      en: "A pet care app that checks possible skin conditions from photos and provides AI-generated care suggestions.",
      id: "Aplikasi perawatan hewan yang membantu mengenali kemungkinan masalah kulit melalui foto dan memberikan saran perawatan dari AI.",
    },
    tags: ["Express.js", "Gemini", "React"],
    size: "small",
    color: "#BFD0FF",
    numberColor: "#111111",
    heroText: "#111111",
    accent: "#ff528b",
    badges: [
      { en: "4th semester", id: "Semester 4" },
      { en: "Team project", id: "Proyek tim" },
      "PWA",
    ],
    summary: { en: "A mobile-friendly PWA for pet owners, combining photo-based skin checks, pet profiles and care information.", id: "PWA untuk pemilik hewan yang menggabungkan pemeriksaan kulit melalui foto, profil hewan, dan informasi perawatan." },
    meta: [
      {
        label: { en: "Role", id: "Peran" },
        value: "Full Stack Developer",
      },
      { label: "Backend", value: "Express.js, Firestore, Cloudinary" },
      {
        label: { en: "App and AI", id: "Aplikasi dan AI" },
        value: "React PWA, Roboflow, Gemini",
      },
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
      en: "Pet owners may not know what is causing a skin problem or what steps to take when they first notice it.",
      id: "Pemilik hewan terkadang tidak tahu penyebab masalah kulit pada peliharaannya atau langkah awal yang perlu dilakukan.",
    },
    solution: { en: "The app uses Roboflow to identify possible skin conditions and Gemini to provide pet care information. AI results do not replace a veterinary diagnosis.", id: "Aplikasi menggunakan Roboflow untuk mengenali kemungkinan masalah kulit dan Gemini untuk memberikan informasi perawatan hewan. Hasil AI bukan pengganti diagnosis dokter hewan." },
    screens: [
      {
        device: "mobile",
        file: "home",
        caption: { en: "Home", id: "Beranda" },
      },
      {
        device: "mobile",
        file: "schedule",
        caption: { en: "Add a schedule", id: "Tambah jadwal" },
      },
      {
        device: "mobile",
        file: "skin-result",
        caption: { en: "Skin check result", id: "Hasil cek kulit" },
      },
      {
        device: "mobile",
        file: "pet-profile",
        caption: { en: "Add a pet profile", id: "Tambah profil hewan" },
      },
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
          en: "Roboflow checks skin images, while Gemini generates pet care information.",
          id: "Roboflow memeriksa foto kulit, sedangkan Gemini menghasilkan informasi perawatan hewan.",
        },
      },
      {
        title: "AI API Integration",
        text: {
          en: "The backend exposes separate AI endpoints for skin checks and pet care information.",
          id: "Backend menyediakan endpoint AI terpisah untuk pemeriksaan kulit dan informasi perawatan.",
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
    description: { en: "A mobile expense tracker with receipt scanning and voice input.", id: "Aplikasi pencatat pengeluaran dengan fitur scan struk dan input suara." },
    tags: ["Express.js", "MongoDB", "Flutter"],
    size: "small",
    color: "#F7F5EF",
    numberColor: "#111111",
    heroText: "#111111",
    accent: "#2F5BFF",
    badges: [{ en: "5th semester", id: "Semester 5" }, "Mobile"],
    summary: { en: "Catat Uangku combines AI-assisted transaction entry with wallet management and budgeting.", id: "Catat Uangku menggabungkan pencatatan transaksi berbantuan AI dengan pengelolaan dompet dan anggaran." },
    meta: [
      { label: { en: "Role", id: "Peran" }, value: "Software Developer" },
      { label: "Frontend", value: "Flutter" },
      { label: "Backend", value: "Express.js, MongoDB, Docker" },
      { label: "AI", value: "Gemini" },
    ],
    links: [
      {
        label: "GitHub · Backend",
        href: "https://github.com/putrataufik/be-catat-uangku",
      },
    ],
    devices: ["mobile"],
    showcase: { mobile: ["home", "scan", "voice"] },
    problem: {
      en: "Recording expenses one by one can be time-consuming. It is easy to forget small transactions or stop tracking altogether.",
      id: "Mencatat pengeluaran satu per satu cukup memakan waktu. Transaksi kecil sering terlupakan, bahkan kebiasaan mencatat bisa berhenti di tengah jalan.",
    },
    solution: { en: "The backend converts receipt photos and transcribed voice input into structured transaction data, then validates the transaction category.", id: "Backend mengubah foto struk dan teks hasil transkripsi suara menjadi data transaksi terstruktur, lalu memvalidasi kategori transaksi." },
    screens: [
      {
        device: "mobile",
        file: "home",
        caption: { en: "Home and balance", id: "Beranda dan saldo" },
      },
      {
        device: "mobile",
        file: "scan",
        caption: { en: "Scan a receipt", id: "Scan struk" },
      },
      { device: "mobile", file: "voice", caption: "Voice note" },
      {
        device: "mobile",
        file: "history",
        caption: { en: "Transaction history", id: "Riwayat transaksi" },
      },
    ],
    feature: "receipt",
    hood: [
      {
        title: { en: "Receipt reading", id: "Membaca struk" },
        text: {
          en: "Gemini extracts receipt details as JSON; the backend parses the response and validates its category.",
          id: "Gemini mengekstrak detail struk dalam format JSON; backend melakukan parsing respons dan validasi kategori.",
        },
      },
      {
        title: "Voice input",
        text: {
          en: "The backend converts transcribed text into structured transaction fields.",
          id: "Backend mengubah teks hasil transkripsi menjadi data transaksi terstruktur.",
        },
      },
      {
        title: "Budgets",
        text: {
          en: "Budget usage is calculated from transactions matching the selected wallets, categories and date range.",
          id: "Penggunaan anggaran dihitung dari transaksi sesuai dompet, kategori, dan rentang tanggal.",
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
    description: { en: "A campus portal for submitting, reviewing and publishing student activities.", id: "Portal kampus untuk pengajuan, pemeriksaan, dan publikasi kegiatan mahasiswa." },
    tags: ["Spring Boot", "MySQL", "Swagger"],
    size: "small",
    color: "#111111",
    numberColor: "#000000",
    heroText: "#EDEAE2",
    accent: "#ff751f",
    badges: [
      { en: "2nd semester", id: "Semester 2" },
      { en: "Team project", id: "Proyek tim" },
      "Desktop",
    ],
    summary: {
      en: "A web application for managing campus activities. Organizations can submit events, admins review submissions, and students browse approved activities.",
      id: "Aplikasi web untuk mengelola kegiatan kampus. Organisasi dapat mengajukan acara, admin memeriksa pengajuan, dan mahasiswa melihat kegiatan yang telah disetujui.",
    },
    meta: [
      { label: { en: "Role", id: "Peran" }, value: "Full Stack Developer" },
      { label: "Backend", value: "Java, Spring Boot, MySQL" },
      {
        label: "Frontend",
        value: "HTML, CSS, jQuery",
      },
    ],
    links: [
      {
        label: "GitHub · Backend",
        href: "https://github.com/putrataufik/backendUcmPortal",
      },
    ],
    devices: ["desktop"],
    showcase: { desktop: "admin-review", url: "UCM Portal · admin" },
    problem: {
      en: "Information about campus activities was scattered across different channels. Students had no central place to find events, while admins needed a way to review and manage submissions.",
      id: "Informasi kegiatan kampus tersebar di berbagai tempat. Mahasiswa tidak memiliki satu tempat untuk mencari acara, sementara admin membutuhkan cara untuk memeriksa dan mengelola pengajuan kegiatan.",
    },
    solution: { en: "We developed a campus portal with an activity submission and approval workflow. Students can browse and search approved activities.", id: "Kami mengembangkan portal kampus dengan alur pengajuan dan persetujuan kegiatan. Mahasiswa dapat melihat dan mencari kegiatan yang telah disetujui." },
    screens: [
      {
        device: "desktop",
        file: "home",
        caption: {
          en: "Home with accepted activities",
          id: "Beranda dengan kegiatan yang disetujui",
        },
      },
      {
        device: "desktop",
        file: "admin-review",
        caption: { en: "Admin approval page", id: "Halaman persetujuan admin" },
      },
      {
        device: "desktop",
        file: "submit",
        caption: {
          en: "Submit an activity form",
          id: "Kirim formulir kegiatan",
        },
      },
      {
        device: "desktop",
        file: "swagger",
        caption: {
          en: "API docs in Swagger",
          id: "Dokumentasi API di Swagger",
        },
      },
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
          en: "Swagger provides an interface for exploring the documented API endpoints.",
          id: "Swagger menyediakan antarmuka untuk melihat endpoint API yang terdokumentasi.",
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
      en: "An internal dashboard for directors to monitor sales and after-sales performance across companies and branches.",
      id: "Dashboard internal untuk membantu direktur memantau performa sales dan after-sales dari berbagai perusahaan dan cabang.",
    },
    tags: ["Angular", "Angular Material", "Chart.js"],
    size: "large",
    color: "#C8F03C",
    numberColor: "#111111",
    heroText: "#111111",
    accent: "#2F5BFF",
    badges: [
      "Internship · Freelance",
      { en: "Jul 2025 – Mar 2026", id: "Jul 2025 – Mar 2026" },
      "Desktop",
    ],
    summary: {
      en: "A dashboard built for the directors of PT Sinar Galesong Pratama. It brings sales and after-sales data from multiple companies and branches into one view.",
      id: "Dashboard yang dikembangkan untuk jajaran direktur PT Sinar Galesong Pratama. Data sales dan after-sales dari beberapa perusahaan dan cabang ditampilkan dalam satu tempat.",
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
      en: "Directors needed a simpler way to monitor sales and after-sales performance without checking data from different sources.",
      id: "Direktur membutuhkan cara yang lebih praktis untuk memantau performa sales dan after-sales tanpa harus membuka data dari berbagai sumber.",
    },
    solution: { en: "I developed a frontend dashboard with shared date, company and branch filters, presenting sales and after-sales figures and comparisons in one interface.", id: "Saya mengembangkan frontend dashboard dengan filter tanggal, perusahaan, dan cabang yang menampilkan angka serta perbandingan sales dan after-sales dalam satu tampilan." },
    confidential: true,
    screens: [],
    feature: "dashboard",
    hood: [
      {
        title: "Role-based access",
        text: {
          en: "The dashboard interface is intended for users with the director role.",
          id: "Antarmuka dashboard ditujukan untuk pengguna dengan role direktur.",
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
      en: "An internal workshop management app that handles the car service process, from booking and work orders to payment and spare parts.",
      id: "Aplikasi internal untuk mengelola proses servis kendaraan, mulai dari booking dan work order hingga pembayaran dan spare part.",
    },
    tags: ["Angular", "Angular Material", "TypeScript"],
    size: "large",
    color: "#FFD166",
    numberColor: "#111111",
    heroText: "#111111",
    accent: "#2F5BFF",
    badges: [
      "Internship · Freelance",
      { en: "Jul 2025 – Mar 2026", id: "Jul 2025 – Mar 2026" },
      "Desktop · TV",
    ],
    summary: {
      en: "A workshop management app for PT Sinar Galesong Pratama. Each team has its own module, including service advisors, foremen, mechanics, parts staff and cashiers.",
      id: "Aplikasi manajemen bengkel untuk PT Sinar Galesong Pratama. Setiap bagian memiliki modul masing-masing, mulai dari service advisor, foreman, mekanik, partman, hingga kasir.",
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
      en: "A single vehicle service involves several teams. They all need access to the same work order and up-to-date service information.",
      id: "Satu proses servis melibatkan beberapa bagian. Semuanya perlu mengakses work order dan informasi servis yang sama.",
    },
    solution: { en: "I developed the frontend of a workshop application that connects work order management, service progress, spare parts operations and payment workflows.", id: "Saya mengembangkan frontend aplikasi bengkel yang menghubungkan pengelolaan work order, progres servis, operasional spare part, dan alur pembayaran." },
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
  ...order
    .map((slug) => allProjects.find((p) => p.slug === slug))
    .filter((p) => !!p),
  ...allProjects.filter((p) => !order.includes(p.slug as string)),
];

/** Daftar proyek dalam satu bahasa. */
export function getProjects(lang: Lang): Project[] {
  return sorted.map((p) => pick<Project>(lang, p));
}

/** Daftar proyek versi English (untuk bagian yang tidak bergantung bahasa, misalnya jumlah proyek). */
export const projects = getProjects("en");

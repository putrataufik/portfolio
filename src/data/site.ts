// Data pribadi. Isi bagian yang masih kosong.
export const site = {
  name: "Putra Taufik Syaharuddin",
  shortName: "Putra Taufik",
  focus: { en: "Web Development · Mobile Development", id: "Pengembangan Web · Aplikasi Mobile" },
  location: "Makassar, Indonesia",
  email: "", // contoh: 'halo@putrataufik.dev'
  github: "https://github.com/putrataufik",
  linkedin: "https://www.linkedin.com/in/putrataufik",
  // WhatsApp: kode negara tanpa + dan tanpa 0 di depan. 0812-3456-7890 → '6281234567890'
  whatsapp: "6281294305862",
  whatsappMessage: { en: "Hi Putra, I've seen your portfolio and would like to discuss a potential opportunity.", id: "Halo Putra, saya sudah melihat portofolio kamu dan ingin berdiskusi lebih lanjut." },
  cv: "/cv.pdf",
  // Gaya kursor di desktop: 'ring' (titik + lingkaran berlabel), 'blend' (lingkaran pembalik warna), 'none' (bawaan browser)
  cursor: "ring" as "ring" | "blend" | "none",
  cvFileName: "CV-Putra-Taufik-Syaharuddin.pdf", // nama file saat diunduh pengunjungss
};

// Kategori menentukan warna pil. Warnanya diatur di src/components/Skills.astro.
export type SkillCategory = "frontend" | "backend" | "database" | "infra" | "ai";

// icon = nama logo dari Simple Icons (https://simpleicons.org), ditulis dengan awalan "si"
// contoh: React → 'siReact', Next.js → 'siNextdotjs'. Kosongkan kalau logonya tidak ada.
export const skills: {
  name: string;
  category: SkillCategory;
  icon?: string;
}[] = [
  // Frontend
  { name: "React", category: "frontend", icon: "siReact" },
  { name: "Next.js", category: "frontend", icon: "siNextdotjs" },
  { name: "Angular", category: "frontend", icon: "siAngular" },
  { name: "Flutter", category: "frontend", icon: "siFlutter" },
  { name: "Dart", category: "frontend", icon: "siDart" },
  { name: "JavaScript", category: "frontend", icon: "siJavascript" },
  { name: "Tailwind CSS", category: "frontend", icon: "siTailwindcss" },
  { name: "shadcn/ui", category: "frontend", icon: "siShadcnui" },
  { name: "HTML", category: "frontend", icon: "siHtml5" },
  { name: "CSS", category: "frontend", icon: "siCss" },
  { name: "jQuery", category: "frontend", icon: "siJquery" },
  { name: "Vite", category: "frontend", icon: "siVite" },
  { name: "PWA", category: "frontend", icon: "siPwa" },

  { name: "TypeScript", category: "frontend", icon: "siTypescript" },

  // Backend
  { name: "Node.js", category: "backend", icon: "siNodedotjs" },
  { name: "TypeScript", category: "backend", icon: "siTypescript" },
  { name: "Express.js", category: "backend", icon: "siExpress" },
  { name: "NestJS", category: "backend", icon: "siNestjs" },
  { name: "Java", category: "backend", icon: "siOpenjdk" },
  { name: "Spring Boot", category: "backend", icon: "siSpringboot" },
  { name: "JWT", category: "backend", icon: "siJsonwebtokens" },
  { name: "Swagger", category: "backend", icon: "siSwagger" },
  { name: "Gemini API", category: "ai", icon: "siGooglegemini" },
  { name: "OpenAI API", category: "ai" },
  { name: "Roboflow", category: "ai", icon: "siRoboflow" },

  // Database
  { name: "PostgreSQL", category: "database", icon: "siPostgresql" },
  { name: "MySQL", category: "database", icon: "siMysql" },
  { name: "MongoDB", category: "database", icon: "siMongodb" },
  { name: "Firestore", category: "database", icon: "siFirebase" },
  { name: "Redis", category: "database", icon: "siRedis" },
  { name: "Prisma", category: "database", icon: "siPrisma" },
  { name: "TypeORM", category: "database", icon: "siTypeorm" },

  // Infra
  { name: "Ubuntu VPS", category: "infra", icon: "siUbuntu" },
  { name: "Docker", category: "infra", icon: "siDocker" },
  { name: "Cloudflare", category: "infra", icon: "siCloudflare" },
  { name: "GitHub Actions", category: "infra", icon: "siGithubactions" },
  { name: "Git", category: "infra", icon: "siGit" },
  { name: "Cloudinary", category: "infra", icon: "siCloudinary" },
];

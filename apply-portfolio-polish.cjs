const fs = require('node:fs');
const path = require('node:path');
const root = process.cwd();
const edits = new Map();
function edit(file, pairs) {
  let s = fs.readFileSync(path.join(root,file),'utf8');
  for (const [before,after] of pairs) {
    if (!s.includes(before)) throw new Error(`Source mismatch in ${file}: ${before}`);
    s=s.replaceAll(before,after);
  }
  edits.set(file,s);
}
edit('src/data/site.ts',[
 ['focus: "Web App · Mobile App"','focus: { en: "Web Development · Mobile Development", id: "Pengembangan Web · Aplikasi Mobile" }'],
 ['whatsappMessage: "Hi Putra, Saya sudah melihat Portfolio kamu, bisa kita berdiskusi?."','whatsappMessage: { en: "Hi Putra, I\'ve seen your portfolio and would like to discuss a potential opportunity.", id: "Halo Putra, saya sudah melihat portofolio kamu dan ingin berdiskusi lebih lanjut." }'],
 ['"frontend" | "backend" | "database" | "infra"','"frontend" | "backend" | "database" | "infra" | "ai"'],
 ['name: "Express"','name: "Express.js"'],
 ['name: "Gemini API", category: "backend"','name: "Gemini API", category: "ai"'],
 ['name: "OpenAI API", category: "backend"','name: "OpenAI API", category: "ai"'],
 ['name: "Roboflow", category: "backend"','name: "Roboflow", category: "ai"'],
 ['  // Backend\n','  { name: "TypeScript", category: "frontend", icon: "siTypescript" },\n\n  // Backend\n'],
]);
edit('src/i18n/ui.ts',[
 ['{name} · Software Developer','{name} · Full Stack Developer'],
 ['{name}, a software developer from {location} building web apps and mobile apps.','{name}, Full Stack Developer based in {location}, with experience in web development, mobile applications, and backend systems.'],
 ['{name}, software developer dari {location}. Membuat web app dan mobile app.','{name}, Full Stack Developer dari {location}, dengan pengalaman pengembangan aplikasi web, mobile, dan sistem backend.'],
 ["I'm a Software Developer",'Full Stack Developer'],['Saya Software Developer','Full Stack Developer'],
 ["'View projects'","'View Projects'"],
 ['Open to internship opportunities as a software developer. Send me a message and I\'ll reply quickly.','Open to internship opportunities, freelance projects, and collaborations in software development. Feel free to reach out.'],
 ['Sedang mencari kesempatan internship sebagai software developer. Kirim pesan saja, saya akan balas secepatnya.','Terbuka untuk kesempatan magang, proyek freelance, dan kolaborasi di bidang software development. Silakan hubungi saya untuk berdiskusi.'],
 ["'Skills'","'Tech Stack'"],['List view','List View'],['Play view','Interactive View'],["'Daftar'","'Tampilan Daftar'"],['Mode main','Tampilan Interaktif'],['Sorot satu kategori','Sorot kategori teknologi'],
 ["'Masalahnya'","'Permasalahan'"],["'Solusinya'","'Solusi'"],['Yang menarik','Fitur Utama'],['Yang saya kerjakan','Kontribusi Saya'],["'Link'","'Tautan'"],['Di balik layar','Implementasi Teknis'],
 ["'detail.highlights': 'Highlights',\n  'detail.hood': 'Implementasi Teknis'","'detail.highlights': 'Fitur Utama',\n  'detail.hood': 'Implementasi Teknis'"],
 ['The interesting part','Key Features'],['What I built','My Contributions'],['Internal company app · screenshots not shown','Internal application · screenshots withheld for confidentiality'],['Internal company app','Internal Business Application'],
]);
edit('src/components/Hero.astro',[["const t = useT(getLang(Astro.currentLocale));","const lang = getLang(Astro.currentLocale);\nconst t = useT(lang);"],['{site.focus}','{site.focus[lang]}']]);
edit('src/components/Contact.astro',[["const t = useT(getLang(Astro.currentLocale));","const lang = getLang(Astro.currentLocale);\nconst t = useT(lang);"],['encodeURIComponent(site.whatsappMessage)','encodeURIComponent(site.whatsappMessage[lang])']]);
edit('src/components/Intro.astro',[['software developer ·','full stack developer ·']]);
edit('src/components/Skills.astro',[["label: 'Database'","label: 'Database & ORM'"],["infra: { label: 'Infra', bg: '#FF8A65', fg: '#111111' },","infra: { label: 'DevOps & Infrastructure', bg: '#FF8A65', fg: '#111111' },\n  ai: { label: 'AI Integration', bg: '#D9C6FF', fg: '#111111' },"]]);
// Validate every source before writing any file. Preserve all unrelated content.
for (const [file,s] of edits) fs.writeFileSync(path.join(root,file),s,'utf8');
console.log('Updated '+edits.size+' files. Review git diff and run npm run build.');

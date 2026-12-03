// Kamus teks antarmuka yang dipakai di banyak tempat.
// Teks khusus satu bagian (misalnya isi demo di halaman detail) ada di komponennya sendiri.
// Kalau kunci di `id` kurang atau lebih dari `en`, build akan gagal, jadi tidak ada
// teks yang terlewat.

const en = {
  'meta.title': '{name} · Full Stack Developer',
  'meta.description': '{name}, Full Stack Developer based in {location}, with experience in web development, mobile applications, and backend systems.',
  'lang.switch': 'Language',

  'nav.main': 'Main navigation',
  'nav.projects': 'Projects',
  'nav.skills': 'Tech Stack',
  'nav.contact': 'Contact',

  'hero.based': '// based in {location}',
  'hero.role': "Full Stack Developer",
  'hero.viewProjects': 'View Projects',
  'hero.downloadCv': 'Download CV',
  'hero.photoAlt': 'Photo of {name}',
  'hero.photoPlaceholder': '[Your photo]',
  'hero.thatsMe': "hi, that's me 👋",

  'projects.title': 'Projects',
  'projects.count': '{n} selected projects',
  'projects.view': 'View project',
  'projects.cursor': 'View',
  'projects.shotAlt': 'Screenshot of {name}',
  'projects.techStack': 'Tech stack',

  'skills.title': 'Tech Stack',
  'skills.highlight': 'Highlight a category',
  'skills.listView': 'List View',
  'skills.playView': 'Interactive View',
  'skills.list': 'Tech Stack',

  'contact.title': 'Contact',
  'contact.text': "Open to internship opportunities, freelance projects, and collaborations in software development. Feel free to reach out.",
  'contact.downloadCv': 'Download CV',

  'confidential.stamp': 'Confidential',
  'confidential.card': 'Internal Business Application',
  'confidential.detail': 'Internal application · screenshots withheld for confidentiality',

  'detail.nav': 'Project navigation',
  'detail.all': '← All projects',
  'detail.next': 'Next project →',
  'detail.links': 'Links',
  'detail.problemSolution': 'The problem and the solution',
  'detail.problem': 'The problem',
  'detail.solution': 'The solution',
  'detail.highlights': 'Highlights',
  'detail.hood': 'Under the hood',
  'detail.nextProject': 'Next project',
  'detail.backToStart': 'Back to the start',
  'detail.close': 'Close ✕',
  'detail.interesting': 'Key Features',
  'detail.built': 'My Contributions',
  'detail.screens': 'Screens',
  'detail.role': 'Role',
  'detail.device': 'Device',
  'detail.enlarge': 'Enlarge: {label}',
};

const id: Record<keyof typeof en, string> = {
  'meta.title': '{name} · Full Stack Developer',
  'meta.description': '{name}, Full Stack Developer dari {location}, dengan pengalaman pengembangan aplikasi web, mobile, dan sistem backend.',
  'lang.switch': 'Bahasa',

  'nav.main': 'Navigasi utama',
  'nav.projects': 'Proyek',
  'nav.skills': 'Tech Stack',
  'nav.contact': 'Kontak',

  'hero.based': '// dari {location}',
  'hero.role': 'Full Stack Developer',
  'hero.viewProjects': 'Lihat proyek',
  'hero.downloadCv': 'Unduh CV',
  'hero.photoAlt': 'Foto {name}',
  'hero.photoPlaceholder': '[Foto kamu]',
  'hero.thatsMe': 'hai, ini saya 👋',

  'projects.title': 'Proyek',
  'projects.count': '{n} proyek pilihan',
  'projects.view': 'Lihat proyek',
  'projects.cursor': 'Lihat',
  'projects.shotAlt': 'Screenshot {name}',
  'projects.techStack': 'Tech stack',

  'skills.title': 'Tech Stack',
  'skills.highlight': 'Sorot kategori teknologi',
  'skills.listView': 'Tampilan Daftar',
  'skills.playView': 'Tampilan Interaktif',
  'skills.list': 'Tech Stack',

  'contact.title': 'Kontak',
  'contact.text': 'Terbuka untuk kesempatan magang, proyek freelance, dan kolaborasi di bidang software development. Silakan hubungi saya untuk berdiskusi.',
  'contact.downloadCv': 'Unduh CV',

  'confidential.stamp': 'Confidential',
  'confidential.card': 'Aplikasi internal perusahaan',
  'confidential.detail': 'Aplikasi internal perusahaan · screenshot tidak ditampilkan',

  'detail.nav': 'Navigasi proyek',
  'detail.all': '← Semua proyek',
  'detail.next': 'Proyek berikutnya →',
  'detail.links': 'Tautan',
  'detail.problemSolution': 'Masalah dan solusinya',
  'detail.problem': 'Permasalahan',
  'detail.solution': 'Solusi',
  'detail.highlights': 'Fitur Utama',
  'detail.hood': 'Implementasi Teknis',
  'detail.nextProject': 'Proyek berikutnya',
  'detail.backToStart': 'Kembali ke awal',
  'detail.close': 'Tutup ✕',
  'detail.interesting': 'Fitur Utama',
  'detail.built': 'Kontribusi Saya',
  'detail.screens': 'Tampilan',
  'detail.role': 'Peran',
  'detail.device': 'Perangkat',
  'detail.enlarge': 'Perbesar: {label}',
};

export const ui = { en, id };
export type UiKey = keyof typeof en;

// Kamus teks antarmuka yang dipakai di banyak tempat.
// Teks khusus satu bagian (misalnya isi demo di halaman detail) ada di komponennya sendiri.
// Kalau kunci di `id` kurang atau lebih dari `en`, build akan gagal, jadi tidak ada
// teks yang terlewat.

const en = {
  'meta.title': '{name} · Software Developer',
  'meta.description': '{name}, a software developer from {location} building web apps and mobile apps.',
  'lang.switch': 'Language',

  'nav.main': 'Main navigation',
  'nav.projects': 'Projects',
  'nav.skills': 'Skills',
  'nav.contact': 'Contact',

  'hero.based': '// based in {location}',
  'hero.role': "I'm a Software Developer",
  'hero.viewProjects': 'View projects',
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

  'skills.title': 'Skills',
  'skills.highlight': 'Highlight a category',
  'skills.listView': 'List view',
  'skills.playView': 'Play view',
  'skills.list': 'Skills',

  'contact.title': 'Contact',
  'contact.text': "Open to internship opportunities as a software developer. Send me a message and I'll reply quickly.",
  'contact.downloadCv': 'Download CV',

  'confidential.stamp': 'Confidential',
  'confidential.card': 'Internal company app',
  'confidential.detail': 'Internal company app · screenshots not shown',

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
  'detail.interesting': 'The interesting part',
  'detail.built': 'What I built',
  'detail.screens': 'Screens',
  'detail.role': 'Role',
  'detail.device': 'Device',
  'detail.enlarge': 'Enlarge: {label}',
};

const id: Record<keyof typeof en, string> = {
  'meta.title': '{name} · Software Developer',
  'meta.description': '{name}, software developer dari {location}. Membuat web app dan mobile app.',
  'lang.switch': 'Bahasa',

  'nav.main': 'Navigasi utama',
  'nav.projects': 'Proyek',
  'nav.skills': 'Skills',
  'nav.contact': 'Kontak',

  'hero.based': '// dari {location}',
  'hero.role': 'Saya Software Developer',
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

  'skills.title': 'Skills',
  'skills.highlight': 'Sorot satu kategori',
  'skills.listView': 'Daftar',
  'skills.playView': 'Mode main',
  'skills.list': 'Skills',

  'contact.title': 'Kontak',
  'contact.text': 'Sedang mencari kesempatan internship sebagai software developer. Kirim pesan saja, saya akan balas secepatnya.',
  'contact.downloadCv': 'Unduh CV',

  'confidential.stamp': 'Confidential',
  'confidential.card': 'Aplikasi internal perusahaan',
  'confidential.detail': 'Aplikasi internal perusahaan · screenshot tidak ditampilkan',

  'detail.nav': 'Navigasi proyek',
  'detail.all': '← Semua proyek',
  'detail.next': 'Proyek berikutnya →',
  'detail.links': 'Link',
  'detail.problemSolution': 'Masalah dan solusinya',
  'detail.problem': 'Masalahnya',
  'detail.solution': 'Solusinya',
  'detail.highlights': 'Highlights',
  'detail.hood': 'Di balik layar',
  'detail.nextProject': 'Proyek berikutnya',
  'detail.backToStart': 'Kembali ke awal',
  'detail.close': 'Tutup ✕',
  'detail.interesting': 'Yang menarik',
  'detail.built': 'Yang saya kerjakan',
  'detail.screens': 'Tampilan',
  'detail.role': 'Peran',
  'detail.device': 'Perangkat',
  'detail.enlarge': 'Perbesar: {label}',
};

export const ui = { en, id };
export type UiKey = keyof typeof en;

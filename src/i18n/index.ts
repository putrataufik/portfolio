// Alat bantu dua bahasa (English di /, Bahasa Indonesia di /id/).
//
// Aturan penerjemahan: istilah teknis tetap bahasa Inggris (Frontend, Backend, API,
// Dashboard, Multi-tenant, Row-Level Security, nama teknologi, nama peran seperti
// Software Engineer). Yang diterjemahkan adalah kalimat dan label biasa.
import { ui, type UiKey } from './ui';

export const langs = ['en', 'id'] as const;
export type Lang = (typeof langs)[number];
export const defaultLang: Lang = 'en';

/** Bahasa halaman saat ini, dari Astro.currentLocale. */
export function getLang(locale: string | undefined): Lang {
  return locale === 'id' ? 'id' : 'en';
}

/** Teks antarmuka dari kamus src/i18n/ui.ts. */
export function useT(lang: Lang) {
  return (key: UiKey, vars?: Record<string, string | number>) => {
    let s: string = ui[lang][key];
    if (vars) for (const [k, v] of Object.entries(vars)) s = s.replace(`{${k}}`, String(v));
    return s;
  };
}

/** Link internal sesuai bahasa: url('id', '/projects/x/') → '/id/projects/x/'. */
export function url(lang: Lang, path: string) {
  if (lang === defaultLang) return path;
  return path === '/' ? '/id/' : `/id${path.startsWith('/') ? path : `/${path}`}`;
}

/** Alamat halaman yang sama dalam setiap bahasa, untuk tombol EN/ID dan tag hreflang. */
export function alternates(pathname: string): Record<Lang, string> {
  const base = pathname.replace(/^\/id(?=\/|$)/, '') || '/';
  return { en: base, id: url('id', base) };
}

/** Format angka sesuai bahasa: 1,191,349 (en) atau 1.191.349 (id). */
export function num(lang: Lang, n: number, opts?: Intl.NumberFormatOptions) {
  return n.toLocaleString(lang === 'id' ? 'id-ID' : 'en-US', opts);
}

// ---------------------------------------------------------------------------
// Teks dua bahasa di dalam data (projects.ts dan komponen detail).
// Tulis { en: '...', id: '...' } untuk kalimat yang perlu diterjemahkan;
// teks biasa (string) berarti sama untuk kedua bahasa.

export type Text = string | { en: string; id: string };

/** Ubah tipe data biasa menjadi versi yang boleh berisi Text di setiap kolom teks. */
export type Localized<T> = T extends string
  ? string extends T ? Text : T
  : T extends (infer U)[]
    ? Localized<U>[]
    : T extends object
      ? { [K in keyof T]: Localized<T[K]> }
      : T;

const isText = (v: unknown): v is { en: string; id: string } =>
  !!v && typeof v === 'object' && !Array.isArray(v) &&
  Object.keys(v).length === 2 && typeof (v as any).en === 'string' && typeof (v as any).id === 'string';

/** Pilih bahasa di seluruh isi data: { en, id } → string sesuai `lang`. */
export function pick<T>(lang: Lang, value: Localized<T>): T {
  const walk = (v: any): any => {
    if (isText(v)) return v[lang];
    if (Array.isArray(v)) return v.map(walk);
    if (v && typeof v === 'object') return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, walk(x)]));
    return v;
  };
  return walk(value);
}

/** Untuk teks dua bahasa langsung di komponen: const L = tr(lang); L({ en: 'Hi', id: 'Hai' }). */
export function tr(lang: Lang) {
  return (v: Text) => (typeof v === 'string' ? v : v[lang]);
}

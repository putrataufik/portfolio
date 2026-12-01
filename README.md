# Portofolio Putra Taufik Syaharuddin

Website portofolio satu halaman: Hero, Projects, Skills (fisika Matter.js), Contact.
Dibuat dengan Astro + Tailwind CSS. Hasil build berupa file statis, tanpa server Node.

## Menjalankan di laptop (PowerShell)

```powershell
npm install
npm run dev
```

Buka http://localhost:4321

## Yang perlu kamu isi

| Apa | Di mana |
|---|---|
| Email dan LinkedIn | `src/data/site.ts` (tombolnya muncul otomatis setelah diisi) |
| Foto | taruh `photo.jpg` (atau .png/.webp) di `src/assets/` |
| Screenshot proyek | `src/assets/screenshots/<slug>/` (lihat daftar nama file di bawah) |
| CV | taruh `cv.pdf` di `public/` |
| Domain | `site` di `astro.config.mjs` dan `server_name` di `deploy/nginx.conf` |

Foto dan screenshot otomatis dikecilkan dan diubah ke WebP saat build.

### Nama file screenshot

Simpan sebagai `.png`, `.jpg`, atau `.webp`. Nama file harus persis seperti di bawah (tanpa ekstensi).
`cover` dipakai di kartu beranda. File yang belum ada tampil sebagai kotak placeholder, jadi bisa diisi bertahap.
OpLearning: akhiran `-m` berarti versi mobile.

- `oplearning/`: `cover`, `admin-dashboard`, `admin-classes`, `admin-students`, `admin-dashboard-m`, `admin-classes-m`, `admin-students-m`, `teacher-questions`, `teacher-create-exam`, `teacher-results`, `teacher-questions-m`, `teacher-create-exam-m`, `teacher-results-m`, `student-classes`, `student-exam-d`, `student-scores`, `student-classes-m`, `student-exam`, `student-scores-m`
- `chatbot-sop/`: `cover`, `login`, `chat`, `documents`, `swagger`
- `petguardian/`: `cover`, `home`, `add-pet`, `skin-result`, `grooming`, `care-advice`, `step-photo`
- `catat-uangku/`: `cover`, `home`, `scan`, `budgets`, `report`
- `ucm-portal/`: `cover`, `home`, `detail`, `submit`, `swagger`, `admin-review`

Isi teks setiap proyek (ringkasan, peran, tech stack, link GitHub/situs, masalah, solusi, dll.) ada di `src/data/projects.ts`.
Bagian `links` masih kosong, jadi tombol link belum tampil. Isi contohnya:
`links: [{ label: 'GitHub', href: 'https://github.com/putrataufik/...' }]`

Proyek dan skill bisa ditambah atau diubah di `src/data/projects.ts` dan `src/data/site.ts`.

## Deploy ke VPS OpLearning

1. Build di laptop:
   ```powershell
   npm run build
   ```
2. Kirim isi folder `dist/` ke VPS (ganti `user@IP_VPS`):
   ```powershell
   ssh user@IP_VPS "sudo mkdir -p /var/www/portfolio && sudo chown -R `$USER /var/www/portfolio"
   scp -r dist/* user@IP_VPS:/var/www/portfolio/
   ```
3. Sekali saja, di VPS: pasang konfigurasi Nginx
   ```bash
   sudo cp nginx.conf /etc/nginx/sites-available/portfolio   # upload dulu deploy/nginx.conf
   sudo ln -s /etc/nginx/sites-available/portfolio /etc/nginx/sites-enabled/
   sudo nginx -t && sudo systemctl reload nginx
   sudo certbot --nginx -d putrataufik.dev -d www.putrataufik.dev
   ```
4. Di pengelola DNS domain, buat record **A** untuk `@` dan `www` yang mengarah ke IP VPS.

Update berikutnya cukup ulangi langkah 1 dan 2.

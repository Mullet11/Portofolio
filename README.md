# Portofolio Muhammad Rakha' Athallah

Situs portofolio satu halaman, dibuat dengan React + Vite.

## Menjalankan di komputer

```bash
npm install
npm run dev      # buka http://localhost:5173
npm run build    # hasil siap upload ada di folder dist/
```

## Mengubah isi

Semua teks, link kontak, dan daftar proyek ada di `src/content.js`.
Gambar proyek ada di `public/projects/`. Warna dan tata letak ada di `src/styles.css`
(palet Radix Colors gray dark, font Schibsted Grotesk).

## Deploy gratis ke Vercel

1. Upload folder ini ke repository GitHub baru.
2. Buka https://vercel.com/new, login dengan GitHub, lalu pilih repository tersebut.
3. Vercel otomatis mengenali Vite. Klik **Deploy**.

Atau lewat terminal: `npx vercel` lalu `npx vercel --prod`.

## Asal gambar proyek

- SiCuan: screenshot asli dari folder `Screenshoot Aplikasi` di repo SiCuan-App.
- Smart Class Booking: aplikasi Laravel dijalankan lokal dengan data seeder bawaan, lalu di-screenshot.
- Sivera: aplikasi JavaFX dijalankan dengan database MySQL berisi data contoh (selada, bayam, pakcoy, tomat cherry, stroberi), lalu di-screenshot.
- PatPet: potongan dari `docs/cat-feature.png` di repo PatPet.
- Operating room dashboard: `screenshots/dashboard_main.png` dari repo Data-visualization.

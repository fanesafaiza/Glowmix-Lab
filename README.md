# GlowMix Lab — Simulasi Layering Skincare

Website statis (HTML + CSS + JavaScript murni). Tanpa build step, tanpa backend, tanpa login.
Data rutinitas disimpan di `localStorage` browser pengguna.

## Isi project

```
index.html          halaman utama (satu halaman, routing lewat #/...)
css/style.css       design tokens + semua komponen (responsif 390px → 1440px)
js/data.js          data kategori, 19 bahan, dan kondisi kulit
js/app.js           logika simulasi, analisis bentrok, skor, tampilan, localStorage
fonts/              Fraunces & Plus Jakarta Sans (di-host sendiri)
favicon.svg
```

## Jalankan di komputer

Buka `index.html` langsung di browser, atau jalankan server lokal:

```
npx serve .
# atau
python3 -m http.server 8080
```

## Deploy

**Netlify (paling mudah)**
1. Buka https://app.netlify.com/drop
2. Seret folder ini (atau hasil unzip) ke halaman itu. Selesai, langsung dapat URL.

**Vercel**
1. `npm i -g vercel`
2. Di folder ini jalankan `vercel --prod` (Framework Preset: *Other*, tanpa build command).

**GitHub Pages**
1. Upload semua file ke repository GitHub.
2. Settings → Pages → Source: *Deploy from a branch* → branch `main`, folder `/ (root)`.

Semua path memakai relatif dan routing memakai hash (`#/step/2`), jadi tidak butuh pengaturan redirect.

## Cara kerja logika

- **Urutan lapisan:** tiap kategori punya peringkat tekstur (Cleanser → Toner → Serum → Ampoule → Moisturizer → Sunscreen). Urutan yang terbalik jadi peringatan, tombol *Urutkan Otomatis* memperbaikinya.
- **Bentrok bahan:** Retinol + AHA/BHA dan Retinol + Vitamin C = bentrok (danger). Vitamin C + AHA/BHA, atau kontak singkat dari cleanser BHA = hati-hati (warn).
- **Waktu pemakaian:** bahan seperti Retinol dan AHA/BHA diberi peringatan bila dipakai pagi hari; Sunscreen diberi peringatan bila dipakai malam.
- **Skor:** mulai 100, dikurangi tiap masalah. Bentrok berat dikali 1,25 untuk kulit sensitif.

## Pilihan & gestur

- **Step 1:** waktu pemakaian dan kondisi kulit sama-sama kosong di awal, dan kondisi kulit hanya boleh satu.
- **Mulai simulasi baru** (tombol di Welcome dan di Rutinitas Saya) selalu mulai dari keadaan kosong.
- **Cleanser** hanya boleh satu. Kategori lain boleh lebih dari satu. Untuk mengubahnya, atur `single: true/false` pada kategori di `js/data.js`.
- **Step 3:** baris bisa diseret untuk mengubah urutan (mouse, atau lewat pegangan ⠿ di layar sentuh), termasuk setelah *Urutkan Otomatis*. Tombol panah tetap ada untuk pengguna keyboard.
- **Step 4:** produk bisa diseret ke wajah (mouse dan sentuhan), atau ketuk produk lalu ketuk wajah.

## Mengubah isi

- Tambah atau ubah bahan: `js/data.js` (array `INGS`). Field `flags` menentukan aturan bentrok (`retinol`, `exfoliant`, `vitc`, `rinse`).
- Aturan bentrok dan skor: fungsi `pairIssue` dan `analyze` di `js/app.js`.
- Warna, radius, bayangan: variabel di bagian `:root` pada `css/style.css`.

---
name: bang-motion
description: "Motion graphic sinematik di browser: opener, promo produk, bumper, logo sting, kinetic typography, explainer 16:9 atau 9:16 — dari HTML + CSS + GSAP (+ three.js), hasil satu index.html yang autoplay dan mengulang, bukan slide. Gunakan saat user minta video promo, opener, intro animasi, bumper, motion graphic, kinetic typography, explainer, atau bilang animasi web-nya terasa seperti PPT."
---

# bang-motion — versi yang jalan di sini

Port dari repo [bangtutorial/bang-motion](https://github.com/bangtutorial/bang-motion)
(MIT, Bang Tutorial, v1.19.0). **Seluruh dokumen aslinya ada di `upstream.md`** —
baca dulu sebelum menulis kode: Hukum #1–#4 (bukan slide, deterministik, gaya dari
tema, teks hidup), tabel arah gaya, enam larangan struktural yang bisa diperiksa,
alur kerja tujuh langkah, dan checklist penyerahan semuanya berlaku penuh.

Skill ini memang sudah browser-first: hasil akhirnya satu `index.html` dengan CSS dan
JS inline, GSAP dari CDN, autoplay dan mengulang, tanpa panel player di layar.
Itu sebabnya skill ini bisa dipakai di sini.

## Yang tidak ada di sini, dan gantinya

| Di repo asli | Di sini |
|---|---|
| `scripts/snap.mjs` (puppeteer) untuk memotret frame kunci | buka halaman lewat **Run** (preview), potret layar HP, atau pakai `?debug=1` lalu scrub |
| `scripts/export-frames.mjs` + ffmpeg → MP4 | rekam layar iPhone (sebutkan bisa drop frame), atau buka di komputer untuk export frame demi frame |
| `scripts/serve.py` (server no-cache saat memakai module lokal) | tidak perlu; preview menyajikan `index.html` langsung. Bila mengedit dan perubahan tidak terlihat, tutup lalu buka lagi previewnya |
| Bridge After Effects (`scripts/ae/…`, MCP Higgsfield) | hanya bila user menambahkan MCP itu di Integrations; jangan mengarang perintah `ae_*` tanpa itu |
| `scripts/vo-pauses.html` (pengganti `ffmpeg silencedetect`) | tetap terbuka di browser lewat Run, audio dipilih dari Files; hasil `SEG`/`PARA` disalin ke catatan |

Jangan jalankan `python3`, `node`, `npx`, atau `ffmpeg`: tidak ada shell di sini.

## Alur kerja di sini

1. **Kenali jenisnya** (tabel "Jenis pekerjaan" di upstream): opener/promo, bumper,
   intro, kinetic typography, title, atau explainer. Lalu satu pertanyaan berisi rasio,
   durasi, dan ada suara atau tidak — hanya yang belum bisa diturunkan dari brief.
2. **Style brief sebelum kode** (Hukum #3): tema + tiga kata perasaan, konsep dan
   sidik jari struktur, palet dari brand user (hex dan sumbernya), font display
   berkarakter, satu arah gaya latar, tanda tangan gerak, satu momen istimewa.
   Tunjukkan bersama rundown `detik | adegan | kalimat | visual`.
3. **Scaffold**: salin starter yang sesuai dari `assets/` — `starter-opener.html`
   untuk opener/promo/bumper/kinetic type, `starter-explainer.html` dan
   `starter-explainer-{kartun,jurnalisme,katalog,sketsa,panggung}.html` untuk
   explainer — ke `index.html` di root project, lalu langsung ganti token warna,
   font, dan bahasa latarnya. Starter abu-abu adalah placeholder, bukan gaya.
4. **Bangun adegan** dengan resep di `upstream.md` (`references/techniques.md`
   disebut di sana: split per huruf + motion blur berarah, pan 3D per kata,
   transisi, mockup UI). Pakai hanya resep yang dituntut konsep, bukan semua.
5. **Ganti dependensi yang tidak ada**: starter memuat GSAP dan font dari CDN dan
   boleh tetap begitu — preview punya internet. Kalau user menyalin starter ke folder
   lain, pastikan aset relatif tetap di folder yang sama.
6. **Verifikasi dengan mata**: buka lewat Run, lalu `?debug=1` untuk panel scrub;
   potret tiap detik kunci (awal adegan, saat teks muncul, transisi). Nilai seperti
   sutradara: teks kepotong? masih terasa slide? kamera diam padahal teks bergerak?
   Perbaiki, potret lagi.
7. **Serahkan satu `index.html`** di root project — autoplay, mengulang, tanpa
   player di layar. Untuk explainer, sertakan naskah VO lengkap dan minta user
   merekam/menghasilkan suaranya lalu mengirim ulang untuk disinkronkan (detail di
   `upstream.md` → "Penyerahan").

Arsip: sebelum mengganti dengan animasi berikutnya, salin `index.html` ke
`animations/<nama>.html` dan ubah `src`/`url` relatifnya menjadi `../…`. Run hanya
memutar `index.html` di root.

## Batas

- Tanpa MP4 di sini. MP4 adalah pekerjaan komputer (Node + ffmpeg); sebutkan itu
  bila user memintanya, dan tawarkan rekam layar iPhone.
- Bridge After Effects hanya dengan MCP yang sudah ditambahkan user. Semua hukum
  kartun panggung tetap berlaku lewat bridge — jangan menyederhanakan rig di sana.

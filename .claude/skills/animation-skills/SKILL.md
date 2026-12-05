---
name: animation-skills
description: "Animasi gerak siap-tempel untuk reel: grafik angka, rute peta 3D, exploded view, garis minimalis, line-art, statistik, low-poly PS1, voxel minecraft, kurzgesagt, dan dan-koe — semua dari satu halaman HTML yang langsung jalan di browser, tanpa Python, Node, atau ffmpeg. Gunakan saat user menjalankan atau minta /graph, /map-route, /breakdown, /low-poly, /minecraft, /kurzgesagt, /minimalistic-graphics, /dan-koe, atau minta animasi statistik, rute peta, exploded view, atau reel 3D yang bergerak."
---

# animation-skills — versi yang jalan di sini

Ini port dari repo [artemnovitckii/claude-animation-skills](https://github.com/artemnovitckii/claude-animation-skills)
(MIT). Template asli disalin apa adanya di `graph/`, `map-route/`, `breakdown/`,
`minimalistic-graphics/`, `dan-koe/`, `kurzgesagt/`, `low-poly/`, `minecraft/`,
dan petunjuk asli setiap skill ada di `<nama>/upstream.md`.

**Baca `<nama>/upstream.md` dulu** — bagian **Spec** (bentuk JSON dan arti setiap
kunci) dan **Taste** (aturan rasa) adalah sumber kebenaran. Bagian **First use** dan
**Steps** di sana memanggil Python, Node, ffmpeg, dan `npx hyperframes` untuk
mem-build MP4. Di sini tidak ada shell: langkah itu diganti cara di bawah, bukan
dilewati begitu saja.

## Yang tetap dan yang berubah

| Di repo asli | Di sini |
|---|---|
| `python3 build.py spec.json` — isi `__SPEC__`, render HyperFrames, tulis mp4 | tulis `index.html` sendiri: salin `template.html`, isi `__SPEC__` dan `__DURATION__`, tambahkan `player.js` — halaman langsung memutar animasinya di browser |
| `--snap 1.5,3.2` / `anim.sheet.jpg` (ffmpeg) | `?t=1.5` membekukan satu frame, `?debug=1` memberi scrub; potret layar HP untuk lembar kontak |
| `kit/anim.py`, `kit/words.py` | tidak ada; penggantinya `player.js` di root project |
| mp4 (1080x1920, 30 fps) | preview di browser; mp4 hanya dari komputer user, atau rekam layar iPhone |
| `fonts/` dan `vendor/gsap.min.js` hasil `setup.sh` | sudah ada di project ini (lihat "Dependensi") |

Jangan jalankan `python3`, `node`, `npx`, atau `ffmpeg` — perintah itu tidak ada
di HP. Jangan membuat `build.py`, `package.json`, atau Dockerfile untuk skill ini.

## Langkah untuk semua skill di paket ini

1. **Pilih skill** dari tabel di bawah dan baca `<nama>/upstream.md` bagian
   **Spec** + **Taste** (dan cerita/angkanya bila ada). Jangan mengarang data:
   angka, nama stasiun, dan fakta kisah harus dari user. Kalau kurang, tanya.
2. **Tulis spec JSON** yang sama bentuknya dengan contoh di upstream (kunci dan
   artinya jangan diubah), lalu simpan di catatan kerja `/scratchpad` bila perlu.
3. **Salin template ke root project** sebagai `index.html`:
   `graph/template.html` → `index.html`. Template adalah halaman 1080x1920 yang
   sudah lengkap; jangan mengubah CSS, geometri, atau bahasa geraknya — kecuali
   user minta tema lain, dan itu pun hanya warna, font, dan teksnya.
4. **Isi dua token** di salinan itu:
   - `__SPEC__` → JSON dari langkah 2, dengan `</` diganti `<\/` (semua template
     menaruhnya di dalam `<script>`);
   - `__DURATION__` → lama video dalam detik, misalnya `6` (di template three.js
     angka yang sama juga dibaca `data-duration`, jadi keduanya ikut).
5. **Tambahkan player** tepat sebelum `</body>`, sesudah skrip halaman:
   ```html
   <script src="player.js"></script>
   ```
   Tanpa baris ini halaman GSAP hanya menampilkan frame nol dan halaman three.js
   satu gambar diam. `player.js` menyetel ulang skala 1080-an agar muat di layar HP,
   memutar otomatis, dan mengulang.
6. **Cek dengan mata, bukan perasaan.** Buka lewat **Run** (preview), lalu
   `index.html?t=1.5` untuk frame di detik itu, `?t=3` untuk frame lain, dan
   `?debug=1` untuk panel waktu + scrub. Yang dicari: teks terpotong tepi frame,
   dua hal bertumpuk, angka yang melompat, dan gerak yang terasa seperti slide.
7. **Sebelum mengganti dengan animasi berikutnya**, simpan yang lama:
   salin `index.html` ke `animations/<nama>.html`, lalu ubah `vendor/` →
   `../vendor/`, `fonts/` → `../fonts/`, dan `./vendor/three/` →
   `../vendor/three/`. Run hanya memutar `index.html` di root; untuk menonton arsip,
   salin kembali ke `index.html`.

Kalau user minta videonya jadi file MP4: itu butuh komputer (Node + ffmpeg).
Tawarkan rekam layar iPhone sebagai gantinya, dan sebutkan bahwa rekaman bisa
kehilangan frame.

## Tabel skill

| Skill | Yang dibuatnya | Contoh prompt |
|---|---|---|
| `/graph` | satu garis hitam di atas putih (atau putih di hitam) yang menggambar diri sambil satu angka besar menghitung naik di ujung garisnya | `0 ke 100K followers dalam 9 bulan: 1.2K, 2.1K, 3.4K, 5K, 9K, 24K, 51K, 78K, 100K` |
| `/map-route` | kota putih 3D, rute yang menggambar diri sambil kamera mengikuti, pin jatuh, ETA menghitung mundur | `rumah ke gym, 2,8 km, 9 menit` |
| `/breakdown` | ponsel yang terbongkar lapis demi lapis, tiap bagian dapat garis penunjuk dan label | `ponselku, beri label tiap bagian` |
| `/minimalistic-graphics` | anak tangga garis rambut naik, satu titik putih melompat naik dan mendapat orbit di puncak, satu baris teks tenang | `setiap langkah terasa kecil sampai kamu menoleh ke belakang` |
| `/low-poly` | 3D era PS1: piksel kotak, verteks goyang, dithering, caption kuning kecil | `anjing yang menunggu di stasiun selama 10 tahun` |
| `/minecraft` | bangunan voxel yang merakit dirinya blok demi blok, tekstur digambar di kode | `bangun pondok kecil blok demi blok` |
| `/kurzgesagt` | vektor flat: planet bercahaya dengan bulan sabit gelap, bintang berkelip, label tag terang | `apakah semua planet muat di antara Bumi dan Bulan?` |
| `/dan-koe` | line-art hitam-putih: satu titik tumbuh jadi pohon garis rambut yang bercabang dua di setiap langkah | `satu pilihan, lalu yang berikutnya` |

Dua skill di repo asli tidak diport karena butuh mesin penuh di komputer:
`/stick-figure` dan `/zach-d-films` (Node + ffmpeg + Chromium + model suara
Kokoro ~1 GB). `zach-3d-films` hanya nama lain dari `/zach-d-films`.

## Halaman dan player

- Semua template memakai kontrak halaman yang sama: `<div data-composition-id>
  data-duration data-fps="30" data-width="1080" data-height="1920">`, halaman
  1080x1920, dan skrip yang menyimpan `window.__timelines.main` (GSAP) atau
  `window.renderAt(t)` + event `hf-seek` (three.js).
- `player.js` di root project membaca keduanya, menyetel ulang skala, dan
  mengulang. Jangan menulis player baru; jangan menghapusnya dari halaman.
- Kalau hasil kerja butuh file di luar template, taruh di root project juga
  (`assets/`, `video/`), karena halaman memuatnya relatif terhadap dirinya.
  Arsip di `animations/` memakai `../` (lihat langkah 7).

## Dependensi: cek dulu, unduh yang tidak ada

Di project ini semuanya sudah ada. Kalau skill dipasang lewat Integrations ke
project lain, hal-hal ini belum tentu ada — periksa dengan `list_files`, lalu unduh
hanya yang hilang dengan `download_file`:

| Berkas di root project | Dari mana |
|---|---|
| `player.js` | ada di folder skill ini — salin `player.js` ke root project |
| `vendor/gsap.min.js` | https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js |
| `vendor/three/three.module.js` | https://cdn.jsdelivr.net/npm/three@0.169.0/build/three.module.js |
| `vendor/three/addons/environments/RoomEnvironment.js` | https://cdn.jsdelivr.net/npm/three@0.169.0/examples/jsm/environments/RoomEnvironment.js |
| `fonts/<nama>.woff2` | https://raw.githubusercontent.com/artemnovitckii/claude-animation-skills/main/kit/fonts/<nama> |

Nama file font yang diminta template: `inter-500-normal.woff2`,
`inter-600-normal.woff2`, `inter-700-normal.woff2`,
`inter-tight-latin-700-normal.woff2`, `inter-tight-latin-800-normal.woff2`,
`jetbrains-mono-latin-500-normal.woff2`, `poppins-latin-400-normal.woff2`,
`poppins-latin-500-normal.woff2`, `poppins-latin-600-normal.woff2`,
`PixelifySans-700-normal.woff2`.

Importmap template menunjuk `./vendor/three/…` dan `fonts/…` relatif terhadap
halaman, jadi `index.html` harus ada di root project dan berkasnya juga. Kalau
template mengimpor addon three.js lain, baca baris `importmap`/`import`-nya lalu
unduh dengan pola `vendor/three/addons/<path>` →
`https://cdn.jsdelivr.net/npm/three@0.169.0/examples/jsm/<path>`.
Jangan pernah membiarkan import yang tidak ada — halamannya akan kosong.

## Rasa

Aturan rasa ada di bagian **Taste** setiap `upstream.md` dan di bagian "Spec"/"Taste"
template itu sendiri: satu angka dan satu garis, tanpa chip, tanpa kata pemasaran,
tanpa data karangan. Angka dan fakta selalu dari user.

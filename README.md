# Animation Studio — dua repo skill, bisa dipakai di sini

Dulu dua repo ini kelihatan "cuma buat Claude Code". Bukan karena Claude-nya: yang
mengikat mereka ke komputer adalah **perintah shell**-nya — `python3 build.py`,
`npx hyperframes` untuk render, `ffmpeg` untuk contact sheet dan mp4, `npm install`
untuk three.js, dan model suara Kokoro ~1 GB. FreeMilk tidak punya terminal.

Jadi repo-nya tidak saya tinggalkan. Seluruh berkas aslinya saya salin apa adanya,
lalu langkah "buat dan render" saya ganti dengan langkah yang bisa dikerjakan dari HP:
satu halaman HTML yang memutar animasinya sendiri di browser.

## Isi project ini

```
index.html                 demo: 6 detik kinetic type, buka Run untuk melihat
player.js                  pemutar halaman (GSAP / three.js) + skala ke layar HP
vendor/gsap.min.js         GSAP 3.12.5 (dari repo asli)
vendor/three/              three.js 0.169.0 + RoomEnvironment (dari repo asli)
fonts/                     Inter, Poppins, JetBrains Mono, Pixelify Sans (dari repo asli)
LICENSE                    MIT, dengan kredit kedua repo asli
.claude-plugin/            manifest supaya repo ini bisa dipasang (marketplace + plugin)

.claude/skills/animation-skills/
  SKILL.md                 cara memakai 8 skill dari repo Artem Novitckii
  player.js                salinan player untuk project yang baru dipasang
  <nama>/template.html     template asli, byte per byte
  <nama>/upstream.md       SKILL.md asli: spec + taste

.claude/skills/bang-motion/
  SKILL.md                 cara memakai bang-motion di sini
  upstream.md              SKILL.md asli lengkap (39 KB)
  assets/starter-*.html    tujuh starter asli
```

`skills/` adalah salinan `.claude/skills/` untuk pemasangan dari Integrations.
Isinya sama; kalau mengubah satu, ubah juga yang lain.

## Cara pakai

1. Tekan **Run** untuk memutar `index.html`. Demo 6 detik itu berputar terus;
   di dalam preview coba `?t=2` untuk membekukan satu frame dan `?debug=1` untuk
   panel waktu.
2. Lalu minta animasinya, contohnya:
   - `pakai skill animation-skills, /graph 0 ke 100K followers dalam 9 bulan`
   - `pakai skill animation-skills, /map-route rumah ke gym, 2,8 km`
   - `pakai skill bang-motion, opener untuk aplikasiku yang jual kopi`
3. Skill itu menulis `index.html` (salinan template yang sudah diisi), menambah
   `player.js`, lalu mengecek frame kuncinya lewat `?t=`. Tekan Run lagi.
4. Animasi lama disimpan di `animations/<nama>.html`. Untuk menontonnya lagi,
   salin kembali ke `index.html`.

## Kenapa `?t=` dan `?debug=1` penting

Template asli dirancang untuk dirender frame demi frame oleh HyperFrames, jadi
timeline-nya dibuat *paused*. Tanpa `player.js` yang menempel sesudah skrip halaman,
halaman hanya menampilkan frame nol — persis seperti "tidak bisa dipakai" kalau
dibuka mentah. `player.js` menyetel ulang skala 1080x1920 agar muat layar HP,
memutar timeline-nya, mengulang dari awal, dan mengirim `hf-seek` untuk halaman
three.js. Itu satu-satunya bagian yang saya tulis sendiri.

## Pakai di luar chat ini

Tiga tingkat, dari yang paling gampang:

1. **Chat lain di project ini.** Skill dibaca dari `.claude/skills` project, jadi
   chat baru di Animation Studio langsung memuatnya: buka Threads → Animation Studio →
   chat baru → minta animasinya seperti biasa.
2. **Project lain di HP ini.** Skill butuh empat hal di root project tujuan:
   `.claude/skills/`, `vendor/`, `fonts/`, dan `player.js` — template memuat GSAP,
   font, dan player lewat path relatif itu, tanpa mereka halamannya kosong. Dua cara,
   tanpa komputer:
   - Di chat project tujuan, minta akses ke project ini (`use_project` Animation
     Studio), lalu minta agent menyalin keempatnya dari `../Animation Studio/…` ke root
     project. Berkasnya banyak, jadi beberapa putaran.
   - Atau lewat GitHub: commit pack ini, buat repo (privat), push, lalu di project
     tujuan minta agent `clone_repository` repo itu.
3. **Semua chat, semua project, semua perangkat.** Repo-nya sudah ada dan publik:
   https://github.com/riskirachmad/animation-studio (MIT).
   Buka tab **Integrations** → tambah skill dari repo itu. Setelah itu
   `animation-skills` dan `bang-motion` tersedia di semua chat; untuk mematikannya
   di satu project, buka Project Details project itu. Skill baru terbaca di chat
   **berikutnya**, bukan di chat yang sedang jalan.
   Skill yang dipasang begitu tidak membawa `vendor/`, `fonts/`, dan `player.js`, jadi
   pada pemakaian pertama agent mengunduhnya sendiri — daftar URL-nya ada di
   `SKILL.md` bagian "Dependensi".

Di luar FreeMilk (Claude Code, Codex, Cursor dan agent lain), foldernya juga format
Agent Skills biasa: salin `.claude/skills/*` ke `~/.claude/skills/` (Linux/macOS) atau
`%USERPROFILE%\.claude\skills\` (Windows). Di sana `upstream.md` tetap terbaca dan
langkah `build.py`/HyperFrames/ffmpeg-nya berfungsi — di komputer itu hasilnya MP4,
bukan preview.

## Yang belum bisa di sini

- **MP4.** Di repo asli, `build.py`/HyperFrames merender 1080x1920 30 fps. Di sini
  hasilnya live di browser: rekam layar iPhone (bisa drop frame) atau buka di komputer
  untuk export. Untuk explainer dengan suara, model Kokoro (~1 GB) juga hanya di komputer.
- **`/stick-figure` dan `/zach-d-films`** dari repo pertama: engine penuh (Node,
  Chromium headless, ffmpeg, suara). Petunjuknya tetap ada di repo asli; di sini tidak
  saya port.
- **Bridge After Effects** (`bang-motion` → `ae_*`) hanya jalan bila user menambahkan
  MCP Higgsfield di Integrations.

## Lisensi

Dua repo sumber berlisensi MIT dan tetap milik pembuatnya:

- [artemnovitckii/claude-animation-skills](https://github.com/artemnovitckii/claude-animation-skills)
  — Artem Novitckii. Template, font, GSAP, three.js.
- [bangtutorial/bang-motion](https://github.com/bangtutorial/bang-motion) — Bang Tutorial.
  Ide, hukum, resep, dan starter.

Font di `fonts/` (Inter, Inter Tight, Poppins, JetBrains Mono, Pixelify Sans) berlisensi
SIL Open Font License. GSAP milik GreenSock/Webflow, three.js berlisensi MIT.

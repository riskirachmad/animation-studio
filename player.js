/* player.js — memutar halaman gaya HyperFrames di browser biasa.
   Tempel SETELAH skrip halaman, tepat sebelum </body>:
       <script src="player.js"></script>
   Yang dilakukannya: halaman 1080-an diskalakan agar muat layar HP dan diputar
   otomatis, berulang dari awal. Dua jenis halaman dilayani:
     1. halaman GSAP  -> window.__timelines[data-composition-id]
     2. halaman kanvas/three.js -> window.renderAt + event 'hf-seek'
   Tombol: Space jeda/putar, <-/-> satu frame, R ulang, D panel waktu.
   URL: ?t=3.2 beku di detik itu, ?clean=1 tanpa autoplay dan tanpa panel. */
(() => {
  'use strict';
  const root = document.querySelector('[data-composition-id]');
  if (!root) return;

  const q = new URLSearchParams(location.search);
  const W = Number(root.dataset.width) || 1080;
  const H = Number(root.dataset.height) || 1920;
  const FPS = Number(root.dataset.fps) || 30;
  const id = root.dataset.compositionId || 'main';
  const tl = (window.__timelines || {})[id];
  const hasTl = !!(tl && typeof tl.play === 'function');
  const DUR = Number(root.dataset.duration) || (hasTl ? tl.duration() : 0) || 1;
  const lead = q.has('t') ? Math.min(Math.max(0, parseFloat(q.get('t')) || 0), DUR) : null;
  const clean = q.has('clean');

  document.documentElement.style.background = '#000';
  document.body.style.background = '#000';

  // ---------- 1080-an halaman diskalakan agar muat di layar, di tengah
  const stage = document.createElement('div');
  stage.style.cssText = 'position:fixed;inset:0;display:grid;place-items:center;background:#000;z-index:0';
  root.parentNode.insertBefore(stage, root);
  stage.appendChild(root);
  root.style.transformOrigin = '50% 50%';
  const fit = () => {
    const s = Math.min(innerWidth / W, innerHeight / H);
    root.style.transform = 'scale(' + s.toFixed(4) + ')';
  };
  fit();
  addEventListener('resize', fit);

  // ---------- waktu
  let t = lead != null ? lead : 0;
  let playing = lead == null && !clean;
  let last = 0;

  const seek3d = (x) => {
    window.__hfThreeTime = x;
    window.dispatchEvent(new CustomEvent('hf-seek', { detail: { time: x } }));
  };

  if (hasTl) {
    if (typeof tl.repeat === 'function' && tl.repeat() !== 0) tl.repeat(0);
    tl.pause();
    if (lead != null) tl.seek(lead);
    else if (playing) tl.play();
    tl.eventCallback('onComplete', () => {
      if (!playing) return;
      tl.seek(0);
      tl.play();
    });
  } else if (lead != null) {
    seek3d(lead);
  }

  // ---------- panel waktu (hanya ?debug=1 atau tombol D)
  let hud = null, bar = null, fill = null, code = null, hudOn = q.has('debug');
  if (!clean) {
    hud = document.createElement('div');
    hud.style.cssText = 'position:fixed;left:12px;bottom:16px;z-index:9;display:none;' +
      'font:500 12px ui-monospace,Menlo,monospace;letter-spacing:.02em;color:rgba(255,255,255,.78);' +
      'background:rgba(0,0,0,.6);padding:6px 9px;border-radius:7px;pointer-events:none';
    code = document.createElement('span');
    hud.appendChild(code);
    bar = document.createElement('div');
    bar.style.cssText = 'position:fixed;left:0;right:0;bottom:0;height:2px;z-index:9;display:none;' +
      'background:rgba(255,255,255,.14);pointer-events:none';
    fill = document.createElement('div');
    fill.style.cssText = 'height:100%;background:#fff;opacity:.75;transform-origin:0 50%;transform:scaleX(0)';
    bar.appendChild(fill);
    document.body.appendChild(hud);
    document.body.appendChild(bar);
  }
  const paint = (x) => {
    if (!hud || !hudOn) return;
    code.textContent = x.toFixed(2) + ' / ' + DUR.toFixed(2) + 's  ·  ' + Math.floor(x * FPS) + 'f  ·  ' +
      (playing ? 'putar' : 'jeda');
    fill.style.transform = 'scaleX(' + Math.min(1, x / DUR).toFixed(4) + ')';
  };

  const play = () => {
    playing = true;
    if (hasTl) {
      if (t >= DUR - 1e-3) t = 0;
      tl.seek(t);
      tl.play();
    }
  };
  const pause = () => {
    playing = false;
    if (hasTl) tl.pause();
  };
  const toggle = () => (playing ? pause() : play());
  const step = (frames) => {
    playing = false;
    t = Math.min(DUR, Math.max(0, (hasTl ? tl.time() : t) + frames / FPS));
    if (hasTl) { tl.seek(t); tl.pause(); }
    else { seek3d(t); paint(t); }
  };
  const restart = () => {
    t = 0;
    if (hasTl) { tl.seek(0); tl.pause(); }
    else seek3d(0);
    if (playing) play();
    paint(0);
  };
  const showHud = (on) => {
    if (!hud) return;
    hudOn = on;
    hud.style.display = on ? 'block' : 'none';
    bar.style.display = on ? 'block' : 'none';
    if (on) paint(hasTl ? tl.time() : t);
  };
  if (hudOn) showHud(true);

  addEventListener('keydown', (e) => {
    if (e.code === 'Space') { e.preventDefault(); toggle(); }
    else if (e.code === 'ArrowRight') { e.preventDefault(); step(1); }
    else if (e.code === 'ArrowLeft') { e.preventDefault(); step(-1); }
    else if (e.code === 'KeyR') restart();
    else if (e.code === 'KeyD') showHud(!hudOn);
  });

  // ---------- satu putaran gambar: HUD dan (untuk kanvas/3D) frame berikutnya
  const tick = (now) => {
    requestAnimationFrame(tick);
    const dt = last ? Math.min(0.1, (now - last) / 1000) : 0;
    last = now;
    if (hasTl) t = tl.time();
    else if (playing) { t = (t + dt) % DUR; seek3d(t); }
    paint(t);
  };
  requestAnimationFrame(tick);
})();

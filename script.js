/* ============================================================
   ROMANTIC LETTER WEBSITE — script.js
   All interactions, animations, typewriter, page transitions
   ============================================================ */

'use strict';

/* ─────────────────────────────────────────────────────────────
   ✏️  CONTENT — Edit your text here
───────────────────────────────────────────────────────────── */

const LETTER_P1 = `Dear Pio,

Kalau kamu baca ini, berarti aku sudah berhasil. Berhasil membuat sesuatu yang — jujur saja — jauh lebih sulit dari yang aku bayangkan.

Ini bukan sekadar website. Ini adalah semua rasa yang aku punya tapi belum tentu bisa aku ucapkan dengan suara. Karena kadang ada hal-hal yang lebih mudah ditulis daripada dikatakan keras-keras, sambil tatap matamu dan berharap suaraku tidak gemetar.

Jadi aku menulis ini. Untuk kamu. Semua dari kamu.`;

const LETTER_P2 = `Kamu mungkin bertanya-tanya — kenapa website? Kenapa bukan surat biasa di kertas yang wangi?

Jawabannya sederhana: aku ingin membuat sesuatu yang terasa seperti kamu. Sesuatu yang bisa aku lihat dan katakan, "Ini aku buat karena dia."

Jadi aku mulai belajar. HTML. CSS. JavaScript. GitHub. Hosting. Tidak ada yang mengajariku — hanya laptop, tutorial, dan kurang lebih tiga puluh kali hampir menyerah.

Ada malam-malam di mana layarku penuh dengan kode merah dan aku tidak mengerti apa yang salah. Ada saat-saat aku tidak tidur hanya karena satu tombol tidak mau bergerak ke tempat yang aku mau.

Tapi setiap kali aku mau menyerah, aku ingat kenapa aku mulai. Dan alasannya selalu kamu.

Jadi ini dia — website ini, dengan segala ketidaksempurnaannya, adalah bukti bahwa aku mau berjuang untuk membuat kamu tersenyum.`;

const REASON_1 = `Karena kamu selalu berhasil membuat aku merasa aman — bahkan di hari-hari yang paling berantakan sekalipun.

Ada sesuatu di caramu berbicara, caramu mendengarkan, yang membuatku percaya bahwa semuanya akan baik-baik saja. Kamu bukan hanya tempat aku pulang. Kamu adalah alasannya aku mau pulang.`;

// ✏️ Edit or add more reasons below
const MORE_REASONS = [
  {
    num: "Reason #2",
    text: "Karena tawamu itu menular. Beneran. Aku tidak pernah bisa serius terlalu lama kalau kamu ada di dekatku. Dan itu hal yang paling aku syukuri."
  },
  {
    num: "Reason #3",
    text: "Karena kamu tidak pernah takut jadi dirimu sendiri. Dan melihat kamu begitu — jujur, penuh, tanpa batas — membuatku berani juga."
  },
  {
    num: "Reason #4",
    text: "Karena kamu ingat hal-hal kecil. Minuman favoritku. Lagu yang aku suka. Cara aku cerita. Itu bukan hal kecil — itu caramu bilang kamu memperhatikan."
  },
  {
    num: "Reason #5",
    text: "Karena bersamamu, diam pun terasa nyaman. Tidak semua orang bisa membuatku merasa cukup hanya dengan hadir. Kamu bisa."
  },
  {
    num: "Reason #6",
    text: "Karena kamu tidak pernah menghakimi. Aku bisa cerita apa saja kepadamu tanpa takut dilihat berbeda. Itu langka. Itu berharga. Itu kamu."
  },
];

const SECRET_MESSAGE = `Tiga bulan.

Kalau dihitung, tidak terlalu lama. Tapi rasanya seperti aku sudah mengenalmu jauh lebih lama dari itu.

Dalam tiga bulan, aku belajar banyak hal tentangmu. Tentang aku. Tentang kita.

Aku belajar bahwa cinta itu bukan hanya soal momen besar — bunga, lilin, makan malam mewah. Cinta itu ada di teks pagi yang kamu kirim sebelum aku bangun. Di caramu bilang hati-hati sebelum aku pergi. Di detik-detik kecil yang terasa besar karena kamu ada di dalamnya.

Tiga bulan pertama adalah awal. Dan aku tidak sabar untuk semua bulan yang datang setelahnya — bersamamu.

Terima kasih sudah memilihku juga.

Selalu,
Lala ♥`;

const STAR_MESSAGES = [
  "You make every day feel like a gift 🌟",
  "I chose you. I'd choose you again. 💛",
  "My heart does a little dance when I think of you 🌸",
  "You are someone's favorite person — mine ♥",
  "Thank you for existing, Pio ✨",
  "Every memory with you is golden 🌙",
  "You make the world softer just by being in it 🦋",
  "I am so lucky it's honestly unfair 💗",
  "If stars could talk, they'd say your name 🌺",
  "You are worth every line of code I ever wrote ✦",
];

const HIDDEN_HEART_MSGS = [
  "You make every day brighter 🌸",
  "My favorite person, always 💛",
  "Loving you is my favorite thing 🌹",
  "You are my safe place 🕊️",
  "Every memory with you is gold ✨",
  "You are worth every line of code I ever wrote 💻♥",
];

/* ─────────────────────────────────────────────────────────────
   STATE
───────────────────────────────────────────────────────────── */
let currentPage = 0;
const secretClicked = new Set();
const HEARTS_NEEDED = 5;
const pageInitialized = {};

/* ─────────────────────────────────────────────────────────────
   UTILITY
───────────────────────────────────────────────────────────── */
function qs(sel, ctx) { return (ctx || document).querySelector(sel); }
function qsa(sel, ctx) { return [...(ctx || document).querySelectorAll(sel)]; }

function showToast(msg) {
  const t = qs('#surprise-toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.remove('show'), 3200);
}

function delay(ms) { return new Promise(r => setTimeout(r, ms)); }

/* ─────────────────────────────────────────────────────────────
   SPARKLE CURSOR CANVAS
───────────────────────────────────────────────────────────── */
(function sparkleInit() {
  const canvas = qs('#sparkle-canvas');
  const ctx = canvas.getContext('2d');
  let particles = [];

  const resize = () => { canvas.width = innerWidth; canvas.height = innerHeight; };
  resize();
  addEventListener('resize', resize);

  document.addEventListener('mousemove', e => {
    for (let i = 0; i < 4; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 1.8 + .4;
      particles.push({
        x: e.clientX, y: e.clientY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1.2,
        r: Math.random() * 3.5 + 1,
        alpha: 1,
        color: Math.random() > .5 ? '#F0E0B8' : '#F2D7D9',
      });
    }
  });

  (function loop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles = particles.filter(p => p.alpha > .04);
    for (const p of particles) {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = p.color;
      ctx.fill();
      p.x += p.vx; p.y += p.vy;
      p.vy += .04;
      p.alpha -= .03;
      p.r *= .96;
    }
    ctx.globalAlpha = 1;
    requestAnimationFrame(loop);
  })();
})();

/* ─────────────────────────────────────────────────────────────
   STAR FIELD CANVAS (Page 0)
───────────────────────────────────────────────────────────── */
(function starFieldInit() {
  const canvas = qs('#star-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const stars = [];
  const NUM = 160;

  function resize() { canvas.width = innerWidth; canvas.height = innerHeight; }
  resize(); addEventListener('resize', resize);

  for (let i = 0; i < NUM; i++) {
    stars.push({
      x: Math.random() * innerWidth,
      y: Math.random() * innerHeight,
      r: Math.random() * 1.6 + .3,
      alpha: Math.random(),
      speed: Math.random() * .015 + .005,
    });
  }

  (function loop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const s of stars) {
      s.alpha += s.speed * (Math.random() > .5 ? 1 : -1);
      s.alpha = Math.max(.05, Math.min(1, s.alpha));
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = Math.random() > .6 ? '#F0E0B8' : '#F2D7D9';
      ctx.globalAlpha = s.alpha;
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    requestAnimationFrame(loop);
  })();
})();

/* ─────────────────────────────────────────────────────────────
   PARTICLE BURST (used at envelope open + heart clicks)
───────────────────────────────────────────────────────────── */
function burstParticles(x, y, count = 30, colors = ['#F0E0B8', '#F2D7D9', '#E8B4BC']) {
  for (let i = 0; i < count; i++) {
    const p = document.createElement('div');
    const angle = (Math.PI * 2 * i) / count + Math.random() * .5;
    const dist = 60 + Math.random() * 110;
    const size = 4 + Math.random() * 5;
    const color = colors[Math.floor(Math.random() * colors.length)];
    p.style.cssText = `
      position:fixed; left:${x}px; top:${y}px;
      width:${size}px; height:${size}px;
      border-radius:50%; background:${color};
      pointer-events:none; z-index:9000;
      transition: transform 1.1s cubic-bezier(.2,.8,.4,1), opacity 1s;
    `;
    document.body.appendChild(p);
    requestAnimationFrame(() => {
      p.style.transform = `translate(${Math.cos(angle)*dist}px,${Math.sin(angle)*dist}px) scale(0)`;
      p.style.opacity = '0';
    });
    setTimeout(() => p.remove(), 1200);
  }
}

/* ─────────────────────────────────────────────────────────────
   ENVELOPE OPEN → Page 1
───────────────────────────────────────────────────────────── */
function initEnvelope() {
  const env = qs('#envelope');
  const hint = qs('#tap-hint');
  if (!env) return;

  env.addEventListener('click', () => {
    if (env.dataset.opened) return;
    env.dataset.opened = '1';
    env.classList.add('opening');
    hint.style.opacity = '0';

    const r = env.getBoundingClientRect();
    burstParticles(r.left + r.width / 2, r.top + r.height / 2, 35);

    setTimeout(() => goToPage(1), 1050);
  });
}

/* ─────────────────────────────────────────────────────────────
   MUSIC TOGGLE
───────────────────────────────────────────────────────────── */
(function musicInit() {
  const btn   = qs('#music-toggle');
  const audio = qs('#bg-music');
  if (!btn || !audio) return;
  let playing = false;

  btn.addEventListener('click', () => {
    if (!audio.src || audio.src === window.location.href) {
      showToast("Add a music file: set src in #bg-music ♥");
      return;
    }
    playing ? audio.pause() : audio.play().catch(() => {});
    playing = !playing;
    btn.classList.toggle('muted', !playing);
    btn.textContent = playing ? '🎵' : '🔇';
  });
})();

/* ─────────────────────────────────────────────────────────────
   HIDDEN HEARTS
───────────────────────────────────────────────────────────── */
qsa('.hidden-heart').forEach((h, i) => {
  h.addEventListener('click', () => showToast(h.dataset.msg || HIDDEN_HEART_MSGS[i % HIDDEN_HEART_MSGS.length]));
});

/* ─────────────────────────────────────────────────────────────
   PAGE NAVIGATION
───────────────────────────────────────────────────────────── */
function goToPage(n) {
  const overlay = qs('#page-turn-overlay');
  overlay.classList.add('turning');

  setTimeout(() => {
    qsa('.page.active').forEach(p => p.classList.remove('active'));
    const next = qs(`#page-${n}`);
    if (next) {
      next.classList.add('active');
      next.scrollTop = 0;
      currentPage = n;
      if (!pageInitialized[n]) {
        pageInitialized[n] = true;
        onPageEnter(n);
      } else {
        onPageReenter(n);
      }
    }
    overlay.classList.remove('turning');
  }, 460);
}

function readAgain() { goToPage(0); }

function onPageEnter(n) {
  if (n === 1) initPage1();
  if (n === 2) initPage2();
  if (n === 3) initPage3();
  if (n === 4) initPage4();
  if (n === 5) initPage5();
  if (n === 6) initPage6();
  if (n === 7) initPage7();
  if (n === 8) initPage8();
}

function onPageReenter(n) {
  // Nothing special needed for most pages — content persists
  if (n === 7) resetSecretPage();
}

/* ─────────────────────────────────────────────────────────────
   TEXT REVEAL
───────────────────────────────────────────────────────────── */
function revealParagraph(el, text, delayMs = 0) {
  setTimeout(() => {
    el.innerHTML = text.replace(/\n/g, '<br>');
    // Force reflow then animate
    el.offsetHeight;
    el.classList.add('visible');
  }, delayMs);
}

/* ─────────────────────────────────────────────────────────────
   PAGE 1 — Letter Intro
───────────────────────────────────────────────────────────── */
function initPage1() {
  const body = qs('#letter-p1-body');
  revealParagraph(body, LETTER_P1, 200);
}

/* ─────────────────────────────────────────────────────────────
   PAGE 2 — Coding Effort
───────────────────────────────────────────────────────────── */
function initPage2() {
  const body   = qs('#letter-p2-body');
  const badges = qs('#effort-badges');
  const layer  = qs('#floating-code-layer');

  revealParagraph(body, LETTER_P2, 150);

  setTimeout(() => badges && badges.classList.add('visible'), 900);

  // Floating coding symbols
  const symbols = ['<', '/', '>', '{', '}', '( )', '[ ]', '♥', '==', '//', '/* */', '⌨️'];
  symbols.forEach((sym, i) => {
    const el = document.createElement('div');
    el.className = 'code-sym';
    el.textContent = sym;
    el.style.cssText = `
      left:${5 + Math.random()*88}%;
      top:${5 + Math.random()*85}%;
      --dur:${7 + Math.random()*9}s;
      --dl:${i * .35}s;
    `;
    layer && layer.appendChild(el);
  });
}

/* ─────────────────────────────────────────────────────────────
   PAGE 3 — Reason #1
───────────────────────────────────────────────────────────── */
function initPage3() {
  const card = qs('#reason-card-big');
  const text = qs('#reason-1-text');
  if (text) text.innerHTML = REASON_1.replace(/\n/g, '<br>');
  setTimeout(() => card && card.classList.add('visible'), 200);
}

/* ─────────────────────────────────────────────────────────────
   PAGE 4 — More Reasons + Stars + Hearts
───────────────────────────────────────────────────────────── */
function initPage4() {
  // Build reason cards
  const masonry = qs('#reasons-masonry');
  if (masonry) {
    MORE_REASONS.forEach((r, i) => {
      const card = document.createElement('div');
      card.className = 'reason-mini';
      card.innerHTML = `
        <div class="reason-mini-num">${r.num}</div>
        <div class="reason-mini-text handwriting">${r.text}</div>
      `;
      masonry.appendChild(card);
      setTimeout(() => card.classList.add('visible'), 150 + i * 170);
    });
  }

  // Floating hearts
  const hBg = qs('#floating-hearts-bg');
  const emojis = ['💗','💛','🌸','♥','💕','🤍','💖','🌺','✨'];
  if (hBg) {
    for (let i = 0; i < 22; i++) {
      const h = document.createElement('div');
      h.className = 'fh';
      h.textContent = emojis[Math.floor(Math.random() * emojis.length)];
      h.style.cssText = `
        left:${Math.random()*95}%;
        --sz:${.7 + Math.random()*1.1}rem;
        --dur:${9 + Math.random()*10}s;
        --dl:${Math.random()*9}s;
      `;
      hBg.appendChild(h);
    }
  }

  // Interactive stars
  const sf = qs('#stars-field');
  const starEmojis = ['⭐','✨','🌟','💫','✦'];
  if (sf) {
    for (let i = 0; i < 14; i++) {
      const s = document.createElement('div');
      s.className = 'istar';
      s.textContent = starEmojis[Math.floor(Math.random() * starEmojis.length)];
      s.style.cssText = `
        left:${4 + Math.random()*90}%;
        top:${4 + Math.random()*90}%;
        --dur:${2.5 + Math.random()*3}s;
        --dl:${Math.random()*2.5}s;
      `;
      s.addEventListener('click', function () {
        showToast(STAR_MESSAGES[Math.floor(Math.random() * STAR_MESSAGES.length)]);
        burstParticles(
          this.getBoundingClientRect().left + 12,
          this.getBoundingClientRect().top  + 12,
          14, ['#F0E0B8','#F2D7D9','#E8B4BC','#FFD6E0']
        );
        this.style.animation = 'none';
        this.textContent = '💫';
        setTimeout(() => {
          this.textContent = starEmojis[Math.floor(Math.random() * starEmojis.length)];
          this.style.animation = '';
        }, 900);
      });
      sf.appendChild(s);
    }
  }
}

/* ─────────────────────────────────────────────────────────────
   PAGE 5 — Gallery (photo placeholder management)
───────────────────────────────────────────────────────────── */
function initPage5() {
  // Make sure empty images show placeholder div
  qsa('.g-photo').forEach(img => {
    if (!img.getAttribute('src')) {
      img.style.display = 'none';
    } else {
      img.addEventListener('error', () => { img.style.display = 'none'; });
      img.addEventListener('load',  () => {
        const ph = img.nextElementSibling;
        if (ph && ph.classList.contains('polaroid-placeholder')) ph.style.display = 'none';
      });
    }
  });
}

/* ─────────────────────────────────────────────────────────────
   PAGE 6 — Audio Players with waveform animation
───────────────────────────────────────────────────────────── */
function initPage6() {
  // Ambient orbs
  const orbsWrap = qs('#audio-orbs');
  if (orbsWrap) {
    for (let i = 0; i < 6; i++) {
      const o = document.createElement('div');
      const sz = 80 + Math.random() * 200;
      o.className = 'audio-orb';
      o.style.cssText = `
        left:${Math.random()*85}%;
        top:${Math.random()*80}%;
        width:${sz}px; height:${sz}px;
        --dur:${6 + Math.random()*7}s;
        --dl:${Math.random()*5}s;
      `;
      orbsWrap.appendChild(o);
    }
  }

  // Build waveform bars
  qsa('.waveform-bars').forEach((wrap, wi) => {
    const NUM_BARS = 28;
    for (let i = 0; i < NUM_BARS; i++) {
      const b = document.createElement('div');
      b.className = 'wb';
      const h = 20 + Math.random() * 60; // % of container
      b.style.cssText = `
        height:${h}%;
        --dur:${.4 + Math.random()*.7}s;
        --dl:${(i / NUM_BARS) * .8}s;
      `;
      wrap.appendChild(b);
    }
  });

  // Wire up each player
  qsa('.custom-player').forEach((player, idx) => {
    const src      = player.dataset.src;
    const btn      = qs('.play-btn',       player);
    const audio    = qs('.hidden-audio',   player);
    const fill     = qs('.progress-fill',  player);
    const timeDisp = qs('.time-display',   player);
    let playing = false;
    let raf;

    // Show voice note cards with stagger
    const card = player.closest('.voice-note-card');
    if (card) setTimeout(() => card.classList.add('visible'), 200 + idx * 220);

    if (src) audio.src = src;

    function updateProgress() {
      if (!audio.duration) return;
      const pct = (audio.currentTime / audio.duration) * 100;
      fill.style.width = pct + '%';
      timeDisp.textContent = fmtTime(audio.currentTime);
      if (playing) raf = requestAnimationFrame(updateProgress);
    }

    btn.addEventListener('click', () => {
      if (!src || src === '') {
        showToast("Set data-src on this player to your audio file path ♥");
        return;
      }
      if (playing) {
        audio.pause(); playing = false;
        btn.querySelector('.play-icon').textContent = '▶';
        player.classList.remove('playing');
        cancelAnimationFrame(raf);
      } else {
        audio.play().catch(() => showToast("Could not play — check your file path ♥"));
        playing = true;
        btn.querySelector('.play-icon').textContent = '■';
        player.classList.add('playing');
        updateProgress();
      }
    });

    audio.addEventListener('ended', () => {
      playing = false;
      btn.querySelector('.play-icon').textContent = '▶';
      player.classList.remove('playing');
      fill.style.width = '0%';
      timeDisp.textContent = '0:00';
      cancelAnimationFrame(raf);
    });
  });
}

function fmtTime(s) {
  const m = Math.floor(s / 60);
  return `${m}:${Math.floor(s % 60).toString().padStart(2,'0')}`;
}

/* ─────────────────────────────────────────────────────────────
   PAGE 7 — Secret Message
───────────────────────────────────────────────────────────── */
function initPage7() {
  buildPetals();
  buildSecretOrbs();
  wireSecretHearts();
  const bodyEl = qs('#secret-body');
  if (bodyEl) bodyEl.innerHTML = SECRET_MESSAGE.replace(/\n/g, '<br>');
}

function resetSecretPage() {
  secretClicked.clear();
  qsa('.lock-heart').forEach(h => h.classList.remove('clicked'));
  qsa('.lock-dot').forEach(d => d.classList.remove('filled'));
  const env = qs('#secret-env-wrap');
  if (env) env.classList.remove('unlocked');
  const nextBtn = qs('#secret-next-btn');
  if (nextBtn) nextBtn.style.display = 'none';
  const hint = qs('#unlock-hint');
  if (hint) { hint.textContent = 'Click all the hearts to unlock a secret message ♥'; hint.style.color = ''; }
}

function buildPetals() {
  const c = qs('#petals-container');
  if (!c || c.dataset.built) return;
  c.dataset.built = '1';
  const petalSet = ['🌸','🌺','🌷','💮','🌹','🍂'];
  for (let i = 0; i < 30; i++) {
    const p = document.createElement('div');
    p.className = 'petal';
    p.textContent = petalSet[Math.floor(Math.random() * petalSet.length)];
    p.style.cssText = `
      left:${Math.random()*100}%;
      --sz:${.9 + Math.random()*.9}rem;
      --dur:${7 + Math.random()*9}s;
      --dl:${Math.random()*12}s;
    `;
    c.appendChild(p);
  }
}

function buildSecretOrbs() {
  const c = qs('#secret-orbs');
  if (!c || c.dataset.built) return;
  c.dataset.built = '1';
  const colors = ['rgba(201,169,110,.7)','rgba(232,180,188,.7)','rgba(201,125,138,.5)','rgba(240,224,184,.6)'];
  for (let i = 0; i < 8; i++) {
    const o = document.createElement('div');
    const sz = 100 + Math.random() * 250;
    o.className = 's-orb';
    o.style.cssText = `
      left:${Math.random()*85}%;
      top:${Math.random()*80}%;
      width:${sz}px; height:${sz}px;
      background:radial-gradient(circle, ${colors[i%colors.length]} 0%, transparent 70%);
      --dur:${6 + Math.random()*8}s;
      --dl:${Math.random()*6}s;
    `;
    c.appendChild(o);
  }
}

function wireSecretHearts() {
  qsa('.lock-heart').forEach(h => {
    // Clone to remove old listeners on re-entry
    const fresh = h.cloneNode(true);
    h.replaceWith(fresh);
  });

  qsa('.lock-heart').forEach(heart => {
    heart.addEventListener('click', function () {
      const idx = this.dataset.idx;
      if (secretClicked.has(idx)) return;
      secretClicked.add(idx);
      this.classList.add('clicked');

      // Fill progress dot
      const dot = qs(`.lock-dot[data-i="${idx}"]`);
      if (dot) dot.classList.add('filled');

      // Particle burst at click position
      const r = this.getBoundingClientRect();
      burstParticles(r.left + r.width/2, r.top + r.height/2, 20,
        ['#F0E0B8','#F2D7D9','#E8B4BC','#FFC0CB']);

      // Spawn heart particles
      spawnHeartParticles(r.left + r.width/2, r.top + r.height/2);

      if (secretClicked.size === HEARTS_NEEDED) unlockSecret();
    });
  });
}

function spawnHeartParticles(x, y) {
  const layer = qs('#heart-particles');
  if (!layer) return;
  const hearts = ['💗','💕','♥','💖','💓'];
  for (let i = 0; i < 8; i++) {
    const p = document.createElement('div');
    p.className = 'hp';
    p.textContent = hearts[Math.floor(Math.random() * hearts.length)];
    const ox = (Math.random() - .5) * 100;
    const oy = (Math.random() - .5) * 80;
    p.style.cssText = `
      left:${x + ox}px; top:${y + oy}px;
      --sz:${.8 + Math.random()*.9}rem;
      --dur:${1.2 + Math.random()*1.2}s;
      --dl:${Math.random()*.4}s;
      position:fixed; z-index:5000;
    `;
    layer.appendChild(p);
    setTimeout(() => p.remove(), 2600);
  }
}

function unlockSecret() {
  const wrap    = qs('#secret-env-wrap');
  const hint    = qs('#unlock-hint');
  const nextBtn = qs('#secret-next-btn');

  if (hint) {
    hint.textContent = '✨ You unlocked it — this one is just for you ✨';
    hint.style.color = '#F0E0B8';
  }

  setTimeout(() => {
    if (wrap) wrap.classList.add('unlocked');
    showToast("💗 A secret message, just for you, Pio 💗");
  }, 300);

  setTimeout(() => {
    if (nextBtn) nextBtn.style.display = 'inline-block';
  }, 1400);
}

/* ─────────────────────────────────────────────────────────────
   PAGE 8 — Cinematic Ending
───────────────────────────────────────────────────────────── */
function initPage8() {
  initEndingCanvas();
}

function initEndingCanvas() {
  const canvas = qs('#ending-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  function resize() { canvas.width = innerWidth; canvas.height = innerHeight; }
  resize(); addEventListener('resize', resize);

  const particles = [];
  const COLORS = ['#F0E0B8', '#F2D7D9', '#E8B4BC', '#FFC8D4', '#C9A96E'];

  // Spawn particles continuously
  function spawn() {
    particles.push({
      x: Math.random() * canvas.width,
      y: canvas.height + 10,
      vy: -(Math.random() * 1.2 + .3),
      vx: (Math.random() - .5) * .8,
      r: Math.random() * 3 + 1,
      alpha: Math.random() * .6 + .3,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
    });
  }

  let spawnTimer = 0;
  (function loop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    spawnTimer++;
    if (spawnTimer % 4 === 0) spawn();

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx; p.y += p.vy;
      p.alpha -= .003;
      if (p.alpha <= 0 || p.y < -10) { particles.splice(i, 1); continue; }
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.globalAlpha = p.alpha;
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    // Only run while page 8 is active
    if (currentPage === 8) requestAnimationFrame(loop);
  })();
}

/* ─────────────────────────────────────────────────────────────
   INIT
───────────────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  // Start on page 0
  const p0 = qs('#page-0');
  if (p0) p0.classList.add('active');
  currentPage = 0;

  initEnvelope();

  // Random surprise toast after 6s on any page
  setTimeout(() => {
    showToast("Psst — click the little hearts on the edges 🌸");
  }, 6000);
});

/* ============================================
   KAYLA KASIH MANULLANG — script.js (UPGRADED v2)
   ============================================ */

/* ==========================================
   1. PARTICLE SYSTEM — upgraded
      Bunga, kelopak, sparkle, dan debu emas
   ========================================== */
const canvas = document.getElementById('flowerCanvas');
const ctx = canvas.getContext('2d');

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resize();
window.addEventListener('resize', resize);

/* ---- Gambar bunga penuh (5 kelopak) ---- */
function drawPetal(x, y, r, opacity, rot, colorSet) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.globalAlpha = opacity;
  for (let i = 0; i < 5; i++) {
    ctx.save();
    ctx.rotate((i * Math.PI * 2) / 5);
    ctx.beginPath();
    ctx.ellipse(0, -r * 0.9, r * 0.38, r * 0.6, 0, 0, Math.PI * 2);
    const grad = ctx.createRadialGradient(0, -r * 0.55, 0, 0, -r * 0.9, r * 0.6);
    grad.addColorStop(0, colorSet[0]);
    grad.addColorStop(1, colorSet[1]);
    ctx.fillStyle = grad;
    ctx.fill();
    ctx.restore();
  }
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.25, 0, Math.PI * 2);
  ctx.fillStyle = colorSet[2];
  ctx.fill();
  ctx.restore();
}

/* ---- Gambar kelopak tunggal ---- */
function drawSinglePetal(x, y, w, h, opacity, rot, color) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.globalAlpha = opacity;
  ctx.beginPath();
  ctx.ellipse(0, 0, w, h, 0, 0, Math.PI * 2);
  const grad = ctx.createRadialGradient(0, -h * 0.2, 0, 0, 0, h);
  grad.addColorStop(0, color[0]);
  grad.addColorStop(1, color[1]);
  ctx.fillStyle = grad;
  ctx.fill();
  ctx.restore();
}

/* ---- Gambar sparkle bintang ---- */
function drawSparkle(x, y, r, opacity, rot) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.globalAlpha = opacity;
  ctx.strokeStyle = '#f5e090';
  ctx.lineWidth = 0.8;
  for (let i = 0; i < 4; i++) {
    ctx.save();
    ctx.rotate((i * Math.PI) / 4);
    ctx.beginPath();
    ctx.moveTo(0, -r);
    ctx.lineTo(0, r);
    ctx.stroke();
    ctx.restore();
  }
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.25, 0, Math.PI * 2);
  ctx.fillStyle = '#fff8e0';
  ctx.fill();
  ctx.restore();
}

/* ---- Gambar debu emas (titik kecil) ---- */
function drawDust(x, y, r, opacity) {
  ctx.save();
  ctx.globalAlpha = opacity;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  const grad = ctx.createRadialGradient(x, y, 0, x, y, r);
  grad.addColorStop(0, 'rgba(255,245,180,0.9)');
  grad.addColorStop(1, 'rgba(201,151,58,0)');
  ctx.fillStyle = grad;
  ctx.fill();
  ctx.restore();
}

const colorSets = [
  ['#f5e090', '#d4a843', '#c9973a'],
  ['#fde8c8', '#e8a87c', '#c9713a'],
  ['#fff0d0', '#e8c97a', '#b8861a'],
  ['#fce4ec', '#f48fb1', '#c2607a'],  // pink halus
  ['#fdf6ec', '#f5deb3', '#c9973a'],  // krem hangat
];

const petalColors = [
  ['#f9e4b7', '#d4952a'],
  ['#fde8c8', '#c97848'],
  ['#fff0d0', '#b8a030'],
  ['#fce4ec', '#d47090'],
];

/* ---- Factory partikel ---- */
function makeFlower(spread) {
  return {
    type: 'flower',
    x: Math.random() * window.innerWidth,
    y: spread ? Math.random() * window.innerHeight : -30,
    r: 5 + Math.random() * 9,
    opacity: 0.07 + Math.random() * 0.18,
    speed: 0.2 + Math.random() * 0.5,
    drift: (Math.random() - 0.5) * 0.35,
    rot: Math.random() * Math.PI * 2,
    rotSpeed: (Math.random() - 0.5) * 0.016,
    sway: Math.random() * Math.PI * 2,
    swaySpeed: 0.005 + Math.random() * 0.01,
    swayAmt: 0.4 + Math.random() * 0.7,
    colorSet: colorSets[Math.floor(Math.random() * colorSets.length)],
  };
}

function makeSinglePetal(spread) {
  const c = petalColors[Math.floor(Math.random() * petalColors.length)];
  return {
    type: 'petal',
    x: Math.random() * window.innerWidth,
    y: spread ? Math.random() * window.innerHeight : -20,
    w: 2 + Math.random() * 5,
    h: 4 + Math.random() * 9,
    opacity: 0.12 + Math.random() * 0.3,
    speed: 0.3 + Math.random() * 0.6,
    drift: (Math.random() - 0.5) * 0.5,
    rot: Math.random() * Math.PI * 2,
    rotSpeed: (Math.random() - 0.5) * 0.035,
    sway: Math.random() * Math.PI * 2,
    swaySpeed: 0.007 + Math.random() * 0.015,
    swayAmt: 0.5 + Math.random() * 1.0,
    color: c,
  };
}

function makeSparkle(spread) {
  return {
    type: 'sparkle',
    x: Math.random() * window.innerWidth,
    y: spread ? Math.random() * window.innerHeight : -10,
    r: 1.5 + Math.random() * 3.5,
    opacity: 0,
    maxOpacity: 0.15 + Math.random() * 0.35,
    speed: 0.15 + Math.random() * 0.4,
    drift: (Math.random() - 0.5) * 0.2,
    rot: Math.random() * Math.PI * 2,
    rotSpeed: (Math.random() - 0.5) * 0.025,
    sway: Math.random() * Math.PI * 2,
    swaySpeed: 0.004 + Math.random() * 0.009,
    swayAmt: 0.3 + Math.random() * 0.8,
    twinkle: 0,
    twinkleSpeed: 0.03 + Math.random() * 0.05,
  };
}

function makeDust(spread) {
  return {
    type: 'dust',
    x: Math.random() * window.innerWidth,
    y: spread ? Math.random() * window.innerHeight : -8,
    r: 0.8 + Math.random() * 2.2,
    opacity: 0.06 + Math.random() * 0.15,
    speed: 0.1 + Math.random() * 0.3,
    drift: (Math.random() - 0.5) * 0.3,
    sway: Math.random() * Math.PI * 2,
    swaySpeed: 0.003 + Math.random() * 0.008,
    swayAmt: 0.8 + Math.random() * 1.5,
  };
}

/* ---- Populasi partikel ---- */
const particles = [
  ...Array.from({ length: 22 }, () => makeFlower(true)),
  ...Array.from({ length: 28 }, () => makeSinglePetal(true)),
  ...Array.from({ length: 18 }, () => makeSparkle(true)),
  ...Array.from({ length: 24 }, () => makeDust(true)),
];

/* ---- Loop animasi ---- */
function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  particles.forEach(p => {
    p.sway += p.swaySpeed;
    p.x += Math.sin(p.sway) * p.swayAmt + p.drift;
    p.y += p.speed;

    if (p.type === 'flower') {
      p.rot += p.rotSpeed;
      drawPetal(p.x, p.y, p.r, p.opacity, p.rot, p.colorSet);
      if (p.y > canvas.height + 50) Object.assign(p, makeFlower(false));

    } else if (p.type === 'petal') {
      p.rot += p.rotSpeed;
      drawSinglePetal(p.x, p.y, p.w, p.h, p.opacity, p.rot, p.color);
      if (p.y > canvas.height + 30) Object.assign(p, makeSinglePetal(false));

    } else if (p.type === 'sparkle') {
      p.rot += p.rotSpeed;
      p.twinkle += p.twinkleSpeed;
      p.opacity = p.maxOpacity * (0.5 + 0.5 * Math.sin(p.twinkle));
      drawSparkle(p.x, p.y, p.r, p.opacity, p.rot);
      if (p.y > canvas.height + 20) Object.assign(p, makeSparkle(false));

    } else if (p.type === 'dust') {
      drawDust(p.x, p.y, p.r, p.opacity);
      if (p.y > canvas.height + 15) Object.assign(p, makeDust(false));
    }
  });

  requestAnimationFrame(animate);
}
animate();


/* ==========================================
   2. HERO ENTRANCE — cinematic staggered
   ========================================== */
window.addEventListener('DOMContentLoaded', () => {
  // Semua elemen hero masuk dengan urutan sinematik
  const sequence = [
    { sel: '.hero-title',   delay: 0,    from: 'translateY(-30px) scale(0.96)', dur: 1.1 },
    { sel: '.ornament:first-of-type', delay: 0.25, from: 'translateY(16px)', dur: 0.9 },
    { sel: '.photo-wrap',  delay: 0.45,  from: 'translateY(24px) scale(0.93)', dur: 1.2 },
    { sel: '.ornament:last-of-type',  delay: 0.7,  from: 'translateY(16px)', dur: 0.9 },
    { sel: '.hero-quote',  delay: 0.85,  from: 'translateY(20px)', dur: 0.95 },
    { sel: '.hero-sub',    delay: 1.05,  from: 'translateY(14px)', dur: 0.85 },
    { sel: '.hero-btns',   delay: 1.2,   from: 'translateY(18px) scale(0.97)', dur: 0.85 },
  ];

  sequence.forEach(({ sel, delay, from, dur }) => {
    const el = document.querySelector(sel);
    if (!el) return;
    el.style.opacity = '0';
    el.style.transform = from;
    el.style.transition = `opacity ${dur}s cubic-bezier(.22,.68,0,1.05) ${delay}s, transform ${dur}s cubic-bezier(.22,.68,0,1.15) ${delay}s`;
    requestAnimationFrame(() => requestAnimationFrame(() => {
      el.style.opacity = '1';
      el.style.transform = 'none';
    }));
  });

  // Efek shimmer muncul di foto saat load
  setTimeout(() => {
    const photoCircle = document.querySelector('.photo-circle');
    if (photoCircle) {
      photoCircle.classList.add('photo-revealed');
    }
  }, 800);
});


/* ==========================================
   3. GALLERY — 30 cards
   ========================================== */
function makeFlowerFrameSVG() {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('viewBox', '0 0 200 260');
  svg.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
  svg.classList.add('card-flower-frame');

  const defs = document.createElementNS(ns, 'defs');
  const grad = document.createElementNS(ns, 'linearGradient');
  grad.setAttribute('id', 'flGold');
  grad.setAttribute('x1', '0%'); grad.setAttribute('y1', '0%');
  grad.setAttribute('x2', '100%'); grad.setAttribute('y2', '100%');
  [['0%','#f5e090'],['40%','#c9973a'],['70%','#e8c97a'],['100%','#8b6220']].forEach(([o,c])=>{
    const s = document.createElementNS(ns, 'stop');
    s.setAttribute('offset', o); s.setAttribute('stop-color', c);
    grad.appendChild(s);
  });
  defs.appendChild(grad);
  svg.appendChild(defs);

  function drawFlower(cx, cy, r, rotate) {
    const g = document.createElementNS(ns, 'g');
    g.setAttribute('transform', `translate(${cx},${cy}) rotate(${rotate})`);
    for (let i = 0; i < 5; i++) {
      const angle = (i / 5) * Math.PI * 2;
      const ex = Math.cos(angle) * r * 0.72;
      const ey = Math.sin(angle) * r * 0.72;
      const el = document.createElementNS(ns, 'ellipse');
      el.setAttribute('cx', ex); el.setAttribute('cy', ey);
      el.setAttribute('rx', r * 0.38); el.setAttribute('ry', r * 0.58);
      el.setAttribute('transform', `rotate(${(angle*180/Math.PI)+90},${ex},${ey})`);
      el.setAttribute('fill', 'url(#flGold)');
      el.setAttribute('opacity', '0.9');
      g.appendChild(el);
    }
    const dot = document.createElementNS(ns, 'circle');
    dot.setAttribute('cx', 0); dot.setAttribute('cy', 0);
    dot.setAttribute('r', r * 0.28);
    dot.setAttribute('fill', '#c9973a');
    g.appendChild(dot);
    return g;
  }

  function drawLeaf(cx, cy, r, angle) {
    const g = document.createElementNS(ns, 'g');
    g.setAttribute('transform', `translate(${cx},${cy}) rotate(${angle})`);
    const el = document.createElementNS(ns, 'ellipse');
    el.setAttribute('cx', 0); el.setAttribute('cy', 0);
    el.setAttribute('rx', r * 0.32); el.setAttribute('ry', r * 0.7);
    el.setAttribute('fill', '#b8a040'); el.setAttribute('opacity', '0.55');
    g.appendChild(el);
    return g;
  }

  function drawDiamond(cx, cy, s) {
    const d = document.createElementNS(ns, 'rect');
    d.setAttribute('x', cx - s); d.setAttribute('y', cy - s);
    d.setAttribute('width', s*2); d.setAttribute('height', s*2);
    d.setAttribute('fill', '#e8c97a'); d.setAttribute('opacity', '0.75');
    d.setAttribute('transform', `rotate(45,${cx},${cy})`);
    return d;
  }

  const border = document.createElementNS(ns, 'rect');
  border.setAttribute('x', '10'); border.setAttribute('y', '10');
  border.setAttribute('width', '180'); border.setAttribute('height', '240');
  border.setAttribute('rx', '8');
  border.setAttribute('fill', 'none');
  border.setAttribute('stroke', 'url(#flGold)');
  border.setAttribute('stroke-width', '0.7');
  border.setAttribute('opacity', '0.5');
  svg.appendChild(border);

  [[100,4],[100,256],[4,130],[196,130],
   [33,10],[167,10],[33,250],[167,250],
   [10,47],[10,213],[190,47],[190,213]].forEach(([x,y])=>{
    svg.appendChild(drawDiamond(x, y, 2.5));
  });

  const leafData = [
    [30,10,6,-40],[10,30,6,50],
    [170,10,6,40],[190,30,6,-50],
    [30,250,6,40],[10,220,6,-50],
    [170,250,6,-40],[190,220,6,50],
  ];
  leafData.forEach(([cx,cy,r,a])=>svg.appendChild(drawLeaf(cx,cy,r,a)));

  const corners  = [[18,18,11,0],[182,18,11,0],[18,242,11,0],[182,242,11,0]];
  const midEdge  = [[100,12,8,0],[100,248,8,0],[12,130,8,90],[188,130,8,90]];
  const quarter  = [
    [55,12,6.5,0],[145,12,6.5,0],[55,248,6.5,0],[145,248,6.5,0],
    [12,70,6.5,90],[12,195,6.5,90],[188,70,6.5,90],[188,195,6.5,90],
  ];
  [...corners, ...midEdge, ...quarter].forEach(([cx,cy,r,rot])=>{
    svg.appendChild(drawFlower(cx, cy, r, rot));
  });

  return svg;
}

const captions = [
  "Senyummu selalu punya cara menenangkan segalanya.",
  "Cantikmu sederhana, tapi rasanya begitu dalam.",
  "Aku selalu menemukan rumah di matamu.",
  "Setiap fotomu adalah alasan untuk tersenyum hari ini.",
  "Kamu indah di setiap momen, tanpa terkecuali.",
  "Matamu menyimpan cahaya yang tidak dimiliki bintang mana pun.",
  "Kehadiranmu mengubah hari biasa menjadi sesuatu yang berharga.",
  "Kamu adalah jawaban dari doa-doa yang bahkan belum sempat aku ucapkan.",
  "Dalam setiap gambar ini, aku melihat alasan untuk terus bersyukur.",
  "Tawamu adalah melodi yang ingin aku dengar seumur hidup.",
  "Kamu bukan sekadar cantik — kamu hangat dan sungguh-sungguh nyata.",
  "Dunia terasa lebih baik hanya karena kamu ada di dalamnya.",
  "Aku tidak butuh alasan untuk mencintaimu — kamu sendiri sudah cukup.",
  "Setiap kenangan bersamamu terasa seperti halaman terbaik dari sebuah buku.",
  "Kamu adalah musim yang ingin aku rasakan selamanya.",
  "Hadir bersamamu adalah hadiah yang tidak bisa dibungkus kata-kata.",
  "Kecantikanmu bukan hanya di wajah, tapi di cara kamu peduli.",
  "Aku bersyukur setiap hari karena jalanku bersilang denganmu.",
  "Caramu tertawa itu — tidak ada yang bisa menggantikannya.",
  "Dengan kamu, aku belajar bahwa cinta itu tenang, bukan ribut.",
  "Kamu adalah salah satu alasan aku percaya pada hal-hal indah.",
  "Di antara semua hal yang aku sukai, kamu yang paling aku sayangi.",
  "Kelembutanmu adalah hal yang paling aku rindukan setiap hari.",
  "Kamu hadir, dan tiba-tiba semua terasa pada tempatnya.",
  "Foto ini tidak bisa menangkap betapa berharganya kamu bagiku.",
  "Bersamamu, setiap momen biasa jadi sesuatu yang aku kenang.",
  "Kamu adalah warna yang membuat hidupku lebih berarti.",
  "Aku mencintaimu bukan karena sempurna, tapi karena kamu Kayla.",
  "Setiap hari bersamamu adalah cerita yang ingin terus aku tulis.",
  "Terima kasih sudah menjadi yang terbaik — untukku, selalu.",
];

const grid = document.getElementById('galleryGrid');
const allCards = [];

captions.forEach((caption, i) => {
  const num = i + 1;
  const card = document.createElement('div');
  card.className = 'gallery-card';
  card.dataset.index = i;

  const frame = document.createElement('div');
  frame.className = 'card-frame';

  ['tl', 'tr', 'bl', 'br'].forEach(pos => {
    const c = document.createElement('div');
    c.className = `card-corner ${pos}`;
    frame.appendChild(c);
  });

  const overlay = document.createElement('div');
  overlay.className = 'card-overlay';
  frame.appendChild(overlay);

  const badge = document.createElement('div');
  badge.className = 'card-badge';
  badge.textContent = num;
  frame.appendChild(badge);

  const zoomIcon = document.createElement('div');
  zoomIcon.className = 'card-zoom-icon';
  zoomIcon.innerHTML = `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
    <circle cx="11" cy="11" r="7"/><line x1="16.5" y1="16.5" x2="22" y2="22"/>
    <line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/>
  </svg>`;
  frame.appendChild(zoomIcon);

  const img = document.createElement('img');
  img.src = `img/foto${num}.jpg`;
  img.alt = `Kayla — momen ke-${num}`;
  img.loading = 'lazy';
  img.onerror = function () {
    this.style.display = 'none';
    frame.style.background =
      'linear-gradient(145deg, #fdf3e3 0%, #f0d080 60%, #e8c97a 100%)';
  };
  frame.appendChild(img);

  const cap = document.createElement('p');
  cap.className = 'card-caption';
  cap.textContent = caption;

  const wrap = document.createElement('div');
  wrap.className = 'card-wrap';
  wrap.appendChild(frame);
  wrap.appendChild(makeFlowerFrameSVG());

  card.appendChild(wrap);
  card.appendChild(cap);
  grid.appendChild(card);
  allCards.push({ img: img.src, caption, num });

  frame.addEventListener('click', () => openLightbox(i));
});


/* ==========================================
   4. LIGHTBOX
   ========================================== */
let currentIndex = 0;

const lb = document.createElement('div');
lb.id = 'lightbox';
lb.innerHTML = `
  <div class="lb-backdrop"></div>
  <div class="lb-container">
    <button class="lb-close" aria-label="Tutup">✕</button>
    <button class="lb-nav lb-prev" aria-label="Sebelumnya">&#8249;</button>
    <button class="lb-nav lb-next" aria-label="Berikutnya">&#8250;</button>
    <div class="lb-img-wrap">
      <img class="lb-img" src="" alt="" />
      <div class="lb-shine"></div>
    </div>
    <div class="lb-footer">
      <span class="lb-num"></span>
      <p class="lb-caption"></p>
    </div>
  </div>
`;
document.body.appendChild(lb);

const lbImg    = lb.querySelector('.lb-img');
const lbCap    = lb.querySelector('.lb-caption');
const lbNum    = lb.querySelector('.lb-num');
const lbClose  = lb.querySelector('.lb-close');
const lbPrev   = lb.querySelector('.lb-prev');
const lbNext   = lb.querySelector('.lb-next');
const lbWrap   = lb.querySelector('.lb-img-wrap');

function openLightbox(index) {
  currentIndex = index;
  updateLightbox(true);
  lb.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  lb.classList.remove('active');
  document.body.style.overflow = '';
}

function updateLightbox(instant) {
  const data = allCards[currentIndex];
  if (!instant) {
    lbWrap.style.opacity = '0';
    lbWrap.style.transform = 'scale(0.96)';
    setTimeout(() => {
      lbImg.src = data.img;
      lbCap.textContent = data.caption;
      lbNum.textContent = `${data.num} / ${allCards.length}`;
      lbWrap.style.opacity = '1';
      lbWrap.style.transform = 'scale(1)';
    }, 180);
  } else {
    lbImg.src = data.img;
    lbCap.textContent = data.caption;
    lbNum.textContent = `${data.num} / ${allCards.length}`;
  }
}

lbClose.addEventListener('click', closeLightbox);
lb.querySelector('.lb-backdrop').addEventListener('click', closeLightbox);

lbNext.addEventListener('click', () => {
  currentIndex = (currentIndex + 1) % allCards.length;
  updateLightbox(false);
});

lbPrev.addEventListener('click', () => {
  currentIndex = (currentIndex - 1 + allCards.length) % allCards.length;
  updateLightbox(false);
});

document.addEventListener('keydown', e => {
  if (!lb.classList.contains('active')) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowRight') { currentIndex = (currentIndex + 1) % allCards.length; updateLightbox(false); }
  if (e.key === 'ArrowLeft')  { currentIndex = (currentIndex - 1 + allCards.length) % allCards.length; updateLightbox(false); }
});

let touchStartX = 0;
lb.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
lb.addEventListener('touchend', e => {
  const diff = touchStartX - e.changedTouches[0].clientX;
  if (Math.abs(diff) > 50) {
    if (diff > 0) { currentIndex = (currentIndex + 1) % allCards.length; }
    else          { currentIndex = (currentIndex - 1 + allCards.length) % allCards.length; }
    updateLightbox(false);
  }
});


/* ==========================================
   5. SCROLL REVEAL — staggered wave
   ========================================== */
const revStyle = document.createElement('style');
revStyle.textContent = `
  .gallery-card {
    opacity: 0;
    transform: translateY(36px) scale(0.96);
    transition: opacity 0.75s cubic-bezier(.22,.68,0,1.1), transform 0.75s cubic-bezier(.22,.68,0,1.2);
  }
  .gallery-card.visible {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
`;
document.head.appendChild(revStyle);

const obs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      obs.unobserve(e.target);
    }
  });
}, { threshold: 0.07 });

document.querySelectorAll('.gallery-card').forEach((card, i) => {
  card.style.transitionDelay = `${(i % 4) * 100}ms`;
  obs.observe(card);
});


/* ==========================================
   6. PARALLAX HERO + mouse tilt foto
   ========================================== */
const heroInner = document.querySelector('.hero-inner');
const photoWrap = document.querySelector('.photo-wrap');

window.addEventListener('scroll', () => {
  const y = window.scrollY;
  if (heroInner) heroInner.style.transform = `translateY(${y * 0.16}px)`;
}, { passive: true });

// Tilt foto saat mouse hover (desktop)
if (photoWrap) {
  document.addEventListener('mousemove', e => {
    const rect = photoWrap.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = (e.clientX - cx) / (window.innerWidth / 2);
    const dy = (e.clientY - cy) / (window.innerHeight / 2);
    const dist = Math.sqrt(dx*dx + dy*dy);
    if (dist < 1.4) {
      photoWrap.style.transform = `perspective(800px) rotateY(${dx * 6}deg) rotateX(${-dy * 5}deg) scale(1.02)`;
    } else {
      photoWrap.style.transform = '';
    }
  });
  photoWrap.addEventListener('mouseleave', () => {
    photoWrap.style.transition = 'transform 0.6s cubic-bezier(.22,.68,0,1.2)';
    photoWrap.style.transform = '';
  });
  photoWrap.addEventListener('mouseenter', () => {
    photoWrap.style.transition = 'transform 0.15s ease';
  });
}


/* ==========================================
   7. CURSOR SPARKLE — jejak bintang di mouse
   ========================================== */
const sparkleCursor = (() => {
  const pool = [];
  let frame = 0;

  function createDot(x, y) {
    const dot = document.createElement('div');
    dot.style.cssText = `
      position:fixed; pointer-events:none; z-index:9999;
      left:${x}px; top:${y}px;
      width:5px; height:5px;
      border-radius:50%;
      background: radial-gradient(circle, #f5e090, #c9973a);
      transform: translate(-50%,-50%) scale(1);
      opacity: 0.7;
      transition: transform 0.6s ease, opacity 0.6s ease;
    `;
    document.body.appendChild(dot);
    pool.push(dot);
    requestAnimationFrame(() => {
      dot.style.transform = `translate(-50%,-50%) scale(0) translateY(-${10 + Math.random()*15}px)`;
      dot.style.opacity = '0';
    });
    setTimeout(() => {
      dot.remove();
      const idx = pool.indexOf(dot);
      if (idx > -1) pool.splice(idx, 1);
    }, 650);
  }

  let lastX = 0, lastY = 0;
  document.addEventListener('mousemove', e => {
    frame++;
    if (frame % 3 !== 0) return; // throttle: setiap 3 frame
    const dx = e.clientX - lastX;
    const dy = e.clientY - lastY;
    if (Math.abs(dx) + Math.abs(dy) < 4) return;
    lastX = e.clientX; lastY = e.clientY;
    createDot(e.clientX, e.clientY);
  });
})();


/* ==========================================
   8. SURAT CINTA — modal amplop
   ========================================== */
const letterBtn   = document.getElementById('letterBtn');
const letterModal = document.getElementById('letterModal');
const letterClose = document.getElementById('letterClose');
const envelope    = document.getElementById('envelope');
const envBody     = envelope?.querySelector('.env-body');
const letterPaper = document.getElementById('letterPaper');

function openLetterModal() {
  letterModal.classList.add('active');
  document.body.style.overflow = 'hidden';
  envelope.classList.remove('hide', 'open');
  letterPaper.classList.remove('visible');
}

function closeLetterModal() {
  letterPaper.classList.remove('visible');
  setTimeout(() => {
    envelope.classList.remove('hide', 'open');
    letterModal.classList.remove('active');
    document.body.style.overflow = '';
  }, 400);
}

if (envBody) {
  envBody.addEventListener('click', () => {
    if (envelope.classList.contains('open')) return;
    envelope.classList.add('open');
    setTimeout(() => {
      envelope.classList.add('hide');
      letterPaper.classList.add('visible');
    }, 700);
  });
}

if (letterBtn)   letterBtn.addEventListener('click', openLetterModal);
if (letterClose) letterClose.addEventListener('click', closeLetterModal);

letterModal?.querySelector('.letter-backdrop')
  ?.addEventListener('click', closeLetterModal);

document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && letterModal?.classList.contains('active')) {
    closeLetterModal();
  }
});
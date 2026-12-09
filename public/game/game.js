'use strict';
/* 독립의 씨앗 · 역사 퀴즈 과일 합치기 */

const $ = id => document.getElementById(id);
const W = 360, H = 470, DANGER_Y = 78, HOLD_Y = 42;
const SAVE_KEY = 'seeds-v2-save';
const RECORD_KEY = 'seeds-v2-records';
const PREF_KEY = 'seeds-v2-prefs';

/* ---------- 과일 ---------- */
const FRUITS = {
  jujube:     {name:'대추', r:19, c:['#ec8a72','#a8301f','#5a120c']},
  maesil:     {name:'매실', r:26, c:['#e2f59a','#90bf42','#4a781c']},
  persimmon:  {name:'감',   r:34, c:['#ffc777','#f07d1f','#a4400b']},
  apple:      {name:'사과', r:43, c:['#ff9a88','#d8352e','#7a1313']},
  pear:       {name:'배',   r:52, c:['#fff3b4','#dcb24c','#94691c']},
  chamoe:     {name:'참외', r:62, c:['#fff58c','#f2c21a','#ad7f07']},
  watermelon: {name:'수박', r:72, c:['#8bd884','#3b923d','#1a4f1e']},
};
const CHAINS = {
  short: ['jujube','maesil','persimmon','apple','pear','watermelon'],
  long:  ['jujube','maesil','persimmon','apple','pear','chamoe','watermelon'],
};

/* ---------- 문제 ---------- */
const ERA_OF = cat => {
  if (['개항기','대한제국','국권 피탈'].includes(cat)) return 'open';
  if (['1910년대','독립운동','1920년대','1930년대','일제강점기 사회','일제강점기 문화','전시 동원','1940년대'].includes(cat)) return 'colonial';
  return 'modern';
};
const QUESTIONS = {};
basicQuestions.forEach((q, i) => {
  QUESTIONS['b' + i] = {id:'b' + i, cat:q[0], q:q[1], a:q[2], wrong:q[3].split('|'), hint:q[4], expl:q[5], src:basicSources[q[6]] || ''};
});
examQuestions.forEach((q, i) => {
  QUESTIONS['e' + i] = {id:'e' + i, cat:q[0], q:q[1], a:q[2], wrong:q[3].split('|'), hint:q[4], expl:q[5], src:q[6] || '', era:ERA_OF(q[0])};
});
function poolFor(mode, era) {
  return Object.values(QUESTIONS)
    .filter(q => mode === 'basic' ? q.id[0] === 'b' : q.id[0] === 'e' && (era === 'all' || q.era === era))
    .map(q => q.id);
}
const MODE_LABEL = {basic:'독립운동 이야기', exam:'한능검 심화'};
const ERA_LABEL = {all:'전체', open:'개항기·대한제국', colonial:'일제강점기', modern:'광복 이후'};

function shuffle(list) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

/* ---------- 상태 ---------- */
let S = null;            // 게임 상태
let bodies = [], particles = [], nextId = 1;
let phase = 'idle';      // ask | drop | reveal | wait | won | idle
let aimX = W / 2, aiming = false, shakeT = 0, comboT = 0, combo = 0, dangerMax = 0;
let tries = 0, currentChoices = [];
const prefs = Object.assign({music:false, sfx:true, name:''}, readJSON(PREF_KEY) || {});

function readJSON(key) { try { return JSON.parse(localStorage.getItem(key)); } catch { return null; } }
function writeJSON(key, v) { try { localStorage.setItem(key, JSON.stringify(v)); } catch {} }

const chain = () => CHAINS[S?.length || 'short'];
const lastK = () => chain().length - 1;
const kindOf = k => FRUITS[chain()[k]];
function randomStart() { const x = Math.random(); return x < .45 ? 0 : x < .8 ? 1 : 2; }

/* ---------- 소리 ---------- */
let ac = null, master = null, musicTimer = null;
function audio() {
  if (!ac) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ac = new AC(); master = ac.createGain(); master.gain.value = .9; master.connect(ac.destination);
  }
  if (ac.state === 'suspended') ac.resume();
  return ac;
}
function tone(freq, dur, type = 'sine', vol = .2, slide = null, delay = 0, out = master) {
  const a = audio(); if (!a) return;
  const t = a.currentTime + delay, o = a.createOscillator(), g = a.createGain();
  o.type = type; o.frequency.setValueAtTime(freq, t);
  if (slide) o.frequency.exponentialRampToValueAtTime(slide, t + dur);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + .01);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g); g.connect(out); o.start(t); o.stop(t + dur + .05);
}
const PENTA = [261.6, 293.7, 329.6, 392, 440, 523.3, 587.3, 659.3, 784, 880, 1046.5];
const sfx = {
  drop() { if (prefs.sfx) tone(300, .09, 'triangle', .18, 160); },
  merge(k) { if (!prefs.sfx) return; const f = PENTA[Math.min(k + 2, PENTA.length - 1)]; tone(f, .14, 'sine', .25); tone(f * 1.5, .22, 'triangle', .12, null, .05); },
  correct() { if (prefs.sfx) [523.3, 659.3, 784].forEach((f, i) => tone(f, .18, 'triangle', .16, null, i * .07)); },
  wrong() { if (prefs.sfx) { tone(196, .22, 'square', .05, 150); tone(185, .25, 'triangle', .1, 140, .02); } },
  bonus() { if (prefs.sfx) [659.3, 784, 1046.5, 1318.5].forEach((f, i) => tone(f, .16, 'sine', .14, null, i * .06)); },
  overflow() { if (prefs.sfx) tone(420, .5, 'sawtooth', .06, 90); },
  win() { if (!prefs.sfx) return; [392, 440, 523.3, 587.3, 659.3, 784, 880, 1046.5].forEach((f, i) => tone(f, .3, 'triangle', .14, null, i * .08)); [523.3, 659.3, 784].forEach(f => tone(f, 1.4, 'sine', .1, null, .7)); },
};
// 가야금 느낌의 짧은 오음계 선율(직접 생성)
function startMusic() {
  stopMusic(); const a = audio(); if (!a) return;
  const bus = a.createGain(); bus.gain.value = .5; bus.connect(master);
  let step = 0, pos = 4, next = a.currentTime + .1;
  const beat = 60 / 76 / 2;
  musicTimer = setInterval(() => {
    while (next < a.currentTime + .4) {
      if (step % 16 === 0) tone(130.8 * (step % 32 === 0 ? 1 : 1.125), beat * 7, 'sine', .07, null, next - a.currentTime, bus);
      if (step % 2 === 0 || Math.random() < .35) {
        pos = Math.max(0, Math.min(8, pos + [-2, -1, -1, 0, 1, 1, 2][Math.floor(Math.random() * 7)]));
        const f = PENTA[pos];
        tone(f, beat * 2.6, 'triangle', .06, f * .995, next - a.currentTime, bus);
        tone(f * 2, beat * 1.2, 'sine', .015, null, next - a.currentTime, bus);
      }
      step++; next += beat;
    }
  }, 120);
  musicTimer.bus = bus;
}
function stopMusic() { if (musicTimer) { clearInterval(musicTimer); try { musicTimer.bus.disconnect(); } catch {} musicTimer = null; } }

/* ---------- 과일 그리기 ---------- */
const spriteCache = new Map();
function sprite(key, r, blink, px) {
  const id = key + '|' + r + '|' + blink + '|' + px;
  let c = spriteCache.get(id);
  if (c) return c;
  const pad = 1.35, size = Math.ceil(r * 2 * pad * px);
  c = document.createElement('canvas'); c.width = c.height = size;
  const g = c.getContext('2d');
  g.translate(size / 2, size / 2); g.scale(px, px);
  drawFruit(g, key, r, blink);
  spriteCache.set(id, c);
  return c;
}
function fruitPath(g, key, r) {
  g.beginPath();
  if (key === 'jujube') g.ellipse(0, 0, r * .84, r, 0, 0, Math.PI * 2);
  else if (key === 'persimmon') g.ellipse(0, r * .04, r, r * .9, 0, 0, Math.PI * 2);
  else if (key === 'chamoe') g.ellipse(0, 0, r, r * .82, 0, 0, Math.PI * 2);
  else if (key === 'apple') {
    g.moveTo(0, -r * .72);
    g.bezierCurveTo(r * .55, -r * 1.12, r * 1.12, -r * .55, r * .98, r * .12);
    g.bezierCurveTo(r * .9, r * .72, r * .42, r * 1.02, 0, r * .9);
    g.bezierCurveTo(-r * .42, r * 1.02, -r * .9, r * .72, -r * .98, r * .12);
    g.bezierCurveTo(-r * 1.12, -r * .55, -r * .55, -r * 1.12, 0, -r * .72);
  } else if (key === 'pear') {
    g.moveTo(0, -r);
    g.bezierCurveTo(r * .5, -r, r * .62, -r * .45, r * .82, -r * .05);
    g.bezierCurveTo(r * 1.08, r * .45, r * .7, r, 0, r);
    g.bezierCurveTo(-r * .7, r, -r * 1.08, r * .45, -r * .82, -r * .05);
    g.bezierCurveTo(-r * .62, -r * .45, -r * .5, -r, 0, -r);
  } else g.arc(0, 0, r, 0, Math.PI * 2);
}
function leaf(g, x, y, s, rot, color = '#4f8a2a') {
  g.save(); g.translate(x, y); g.rotate(rot); g.fillStyle = color;
  g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(s * .6, -s * .55, s * 1.3, 0); g.quadraticCurveTo(s * .6, s * .45, 0, 0); g.fill();
  g.strokeStyle = '#ffffff40'; g.lineWidth = s * .08; g.beginPath(); g.moveTo(s * .1, 0); g.lineTo(s * 1.1, 0); g.stroke();
  g.restore();
}
function stem(g, x, y, len, w = 2.5) {
  g.strokeStyle = '#6b4423'; g.lineWidth = w; g.lineCap = 'round';
  g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + len * .2, y - len * .6, x + len * .35, y - len); g.stroke();
}
function drawFruit(g, key, r, blink = false) {
  const f = FRUITS[key], [hi, base, dark] = f.c;
  // 그림자
  g.save(); g.fillStyle = '#00000030'; g.beginPath(); g.ellipse(r * .06, r * .1, r * .98, r * .96, 0, 0, Math.PI * 2); g.filter = 'blur(2px)'; g.fill(); g.restore();
  fruitPath(g, key, r);
  const grad = g.createRadialGradient(-r * .35, -r * .45, r * .08, 0, 0, r * 1.05);
  grad.addColorStop(0, hi); grad.addColorStop(.55, base); grad.addColorStop(1, dark);
  g.fillStyle = grad; g.fill();
  g.save(); fruitPath(g, key, r); g.clip();
  if (key === 'watermelon') {
    g.strokeStyle = '#174a1bcc'; g.lineWidth = r * .13; g.lineJoin = 'round';
    for (let i = -3; i <= 3; i++) {
      const x0 = i * r * .3; g.beginPath(); g.moveTo(x0 * .6, -r * 1.05);
      for (let y = -r; y <= r * 1.05; y += r * .2) { const z = ((y / (r * .2)) | 0) % 2 ? r * .05 : -r * .05; g.lineTo(x0 * Math.sqrt(Math.max(.15, 1 - (y / r) ** 2)) + z, y); }
      g.stroke();
    }
  } else if (key === 'chamoe') {
    g.strokeStyle = '#fffbe6dd'; g.lineWidth = r * .07;
    for (let i = -2; i <= 2; i++) { g.beginPath(); g.moveTo(-r * .98, 0); g.quadraticCurveTo(0, i * r * .42, r * .98, 0); g.stroke(); }
  } else if (key === 'pear') {
    g.fillStyle = '#8a5a1a40';
    for (let i = 0; i < 26; i++) { const a = i * 2.4, d = (i * 37 % 100) / 100 * r * .85; g.beginPath(); g.arc(Math.cos(a) * d, Math.sin(a) * d, r * .022, 0, Math.PI * 2); g.fill(); }
  } else if (key === 'maesil') {
    const b = g.createRadialGradient(r * .35, r * .25, 0, r * .35, r * .25, r * .7); b.addColorStop(0, '#ffcf6aaa'); b.addColorStop(1, '#ffcf6a00');
    g.fillStyle = b; g.fillRect(-r, -r, r * 2, r * 2);
  } else if (key === 'jujube') {
    g.fillStyle = '#e8b25a55'; g.beginPath(); g.ellipse(-r * .2, r * .55, r * .5, r * .3, 0, 0, Math.PI * 2); g.fill();
  }
  g.restore();
  // 하이라이트
  g.fillStyle = '#ffffff55'; g.beginPath(); g.ellipse(-r * .38, -r * .45, r * .2, r * .11, -.6, 0, Math.PI * 2); g.fill();
  g.fillStyle = '#ffffff35'; g.beginPath(); g.arc(-r * .14, -r * .58, r * .05, 0, Math.PI * 2); g.fill();
  // 꼭지·잎
  if (key === 'persimmon') {
    g.fillStyle = '#3f6b22';
    for (let i = 0; i < 4; i++) { g.save(); g.translate(0, -r * .82); g.rotate(i * Math.PI / 2 + .4); g.beginPath(); g.ellipse(r * .2, 0, r * .24, r * .1, 0, 0, Math.PI * 2); g.fill(); g.restore(); }
    g.fillStyle = '#5a3a1a'; g.beginPath(); g.arc(0, -r * .84, r * .07, 0, Math.PI * 2); g.fill();
  } else if (key === 'apple') { stem(g, 0, -r * .7, r * .38, r * .09); leaf(g, r * .1, -r * .88, r * .36, -.5); }
  else if (key === 'pear') { stem(g, 0, -r * .95, r * .3, r * .08); leaf(g, r * .08, -r * 1.05, r * .3, -.3); }
  else if (key === 'maesil') { stem(g, 0, -r * .95, r * .3, r * .1); leaf(g, r * .05, -r * 1.05, r * .5, -.35); }
  else if (key === 'jujube') { stem(g, 0, -r * .98, r * .32, r * .12); }
  else if (key === 'watermelon') { stem(g, 0, -r * .97, r * .22, r * .07); }
  else if (key === 'chamoe') { g.fillStyle = '#7a5a14'; g.beginPath(); g.arc(-r * .97, 0, r * .05, 0, Math.PI * 2); g.fill(); }
  // 얼굴
  const ey = r * .06, ex = r * .27, er = Math.max(1.7, r * .075);
  g.fillStyle = '#2a1a12'; g.strokeStyle = '#2a1a12'; g.lineWidth = Math.max(1.3, r * .05); g.lineCap = 'round';
  if (blink) { g.beginPath(); g.moveTo(-ex - er, ey); g.lineTo(-ex + er, ey); g.moveTo(ex - er, ey); g.lineTo(ex + er, ey); g.stroke(); }
  else {
    g.beginPath(); g.arc(-ex, ey, er, 0, Math.PI * 2); g.arc(ex, ey, er, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#fff'; g.beginPath(); g.arc(-ex + er * .35, ey - er * .35, er * .35, 0, Math.PI * 2); g.arc(ex + er * .35, ey - er * .35, er * .35, 0, Math.PI * 2); g.fill();
  }
  g.beginPath(); g.arc(0, ey + r * .1, r * .11, .2 * Math.PI, .8 * Math.PI); g.stroke();
  g.fillStyle = '#ff6f6f40'; g.beginPath(); g.ellipse(-ex - r * .1, ey + r * .17, r * .12, r * .07, 0, 0, Math.PI * 2); g.ellipse(ex + r * .1, ey + r * .17, r * .12, r * .07, 0, 0, Math.PI * 2); g.fill();
}
function drawIcon(canvas, key, size) {
  const px = window.devicePixelRatio || 1, g = canvas.getContext('2d');
  canvas.width = canvas.height = Math.round(size * px);
  canvas.style.width = canvas.style.height = size + 'px';
  g.setTransform(px, 0, 0, px, 0, 0); g.clearRect(0, 0, size, size);
  const r = size / 2 / 1.3; g.translate(size / 2, size / 2 + r * .1); drawFruit(g, key, r);
}
function renderChain(el, keys, size, withNames) {
  el.replaceChildren();
  keys.forEach((key, i) => {
    if (i) { const a = document.createElement('li'); a.className = 'arrow'; a.textContent = '›'; a.setAttribute('aria-hidden', 'true'); el.append(a); }
    const li = document.createElement('li'), c = document.createElement('canvas'), s = document.createElement('span');
    li.dataset.k = i; drawIcon(c, key, size); s.textContent = FRUITS[key].name; li.append(c);
    if (withNames) li.append(s);
    li.title = FRUITS[key].name; el.append(li);
  });
}

/* ---------- 캔버스 ---------- */
const field = $('field'), ctx = field.getContext('2d'), arena = $('arena');
let viewScale = 1, px = 1;
function fit() {
  const rect = arena.getBoundingClientRect();
  if (!rect.width || !rect.height) return;
  viewScale = Math.min(rect.width / W, rect.height / H) * .97;
  px = window.devicePixelRatio || 1;
  field.style.width = W * viewScale + 'px'; field.style.height = H * viewScale + 'px';
  field.width = Math.round(W * viewScale * px); field.height = Math.round(H * viewScale * px);
}
new ResizeObserver(fit).observe(arena);
const spritePx = () => Math.min(3, Math.max(1, viewScale * px));

/* ---------- 물리 ---------- */
const GRAVITY = 1500, STEP = 1 / 120;
function addBody(k, x, y, vx = 0, vy = 0, grow = 0) {
  const b = {id:nextId++, k, r:kindOf(k).r, x, y, vx, vy, a:(Math.random() - .5) * .4, born:performance.now(), over:0, grow, blinkAt:performance.now() + 1500 + Math.random() * 4000};
  bodies.push(b); return b;
}
function physics(dt) {
  for (const b of bodies) {
    b.vy += GRAVITY * dt; b.vx *= .999; b.vy *= .999;
    b.x += b.vx * dt; b.y += b.vy * dt;
    b.a += b.vx * dt / b.r * .9;
  }
  const merges = [];
  for (let it = 0; it < 4; it++) {
    for (let i = 0; i < bodies.length; i++) {
      const A = bodies[i];
      for (let j = i + 1; j < bodies.length; j++) {
        const B = bodies[j];
        const dx = B.x - A.x, dy = B.y - A.y, rr = A.r + B.r, d2 = dx * dx + dy * dy;
        if (d2 >= rr * rr || d2 === 0) continue;
        if (A.k === B.k && A.k < lastK() && !A.dead && !B.dead && phase !== 'won') { A.dead = B.dead = true; merges.push([A, B]); continue; }
        if (A.dead || B.dead) continue;
        const d = Math.sqrt(d2), nx = dx / d, ny = dy / d, over = rr - d;
        const ma = A.r * A.r, mb = B.r * B.r, tot = ma + mb;
        A.x -= nx * over * mb / tot; A.y -= ny * over * mb / tot;
        B.x += nx * over * ma / tot; B.y += ny * over * ma / tot;
        const rel = (B.vx - A.vx) * nx + (B.vy - A.vy) * ny;
        if (rel < 0) {
          const jv = -(1.15) * rel / (1 / ma + 1 / mb);
          A.vx -= jv / ma * nx; A.vy -= jv / ma * ny; B.vx += jv / mb * nx; B.vy += jv / mb * ny;
          const tx = -ny, ty = nx, rt = (B.vx - A.vx) * tx + (B.vy - A.vy) * ty, f = rt * .08;
          A.vx += f * tx * mb / tot; A.vy += f * ty * mb / tot; B.vx -= f * tx * ma / tot; B.vy -= f * ty * ma / tot;
        }
      }
    }
    for (const b of bodies) {
      if (b.x < b.r) { b.x = b.r; if (b.vx < 0) b.vx *= -.25; }
      if (b.x > W - b.r) { b.x = W - b.r; if (b.vx > 0) b.vx *= -.25; }
      if (b.y > H - b.r) { b.y = H - b.r; if (b.vy > 0) b.vy *= -.15; b.vx *= .985; }
    }
  }
  if (merges.length) {
    bodies = bodies.filter(b => !b.dead);
    for (const [A, B] of merges) merge(A, B);
  }
  // 넘침 검사
  const now = performance.now(); dangerMax = 0;
  for (const b of bodies) {
    if (now - b.born > 1200 && b.y - b.r < DANGER_Y && Math.abs(b.vy) < 120) b.over += dt; else b.over = Math.max(0, b.over - dt * 2);
    dangerMax = Math.max(dangerMax, b.over);
  }
  if (dangerMax > 2.6 && phase !== 'won') overflow();
}
function merge(A, B) {
  const k = A.k + 1, x = (A.x + B.x) / 2, y = (A.y + B.y) / 2;
  const nb = addBody(k, x, y, (A.vx + B.vx) / 2, Math.min(A.vy, B.vy) / 2 - 140, 1);
  nb.born = performance.now() - 600;
  const pts = k * (k + 1) * 5;
  const now = performance.now();
  combo = now - comboT < 1200 ? combo + 1 : 1; comboT = now;
  const bonus = combo > 1 ? (combo - 1) * 10 : 0;
  addScore(pts + bonus);
  burst(x, y, kindOf(k).c[1], 10 + k * 4, kindOf(A.k).r);
  floatText(x, y - nb.r, '+' + (pts + bonus), '#fff3c4');
  if (combo > 1) floatText(x, y - nb.r - 22, combo + '연쇄!', '#ffd98a', 20);
  sfx.merge(k); if (navigator.vibrate && k >= 3) navigator.vibrate(15);
  shakeT = Math.max(shakeT, .08 + k * .03);
  if (k > S.highest) { S.highest = k; updateChainUI(); if (k < lastK()) toast(kindOf(k).name + ' 등장! 수박까지 ' + (lastK() - k) + '단계'); }
  if (k === lastK()) win(nb);
}
function overflow() {
  const removed = bodies.filter(b => b.y - b.r < DANGER_Y + 6);
  bodies = bodies.filter(b => !removed.includes(b));
  for (const b of removed) burst(b.x, b.y, kindOf(b.k).c[1], 12, b.r);
  for (const b of bodies) b.over = 0;
  sfx.overflow(); shakeT = .35; dangerMax = 0;
  toast('상자가 넘쳐서 위쪽 과일 ' + removed.length + '개가 흩어졌어요');
  save();
}

/* ---------- 효과 ---------- */
function burst(x, y, color, n, r) {
  for (let i = 0; i < n; i++) {
    const a = Math.random() * Math.PI * 2, s = 80 + Math.random() * 260;
    particles.push({x, y, vx:Math.cos(a) * s, vy:Math.sin(a) * s - 80, life:.6 + Math.random() * .4, t:0, color, size:2 + Math.random() * 4, g:600});
  }
  particles.push({x, y, ring:true, r0:r * .6, life:.35, t:0, color:'#fff8ea'});
}
function floatText(x, y, text, color, size = 16) { particles.push({x, y, text, color, size, life:1, t:0, vy:-50}); }
function confetti() {
  const colors = ['#ffd98a', '#ff8f7a', '#7fd38a', '#8bc7ff', '#fff8ea', '#3b923d'];
  for (let i = 0; i < 160; i++) {
    particles.push({x:Math.random() * W, y:-20 - Math.random() * 200, vx:(Math.random() - .5) * 120, vy:60 + Math.random() * 160, life:3 + Math.random() * 1.5, t:0, color:colors[i % colors.length], size:3 + Math.random() * 4, g:90, rect:true, rot:Math.random() * 6});
  }
}
let toastTimer;
function toast(text, ms = 2200) {
  const t = $('toast'); t.textContent = text; t.classList.add('show');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), ms);
}

/* ---------- 렌더링 ---------- */
let last = 0, acc = 0, rafId = 0;
function loop(t) {
  rafId = requestAnimationFrame(loop);
  const dt = Math.min(.05, (t - last) / 1000 || 0); last = t;
  if (phase !== 'idle') {
    acc += dt; let n = 0;
    while (acc >= STEP && n < 10) { physics(STEP); acc -= STEP; n++; }
    if (n === 10) acc = 0;
  }
  for (const p of particles) {
    p.t += dt;
    if (p.ring || p.text) { if (p.text) p.y += p.vy * dt; continue; }
    p.vy += p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; if (p.rect) p.rot += dt * 6;
  }
  particles = particles.filter(p => p.t < p.life);
  shakeT = Math.max(0, shakeT - dt);
  draw(t);
}
function draw(t) {
  const s = viewScale * px;
  ctx.setTransform(s, 0, 0, s, 0, 0);
  if (shakeT > 0) ctx.translate((Math.random() - .5) * shakeT * 18, (Math.random() - .5) * shakeT * 18);
  // 상자 배경
  const bg = ctx.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#1d4a41'); bg.addColorStop(1, '#0f2b26');
  ctx.fillStyle = bg; ctx.fillRect(-20, -20, W + 40, H + 40);
  ctx.strokeStyle = '#ffffff08'; ctx.lineWidth = 1;
  for (let x = 30; x < W; x += 30) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
  const glow = ctx.createRadialGradient(W * .5, H * 1.05, 10, W * .5, H, H * .8); glow.addColorStop(0, '#ffd98a1c'); glow.addColorStop(1, '#ffd98a00');
  ctx.fillStyle = glow; ctx.fillRect(0, 0, W, H);
  // 위험선
  const danger = Math.min(1, dangerMax / 2.6);
  ctx.save(); ctx.setLineDash([8, 7]); ctx.lineWidth = 2;
  ctx.strokeStyle = danger > 0 ? `rgba(255,${143 - danger * 80},${122 - danger * 80},${.45 + .5 * Math.abs(Math.sin(t / (120 - danger * 60))) * danger + .1})` : '#ffffff30';
  ctx.beginPath(); ctx.moveTo(0, DANGER_Y); ctx.lineTo(W, DANGER_Y); ctx.stroke(); ctx.restore();
  // 들고 있는 과일 + 안내선
  const sp = spritePx(), now = performance.now();
  if (S && (phase === 'ask' || phase === 'drop' || phase === 'reveal')) {
    const k = S.held, r = kindOf(k).r, x = clampAim(aimX, r);
    if (phase === 'drop') {
      let yHit = H;
      for (const b of bodies) { const dx = Math.abs(b.x - x); if (dx < b.r + r * .3) yHit = Math.min(yHit, b.y - Math.sqrt(Math.max(0, (b.r) ** 2 - dx * dx))); }
      ctx.save(); ctx.strokeStyle = '#fff8ea66'; ctx.setLineDash([3, 7]); ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(x, HOLD_Y + r); ctx.lineTo(x, yHit); ctx.stroke(); ctx.restore();
    }
    ctx.globalAlpha = phase === 'drop' ? 1 : .35;
    const bob = phase === 'drop' ? Math.sin(t / 220) * 2 : 0;
    drawSprite(chain()[k], r, false, x, HOLD_Y + bob, 0, 1, sp);
    ctx.globalAlpha = 1;
  }
  // 과일
  for (const b of bodies) {
    if (b.grow > 0) b.grow = Math.max(0, b.grow - 1 / 9);
    const blink = now > b.blinkAt; if (now > b.blinkAt + 140) b.blinkAt = now + 2000 + Math.random() * 4000;
    drawSprite(chain()[b.k], b.r, blink, b.x, b.y, b.a, 1 - b.grow * .35 + Math.sin((1 - b.grow) * Math.PI) * .12 * (b.grow > 0), sp);
  }
  // 파티클
  for (const p of particles) {
    const life = 1 - p.t / p.life;
    if (p.ring) { ctx.strokeStyle = p.color; ctx.globalAlpha = life; ctx.lineWidth = 3 * life; ctx.beginPath(); ctx.arc(p.x, p.y, p.r0 + p.t * 260, 0, Math.PI * 2); ctx.stroke(); }
    else if (p.text) { ctx.globalAlpha = Math.min(1, life * 2); ctx.fillStyle = p.color; ctx.font = `800 ${p.size}px ${FONT}`; ctx.textAlign = 'center'; ctx.strokeStyle = '#0f2b26'; ctx.lineWidth = 4; ctx.strokeText(p.text, p.x, p.y); ctx.fillText(p.text, p.x, p.y); }
    else if (p.rect) { ctx.globalAlpha = Math.min(1, life * 2); ctx.fillStyle = p.color; ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2); ctx.restore(); }
    else { ctx.globalAlpha = life; ctx.fillStyle = p.color; ctx.beginPath(); ctx.arc(p.x, p.y, p.size * life, 0, Math.PI * 2); ctx.fill(); }
  }
  ctx.globalAlpha = 1;
}
function drawSprite(key, r, blink, x, y, a, scale, sp) {
  const img = sprite(key, r, blink, sp), size = img.width / sp;
  ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.scale(scale, scale);
  ctx.drawImage(img, -size / 2, -size / 2, size, size); ctx.restore();
}
const FONT = '"Pretendard Variable", Pretendard, "Malgun Gothic", sans-serif';
const clampAim = (x, r) => Math.max(r + 1, Math.min(W - r - 1, x));

/* ---------- 입력 ---------- */
function toLogical(e) { const rc = field.getBoundingClientRect(); return (e.clientX - rc.left) / rc.width * W; }
field.addEventListener('pointerdown', e => {
  audio();
  if (phase === 'drop') { aiming = true; aimX = toLogical(e); field.setPointerCapture(e.pointerId); }
  else if (phase === 'ask' || phase === 'reveal') toast('문제를 맞히면 과일을 떨어뜨릴 수 있어요', 1600);
});
field.addEventListener('pointermove', e => { if (aiming || (e.pointerType === 'mouse' && phase !== 'won')) aimX = toLogical(e); });
field.addEventListener('pointerup', e => { if (aiming) { aiming = false; aimX = toLogical(e); dropHeld(); } });
field.addEventListener('pointercancel', () => { aiming = false; });
document.addEventListener('keydown', e => {
  if ($('game').hidden || $('dialog').open || !$('win').hidden) return;
  if (phase === 'ask' && /^[1-5]$/.test(e.key)) { const b = $('choices').children[+e.key - 1]; if (b && !b.disabled) b.click(); }
  if (phase === 'drop') {
    const r = kindOf(S.held).r;
    if (e.key === 'ArrowLeft') { aimX = clampAim(aimX, r) - 14; e.preventDefault(); }
    if (e.key === 'ArrowRight') { aimX = clampAim(aimX, r) + 14; e.preventDefault(); }
    if (e.key === ' ' || e.key === 'Enter' || e.key === 'ArrowDown') { e.preventDefault(); dropHeld(); }
  }
});
function dropHeld() {
  if (phase !== 'drop') return;
  const k = S.held, r = kindOf(k).r;
  addBody(k, clampAim(aimX, r), HOLD_Y, 0, 60);
  sfx.drop();
  S.held = S.next; S.next = randomStart(); drawNext();
  phase = 'wait'; field.classList.remove('ready');
  setTimeout(() => { if (phase === 'wait') { save(); nextQuestion(); } }, 650);
}

/* ---------- 퀴즈 ---------- */
function addScore(n) { S.score += n; $('score').textContent = S.score.toLocaleString('ko-KR'); }
function updateStats() {
  $('score').textContent = S.score.toLocaleString('ko-KR'); $('solved').textContent = S.solved; $('streak').textContent = S.streak;
}
function drawNext() { drawIcon($('nextCanvas'), chain()[S.next], 36); }
function updateChainUI() {
  for (const li of $('gameChain').querySelectorAll('li[data-k]')) {
    const k = +li.dataset.k; li.classList.toggle('reached', k <= S.highest); li.classList.toggle('top', k === S.highest);
  }
}
function nextQuestion() {
  if (S.di >= S.deck.length) { S.deck = shuffle(S.pool); S.di = 0; S.round++; toast('모든 문제를 한 번씩 풀었어요. 다시 섞어서 이어가요!', 2600); }
  S.qid = S.deck[S.di++]; S.asked++;
  showQuestion();
  save();
}
function showQuestion() {
  const q = QUESTIONS[S.qid];
  tries = 0; phase = 'ask';
  $('quiz').classList.remove('dropping');
  $('qCat').textContent = q.cat;
  $('qNum').textContent = S.asked + '번째 문제';
  $('qText').textContent = q.q;
  currentChoices = shuffle([q.a, ...q.wrong]);
  const box = $('choices'); box.replaceChildren();
  currentChoices.forEach((text, i) => {
    const b = document.createElement('button'); b.className = 'choice'; b.type = 'button';
    const k = document.createElement('kbd'); k.textContent = i + 1;
    const s = document.createElement('span'); s.textContent = text;
    b.append(k, s); b.onclick = () => answer(b, text); box.append(b);
  });
  $('feedback').hidden = true; $('nextBtn').hidden = true;
  $('quiz').scrollTop = 0;
}
function feedback(kind, title, body, q, extra) {
  const f = $('feedback'); f.className = 'feedback ' + kind; f.replaceChildren();
  const b = document.createElement('b'); b.textContent = title; f.append(b);
  if (body) { const p = document.createElement('span'); p.textContent = body; f.append(p); }
  if (q && q.src) { const a = document.createElement('a'); a.href = q.src; a.target = '_blank'; a.rel = 'noopener'; a.textContent = ' 관련 자료 ↗'; f.append(a); }
  if (extra) f.append(extra);
  f.hidden = false;
}
function answer(btn, text) {
  if (phase !== 'ask') return;
  audio();
  const q = QUESTIONS[S.qid];
  if (text === q.a) {
    btn.classList.add('correct');
    for (const b of $('choices').children) b.disabled = true;
    S.solved++;
    let gain;
    if (tries === 0) { S.first++; S.streak++; S.bestStreak = Math.max(S.bestStreak, S.streak); gain = 20 + 5 * Math.min(S.streak - 1, 6); }
    else { gain = 5; }
    addScore(gain); updateStats(); sfx.correct();
    let bonusText = '';
    if (tries === 0 && S.streak > 0 && S.streak % 3 === 0 && S.held < 3) { S.held++; bonusText = ` ${S.streak}연속 정답 보너스로 ${kindOf(S.held).name}(으)로 자랐어요!`; setTimeout(sfx.bonus, 200); }
    const cue = document.createElement('div'); cue.className = 'drop-cue'; cue.textContent = '👇 상자를 눌러 ' + kindOf(S.held).name + '을(를) 떨어뜨리세요';
    feedback('ok', (tries === 0 ? '정답! ' : '이번엔 맞혔어요! ') + '+' + gain + '점' + bonusText, q.expl, q, cue);
    phase = 'drop'; field.classList.add('ready'); $('quiz').classList.add('dropping');
    if (bonusText) toast(bonusText.trim());
    save();
  } else {
    btn.classList.add('wrong'); btn.disabled = true; sfx.wrong();
    if (tries === 0 && !S.missed.includes(q.id)) S.missed.push(q.id);
    S.streak = 0; updateStats();
    tries++;
    if (tries === 1) feedback('bad', '아쉬워요. 힌트를 보고 한 번 더!', '힌트: ' + q.hint);
    else {
      for (const b of $('choices').children) { b.disabled = true; if (b.lastChild.textContent === q.a) b.classList.add('correct'); }
      feedback('bad', '정답은 「' + q.a + '」예요. 이번 문제는 과일 없이 넘어가요.', q.expl, q);
      $('nextBtn').hidden = false; $('nextBtn').focus({preventScroll:true});
      phase = 'reveal';
    }
  }
}
$('nextBtn').onclick = () => { if (phase === 'reveal') nextQuestion(); };

/* ---------- 저장 ---------- */
function save() {
  if (!S || phase === 'won') return;
  writeJSON(SAVE_KEY, {...S, phase: phase === 'drop' ? 'drop' : 'ask', bodies: bodies.map(b => ({k:b.k, x:Math.round(b.x), y:Math.round(b.y)}))});
}
function readSave() {
  const s = readJSON(SAVE_KEY);
  if (!s || !CHAINS[s.length] || !Array.isArray(s.deck) || !QUESTIONS[s.qid] || !Array.isArray(s.bodies)) return null;
  return s;
}

/* ---------- 시작·종료 ---------- */
const GAS_URL = 'https://script.google.com/macros/s/AKfycbz_IO4N5AVtXJZmw_ybG5-FWuXPAKZz7XIQLwkUtjC8R52weBWLhyyLMNu0iu_no3iRKQ/exec';
function submitGas(sheet, name, cls, num) {
  try {
    fetch(GAS_URL, {method:'POST', mode:'no-cors', headers:{'Content-Type':'application/json'},
      body:JSON.stringify({worksheetTitle:sheet, grade:'3', class:cls, number:num, name:name, noReflection:true})
    });
  } catch {}
}
function setupFromForm() {
  const mode = document.querySelector('input[name=mode]:checked').value;
  const era = mode === 'exam' ? document.querySelector('input[name=era]:checked').value : 'all';
  const length = document.querySelector('input[name=length]:checked').value;
  const player = $('nickname').value.trim() || '학생';
  const cls = $('cls').value.trim();
  const num = $('num').value.trim();
  prefs.name = $('nickname').value.trim(); writeJSON(PREF_KEY, prefs);
  return {mode, era, length, player, cls, num};
}
function startGame(saved) {
  audio();
  const fresh = saved && saved.fresh;
  if (fresh) { delete saved.fresh; S = saved; saved = null; }
  else if (saved) S = saved;
  else {
    const f = setupFromForm(), pool = poolFor(f.mode, f.era);
    S = {...f, pool, deck:shuffle(pool), di:0, round:1, qid:null, asked:0, solved:0, first:0, streak:0, bestStreak:0, score:0, missed:[], held:randomStart(), next:randomStart(), highest:0, startedAt:Date.now()};
  }
  bodies = []; particles = []; dangerMax = 0;
  for (const b of S.bodies || []) addBody(b.k, b.x, b.y);
  delete S.bodies;
  $('quiz').classList.remove('done');
  $('home').hidden = true; $('win').hidden = true; $('game').hidden = false;
  renderChain($('gameChain'), chain(), 26, false); updateChainUI();
  updateStats(); drawNext(); fit(); aimX = W / 2;
  if (prefs.music) startMusic();
  if (saved) {
    showQuestion(); $('qNum').textContent = S.asked + '번째 문제';
    if (saved.phase === 'drop') {
      for (const b of $('choices').children) { b.disabled = true; if (b.lastChild.textContent === QUESTIONS[S.qid].a) b.classList.add('correct'); }
      const cue = document.createElement('div'); cue.className = 'drop-cue'; cue.textContent = '👇 상자를 눌러 과일을 떨어뜨리세요';
      feedback('ok', '정답을 맞힌 상태로 이어서 해요', QUESTIONS[S.qid].expl, QUESTIONS[S.qid], cue);
      phase = 'drop'; field.classList.add('ready'); $('quiz').classList.add('dropping');
    }
  } else { nextQuestion(); if (!fresh) toast('문제를 맞히면 과일이 생겨요!'); }
}
function goHome() {
  if (S && phase !== 'won') save();
  phase = 'idle'; stopMusic();
  $('game').hidden = true; $('win').hidden = true; $('home').hidden = false;
  updateResume();
}
function win(nb) {
  phase = 'won'; field.classList.remove('ready');
  try { localStorage.removeItem(SAVE_KEY); } catch {}
  addScore(500); confetti(); sfx.win(); shakeT = .5;
  particles.push({x:nb.x, y:nb.y - nb.r - 14, text:'수박 완성!', color:'#fff3c4', size:30, life:2.2, t:0, vy:-25}); $('quiz').classList.add('done');
  if (navigator.vibrate) navigator.vibrate([30, 60, 30]);
  const rec = {name:S.player, mode:S.mode, era:S.era, length:S.length, asked:S.asked, first:S.first, solved:S.solved, score:S.score, bestStreak:S.bestStreak, at:Date.now()};
  const recs = (readJSON(RECORD_KEY) || []); recs.unshift(rec); writeJSON(RECORD_KEY, recs.slice(0, 40));
  submitGas('전환기_독립의씨앗', S.player, S.cls || '', S.num || '');
  setTimeout(showWin, 1900);
}
function showWin() {
  const wc = $('winCanvas'), g = wc.getContext('2d'), p = window.devicePixelRatio || 1;
  wc.width = 240 * p; wc.height = 165 * p; g.setTransform(p, 0, 0, p, 0, 0);
  g.translate(120, 88); drawFruit(g, 'watermelon', 66);
  const minutes = Math.max(1, Math.round((Date.now() - S.startedAt) / 60000));
  $('winTitle').textContent = `${S.player}님, ${S.asked}문제 만에 수박을 키웠어요!`;
  const stats = [['점수', S.score.toLocaleString('ko-KR')], ['첫 시도 정답', `${S.first}/${S.asked}`], ['최고 연속', S.bestStreak + '회'], ['걸린 시간', '약 ' + minutes + '분']];
  $('winStats').replaceChildren(...stats.map(([k, v]) => { const d = document.createElement('div'); const s = document.createElement('small'); s.textContent = k; const b = document.createElement('b'); b.textContent = v; d.append(s, b); return d; }));
  const rv = $('review'); rv.replaceChildren();
  const h = document.createElement('h3');
  h.textContent = S.missed.length ? `다시 볼 문제 ${S.missed.length}개` : '틀린 문제가 하나도 없어요! 대단해요 🎉';
  rv.append(h);
  for (const id of S.missed) {
    const q = QUESTIONS[id], d = document.createElement('details'), sm = document.createElement('summary'), p2 = document.createElement('p');
    sm.textContent = q.q; p2.textContent = '정답: ' + q.a + ' — ' + q.expl; d.append(sm, p2);
    if (q.src) { const a = document.createElement('a'); a.href = q.src; a.target = '_blank'; a.rel = 'noopener'; a.textContent = '관련 자료 ↗'; d.append(a); }
    rv.append(d);
  }
  $('win').hidden = false;
}

/* ---------- 홈 화면 ---------- */
function updateResume() {
  const s = readSave(), btn = $('resumeBtn');
  btn.hidden = !s;
  if (s) btn.textContent = `이어서 하기 · ${s.player} · ${MODE_LABEL[s.mode]} ${s.asked}번째 문제`;
}
function renderHomeChain() { renderChain($('homeChain'), CHAINS[document.querySelector('input[name=length]:checked').value], 44, true); }
document.querySelectorAll('input[name=mode]').forEach(r => r.addEventListener('change', () => { $('eras').hidden = r.value !== 'exam' || !r.checked; }));
document.querySelectorAll('input[name=length]').forEach(r => r.addEventListener('change', renderHomeChain));
$('startBtn').onclick = () => {
  const cls = $('cls').value.trim(), num = $('num').value.trim();
  if (!cls || !num) { alert('반과 번호를 입력해야 게임을 시작할 수 있어요.'); return; }
  const btn = $('startBtn');
  if (readSave() && !btn.dataset.armed) { btn.dataset.armed = '1'; btn.textContent = '한 번 더 누르면 새로 시작 (저장된 진행은 지워져요)'; return; }
  delete btn.dataset.armed; btn.textContent = '게임 시작';
  startGame(null);
};
$('resumeBtn').onclick = () => { const s = readSave(); if (s) startGame(s); };
$('homeBtn').onclick = goHome;
$('againBtn').onclick = () => { const {mode, era, length, player} = S; const pool = poolFor(mode, era); S = null; startGame({mode, era, length, player, pool, deck:shuffle(pool), di:0, round:1, qid:null, asked:0, solved:0, first:0, streak:0, bestStreak:0, score:0, missed:[], held:randomStart(), next:randomStart(), highest:0, startedAt:Date.now(), bodies:[], fresh:true}); };
$('toHomeBtn').onclick = goHome;

function setToggle(btn, on, onLabel, offLabel) { btn.setAttribute('aria-pressed', String(on)); btn.setAttribute('aria-label', on ? offLabel : onLabel); }
$('musicBtn').onclick = () => { prefs.music = !prefs.music; writeJSON(PREF_KEY, prefs); setToggle($('musicBtn'), prefs.music, '배경음 켜기', '배경음 끄기'); prefs.music ? startMusic() : stopMusic(); };
$('sfxBtn').onclick = () => { prefs.sfx = !prefs.sfx; writeJSON(PREF_KEY, prefs); $('sfxBtn').textContent = prefs.sfx ? '🔊' : '🔇'; setToggle($('sfxBtn'), prefs.sfx, '효과음 켜기', '효과음 끄기'); };

function openDialog(build) { const body = $('dialogBody'); body.replaceChildren(); build(body); $('dialog').showModal(); }
function el(tag, text, cls) { const e = document.createElement(tag); if (text != null) e.textContent = text; if (cls) e.className = cls; return e; }
$('howBtn').onclick = () => openDialog(b => {
  b.append(el('h3', '게임 방법'));
  const ol = el('ol');
  ['역사 문제를 풀어요. 맞히면 과일 하나를 얻어요.',
   '상자 위에서 좌우로 움직여 위치를 정하고, 손을 떼거나 클릭하면 과일이 떨어져요. (키보드: ← → 이동, 스페이스 떨어뜨리기, 1~5 답 고르기)',
   '같은 과일 두 개가 닿으면 다음 단계 과일로 합쳐져요.',
   '처음 틀리면 힌트가 나오고 한 번 더 고를 수 있어요. 두 번 틀리면 해설을 읽고 과일 없이 넘어가요.',
   '처음 시도에 3문제 연속으로 맞히면 받을 과일이 한 단계 자라요.',
   '과일이 점선 위로 쌓여 오래 머물면 위쪽 과일이 흩어져요. 게임은 끝나지 않아요.',
   '수박을 완성하면 게임이 끝나고, 다시 볼 문제와 해설이 나와요.'].forEach(t => ol.append(el('li', t)));
  b.append(ol);
  b.append(el('p', '진행 상황은 이 기기 브라우저에 자동 저장돼서, 창을 닫아도 이어서 할 수 있어요.'));
});
$('qrBtn').onclick = () => openDialog(b => {
  b.append(el('h3', '접속 QR'), el('p', '휴대폰 카메라로 찍으면 바로 열려요.'));
  const here = location.origin + location.pathname.replace(/index\.html$/, '');
  const img = el('img', null, 'qr'); img.alt = '게임 주소 QR 코드';
  img.onerror = () => { img.onerror = null; img.src = '/api/qr'; }; img.src = './qr.svg'; b.append(img);
  const p = el('p'); p.style.textAlign = 'center'; p.append(el('b', here)); b.append(p);
  const c = el('button', '링크 복사', 'btn ghost small'); c.type = 'button';
  c.onclick = () => navigator.clipboard?.writeText(here).then(() => { c.textContent = '복사했어요!'; });
  const wrap = el('div', null, 'row-btns'); wrap.append(c); b.append(wrap);
});
$('recordBtn').onclick = () => openDialog(b => {
  b.append(el('h3', '내 기록 (이 기기)'));
  const recs = readJSON(RECORD_KEY) || [];
  if (!recs.length) { b.append(el('p', '아직 완성한 수박이 없어요. 첫 수박에 도전해 보세요!')); return; }
  const t = el('table', null, 'records'), hr = el('tr');
  ['날짜', '이름', '문제', '푼 문제', '첫 정답', '점수'].forEach(x => hr.append(el('th', x))); t.append(hr);
  for (const r of recs.slice(0, 15)) {
    const tr = el('tr'), d = new Date(r.at);
    [`${d.getMonth() + 1}/${d.getDate()}`, r.name, MODE_LABEL[r.mode] + (r.mode === 'exam' ? '·' + ERA_LABEL[r.era] : '') + (r.length === 'long' ? ' (길게)' : ''), r.asked, `${r.first}/${r.asked}`, r.score.toLocaleString('ko-KR')].forEach(x => tr.append(el('td', String(x))));
    t.append(tr);
  }
  b.append(t);
});
document.addEventListener('visibilitychange', () => { if (document.hidden && S && phase !== 'won' && phase !== 'idle') save(); });

/* ---------- 초기화 ---------- */
$('nickname').value = prefs.name || '';
$('sfxBtn').textContent = prefs.sfx ? '🔊' : '🔇';
setToggle($('sfxBtn'), prefs.sfx, '효과음 켜기', '효과음 끄기');
setToggle($('musicBtn'), prefs.music, '배경음 켜기', '배경음 끄기');
renderHomeChain(); updateResume();
document.fonts?.ready.then(() => { spriteCache.clear(); renderHomeChain(); });
requestAnimationFrame(loop);

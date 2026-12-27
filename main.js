import { line, d, clean } from './glyph.js';
import { drawWalker, imprint, fit, PAL, PER } from './walker.js';
import { EN, KO, T } from './text.js';
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), RED = '#d01c05', INK = '#210804';
$$('[data-i]').forEach(e => KO[e.dataset.i] ??= e.innerHTML); KO.namePh = $('#name').placeholder;
const q = new URLSearchParams(location.search).get('lang');
let lang = q === 'en' || q === 'ko' ? q : (navigator.language || 'ko').startsWith('ko') ? 'ko' : 'en';
let typed = '', t = () => T[lang], S = k => (lang === 'en' ? EN : KO)[k];
const who = () => clean(typed) || t().def;

/* ---------- 소리 ---------- */
let ac = null, snd = false;
function noise(f, dur, vol, type = 'lowpass') {
  if (!snd || !ac) return;
  const n = ac.sampleRate * dur | 0, b = ac.createBuffer(1, n, ac.sampleRate), a = b.getChannelData(0);
  for (let i = 0; i < n; i++) a[i] = (Math.random() * 2 - 1) * (1 - i / n) ** 3;
  const s = ac.createBufferSource(), l = ac.createBiquadFilter(), g = ac.createGain();
  s.buffer = b; l.type = type; l.frequency.value = f; g.gain.value = vol; s.connect(l).connect(g).connect(ac.destination); s.start();
}
const step = v => noise(420 + Math.random() * 160, .07, .35 * v), thud = () => { noise(150, .3, 2.2); noise(1800, .05, .25); };
$('#sound').onclick = e => { snd = !snd; ac ??= new AudioContext(); ac.resume(); const b = e.currentTarget;
  b.dataset.i = snd ? 'soundOn' : 'soundOff'; b.textContent = S(b.dataset.i); if (snd) step(1); };

/* ---------- 화면에 보이는 장면만 그린다 ---------- */
const scenes = [];
function scene(cv, draw) {
  const s = { cv, draw, on: false }; scenes.push(s);
  new IntersectionObserver(e => { s.on = e[0].isIntersecting; }, { rootMargin: '80px' }).observe(cv); return s;
}
let last = 0;
function tick(now) {
  const dt = Math.min(.04, (now - last) / 1000 || 0); last = now;
  if (!document.hidden) for (const s of scenes) if (s.on) s.draw(dt, now / 1000);
  headLegs(now / 1000); requestAnimationFrame(tick);
}

/* ---------- 도장 글씨 제목 ---------- */
const NS = 'http://www.w3.org/2000/svg';
let legs = [];
function word(host, text, w, h, pad = 0, swMax) {
  const r = line(text, 0, 0, w, h, swMax), v = document.createElementNS(NS, 'svg');
  v.setAttribute('viewBox', `0 0 ${w} ${h + pad}`); v.setAttribute('class', 'g ' + (calm ? '' : 'wait')); v.setAttribute('aria-hidden', 'true'); v.style.strokeWidth = r.sw;
  r.strokes.forEach((s, i) => { const p = document.createElementNS(NS, 'path'); p.setAttribute('d', d(s, r.sw * .8)); p.setAttribute('pathLength', 1); p.setAttribute('class', 'k'); p.style.setProperty('--i', i); v.append(p); });
  host.append(v); return { v, r };
}
function headline() {
  const h1 = $('#h1'), small = innerWidth <= 820, cs = getComputedStyle(h1), w = h1.clientWidth - parseFloat(cs.paddingLeft) * 2;
  const rows = small ? t().h1m : t().h1; h1.innerHTML = ''; h1.setAttribute('aria-label', t().aria); legs = [];
  const h = small ? Math.min(w * .265, 110) : rows.length > 1 ? clamp(Math.min(w * .1, innerHeight * .145), 84, 170) : clamp(Math.min(w * .215, innerHeight * .245), 130, 330);
  const thin = Math.min(...rows.map(x => line(x, 0, 0, w, h).sw));
  rows.forEach(tx => {
    const L = h * (rows.length > 1 && !small ? .27 : .2), { v, r } = word(h1, tx, w, h, small ? L * .72 : L, thin);
    v.style.height = h + (small ? L * .72 : L) + 'px'; v.setAttribute('preserveAspectRatio', 'xMinYMin meet'); v.style.marginBottom = small ? '10px' : rows.length > 1 ? '8px' : 0;
    const at = [];
    if (lang === 'ko') r.strokes.forEach(s => { if (s.stem && '다리'.includes(s.ch) && tx.indexOf('다리') >= 0 && s.i >= tx.indexOf('다리') && s.i < tx.indexOf('다리') + 2) at.push(s.p[1]); });
    else r.strokes.forEach(s => { if (s.ch === 'A' && s.p.length === 4) at.push(s.p[0], s.p[3]); });
    at.forEach((p, i) => { const e = document.createElementNS(NS, 'path'); v.append(e); legs.push({ e, x: p[0], y: p[1], L: small ? L * .72 : L, i, sw: r.sw, v }); });
    requestAnimationFrame(() => requestAnimationFrame(() => { v.classList.replace('wait', 'go'); }));
  });
  legs.t0 = performance.now() / 1000 + (calm ? -9 : 1.5);
}
function headLegs(now) {
  if (!legs.length || scrollY > innerHeight) return;
  const g = clamp((now - legs.t0) / .5, 0, 1), k = g * g * (3 - 2 * g);
  for (const l of legs) {
    const cyc = calm ? 0 : (now * 1.25 + l.i * .5) % 1, up = cyc < .42 ? Math.sin(cyc / .42 * Math.PI) : 0;
    const fy = l.y + l.L * k * (1 - up * .42), seg = l.L * k * .505, dy = (fy - l.y) / 2, kx = l.x + Math.sqrt(Math.max(0, seg * seg - dy * dy)) * 1.15;
    const f = l.sw * 1.25 * k, a = up * .35;
    l.e.setAttribute('d', k < .02 ? '' : `M${l.x} ${l.y - 2}L${kx} ${l.y + dy}L${l.x} ${fy}L${l.x + f * Math.cos(a)} ${fy + f * Math.sin(a) * .8}`);
  }
}
const wordsSeen = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.querySelector('svg')?.classList.replace('wait', 'go'); e.target.seen = true; } }), { threshold: .35 });
function words() { const all = $$('.word'), tx = e => lang === 'ko' ? e.dataset.w : e.dataset.we; all.forEach(e => { e.innerHTML = ''; });
  const sw = Math.min(...all.map(e => line(tx(e), 0, 0, e.clientWidth, e.clientHeight).sw));   // 네 낱말의 획 굵기를 같게 한다
  all.forEach(e => { const { v } = word(e, tx(e), e.clientWidth, e.clientHeight, 0, sw); if (e.seen) v.classList.remove('wait'); wordsSeen.observe(e); }); }

/* ---------- 도입 문단 끝에 도장 ---------- */
function leadSeal() { $('#leadSeal').replaceChildren(imprint(who(), 120, '#fff', 5)); }

/* ---------- 첫 화면 ---------- */
const H = { x: -120, v: 0, ph: 0, dir: 1, to: null, hop: 0, hv: 0, sq: 0, n: 1, idle: 0, last: 0 };
const stage = $('#stage');
function toStage(e) { const r = stage.getBoundingClientRect(); return e.clientX - r.left; }
$('.hero').addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { H.to = toStage(e); H.idle = 0; } });
$('.hero').addEventListener('click', e => {
  if (e.target.closest('a,button,input,label')) return;
  H.to = toStage(e); H.idle = 0; H.jump = true; thud();
  const r = $('.hero').getBoundingClientRect(), im = imprint(who(), 170, '#780900', ++H.n); im.className = 'print'; im.setAttribute('aria-hidden', 'true');
  im.style.cssText = `left:${e.clientX - r.left}px;top:${e.clientY - r.top}px;--r:${(Math.random() * 24 - 12).toFixed(1)}deg`; $('.hero').append(im);
  const all = $$('.print'); if (all.length > 14) all[0].remove(); setTimeout(() => im.remove(), 14000);
});
scene(stage, (dt, now) => {
  const [c, w, h] = fit(stage), s = clamp((h - (innerWidth <= 820 ? 32 : 70)) / 200, .8, 1.75), gy = h - (innerWidth <= 820 ? 12 : 36);
  if (H.to === null) H.to = calm ? w * .72 : w * .7;
  H.idle += dt; if (!calm && H.idle > 5) { H.idle = 0; H.to = w * (.12 + Math.random() * .76); }
  const goal = clamp(H.to, 80 * s, w - 90 * s), gap = goal - H.x, max = 330 * Math.sqrt(s);
  if (calm) H.x = goal;
  const want = calm ? 0 : Math.abs(gap) < 14 ? 0 : clamp(gap * 2.4, -max, max);
  H.v += (want - H.v) * Math.min(1, dt * 6); H.x += H.v * dt;
  if (Math.abs(H.v) > 12) H.dir = Math.sign(H.v);
  const amp = clamp(Math.abs(H.v) / 130, 0, 1), prev = H.ph; H.ph += Math.abs(H.v) * dt / (PER * s * Math.max(.35, amp));
  if (amp > .3 && Math.floor(prev * 2) !== Math.floor(H.ph * 2)) step(.6);
  if (H.jump && Math.abs(gap) < 50 && H.hop <= 0) { H.jump = false; H.hv = 620; H.hop = .1; H.sq = 0; }
  if (H.hop > 0) { H.hop += H.hv * dt; H.hv -= 2300 * dt; if (H.hop <= 0) { H.hop = 0; H.sq = 1; step(1); } }
  H.sq = Math.max(0, H.sq - dt * 4);
  c.fillStyle = '#fff'; c.fillRect(0, gy, w, h);
  drawWalker(c, { x: H.x, y: gy, s, name: who(), pal: PAL.onRed, phase: H.ph, amp, dir: H.dir, lean: clamp(H.v / 2600, -.14, .14), hop: H.hop, squash: H.sq, t: now, tap: amp < .1 && now % 3.2 > 2 ? Math.max(0, Math.sin(now * 14)) : 0 });
});

/* ---------- 회사 단면 ---------- */
const F = { // 방마다 [폭, 선들]. 바닥이 1, 위로 갈수록 작다
  mail: [1.6, [[[0,0.42],[1.6,0.42]],[[0.12,0.42],[0.12,1],[1.48,1],[1.48,0.42]],[[0.4,-0.5],[1.2,-0.5],[1.2,0.05],[0.4,0.05],[0.4,-0.5]],[[0.4,-0.5],[0.8,-0.16],[1.2,-0.5]],[[0.5,0.7],[1.1,0.7]]]],
  files: [1.35, [[[0,-0.5],[1.35,-0.5],[1.35,1],[0,1],[0,-0.5]],[[0,0],[1.35,0]],[[0,0.5],[1.35,0.5]],[[0.25,-0.36],[0.25,0]],[[0.45,-0.36],[0.45,0]],[[0.95,-0.36],[1.1,0]],[[0.3,0.14],[0.3,0.5]],[[0.8,0.14],[0.8,0.5]],[[1,0.14],[1,0.5]],[[0.25,0.64],[0.25,1]],[[0.45,0.64],[0.45,1]],[[0.65,0.64],[0.65,1]]]],
  system: [1.5, [[[0,-0.4],[0.65,-0.4],[0.65,1],[0,1],[0,-0.4]],[[0,0.07],[0.65,0.07]],[[0,0.54],[0.65,0.54]],[[0.17,-0.16],[0.19,-0.16]],[[0.17,0.3],[0.19,0.3]],[[0.17,0.77],[0.19,0.77]],[[0.36,-0.16],[0.5,-0.16]],[[0.36,0.3],[0.5,0.3]],[[0.36,0.77],[0.5,0.77]],[[0.85,-0.4],[1.5,-0.4],[1.5,1],[0.85,1],[0.85,-0.4]],[[0.85,0.07],[1.5,0.07]],[[0.85,0.54],[1.5,0.54]],[[1.02,-0.16],[1.04,-0.16]],[[1.02,0.3],[1.04,0.3]],[[1.02,0.77],[1.04,0.77]],[[1.21,-0.16],[1.35,-0.16]],[[1.21,0.3],[1.35,0.3]],[[1.21,0.77],[1.35,0.77]]]],
  ship: [1.6, [[[0,0.38],[0.75,0.38],[0.75,1],[0,1],[0,0.38]],[[0.375,0.38],[0.375,0.62]],[[0.88,0.5],[1.6,0.5],[1.6,1],[0.88,1],[0.88,0.5]],[[1.24,0.5],[1.24,0.7]],[[0.5,-0.2],[1.4,-0.62],[1.1,0.16],[0.88,-0.1],[0.5,-0.2]],[[0.88,-0.1],[1.4,-0.62]]]],
  sales: [1.6, [[[0,0.5],[1.6,0.5]],[[0.14,0.5],[0.14,1]],[[1.46,0.5],[1.46,1]],[[0.75,-0.06],[1.4,-0.06],[1.4,0.34],[0.75,0.34],[0.75,-0.06]],[[1.07,0.34],[1.07,0.5]],[[0.14,0.5],[0.2,0.32],[0.46,0.32],[0.52,0.5]],[[0.1,0.18],[0.56,0.18]],[[0.2,-0.42],[0.6,-0.7],[0.85,-0.52],[1.35,-0.92]],[[1.1,-0.94],[1.37,-0.94],[1.37,-0.68]]]],
  finance: [1.65, [[[0.7,0.02],[1.65,0.02],[1.65,1],[0.7,1],[0.7,0.02]],[[1.330,0.500],[1.303,0.600],[1.230,0.673],[1.130,0.700],[1.030,0.673],[0.957,0.600],[0.930,0.500],[0.957,0.400],[1.030,0.327],[1.130,0.300],[1.230,0.327],[1.303,0.400],[1.330,0.500]],[[1.13,0.3],[1.13,0.7]],[[0.93,0.5],[1.33,0.5]],[[1.5,0.25],[1.5,0.4]],[[1.5,0.62],[1.5,0.77]],[[0.05,0.96],[0.45,0.96]],[[0.05,0.8],[0.45,0.8]],[[0.05,0.64],[0.45,0.64]],[[0.05,0.48],[0.45,0.48]]]],
  hr: [1.7, [[[0.52,-0.95],[1.18,-0.95],[1.18,-0.05],[0.52,-0.05],[0.52,-0.95]],[[0.980,-0.620],[0.963,-0.555],[0.915,-0.507],[0.850,-0.490],[0.785,-0.507],[0.737,-0.555],[0.720,-0.620],[0.737,-0.685],[0.785,-0.733],[0.850,-0.750],[0.915,-0.733],[0.963,-0.685],[0.980,-0.620]],[[0.66,-0.22],[0.72,-0.38],[0.98,-0.38],[1.04,-0.22]],[[0.5,0.5],[1.2,0.5]],[[0.85,0.5],[0.85,1]],[[0.66,1],[1.04,1]],[[0.02,0.12],[0.02,1]],[[0.02,0.7],[0.34,0.7],[0.34,1]],[[1.68,0.12],[1.68,1]],[[1.68,0.7],[1.3599999999999999,0.7],[1.3599999999999999,1]]]],
  tea: [1.6, [[[0,0.5],[1.6,0.5]],[[0.12,0.5],[0.12,1],[1.48,1],[1.48,0.5]],[[0.22,0.12],[0.22,0.5],[0.55,0.5],[0.55,0.12],[0.22,0.12]],[[0.55,0.2],[0.7,0.2],[0.7,0.38],[0.55,0.38]],[[0.31,-0.16],[0.31,-0.04]],[[0.46,-0.16],[0.46,-0.04]],[[1.38,0.5],[1.38,-0.2],[0.92,-0.2],[0.92,0.04],[1.14,0.04]]]],
  meet: [1.7, [[[0.35,-0.65],[1.35,-0.65],[1.35,0.02],[0.35,0.02],[0.35,-0.65]],[[0.5,-0.16],[0.75,-0.4],[0.92,-0.27],[1.18,-0.52]],[[0,0.5],[1.7,0.5]],[[0.3,0.5],[0.3,1]],[[1.4,0.5],[1.4,1]],[[0.45,0.5],[0.45,0.24],[0.75,0.24],[0.75,0.5]],[[0.95,0.5],[0.95,0.24],[1.25,0.24],[1.25,0.5]]]],
  boss: [1.7, [[[0,0.5],[1.7,0.5]],[[0.14,0.5],[0.14,1],[1.56,1],[1.56,0.5]],[[0.68,0.5],[0.68,-0.32],[0.78,-0.42],[1.22,-0.42],[1.32,-0.32],[1.32,0.5]],[[0.14,0.5],[0.14,0.36],[0.48,0.36],[0.48,0.5]],[[0.31,0.36],[0.31,0.12]],[[0.21,0.12],[0.41,0.12]]]],
};
const FW = { // 넓은 방
  meet: [4.3, [[[1.3,-1.1],[3,-1.1],[3,-0.08],[1.3,-0.08],[1.3,-1.1]],[[1.6,-0.35],[2,-0.72],[2.3,-0.52],[2.7,-0.86]],[[0.55,0.5],[3.75,0.5]],[[1,0.5],[1,1]],[[3.3,0.5],[3.3,1]],[[0.85,0.5],[0.85,0.2],[1.27,0.2],[1.27,0.5]],[[1.58,0.5],[1.58,0.2],[2.0,0.2],[2.0,0.5]],[[2.3,0.5],[2.3,0.2],[2.7199999999999998,0.2],[2.7199999999999998,0.5]],[[3.03,0.5],[3.03,0.2],[3.4499999999999997,0.2],[3.4499999999999997,0.5]],[[0.05,0.12],[0.05,1]],[[0.05,0.7],[0.37,0.7],[0.37,1]],[[4.25,0.12],[4.25,1]],[[4.25,0.7],[3.93,0.7],[3.93,1]]]],
  boss: [3.35, [[[0,0.5],[1.7,0.5]],[[0.14,0.5],[0.14,1],[1.56,1],[1.56,0.5]],[[0.68,0.5],[0.68,-0.32],[0.78,-0.42],[1.22,-0.42],[1.32,-0.32],[1.32,0.5]],[[0.14,0.5],[0.14,0.36],[0.48,0.36],[0.48,0.5]],[[0.31,0.36],[0.31,0.12]],[[0.21,0.12],[0.41,0.12]],[[2.2,-1.05],[3.2,-1.05],[3.2,-0.3],[2.2,-0.3],[2.2,-1.05]],[[2.35,-0.45],[2.62,-0.78],[2.8,-0.6],[2.92,-0.72],[3.06,-0.45]],[[2.5,0.66],[2.58,1],[2.86,1],[2.94,0.66],[2.5,0.66]],[[2.72,0.66],[2.72,0.08]],[[2.72,0.4],[2.46,0.18]],[[2.72,0.4],[2.98,0.18]]]],
};
const map = $('#map'), W = { job: 0, i: 0, q: [], room: null, x: 0, fl: 0, ph: 0, amp: 0, dir: 1, docs: 0, trail: [], state: 'idle', started: false, wait: 0, lift: false };
function plan() {
  const w = map.clientWidth, h = map.clientHeight, m = innerWidth <= 820;
  // 위층은 결정, 가운데는 실무 부서, 아래층은 들어오고 나가는 일. [승강기 왼쪽, 오른쪽]
  const grid = m ? [[['meet'],['boss']],[['sales'],['finance']],[['hr'],['tea']],[['files'],['system']],[['mail'],['ship']]] : [[['meet'],['boss']],[['sales','finance'],['hr','tea']],[['mail','files'],['system','ship']]];
  const sh = m ? 58 : 96, half = (w - 8 - sh) / 2, fh = (h - 10) / grid.length, R = {};
  grid.forEach((g, r) => g.forEach((ids, side) => ids.forEach((id, i) => { const rw = half / ids.length, x = 4 + side * (half + sh) + i * rw; R[id] = { id, r, x, w: rw, y0: 5 + r * fh, y: 5 + (r + 1) * fh, stop: x + rw * (m ? .27 : .3) }; })));
  return { w, h, fh, R, sx: 4 + half + sh / 2, sh, rows: grid.length, s: (fh - (m ? 48 : 62)) / 190, m };
}
let P = null;
function relayout() {   // 화면 크기가 바뀌면 하던 단계는 두고 자리만 다시 잡는다
  P = plan(); if (!W.started) return; const r = P.R[W.at]; W.x = r ? r.stop : P.sx; W.fl = r ? r.r : P.rows - 1; W.y = W.cy = null; W.trail = [];
  if (W.state === 'go') next();
}
function start(j) {
  W.seq = (W.seq || 0) + 1; W.cy = null;
  P = plan(); Object.assign(W, { at: null, fast: 1, job: j, i: 0, q: [], docs: 0, trail: [], state: 'go', started: true, room: null, x: P.sx, fl: P.rows - 1, y: null }); $('#doc').hidden = true; $('#done').textContent = '';
  $$('#tabs button').forEach((b, i) => b.setAttribute('aria-pressed', i === j)); $('#log').innerHTML = '';
  t().jobs[j].steps.forEach(([r, x]) => { const li = document.createElement('li'); li.innerHTML = `<b>${t().rooms[r]}</b><span>${x}</span>`; $('#log').append(li); }); $('#log').style.setProperty('--n', t().jobs[j].steps.length); next();
}
function next() {
  const st = t().jobs[W.job].steps[W.i];
  if (!st) { W.state = 'end'; W.room = null; $('#done').textContent = t().done; return; }
  const r = P.R[st[0]]; W.q = [];
  if (r.r !== W.fl) W.q.push({ x: P.sx }, { fl: r.r });
  W.q.push({ x: r.stop }, { room: st[0] }); W.state = 'go';
}
function arrive(id) {
  W.room = W.at = id;
  if (id === 'boss') { W.state = 'wait'; const [ti, rows] = t().jobs[W.job].doc; $('#docT').textContent = ti; $('#docL').innerHTML = rows.map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join(''); $('#signBox').innerHTML = ''; inked = false; const mine = $('#work').contains(document.activeElement); $('#doc').hidden = false; if (mine) $('#stamp').focus({ preventScroll: true }); $('#done').textContent = t().wait; }
  else { W.state = 'work'; W.wait = .85; }
}
function finish() { $$('#log li')[W.i]?.classList.add('on'); W.docs = Math.min(4, W.docs + 1); W.i++; next(); }
let inked = false;
map.addEventListener('click', () => { W.fast = 2.4; });
$('#stamp').onclick = () => {
  if (inked) return; inked = true; const im = imprint(who(), 104, RED, 7); im.style.width = im.style.height = '104px'; $('#signBox').append(im);
  setTimeout(thud, calm ? 0 : 290); const b = $('.building'); b.classList.remove('hit'); void b.offsetWidth; b.classList.add('hit');
  const job = W.job, seq = W.seq; setTimeout(() => { if (seq !== W.seq || job !== W.job) return; const had = document.activeElement === $('#stamp'); $('#doc').hidden = true; if (had) $('#tabs [aria-pressed=true]').focus({ preventScroll: true }); $('#done').textContent = ''; if (W.state === 'wait') { W.docs = 0; finish(); } }, 1250);
};
const mapScene = scene(map, (dt, now) => {
  if (!P || P.w !== map.clientWidth || P.h !== map.clientHeight) relayout();
  const [c] = fit(map), { R, s, m } = P, lw = m ? 6 : 8;
  if (!W.started) { W.x = P.sx; W.fl = P.rows - 1; const b = map.getBoundingClientRect(); if (b.top < innerHeight * .62) start(0); }
  const fy = r => 5 + (r + 1) * P.fh; W.y ??= fy(W.fl);
  let moving = 0; W.lift = false;
  if (W.state === 'go') {
    const g = W.q[0], v = (m ? 270 : 560) * W.fast;
    if (!g) {} else if (calm) { if ('x' in g) W.x = g.x; if ('fl' in g) { W.fl = g.fl; W.y = fy(g.fl); } W.q.shift(); if (g.room) arrive(g.room); }
    else if ('x' in g) { const e = g.x - W.x, st = Math.sign(e) * Math.min(Math.abs(e), v * dt); W.x += st; if (e) W.dir = Math.sign(e); moving = 1; const p0 = W.ph; W.ph += Math.abs(st) / (PER * s);
      if (Math.floor(p0 * 2) !== Math.floor(W.ph * 2)) { step(.5); W.trail.push([W.x, W.fl]); } if (Math.abs(e) <= v * dt) W.q.shift(); }
    else if ('fl' in g) { W.lift = true; const y = fy(g.fl), e = y - W.y; W.y += Math.sign(e) * Math.min(Math.abs(e), (m ? 560 : 640) * W.fast * dt); if (Math.abs(e) < 2) { W.y = y; W.fl = g.fl; W.q.shift(); } }
    else { W.q.shift(); arrive(g.room); }
  } else if (W.state === 'work') { W.wait -= dt * W.fast; if (W.wait <= 0) finish(); }
  W.amp += (moving - W.amp) * Math.min(1, dt * 12);
  c.lineCap = c.lineJoin = 'round';
  // 방
  for (const id in R) { const r = R[id], on = W.room === id || (W.state === 'end' && 0);
    if (on) { c.fillStyle = '#ffe3dd'; c.fillRect(r.x, r.y0, r.w, P.fh); }
    const [fw, fp] = !m && FW[id] || F[id], fs = m ? 44 : 72, bx = r.x + r.w - fs * fw - (m ? 12 : 26), by = r.y - lw / 2 - fs - 3;
    const act = on && W.state !== 'go' && !calm ? Math.abs(Math.sin(now * 8)) * fs * .07 : 0; c.strokeStyle = on ? RED : '#f4b4a8'; c.lineWidth = m ? 3 : 5; fp.forEach(p => { c.beginPath(); p.forEach(([a, b], i) => c[i ? 'lineTo' : 'moveTo'](bx + a * fs, by - act + b * fs)); c.stroke(); });
    c.fillStyle = on ? RED : INK; c.font = `800 ${m ? 15 : 19}px Wanted, sans-serif`; c.textBaseline = 'top'; c.fillText(t().rooms[id], r.x + (m ? 11 : 20), r.y0 + (m ? 12 : 18)); }
  c.fillStyle = '#f2a99c'; W.trail.forEach(([x, f]) => { c.beginPath(); c.roundRect(x - 5, fy(f) - lw / 2 - 5, 12, 4, 2); c.fill(); });
  // 승강기
  const cab = P.fh - lw - 12; c.fillStyle = '#fff'; c.fillRect(P.sx - P.sh / 2, 5, P.sh, P.h - 10);
  c.strokeStyle = '#f4b4a8'; c.lineWidth = 3; c.beginPath(); c.moveTo(P.sx, 5); c.lineTo(P.sx, W.y - cab); c.stroke();
  c.textAlign = 'center'; for (let f = 0; f < P.rows; f++) { if (W.state === 'wait' || f === W.fl && !W.lift) continue; const y = 5 + f * P.fh + (m ? 12 : 18), tx = t().floors[f + (m ? 3 : 0)]; c.fillStyle = '#fff'; c.fillRect(P.sx - 8, y - 4, 16, m ? 24 : 52);
    c.fillStyle = INK; tx.forEach((x, i) => { c.font = `${i ? 700 : 800} ${m ? 13 : i ? 15 : 19}px Wanted, sans-serif`; c.fillText(x, P.sx, y + i * 25); }); } c.textAlign = 'left';
  c.fillStyle = '#ffe3dd'; c.strokeStyle = RED; c.lineWidth = m ? 4 : 5; c.beginPath(); c.roundRect(P.sx - P.sh / 2 + 5, (W.cy = W.lift || W.cy == null ? W.y : W.cy) - cab, P.sh - 10, cab - 4, 6); c.fill(); c.stroke();
  // 벽과 바닥
  c.strokeStyle = RED; c.lineWidth = lw; c.beginPath(); c.roundRect(4, 5, P.w - 8, P.h - 10, 14); c.stroke();
  const seen = new Set(); for (const id in R) { const r = R[id];
    if (r.r < P.rows - 1) { c.beginPath(); c.moveTo(r.x, r.y); c.lineTo(r.x + r.w, r.y); c.stroke(); }
    for (const x of [r.x, r.x + r.w]) { const key = Math.round(x) + '|' + r.r; if (x < 12 || x > P.w - 12 || seen.has(key)) continue; seen.add(key); c.beginPath(); c.moveTo(x, r.y0); c.lineTo(x, r.y0 + P.fh * .24); c.stroke(); } }
  const busy = W.state === 'work';
  drawWalker(c, { x: W.x, y: W.y - lw / 2, s, name: who(), pal: PAL.onWhite, phase: W.ph, amp: W.amp, dir: W.dir, lean: busy ? Math.sin(now * 9) * .05 + .05 * W.dir : W.amp * .06 * W.dir, docs: W.docs, t: now, tap: W.state === 'wait' ? Math.max(0, Math.sin(now * 11)) : 0, hop: W.state === 'end' && !calm ? Math.abs(Math.sin(now * 5)) * 16 : 0 });
});

/* ---------- 큰 글자 위를 걷기: 스크롤한 만큼 나아간다 ---------- */
const stroll = $('#stroll'), G = { x: null, v: 0, ph: 0, dir: 1 };
scene(stroll, (dt, now) => {
  const [c, w, h] = fit(stroll), r = stroll.getBoundingClientRect(), s = h / 208;
  const goal = clamp((innerHeight * .92 - r.top) / (innerHeight * .8), 0, 1) * (w - 120 * s) + 60 * s; G.x ??= goal;
  const want = calm ? 0 : clamp((goal - G.x) * 3, -420, 420); G.v += (want - G.v) * Math.min(1, dt * 7); if (Math.abs(goal - G.x) < 3) G.v *= .8; G.x = calm ? goal : G.x + G.v * dt;
  if (Math.abs(G.v) > 12) G.dir = Math.sign(G.v); const amp = clamp(Math.abs(G.v) / 90, 0, 1); G.ph += Math.abs(G.v) * dt / (PER * s * Math.max(.4, amp));
  drawWalker(c, { x: G.x, y: h, s, name: who(), pal: PAL.onWhite, phase: G.ph, amp, dir: G.dir, lean: clamp(G.v / 3000, -.12, .12), t: now });
});

/* ---------- 문의 ---------- */
const picked = new Set(), Z = { n: 1, ph: 0, x: 0, j: 0 };
function mail() {
  const l = [...picked].sort((a, b) => a - b).map(i => t().tasks[i]), n = typed.trim();
  $('#mail').href = `mailto:contact@ohmylegai.com?subject=${encodeURIComponent(t().subj(n))}&body=${encodeURIComponent(t().body(n, l))}`;
}
function chips() { $('#chips').innerHTML = ''; t().tasks.forEach((x, i) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = x; b.setAttribute('aria-pressed', picked.has(i));
  b.onclick = () => { picked.has(i) ? picked.delete(i) : picked.add(i); b.setAttribute('aria-pressed', picked.has(i)); Z.j = 1; thud(); mail(); }; $('#chips').append(b); }); mail(); }
$('#copy').onclick = async e => { const m = e.currentTarget.querySelector('em'); try { await navigator.clipboard.writeText('contact@ohmylegai.com'); m.textContent = S('copied'); setTimeout(() => m.textContent = S('copy'), 1800); } catch { getSelection().selectAllChildren(e.target.closest('button').querySelector('span')); } };
scene($('#crawl'), (dt, now) => {
  const [c, w, h] = fit($('#crawl')), n = Math.max(1, picked.size), wide = 100 + (n - 1) * 42, s = Math.min((h - 60) / 194, (w - 30) / (wide + 34)); Z.s = Z.s ? Z.s + (s - Z.s) * Math.min(1, dt * 9) : s;
  if (!calm) { const p0 = Z.ph; Z.ph += dt * 1.05; Z.x += dt * 1.05 * PER * Z.s; if (Math.floor(p0 * 2) !== Math.floor(Z.ph * 2)) step(.4); } Z.j = Math.max(0, Z.j - dt * 2.6);
  const gy = h - 14; c.strokeStyle = '#fff'; c.lineCap = 'round'; c.lineWidth = 8; c.setLineDash([90, 46]); c.lineDashOffset = Z.x % 136; c.beginPath(); c.moveTo(4, gy); c.lineTo(w - 4, gy); c.stroke(); c.setLineDash([]);
  drawWalker(c, { x: w / 2, y: gy - 5, s: Z.s, name: who(), pal: PAL.onRed, phase: Z.ph, amp: calm ? 0 : 1, pairs: n, t: now, lean: .015, hop: Math.sin(Z.j * Math.PI) * 26 });
});

/* ---------- 이름, 언어 ---------- */
$('#name').addEventListener('input', e => { typed = e.target.value; $('#nameNote').textContent = typed.trim() && !clean(typed) && !e.isComposing ? S('bad') : ''; H.sq = .8; H.idle = 0; leadSeal(); mail(); });
$('#nameform').onsubmit = e => { e.preventDefault(); $('#name').blur(); $('#tabs').scrollIntoView({ block: 'start' }); start(W.job); };
const AL = {};
function apply() {
  document.documentElement.lang = lang; document.title = S('title');
  $$('[data-i]').forEach(e => { e.innerHTML = S(e.dataset.i); }); $('#name').placeholder = S('namePh'); $$('[data-al]').forEach(e => { AL[e.dataset.al] ??= e.getAttribute('aria-label'); e.setAttribute('aria-label', lang === 'en' ? EN[e.dataset.al] : AL[e.dataset.al]); });
  $('#lang').textContent = lang === 'ko' ? 'English' : '한국어'; $('#lang').lang = lang === 'ko' ? 'en' : 'ko';
  $('#tabs').innerHTML = ''; t().jobs.forEach((j, i) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = j.t; b.setAttribute('aria-pressed', i === W.job && W.started); b.onclick = () => start(i); $('#tabs').append(b); });
  $$('a[href^="/apps/"]').forEach(a => { a.href = '/apps/' + (q || lang === 'en' ? '?lang=' + lang : ''); });
  chips(); headline(); words(); leadSeal(); if (W.started) start(W.job);
}
$('#lang').onclick = () => { lang = lang === 'ko' ? 'en' : 'ko'; history.replaceState(null, '', '?lang=' + lang + location.hash); apply(); };
let iw = innerWidth, rz; addEventListener('resize', () => { if (innerWidth === iw) return; iw = innerWidth; clearTimeout(rz); rz = setTimeout(() => { headline(); words(); }, 180); });
apply(); requestAnimationFrame(tick);

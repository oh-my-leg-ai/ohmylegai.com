import { drawWalker, fit, PAL } from '/walker.js';
import { EN, KO } from '/cinedim/text.js';
import { stores } from '/stores.js';
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, NAME = '뇌다리에이아이';
$$('[data-i]').forEach(e => KO[e.dataset.i] ??= e.innerHTML); $$('[data-al]').forEach(e => KO[e.dataset.al] ??= e.getAttribute('aria-label')); KO.title = document.title; KO.tip0 = $('#tip').textContent;
const q = new URLSearchParams(location.search).get('lang');
let lang = q === 'en' || q === 'ko' ? q : (navigator.language || 'ko').startsWith('ko') ? 'ko' : 'en';
const S = k => (lang === 'en' ? EN : KO)[k];

/* ---------- 체험: 틀기, 멈추기, 전체 화면 끝내기 ---------- */
let state = 'off', ft = 0, sit = 0;                       // off | play | pause
function set(v) {
  state = v; $('#room').classList.toggle('on', v !== 'off'); const b = $('#play'); b.dataset.i = { off: 'play', play: 'pause', pause: 'resume' }[v]; b.textContent = S(b.dataset.i);
  if (v === 'off') { if (document.activeElement === $('#stop')) b.focus(); $$('.peek').forEach(e => e.classList.remove('peek')); }
  $('#stop').hidden = v === 'off'; $('#tip').textContent = S({ off: 'tip0', play: 'tip1', pause: 'tip2' }[v]);
}
const toggle = () => set(state === 'play' ? 'pause' : 'play');
$('#play').onclick = $('.mid').onclick = toggle; $('#stop').onclick = () => set('off');
addEventListener('keydown', e => { if (e.key === 'Escape' && state !== 'off') set('off'); });
$$('.side').forEach(m => {
  m.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse' && state !== 'off') m.classList.add('peek'); });
  m.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') m.classList.remove('peek'); });
  m.addEventListener('pointerup', e => { if (e.pointerType !== 'mouse' && state !== 'off') m.classList.toggle('peek'); });
});
function dim(v) { $('#room').style.setProperty('--dim', v / 100); $$('[data-d]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.d === v)); }
$$('[data-d]').forEach(b => b.onclick = () => dim(+b.dataset.d)); dim(100);

/* ---------- 그림 ---------- */
const ridge = (x, k) => Math.sin(x * .9 + k) * .5 + Math.sin(x * 2.3 + k * 2) * .28 + Math.sin(x * 5.1 + k * 5) * .1;
function film(dt) {
  const [c, w, h] = fit($('#film')); if (state === 'play' || !ft) ft += dt || .01; const u = h / 100, sun = 58 - Math.min(26, ft * 1.4);
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#1b1446'); g.addColorStop(.42, '#7d2f6b'); g.addColorStop(.72, '#f0654a'); g.addColorStop(1, '#ffc46b'); c.fillStyle = g; c.fillRect(0, 0, w, h);
  c.fillStyle = '#fff'; for (let i = 0; i < 46; i++) { c.globalAlpha = .25 + .5 * Math.abs(Math.sin(ft * .8 + i)); c.fillRect((Math.sin(i * 12.99) * 437.5 % 1 + 1) % 1 * w, ((Math.sin(i * 78.2) * 937.1 % 1 + 1) % 1) * 40 * u, u * .5, u * .5); } c.globalAlpha = 1;
  c.fillStyle = '#ffe9b8'; c.beginPath(); c.arc(w * .64, sun * u, 13 * u, 0, 7); c.fill();
  [['#a8415f', 64, 13, .02], ['#6a2857', 74, 11, .05], ['#2b1238', 87, 5, .16]].forEach(([col, y, a, sp], k) => { c.fillStyle = col; c.beginPath(); c.moveTo(0, h); for (let i = 0; i <= 60; i++) c.lineTo(i / 60 * w, (y - ridge(i / 60 * 7 + ft * sp * 3, k * 2 + 1) * a) * u); c.lineTo(w, h); c.fill(); });
  const wx = 7 * .4 + ft * .48, gy = (87 - ridge(wx, 5) * 5) * u;
  drawWalker(c, { x: w * .4, y: gy, s: u * .19, name: NAME, pal: { fill: '#2b1238', ink: '#ffc46b', leg: '#2b1238', far: '#1c0b26' }, phase: ft * 1.05, amp: 1, t: ft, lean: .04 });
  if (state === 'play') return;
  c.fillStyle = 'rgba(20,8,28,.4)'; c.fillRect(0, 0, w, h); c.fillStyle = '#fff'; c.strokeStyle = '#fff'; c.lineJoin = 'round'; c.lineWidth = 3 * u; c.beginPath();
  if (state === 'off') { c.moveTo(w/2 - 9*u, h/2 - 12*u); c.lineTo(w/2 + 13*u, h/2); c.lineTo(w/2 - 9*u, h/2 + 12*u); c.closePath(); } else { c.rect(w/2 - 10*u, h/2 - 11*u, 5*u, 22*u); c.rect(w/2 + 5*u, h/2 - 11*u, 5*u, 22*u); }
  c.fill(); c.stroke();
}
function seat(dt, now) {
  const [c, w, h] = fit($('#seat')), on = state !== 'off'; sit += ((on ? 1 : 0) - sit) * Math.min(1, dt * 5);
  drawWalker(c, { x: w / 2 - 16, y: h - 3, s: h / 205, name: NAME, pal: on ? PAL.onBlack : PAL.onWhite, sit: sit > .4 ? sit : 0, amp: 0, t: calm ? 0 : now, lean: sit * -.13 });
}
let last = 0, seen = true; new IntersectionObserver(e => { seen = e[0].isIntersecting; if (!seen && state === 'play') set('pause'); }).observe($('#desk'));
(function tick(n) { const dt = Math.min(.04, (n - last) / 1000 || 0); last = n; if (seen && !document.hidden) { film(dt); seat(dt, n / 1000); } requestAnimationFrame(tick); })(0);

/* ---------- 언어 ---------- */
function apply() {
  document.documentElement.lang = lang; document.title = S('title');
  $$('[data-i]').forEach(e => { e.innerHTML = S(e.dataset.i); }); $$('[data-al]').forEach(e => e.setAttribute('aria-label', S(e.dataset.al))); set(state); stores(lang);
  $$('a[href^="/"]').forEach(a => { const u = new URL(a.getAttribute('href'), location.origin); if (u.pathname.includes('privacy')) return; if (q || lang === 'en') u.searchParams.set('lang', lang); else u.searchParams.delete('lang'); a.setAttribute('href', u.pathname + u.search + u.hash); });
  $('#lang').textContent = lang === 'ko' ? 'English' : '한국어'; $('#lang').lang = lang === 'ko' ? 'en' : 'ko';
}
$('#lang').onclick = () => { lang = lang === 'ko' ? 'en' : 'ko'; history.replaceState(null, '', '?lang=' + lang + location.hash); apply(); };
apply();

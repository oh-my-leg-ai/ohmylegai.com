// 도장에 다리가 달린 주인공. 발은 땅에 붙어 있고 무릎은 두 마디 역기구학으로 접힌다.
import { seal, d } from './glyph.js';
const TAU = Math.PI * 2, mix = (a, b, t) => a + (b - a) * t;
const cache = new Map();
function body(name, w, h) {
  const k = name + '|' + w + '|' + h;
  if (!cache.has(k)) {
    const s = seal(name, w, h), path = new Path2D();
    s.strokes.forEach(q => path.addPath(new Path2D(d(q, s.sw * .8))));
    cache.set(k, { ...s, path });
    if (cache.size > 40) cache.delete(cache.keys().next().value);
  }
  return cache.get(k);
}
export const PAL = {
  onRed:   { fill: '#fff', ink: '#d01c05', leg: '#fff', far: '#ffb5a6', paper: '#ffd9d1', line: '#d01c05' },
  onWhite: { fill: '#fff', ink: '#d01c05', leg: '#d01c05', far: '#ee9a8c', paper: '#fff', line: '#d01c05' },
  onBlack: { fill: '#d01c05', ink: '#fff', leg: '#d01c05', far: '#7d1104', paper: '#fff', line: '#d01c05' },
};
export const B = 100, HIP = 84, STRIDE = 58, DUTY = .6, PER = STRIDE / DUTY;   // PER = 한 주기에 가는 거리

function leg(c, hx, hy, ph, amp, dir, w, color, tap = 0) {
  ph = ((ph % 1) + 1) % 1;
  let fx, fy = 0, tilt = 0;
  if (ph < DUTY) { const t = ph / DUTY; fx = STRIDE * (.5 - t); tilt = t > .75 ? (t - .75) * 2.2 : 0; }
  else { const t = (ph - DUTY) / (1 - DUTY), e = t * t * (3 - 2 * t); fx = STRIDE * (-.5 + e); fy = -Math.sin(Math.PI * t) * 25; tilt = mix(.55, -.35, t); }
  fx *= amp; fy *= amp; tilt = tilt * amp - tap * .45;
  if (tilt > 0) fy -= Math.sin(tilt) * 9;
  const ax = hx + fx * dir, ay = -w / 2 + fy - 2, dx = ax - hx, dy = ay - hy;
  const seg = HIP * .49, D = Math.min(Math.hypot(dx, dy), seg * 1.995), a = Math.atan2(dy, dx);
  const k = Math.acos(Math.min(1, D / (2 * seg))) * dir;
  const kx = hx + Math.cos(a - k) * seg, ky = hy + Math.sin(a - k) * seg;
  c.strokeStyle = color; c.lineWidth = w; c.beginPath();
  c.moveTo(hx, hy); c.lineTo(kx, ky); c.lineTo(ax, ay);
  c.lineTo(ax + Math.cos(tilt) * 17 * dir, ay + Math.sin(tilt) * 17);
  c.stroke();
}

export function drawWalker(c, o) {
  const { x, y, s = 1, name, pal, phase = 0, amp = 0, dir = 1, lean = 0, hop = 0, pairs = 1, docs = 0, t = 0, squash = 0, sit = 0, tap = 0 } = o;
  const W = B + (pairs - 1) * 42, sway = Math.sin(phase * TAU * 2) * 3.2 * amp;
  const breathe = (1 - amp) * Math.sin(t * 2.2) * 1.1;
  c.save(); c.translate(x, y); c.scale(s, s); c.lineCap = c.lineJoin = 'round';
  c.translate(0, -hop);
  const hy = -(HIP + 4 * (1 - amp)) * (1 - sit * .68) + sway * .5 + squash * 12;
  const hips = Array.from({ length: pairs }, (_, i) => pairs === 1 ? 0 : -W/2 + 34 + i * (W - 68) / (pairs - 1));
  const lw = 11;
  if (sit) {
    for (const [off, col] of [[-13, pal.far], [13, pal.leg]]) {
      c.strokeStyle = col; c.lineWidth = lw; c.beginPath(); c.moveTo(off, hy);
      c.lineTo(off + 40 * dir, -lw/2 - 30 * (1 - Math.max(0, Math.sin(t * 1.7 + off)) * .15)); c.lineTo(off + 52 * dir, -lw/2); c.lineTo(off + 68 * dir, -lw/2); c.stroke();
    }
  } else {
    hips.forEach((h, i) => leg(c, h - 11 * dir, hy, phase + .5 + i * .23, amp, dir, lw, pal.far));
    hips.forEach((h, i) => leg(c, h + 11 * dir, hy, phase + i * .23, amp, dir, lw, pal.leg, i === hips.length - 1 ? tap : 0));
  }
  c.translate(0, hy + 7); c.rotate(lean + Math.sin(phase * TAU) * .022 * amp);
  c.scale(1 + squash * .1, 1 - squash * .12);
  const b = body(name, W, B), f = b.frame;
  for (let i = 0; i < docs; i++) {                     // 머리에 인 서류
    c.save(); c.translate(Math.sin(t * 5 + i * .8) * amp * (1 + i) * .9 - lean * 40 * (i + 1), -B - 6 - i * 9 + breathe); c.rotate(((i * 37) % 7 - 3) * .012);
    c.fillStyle = pal.paper; c.strokeStyle = pal.line; c.lineWidth = 3.4; c.beginPath(); c.roundRect(-34, -5, 68, 8, 2); c.fill(); c.stroke(); c.restore();
  }
  c.translate(-W / 2, -B + breathe);
  c.fillStyle = pal.fill; c.beginPath(); c.roundRect(0, 0, W, B, f * 1.9); c.fill();
  c.strokeStyle = pal.ink; c.lineWidth = f;
  const ins = pal.fill === '#fff' && pal.leg === '#fff' ? f * 1.05 : f / 2;
  c.beginPath(); c.roundRect(ins, ins, W - ins * 2, B - ins * 2, f * 1.25); c.stroke();
  c.lineWidth = b.sw; c.stroke(b.path);
  c.restore();
}

// 인주로 찍은 자국. 가장자리와 속에 잉크가 덜 묻은 점을 남긴다.
export function imprint(name, size, color = '#d01c05', seed = 1) {
  const c = document.createElement('canvas'), k = Math.min(2, devicePixelRatio || 1); c.width = c.height = size * k;
  const g = c.getContext('2d'); g.scale(size * k / 200, size * k / 200); g.lineCap = g.lineJoin = 'round'; g.strokeStyle = color;
  const b = seal(name, 200, 200), f = b.frame;
  g.lineWidth = f; g.beginPath(); g.roundRect(f / 2 + 1, f / 2 + 1, 198 - f, 198 - f, f * 1.5); g.stroke();
  g.lineWidth = b.sw; b.strokes.forEach(q => g.stroke(new Path2D(d(q, b.sw * .8))));
  let r = seed * 9301 + 49297; const rnd = () => (r = (r * 16807) % 2147483647) / 2147483647;
  g.globalCompositeOperation = 'destination-out';
  for (let i = 0; i < 900; i++) { g.globalAlpha = rnd() * .8; g.beginPath(); g.arc(rnd() * 200, rnd() * 200, rnd() * rnd() * 1.7, 0, TAU); g.fill(); }
  return c;
}

export function fit(cv) {
  const k = Math.min(2, devicePixelRatio || 1), w = cv.clientWidth, h = cv.clientHeight;
  if (cv.width !== Math.round(w * k) || cv.height !== Math.round(h * k)) { cv.width = Math.round(w * k); cv.height = Math.round(h * k); }
  const c = cv.getContext('2d'); c.setTransform(k, 0, 0, k, 0, 0); c.clearRect(0, 0, w, h); return [c, w, h];
}

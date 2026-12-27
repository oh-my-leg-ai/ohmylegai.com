// 한글·영문을 도장 글씨(굵기가 같은 둥근 획)로 조합한다.
// 모든 좌표는 획 중심선 기준이다. 선 하나 = {p:[[x,y]...], closed, stem}
const L = (...p) => ({ p });
const O = (x0, y0, x1, y1) => ({ o: [x0, y0, x1, y1] });
const C = {
  ㄱ: [L([0,0],[1,0],[1,1])], ㄴ: [L([0,0],[0,1],[1,1])], ㄷ: [L([1,0],[0,0],[0,1],[1,1])],
  ㄹ: [L([0,0],[1,0],[1,.5],[0,.5],[0,1],[1,1])], ㅁ: [{ p: [[0,0],[1,0],[1,1],[0,1]], closed: true }],
  ㅂ: [L([0,0],[0,1],[1,1],[1,0]), L([0,.5],[1,.5])],
  ㅅ: [L([.5,0],[.5,.3],[0,1]), L([.5,.3],[1,1])], ㅇ: [O(0,0,1,1)],
  ㅈ: [L([0,0],[1,0]), L([.5,0],[.5,.42],[0,1]), L([.5,.42],[1,1])],
  ㅊ: [L([.5,0],[.5,.3]), L([0,.3],[1,.3]), L([.5,.3],[.5,.58],[0,1]), L([.5,.58],[1,1])],
  ㅋ: [L([0,0],[1,0],[1,1]), L([0,.5],[1,.5])], ㅌ: [L([1,0],[0,0],[0,1],[1,1]), L([0,.5],[1,.5])],
  ㅍ: [L([0,0],[1,0]), L([0,1],[1,1]), L([.28,0],[.28,1]), L([.72,0],[.72,1])],
  ㅎ: [L([.3,0],[.7,0]), L([0,.28],[1,.28]), O(.08,.56,.92,1)],
};
const LINES = { ㄱ:1.6, ㄴ:1.6, ㄷ:2, ㄹ:3, ㅁ:2, ㅂ:2.4, ㅅ:2, ㅇ:2, ㅈ:2.4, ㅊ:3, ㅋ:2.2, ㅌ:3, ㅍ:2, ㅎ:3.8 };
const pair = s => [...s];
const DBL = { ㄲ:'ㄱㄱ', ㄸ:'ㄷㄷ', ㅃ:'ㅂㅂ', ㅆ:'ㅅㅅ', ㅉ:'ㅈㅈ', ㄳ:'ㄱㅅ', ㄵ:'ㄴㅈ', ㄶ:'ㄴㅎ', ㄺ:'ㄹㄱ', ㄻ:'ㄹㅁ', ㄼ:'ㄹㅂ', ㄽ:'ㄹㅅ', ㄾ:'ㄹㅌ', ㄿ:'ㄹㅍ', ㅀ:'ㄹㅎ', ㅄ:'ㅂㅅ' };
const CHO = pair('ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ');
const JUNG = pair('ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ');
const JONG = ['', ...pair('ㄱㄲㄳㄴㄵㄶㄷㄹㄺㄻㄼㄽㄾㄿㅀㅁㅂㅄㅅㅆㅇㅈㅊㅋㅌㅍㅎ')];
// 세로 모음: [왼쪽 곁줄기 높이들, 줄기 수, 오른쪽 곁줄기, 줄기 사이 이음]
const V = { ㅏ:[[],1,[.5],[]], ㅑ:[[],1,[.36,.64],[]], ㅓ:[[.5],1,[],[]], ㅕ:[[.36,.64],1,[],[]], ㅣ:[[],1,[],[]],
  ㅐ:[[],2,[],[.5]], ㅒ:[[],2,[],[.36,.64]], ㅔ:[[.5],2,[],[]], ㅖ:[[.36,.64],2,[],[]] };
const H = { ㅗ:[[.5],-1], ㅛ:[[.3,.7],-1], ㅜ:[[.5],1], ㅠ:[[.3,.7],1], ㅡ:[[],0] };
const MIX = { ㅘ:'ㅗㅏ', ㅙ:'ㅗㅐ', ㅚ:'ㅗㅣ', ㅝ:'ㅜㅓ', ㅞ:'ㅜㅔ', ㅟ:'ㅜㅣ', ㅢ:'ㅡㅣ' };
const A = {
  A:[L([0,1],[0,0],[1,0],[1,1]),L([0,.55],[1,.55])], B:[{p:[[0,0],[.85,0],[.85,.48],[0,.48]],closed:true},L([.85,.48],[1,.48],[1,1],[0,1],[0,.48])],
  C:[L([1,0],[0,0],[0,1],[1,1])], D:[{p:[[0,0],[.8,0],[1,.2],[1,.8],[.8,1],[0,1]],closed:true}], E:[L([1,0],[0,0],[0,1],[1,1]),L([0,.5],[.85,.5])],
  F:[L([1,0],[0,0],[0,1]),L([0,.5],[.85,.5])], G:[L([1,0],[0,0],[0,1],[1,1],[1,.52],[.55,.52])], H:[L([0,0],[0,1]),L([1,0],[1,1]),L([0,.5],[1,.5])],
  I:[L([.5,0],[.5,1])], J:[L([1,0],[1,1],[0,1],[0,.7])], K:[L([0,0],[0,1]),L([1,0],[1,.3],[0,.5]),L([0,.5],[1,.7],[1,1])], L:[L([0,0],[0,1],[1,1])],
  M:[L([0,1],[0,0],[1,0],[1,1]),L([.5,0],[.5,.7])], N:[L([0,1],[0,0],[1,1],[1,0])], O:[O(0,0,1,1)], P:[L([0,1],[0,0],[1,0],[1,.55],[0,.55])],
  Q:[O(0,0,1,1),L([.6,.72],[1,1])], R:[L([0,1],[0,0],[1,0],[1,.5],[0,.5]),L([.5,.5],[1,1])], S:[L([1,0],[0,0],[0,.5],[1,.5],[1,1],[0,1])],
  T:[L([0,0],[1,0]),L([.5,0],[.5,1])], U:[L([0,0],[0,1],[1,1],[1,0])], V:[L([0,0],[0,.5],[.5,1],[1,.5],[1,0])], W:[L([0,0],[.2,1],[.5,.3],[.8,1],[1,0])],
  X:[L([0,0],[1,1]),L([1,0],[0,1])], Y:[L([0,0],[0,.45],[1,.45],[1,0]),L([.5,.45],[.5,1])], Z:[L([0,0],[1,0],[0,1],[1,1])],
  0:[O(0,0,1,1)], 1:[L([.15,.15],[.55,0],[.55,1])], 2:[L([0,0],[1,0],[1,.5],[0,.5],[0,1],[1,1])], 3:[L([0,0],[1,0],[1,1],[0,1]),L([.15,.5],[1,.5])],
  4:[L([0,0],[0,.6],[1,.6]),L([1,0],[1,1])], 5:[L([1,0],[0,0],[0,.5],[1,.5],[1,1],[0,1])], 6:[L([1,0],[0,0],[0,1],[1,1],[1,.5],[0,.5])],
  7:[L([0,0],[1,0],[1,1])], 8:[{p:[[0,0],[1,0],[1,1],[0,1]],closed:true},L([0,.5],[1,.5])], 9:[L([1,.5],[0,.5],[0,0],[1,0],[1,1],[0,1])],
  '&':[L([1,1],[.1,.25],[.1,0],[.7,0],[.7,.3],[0,.6],[0,1],[.6,1],[1,.6])], '-':[L([0,.5],[1,.5])], '.':[L([.5,.99],[.5,1])],
};
const put = (list, x, y, w, h) => list.map(s => s.o
  ? { o: [x + s.o[0]*w, y + s.o[1]*h, x + s.o[2]*w, y + s.o[3]*h] }
  : { ...s, p: s.p.map(([a, b]) => [x + a*w, y + b*h]) });

function cons(j, x, y, w, h, sw) {
  if (!DBL[j]) return put(C[j], x, y, w, h);
  const [a, b] = DBL[j], g = Math.min(sw * 1.75, w * .34), k = (w - g) / 2;
  return [...put(C[a], x, y, k, h), ...put(C[b], x + k + g, y, k, h)];
}
const lines = j => DBL[j] ? Math.max(...[...DBL[j]].map(c => LINES[c])) : LINES[j];

export const known = ch => /[가-힣]/.test(ch) || !!A[ch.toUpperCase()];
export const clean = s => {
  s = s.replace(/\(주\)|㈜|주식회사|\(유\)|유한회사/g, ' ').replace(/[,\s]+(inc|co|ltd|corp|llc|gmbh)\b\.?/gi, ' ').trim();
  const all = [...s].filter(known);
  if (all.length <= 12) return all.join('');
  let out = ''; for (const w of s.split(/\s+/)) { const k = [...w].filter(known).join(''); if (out && (out + k).length > 12) break; out += k; }
  return out.slice(0, 12);
};

// 한 글자를 x,y,w,h 칸에 넣는다
export function glyph(ch, x, y, w, h, sw) {
  const code = ch.charCodeAt(0) - 0xac00;
  if (code < 0 || code > 11171) {
    const g = A[ch.toUpperCase()]; return g ? put(g, x, y, w, h) : [];
  }
  const c = CHO[Math.floor(code / 588)], f = JONG[code % 28];
  let v = JUNG[Math.floor(code % 588 / 28)], hv = null, vv = null;
  if (MIX[v]) [hv, vv] = MIX[v]; else if (H[v]) hv = v; else vv = v;
  const out = [], gap = Math.min(sw * 1.85, w * .3, h * .2);
  const gy = Math.max(gap, Math.min(sw * 2.5, h / Math.max(4, vlines(ch)) * .92));
  let uh = h;
  if (f) {                                   // 받침
    const top = lines(c) + (hv ? 1.5 : 0), fl = lines(f);
    const fh = (h - gy) * Math.min(.46, Math.max(.26, (fl - .4) / (top + fl)));
    uh = h - gy - fh;
    out.push(...cons(f, x, y + uh + gy, w, fh, sw));
  }
  let cw = w;
  if (vv) {                                  // 세로 모음
    const [lt, n, rt, br] = V[vv];
    const tick = Math.max(w * .17, sw * 1.15), between = Math.min(sw * 1.8, w * .22);
    const x1 = x + w - (rt.length ? tick : 0), x0 = n === 2 ? x1 - between : x1;
    out.push({ p: [[x0, y], [x0, y + uh]], stem: !f });
    if (n === 2) out.push({ p: [[x1, y], [x1, y + uh]], stem: !f });
    rt.forEach(t => out.push({ p: [[x1, y + uh*t], [x1 + tick, y + uh*t]] }));
    br.forEach(t => out.push({ p: [[x0, y + uh*t], [x1, y + uh*t]] }));
    const lx = lt.length ? tick * .95 : 0;
    lt.forEach(t => out.push({ p: [[x0 - lx, y + uh*t], [x0, y + uh*t]] }));
    cw = x0 - x - Math.max(gap, lx ? lx + gap * .55 : 0);
  }
  let ch2 = uh;
  if (hv) {                                  // 가로 모음
    const [ts, d] = H[hv], vh = d ? Math.max(uh * .2, sw * 1.35) : 0;
    const base = d > 0 ? y + uh - vh : y + uh;
    if (vv && !f) { /* ㅚ·ㅢ 류: 가로획을 줄기 앞까지만 */ }
    out.push({ p: [[x, base], [x + cw, base]] });
    ts.forEach(t => out.push({ p: d > 0 ? [[x + cw*t, base], [x + cw*t, base + vh]] : [[x + cw*t, base - vh], [x + cw*t, base]] }));
    ch2 = (d > 0 ? base : base - vh) - y - (d < 0 ? gy * .75 : gy);
  }
  // 세로로 긴 칸에서 초성이 지나치게 늘어지지 않게 한다
  out.push(...cons(c, x, y, cw, ch2, sw));
  return out;
}

const weight = ch => ch === ' ' ? .42 : /[I.1]/i.test(ch) ? .5 : /[a-z0-9&-]/i.test(ch) ? .86 : 1;
const vlines = ch => { const c = ch.charCodeAt(0) - 0xac00; if (c < 0 || c > 11171) return 3;
  const j = JUNG[Math.floor(c % 588 / 28)], f = JONG[c % 28];
  return lines(CHO[Math.floor(c / 588)]) + (H[j] || MIX[j] ? 1.5 : 0) + (f ? lines(f) : 0); };

// 가로로 나란히 서는 획 수 (굵기 상한 계산용)
const cols = ch => { const c = ch.charCodeAt(0) - 0xac00; if (c < 0 || c > 11171) return 2.5;
  let v = JUNG[Math.floor(c % 588 / 28)]; if (MIX[v]) v = MIX[v][1];
  const k = DBL[CHO[Math.floor(c / 588)]] ? 3.4 : 2;
  return k + (V[v] ? V[v][1] + (V[v][0].length ? .9 : 0) + (V[v][2].length ? .6 : 0) : 0); };

// 글줄: 폭 w 를 가득 채운다. 반환 {strokes, sw}
export function line(text, x, y, w, h, swMax) {
  const cs = [...text], g0 = .24, tot = cs.reduce((a, c) => a + weight(c), 0) + g0 * (cs.length - 1), u = w / tot;
  let sw = Math.min(swMax ?? 1e9, u * .2, ...cs.map(c => c === ' ' ? 1e9 : Math.min(h / (vlines(c) * 1.75), u * weight(c) / (cols(c) * 1.62))));
  const s = []; let cx = x;
  cs.forEach((c, i) => {
    const cw = u * weight(c);
    if (c !== ' ') glyph(c, cx + sw/2, y + sw/2, cw - sw, h - sw, sw).forEach(k => s.push({ ...k, i, ch: c }));
    cx += cw + u * g0;
  });
  return { strokes: s, sw };
}

// 도장: 이름을 1~3줄로 나눠 네모 안에 채운다
export function seal(name, w, h) {
  const cs = [...name], n = cs.length, wide = w / h;
  let rows = n <= 2 ? 1 : n <= 8 ? 2 : 3;
  if (wide > 1.7) rows = n <= Math.ceil(wide * 2.2) ? 1 : 2;
  const per = []; let left = n;
  for (let r = 0; r < rows; r++) { const k = Math.floor(left / (rows - r)); per.push(k); left -= k; }
  const f = Math.min(w, h) * .062, pad = f * 2.15, iw = w - pad*2, ih = h - pad*2, rg = Math.min(f * 1.25, ih * .1);
  const rh = (ih - rg * (rows - 1)) / rows, strokes = []; let at = 0, sw = 1e9; const rs = [];
  per.forEach((k, r) => { rs.push([cs.slice(at, at + k).join(''), pad + r * (rh + rg)]); at += k; });
  rs.forEach(([t, y]) => { sw = Math.min(sw, line(t, pad, y, iw, rh, f * 1.12).sw); });
  rs.forEach(([t, y]) => strokes.push(...line(t, pad, y, iw, rh, sw).strokes));
  return { strokes, sw, frame: f, w, h };
}

// 획 → 경로 문자열 (모서리를 둥글린다)
export function d(s, r = 8) {
  const n = v => v.toFixed(2);
  if (s.o) {
    const [x0, y0, x1, y1] = s.o, k = Math.min(x1 - x0, y1 - y0) / 2;
    return `M${n(x0)} ${n(y0+k)}A${n(k)} ${n(k)} 0 0 1 ${n(x0+k)} ${n(y0)}L${n(x1-k)} ${n(y0)}A${n(k)} ${n(k)} 0 0 1 ${n(x1)} ${n(y0+k)}L${n(x1)} ${n(y1-k)}A${n(k)} ${n(k)} 0 0 1 ${n(x1-k)} ${n(y1)}L${n(x0+k)} ${n(y1)}A${n(k)} ${n(k)} 0 0 1 ${n(x0)} ${n(y1-k)}Z`;
  }
  const p = s.p, m = p.length, cut = (a, b) => {
    const l = Math.hypot(b[0]-a[0], b[1]-a[1]) || 1, t = Math.min(r, l / 2) / l;
    return [a[0] + (b[0]-a[0]) * t, a[1] + (b[1]-a[1]) * t];
  };
  let out = '';
  if (s.closed) {
    p.forEach((c, i) => { const a = cut(c, p[(i+m-1) % m]), b = cut(c, p[(i+1) % m]);
      out += `${i ? 'L' : 'M'}${n(a[0])} ${n(a[1])}Q${n(c[0])} ${n(c[1])} ${n(b[0])} ${n(b[1])}`; });
    return out + 'Z';
  }
  out = `M${n(p[0][0])} ${n(p[0][1])}`;
  for (let i = 1; i < m - 1; i++) { const a = cut(p[i], p[i-1]), b = cut(p[i], p[i+1]);
    out += `L${n(a[0])} ${n(a[1])}Q${n(p[i][0])} ${n(p[i][1])} ${n(b[0])} ${n(b[1])}`; }
  return out + `L${n(p[m-1][0])} ${n(p[m-1][1])}`;
}

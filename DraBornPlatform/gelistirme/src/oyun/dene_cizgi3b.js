import { uygulama } from '../uygulama.js';
import * as gok from '../sahne/gok.js'; import * as sinif from '../sahne/sinif.js'; import * as sokak from '../sahne/sokak.js'; import * as bogaz from '../sahne/bogaz.js'; import * as tahta from '../nesne/tahta.js';
import { Adam } from './adam.js'; import { Hat } from './hat.js'; import { Cizgi3B } from './cizgi3b.js';
// örnek koşu pozu: [X ekseninde ileri, yukarı]; ayak en altta Y0
const S = Math.sin, C = Math.cos;
export function adamCiz(X, Y, f) {
  const L = [], yol = (p, k = 1) => { const n = 12, x = new Float32Array(n + 1), y = new Float32Array(n + 1), q = new Float32Array(n + 1); for (let i = 0; i <= n; i++) { const t = i / n, a = (1 - t) * (1 - t), b = 2 * t * (1 - t), c = t * t; x[i] = X + p[0][0] * a + p[1][0] * b + p[2][0] * c; y[i] = p[0][1] * a + p[1][1] * b + p[2][1] * c; q[i] = 0.75 - 0.25 * t; } L.push({ x, y, p: q, k }); };
  const h = 0.45 + 0.03 * Math.abs(S(f)), kal = [0, h], om = [0.07, h + 0.23]; yol([kal, [0.0, h + 0.13], [0.085, h + 0.28]], 1.05);
  for (const q of [0, Math.PI]) { const a = 0.15 + 0.75 * S(f + q), b = a - 0.55 - 0.5 * C(f + q), dz = [kal[0] + 0.23 * S(a), kal[1] - 0.23 * C(a)], ay = [dz[0] + 0.23 * S(b), dz[1] - 0.23 * C(b)], kd = [2 * dz[0] - (kal[0] + ay[0]) / 2, 2 * dz[1] - (kal[1] + ay[1]) / 2]; yol([kal, kd, ay]); yol([ay, [ay[0] + 0.03, ay[1]], [ay[0] + 0.07, ay[1] + 0.01]], 0.9);
    const c = 0.1 - 0.8 * S(f + q), d = c + 1.1, di = [om[0] + 0.16 * S(c), om[1] - 0.16 * C(c)], el = [di[0] + 0.16 * S(d), di[1] - 0.16 * C(d)]; yol([om, [2 * di[0] - (om[0] + el[0]) / 2, 2 * di[1] - (om[1] + el[1]) / 2], el], 0.9); }
  { const n = 34, x = new Float32Array(n + 1), y = new Float32Array(n + 1), p = new Float32Array(n + 1), m = [0.12, h + 0.41]; for (let i = 0; i <= n; i++) { const a = -1.7 + i / n * 6.5; const r = 0.125 * (1 + 0.05 * S(a * 2 + 1) + 0.02 * S(a * 3)); x[i] = X + m[0] + r * C(a); y[i] = m[1] + r * S(a); p[i] = 0.8 + 0.2 * S(a * 1.7); } L.push({ x, y, p, k: 1 }); }
  let dip = 9; for (const c of L) for (const y of c.y) dip = Math.min(dip, y); for (const c of L) for (let i = 0; i < c.y.length; i++) c.y[i] += Y - dip; return L;
}
const egri = (P, n = 30) => { const o = []; for (let i = 0; i <= n; i++) { const t = i / n, k = t * (P.length - 1), a = Math.min(P.length - 2, k | 0), f = k - a, g = f * f * (3 - 2 * f); o.push([P[a][0] + (P[a + 1][0] - P[a][0]) * f, P[a][1] + (P[a + 1][1] - P[a][1]) * g]); } return o; };
(async () => {
  const u = await uygulama({ gok, sinif, sokak, bogaz, tahta }, { tuval: document.getElementById('tuval'), en: 1920, boy: 1080, msaa: 4 }).catch(e => { console.error(e.stack || e); throw e; }), b = u.b, c3 = new Cizgi3B(b), cu = new Cizgi3B(b, { sahne: b.uzay }), ad = new Adam(); { const n = 40, x = [], y = [], p = []; for (let i = 0; i <= n; i++) { const a = -1.5 + i / n * 6.6, r = 0.15 * (1 + 0.07 * S(a * 2 + 1) + 0.03 * S(a * 3)); x.push(r * C(a)); y.push(0.16 + r * S(a) * 1.05); p.push(0.8); } ad.kafaKoy([{ x, y, p }]); }
  const Y = [
    { ad: 'sinif', T: 0, hat: new Hat([[2, 0.755, 2.74], [-3, 0.755, 2.74]], { u: 0.20, taraf: -1 }), k: [-0.2, 1.3, 5.0, -0.2, 0.95, 2.5, 34], X: 9.5 },
    { ad: 'yakin', T: 0, hat: 0, k: [0.35, 1.12, 3.75, 0.0, 0.84, 2.7, 30], X: 9.5 },
    { ad: 'cok yakin', T: 0, hat: 0, k: [0.22, 0.98, 3.25, 0.12, 0.88, 2.74, 30], X: 9.0 },
    { ad: 'cati', T: 61, hat: new Hat([[-165, 1, -8], [-240, -1, -12]], { u: 3 }), k: [-181, 7, 12, -186, 3, -10, 40], X: 6 },
    { ad: 'deniz', T: 74, hat: new Hat([[-600, -20, 40], [-1700, -20, -40]], { u: 50 }), k: [-860, 60, 780, -980, 10, 0, 45], X: 5 },
    { ad: 'uzay', T: 110, hat: null, k: undefined, X: 5 },
  ];
  const gz = Y[0].hat; Y[1].hat = Y[2].hat = gz; const L = [[[0, 0], [7, 0]], [[7.4, 0.02], [9, 0.05], [10.6, 0.55], [12.2, 0.45], [13.4, 0.9]], [[12.2, 1.5], [13.5, 1.9], [15, 1.5], [17, 1.5]], [[14, 0.2], [16, 0.7], [18, 0.1]], [[4, 0.9], [5, 1.4], [6, 1.1]]];
  let son = -1, yazan = 0; const gl = b.r.getContext(), px = new Uint8Array(4), bek = () => gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); window.durum = {};
  const c31 = c3, kur = (v, c3) => { c3.temizle(); for (const l of L) { const id = c3.ekle({ hat: v.hat }); egri(l, 60).forEach(([x, y], i) => c3.uzat(id, x, y, 0.7 + 0.2 * S(i * 0.3))); c3.bitir(id); } yazan = c3.ekle({ hat: v.hat }); c3.zeminVer(v.T === 0 ? [[[0, 0], [25, 0]]] : null); };
  const zemin = X => { for (const l of L.slice(0, 2)) for (let i = 0, e = egri(l, 60); i < e.length - 1; i++) if (X >= e[i][0] && X <= e[i + 1][0]) return e[i][1] + (e[i + 1][1] - e[i][1]) * (X - e[i][0]) / (e[i + 1][0] - e[i][0]); return 0; };
  let oncek = 0, X0 = 0; const kare = (t, i, dt) => { const v = Y[i], y = t; const c3 = i === 5 ? cu : c31; if (i === 5 && !v.hat) { u.kare({ T: 110, ta: 3, adim: 0, bekleme: 0 }, { ornek: 1 }); const m = u.uKam.matrixWorld.elements, h = (f, r) => [m[12] - m[8] * f + m[0] * r, m[13] - m[9] * f, m[14] - m[10] * f + m[2] * r]; v.hat = new Hat([h(10, -4), h(10, 6)], { u: 0.55 }); } if (i !== son) { son = i; kur(v, c3); X0 = v.X + 1.2; }
    c3.parcalar([{ X: v.X - 2.6, Y: 1.0 }, { X: v.X + 2.4, Y: 0.4 }], v.hat); const X = v.X - 2.2 + y * 1.6; ad.guncelle(dt, { X, Y: zemin(X), vx: 1.6, vy: 0, egim: Math.atan((zemin(X + 0.05) - zemin(X - 0.05)) / 0.1), durum: 'kos', yon: 1, bak: [X + 3, 1] }); c3.adam(ad.cizgiler(), v.hat); const x = i === 2 ? v.X - 0.7 + y * 1.2 : v.X + 1.2 + y * 2.2, yy = (i === 2 ? 0.55 : 1.15) + (i === 2 ? 0.12 : 0.35) * S(x * 1.3); c3.uzat(yazan, x, yy, 0.8); c3.tebesir({ X: x, Y: yy, hat: v.hat, boy: i === 1 ? 0.45 : 0.95, basili: true, hiz: 2.2 });
    if (y > 0.55 && !v.s) { v.s = 1; c3.silAralik(null, 4.4, 5.6, 0.4); c3.silAralik(null, 14.8, 16.2); } c3.guncelle(dt, u.kam); u.kare({ T: v.T, ta: t + 3, adim: 0, bekleme: 0 }, { ornek: 1, tohum: (t * 60) | 0, kamEl: v.k || null, acik: i === 1 ? 0.02 : 0, odak: i === 1 ? 1.35 : null }); };
  for (let i = 0; i < Y.length - 1; i++) for (let j = 0; j < 2; j++) kare(0, i, 0.016);
  // hız: 40 çizgi, 4000 nokta, 5000 tane; sınıfta gölgeyle
  if (/*HIZ*/true) { const v = Y[0]; c3.temizle(); for (let k = 0; k < 40; k++) { const id = c3.ekle({ hat: v.hat, tozsuz: true }); for (let j = 0; j < 100; j++) c3.uzat(id, 4 + (k % 4) * 3.5 + j * 0.05, -1 + (k / 4 | 0) * 0.42 + 0.2 * S(j * 0.1 + k), 0.7); }
    const olc = (ac, gol) => { c3.gorunur(ac); const t0 = performance.now(); for (let j = 0; j < 30; j++) { if (ac) { if (j % 8 === 0) c3.toz(9, 1, v.hat, { n: 1250 }); if (gol) c3.adam(adamCiz(9, 0, j), v.hat); c3.tebesir(gol ? { X: 11, Y: 1, hat: v.hat, boy: 1, basili: true, hiz: 2 } : null); if (gol) c3.guncelle(0.016, u.kam); } u.kare({ T: 0, ta: 3, adim: 0, bekleme: 0 }, { ornek: 1, kamEl: v.k, acik: 0 }); bek(); } return +((performance.now() - t0) / 30).toFixed(2); };
    c3.guncelle(0.016, u.kam); olc(true, true); window.durum.kapali = olc(false, false); window.durum.golgesiz = olc(true, false); window.durum.hepsi = olc(true, true); window.durum.kapali2 = olc(false, false); window.durum.parca = c3.ust; c3.gorunur(true); c3.tebesir(null); son = -1; }
  for (const v of Y) v.s = 0; const bas = performance.now(); window.hazir = true; let en = 0;
  const tik = () => { const t = (performance.now() - bas) / 1000, i = Math.min(Y.length - 1, t | 0), dt = Math.min(0.05, t - oncek); oncek = t; kare(t - i, i, dt); window.durum.ad = Y[i].ad; requestAnimationFrame(tik); }; tik();
})();

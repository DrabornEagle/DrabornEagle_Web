// Deneme: çatılar. X'i gezdirir, zemin çizgilerini basar.
import { dunyaKur } from './dunya.js'; import { Cizgi3B } from './cizgi3b.js'; import { bolumCati } from './bolum_cati.js';
import * as gok from '../sahne/gok.js'; import * as sokak from '../sahne/sokak.js'; import * as bogaz from '../sahne/bogaz.js'; import * as THREE from 'three';
document.getElementById('perde')?.remove();
const S = window.DENE || { X0: 2, X1: 118, sure: 8, zemin: 1, oran: 0 };
(async () => {
  const en = S.oran ? 640 : 1920, boy = S.oran ? 1386 : 1080, dn = await dunyaKur({ gok, sokak, bogaz }, { tuval: document.getElementById('tuval'), en, boy }), b = dn.b; dn.ac('gok', 'sokak', 'bogaz');
  const o = { THREE, b }, B = bolumCati(o), c3 = new Cizgi3B(b, { golge: false }); B.kur(); B.basladi();
  if (S.zemin) for (const p of B.zemin) { const id = c3.ekle({ hat: B.hat, tozsuz: true }); for (const [x, y] of p) c3.uzat(id, x, y + 0.02, 0.8); c3.bitir(id); }
  // basit bir vekil adam: gövde, bacak, kol, yuvarlak kafa
  const F = a => new Float32Array(a), vek = (X, Y, t) => { const s = Math.sin(t * 11), L = [[0, .62, .02, .36], [.02, .36, .16 * s, .18, .22 * s - .08, 0], [.02, .36, -.16 * s, .18, -.22 * s - .08, .02], [0, .58, .12 * s, .44, .2 * s + .08, .5], [0, .58, -.12 * s, .44, -.2 * s + .08, .46]], K = []; for (let i = 0; i <= 18; i++) { const a = i / 18 * 6.3 + 1; K.push(.02 + .135 * Math.cos(a), .78 + .14 * Math.sin(a)); } L.push(K); return L.map(q => ({ x: F(q.filter((_, i) => i % 2 === 0).map(x => x + X)), y: F(q.filter((_, i) => i % 2).map(y => y + Y)), p: F(q.filter((_, i) => i % 2).map(() => .8)), k: 1 })); };
  const kare = (t, dt) => { const X = S.X0 + (S.X1 - S.X0) * Math.min(1, t / S.sure); let Y = B.cati(X); if (Y === null) { let a = X, c = X; while (B.cati(a) === null && a > 0) a -= .1; while (B.cati(c) === null && c < 135) c += .1; const q = (X - a) / (c - a); Y = (B.cati(a) ?? 5) * (1 - q) + (B.cati(c) ?? 0) * q + 1.6 * q * (1 - q) * 2; } B.tehlikeX = Math.max(B.tehlikeX, X - (S.yag || 6)); B.guncelle(dt, { X, Y }); c3.adam(vek(X, Y, t), B.hat); c3.guncelle(dt, dn.kam);
    const k = B.kamera({ X, Y, hiz: S.hiz || 3, oran: en / boy, t }); dn.kare({ T: S.T || B.T(X), ta: t, k, bak: B.bak(), tohum: (t * 60) | 0 }); return X; };
  for (let i = 0; i < 3; i++) kare(0, 0.016); const gl = b.r.getContext(), px = new Uint8Array(4), ol = [];
  const t0 = performance.now(); let son = 0; window.hazir = true; window.durum = {}; let say = 0;
  const tik = () => { const t = (performance.now() - t0) / 1000; const q = performance.now(), X = kare(t, Math.min(.05, t - son)); son = t; if (say++ % 40 === 5) { gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); ol.push(+(performance.now() - q).toFixed(1)); } window.durum = { X: +X.toFixed(1), ms: ol.join(' '), cizim: b.r.info.render.calls }; requestAnimationFrame(tik); }; tik();
})().catch(e => { console.error(e.stack || e); });

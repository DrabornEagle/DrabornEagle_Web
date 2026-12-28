// Boğaz bölümünün denemesi: üç örnek çizgi (düz, kemer, dalgalı), gezen kamera, çöp figür.
import { dunyaKur } from './dunya.js';
import * as THREE from 'three';
import * as gok from '../sahne/gok.js'; import * as sokak from '../sahne/sokak.js'; import * as bogaz from '../sahne/bogaz.js';
import { bolumBogaz } from './bolum_bogaz.js'; import { Serit } from './bogaz_kopru.js';
import PLAN from './dene_bogaz.json';
document.getElementById('perde')?.remove();
(async () => {
  const u = await dunyaKur({ gok, sokak, bogaz }, { tuval: document.getElementById('tuval'), en: PLAN.en || 1920, boy: PLAN.boy || 1080, msaa: 4 }), b = u.b;
  const L = bolumBogaz({ THREE, u, b }); L.kur(); const oran = u.motor.w / u.motor.h, adam = new Serit(b.moduller.bogaz.ortak, L.orgu.zaman, { kap: 300, parlak: 1.0 }); b.sahne.add(adam.o);
  const A = L.adalar, son = L.zemin[4][0], ara = [[1.5, 0, A[0].X0, A[0].h], [A[0].X1, A[0].h, A[1].X0, A[1].h], [A[1].X1, A[1].h, A[2].X0, A[2].h], [A[2].X1, A[2].h, son[0] + 0.2, son[1]]], sek = { duz: f => 0, kemer: f => 2.0 * Math.sin(Math.PI * f), dalga: f => 0.42 * Math.sin(f * Math.PI * 6) * Math.min(1, 6 * f, 6 * (1 - f)) + 0.25 * Math.sin(Math.PI * f), rampa: f => 0.2 * Math.sin(Math.PI * f) }; const N = 160;
  const cz = PLAN.cizgi.map(([no, tur, t0, sure], i) => { const [a, ya, c, yc] = ara[no]; const x = new Float32Array(N), y = new Float32Array(N); for (let j = 0; j < N; j++) { const f = j / (N - 1); x[j] = a - 0.12 + (c - a + 0.24) * f; y[j] = ya + (yc - ya) * f + sek[tur](f) + 0.01 * Math.sin(j * 0.7); } return { id: 'c' + i, nok: { x, y, n: 0 }, t0, sure, no }; });
  const yuk = X => { for (const c of cz) { const n = c.nok.n; if (n && X >= c.nok.x[0] && X <= c.nok.x[n - 1]) { const f = (X - c.nok.x[0]) / (c.nok.x[N - 1] - c.nok.x[0]) * (N - 1), i = Math.min(N - 2, f | 0); return c.nok.y[i] + (c.nok.y[i + 1] - c.nok.y[i]) * (f - i); } } for (const z of L.zemin) for (let i = 1; i < z.length; i++) if (X >= z[i - 1][0] && X <= z[i][0]) return z[i - 1][1] + (z[i][1] - z[i - 1][1]) * (X - z[i - 1][0]) / (z[i][0] - z[i - 1][0]); return 0; };
  const cop = (X, Y, t) => { const s = Math.sin(t * 9), c = Math.cos(t * 9), P = (a, k = 1) => ({ x: Float32Array.from(a.filter((_, i) => !(i & 1)).map(v => X + v)), y: Float32Array.from(a.filter((_, i) => i & 1).map(v => Y + v)), k }); const kafa = []; for (let i = 0; i <= 14; i++) kafa.push(0.02 + 0.13 * Math.cos(i * 0.449), 0.86 + 0.14 * Math.sin(i * 0.449)); return [P(kafa), P([0, 0.72, 0.02, 0.55, 0, 0.38]), P([0, 0.38, 0.1 * s + 0.05, 0.2, 0.16 * s, 0.0]), P([0, 0.38, -0.1 * s + 0.05, 0.2, -0.16 * s, 0.0]), P([0.01, 0.66, -0.1 * s, 0.52, -0.05 * s + 0.06, 0.42]), P([0.01, 0.66, 0.1 * s, 0.52, 0.12 * s + 0.06, 0.46])]; };
  L.basladi({ oran }); const t0 = performance.now(), v = new THREE.Vector3(), w = new THREE.Vector3(); let on = 0, bas = false, msT = 0, msN = 0, enk = 0, sonKare = t0; window.durum = {}; let suya = false;
  function tik() { const simdi = performance.now(), t = (simdi - t0) / 1000 + (PLAN.bas || 0), dt = Math.min(0.05, t - on); on = t;
    const fk = simdi - sonKare; sonKare = simdi; if (t > 0.6 + (PLAN.bas || 0)) { msT += fk; msN++; enk = Math.max(enk, fk); }
    let X = 0, i = 0; const Y = PLAN.yol; while (i < Y.length - 2 && t > Y[i + 1][0]) i++; X = Y[i][1] + (Y[i + 1][1] - Y[i][1]) * Math.min(1, Math.max(0, (t - Y[i][0]) / (Y[i + 1][0] - Y[i][0])));
    for (const c of cz) if (t > c.t0 && !c.bit) { c.nok.n = Math.max(1, Math.min(N, Math.floor((t - c.t0) / c.sure * N))); L.besle(c.id, c.nok); if (c.nok.n === N) { c.bit = true; L.bitir(c.id); } }
    for (const [ts, i] of PLAN.sil || []) if (t > ts && !cz[i].sil) { cz[i].sil = true; L.sil(cz[i].id); }
    let k = { X, Y: yuk(X), hiz: 2, oran, t }; if (PLAN.dus && t > PLAN.dus) { k.Y = 0.6 - 1.8 * (t - PLAN.dus); } const C = cop(X, k.Y, t); L.guncelle(dt, k); L.yansit(C); { const h = adam.h; h.i = 0; let n = 0; for (const c of C) for (let j = 1; j < c.x.length; j++, n++) { L.hat.yer(c.x[j - 1], c.y[j - 1], v); L.hat.yer(c.x[j], c.y[j], w); adam.ekle(v.x, v.y, v.z, w.x, w.y, w.z, 2.6, 1, -9, 0.01, j * 9); } h.g.instanceCount = n; h.yukle(); }
    const q = PLAN.cikis && t > PLAN.cikis ? (L._c ||= (L.cikisBasla(), 1), L.cikis(Math.min(1, (t - PLAN.cikis) / L.CIKIS_SN)).kam) : L.kamera(k); window.durum = { t: +t.toFixed(2), X: +X.toFixed(2), kare: +(msT / Math.max(1, msN)).toFixed(2), enKotu: +enk.toFixed(1), serit: L.orgu.serit.h.dolu, teb: L.orgu.surucu.h.dolu, boy: +L.bitis.toFixed(2) };
    const y = PLAN.yakin ? [q.h.x + PLAN.yakin[0], q.h.y + PLAN.yakin[1], q.h.z + PLAN.yakin[2]] : [q.p.x, q.p.y, q.p.z], g = PLAN.yakin ? [q.h.x, q.h.y - 60, q.h.z] : [q.h.x, q.h.y, q.h.z];
    q.p.set(...y); q.h.set(...g); u.kare({ T: L.T(X), ta: t + 80, k: q, bak: L.bak(), tohum: (t * 60) | 0 }); if (!bas) { bas = true; window.hazir = true; } requestAnimationFrame(tik); }
  tik();
})().catch(e => { console.error(e.stack || e); window.hazir = true; });

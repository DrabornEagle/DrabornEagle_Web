// Deneme: sınıf bölümünün zemini, kamerası, giriş ve çıkış anları. Kare listesi dene_sinif_bakis.json: { ad, X } | { ad, giris } | { ad, cikis }; her biri 0,4 sn ekranda.
import * as THREE from 'three';
import { uygulama } from '../uygulama.js';
import * as gok from '../sahne/gok.js'; import * as sinif from '../sahne/sinif.js'; import * as sokak from '../sahne/sokak.js'; import * as bogaz from '../sahne/bogaz.js'; import * as tahta from '../nesne/tahta.js';
import { bolumSinif, hedefKur } from './bolum_sinif.js';
import { bolumCati } from './bolum_cati.js';
import BAKIS from './dene_sinif_bakis.json';
(async () => {
  const en = innerWidth * Math.min(2, devicePixelRatio), boy = innerHeight * Math.min(2, devicePixelRatio), oran = en / boy;
  const u = await uygulama({ gok, sinif, sokak, bogaz, tahta }, { tuval: document.getElementById('tuval'), en: Math.round(en), boy: Math.round(boy), msaa: 4 }).catch(e => { console.error(e.stack || e); throw e; });
  Object.assign(document.getElementById('tuval').style, { width: '100vw', height: '100vh' }); u.kam.aspect = oran;
  const b = u.b, s = bolumSinif({ THREE, b, u }), t1 = performance.now(); s.kur(); const kurMs = performance.now() - t1;
  const mal = new THREE.MeshBasicMaterial({ color: new THREE.Color(3, 3, 3), side: THREE.DoubleSide }), kir = new THREE.MeshBasicMaterial({ color: new THREE.Color(5, 0.6, 0.2), side: THREE.DoubleSide }), v = new THREE.Vector3(), w = new THREE.Vector3();
  const serit = (n, m) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 18), 3)); const o = new THREE.Mesh(g, m); o.frustumCulled = false; b.sahne.add(o); return o; };
  const yaz = (o, hat, L, kal) => { const a = o.geometry.attributes.position; let i = 0; for (const [x0, y0, x1, y1] of L) { const l = Math.hypot(x1 - x0, y1 - y0) || 1, nx = -(y1 - y0) / l * kal, ny = (x1 - x0) / l * kal, K = [[x0 - nx, y0 - ny], [x1 - nx, y1 - ny], [x1 + nx, y1 + ny], [x0 - nx, y0 - ny], [x1 + nx, y1 + ny], [x0 + nx, y0 + ny]]; for (const [x, y] of K) { hat.yer(x, y, v); a.setXYZ(i++, v.x, v.y, v.z); } } for (; i < a.count; i++) a.setXYZ(i, 0, -99, 0); a.needsUpdate = true; };
  const Z = []; for (const p of s.zemin) for (let i = 1; i < p.length; i++) { const n = Math.max(1, Math.ceil((p[i][0] - p[i - 1][0]) / 0.3)); for (let j = 0; j < n; j++) { const q = k => [p[i - 1][0] + (p[i][0] - p[i - 1][0]) * k / n, p[i - 1][1] + (p[i][1] - p[i - 1][1]) * k / n]; Z.push([...q(j), ...q(j + 1)]); } } for (const t of s.tebesirler) Z.push([t.X - 0.15, t.Y, t.X + 0.15, t.Y]);
  yaz(serit(Z.length, kir), s.hat, Z, 0.012); const adam = serit(24, mal);
  const cop = (X, Y) => { const L = [[X, Y + .4, X, Y + .75], [X, Y + .4, X - .14, Y], [X, Y + .4, X + .16, Y + .03], [X, Y + .68, X - .18, Y + .5], [X, Y + .68, X + .2, Y + .55]]; for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283, c = (i + 1) / 12 * 6.283; L.push([X + .13 * Math.cos(a), Y + .88 + .13 * Math.sin(a), X + .13 * Math.cos(c), Y + .88 + .13 * Math.sin(c)]); } return L; };
  const zem = X => { for (const p of s.zemin) if (X >= p[0][0] && X <= p[p.length - 1][0]) { let i = 0; while (p[i + 1][0] < X) i++; return p[i][1] + (p[i + 1][1] - p[i][1]) * (X - p[i][0]) / (p[i + 1][0] - p[i][0]); } return 0.5; };
  const hedef = hedefKur(bolumCati({ THREE }), oran); console.log(JSON.stringify(hedef)); let t0 = null; const kam = [0, 0, 0, 0, 0, 0, 34]; window.durum = { kurMs }; let n = 0;
  function tik() {
    const t = t0 === null ? 0 : (performance.now() - t0) / 1000, i = Math.min(BAKIS.length - 1, Math.floor(t / 0.4)), d = BAKIS[i]; let c, T = 0;
    if ('X' in d) { const Y = d.Y ?? zem(d.X); c = s.kamera({ X: d.X, Y, hiz: 5, oran, t, kafa: d.kafa || 0 }); yaz(adam, s.hat, cop(d.X, Y), 0.018); }
    else { const q = 'giris' in d ? s.giris(d.giris, null, { oran }) : s.cikis(d.cikis, { oran }, d.tek ? null : hedef); c = q.kam; T = q.T; yaz(adam, q.hat, cop(q.adam.X, q.adam.Y), 0.018); }
    kam[0] = c.p.x; kam[1] = c.p.y; kam[2] = c.p.z; kam[3] = c.h.x; kam[4] = c.h.y; kam[5] = c.h.z; kam[6] = c.fov;
    u.kare({ T, ta: t, adim: 0, bekleme: 0 }, { ornek: 1, tohum: n, kamEl: kam, odak: c.odak, acik: c.a, poz: c.e });
    if (++n === 8) { t0 = performance.now(); document.getElementById('perde')?.remove(); window.hazir = true; } window.durum = { kurMs, ad: d.ad, i, n, oran }; requestAnimationFrame(tik);
  }
  tik();
})();

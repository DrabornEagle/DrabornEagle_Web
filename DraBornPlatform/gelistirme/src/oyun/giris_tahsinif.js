// Geliştirme: insan benzetimi, tahta ve sınıf incelemesi; saniyede 20 kez ekrandaki yerleri kaydeder
import * as THREE from 'three'; import { baslat } from './baslat.js'; import { KUR } from './kur.js'; import { Insan, rast } from '../../sim/insan.js'; import { KAFA1 } from './bot.js'; import P from './giris_tahsinif.json';
Math.random = rast(P.tohum + 999);
baslat({ ...KUR, hazirOnce: o => {
  const I = new Insan(o, P.tip || 'acemi', rast(P.tohum || 7)), tik = o.tik.bind(o), v = new THREE.Vector3(), iz = [], gun = []; let son = '', sn = -1, mx = 0;
  if (P.bolum) { const kf = KAFA1.map(z => ({ x: z.map(q => q[0]), y: z.map(q => q[1]), p: z.map(() => 0.8) })); o.adam.kafaKoy(kf); o.kafalar.push(kf); o.acilis = 1; o.bas0 = true; o.bolumAc(P.bolum); if (P.X) { o.g.koy(P.X, (o._zeminY(P.X) ?? 0) + 0.05); o.enX = o.kX = P.X; } } if (P.tebesir) o.tebesir = P.tebesir;
  o.tik = dt => {
    mx = Math.max(mx, dt); if (!(o.ta < P.uyu)) I.adim(Math.min(0.05, dt)); tik(dt); const a = o.bol.ad + ':' + o.asama + (o.sebep && o.asama === 'dustu' ? '/' + o.sebep : ''); if (a !== son) { son = a; iz.push(`${o.ta.toFixed(1)} ${a} k${o.kafalar.length} t${o.tebesir.toFixed(2)}`); }
    if (o.ta - sn > 0.05) { sn = o.ta; o.bol.hat.yer(o.g.X, o.g.Y + 0.5, v); v.project(o.w.kam); const k = o.k; gun.push([o.ta, performance.now() / 1000, mx, o.bi, o.g.X, o.g.Y, v.x, v.y, k.p.x, k.p.y, k.p.z, k.h.x, k.h.y, k.h.z, k.fov, o.imlec.u, o.imlec.v, +o.imlec.bas, o.silgiD ? o.silgiD.X : -99, o.tebesir].map(x => +x.toFixed(3)).concat(o.asama, o.g.durum, o.geri ? 'geri' : '', o.onr?.y ? 'oneri' : '')); mx = 0; }
    o.durum.iz = iz; o.durum.gunluk = gun;
  };
} });

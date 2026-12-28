// Geliştirme: baştan sona bir oyun, insan benzetimiyle; sonuç tahtasında bekler, "Baştan"ı siler, yeniden başlar (giris_tam.json: { tip, tohum })
import * as THREE from 'three';
import { baslat } from './baslat.js'; import { KUR } from './kur.js'; import { Insan, rast } from '../../sim/insan.js'; import { TAHTA } from '../cekirdek/dunya.js'; import { KAFA1 } from './bot.js'; import P0 from './giris_tam.json'; const P = matchMedia('(pointer: coarse)').matches ? { ...P0, tip: 'telefon' } : P0;
baslat({ ...KUR, hazirOnce: o => {
  let I = new Insan(o, P.tip || 'acemi', rast(P.tohum || 7)), son = '', bt = 0, tur = 0; const tik = o.tik.bind(o), v = new THREE.Vector3(), iz = [];
  if (P.bolum) { const kf = KAFA1.map(z => ({ x: z.map(q => q[0]), y: z.map(q => q[1]), p: z.map(() => 0.8) })); o.adam.kafaKoy(kf); o.kafalar.push(kf); o.acilis = 1; o.bas0 = true; o.bolumAc(P.bolum); }
  o.tik = dt => {
    if (o.asama === 'bitti') {
      bt += dt; const q = o.sonucK?.kutular.find(q => q.ad === (P.sec || 'bastan') && q.hazir);
      if (q && bt > (P.bekle || 10)) { const a = bt - (P.bekle || 10), x = (q.k[0] + q.k[2]) / 2 + (q.k[2] - q.k[0]) * 0.36 * Math.sin(a * 8), y = (q.k[1] + q.k[3]) / 2 + 0.03 * Math.sin(a * 5); v.set(x, y, TAHTA.z).project(o.w.kam); const u = (v.x + 1) / 2, w = (1 - v.y) / 2; o.imlecGit(u, w); if (a > 0.7 && !o.imlec.bas) o.basla_(u, w); tur = 1; }
      else if (o.imlec.bas) o.birak_();
    } else { if (tur) { tur = 0; bt = 0; o.birak_(); I = new Insan(o, P.tip || 'acemi', rast((P.tohum || 7) + 1)); } I.adim(Math.min(0.05, dt)); }
    tik(dt); const a = o.bol.ad + ':' + o.asama; if (a !== son) { son = a; iz.push(`${o.ta.toFixed(1)} ${a} X${o.g.X.toFixed(1)} k${o.kafalar.length} t${o.tebesir.toFixed(2)}`); if (iz.length > 60) iz.shift(); } o.durum.iz = iz; };
} });

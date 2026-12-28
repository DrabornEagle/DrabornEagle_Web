// Geliştirme: insan gibi oynayan benzetim tarayıcının içinde oynar (giris_insan.json: { tip, tohum, bolum })
import { baslat } from './baslat.js'; import { KUR } from './kur.js'; import { Insan, rast } from '../../sim/insan.js'; import { KAFA1 } from './bot.js'; import P from './giris_insan.json';
baslat({ ...KUR, hazirOnce: o => {
  const I = new Insan(o, P.tip || 'acemi', rast(P.tohum || 7)), tik = o.tik.bind(o); if (P.bolum) { const kf = KAFA1.map(z => ({ x: z.map(q => q[0]), y: z.map(q => q[1]), p: z.map(() => 0.8) })); o.adam.kafaKoy(kf); o.kafalar.push(kf); o.acilis = 1; o.bas0 = true; o.bolumAc(P.bolum); if (P.X) { o.g.koy(P.X, (o._zeminY(P.X) ?? 0) + 0.05); o.enX = o.kX = P.X; } } if (P.tebesir) o.tebesir = P.tebesir;
  const iz = []; let son = ''; o.tik = dt => { I.adim(Math.min(0.05, dt)); tik(dt); const a = o.bol.ad + ':' + o.asama; if (a !== son) { son = a; iz.push(`${o.ta.toFixed(1)} ${a} k${o.kafalar.length} t${o.tebesir.toFixed(2)}`); } o.durum.iz = iz; };
} });

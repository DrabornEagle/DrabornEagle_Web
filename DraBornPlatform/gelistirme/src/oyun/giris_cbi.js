// Geliştirme: çatılar ve Boğaz, insan benzetimiyle; bir kez yağmura yakalanır, bir kez suya düşer (giris_cbi.json)
import { baslat } from './baslat.js'; import { KUR } from './kur.js'; import { Insan, rast } from '../../sim/insan.js'; import { KAFA1 } from './bot.js'; import P from './giris_cbi.json';
baslat({ ...KUR, hazirOnce: o => {
  const I = new Insan(o, P.tip, rast(P.tohum)), tik = o.tik.bind(o), kf = s => KAFA1.map(z => ({ x: z.map(q => q[0] * s), y: z.map(q => q[1]), p: z.map(() => 0.8) })); for (const s of P.kafa) { const k = kf(s); o.adam.kafaKoy(k); o.kafalar.push(k); } o.acilis = 1; o.bas0 = true; o.bolumAc(P.bolum); if (P.X) { o.g.koy(P.X, (o._zeminY(P.X) ?? 0) + 0.05); o.enX = o.kX = P.X; } if (P.tebesir) o.tebesir = P.tebesir;
  const iz = []; let son = '', dur = 0, dus = 0, bos = 0; o.tik = dt => { const cati = o.bol.ad === 'cati', bog = o.bol.ad === 'bogaz';
    if (cati && P.yagmur && !dur && o.g.X > P.yagmur && o.asama === 'oyna' && o.g.yerde) { dur = 1; I.plan = null; o.birak_(); o.bol.tehlikeX = Math.max(o.bol.tehlikeX, o.g.X - 5.5); } if (dur === 1 && o.asama !== 'oyna') dur = 2; if (dur !== 1) I.adim(Math.min(0.05, dt)); else o.imlecGit(...I.e);
    if (cati && dur === 2 && !bos && o.asama === 'oyna' && o.g.yerde && !o.g.taban?.zemin && o.g.X > 89) { bos = 1; I.plan = null; o.birak_(); const x = o.g.X; o.d.silBolge(x - 0.6, x + 2.5, -1e9, 1e9); o.c3.silAralik(null, x - 0.6, x + 2.5); }
    if (bog && !dus && o.g.X > P.su && o.asama === 'oyna' && o.g.yerde && !o.g.taban?.zemin) { dus = 1; I.plan = null; o.birak_(); o.tik1 = 1; const x = o.g.X; o.d.silBolge(x - 0.6, x + 2.5, -1e9, 1e9); o.c3.silAralik(null, x - 0.6, x + 2.5); }
    tik(dt); const a = o.bol.ad + ':' + o.asama; if (a !== son) { son = a; iz.push(`${o.ta.toFixed(1)} ${a} X${o.g.X.toFixed(1)} k${o.kafalar.length} t${o.tebesir.toFixed(2)}`); } o.durum.iz = iz; };
} });

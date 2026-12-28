// Geliştirme: istenen bölümden robotla başla (giris_bolum.json: { bolum, X })
import { baslat } from './baslat.js'; import { KUR } from './kur.js'; import { botla } from './baslat_bot.js'; import { KAFA1 } from './bot.js'; import P from './giris_bolum.json';
baslat({ ...KUR, hazirOnce: o => { const kf = KAFA1.map(z => ({ x: z.map(q => q[0]), y: z.map(q => q[1]), p: z.map(() => 0.8) })); o.adam.kafaKoy(kf); o.kafalar.push(kf); o.acilis = 1; o.bas0 = true; o.bolumAc(P.bolum); if (P.X) { o.g.koy(P.X, (P.Y ?? o._zeminY(P.X) ?? 0) + 0.05); o.enX = o.kX = P.X; } botla(o, P.bot || {}); } });

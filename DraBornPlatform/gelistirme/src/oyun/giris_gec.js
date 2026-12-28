// Geliştirme: Boğaz'ın tepesinden göğe ve uzaya geçiş (robotla); kare kare bakmak için
import { baslat } from './baslat.js'; import { KUR } from './kur.js'; import { botla } from './baslat_bot.js'; import { KAFA1, KAFA2 } from './bot.js';
baslat({ ...KUR, hazirOnce: o => { for (const K of [KAFA2, KAFA1]) { const kf = K.map(z => ({ x: z.map(q => q[0]), y: z.map(q => q[1]), p: z.map(() => 0.8) })); o.adam.kafaKoy(kf); o.kafalar.push(kf); } o.acilis = 1; o.bas0 = true; o.bolumAc(3); const X = 26.5; o.g.koy(X, o._zeminY(X) + 0.05); o.enX = o.kX = X; botla(o, {}); } });

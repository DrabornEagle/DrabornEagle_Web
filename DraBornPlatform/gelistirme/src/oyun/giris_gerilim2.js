// Geliştirme: çatının sonu, büyük uçuş, rıhtıma sıçrayış (ses denetimi)
import { baslat } from './baslat.js'; import { KUR } from './kur.js'; import { botla } from './baslat_bot.js'; import { KAFA1 } from './bot.js';
baslat({ ...KUR, hazirOnce: o => { const kf = KAFA1.map(z => ({ x: z.map(q => q[0]), y: z.map(q => q[1]), p: z.map(() => 0.8) })); o.adam.kafaKoy(kf); o.kafalar.push(kf); o.acilis = 1; o.bas0 = true; o.bolumAc(2); const X = 109; o.g.koy(X, o._zeminY(X) + 0.05); o.enX = o.kX = X; botla(o, { kaydet: false }); } });

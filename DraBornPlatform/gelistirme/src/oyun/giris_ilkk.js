// Geliştirme: ilk boşluğun kenarından başla (gerçek fare girdisiyle: gecici/ilk30/kenar.json)
import { baslat } from './baslat.js'; import { KUR } from './kur.js'; import { KAFA1 } from './bot.js';
baslat({ ...KUR, hazirOnce: o => { const kf = [KAFA1[0]].map(z => ({ x: z.map(q => q[0]), y: z.map(q => q[1]), p: z.map(() => 0.8) })); o.adam.kafaKoy(kf); o.kafalar.push(kf); o.acilis = 1; o.bas0 = true; o.asama = 'oyna'; o.g.koy(5.6, 0.05); o.enX = o.kX = 5.6; } });

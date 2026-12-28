// Geliştirme: Boğaz göğü denemesi (robotla)
import { baslat } from './baslat.js'; import { KUR } from './kur.js'; import { botla } from './baslat_bot.js'; import { KAFA1, KAFA2, KAFA3 } from './bot.js'; import { BOGAZ } from './bolum_bogaz.js';
const kf = K => K.map(z => ({ x: z.map(q => q[0]), y: z.map(q => q[1]), p: z.map(() => 0.8) })), S = (n, f) => Array.from({ length: n }, (_, i) => f(i / (n - 1)));
const YAMUK = [S(40, t => [0.17 * Math.cos(6 * t + 1) * (1 + 0.25 * t), 0.18 + 0.14 * Math.sin(6 * t + 1) + 0.05 * t]), [[-0.05, 0.22], [-0.045, 0.20]], [[0.06, 0.23], [0.06, 0.2]], [[-0.06, 0.1], [0, 0.12], [0.06, 0.09]]], UCGEN = [[[-0.18, 0.04], [0.0, 0.38], [0.18, 0.05], [-0.17, 0.03]], [[-0.04, 0.15], [-0.04, 0.12]], [[0.05, 0.15], [0.05, 0.12]]];
BOGAZ.yaziKal = 1.0;
baslat({ ...KUR, hazirOnce: o => { for (const K of [KAFA2, YAMUK, KAFA3]) o.kafalar.push(kf(K)); o.adam.kafaKoy(kf(KAFA1)); o.kafalar.push(kf(KAFA1)); o.acilis = 1; o.bas0 = true; o.bolumAc(3); const X = 8.6; o.g.koy(X, o._zeminY(X) + 0.05 || 0.9); o.enX = o.kX = X; setTimeout(function b() { if (window.hazir && o.g.X > 11.2 && o.ta > 4.5) o.oldur('dus'); else setTimeout(b, 60); }, 60); botla(o, {}); } });

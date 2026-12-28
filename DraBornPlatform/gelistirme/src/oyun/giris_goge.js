// Geliştirme: Boğaz'ın son düzlüğünden göğe çıkış ve uzaya giriş (robotla); iki kafa göğe asılı
import { baslat } from './baslat.js'; import { KUR } from './kur.js'; import { botla } from './baslat_bot.js'; import { KAFA1, KAFA2, KAFA3 } from './bot.js';
const kf = K => K.map(z => ({ x: z.map(q => q[0]), y: z.map(q => q[1]), p: z.map(() => 0.8) }));
baslat({ ...KUR, hazirOnce: o => { o.adam.kafaKoy(kf(KAFA1)); o.kafalar.push(kf(KAFA2), kf(KAFA3), kf(KAFA1)); o.acilis = 1; o.bas0 = true; o.bolumAc(3); const D = o.bol.duraklar.at(-1); o.g.koy(D.X - 0.4, D.Y + 0.3); o.enX = o.kX = D.X; botla(o, { kaydet: false });
  const tik = o.tik.bind(o); let n = 0, a = '', iz = []; o.tik = dt => { if (window.hazir && !n) { n = 1; const g = o.bol.guncelle; for (let i = 0; i < 500; i++) g.call(o.bol, 1 / 60, o); } tik(dt); const e = o.bol.ad + ':' + o.asama; if (n) { n += dt; if (e !== a) { a = e; iz.push((n - 1).toFixed(2) + ' ' + e); } } o.durum.iz = iz; }; } });

// Geliştirme: üç dünyanın renkli tebeşiri art arda (robotla)
import { baslat } from './baslat.js'; import { KUR } from './kur.js'; import { botla } from './baslat_bot.js'; import { KAFA1 } from './bot.js'; import { YOL } from '../../../gecici/renk/yollar.js';
baslat({ ...KUR, hazirOnce: o => {
  const kf = KAFA1.map(z => ({ x: z.map(q => q[0]), y: z.map(q => q[1]), p: z.map(() => 0.8) })); let cizdi = false, bi = 0, t = 0; o.adam.kafaKoy(kf); o.kafalar.push(kf); o.acilis = 1; o.bas0 = true;
  const ac = i => { bi = i; cizdi = false; o.bolumAc(i); const Q = YOL[i]; o.g.koy(Q.bas, Q.Y + 0.02); o.enX = o.kX = Q.bas; o.kY = Q.Y; o.kv = null; o.asama = 'oyna'; if (i === 2) o.bol.tehlikeX = 14; bot.plan = null; bot.sakin = 0; o.imlec.bas = false; }, bot = { plan: null }, B = botla(o, {});
  const kop = B.kopru.bind(B); B.kopru = () => { const Q = YOL[bi]; if (!cizdi) { if (B.sakin <= B.bekle || (o.g.X < Q.git - 0.05 && o.ileri?.tur === 'acik')) return null; cizdi = true; return Q.yol; } return kop(); };
  const tik = o.tik.bind(o), sec = i => { B.plan = null; B.sakin = 0; ac(i); }; sec(1); let n = 1; o.tik = dt => { t += Math.min(dt, 0.05); if (n === 1 && t > 4.9) sec(n = 2); else if (n === 2 && t > 8.0) sec(n = 3); tik(dt); o.durum.renk = [...o.renkler].join(',') + '/' + o.renk; };
} });

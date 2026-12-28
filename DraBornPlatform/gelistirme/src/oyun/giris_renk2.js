// Geliştirme: pembe, mavi, sonra üç rengin de toplandığı sonuç tahtası (robotla)
import { baslat } from './baslat.js'; import { KUR } from './kur.js'; import { Z } from '../cekirdek/plan.js'; import { botla } from './baslat_bot.js'; import { KAFA1 } from './bot.js'; import { YOL } from '../../../gecici/renk/yollar.js';
baslat({ ...KUR, hazirOnce: o => {
  const kf = KAFA1.map(z => ({ x: z.map(q => q[0]), y: z.map(q => q[1]), p: z.map(() => 0.8) })); let cizdi = false, bi = 0, t = 0, n = 0; o.adam.kafaKoy(kf); o.kafalar.push(kf); o.acilis = 1; o.bas0 = true; o.renk = 1; const B = botla(o, {}), kop = B.kopru.bind(B);
  const ac = i => { bi = i; cizdi = false; o.bolumAc(i); const Q = YOL[i]; o.g.koy(Q.bas, Q.Y + 0.02); o.enX = o.kX = Q.bas; o.kY = Q.Y; o.kv = null; o.asama = 'oyna'; if (i === 2) o.bol.tehlikeX = 14; B.plan = null; B.sakin = 0; o.imlec.bas = false; };
  const son = () => { bi = 5; B.plan = null; o.imlec.bas = false; o.bolumAc(5); o.gecen = 193.4; const S = o.bol.S, a = o.bol.adam; S.evre = 'yazi'; S.te = 3; S.yazT = 3; S.T = Z('silgi', 7.4); S.sil = 1; o.bol.izgara.silinen = 1; S.indi = true; a.tut = null; a.durum = 'dur'; a.Y = (0.8745 - 0.86) / 0.2; a.aci = 0; a.olcek = 1; };
  B.kopru = () => { const Q = YOL[bi]; if (!cizdi) { if (B.sakin <= B.bekle || (o.g.X < Q.git - 0.05 && o.ileri?.tur === 'acik')) return null; cizdi = true; return Q.yol; } return kop(); };
  const tik = o.tik.bind(o); ac(2); o.tik = dt => { t += Math.min(dt, 0.05); if (!n && t > 3.3) { n = 1; ac(3); } else if (n === 1 && t > 8.0) { n = 2; son(); } tik(dt); o.durum.renk = [...o.renkler].join(',') + '/' + o.renk; };
} });

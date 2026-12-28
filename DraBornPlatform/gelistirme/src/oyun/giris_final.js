// Geliştirme: 5. ve 6. bölümün denetimi. giris_final.json: { bolum, yol, sure0: başta kaç sn sessizce ilerlet, bot: false|{}, anlar: [her yarım saniyede atlanacak an], oto }
import { baslat } from './baslat.js'; import { KUR } from './kur.js'; import { botla } from './baslat_bot.js'; import { KAFA2 } from './bot.js'; import P from './giris_final.json';
baslat({ ...KUR, hazirOnce: o => {
  const OL = [], eskiOlay = o.olay.bind(o); let sim = 0; o.olay = (a, v) => { OL.push(sim.toFixed(1) + ':' + (v?.evre || a)); eskiOlay(a, v); };
  for (const K of [KAFA2]) { const kf = K.map(z => ({ x: z.map(q => q[0]), y: z.map(q => q[1]), p: z.map(() => 0.8) })); o.adam.kafaKoy(kf); o.kafalar.push(kf); } o.acilis = 1; o.bas0 = true; o.asama = 'oyna'; o.gecen = P.gecen || 190; o.bolumAc(P.bolum);
  if (P.sonda) { P.X = o.bol.bitis - P.sonda; let en = 9; for (const z of o.bol.zemin) for (const q of z) { const m = Math.abs(q[0] - P.X); if (m < en) { en = m; o.g.Y = q[1]; } } }
  if (P.X) { o.g.koy(P.X, (o._zeminY(P.X) ?? 0) + 0.05); o.enX = o.kX = P.X; }
  if (P.yol) o.bol.sifirla(P.yol); if (P.kalem) o.bol.S.kalem = P.kalem; if (P.donus) { const S = o.bol.S; S.kalem = 0; S.yol = 1; S.evre = 'tutun'; S.te = P.donus; S.T0 = 115.5; }
  if (P.bot !== false) botla(o, { kaydet: false, ...(P.bot || {}) });
  // atlama: gerçek kareler arasında oyunu 1/60 adımlarla ilerlet (aynı kod, yalnız hızlı sarma)
  const SIRA = ['uzay:giris', 'uzay:kos', 'uzay:kirik', 'uzay:tutun', 'uzay:donus', 'son:sil', 'son:yutuldu', 'son:kurtuldu', 'son:sessiz', 'son:yazi', 'son:bitti', 'kayip:undefined'], tik = o.tik.bind(o), bekle = e => { const B = o.bol, a = SIRA.indexOf(e[0] + ':' + e[1]), s = SIRA.indexOf(B.ad + ':' + B.S?.evre); return s < a || (s === a && (B.ad === 'kayip' || e[1] === 'bitti' ? o.sonucK?.t ?? 0 : B.S?.te ?? 0) < +e[2]); }; let n = 0, k = 0, t0 = 0, gercek = 0;
  o.tik = dt => { if (window.hazir) { gercek += dt; if (P.sar && k === 0) { k = 1; for (let i = 0; i < P.sar * 60; i++) { sim += 1 / 60; tik(1 / 60); } }
      if (P.anlar && gercek >= n * (P.ara || 0.5) && n < P.anlar.length) { const a = P.anlar[n++]; if (typeof a === 'string') { const e = a.split(':'); for (let z = 0; z < 7200 && bekle(e); z++) { sim += 1 / 60; tik(1 / 60); } } else while (sim < a) { sim += 1 / 60; tik(1 / 60); } } }
    sim += dt; tik(dt); const S = o.bol.S || {}; Object.assign(o.durum, { sim: +sim.toFixed(1), g: S.g && +S.g.toFixed(2), yolu: S.yol && +S.yol.toFixed(2), olaylar: OL.slice(-70).join(' ') }); void t0; };
} });

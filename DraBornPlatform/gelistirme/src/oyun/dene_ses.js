// Ses denemesi: bütün olaylar ve çizim hareketleri sırayla. Ekranda beyaz kare = ses isteği anı (gecikme ölçümü). Bölüm: derlenen dosyadaki BOLUM (1..5, 7)
import { OyunSes } from './ses.js';
const ses = new OyunSes(); window.ses = ses; const B = +(globalThis.BOLUM || 1), g = document.getElementById('tuval'), z = g.getContext('2d'); g.width = innerWidth; g.height = innerHeight; const D = window.durum = { bolum: B, gunluk: [] };
const P = {
  1: { boy: 14, is: [[.05, () => { ses.ortam('sinif', .5); }], [11.2, () => ses.olay('kafa_kondu')], [11.8, () => ses.olay('uyan')], [13, () => ses.olay('sevin')]],
    ciz: [[.6, 1.8, t => .12, 'tahta'], [2, 3, t => .5, 'tahta'], [3.2, 4.2, t => 1.1, 'tahta'], [4.4, 5.4, t => 2.4, 'tahta'], [5.6, 6.8, t => .15 + 1.6 * Math.abs(Math.sin(t * 9)), 'tahta'], [7, 7.7, t => .9, 'hava'], [7.9, 8.6, t => .9, 'su'], [8.8, 9.6, t => .9, 'uzay'], [9.8, 11, t => 1 + .8 * Math.sin(t * 12), 'silgi']] },
  2: { boy: 26, sira: ['kafa_kondu', 'uyan', 'sevin', 'kenar', 'saskin', 'kon', 'dus', 'toz_oldu', 'tebesir_topla', 'tebesir_topla', 'tebesir_topla', 'silgi_vur', 'cerceve', 'cam', 'marti', 'tebesir_kirildi', 'yazi', 'tik', 'silgi_geliyor', 'vapur', 'kopru_kuruluyor', 'delik', 'zil'], ara: 1.1 },
  3: { boy: 40, is: [[.05, () => { ses.ortam('sinif'); ses.muzik('tahta', { guc: .8 }); }], [6, () => ses.muzik('sinif')], [12, () => { ses.ortam('cati'); ses.muzik('cati'); }], [16, () => ses.gerilim(1)], [19, () => ses.gerilim(0)], [20, () => { ses.ortam('bogaz'); ses.muzik('bogaz'); }], [24, () => ses.zamanOlcek(.3)], [25.5, () => ses.zamanOlcek(1)], [27, () => { ses.ortam('uzay'); ses.muzik('uzay'); }], [32, () => ses.olay('sessizlik')], [34, () => { ses.ortam('sinif'); ses.muzik('son'); }], [37, () => ses.olay('kazandi')]] },
  4: { boy: 9, is: [[.05, () => { ses.ortam('cati'); ses.muzik('cati'); ses.gerilim(1); ses.olay('yagmur', { siddet: 1 }); }], ...Array.from({ length: 24 }, (_, i) => [1 + i * .3, () => ses.olay(['silgi_vur', 'delik', 'kazandi', 'vapur', 'toz_oldu', 'sevin', 'dus', 'zil'][i % 8], { siddet: 1.2 })]), ...Array.from({ length: 40 }, (_, i) => [1 + i * .18, () => ses.adim('cati', .8)])], ciz: [[1, 8, t => 2, 'tahta']] },
  7: { boy: 9, sira: ['firla', 'indi', 'cizgi_koptu', 'cizgi_yutuldu', 'tutunuyor', 'tutundu', 'donus', 'yutuldu', 'silindi', 'kurtuldu', 'kon', 'toz_oldu', 'kaybetti'], ara: .55 },
  5: { boy: 5, is: [], gecikme: true },
}[B];
// gecikme: çağrıdan sesin karışımda belirmesine kadar geçen süre (cihaz gecikmesi ayrıca D.gec)
async function gecikme() {
  const a = ses.c.createAnalyser(); a.fftSize = 256; ses.gT.connect(a); const x = new Float32Array(256), tepe = () => { a.getFloatTimeDomainData(x); let m = 0; for (const q of x) m = Math.max(m, Math.abs(q)); return m; }, bekle = s => new Promise(r => setTimeout(r, s)), dongu = f => new Promise(r => { const k = new MessageChannel(); k.port1.onmessage = () => { const v = f(); v !== null ? r(v) : k.port2.postMessage(0); }; k.port2.postMessage(0); });
  D.tik = []; D.hizlanma = []; D.sonme = []; await bekle(400);
  for (let i = 0; i < 5; i++) {
    let z = performance.now(); ses.ciz({ hiz: .01, basinc: .8 }); D.tik.push(+(await dongu(() => tepe() > .004 ? performance.now() - z : performance.now() - z > 300 ? 999 : null)).toFixed(1));
    for (let j = 0; j < 14; j++) { ses.ciz({ hiz: .01, basinc: .8 }); await bekle(16); }
    z = performance.now(); ses.ciz({ hiz: 1.5, basinc: .8 }); D.hizlanma.push(+(await dongu(() => tepe() > .05 ? performance.now() - z : performance.now() - z > 150 ? 999 : null)).toFixed(1)); for (let j = 0; j < 8; j++) { ses.ciz({ hiz: 1.5, basinc: .8 }); await bekle(16); }
    ses.uc.ayar({ v: 0, p: 0 }); z = performance.now(); let son = z; await dongu(() => { const n = performance.now(); if (tepe() > .01) son = n; return n - son > 60 ? 1 : null; }); D.sonme.push(+(son - z).toFixed(1)); ses.cizBitti(); await bekle(150);
  } }
if (P.sira) P.is = P.sira.map((a, i) => [.5 + i * P.ara, () => ses.olay(a)]);
let t0 = 0, i = 0, parla = 0, aktif = null; const is = (P.is || []).sort((a, b) => a[0] - b[0]);
addEventListener('pointerdown', () => { ses.uyandir(); if (!t0) { t0 = performance.now(); if (P.gecikme) gecikme(); } });
ses.hazirla().then(() => { window.hazir = true; D.yol = ses.yol_; });
(function kare() {
  requestAnimationFrame(kare); if (t0) {
    const t = (performance.now() - t0) / 1000; while (i < is.length && is[i][0] <= t) { is[i][1](); D.gunluk.push(+is[i][0].toFixed(2)); parla = 3; i++; }
    const c = (P.ciz || []).find(q => t >= q[0] && t < q[1]); if (c !== aktif) { if (aktif) aktif[3] === 'silgi' ? ses.silgiBitti() : ses.cizBitti(); if (c) parla = 3; aktif = c; } if (c) { const h = c[2](t), x = Math.sin(t); c[3] === 'silgi' ? ses.silgi({ hiz: h, x }) : ses.ciz({ hiz: h, basinc: .8, x, yuzey: c[3] }); }
    D.t = +t.toFixed(1); D.ses = ses.c?.state; D.gec = ses.c ? +(1000 * (ses.c.baseLatency + (ses.c.outputLatency || 0))).toFixed(1) : 0;
  }
  z.fillStyle = parla-- > 0 ? '#fff' : '#123'; z.fillRect(0, 0, g.width, g.height);
})();

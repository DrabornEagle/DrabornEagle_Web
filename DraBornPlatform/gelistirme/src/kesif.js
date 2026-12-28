import { uygulama } from './uygulama.js';
import * as gok from './sahne/gok.js'; import * as sinif from './sahne/sinif.js'; import * as sokak from './sahne/sokak.js'; import * as bogaz from './sahne/bogaz.js'; import * as tahta from './nesne/tahta.js';
import BAKIS from './kesif_bakis.json';
(async () => {
const u = await uygulama({ gok, sinif, sokak, bogaz, tahta }, { tuval: document.getElementById('tuval'), en: 1920, boy: 1080, msaa: 4 }).catch(e => { console.error(e.stack || e); throw e; });
const t0 = performance.now(); window.hazir = true; let son = -1; window.durum = {};
function tik() { const t = (performance.now() - t0) / 1000, i = Math.min(BAKIS.length - 1, Math.floor(t)); const v = BAKIS[i]; window.durum = { i, ad: v.ad };
  u.kare({ T: v.T, ta: t, adim: 0, bekleme: 0 }, { ornek: 1, tohum: (t * 60) | 0, kamEl: v.k, odak: v.o ?? null, acik: v.a ?? 0.0, poz: v.e ?? null }); requestAnimationFrame(tik); }
tik();

})();

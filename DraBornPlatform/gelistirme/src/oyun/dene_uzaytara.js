import { uygulama } from '../uygulama.js';
import * as gok from '../sahne/gok.js'; import * as sinif from '../sahne/sinif.js'; import * as bogaz from '../sahne/bogaz.js'; import * as tahta from '../nesne/tahta.js'; import * as tebesir from '../nesne/tebesir.js'; import * as galaksi from '../sahne/galaksi.js';
const L = [104, 105, 106, 107.2, 109, 111, 113, 115.5, 118, 125.5, 128, 130, 131.5, 133.5, 136, 141]; window.durum = {};
(async () => {
  const u = await uygulama({ gok, sinif, bogaz, tahta, tebesir, galaksi }, { tuval: document.getElementById('tuval'), en: 1920, boy: 1080, msaa: 4 }).catch(e => { console.error(e.stack || e); throw e; });
  const gl = u.b.r.getContext(), p = new Uint8Array(4), ms = {}; for (const T of L) { for (let k = 0; k < 3; k++) u.kare({ T, ta: 10, adim: 0, bekleme: 0 }, { ornek: 1 }); }
  const t0 = performance.now(); window.hazir = true;
  const tik = () => { const t = (performance.now() - t0) / 1000, i = Math.min(L.length - 1, Math.floor(t * 2)), T = L[i]; u.kare({ T, ta: 10 + t, adim: 0, bekleme: 0 }, { ornek: 1 });
    if (!ms[T]) { gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, p); const a = performance.now(); for (let k = 0; k < 4; k++) { u.kare({ T, ta: 10 + t + k / 60, adim: 0, bekleme: 0 }, { ornek: 1 }); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, p); } ms[T] = +((performance.now() - a) / 4).toFixed(1); window.durum = { ms: JSON.stringify(ms) }; }
    requestAnimationFrame(tik); }; tik();
})();

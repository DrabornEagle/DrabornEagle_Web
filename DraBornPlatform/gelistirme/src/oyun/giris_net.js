// Geliştirme: ekran kartı kaç milisaniyede çiziyor? Her dünyada üç çözünürlük, her kare sonunda bir piksel okunur (eşzamanlar).
import { baslat } from './baslat.js'; import { KUR } from './kur.js'; import { KAFA1 } from './bot.js';
baslat({ ...KUR, hazirOnce: (o, d) => {
  const kf = KAFA1.map(z => ({ x: z.map(q => q[0]), y: z.map(q => q[1]), p: z.map(() => 0.8) })); o.adam.kafaKoy(kf); o.kafalar.push(kf); o.acilis = 1; o.bas0 = true;
  const gl = d.motor.r.getContext(), px = new Uint8Array(4), net = {}, X = [0, 5, 60, 8, 6], esle = () => { gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.readPixels(4, 4, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); };
  for (const b of [0, 1, 2, 3, 4]) { o.bolumAc(b); if (b) { const y = o._zeminY(X[b]); if (y != null) { o.g.koy(X[b], y + 0.05); o.enX = o.kX = X[b]; } }
    for (const [w, h] of [[1920, 1080], [2560, 1440], [3072, 1728]]) { d.boyut(w, h); for (let i = 0; i < 4; i++) { o.tik(1 / 60); o.ciz(); esle(); } const t = []; for (let i = 0; i < 14; i++) { const a = performance.now(); o.tik(1 / 60); o.ciz(); esle(); t.push(performance.now() - a); } t.sort((a, c) => a - c); net[o.bol.ad + ' ' + w] = +t[7].toFixed(1); } }
  d.boyut(1920, 1080); o.bolumAc(0); setTimeout(() => { const e = Object.getOwnPropertyDescriptor(o.durum, 'net'); if (!e) o.durum.net = net; console.log('NET ' + JSON.stringify(net)); }, 300); } });

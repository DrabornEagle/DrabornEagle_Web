// Adamın poz ızgarası. Her saniye bir sayfa: 0 başsız, 1 durumlar, 2 jestler, 3 koşu 8 faz ve kafalar, 4 canlı.
import { Adam } from './adam.js';
const S = (...a) => a, daire = (cx, cy, rx, ry, n = 40, bos = 0, yam = 0) => { const v = { x: [], y: [], p: [] }; for (let i = 0; i <= n; i++) { const t = 1.3 + i / n * (Math.PI * 2 - bos); v.x.push(cx + Math.cos(t) * rx * (1 + yam * Math.sin(t * 3))); v.y.push(cy + Math.sin(t) * ry * (1 + yam * Math.cos(t * 2))); v.p.push(0.9); } return v; };
const yol = (...n) => ({ x: n.map(a => a[0]), y: n.map(a => a[1]), p: n.map(() => 0.9) });
export const KAFA = {
  yuvarlak: [daire(0, 0.16, 0.155, 0.16, 40, -0.15, 0.03)], acik: [daire(0.01, 0.17, 0.15, 0.17, 40, 0.8, 0.05)], kare: [yol(S(-0.15, 0), S(-0.16, 0.29), S(0.15, 0.31), S(0.16, 0.01), S(-0.14, 0.0))],
  koca: [daire(0, 0.5, 0.6, 0.5)], minik: [daire(0, 0.04, 0.03, 0.03, 20)], gozlu: [daire(0, 0.16, 0.16, 0.16), daire(-0.055, 0.19, 0.018, 0.022, 12), daire(0.055, 0.19, 0.018, 0.022, 12), yol(S(-0.06, 0.09), S(0, 0.065), S(0.07, 0.1))],
  karalama: [(() => { const v = { x: [], y: [], p: [] }; for (let i = 0; i < 260; i++) { const t = i * 0.33; v.x.push(Math.sin(t) * 0.15 * Math.sin(i / 260 * 3 + 0.3)); v.y.push(0.02 + i / 260 * 0.3 + Math.cos(t * 0.7) * 0.02); v.p.push(0.9); } return v; })()],
  yamuk: [yol(S(-0.05, -0.01), S(-0.2, 0.12), S(-0.12, 0.33), S(0.05, 0.27), S(0.13, 0.36), S(0.2, 0.15), S(0.06, -0.01), S(-0.04, 0))], uzak: [daire(0.3, 0.4, 0.12, 0.12)], cizgi: [yol(S(0, 0), S(0.02, 0.3))] };
const adlar = Object.keys(KAFA), bak0 = [1.2, 1.3];
const yurut = (a, g, sn, f) => { const n = Math.round(sn * 60); for (let i = 0; i < n; i++) { if (f) f(g, i / 60); g.X += g.vx / 60; g.Y += g.vy / 60; a.guncelle(1 / 60, g); } };
const G = (o = {}) => ({ X: 0, Y: 0, vx: 0, vy: 0, egim: 0, durum: 'dur', yon: 1, bak: bak0, ...o });
const tv = document.createElement('canvas'); tv.style.cssText = 'position:fixed;left:0;top:0;z-index:99999;width:100%;height:100%'; document.body.appendChild(tv);
const c = tv.getContext('2d'); c.canvas.width = 1920; c.canvas.height = 1080;
function ciz(a, ox, oy, b, zem) { // a'nın ayağı ekranda ox,oy
  const X = a.X, Y = a.Y; c.lineCap = c.lineJoin = 'round';
  if (zem != null) { c.strokeStyle = 'rgba(160,190,160,.35)'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(ox - b * 0.4, oy + b * 0.4 * Math.tan(zem) + 3); c.lineTo(ox + b * 0.4, oy - b * 0.4 * Math.tan(zem) + 3); c.stroke(); }
  for (const v of a.cizgiler()) for (let i = 1; i < v.x.length; i++) { const p = Math.min(v.p[i], v.p[i - 1]); if (p < 0.03) continue; c.strokeStyle = `rgba(240,240,228,${Math.min(1, p)})`; c.lineWidth = b * 0.022 * v.k * (0.6 + 0.4 * p); c.beginPath(); c.moveTo(ox + (v.x[i - 1] - X) * b, oy - (v.y[i - 1] - Y) * b); c.lineTo(ox + (v.x[i] - X) * b, oy - (v.y[i] - Y) * b); c.stroke(); }
}
const yaz = (s, x, y) => { c.fillStyle = '#9db59b'; c.font = '17px sans-serif'; c.fillText(s, x, y); };
const temiz = () => { c.fillStyle = '#16261b'; c.fillRect(0, 0, 1920, 1080); };
// hücre: [ad, kafa, g, anlar, jest, kare başı]
function hucre(k, x, y, b, ara) {
  const [ad, kf, g0, anlar, jest, f] = k; yaz(ad, x - b * 0.3, y + b * 0.27); let i = 0;
  for (const an of anlar) { const a = new Adam(3), g = G(g0); a.guncelle(1 / 60, { ...G(), X: g.X, Y: g.Y, yon: g.yon }); if (kf) { a.kafaKoy(KAFA[kf]); yurut(a, G({ yon: g.yon, bak: g.bak }), 0.6); } else a.kafasizYap(); if (jest) a.jest(jest); yurut(a, g, an, f); ciz(a, x + i++ * ara, y, b, g.durum === 'hava' || g.durum === 'tutun' ? null : g.egim); }
}
const izgara = (H, y) => H.slice(y * 8, y * 8 + 8).forEach((h, i) => hucre(h, 115 + (i % 4) * 475, 400 + (i >> 2) * 520, 250, 145));
function sayfa(n) {
  temiz();
  if (n === 0) { const A = [0.35, 0.8, 1.1, 1.9, 2.4, 2.9, 3.6, 4.5, 5.2, 5.5, 6.8, -1.2]; A.forEach((t, i) => hucre([t < 0 ? 'tebeşir yakın' : 'başsız ' + t, null, { bak: t < 0 ? [0.15, 0.95] : [1.0, 1.2] }, [Math.abs(t)]], 190 + (i % 6) * 310, 460 + (i > 5 ? 510 : 0), 330, 0)); }
  if (n === 1 || n === 2) { const H = [
    ['dur', 'yuvarlak', {}, [0.5, 3, 5]], ['kos 2', 'acik', { durum: 'kos', vx: 2 }, [0.5, 0.6, 0.7]], ['kos 5', 'gozlu', { durum: 'kos', vx: 5 }, [0.5, 0.57, 0.64]], ['kos yokuş', 'kare', { durum: 'kos', vx: 2.5, vy: 1.4, egim: 0.51 }, [0.5, 0.6, 0.7]],
    ['kos iniş', 'yuvarlak', { durum: 'kos', vx: 3, vy: -1.2, egim: -0.38 }, [0.5, 0.6, 0.7]], ['kay', 'yuvarlak', { durum: 'kay', vx: 5, vy: -3.5, egim: -0.61 }, [0.4, 0.7, 1]], ['tirman', 'yamuk', { durum: 'tirman', vx: 0.7, vy: 0.9, egim: 0.9 }, [0.5, 0.8, 1.1]], ['hava (çık, tepe, düş)', 'yuvarlak', { durum: 'hava', vx: 3, vy: 5 }, [0.15, 0.5, 0.95], null, g => { g.vy -= 12 / 60; }],
    ['kenar denge', 'yuvarlak', { durum: 'kenar' }, [0.25, 0.5, 0.75]], ['kenar bak, göster, otur', 'yuvarlak', { durum: 'kenar' }, [2, 3.5, 20]], ['kenar sabır, el', 'gozlu', { durum: 'kenar' }, [5.6, 7.1, 7.4]], ['takildi', 'yuvarlak', { durum: 'takildi' }, [0.6, 2.7, 5]],
    ['otur', 'yuvarlak', { durum: 'otur' }, [0.6, 1.5, 3]], ['uyu', 'yuvarlak', { durum: 'uyu' }, [1, 3.4, 5]], ['tutun', 'yuvarlak', { durum: 'tutun' }, [0.7, 1.4, 2.4]], ['kon', 'yuvarlak', { durum: 'hava', vy: -6 }, [0.33, 0.4, 0.55], null, (g, t) => { if (t > 0.27) { g.vy = 0; g.durum = 'dur'; } }]];
    izgara(H, n - 1); }
  if (n === 3 || n === 4) { const H = [['uyan 1', 'yuvarlak', {}, [0.35, 0.8, 1.2], 'uyan'], ['uyan 2', 'yuvarlak', {}, [1.65, 2.05, 2.42], 'uyan'], ['uyan 3', 'yuvarlak', {}, [2.7, 3.3, 3.45], 'uyan'], ['el_salla', 'gozlu', {}, [0.4, 0.6, 0.8], 'el_salla'], ['sevin', 'kare', {}, [0.2, 0.4, 0.6], 'sevin'], ['isaret', 'yuvarlak', {}, [0.3, 0.6, 0.9], 'isaret'],
    ['panik koşu', 'yuvarlak', { durum: 'kos', vx: 4 }, [0.4, 0.5, 0.6], 'panik'], ['alkis', 'acik', {}, [0.4, 0.5, 0.6], 'alkis'], ['selam', 'yuvarlak', {}, [0.3, 0.7, 1.4], 'selam'], ['hayir', 'yuvarlak', {}, [0.4, 0.7, 0.95], 'hayir'], ['omuz', 'yuvarlak', {}, [0.3, 0.5, 0.7], 'omuz'], ['sola koş', 'gozlu', { durum: 'kos', vx: -3, yon: -1, bak: [-2, 1] }, [0.5, 0.6, 0.7]], ['uyan yamuk', 'yamuk', {}, [0.8, 2.05, 3.3], 'uyan'], ['uyan sola', 'yuvarlak', { yon: -1, bak: [-1, 1.2] }, [0.8, 1.65, 3.3], 'uyan'], ['uyan koca', 'koca', {}, [0.8, 2.05, 3.3], 'uyan'], ['uyan karalama', 'karalama', {}, [0.8, 2.05, 3.3], 'uyan']];
    izgara(H, n - 3); }
  if (n === 5) { for (let s = 0; s < 2; s++) { const v = s ? 5 : 1.6, L = 0.5 + 0.26 * v; for (let i = 0; i < 8; i++) { const a = new Adam(3), g = G({ vx: v, durum: 'kos' }); a.kafaKoy(KAFA.yuvarlak); yurut(a, g, 1.5); let k = 0; while (Math.abs(((a.faz - i / 8 + 1.5) % 1) - 0.5) > 0.51 * v / 240 / L && k++ < 4000) { g.X += v / 240; a.guncelle(1 / 240, g); } ciz(a, 130 + i * 236, 310 + s * 350, 260, 0); } yaz('hız ' + v, 20, 345 + s * 350); }
    adlar.forEach((k, i) => hucre([k, k, {}, [0.9]], 110 + i * 190, 980, 190, 0)); }
}
const serit = (ad, a, g, n, dt, y, b, f) => { yaz(ad, 10, y - b * 1.25); for (let i = 0; i < n; i++) { yurut(a, g, dt, f && ((g, t) => f(g, i * dt + t))); ciz(a, 70 + i * 1860 / n, y, b, g.durum === 'hava' ? null : g.egim); } };
function hareket() { temiz(); // zaman şeritleri: geçişler sıçrıyor mu
  let a = new Adam(4), g = G({ bak: [0.3, 1.1] }); a.kafasizYap(); yurut(a, g, 1); a.kafaKoy(KAFA.uzak); a.jest('uyan'); serit('kafa kondu, uyan: 0.08 sn', a, g, 18, 0.08, 215, 150); serit('', a, g, 18, 0.15, 425, 150);
  a = new Adam(4); a.kafaKoy(KAFA.gozlu); g = G({ durum: 'kos', vx: 3.5, bak: [4, 1.5] }); yurut(a, g, 1); serit('koşarken kenar: 0.067 sn', a, g, 18, 1 / 15, 640, 150, (g, t) => { if (t > 0.3) { g.durum = 'kenar'; g.vx = 0; } });
  a = new Adam(4); a.kafaKoy(KAFA.yuvarlak); g = G({ durum: 'kos', vx: 4 }); yurut(a, g, 1); serit('koş, uç, kon, koş: 0.067 sn', a, g, 18, 1 / 15, 850, 150, (g, t) => { if (t > 0.13 && t < 0.15) { g.durum = 'hava'; g.vy = 3.4; } if (g.durum === 'hava') g.vy -= 9 / 60; if (t > 0.82) { g.durum = 'kos'; g.vy = 0; } });
  a = new Adam(4); a.kafaKoy(KAFA.kare); g = G({ durum: 'kos', vx: 3 }); yurut(a, g, 1); serit('dönüş, tutun, dur', a, g, 18, 1 / 15, 1060, 140, (g, t) => { if (t > 0.13) { g.yon = -1; g.vx = -3; } if (t > 0.5) { g.durum = 'tutun'; g.vx = 0; } if (t > 0.9) g.durum = 'dur'; }); }
window.hazir = true; const t0 = performance.now(); let son = -1; const canli = adlar.slice(0, 6).map((k, i) => { const a = new Adam(i + 1); return a; });
window.durum = {}; let once = t0;
(function tik() { const s = performance.now(), t = (s - t0) / 1000, n = Math.floor(t); if (n < 7) { if (n !== son) { son = n; n === 6 ? hareket() : sayfa(n); window.durum = { sayfa: n, sure_ms: Math.round(performance.now() - s) }; } }
  else { temiz(); canli.forEach((a, i) => { a.guncelle((s - once) / 1000, G({ X: i, durum: 'dur', bak: [i + Math.cos(t), 1 + Math.sin(t)] })); if (!a.kafaVar && t > 7.5 + i) { a.kafaKoy(KAFA[adlar[i]]); a.jest('uyan'); } ciz(a, 180 + i * 310, 760, 330, 0); }); } once = s; requestAnimationFrame(tik); })();

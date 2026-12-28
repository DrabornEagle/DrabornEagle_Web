// Sonuç: oyunun bittiği tahta. Harcanan kafalar yan yana, süre, yol. İmleç silgidir: "Baştan" silinirse oyun başa döner; adamı silersen "Bir yokmuş."
import { TAHTA } from '../cekirdek/dunya.js';
import { diz } from '../yazi/yazi.js';
const kis = (x, a, b) => x < a ? a : x > b ? b : x, KAYIT = 'tebesir-en-iyi';
export const GITTI = ['Bir arpa boyu gittin.', 'Az gittin.', 'Uz gittin.', 'Dere tepe düz gittin.', 'Dere tepe düz gittin.', 'Dere tepe düz gittin.'];
const sureYaz = s => { s = Math.max(1, Math.round(s)); const d = Math.floor(s / 60), k = s % 60; return d ? (k ? `${d} dakika ${k} saniye` : `${d} dakika`) : `${k} saniye`; };
// satır başındaki küçük resimler: tahta, küre, ev, asma köprü
const yay = (cx, cy, r, a0, a1, n = 14, ky = 1) => Array.from({ length: n + 1 }, (_, i) => { const a = a0 + (a1 - a0) * i / n; return [cx + r * Math.cos(a), cy + r * ky * Math.sin(a)]; });
const ISARET = [
  [[[-1, -0.6], [1, -0.62], [1.02, 0.64], [-1, 0.62], [-1, -0.62]], [[-0.55, -0.05], [-0.1, 0.12], [0.45, -0.02]]],
  [yay(0, 0.22, 0.66, 1.4, 7.8, 18), yay(0, 0.22, 0.88, -1.9, 0.9, 10), [[0, -0.66], [0, -0.92]], [[-0.45, -0.94], [0.45, -0.94]]],
  [[[-1.05, 0.02], [0, 0.88], [1.05, 0]], [[-0.72, 0.2], [-0.72, -0.85], [0.74, -0.85], [0.74, 0.2]], [[-0.18, -0.85], [-0.18, -0.3], [0.2, -0.3], [0.2, -0.85]]],
  [[[-1.25, -0.45], [1.25, -0.45]], [[-0.62, -0.85], [-0.62, 0.72]], [[0.62, -0.85], [0.62, 0.72]], yay(0, 0.70, 0.62, Math.PI, 2 * Math.PI, 10, 1.45), [[-0.62, 0.70], [-1.25, -0.40]], [[0.62, 0.70], [1.25, -0.40]]],
];
/** Yol haritası: bu oyunda çizilen her çizgi, dünya dünya alt alta tahtaya yeniden çizilir. Zemin silik, oyuncunun çizgisi dolgun, düştüğü yer çarpı */
export class Harita {
  constructor(o, kazandi = true, t = 0, { x0 = -0.76, x1 = 0.06, ust = 1.475, sira = 0.138 } = {}) {
    this.o = o; this.t = 0; this.is = []; this.iz = []; const D = (o.haritaZ || []).map((h, b) => h && { ...h, b }).filter(Boolean).slice(0, 4), ek = (t, x, y, f) => this.is.push({ t, x, y, f }), iz = (n, kal) => { const e = { tur: 'ciz', T: 0, bitti: true, kal, n }; this.iz.push(e); o.b.elIz.push(e); };
    D.forEach((h, r) => {
      const I = o.izler.filter(q => q.b === h.b), son = kazandi || o.bi !== h.b ? h.c + 0.3 : Math.max(h.a + 6, ...I.map(q => q.x[q.x.length - 1])) + 2, sx = (x1 - x0) / (h.c - h.a); let en = 1e9, ey = -1e9; const bak = (X, Y) => { if (X > h.a && X < h.c) { en = Math.min(en, Y); ey = Math.max(ey, Y); } };
      for (const z of h.Z) for (const p of z) bak(p[0], p[1]); for (const q of I) q.x.forEach((X, i) => bak(X, q.y[i])); if (ey < en) return; const sy = Math.min(sx, sira * 0.74 / Math.max(0.5, ey - en)), yo = ust - r * sira - (sira - (ey - en) * sy) / 2 - (ey - en) * sy, yer = (X, Y) => [x0 + (X - h.a) * sx, yo + (Y - en) * sy];
      const cizgi = (P, kal, p) => { const n = []; for (const q of P) { if (q[0] < h.a || q[0] > son) continue; const k = yer(q[0], q[1]), s = n[n.length - 1]; if (!s || Math.hypot(k[0] - s[0], k[1] - s[1]) > 0.004) n.push([k[0], k[1], p]); } if (n.length > 1) iz(n, kal); };
      const my = ust - (r + 0.5) * sira - 0.004; ek(t, x0 - 0.10, my, () => { for (const v of ISARET[h.b] || []) iz(v.map(([X, Y], i) => [x0 - 0.105 + X * 0.034, my + Y * 0.034 + 0.0012 * Math.sin(i * 2.3), 0.82]), 0.0056); }); t += 0.10;
      ek(t, x0, yo, () => { for (const z of h.Z) cizgi(z, 0.0042, 0.50); o.ses?.olay?.('yazi', { x: -0.1 }); }); t += 0.14; const ara = Math.min(0.12, 0.85 / Math.max(1, I.length));
      for (const q of I) { const [kx, ky] = yer(q.x[q.x.length - 1], q.y[q.y.length - 1]); ek(t, kx, ky, () => { cizgi(q.x.map((X, i) => [X, q.y[i]]), 0.0080, 0.98); o.ses?.olay?.('yazi', { x: 0 }); }); t += ara; }
      for (const [b, , X] of o.olumler) if (b === h.b) { const Y = h.Z.reduce((e, z) => { for (const p of z) if (Math.abs(p[0] - X) < Math.abs(e[0] - X)) e = p; return e; }, h.Z[0][0])[1], [kx, ky] = yer(X, Y), c = 0.011; ek(t, kx, ky, () => { iz([[kx - c, ky + 0.012 + c, 0.8], [kx + c, ky + 0.012 - c, 0.8]], 0.0050); iz([[kx + c, ky + 0.012 + c, 0.8], [kx - c, ky + 0.012 - c, 0.8]], 0.0050); }); }
    }); this.is.sort((a, c) => a.t - c.t); this.sure = t;
  }
  /** Dönen: o an çizilen yer (tahta metresi) ya da null */
  guncelle(dt) { this.t += dt; let s = null; while (this.is.length && this.is[0].t <= this.t) { const q = this.is.shift(); q.f(); s = q; } if (s) this.son = s; return this.is.length ? this.son || null : null; }
}
export class Sonuc {
  constructor(oyun, kazandi) { this.o = oyun; this.b = oyun.b; this.kazandi = kazandi; this.dik = oyun.oran < 1; this.iz0 = oyun.b.elIz.length; this.t = 0; this.is = []; this.bolge = null; this.kutular = []; this.yazilar = []; this.sil = null; this.bitti = false; this.adamSil = 0; this.adamGitti = false; this.kur(); }
  /** t anında çalışacak iş */
  sonra(t, f) { this.is.push({ t, f }); }
  yaz(metin, x, y, boy, kalin, sure, ek = {}) { const Y = this.o.yaz(metin, { x, y, boy, kalin, sure, tohum: 7 + this.yazilar.length * 5, ...ek }); this.yazilar.push(Y); return Y; }
  kur() {
    const o = this.o, dik = o.oran < 1, n = o.kafalar.length, K = this.kazandi, sure = o.gecen; let eski = null; try { eski = JSON.parse(localStorage.getItem(KAYIT) || 'null'); } catch { }
    const iyi = K && (!eski || n < eski.n || (n === eski.n && sure < eski.s)); if (iyi) try { localStorage.setItem(KAYIT, JSON.stringify({ n, s: Math.round(sure) })); } catch { }
    // yerleşim: yatayda sol yarı, dikte sözün üstü ve altı
    const G = dik ? { x: 0.35, h: 'orta', b: [0.35, K ? 2.045 : 1.86], bb: K ? 0.070 : 0.076, kx: 0.35, ky: K ? 1.268 : 1.60, ks: K ? 0.100 : 0.135, sat: 5, s1: [0.35, K ? 1.94 : 1.42], s2: [0.35, K ? 1.855 : 1.31], sb: K ? 0.030 : 0.037, bas: [0.35, K ? 1.116 : 1.08], basb: K ? 0.040 : 0.062, pay: K ? 0.026 : 0.045, sag: 1, dev: [0.35, 1.142], devb: 0.042, bas2: [0.35, 0.970], bas2b: 0.042, pay2: 0.024 }   // kazanınca çerçeve oluktaki adamın başına değmez
      : { x: -1.74, h: 'sol', b: [-1.76, 1.86], bb: 0.150, kx: -1.66, ky: K ? 1.625 : 1.61, ks: 0.205, sat: 7, s1: [-1.74, K ? 1.405 : 1.42], s2: [-1.74, K ? 1.272 : 1.288], s3: [-1.74, 1.150], sb: 0.056, bas: [-1.74, 0.943], basb: 0.072, pay: 0.038, sag: K ? -0.935 : -0.66, dev: [-1.70, 1.122], devb: 0.062, bas2: [-1.70, 0.925], bas2b: 0.050, pay2: 0.020 };   // sag: yazının sağ sınırı, ötesi haritanın
    const sig = (m, boy) => { const k = diz(m, { x: 0, y: 0, boy, hizala: 'sol', sure: 1, tohum: 7, titreme: 0.9 }).kutu; return boy * Math.min(1, (G.sag - G.x) / (k.x1 * 1.03)); }, satir = (m, p, boy, ince, sn) => { const y = dik ? boy : sig(m, boy); this.yaz(m, p[0], p[1], y, y * ince, sn, { hizala: G.h }); };
    const gec = K && !dik ? 1.35 : 0; this.sonra(0.25 + gec, () => this.yaz(K ? 'Bir varmış.' : 'Bir yokmuş.', G.b[0], G.b[1], G.bb, G.bb * 0.105, 1.5, { hizala: G.h }));
    const N = Math.min(n, G.sat), ara = G.ks * 1.12, x0 = dik ? G.kx - ara * (N - 1) / 2 : G.kx; let t = 1.9 + gec;   // gec: kamera sola varmadan yazılırsa ilk harfler kadraj dışında kalıyordu
   
    for (let i = 0; i < N; i++) { const kafa = o.kafalar[n - N + i], son = i === N - 1, x = x0 + ara * i; this.sonra(t, () => { this.kafaCiz(kafa, x, G.ky, G.ks * 0.40); o.ses?.olay?.('kafa_kondu', { siddet: 0.6 }); }); t += 0.22; if (!(son && K)) { this.sonra(t, () => this.carpi(x, G.ky, G.ks * 0.44)); t += 0.10; } }
    const kafaSoz = n <= 1 ? K ? 'Tek kafayla.' : 'Tek kafa yetmedi.' : `${n} kafa harcadın.`, s1b = K || dik ? G.sb : G.sb * 0.84; this.sonra(t + 0.1, () => satir(K ? kafaSoz : GITTI[o.bi] || GITTI[0], G.s1, s1b, 0.125, 0.9)); this.sonra(t + 1.1, () => satir(K ? sureYaz(sure) + (iyi && eski ? ', en iyin' : '') : kafaSoz, G.s2, G.sb * (dik ? 0.82 : 0.76), 0.130, 0.8));
    if (!dik && !o.hrt) o.hrt = new Harita(o, K, t + 0.6, K ? {} : { x0: -0.42, x1: 0.90, ust: 1.50, sira: 0.155 });   // kaybedince sağ yarı boş: harita oraya büyür
    const eksik = 3 - (o.renkler?.size ?? 3), s3 = !K ? null : eksik > 0 ? ['Bir', 'İki', 'Üç'][eksik - 1] + ' renk eksik.' : n > 1 ? 'Tek kafayla olur mu?' : iyi || !eski ? null : `En iyin ${sureYaz(eski.s)}`; if (G.s3 && s3) this.sonra(t + 1.7, () => satir(s3, G.s3, G.sb * 0.76, 0.130, 0.8));   // bir daha oynamanın sebebi
    // silinen kutu seçilir. Kaybedince iki yol var: o dünyanın başı ya da oyunun başı
    const kutu = (ad, metin, p, boy, pay, sn) => this.sonra(sn, () => { const Y = this.yaz(metin, p[0], p[1], boy, boy * 0.125, 0.7, { hizala: G.h }), k = Y.z.kutu, q = { ad, k: [k.x0 - 0.05, k.y0 - pay, k.x1 + 0.05, k.y1 + pay], sil: 0, hazir: false }; this.kutular.push(q); if (ad === 'bastan') this.bolge = q.k; this.sonra(sn + 0.8, () => { this.cerceve(q.k); q.hazir = true; }); });
    if (!K && o.bi > 0) { kutu('devam', 'Kaldığın yerden', G.dev, dik ? G.devb : sig('Kaldığın yerden', G.devb), G.pay2, t + 1.8); kutu('bastan', 'Baştan', G.bas2, G.bas2b, G.pay2, t + 2.5); } else kutu('bastan', 'Baştan', G.bas, G.basb, G.pay, t + 2.4);
  }
  _iz(n, kal) { this.b.elIz.push({ tur: 'ciz', T: 0, bitti: true, kal, n }); }
  kafaCiz(rel, cx, cy, R) { let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (const v of rel) for (let i = 0; i < v.x.length; i++) { x0 = Math.min(x0, v.x[i]); x1 = Math.max(x1, v.x[i]); y0 = Math.min(y0, v.y[i]); y1 = Math.max(y1, v.y[i]); } const s = 2 * R / Math.max(x1 - x0, y1 - y0, 0.05), mx = (x0 + x1) / 2, my = (y0 + y1) / 2; for (const v of rel) { const n = []; for (let i = 0; i < v.x.length; i++) n.push([cx + (v.x[i] - mx) * s, cy + (v.y[i] - my) * s, 0.72]); if (n.length > 1) this._iz(n, 0.0088); } }
  carpi(cx, cy, r) { const c = (a, b, d, e) => { const n = []; for (let i = 0; i <= 8; i++) { const t = i / 8; n.push([a + (d - a) * t, b + (e - b) * t + 0.004 * Math.sin(t * 7), 0.9]); } this._iz(n, 0.0098); }; c(cx - r, cy + r * 0.9, cx + r, cy - r); c(cx + r * 0.95, cy + r, cx - r, cy - r * 0.95); this.o.ses?.olay?.('tik', {}); }
  cerceve([x0, y0, x1, y1]) { const n = [], K = [[x0, y0], [x1, y0 - 0.004], [x1 + 0.004, y1], [x0 - 0.003, y1 + 0.003], [x0, y0 - 0.006]]; for (let j = 0; j < 4; j++) for (let i = 0; i < 10; i++) { const t = i / 10; n.push([K[j][0] + (K[j + 1][0] - K[j][0]) * t, K[j][1] + (K[j + 1][1] - K[j][1]) * t + 0.002 * Math.sin(i + j * 3), 0.75]); } this._iz(n, 0.0072); this.hazir = true; }
  /** x, y: silginin tahtadaki yeri (m); bas: basılı; aci: uzun kenar */
  guncelle(dt, x, y, bas, aci, adamYer) {
    this.t += dt; for (let i = this.is.length - 1; i >= 0; i--) if (this.is[i].t <= this.t) { const f = this.is[i].f; this.is.splice(i, 1); f(); }
    const icinde = x > TAHTA.x0 + 0.01 && x < TAHTA.x1 - 0.01 && y > TAHTA.y0 + 0.005 && y < TAHTA.y1 - 0.01;
    if (!bas) this.birakti = true; if (bas && icinde && this.birakti) { if (!this.sil) { this.sil = { tur: 'sil', T: 0, bitti: false, n: [[x, y, 1, aci]] }; this.b.elIz.push(this.sil); this.ilk = this.t; this.yer0 = [x, y]; } else { const n = this.sil.n, s = n[n.length - 1], d = Math.hypot(x - s[0], y - s[1]); if (d > 0.006) { n.push([x, y, 1, aci]); const q = this._ic(x, y); if (q) q.sil += d; if (adamYer && !this.adamGitti && Math.abs(x - adamYer[0]) < 0.085 && y > adamYer[1] - 0.03 && y < adamYer[1] + 0.24) this.adamSil += d; } } const q0 = this.t - this.ilk > 0.45 && this._ic(this.yer0[0], this.yer0[1]); if (q0) q0.sil = 1; }
    else if (this.sil) { this.sil.bitti = true; const q0 = this._ic(this.yer0[0], this.yer0[1]); if (q0) q0.sil = 1; this.sil = null; }
    const sec = this.kutular.find(q => q.sil > 0.16); if (sec) return sec.ad; if (this.adamSil > 0.24 && !this.adamGitti) { this.adamGitti = true; return 'adam'; } return null;
  }
  _ic(x, y) { const p = this.kutular.length > 1 ? 0.012 : 0.03; return this.kutular.find(({ k, hazir }) => hazir && x > k[0] - p && x < k[2] + p && y > k[1] - p && y < k[3] + p) || null; }
}
void diz; void kis;

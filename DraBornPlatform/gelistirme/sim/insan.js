// İnsan gibi oynayan benzetim: görür, düşünür, eli titrer, yanılır, öğrenir. İmleci ekran koordinatından verir.
import * as THREE from 'three';
import { ileriBak } from '../src/oyun/bakis.js'; import { MERKEZ } from '../src/cekirdek/desen.js'; import { TAHTA } from '../src/cekirdek/dunya.js';
const v = new THREE.Vector3(), kis = (x, a, b) => x < a ? a : x > b ? b : x, { sin, cos, PI, hypot, max, min, abs } = Math;
export const rast = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
// tepki: [en az, en çok] sn; hiz: ekran genişliği/sn; titre: ekran payı; S: denediği eğim; bas: başlangıç kayması; son: iniş kayması; kisa: kısa kesme olasılığı; once: adam varmadan çizme olasılığı
const T0 = { tepki: [0.6, 1.6], hiz: [0.35, 0.75], titre: 0.0035, S: [0.65, 1.15], bas: [-0.9, 0.35], son: [-0.05, 0.9], kisa: 0.18, once: 0.3, ogren: 0.14, sabir: [1.6, 3.2], kafa: 'halka', dikey: 0.12 };
export const TIPLER = {
  cokacemi: { ...T0, tepki: [1, 3], hiz: [0.25, 0.6], titre: 0.007, dikey: 0.35, bas: [-1.6, 0.9], son: [-0.4, 1.6], kisa: 0.35, S: [0.5, 2] },
  usta: { ...T0, tepki: [0.2, 0.45], hiz: [0.7, 1.0], titre: 0.001, S: [0.75, 0.85], bas: [-0.4, -0.1], son: [0.25, 0.6], kisa: 0, once: 0.8, dikey: 0.03, sabir: [1.0, 1.5] },
  acemi: T0,
  sabirsiz: { ...T0, tepki: [0.05, 0.3], hiz: [0.8, 1.6], once: 1, S: [0.7, 1.4], sabir: [0.3, 0.8], kisa: 0.25, coklu: 0.35 },
  dik: { ...T0, S: [1.5, 2.4], ogren: 0.22 },
  alcak: { ...T0, alcak: 0.75, S: [0.6, 1.0] },
  gec: { ...T0, tepki: [2, 4], once: 0.1 },
  karalamaci: { ...T0, karala: 0.5, tepki: [0.3, 1.0] },
  garipkafa: { ...T0, kafa: 'garip' },
  basili: { ...T0, basili: true },
  ters: { ...T0, ters: 0.85 },
  telefon: { ...T0, hiz: [0.6, 1.3], titre: 0.006, dikey: 0.18 },
};
export class Insan {
  constructor(oyun, tip, r) { this.o = oyun; this.p = TIPLER[tip]; this.r = r; this.t = 0; this.e = [0.6, 0.45]; this.plan = null; this.bekle = 1.2 + 1.5 * r(); this.bekT = 0; this.S = this.ar(this.p.S); this.sonCiz = -9; this.dene = 0; this.f = [r() * 9, r() * 9]; this.karaSay = 0; this.farkT = 0.6; this.cizgiSay = 0; }
  ar([a, b]) { return a + (b - a) * this.r(); }
  ekran(X, Y) { const o = this.o, B = o.bol; B.hat.yer(X, Y, v); v.project((B.uzayPayi?.() || 0) > 0.5 ? o.w.uKam : o.w.kam); return [(v.x + 1) / 2, (1 - v.y) / 2]; }
  el(u, w) { const t = this.t, k = this.p.titre, a = this.f[0], b = this.f[1]; u += k * (sin(t * 21 + a) + 0.7 * sin(t * 37 + b)); w += k * (sin(t * 19 + b) + 0.7 * sin(t * 41 + a)) * this.o.oran; this.e[0] = kis(u, 0.004, 0.996); this.e[1] = kis(w, 0.004, 0.996); this.o.imlecGit(this.e[0], this.e[1]); }
  /** yollar: oyun koordinatında vuruşlar; hiz: ekran genişliği/sn */
  kur(yollar, hiz) { this.plan = { y: yollar.filter(q => q.length > 1), i: 0, s: 0, faz: 'git', t: 0, hiz: hiz || this.ar(this.p.hiz), dur: 0 }; if (!this.plan.y.length) this.plan = null; }
  adim(dt) {
    this.t += dt; const o = this.o, p = this.p; if (o.bi !== this.bi && this.plan) { this.plan = null; o.birak_(); } if (this.plan) return this._ciz(dt); if (p.basili && o.imlec.bas === false && o.asama === 'oyna' && this.r() < dt * 0.1) o.basla_(...this.e); this.el(this.e[0], this.e[1]); if (p.basili && o.imlec.bas && (o.asama === 'oyna' ? o.tebesir < this.farkT : 0)) { o.birak_(); this.farkT *= 0.6; }   // tebeşirin kısaldığını görünce bırakır
    const ad = o.bol.ad; if (o.sonuc || ad === 'kayip') return; if (o.asama !== this.as || o.bi !== this.bi) { this.as = o.asama; this.bi = o.bi; this.bekT = 0; this.dene = 0; this.bekle = this.ar(p.tepki) + (o.asama === 'kafa' ? 0.5 : 0); }
    this.bekT += dt; if (o.asama === 'kafa') { if (!o.ucanKafa && !o.kafaV.length && this.bekT > this.bekle) { this.bekT = 0; this.bekle = 1.5 + this.ar(p.tepki); this.kur(this.kafa(), 0.28); } return; }
    if (ad === 'uzay') return this._uzay(); if (ad === 'son') return this._son(); if (o.asama !== 'oyna' || o.tebesir <= 0) return;
    const g = o.g; if (!(g.X < this.pX + 0.25 && g.X > this.pX - 3)) { this.pX = g.X; this.pT = this.t; } const dur = g.yerde && (abs(g.v) < 0.3 && !o.geri || this.t - this.pT > 3); if (p.karala && this.karaX !== Math.round(g.X / 4) && this.bekT > this.bekle) { this.karaX = Math.round(g.X / 4); if (this.r() < p.karala) { this.bekT = 0; this.bekle = this.ar(p.tepki); this.kur(this.kara()); return; } }
    const b = ileriBak(o.d, g.X, g.Y, 7, this._b ||= {}); if (b.tur === 'acik' && !dur) { this.bekT = min(this.bekT, 0.2); return; } if (!g.yerde && !(p.once > 0.9)) return;
    if (!dur) { const id = Math.round(b.X); if (this.ongoru !== id) { this.ongoru = id; this.onIzin = this.r() < p.once; } if (!this.onIzin || b.X - g.X > 5.5) { this.bekT = min(this.bekT, 0.2); return; } }
    if (this.bekT < this.bekle) return; const X = Math.round(b.X * 2); if (dur && this.eX !== undefined && abs(this.eX - X) < 2) { this.dene++; this.S = max(0.6, this.S - p.ogren); } else { this.dene = 0; this.S = this.S + (this.ar(p.S) - this.S) * 0.6; } this.eX = X;
    const y = this.yol(b, dur); this.bekT = 0; this.bekle = this.ar(this.p.sabir); if (y) { this.kur(p.coklu && this.r() < p.coklu ? [y, y.map(([a, c]) => [a + 0.2 * this.r(), c + 0.15])] : [y]); this.cizgiSay++; }
  }
  /** Gördüğü engelin üstünden geçen yol; yanılma payları tipten gelir */
  yol(b, dur) {
    const o = this.o, g = o.g, p = this.p, r = this.r, Z = o.bol.zemin, son = o.bol.botSon, tav = X => { let y = -1e9; for (const z of Z) for (let i = 1; i < z.length; i++) { const [ax, ay] = z[i - 1], [cx, cy] = z[i]; if (X < ax || X > cx) continue; const t = cx > ax ? (X - ax) / (cx - ax) : 1; y = max(y, ay + (cy - ay) * t); } return y; };
    let x1 = null, y1 = 0; const acik = b.tur === 'acik', bx = acik ? g.X + 0.6 : b.X; for (let X = bx + 0.3; X < bx + 11; X += 0.06) { const y = tav(X); if (y < -1e8) continue; let duz = true; for (let q = 0.06; q < 0.55; q += 0.12) { const z = tav(X + q); if (abs(z - y) > 0.2) duz = false; } if (duz && (b.tur !== 'duvar' || X > b.tepe)) { x1 = X; y1 = y; break; } }
    if (x1 === null) { if (!son) { x1 = bx + 4; y1 = g.Y; } else [x1, y1] = son; }
    const dik = b.tur === 'duvar' || dur && g.durum === 'takildi', tekrar = this.dene > 0; let x0 = (dik || dur && r() < 0.6) ? g.X + this.ar(p.bas) * (tekrar ? 0.6 : 1) : bx + this.ar(p.bas) * 0.8, y0 = tav(x0); if (y0 < -1e8) y0 = dik ? g.Y : b.Y; const ayakta = dur && abs(x0 - g.X) < 0.5; if (ayakta || y0 > g.Y + 0.5) y0 = g.Y; y0 += (r() - 0.35) * p.dikey * 2;   // ayağın dibinden başlar
    const kisa = !tekrar && r() < p.kisa, xs = x1 + (kisa ? -this.ar([0.25, 1.2]) : this.ar(p.son)); let ys = tav(xs); if (ys < -1e8 || kisa) ys = y1; ys += (r() - 0.3) * p.dikey * 2; const alcak = p.alcak && r() < p.alcak && this.dene < 2;
    const uz = xs - x0; if (uz < 0.3) return null; const n = Math.ceil(uz / 0.1), yol = [], tepe = [], f1 = r() * 6, f2 = r() * 6, dal = 0.02 + p.dikey * 0.5; for (let i = 0; i <= n; i++) tepe.push(tav(x0 + uz * i / n));
    for (let i = 0; i <= n; i++) { const X = x0 + uz * i / n, t = i / n, e = t * t * (3 - 2 * t); let y = y0 + (ys - y0) * e; if (!alcak) for (let j = 0; j <= n; j++) if (tepe[j] > -1e8) y = max(y, tepe[j] + (j === 0 || j === n ? 0 : 0.06) - this.S * abs(i - j) * uz / n); y = min(y, max(y0, tepe[0] > -1e8 ? min(tepe[0], y0 + 0.3) : -1e9) + max(2.0, this.S * 1.15) * (X - x0) + 0.05); yol.push([X, y + dal * (sin(X * 1.7 + f1) + 0.5 * sin(X * 4.1 + f2)) * min(1, 4 * t, 4 - 4 * t)]); }
    if (p.ters && r() < p.ters) yol.reverse(); return yol;
  }
  halka(cx, cy, R, tur = 6.6, n = 26) { const a0 = this.r() * 6, f = this.r() * 6, q = []; for (let i = 0; i <= n; i++) { const a = a0 + tur * i / n, k = R * (1 + 0.12 * sin(2 * a + f)); q.push([cx + k * cos(a), cy + k * sin(a)]); } return q; }
  kara() { const g = this.o.g, r = this.r, n = 1 + (r() * 3 | 0), y = []; for (let i = 0; i < n; i++) y.push(this.halka(g.X + (r() - 0.3) * 4, g.Y + 0.2 + r() * 1.8, 0.2 + r() * 0.9, 4 + r() * 8, 40)); return y; }
  kafa() {
    const [x, y] = this.o.adam.boyun(), r = this.r, d = () => (r() - 0.5) * 0.16; if (this.p.kafa !== 'garip') { const k = [this.halka(x + d(), y + 0.18 + d(), 0.12 + 0.1 * r())]; if (r() < 0.6) k.push([[x - 0.05, y + 0.22], [x - 0.05, y + 0.18]], [[x + 0.06, y + 0.22], [x + 0.06, y + 0.18]]); return k; }
    const q = this.garipNo = r() * 7 | 0; if (q === 0) return [[[x, y + 0.15], [x + 0.01, y + 0.16]]]; if (q === 1) return [[[x - 1, y + 0.2], [x, y + 0.3], [x + 3.5, y + 0.4]]]; if (q === 2) return [this.halka(x + 0.3, y + 0.6, 1.1)]; if (q === 3) return [this.halka(x + 3, y + 0.8, 0.2)]; if (q === 4) return [this.halka(x, y + 0.2, 0.25, 70, 300)]; if (q === 5) return [[[x, y], [x, y + 0.5]]]; return [this.halka(x - 0.6, y - 0.6, 0.15), this.halka(x + 0.8, y + 0.9, 0.2)];
  }
  _uzay() { const o = this.o, S = o.bol.S, a = o.bol.adam, r = this.r; if (S.evre !== 'kos' || this.bekT < this.bekle || S.tutan >= 0 && r() < 0.97) return; this.bekT = 0; this.bekle = 0.6 + this.ar(this.p.tepki); const x = a.X + a.vx * 0.5 + 0.6 + r() * 1.6, L = 2.5 + 3 * r(), h = 0.6 + 2.4 * r(), y = []; for (let i = 0; i < 20; i++) { const q = i / 19; y.push([x - L * q, a.Y + 0.1 + h * q * q + 0.3 * (r() - 0.5) * 0.3]); } if (r() < 0.3) y.reverse(); this.kur([y]); }
  _son() { const o = this.o, S = o.bol.S, r = this.r; if (S.evre !== 'sil' || this.bekT < this.bekle) return; this.bekT = 0; this.bekle = 0.4 + 0.5 * this.ar(this.p.tepki); const H = [(MERKEZ[0] - TAHTA.x0) / 0.2, (MERKEZ[1] - TAHTA.y0) / 0.2], cx = H[0] + (r() - 0.5) * 2, cy = H[1] + (r() - 0.5) * 1.4, y = [], tip = r(), n = 60 + r() * 120 | 0, R = 0.8 + 1.4 * r(); for (let i = 0; i < n; i++) { const q = i * 0.12; y.push(tip < 0.5 ? [cx + R * cos(q * 1.6), cy + (i / n - 0.5) * 3.4] : [cx + R * (0.6 + 0.4 * sin(q * 0.3)) * cos(q), cy + R * (0.6 + 0.4 * sin(q * 0.3)) * sin(q)]); } this.kur([y], (0.45 + 0.6 * r()) * (o.oran < 1 ? 1.7 : 1)); }
  _ciz(dt) {
    const P = this.plan, o = this.o, Y = P.y[P.i], bitir = () => { if (!this.p.basili || this.r() < 0.8) o.birak_(); P.i++; P.faz = 'git'; P.t = 0; if (P.i >= P.y.length) { this.plan = null; this.bekT = 0; } };
    if (P.faz === 'git') { const h = this.ekran(...Y[0]); P.t += dt; const k = 1 - Math.exp(-dt * 11); this.el(this.e[0] + (h[0] - this.e[0]) * k, this.e[1] + (h[1] - this.e[1]) * k); if (hypot(kis(h[0], 0, 1) - this.e[0], kis(h[1], 0, 1) - this.e[1]) < 0.012 || P.t > 0.8) { if (h[0] < -0.02 && P.t > 0.6) { this.plan = null; this.bekT = 0; return; } if (!(this.p.basili && o.imlec.bas)) o.basla_(this.e[0], this.e[1], false); P.faz = 'ciz'; P.s = 0; P.n = 0; P.dur = 0; } return; }
    if (!o.imlec.bas) return bitir(); const E = this._E ||= []; // ekran hızıyla ilerle
    let kal = P.hiz * dt; while (P.n < Y.length - 1) { const a = this.ekran(...Y[P.n]), ax = a[0], ay = a[1], c = this.ekran(...Y[P.n + 1]), L = hypot(c[0] - ax, (c[1] - ay) / o.oran) || 1e-6, L2 = L * (1 - P.s); if (kal < L2) { P.s += kal / L; break; } kal -= L2; P.n++; P.s = 0; } void E;
    const i = min(P.n, Y.length - 2), s = P.n >= Y.length - 1 ? 1 : P.s, h = this.ekran(Y[i][0] + (Y[i + 1][0] - Y[i][0]) * s, Y[i][1] + (Y[i + 1][1] - Y[i][1]) * s); this.el(h[0], h[1]);
    if (h[0] > 0.985 || h[0] < 0.01) { P.dur += dt; if (P.dur < 1.4) { if (P.n) { P.s = max(0, P.s - 0.5); } return; } return bitir(); } if (P.n >= Y.length - 1) bitir();
  }
}

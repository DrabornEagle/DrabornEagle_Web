// Geliştirme robotu: oyunu imleçle oynar, hareketlerini robotun girdisi olarak kaydeder. Oyun dosyasına girmez.
import * as THREE from 'three';
import { ileriBak } from './bakis.js';
const v = new THREE.Vector3();
export class Bot {
  constructor(oyun, { hizi = 7.5, bekle = 0.35, kafalar = null } = {}) { this.o = oyun; this.hiz = hizi; this.bekle = bekle; this.plan = null; this.t0 = 0; this.kayit = []; this.t = 0; this.son = null; this.sakin = 0; this.kafaNo = 0; this.kafalar = kafalar || [KAFA1, KAFA2, KAFA3]; }
  ekran(X, Y) { const b = this.o.bol; b.hat.yer(X, Y, v); v.project((b.uzayPayi?.() || 0) > 0.5 ? this.o.w.uKam : this.o.w.kam); /* ekranKam */ return [(v.x + 1) / 2, (1 - v.y) / 2]; }
  yaz(o) { this.kayit.push({ t: +this.t.toFixed(3), ...o }); }
  git(X, Y) { const [u, w] = this.ekran(X, Y); this.gitE(u, w); }
  gitE(u, w) { u = Math.min(0.995, Math.max(0.005, u)); w = Math.min(0.995, Math.max(0.005, w)); this.o.imlecGit(u, w); this.sonE = [u, w]; this.yaz({ fare: [+u.toFixed(4), +w.toFixed(4)] }); }
  bas() { this.o.basla_(...this.sonE, false); this.yaz({ basili: true }); }
  birak() { this.o.birak_(); this.yaz({ basili: false }); }
  /** yollar: [[ [X,Y], ... ], ...] ardışık vuruşlar */
  kur(yollar, hiz = this.hiz, ara = 0.16) { this.plan = { yollar, i: 0, s: 0, hiz, ara, faz: 'git', f: 0 }; }
  adim(dt) {
    this.t += dt; const o = this.o, p = this.plan; if (p) return this._surdur(dt); if (!this.sonE) this.gitE(0.6, 0.45);
    this.sakin += dt;
    if (o.asama === 'kafa' && !o.ucanKafa && !o.kafaV.length) { if (this.sakin > (this.kafaNo ? 0.5 : this.ilkBekle ?? 1.9) && o.acilis >= (this.kafaNo ? 0 : this.acilisEsik ?? 0.999)) { const [bx, by] = o.adam.boyun(), k = this.kafalar[this.kafaNo++ % this.kafalar.length]; this.kur(k.map(z => z.map(([x, y]) => [bx + x, by + y])), this.kafaHizi || 1.9, 0.12); } return; }
    if (o.bol.ad === 'uzay') { const a = o.bol.adam, S = o.bol.S; if (S.evre === 'kos' && S.tutan < 0 && this.sakin > 1.5) { const k = (this.uzNo = (this.uzNo || 0) + 1) % 2, x = a.X + a.vx * 0.35 + 1.5; this.kur([Array.from({ length: 24 }, (_, i) => { const q = i / 23; return [x - 4.6 * q, a.Y + 0.1 + (k ? 2.6 : 1.7) * q * q + 0.25 * Math.sin(q * 6)]; })], 8.5); } return; }
    if (o.bol.ad === 'son') { const S = o.bol.S; if (S.evre === 'sil' && this.sakin > 0.8) { const n = 420; this.kur([Array.from({ length: n }, (_, i) => { const q = i * 0.085, r = 1.9 + 0.55 * Math.sin(q * 0.23) + 0.35 * Math.sin(q * 1.9); return [12.25 + r * Math.cos(q), 3.5 + r * Math.sin(q)]; })], 11); } return; }
    if (o.bol.bot) { const y = o.bol.bot(o, this); if (y) { this.kur(y.yollar || [y], y.hiz || this.hiz); return; } }
    else if (o.asama === 'oyna') { const y = this.kopru(); if (y && this.sakin > this.bekle) this.kur([y]); }
  }
  /** Bir sonraki engelin ya da boşluğun üstünden geçen yol: tepeleri saran, eğimi sınırlı zarf */
  kopru() {
    const o = this.o, g = o.g, d = o.d, Z = o.bol.zemin, son = o.bol.botSon; if (o.tebesir <= 0 || (!g.yerde && g.durum !== 'kenar')) return null; const b = ileriBak(d, g.X, g.Y, this.ileri || 3.4, {}); if (b.tur === 'acik') return null;
    const S = this.S || 0.82, tav = X => { let y = -1e9; for (const z of Z) for (let i = 1; i < z.length; i++) { const [ax, ay] = z[i - 1], [cx, cy] = z[i]; if (X < ax || X > cx) continue; const t = cx > ax ? (X - ax) / (cx - ax) : 1; y = Math.max(y, ay + (cy - ay) * t); } return y; };
    const x0 = b.tur === 'duvar' ? g.X - 0.1 : b.X - 0.28, y0 = b.tur === 'duvar' ? g.Y : b.Y; let x1 = null, y1 = 0;                                 // iniş: engelden ya da boşluktan sonraki ilk düz yer
    for (let X = b.X + (b.tur === 'duvar' ? 0.2 : 0.35); X < b.X + 14; X += 0.06) { const y = tav(X); if (y < -1e8) continue; let duz = true; for (let q = 0.06; q < 0.55; q += 0.12) { const z = tav(X + q); if (Math.abs(z - y) > 0.16) duz = false; } if (duz && (b.tur === 'bosluk' || Math.abs(y - b.Y) < 0.9 && X > b.tepe)) { x1 = X + 0.3; y1 = tav(x1); break; } } if (x1 === null) { if (!son) return null; [x1, y1] = son; }
    const n = Math.ceil((x1 - x0) / 0.08), yol = [], tepe = []; for (let i = 0; i <= n; i++) { const X = x0 + (x1 - x0) * i / n; tepe.push(tav(X)); } for (let i = 0; i <= n; i++) { const X = x0 + (x1 - x0) * i / n, t = i / n, e = t * t * (3 - 2 * t); let y = y0 + (y1 - y0) * e + 0.03; for (let j = 0; j <= n; j++) if (tepe[j] > -1e8) y = Math.max(y, tepe[j] + (j === 0 || j === n ? 0.02 : 0.09) - S * Math.abs(i - j) * (x1 - x0) / n); yol.push([X, y + 0.012 * Math.sin(i * 0.9)]); } return yol;
  }
  _surdur(dt) {
    const p = this.plan, Y = p.yollar[p.i]; if (p.faz === 'git') { const h = this.ekran(...Y[0]); p.f += dt; const k = 1 - Math.exp(-dt * 13), u = this.sonE[0] + (h[0] - this.sonE[0]) * k, w = this.sonE[1] + (h[1] - this.sonE[1]) * k; this.gitE(u, w); if (Math.hypot(h[0] - u, h[1] - w) < 0.004 || p.f > 0.7) { this.git(...Y[0]); this.bas(); p.faz = 'ciz'; p.s = 0; } return; }
    p.s += p.hiz * dt; let s = p.s, i = 0; while (i < Y.length - 1) { const L = Math.hypot(Y[i + 1][0] - Y[i][0], Y[i + 1][1] - Y[i][1]); if (s <= L) break; s -= L; i++; } if (i >= Y.length - 1 || !this.o.imlec.bas) { this.git(...Y[Y.length - 1]); this.birak(); p.i++; p.faz = 'git'; p.f = 0; if (p.i >= p.yollar.length) { this.plan = null; this.sakin = 0; } return; }
    const L = Math.hypot(Y[i + 1][0] - Y[i][0], Y[i + 1][1] - Y[i][1]) || 1, t = s / L; this.git(Y[i][0] + (Y[i + 1][0] - Y[i][0]) * t, Y[i][1] + (Y[i + 1][1] - Y[i][1]) * t);
  }
}
const halka = (cx, cy, rx, ry, a0 = 1.3, tur = 6.6, sap = 0.05, n = 30) => Array.from({ length: n + 1 }, (_, i) => { const a = a0 + tur * i / n, r = 1 + sap * Math.sin(3 * a + 1); return [cx + rx * r * Math.cos(a), cy + ry * r * Math.sin(a)]; });
const goz = (x, y) => [[x, y + 0.018], [x + 0.006, y - 0.004], [x, y - 0.018]], gul = (x, y, w, d) => Array.from({ length: 9 }, (_, i) => { const t = i / 8; return [x - w / 2 + w * t, y - d * Math.sin(Math.PI * t)]; });
export const KAFA1 = [halka(0, 0.185, 0.165, 0.155), goz(-0.055, 0.215), goz(0.06, 0.215), gul(0.005, 0.145, 0.13, 0.04)];
export const KAFA2 = [[[-0.13, 0.04], [-0.14, 0.31], [0.15, 0.32], [0.14, 0.03], [-0.12, 0.04]], goz(-0.05, 0.2), goz(0.06, 0.2)];
export const KAFA3 = [halka(0, 0.17, 0.13, 0.17), [[-0.1, 0.3], [-0.06, 0.4], [0, 0.31], [0.05, 0.42], [0.1, 0.3]]];

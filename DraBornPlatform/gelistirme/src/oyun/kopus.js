// Tahtadan sınıfa çıkış: oyuncunun çerçeveyi aşan çizgisi adamın sıçrayışıyla esner, çerçevenin kenarından kırılır, parçaları döne döne masaya ve yere düşer, sonra toza döner.
// Yalnız görüntü ve ses: fiziğe, süreye, kameraya dokunmaz. Parçalar 3B çizginin kendi ağında durur (aynı tebeşir, aynı ışık, aynı gölge).
import * as THREE from 'three';
const B = 20, SONSUZ = 1e9, KIR = 0.15, YC = 2.6;                                     // B: parça başına sayı (cizgi3b.js); KIR: kırılma anı (sn); YC: düşüş ivmesi (m/sn²; adamın bu sıçrayıştaki ağırlığıyla aynı, kamera masaya yetişsin)
const MASA_Y = 0.766, HEDEF = [[3.03, 1.622], [2.70, 1.632], [2.87, 1.612]];          // masanın ön kenarında boş yerler (x, z)
const V = () => new THREE.Vector3(), _p = V(), _q = new THREE.Quaternion(), _q2 = new THREE.Quaternion(), _x = new THREE.Vector3(1, 0, 0), _y = new THREE.Vector3(0, 1, 0), _z = new THREE.Vector3(0, 0, 1);
const nokta = V(), noktaHat = { u: 0.20, taraf: 1, yer: (X, Y, v) => v.set(nokta.x + X * 0.20, nokta.y + Y * 0.20, nokta.z), teget: (X, v) => v.set(1, 0, 0), normal: (X, v) => v.set(0, 0, 1) };
export class Kopus {
  /** Bölüm değişmeden önce: çizgilerin dünyadaki yeri saklanır. idler: oyuncunun 3B çizgileri; xk: çerçevenin dış kenarı (m) */
  constructor(c3, idler, xk) {
    this.c3 = null; this.xk = xk; this.t = 0; this.kirik = false; this.bitti = false; this.kok = []; this.dis = []; this.sus = []; this.par = []; this.kx = xk; this.ky = 1.3; this.kz = 0.08; let en = 1e9;
    const oyuncu = new Set(idler), D = c3.cz.dz; for (const [id, c] of c3.cizgiler) for (const i of c.p) {
      const v = D.slice(i * B, i * B + B), x = (v[0] + v[4]) / 2; v[16] = 0; v[17] = SONSUZ; const q = { v, w: v.slice(), i: -1, x, no: id }; if (!oyuncu.has(id)) { this.sus.push(q); continue; }
      const sag = v[0] > v[4] ? 0 : 4, u = Math.abs(x - xk); if (u < en) { en = u; this.ky = v[sag + 1]; this.kz = v[sag + 2]; } (x < xk ? this.kok : this.dis).push(q);
    }
  }
  /** Bölüm değişip çizgiler temizlendikten sonra: saklananlar yerlerine konur */
  kur(c3, olay) {
    this.c3 = c3; this.olay = olay; const D = c3.cz.dz; for (const L of [this.kok, this.dis, this.sus]) for (const q of L) { if (c3.ust >= c3.n) break; q.i = c3.ust++; D.set(q.v, q.i * B); this._kutu(q.i); } for (const q of this.sus) this._sil(q, 0.25);   // duvardaki ok dağılır
    if (!this.dis.length) this.kirik = this.bitti = true;
  }
  _kutu(i) { const c = this.c3, D = c.cz.dz, o = i * B; c._kirlet(i); c._kutuya(_p.set(D[o], D[o + 1], D[o + 2]), D[o + 11]); c._kutuya(_p.set(D[o + 4], D[o + 5], D[o + 6]), D[o + 15]); }
  _sil(q, yay) { if (q.i < 0) return; const c = this.c3, D = c.cz.dz, o = q.i * B, g = Math.random() * yay; D[o + 17] = c.t + g; c.olen.push(q.i); this._kutu(q.i); nokta.set((D[o] + D[o + 4]) / 2, (D[o + 1] + D[o + 5]) / 2, (D[o + 2] + D[o + 6]) / 2); for (let j = 0; j < 3; j++) c._tane((Math.random() - 0.5) * 0.1, 0, noktaHat, 0, 0.14, 0.40, 0.12, g + Math.random() * 0.25); }
  _toz(x, y, z, o) { nokta.set(x, y, z); this.c3.toz(0, 0, noktaHat, o); }
  _kir() {
    this.kirik = true; const c = this.c3; let x1 = this.xk; for (const q of this.dis) x1 = Math.max(x1, q.w[0], q.w[4]); const boy = x1 - this.xk, n = boy < 0.10 ? 1 : boy < 0.28 ? 2 : boy < 0.75 ? 3 : 4, kes = []; for (let k = 1; k < n; k++) kes.push(this.xk + boy * (k + (Math.random() - 0.5) * 0.36) / n);
    for (let k = 0; k < n; k++) this.par.push({ L: [], k, c: V(), sx: 0, n: 0 }); let on = null;
    for (const q of this.dis) { let k = 0; while (k < n - 1 && q.x > kes[k]) k++; const P = this.par[k]; P.L.push(q); q.v.set(q.w); q.k = k; P.c.x += (q.v[0] + q.v[4]) / 2; P.c.y += (q.v[1] + q.v[5]) / 2; P.c.z += (q.v[2] + q.v[6]) / 2; if (on && on.no === q.no && on.k !== k) { if (on.v[19] % 4 < 2) on.v[19] += 2; if (q.v[19] % 2 < 1) q.v[19] += 1; } on = q; }   // kırık uçlar yuvarlanır
    this.par = this.par.filter(P => P.L.length); const m = this.par.length; this.par.forEach((P, j) => {
      P.c.multiplyScalar(1 / P.L.length); const yer = j === 0 && m > 1, H = HEDEF[(m - 1 - j) % 3]; P.hx = yer ? P.c.x + 0.07 : H[0]; P.hz = yer ? 0.24 : H[1]; P.hy = yer ? 0.012 : MASA_Y; P.T = yer ? 0.80 : 1.04 - 0.07 * (m - 1 - j); P.vy = (P.hy - P.c.y) / P.T + YC * P.T / 2; P.don = (yer ? 1 : -1) * 6.2832; P.yaw = (Math.random() - 0.5) * 0.7; P.kon = false; P.son = P.T + 2.3 + 0.35 * j + (yer ? -0.8 : 0); P.oldu = false; });
    const y = this.ky, z = this.kz; this._toz(this.xk + 0.012, y, z, { n: 230, vx: 0.6, vy: 0.3, dagit: 1.5, yay: 0.10, bulut: 0.16 }); this._toz(this.xk + 0.01, y - 0.01, z, { n: 90, vx: 0.2, vy: -0.4, dagit: 0.5, yay: 0.07, bulut: 0 });
    for (const x of kes) { let en = null; for (const q of this.dis) if (!en || Math.abs(q.x - x) < Math.abs(en.x - x)) en = q; if (en) this._toz(en.w[0], en.w[1], en.w[2], { n: 90, vy: 0.1, dagit: 0.9, yay: 0.07, bulut: 0.12 }); }
    nokta.set(this.xk, y, z); c.darbe(0, 0, noktaHat, 0.12); this.olay('kir');
  }
  guncelle(dt) {
    if (!this.c3 || this.bitti) return; const c = this.c3, D = c.cz.dz; this.t += dt;
    if (!this.kirik) { // adamın itişiyle aşağı esner
      const s = Math.min(1, this.t / KIR), e = s * (2 - s); for (const q of this.dis) { if (q.i < 0) continue; const v = q.v, w = q.w, dy = x => { const d = Math.min(0.7, Math.max(0, x - this.xk)); return -e * (0.20 * d + 0.24 * d * d) - e * 0.012 * Math.min(1, d / 0.05); }; w[1] = v[1] + dy(v[0]); w[5] = v[5] + dy(v[4]); D[q.i * B + 1] = w[1]; D[q.i * B + 5] = w[5]; this._kutu(q.i); }
      if (s >= 1) this._kir(); return; }
    const t = this.t - KIR; let canli = false;
    for (const P of this.par) {
      if (P.oldu) continue; canli = true; if (t > P.son) { P.oldu = true; for (const q of P.L) this._sil(q, 0.30); continue; }
      const s = Math.min(1, t / P.T), ek = t - P.T; if (ek > 0.62) continue;                                                                        // yerinde duruyor
      let x = P.c.x + (P.hx - P.c.x) * s, z = P.c.z + (P.hz - P.c.z) * s, y, eg = 0; if (ek <= 0) y = P.c.y + P.vy * t - YC * t * t / 2; else { const a = ek / 0.22, b = (ek - 0.22) / 0.14; y = P.hy + (a < 1 ? 0.040 * 4 * a * (1 - a) : b < 1 ? 0.012 * 4 * b * (1 - b) : 0); eg = a < 1 ? 0.30 * Math.sin(Math.PI * a) : 0; const k = 1 - Math.exp(-Math.max(0, ek) * 7); x += 0.035 * k; z += (P.hz > 1 ? 0.012 : 0.03) * k; }
      if (ek > 0 && !P.kon) { P.kon = true; nokta.set(P.hx, P.hy, P.hz); c.halka(0, 0, noktaHat, 0.22); this._toz(P.hx, P.hy + 0.01, P.hz, { n: 70, vy: 0.5, dagit: 0.7, yay: 0.28, bulut: 0.18 }); this.olay('parca', P.hz > 1 ? 1 : 0.5); }
      _q.setFromAxisAngle(_y, P.yaw * s); _q.multiply(_q2.setFromAxisAngle(_x, -Math.PI / 2 * s)).multiply(_q2.setFromAxisAngle(_z, P.don * s + eg));   // havada döner, masaya yatık iner
      for (const q of P.L) { if (q.i < 0) continue; const v = q.v, o = q.i * B; for (const j of [0, 4]) { _p.set(v[j] - P.c.x, v[j + 1] - P.c.y, (v[j + 2] - P.c.z) * (1 - s)).applyQuaternion(_q); D[o + j] = x + _p.x; D[o + j + 1] = y + _p.y; D[o + j + 2] = z + _p.z; _p.set(v[j + 8], v[j + 9], v[j + 10]).applyQuaternion(_q); D[o + j + 8] = _p.x; D[o + j + 9] = _p.y; D[o + j + 10] = _p.z; } D[o + 19] = v[19]; this._kutu(q.i); if (ek < 0 && Math.random() < dt * 5) { nokta.set(D[o], D[o + 1], D[o + 2]); c._tane(0, 0, noktaHat, 0, 0, 0.10, 0.02); } }
    }
    if (!canli) this.bitti = true;
  }
}

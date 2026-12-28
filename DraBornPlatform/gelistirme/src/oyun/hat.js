// Hat: oyun düzlemini (X ilerleme, Y yukarı; birim adam boyu) dünyadaki bir yola asar. Perde gibi: yol kıvrılır, düzlem yolun üstünde dik durur.
import * as THREE from 'three';
export class Hat {
  /** P: [[x,y,z],...] dünya yolu (m), y: Y=0'ın yüksekliği. u: adam boyu (m). taraf: normalin yönü (+1: ilerleme sağa akarken kamera izleyicide) */
  constructor(P, { u = 1, taraf = 1 } = {}) {
    this.P = P; this.u = u; this.taraf = taraf; const n = P.length, S = this.S = new Float64Array(n);   // S: yatay uzunluk (adam boyu)
    for (let i = 1; i < n; i++) S[i] = S[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][2] - P[i - 1][2]) / u;
    this.boy = S[n - 1];
    this.N = P.map((p, i) => { const a = P[Math.max(0, i - 1)], c = P[Math.min(n - 1, i + 1)], dx = c[0] - a[0], dz = c[2] - a[2], l = Math.hypot(dx, dz) || 1; return [-dz / l * taraf, dx / l * taraf]; });   // köşede ortalanmış yatay normal (x, z)
  }
  _ara(X) { const S = this.S, n = S.length; if (X <= 0) return 0; if (X >= this.boy) return n - 2; let a = 0, b = n - 1; while (b - a > 1) { const m = (a + b) >> 1; S[m] <= X ? a = m : b = m; } return a; }
  yer(X, Y, v = new THREE.Vector3()) { const i = this._ara(X), a = this.P[i], c = this.P[i + 1], t = (X - this.S[i]) / (this.S[i + 1] - this.S[i]); return v.set(a[0] + (c[0] - a[0]) * t, a[1] + (c[1] - a[1]) * t + Y * this.u, a[2] + (c[2] - a[2]) * t); }
  teget(X, v = new THREE.Vector3()) { const i = this._ara(X), a = this.P[i], c = this.P[i + 1], l = Math.hypot(c[0] - a[0], c[2] - a[2]) || 1; return v.set((c[0] - a[0]) / l, 0, (c[2] - a[2]) / l); }
  normal(X, v = new THREE.Vector3()) { const i = this._ara(X), t = Math.min(1, Math.max(0, (X - this.S[i]) / (this.S[i + 1] - this.S[i]))), a = this.N[i], c = this.N[i + 1]; v.set(a[0] + (c[0] - a[0]) * t, 0, a[1] + (c[1] - a[1]) * t); return v.normalize(); }
  /** Işının perdeyi kestiği en yakın yer: [X, Y] ya da null. yakin: aramanın odaklandığı X (varsa ona en yakın kesişim seçilir) */
  isin(ray, yakin = null) {
    const o = ray.origin, d = ray.direction, P = this.P, S = this.S, u = this.u, n = P.length; let en = Infinity, s = null;
    for (let i = 0; i < n - 1; i++) {
      const a = P[i], c = P[i + 1], ex = c[0] - a[0], ez = c[2] - a[2], det = d.x * -ez + d.z * ex; if (Math.abs(det) < 1e-9) continue;
      const wx = a[0] - o.x, wz = a[2] - o.z, k = (wx * -ez + wz * ex) / det, t = (d.x * wz - d.z * wx) / det; if (k <= 0) continue;
      const t0 = i === 0 ? -50 : -1e-6, t1 = i === n - 2 ? 50 : 1 + 1e-6; if (t < t0 || t > t1) continue;   // uçlarda perde uzar
      const X = S[i] + (S[i + 1] - S[i]) * t, y = o.y + d.y * k, Y = (y - (a[1] + (c[1] - a[1]) * Math.min(1, Math.max(0, t)))) / u, w = yakin === null ? k : Math.abs(X - yakin); if (w < en) { en = w; s = [X, Y]; }
    }
    return s;
  }
}

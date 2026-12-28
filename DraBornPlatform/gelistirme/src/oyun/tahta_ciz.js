// Tahtadaki çizim: adam gerçek tebeşir izi olarak (kendi küçük dokusunda), geride silik hayalet izi; oyuncunun çizgileri filmin birikim dokusunda.
import * as THREE from 'three';
import { Vuruslar } from '../nesne/tahta/vurus.js';
const N = 1408, TEK = 0.00046, BOY = N * TEK;                        // doku 65 santimlik bir pencere
export class TahtaAdam {
  constructor(b) {
    this.b = b; this.t = b.moduller.tahta; this.v = new Vuruslar(); this.bos = new THREE.Camera(); this.rt = new THREE.WebGLRenderTarget(N, N, { format: THREE.RGFormat, type: THREE.HalfFloatType, depthBuffer: false, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter, anisotropy: 4 });
    this.t.U.adm.value = this.rt.texture; this.pen = [0, 0, 1, 1]; this.izT = 0; this.kal = 0.0092;
  }
  /** cizgiler: oyun koordinatında çok parçalı çizgiler; hat: tahta hattı; bol: çizgi kaynamasının sayacı (saniyede 11) */
  ciz(cizgiler, hat, u, x0, y0, bol, iz = true, kop = 0) {
    const v = this.v, r = this.b.r; v.bosalt(); let mx = 0, my = 0, n = 0;
    for (const c of cizgiler) for (let i = 0; i < c.x.length; i += 3) { mx += c.x[i]; my += c.y[i]; n++; } if (!n) { this.gizle(); return; }
    const X = x0 + mx / n * u, Y = y0 + my / n * u, ox = Math.floor((X - BOY / 2) / TEK) * TEK, oy = Math.floor((Y - BOY / 2) / TEK) * TEK; this.pen[0] = ox; this.pen[1] = oy; this.pen[2] = ox + BOY; this.pen[3] = oy + BOY;
    let j = 0; for (const c of cizgiler) { const m = c.x.length; let s = 0; const toh = (j++ * 3.7 + bol * 5.13) % 47 + 3, kal = this.kal * (c.k ?? 1);
      for (let i = 1; i < m; i++) { const xa = x0 + c.x[i - 1] * u, ya = y0 + c.y[i - 1] * u, xb = x0 + c.x[i] * u, yb = y0 + c.y[i] * u, L = Math.hypot(xb - xa, yb - ya); if (L < 1e-6 || (c.p && (c.p[i] <= 0 || c.p[i - 1] <= 0))) continue; v.parca(xa, ya, xb, yb, v.n, v.n + 0.5, c.p ? c.p[i - 1] : 0.85, c.p ? c.p[i] : 0.85, kal, s, 1, toh, 0); s += L; } }
    r.setRenderTarget(this.rt); r.setClearColor(0, 0); r.clear(true, false, false); v.ciz(r, this.rt, this.bos, this.pen, TEK, 0, 1e9, null, 0, v.n);
    // silik iz: tebeşir animasyonunun silinmiş kareleri tahtada kalır (durduğu yerde üst üste binip leke olmaz)
    if (kop > 0) { v.ciz(r, this.t.rt, this.bos, this.t.PEN, this.t.tek, 0, 1e9, [0, kop, 0, kop * 0.5], 0, v.n); this.t.kirlet(); this.izT = bol; this.izX = X; this.izY = Y; }   // yüzeyden koparken silueti kadar toz bırakır
    if (iz && Math.abs(bol - this.izT) >= 2 && Math.hypot(X - (this.izX ?? 1e9), Y - this.izY) > 0.018) { this.izT = bol; this.izX = X; this.izY = Y; v.ciz(r, this.t.rt, this.bos, this.t.PEN, this.t.tek, 0, 1e9, [0, 0.026, 0, 0.0], 0, v.n); this.t.kirlet(); }
    r.setRenderTarget(null); const U = this.t.U; U.admP.value.set(ox, oy, 1 / BOY, 1 / BOY); U.admVar.value = 1;
  }
  gizle() { this.t.U.admVar.value = 0; }
}

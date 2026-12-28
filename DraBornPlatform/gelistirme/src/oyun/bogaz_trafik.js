// Köprüde hayat: adam geçtikçe arkasında lambalar yanar, iki şeritte arabalar akar. Oyuncunun çizgisi şehrin köprüsü olur.
// Bütün ışıklar tek örnekli ağda, tek çizim (suya yansımasıyla iki). Yerleri her kare işlemcide dolar; en çok birkaç yüz ışık.
import * as THREE from 'three';
import { DENIZ_Y } from '../cekirdek/dunya.js';
const { min, max, abs, floor, exp } = Math, KAP = 1200, ADIM = 0.08, yum = (a, b, x) => { const t = min(1, max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); }, hs = n => { const s = Math.sin(n * 12.9898) * 43758.5453; return s - floor(s); };
/** Uzunluklar adam boyu, süreler saniye */
export const TRAFIK = {
  gec: 0.30,                                            // ışıklar adamın bu kadar arkasında yanar
  lamba: 0.36, lambaY: 0.150,                           // lambaların arası ve tabliyeden yüksekliği
  ara: 0.40, hiz: [0.42, 0.50], boy: 0.080, enler: [0.075, -0.075],   // araç aralığı, iki şeridin hızı, araç boyu, şeritlerin yeri
  on: [1.0, 0.80, 0.48, 5.4], arka: [1.0, 0.075, 0.03, 5.4], sokak: [1.0, 0.60, 0.20, 3.2],   // renk ve parlaklık: far, stop, lamba
};
const _a = new THREE.Vector3(), _n = new THREE.Vector3();
export class Trafik {
  constructor(ortak, hat) {
    this.hat = hat; this.t = 0; this.on = -1e9; this.n = 0; const g = this.g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, -1, 0, 1, 1, 0, -1, 1, 0], 3));
    this.A = ['a0', 'a1'].map(ad => { const a = new THREE.InstancedBufferAttribute(new Float32Array(KAP * 4), 4); a.setUsage(THREE.DynamicDrawUsage); g.setAttribute(ad, a); return a; }); g.instanceCount = 0;
    this.m = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.CustomBlending, blendEquation: THREE.AddEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor, uniforms: { uAyna: ortak.uAyna, uGoz: ortak.uGoz, uPikselB: ortak.uPikselB },
      vertexShader: /* glsl */`in vec4 a0, a1; uniform float uAyna, uPikselB; uniform vec3 uGoz; out vec2 q; flat out vec3 c;
        void main(){ vec3 p = a0.xyz, g = uGoz - p; float uz = length(g), px = uz*uPikselB, w = max(a0.w, px*0.85), k = a0.w/w; g /= uz; vec3 s = normalize(cross(vec3(0.0, 1.0, 0.0), g)), y = cross(g, s); q = position.xy*3.4; c = a1.rgb*a1.w*k*mix(1.0, 0.55, step(0.5, uAyna))*smoothstep(60.0, 220.0, uz);
          p += (s*q.x + y*q.y)*w; if(uAyna > 0.5) p.y = ${(2 * DENIZ_Y).toFixed(1)} - p.y; gl_Position = projectionMatrix*viewMatrix*vec4(p, 1.0); }`,
      fragmentShader: /* glsl */`precision highp float; in vec2 q; flat in vec3 c; out vec4 o; void main(){ float r2 = dot(q, q), r = sqrt(r2); if(r > 3.4) discard; o = vec4(c*(exp(-r2*1.7) + 0.045*exp(-r*0.9)*(1.0 - smoothstep(2.2, 3.4, r))), 0.0); }` });
    this.o = new THREE.Mesh(g, this.m); this.o.frustumCulled = false; this.o.renderOrder = 33;
  }
  sifirla() { this.t = 0; this.on = -1e9; this.n = 0; this.g.instanceCount = 0; }
  _koy(X, Y, w, r, R, par) { if (this.n >= KAP || par <= 0.004) return; const h = this.hat, i = this.n++ * 4, [A, B] = this.A; h.yer(X, Y, _a); h.normal(min(h.boy, max(0, X)), _n); A.array[i] = _a.x + _n.x * w * h.u; A.array[i + 1] = _a.y; A.array[i + 2] = _a.z + _n.z * w * h.u; A.array[i + 3] = r; B.array[i] = R[0]; B.array[i + 1] = R[1]; B.array[i + 2] = R[2]; B.array[i + 3] = R[3] * par; }
  /** K: köprüler (KopruOrgusu.K); X: adamın yeri; taban: bastığı çizginin numarası */
  guncelle(dt, K, X, taban) {
    this.t += dt; this.n = 0; if (X != null && X > this.on) this.on = X; const T = TRAFIK, on = this.on - T.gec; if (taban !== undefined) { const k = K.get(taban); if (k) k.gecti = true; }
    for (const k of K.values()) {
      const n = k.X.length; if (!k.bitti || !k.gecti || n < 16) continue; const L = (n - 1) * ADIM, yon = k.yon || 1, yer = s => { const f = min(n - 1.001, max(0, s / ADIM)), i = floor(f), t = f - i; yer.X = k.X[i] + (k.X[i + 1] - k.X[i]) * t; yer.Y = k.Y[i] + (k.Y[i + 1] - k.Y[i]) * t; const dx = abs(k.X[i + 1] - k.X[i]) || 1e-3; yer.dik = abs(k.Y[i + 1] - k.Y[i]) / dx; }, yanik = x => { const d = on - x; return d <= 0 ? 0 : yum(0, 0.22, d) * (1 + 1.5 * exp(-d * 1.7)); };
      for (let s = T.lamba * 0.5; s < L; s += T.lamba) { yer(s); const a = yanik(yer.X); if (a) this._koy(yer.X, yer.Y + T.lambaY, -0.15, 0.86, T.sokak, a); }
      for (let e = 0; e < 2; e++) { const N = floor(L / T.ara), sg = (e ? -1 : 1) * yon, w = T.enler[e], hiz = T.hiz[e] * sg;
        for (let j = 0; j < N; j++) { let s = (j + 0.2 + 0.6 * hs(j * 7.1 + e * 31.7 + k.id * 3.3)) * T.ara + hiz * this.t; s = ((s % L) + L) % L; yer(s); const a = yanik(yer.X) * yum(0, 0.25, s) * yum(0, 0.25, L - s) * (1 - yum(1.1, 1.8, yer.dik)); if (!a) continue;
          yer(s + sg * T.boy * 0.5); this._koy(yer.X, yer.Y + 0.046, w, 1.02, T.on, a); yer(s - sg * T.boy * 0.5); this._koy(yer.X, yer.Y + 0.048, w, 0.90, T.arka, a); } }
    }
    this.g.instanceCount = this.n; if (this.n) for (const A of this.A) { A.clearUpdateRanges(); A.addUpdateRange(0, this.n * 4); A.needsUpdate = true; }
  }
  kapat() { this.o.removeFromParent(); this.g.dispose(); this.m.dispose(); }
}

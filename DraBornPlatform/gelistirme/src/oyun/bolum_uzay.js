// 5. bölüm: uzay. Tebeşir artık kendi kendine çiziyor; ışıklı çizgi kara deliğe gidiyor, adam üstünde duramıyor.
// Oyuncunun çizdiği her çizgi onu birkaç saniye tutar, sonra bükülür, uzar, kopar, yutulur. Tebeşir kırılınca sessizlik; adam olay ufkuna bir elle tutunur, uzay tahtaya döner.
//
// Oyun düzlemi: kara deliğin merkezinden geçen, hep kameraya bakan düzlem. Birim adam boyu; ekranda HS birim yükseklik görünür. Delik ekranda oyunun istediği yerde durur,
// adam yaklaştıkça (yol: 0..1) film zamanı T ilerler: galaksi büyür. Sonunda düzlem kendiliğinden tahtanın yüzüne oturur (1 birim = 0.20 m).
import * as THREE from 'three';
import { Z, kis, yum, yum5, kar } from '../cekirdek/plan.js';
import { titre, DURAK } from '../cekirdek/kamera.js';
import { MERKEZ } from '../cekirdek/desen.js';
import { TAHTA } from '../cekirdek/dunya.js';
import * as G from '../cekirdek/glsl.js';
import { sonKamera } from './bolum_son.js';
const V = (x, y, z) => new THREE.Vector3(x, y, z), RAD = Math.PI / 180, KAYMA = V(MERKEZ[0], MERKEZ[1], TAHTA.z);
export const HS = 8.9;                     // ekran yüksekliği (adam boyu); dönüşün sonunda 1.78 m = tahtada 0.20 m'lik adam
export const AYAR = {
  yol: 75, sabir: 52,  // sabir: çizgide beklerken de deliğin kaç saniyede geldiği; yolun boyu (adam boyu): hiç çizmeyen oyuncu yaklaşık yol/hiz saniyede yutulur
  hiz: [3.3, 5.4],    // kendi çizgisindeki hız, başta ve sonda (adam boyu / sn)
  kacis: 3.1,         // oyuncunun çizgisinde kaçış hızı
  boya: 52,           // tebeşirin ömrü: çizilen adam boyu
  kendiBoya: 110,     // çizginin kendisi tebeşiri kaç saniyede bitirir
  dayan: 1.15,        // oyuncunun çizgisi bükülmeden önce (sn)
  cek: 1.0,           // çekimin gücü
  kop: 2.5,           // kaç kat uzayınca kopar
  tutunma: 3.4, donus: 1.0,   // olay ufkunda asılı kalma (sn), dönüşün hızı (film saniyesi / sn)
  los: -0.55,         // diskin parlaklığı (log2): beyaz adam okunsun
};
// T: film zamanı, D: deliğe uzaklık, el: diskin üstünden yükseklik (derece), az, rl: eğiklik, fov
const K = [
  { y: -0.25, T: 104.1, D: 26, el: 36, az: -62, rl: 2, fov: 48 }, { y: 0, T: 107.4, D: 13.5, el: 44, az: -38, rl: 6, fov: 43 }, { y: 0.34, T: 109.9, D: 6.6, el: 34, az: -20, rl: 8, fov: 41 },
  { y: 0.68, T: 112.6, D: 3.1, el: 20, az: -7, rl: 8, fov: 40 }, { y: 1, T: 115.5, D: 1.78, el: 10, az: 0, rl: 6, fov: 40 },
];
for (const k of K) k.lD = Math.log(k.D);
const ara = (ad, y) => { let i = 0; while (i < K.length - 2 && K[i + 1].y <= y) i++; const A = K[i], B = K[i + 1], P = K[Math.max(0, i - 1)], S = K[Math.min(K.length - 1, i + 2)], h = B.y - A.y, u = kis((y - A.y) / h), eg = (a, b, c) => c.y > a.y ? (c[ad] - a[ad]) / (c.y - a.y) : 0, m0 = i ? eg(P, A, B) : eg(A, A, B), m1 = eg(A, B, S), u2 = u * u, u3 = u2 * u; return (2 * u3 - 3 * u2 + 1) * A[ad] + (u3 - 2 * u2 + u) * m0 * h + (3 * u2 - 2 * u3) * B[ad] + (u3 - u2) * m1 * h; };
/** Yol payı (0..1) -> film zamanı */
export const yolT = y => ara('T', y);

/** Kameraya bakan oyun düzlemi. Hat ile aynı arayüz; koordinatlar b.uzay sahnesinde (kökeni kara delik). dunya: true ise b.sahne koordinatı. */
export class UzayHat {
  constructor() { this.u = 0.2; this.boy = 1e6; this.sag = V(1, 0, 0); this.yuk = V(0, 1, 0); this.on = V(0, 0, 1); this.H = [0, 0]; this.M = new THREE.Matrix4(); this.kay = V(0, 0, 0); this._d = V(0, 0, 0); }
  kur(q, s, Hx, Hy) { this.sag.set(1, 0, 0).applyQuaternion(q); this.yuk.set(0, 1, 0).applyQuaternion(q); this.on.set(0, 0, 1).applyQuaternion(q); this.u = s; this.H[0] = Hx; this.H[1] = Hy; const a = this.sag, b = this.yuk, c = this.on, e = this.yer(0, 0, this._d); this.M.set(a.x * s, b.x * s, c.x * s, e.x, a.y * s, b.y * s, c.y * s, e.y, a.z * s, b.z * s, c.z * s, e.z, 0, 0, 0, 1); }
  yer(X, Y, v = V(0, 0, 0)) { return v.copy(this.kay).addScaledVector(this.sag, (X - this.H[0]) * this.u).addScaledVector(this.yuk, (Y - this.H[1]) * this.u); }
  teget(X, v = V(0, 0, 0)) { return v.copy(this.sag); }
  normal(X, v = V(0, 0, 0)) { return v.copy(this.on); }
  isin(ray) { const d = ray.direction.dot(this.on); if (Math.abs(d) < 1e-6) return null; const k = (this.kay.dot(this.on) - ray.origin.dot(this.on)) / d; if (k < 0) return null; const p = this._d.copy(ray.direction).multiplyScalar(k).add(ray.origin).sub(this.kay); return [p.dot(this.sag) / this.u + this.H[0], p.dot(this.yuk) / this.u + this.H[1]]; }
}

/** Oyun düzlemindeki tebeşir çizgileri: tek ağ, her kare yeniden yazılır (bellek ayırmaz). sahneler: aynı ağ ikisine birden konur (uzay ve dünya; dönüşte adam ikisinde de aynı yerdedir) */
export class Serit {
  constructor(sahneler, { nokta = 6000, sira = 14 } = {}) {
    const n = this.kap = nokta, g = this.g = new THREE.BufferGeometry(); this.P = new Float32Array(n * 6); this.A = new Float32Array(n * 8); this.n = 0; this.ni = 0; const I = this.I = new Uint32Array(n * 6);
    this.pa = new THREE.BufferAttribute(this.P, 3).setUsage(THREE.DynamicDrawUsage); this.aa = new THREE.BufferAttribute(this.A, 4).setUsage(THREE.DynamicDrawUsage); this.ia = new THREE.BufferAttribute(I, 1).setUsage(THREE.DynamicDrawUsage); g.setAttribute('position', this.pa); g.setAttribute('a', this.aa); g.setIndex(this.ia);
    this.U = { isik: { value: 1.0 }, renk: { value: V(0.95, 0.96, 0.91) }, golge: { value: 0.70 }, gor: { value: 1 } };
    // a: x yan (-1..1, genişletilmiş), y boyuna (genişlik birimi), z ışıma, w örtme
    this.m = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, uniforms: this.U, transparent: true, depthTest: false, depthWrite: false, side: THREE.DoubleSide, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
      vertexShader: `in vec4 a; out vec4 q; out vec2 m; void main(){ q = a; m = position.xy; gl_Position = projectionMatrix*modelViewMatrix*vec4(position, 1.0); }`,
      fragmentShader: `precision highp float; precision highp int; in vec4 q; in vec2 m; out vec4 o; uniform float isik, golge, gor; uniform vec3 renk; ${G.gurultu}
      void main(){ if(q.z < 0.0){ float e = 1.0 - q.x*q.x; o = vec4(0.0, 0.0, 0.0, -q.z*e*e*q.w*gor); return; }      // yalnız gölge: adamın arkasındaki koyuluk
        float y = abs(q.x)*${GEN.toFixed(1)}, px = fwidth(q.x)*${GEN.toFixed(1)}, K = smoothstep(0.45, 0.10, px), s = q.y*0.5;      // y: 1 = çizginin kenarı
        float kn = 1.0 + K*0.34*(dg2(vec2(s*2.1, sign(q.x)*7.0)) - 0.5) + K*0.22*(dg2(vec2(s*6.3, sign(q.x)*3.0)) - 0.5), t = 0.45*dg2(vec2(s*7.0, q.x*14.0)) + 0.35*dg2(vec2(s*17.0, q.x*31.0)) + 0.20*dg2(vec2(s*1.7, q.x*4.0));
        float ort = smoothstep(kn + max(px, 0.10), kn - max(px, 0.10), y)*mix(1.0, smoothstep(0.16, 0.44, t + 0.22*(1.0 - y*y)), 0.85*K)*q.w;
        float hal = exp(-y*y*0.55)*q.z*0.55*q.w, gol = golge*smoothstep(${GEN.toFixed(1)}, 0.8, y)*q.w; vec3 c = renk*isik*(0.86 + 0.28*t);
        o = vec4(c*(1.0 + 1.6*q.z)*ort + vec3(1.0, 0.97, 0.88)*hal*isik, 1.0 - (1.0 - ort)*(1.0 - gol))*gor; }` });
    this.o = sahneler.map(s => { const o = new THREE.Mesh(g, this.m); o.frustumCulled = false; o.matrixAutoUpdate = false; o.renderOrder = sira; s.add(o); return o; });
  }
  basla() { this.n = 0; this.ni = 0; }
  /** x, y: oyun koordinatı; p: basınç; k: kalınlık çarpanı; ek: { yut (1 olan nokta çizilmez), isi (ışıma 0..1), gor } */
  ekle(x, y, p, k = 1, n = x.length, { yut = null, kop = null, isi = 0, gor = 1, i0 = 0 } = {}) {
    let L = 0, once = false; const P = this.P, A = this.A;
    for (let i = i0; i < n; i++) {
      if (this.n >= this.kap - 1) return; if (yut && yut[i]) { once = false; continue; }
      const a = i > i0 && !(yut && yut[i - 1]) && !(kop && kop[i - 1]) ? i - 1 : i, c = i < n - 1 && !(yut && yut[i + 1]) && !(kop && kop[i]) ? i + 1 : i; let tx = x[c] - x[a], ty = y[c] - y[a], l = Math.hypot(tx, ty) || 1; tx /= l; ty /= l;
      const w = KALIN * 0.5 * k * (0.62 + 0.45 * (p ? p[i] : 0.8)) * GEN, j = this.n++, o = j * 6, q = j * 8; if (i > i0) L += Math.hypot(x[i] - x[i - 1], y[i] - y[i - 1]) / (KALIN * k);
      P[o] = x[i] - ty * w; P[o + 1] = y[i] + tx * w; P[o + 2] = 0; P[o + 3] = x[i] + ty * w; P[o + 4] = y[i] - tx * w; P[o + 5] = 0; const uc = (i === a || i === c) ? 0 : 1, g = gor * (typeof isi === 'number' ? 1 : 1), z = typeof isi === 'number' ? isi : isi[i];
      A[q] = -1; A[q + 1] = A[q + 5] = L; A[q + 2] = A[q + 6] = z; A[q + 3] = A[q + 7] = g * (uc ? 1 : 0.85); A[q + 4] = 1;
      if (once && !(kop && kop[i - 1])) { const v = j * 2, I = this.I, m = this.ni; I[m] = v - 2; I[m + 1] = v - 1; I[m + 2] = v; I[m + 3] = v; I[m + 4] = v - 1; I[m + 5] = v + 1; this.ni += 6; } once = true;
    }
  }
  bitir(hat) { const f = (a, n) => { a.clearUpdateRanges(); a.addUpdateRange(0, n); a.needsUpdate = true; }; f(this.pa, this.n * 6); f(this.aa, this.n * 8); f(this.ia, this.ni); this.g.setDrawRange(0, this.ni); this.o.forEach((o, i) => { o.matrix.copy(hat.M); if (i === 1 && hat.M2) o.matrix.copy(hat.M2); else if (i === 1) { o.matrix.elements[12] += KAYMA.x; o.matrix.elements[13] += KAYMA.y; o.matrix.elements[14] += KAYMA.z + 0.001; } o.matrixWorld.copy(o.matrix); }); }
  gorun(a) { this.o.forEach(o => { o.visible = a; }); }
  kapat() { for (const o of this.o) o.removeFromParent(); this.g.dispose(); this.m.dispose(); }
}
const GEN = 3.2, KALIN = 0.052;             // ağın çizgiye oranı (yanlarda koyu hale ve ışıma payı), çizgi kalınlığı (adam boyu)

const ADIM = 0.13, KAP = 420;               // çizgi noktalarının arası, bir çizgideki en çok nokta
const yeniCizgi = () => ({ x: new Float32Array(KAP), y: new Float32Array(KAP), p: new Float32Array(KAP), vx: new Float32Array(KAP), vy: new Float32Array(KAP), yut: new Uint8Array(KAP), kop: new Uint8Array(KAP), r: new Float32Array(KAP), n: 0, t0: 0, aktif: false, bitti: false, gor: 1 });

export function bolumUzay(o = {}) {
  const b = o.b, olay = o.olay || (() => {}), hat = new UzayHat(), adam = { X: 0, Y: 0, vx: 0, vy: 0, egim: 0, durum: 'kos', yon: 1, bak: [5, 0], tut: null, uza: 0, gor: 1 };
  const S = { evre: 'giris', t: 0, te: 0, yol: 0, T: 104.1, kalem: 1, cam: [0, 0], H: [4, 1], rh: 0.3, W: HS * 16 / 9, HSe: HS, oran: 16 / 9, uzay: 0, sar: 0, taban: 0, tutan: -1, ofs: 0, yer: 0 };
  const kendi = { x: new Float32Array(1200), y: new Float32Array(1200), p: new Float32Array(1200).fill(0.95), isi: new Float32Array(1200), n: 0 }, L = Array.from({ length: 12 }, yeniCizgi); let ciz = null, serit = null;
  const parca = [{ p: V(0, 0, 0), a: V(0, 1, 0), L: 0.1, r: 0.01, gor: 0 }, { p: V(0, 0, 0), a: V(0, 1, 0), L: 0.1, r: 0.01, gor: 0 }], kirik = [0, 0].map(() => ({ X: 0, Y: 0, vx: 0, vy: 0, a: 0, w: 0, b: 0.4 })), _a = V(0, 0, 0), _k = { p: V(0, 0, 0), q: new THREE.Quaternion(), fov: 40, poz: 0.6 }, _q1 = new THREE.Quaternion(), M4 = new THREE.Matrix4();

  const UZ = 200, _g = { p: V(0, 0, 0), h: V(0, 0, 0), y: V(0, 1, 0), bir: V(1, 1, 1), D: new THREE.Matrix4(), U: new THREE.Matrix4(), S: new THREE.Matrix4(), M: new THREE.Matrix4() };
  /** Sürükleme alanı: oyun düzleminde (X, Y) noktasındaki ivme [ax, ay] (adam boyu / sn2). Deliğe doğru, hafifçe dönerek; uzakta zayıf, ufukta güçlü. */
  const _al = [0, 0]; function alan(X, Y, c = _al) { const dx = S.H[0] - X, dy = S.H[1] - Y, r = Math.hypot(dx, dy) || 1e-3, g = AYAR.cek * 26 / (1.8 + Math.max(0, r - S.rh * 0.6)), k = 0.34 * Math.min(1, 3 / r); c[0] = (dx / r + dy / r * k) * g; c[1] = (dy / r - dx / r * k) * g; return c; }
  /** Çizginin noktalarını deliğe akıtır (yerinde). ek.guc: 0..1 çekimin çizgiye geçen payı; ek.yut / ek.kop: yutulan nokta, kopan parça; ek.p uzayan yerde incelir. Yutulan nokta sayısını döndürür. */
  const _c = [0, 0]; function cizgiBuk(x, y, n, dt, ek = {}) {
    const { guc = 1, yut = null, kop = null, p = null, r0 = null, vx = null, vy = null, uc = 0 } = ek; let yutulan = 0;
    for (let i = 0; i < n; i++) {
      if (yut && yut[i]) { yutulan++; continue; } alan(x[i], y[i], _c); const u = n > 1 ? i / (n - 1) : 0, tut = uc > 0 ? 1 - 0.72 * u : uc < 0 ? 1 - 0.72 * (1 - u) : 1, g = guc * tut;       // uzak uç dayanır: çizgi yay gibi gerilir
      const d = Math.hypot(S.H[0] - x[i], S.H[1] - y[i]), h = g * (0.35 + 3.0 / (0.5 + Math.max(0, d - S.rh))) * 0.13, k = 1 - Math.exp(-dt * 5); let ax = _c[0] * h, ay = _c[1] * h;
      if (vx) { vx[i] += (ax - vx[i]) * k; vy[i] += (ay - vy[i]) * k; ax = vx[i]; ay = vy[i]; } x[i] += ax * dt; y[i] += ay * dt;
      if (yut && Math.hypot(S.H[0] - x[i], S.H[1] - y[i]) < S.rh * 0.96) { yut[i] = 1; yutulan++; }
    }
    if (kop && r0) for (let i = 0; i < n - 1; i++) { if (kop[i] || yut && (yut[i] || yut[i + 1])) continue; const l = Math.hypot(x[i + 1] - x[i], y[i + 1] - y[i]), e = l / r0[i]; if (p) p[i] = Math.max(0.12, Math.min(p[i], 1.05 / Math.sqrt(Math.max(1, e)))); if (e > AYAR.kop * (0.8 + 0.4 * Math.abs(Math.sin(i * 12.9 + r0[i] * 99)))) { kop[i] = 1; kirinti(x[i], y[i], 4); } else if (e > 1.35 && Math.random() < dt * 1.6) kirinti(x[i], y[i], 1, 0.2); }
    return yutulan;
  }

  // ---- kırıntılar: gerilen ve kopan çizgiden ayrılan toz, deliğe iplik iplik akar
  const KN = 260, kr = { X: new Float32Array(KN), Y: new Float32Array(KN), vx: new Float32Array(KN), vy: new Float32Array(KN), o: new Float32Array(KN), b: new Float32Array(KN), i: 0 }, kx = new Float32Array(2), ky = new Float32Array(2), kp = new Float32Array([0.35, 0.9]);
  function kirinti(X, Y, n, hiz = 0.6) { for (let j = 0; j < n; j++) { const i = kr.i = (kr.i + 1) % KN, a = Math.random() * 6.283, v = hiz * (0.2 + Math.random()); kr.X[i] = X + (Math.random() - 0.5) * 0.08; kr.Y[i] = Y + (Math.random() - 0.5) * 0.08; kr.vx[i] = Math.cos(a) * v; kr.vy[i] = Math.sin(a) * v; kr.o[i] = 2.6; kr.b[i] = 0.18 + 0.42 * Math.pow(Math.random(), 2); } }
  function kirintiSur(dt) { for (let i = 0; i < KN; i++) { if (kr.o[i] <= 0) continue; kr.o[i] -= dt; const a = alan(kr.X[i], kr.Y[i]), k = 2.2 + 2.4 * kr.b[i], s = Math.exp(-dt * 1.7); kr.vx[i] = (kr.vx[i] + a[0] * k * dt) * s; kr.vy[i] = (kr.vy[i] + a[1] * k * dt) * s; kr.X[i] += kr.vx[i] * dt; kr.Y[i] += kr.vy[i] * dt; if (Math.hypot(S.H[0] - kr.X[i], S.H[1] - kr.Y[i]) < S.rh * 0.97) kr.o[i] = 0; } }

  // ---- kendi kendine uzayan çizgi
  const dalga = X => { const a = Math.min(1, X / 6), w = kar(1, 0.45, S.yol); return a * w * (0.95 * Math.sin(X * 0.21 + 0.4) + 0.42 * Math.sin(X * 0.47 + 1.9)) - 0.39 * a + S.taban; };
  const uc = { X: -4, Y: 0 };
  /** Kendi çizginin ucu: t saniyede nerede olacağı (hiç dokunulmazsa). Yalnız bilgi; gerçek uç: bolum.uc */
  const kendiCizgi = t => { const X = -4 + t * kar(AYAR.hiz[0], AYAR.hiz[1], kis(t / 15)); return [X, dalga(X)]; };
  function ucSur(dt) {
    if (S.tutan >= 0) { const once = S.taban, zy = zeminY(adam.X); S.taban += (zy === null ? 0 : adam.Y - 2.0 - zy) * (1 - Math.exp(-dt * 0.8)); const f = S.taban - once; for (let i = Math.max(0, kendi.n - 260); i < kendi.n; i++) kendi.y[i] += f; uc.Y += f; }      // adam yükselirse çizgi alttan peşinden gelir
    if (S.evre !== 'kos' && S.evre !== 'giris') return; const on = Math.min(5.0, S.W * 0.34), hedef = Math.min(adam.X + on, S.H[0] - S.rh * 0.8), kos = Math.max(0, adam.vx) * (S.tutan < 0 ? 1 : 0), EN = ADIM * 60, v = kis(kos + (hedef - uc.X - (uc.k || 0)) * 3 - Math.max(0, EN - kos), 0, EN), X1 = uc.X + (uc.k || 0) + v * dt;   // artan yol (uc.k) saklanır: 120 karede adım ADIM'ı doldurmuyor, çizgi hiç uzamıyordu
    while (uc.X + ADIM < X1) { uc.X += ADIM; const m = S.H[0] - S.rh - uc.X, w = yum(3.2, 0.2, m), hy = dalga(uc.X); uc.Y += kis((kar(hy, S.H[1], w) - uc.Y) * 0.10 + (dalga(uc.X) - dalga(uc.X - ADIM)) * (1 - w), -0.95 * ADIM, 0.95 * ADIM); if (kendi.n >= 1200) { const k = 400; kendi.x.copyWithin(0, k); kendi.y.copyWithin(0, k); kendi.n -= k; } kendi.x[kendi.n] = uc.X; kendi.y[kendi.n] = uc.Y; kendi.n++; }
    uc.k = kis(X1 - uc.X, 0, ADIM);
  }
  const zeminY = X => { const n = kendi.n; if (!n || X < kendi.x[0] || X > kendi.x[n - 1]) return null; let a = 0, c = n - 1; while (c - a > 1) { const m = (a + c) >> 1; kendi.x[m] <= X ? a = m : c = m; } const u = (X - kendi.x[a]) / Math.max(1e-5, kendi.x[c] - kendi.x[a]); S.yer = a; return kendi.y[a] + (kendi.y[c] - kendi.y[a]) * u; };

  // ---- oyuncunun çizgisi
  function noktaEkle(c, X, Y, p) { if (c.n >= KAP) return; const i = c.n++; c.x[i] = X; c.y[i] = Y; c.p[i] = p; c.vx[i] = c.vy[i] = 0; c.yut[i] = c.kop[i] = 0; if (i) c.r[i - 1] = Math.max(0.02, Math.hypot(X - c.x[i - 1], Y - c.y[i - 1])); }
  function bas(X, Y, p = 0.8) { if (S.evre !== 'kos' && S.evre !== 'giris' || S.kalem <= 0) return false; ciz = L.find(c => !c.aktif) || L.reduce((a, c) => c.t0 < a.t0 ? c : a); Object.assign(ciz, { n: 0, t0: S.t, aktif: true, bitti: false, gor: 1, ulas: 0, panik: false }); S.cizdi = true; if (S.tutan === L.indexOf(ciz)) S.tutan = -1; noktaEkle(ciz, X, Y, p); return true; }
  function surukle(X, Y, p = 0.8) {
    if (!ciz) return; let i = ciz.n - 1, dx = X - ciz.x[i], dy = Y - ciz.y[i], l = Math.hypot(dx, dy); if (l < ADIM) return; const n = Math.min(60, Math.floor(l / ADIM)), x0 = ciz.x[i], y0 = ciz.y[i];
    for (let j = 1; j <= n && S.kalem > 0; j++) { noktaEkle(ciz, x0 + dx * j / n, y0 + dy * j / n, p); S.kalem -= l / n / AYAR.boya; } if (S.kalem <= 0) kirildi();
  }
  function birak() { if (ciz) { ciz.bitti = true; if (ciz.n < 3) ciz.aktif = false; } ciz = null; }
  function kirildi() { if (S.evre !== 'kos' && S.evre !== 'giris') return; const X = ciz ? ciz.x[ciz.n - 1] : Math.min(adam.X + 1.0, S.H[0] - S.rh * 0.6), Y = ciz ? ciz.y[ciz.n - 1] : adam.Y + 1.5; birak(); S.kalem = 0; kirik.forEach((k, i) => Object.assign(k, { X: X + (i ? 0.30 : -0.30), Y: Y + 0.10 + i * 0.1, vx: i ? 1.1 : -0.9, vy: i ? 1.5 : 1.0, a: 0.5 + i * 0.7, w: i ? 5 : -4, b: i ? 0.42 : 0.55 })); evreGec('kirik'); S.sars = 1.5; S.kirT = 0; kirinti(X, Y, 130, 3.0); olay('tebesir_kirildi', {}); olay('sessizlik', { siddet: 5.2 }); o.ses?.gerilim?.(0); o.ses?.cizBitti?.(); o.oyun?.adam?.jest?.('panik'); }
  const evreGec = e => { S.evre = e; S.te = 0; olay('evre', { bolum: 'uzay', evre: e }); };

  // ---- adam
  const birakil = () => { if (S.tutan >= 0) { olay('cizgi_koptu', { i: S.tutan }); S.tutan = -1; if (S.evre === 'kos') { S.sars = 0.8; kirinti(adam.X, adam.Y, 34, 2.0); } } S.zemin = null; };
  function adamKos(dt) {
    const onceX = adam.X;
    if (S.tutan >= 0) { // oyuncunun çizgisinde: delikten uzak uca doğru kaçar, uçta bekler
      const c = L[S.tutan], n = c.n; const i = Math.min(n - 2, Math.floor(S.s)), kopuk = i < 0 || c.yut[i] || c.yut[i + 1] || c.kop[i]; if (!c.aktif || kopuk) { adam.vx = 1.2; adam.vy = 0.4; birakil(); }
      else {
        const f = S.s - i, tx = c.x[i + 1] - c.x[i], ty = c.y[i + 1] - c.y[i], l = Math.hypot(tx, ty) || 1e-3, dik = Math.abs(ty) / l, v = AYAR.kacis * (dik > 0.75 ? 0.62 : 1), son = S.dir > 0 ? n - 1 : 0, uctaMi = Math.abs(S.s - son) < 0.02;
        if (!uctaMi) { S.s = kis(S.s + S.dir * v * dt / l, 0, n - 1.001); } const j = Math.min(n - 2, Math.floor(S.s)), g = S.s - j; let X = c.x[j] + (c.x[j + 1] - c.x[j]) * g, Y = c.y[j] + (c.y[j + 1] - c.y[j]) * g;
        S.ofs *= Math.exp(-dt * 11); adam.vx = (X - adam.X) / Math.max(dt, 1e-3); adam.vy = (Y + S.ofs - adam.Y) / Math.max(dt, 1e-3); adam.X = X; adam.Y = Y + S.ofs; adam.egim = Math.atan2(ty, tx) * (Math.abs(tx) / l > 0.2 ? 1 : 0); if (adam.egim > 1.57) adam.egim -= Math.PI; else if (adam.egim < -1.57) adam.egim += Math.PI;
        adam.yon = S.dir * Math.sign(tx) || 1; adam.durum = uctaMi || (c.bitti === false && Math.abs(S.s - son) < 0.4) ? 'dur' : 'kos'; if (adam.durum === 'dur') adam.yon = 1; void f;
      }
    } else {
      const zy = zeminY(adam.X), v = kar(AYAR.hiz[0], AYAR.hiz[1], S.yol);
      if (S.zemin && zy !== null) { const n = S.yer, eg = Math.atan2(kendi.y[n + 1] - kendi.y[n], kendi.x[n + 1] - kendi.x[n]); adam.vx += (v * (1 - 0.35 * Math.sin(eg)) - adam.vx) * (1 - Math.exp(-dt * 3.2)); adam.X += adam.vx * Math.cos(eg) * dt; const y2 = zeminY(adam.X); adam.vy = 0; if (y2 !== null) adam.Y = y2; adam.egim += (eg - adam.egim) * Math.min(1, dt * 12); adam.durum = eg < -0.16 ? 'kay' : 'kos'; adam.yon = 1; }
      else { const a = alan(adam.X, adam.Y + 0.5); adam.vx += a[0] * 0.55 * dt; adam.vy += (a[1] * 0.3 - 7.5) * dt; adam.vx *= Math.exp(-dt * 0.5); adam.X += adam.vx * dt; adam.Y += adam.vy * dt; adam.durum = 'hava'; const y2 = zeminY(adam.X); if (y2 !== null && adam.Y <= y2) { if (adam.vy < 0) { adam.Y = y2; S.zemin = true; adam.vy = 0; olay('indi', {}); } } if (y2 === null && adam.Y < S.cam[1] - 6) adam.vy = Math.max(adam.vy, 2); }
      // oyuncunun bir çizgisi gövdenin içinden mi geçiyor? tutun
      for (let k = 0; k < L.length; k++) { const c = L[k]; if (!c.aktif || c.n < 3 || S.t - (c.birakti || -9) < 0.5) continue; const xs = Math.min(onceX, adam.X) - 0.16, xb = Math.max(onceX, adam.X) + 0.16; let en = -1, ey = 0;
        for (let i = 0; i < c.n - 1; i++) { if (c.yut[i] || c.kop[i] || c.yut[i + 1]) continue; const x0 = Math.min(c.x[i], c.x[i + 1]), x1 = Math.max(c.x[i], c.x[i + 1]); if (x1 < xs || x0 > xb) continue; const y = (c.y[i] + c.y[i + 1]) / 2 - adam.Y; if (y > -0.25 && y < 1.15 && (en < 0 || y > ey)) { en = i; ey = y; } }
        if (en >= 0) { const d0 = Math.hypot(c.x[0] - S.H[0], c.y[0] - S.H[1]), d1 = Math.hypot(c.x[c.n - 1] - S.H[0], c.y[c.n - 1] - S.H[1]); S.dir = d1 >= d0 ? 1 : -1; const kal = S.dir > 0 ? c.n - 1 - en : en; if (kal < 3 && c.bitti) continue; S.tutan = k; S.s = en + 0.5; S.ofs = adam.Y - (c.y[en] + c.y[en + 1]) / 2; S.zemin = null; c.ulas = S.t; olay('tutundu', { i: k }); break; } }
    }
    const dX = adam.X - onceX, dY = dX / AYAR.yol * (dX < 0 ? 0.35 : 1) + dt / AYAR.sabir; S.yol = kis(S.yol + (S.evre === 'giris' ? 0 : dY), 0, 1.001);
  }
  const askida = [0, 0]; const askiYeri = () => { const a = 112 * RAD, r = S.rh * 0.985; askida[0] = S.H[0] + r * Math.cos(a); askida[1] = S.H[1] + r * Math.sin(a); return askida; };

  function guncelle(dt, k = {}) {
    dt = Math.max(0, Math.min(dt, 0.05)); if (k.oran && k.oran !== S.oran) { S.oran = k.oran; } const oran = S.oran; S.sars = Math.max(0, S.sars - dt * (0.6 + 1.6 * S.sars)); if (S.evre === 'kirik') { S.kirT += dt; dt *= kar(0.16, 1, yum(0.45, 1.5, S.kirT)); } S.sus = S.evre === 'kirik' ? yum(0, 0.10, S.kirT) * (1 - yum(1.5, 3.8, S.kirT)) : 0;      // tebeşir kırılınca zaman ağırlaşır
     S.HSe = Math.max(HS, 7.2 / oran); S.W = S.HSe * oran; S.t += dt; S.te += dt; const e = S.evre, kos = e === 'kos' || e === 'giris';
    // film zamanı
    if (e === 'giris') { S.T = kar(104.1, yolT(0), yum(0, 3.0, S.te)); if (S.te >= 3.0) evreGec('kos'); }
    else if (e === 'kos' || e === 'kirik') S.T = Math.max(S.T - dt * 0.5, yolT(kis(S.yol)));
    else if (e === 'tutun') S.T = kar(S.T0, Z('donus', 0), yum(0.4, AYAR.tutunma, S.te));
    else if (e === 'donus') S.T = Math.min(Z('donus', 7.62), S.T + dt * AYAR.donus * 1.3);
    // kendi çizgisi, çizgiler, adam
    if (kos) { S.kalem -= dt / AYAR.kendiBoya; if (S.kalem <= 0) kirildi(); }
    ucSur(dt); if (b && !S.temiz && S.uzay > 0.995 && kos) { S.temiz = true; b.elIz = []; b.elSurum++; b.elSildi = true; }
    for (const c of L) { if (!c.aktif) continue; const yas = S.t - (c.ulas || c.t0 + 1.4) - AYAR.dayan, sessiz = e === 'kirik' ? 1.6 : 0, g = Math.max(sessiz, yas > 0 ? Math.min(16, yas * yas * 2.2 + yas * 0.5) : 0); if (g > 0) { const d0 = Math.hypot(c.x[0] - S.H[0], c.y[0] - S.H[1]), d1 = Math.hypot(c.x[c.n - 1] - S.H[0], c.y[c.n - 1] - S.H[1]); const y = cizgiBuk(c.x, c.y, c.n, dt, { guc: g, yut: c.yut, kop: c.kop, p: c.p, r0: c.r, vx: c.vx, vy: c.vy, uc: d1 > d0 ? 1 : -1 }); if (y >= c.n) { c.aktif = false; olay('cizgi_yutuldu', {}); } if (c.ulas && c.aktif) { const A = 0.040 * Math.min(1, yas), w0 = Math.sin((S.t - dt) * 78), w1 = Math.sin(S.t * 78); for (let i = 0; i < c.n; i++) c.y[i] += A * (w1 - w0) * Math.sin(i * 0.55); if (!c.panik && yas > 0.5 && L[S.tutan] === c) { c.panik = true; o.oyun?.adam?.jest?.('panik', 2.2); } } } if (yas > 9) c.aktif = false; }
    kirintiSur(dt); if (kos && !ciz && Math.random() < dt * 9) kirinti(uc.X, uc.Y, 1, 0.5);
    if (kos) { adamKos(dt); if (S.evre === 'kos') o.ses?.gerilim?.(Math.round(kis(0.15 + 0.85 * S.yol) * 20) / 20); if (S.yol > 0.42 && !S.ugultu) { S.ugultu = true; olay('delik', {}); } if (S.yol >= 1) { if (o.yutma === false) kirildi(); else { evreGec('yutuldu'); o.oldur?.('delik'); olay('yutuldu', {}); } } }
    else if (e === 'kirik') { // tebeşir yok: kendi çizgisi de çözülür, adam boşlukta deliğe süzülür
      if (kendi.n) { const i0 = Math.max(0, kendi.n - 160); if (!S.kv) S.kv = { vx: new Float32Array(1200), vy: new Float32Array(1200), yut: new Uint8Array(1200) }; cizgiBuk(kendi.x.subarray(i0, kendi.n), kendi.y.subarray(i0, kendi.n), kendi.n - i0, dt, { guc: Math.min(2.4, S.te * 1.1), yut: S.kv.yut, vx: S.kv.vx, vy: S.kv.vy }); kendi.i0 = i0; }
      if (S.tutan >= 0) birakil(); if (!S.y0) { S.y0 = [S.yol, adam.X - S.H[0], adam.Y - S.H[1]]; } const u = yum5(0, 4.2, S.te); S.yol = kar(S.y0[0], 1, yum(0, 3.8, S.te)); adam.durum = 'hava'; adam.egim += dt * 0.9 * (1 - u);
      const a = askiYeri(), ex = a[0] - S.H[0], ey = a[1] - S.H[1] - 1.0, yay = Math.sin(Math.PI * u) * 0.9; adam.X = S.H[0] + kar(S.y0[1], ex, u); adam.Y = S.H[1] + kar(S.y0[2], ey, u) + yay; if (u > 0.55) adam.egim = Math.atan2(Math.sin(adam.egim), Math.cos(adam.egim)) * Math.exp(-dt * 5); if (S.te >= 4.2) { S.T0 = S.T; evreGec('tutun'); olay('tutunuyor', {}); }
    }
    if (e === 'tutun' || e === 'donus') { const a = askiYeri(); (adam.tut ||= [0, 0])[0] = a[0]; adam.tut[1] = a[1]; adam.X = a[0]; adam.Y = a[1] - 1.0; adam.egim = 0; adam.durum = 'tutun'; adam.yon = 1; adam.vx = adam.vy = 0; if (e === 'tutun' && S.te >= AYAR.tutunma) { evreGec('donus'); olay('donus', {}); } if (e === 'donus' && S.T >= Z('donus', 7.6) && !S.bitti) { S.bitti = true; olay('bolum_bitti', { ad: 'uzay' }); } }
    if (e === 'yutuldu') { const a = alan(adam.X, adam.Y + 0.5); adam.vx += a[0] * dt * 1.6; adam.vy += a[1] * dt * 1.6; adam.X += adam.vx * dt; adam.Y += adam.vy * dt; adam.uza = Math.min(1, S.te / 0.8); adam.gor = 1 - yum(0.5, 1.0, S.te); adam.durum = 'hava'; }
    adam.bak[0] = S.H[0]; adam.bak[1] = S.H[1];
    kameraKur(dt, k.ta ?? S.t); if (kirik[0].b && S.kalem <= 0) for (const c of kirik) { const a = alan(c.X, c.Y); const ck = 0.10 + 0.30 * yum(0.3, 1.6, S.te); c.vx += a[0] * dt * ck; c.vy += a[1] * dt * ck; c.X += c.vx * dt; c.Y += c.vy * dt; c.a += c.w * dt; }
    // boşta duran tebeşir kendi çizgisinin ucunda; oyuncu çizerken elinde
    if (ciz && ciz.n) { S.elX = ciz.x[ciz.n - 1]; S.elY = ciz.y[ciz.n - 1]; } S.elde += ((ciz ? 1 : 0) - S.elde) * (1 - Math.exp(-dt * (ciz ? 26 : 7))); if (S.elde < 0.004) S.elde = 0; (S.kalemUc ||= [0, 0])[0] = kar(uc.X, S.elX, S.elde); S.kalemUc[1] = kar(uc.Y, S.elY, S.elde) + 0.5 * Math.sin(Math.PI * S.elde) * (ciz ? 0.4 : 1);
    { const m = o.oyun?.uc; if (kos && !ciz && m?.hazir && m.hiz > 1.2 && Math.random() < dt * Math.min(60, 10 + m.hiz * 5)) kirinti(m.X, m.Y, 1, 0.5); }
    const kr = S.kalem <= 0; parca.forEach((m, i) => { m.gor = 0; if (e === 'giris' && S.te < 0.2) return; if (kr) { const c = kirik[i], d = Math.hypot(c.X - S.H[0], c.Y - S.H[1]); if (d < S.rh * 0.9 || S.T > 125) { c.b = 0; return; } hat.yer(c.X, c.Y, m.p); m.a.copy(hat.sag).multiplyScalar(Math.cos(c.a)).addScaledVector(hat.yuk, Math.sin(c.a)); m.L = c.b * hat.u; m.gor = 1; } else if (i === 0 && kos) { const t = ciz ? 0 : Math.sin(S.t * 23) * 0.03; hat.yer(S.kalemUc[0], S.kalemUc[1] + t * 0.4, m.p); m.a.copy(hat.sag).multiplyScalar(0.62 + t).addScaledVector(hat.yuk, 0.70).addScaledVector(hat.on, 0.35).normalize(); m.L = (0.14 + 0.80 * S.kalem) * hat.u; m.gor = 1; } m.r = 0.080 * hat.u; });
    S.sar = Math.max(0, S.sar - dt);
  }
  // ---- kamera: delik ekranda istenen yerde, düzlem delikten geçer
  function kameraKur(dt, ta) {
    const y = S.evre === 'giris' ? kar(-0.25, 0, yum(0, 3.0, S.te)) : kis(S.yol), dik = S.oran < 1, W = S.W, xs0 = dik ? -0.20 * W : -0.215 * W, xs = kar(xs0, dik ? -0.10 * W : -0.9, y * y), m0 = dik ? W * 0.52 : 7.4;
    const f = S.HSe / HS, c = {}; for (const a of ['lD', 'el', 'az', 'rl', 'fov']) c[a] = ara(a, y); const dn = yum(Z('donus', 0.1), Z('donus', 4.9), S.T); let ox, oy;
    { const son = sonKamera(S.oran), bx = (MERKEZ[0] - son.p.x) / 0.2, by = (MERKEZ[1] - son.p.y) / 0.2; const m = kar(m0, S.rh + 0.15, Math.pow(Math.max(0, y), 1.35)); const asX = kar(xs + m, dik ? 0.2 : 1.0, S.evre === 'tutun' || S.evre === 'donus' ? 1 : S.evre === 'kirik' ? yum(1, 4.2, S.te) : 0), asY = kar(kar(1.15, 0.35, y), 0.2, y); ox = kar(asX, bx, dn); oy = kar(asY, by, dn); if (dn > 0) { c.lD = kar(c.lD, Math.log(son.p.z - TAHTA.z), dn); c.el = kar(c.el, 89.95, dn); c.az = kar(c.az, 0, dn); c.rl = kar(c.rl, 0, dn); c.fov = kar(c.fov, 34, dn); } }
    const hx = adam.X, hy = adam.Y + 0.5; if (S.evre === 'kos' || S.evre === 'giris' || S.evre === 'yutuldu') { const kx = 1 - Math.exp(-dt * (S.tutan >= 0 ? 1.7 : 5.5)), hc = [hx - xs, hy - (dik ? 0.2 : 0.55)]; if (!S.kamVar) { S.cam = hc; S.kamVar = true; } S.cam[0] += (hc[0] - S.cam[0]) * kx + (S.tutan < 0 && S.zemin ? adam.vx * dt * 0.75 * (1 - kx) : 0); S.cam[1] += (hc[1] - S.cam[1]) * (1 - Math.exp(-dt * 2.4)); }
    const oncekiHx = S.H[0], oncekiHy = S.H[1]; if (S.kamVar === true && S.evre !== 'kos' && S.evre !== 'giris') { if (S.oxS === undefined) { S.oxS = ox; } } S.H[0] = S.cam[0] + ox; S.H[1] = S.cam[1] + oy;
    const j = 1 - dn, th = Math.tan(c.fov * RAD / 2), D = Math.exp(c.lD), el = (c.el + titre(ta * 0.7, 31) * 0.22 * j) * RAD, az = (c.az + titre(ta * 0.6, 32) * 0.35 * j) * RAD, ce = Math.cos(el), se = Math.sin(el), sa = Math.sin(az), ca = Math.cos(az), p = _k.p.set(sa * ce, -ca * ce, se).multiplyScalar(D);
    const n = p.clone().normalize().negate(), yu = V(-sa * se, ca * se, ce), sg = n.clone().cross(yu), ro = -c.rl * RAD, ex = sg.clone().multiplyScalar(Math.cos(ro)).addScaledVector(yu, Math.sin(ro)), ey = yu.clone().multiplyScalar(Math.cos(ro)).addScaledVector(sg, -Math.sin(ro)); _k.q.setFromRotationMatrix(M4.makeBasis(ex, ey, n.negate()));
    const q0 = 2 * th / HS, vx = ox * q0, vy = oy * q0, uz = Math.hypot(vx, vy, 1); _k.q.multiply(_q1.setFromUnitVectors(V(0, 0, -1), V(vx, vy, -1).normalize()).invert()); _k.fov = 2 * Math.atan(th * f) / RAD; _k.poz = 0.6;
    let s = q0 * D / uz; const g = yum(Z('donus', 3.9), Z('donus', 4.95), S.T);
    if (g > 0) { const son = sonKamera(S.oran), P = _a.copy(son.p).sub(KAYMA); _k.p.lerp(P, g); _k.q.slerp(son.q, g); _k.fov = kar(_k.fov, son.fov, g); _k.poz = kar(0.6, son.e, g); s = kar(s, 0.2, g); }
    hat.kur(_k.q, s, S.H[0], S.H[1]); if (S.sars > 0) { const w = S.sars * S.sars * 0.011, z = S.sarT = (S.sarT || 0) + dt; _k.q.multiply(_q1.set(w * Math.sin(z * 61), w * Math.sin(z * 47 + 1), w * 0.9 * Math.sin(z * 53 + 2), 1).normalize()); } if (S.sus > 0) _k.fov *= 1 - 0.09 * S.sus;     // kopan çizgi ve kırılan tebeşir kamerayı sarsar
    const rsT = 0.10 * (1 - yum5(Z('donus', 1.5), Z('donus', 4.1), S.T)), kap = yum(Z('donus', 1.6), Z('donus', 2.7), S.T); S.rh = Math.max(2.598 * rsT, 0.296 * kap) / s; void oncekiHx; void oncekiHy;
    // girişte adam ve çizgi dünya katmanında da aynı ekran yerinde durur: Boğaz'dan gelen adam sönüp yeniden belirmez
    if (S.uzay < 1 && S.T < 115) { const d = DURAK.suru; _g.D.lookAt(_a.set(...d.p), _g.h.set(...d.h), _g.y); _g.D.setPosition(d.p[0], d.p[1], d.p[2]); _g.U.compose(_k.p, _k.q, _g.bir).invert(); const f2 = Math.tan(d.fov * RAD / 2) * f / Math.tan(_k.fov * RAD / 2) * UZ; _g.S.makeScale(f2, f2, UZ); hat.M2 = _g.M.copy(_g.D).multiply(_g.S).multiply(_g.U).multiply(hat.M); } else hat.M2 = null;
    S.uzay = S.T < Z('donus', 0) ? yum(Z('delik', 0.6), Z('delik', 3.6), S.T) : 1 - yum(Z('donus', 5.0), Z('donus', 7.6), S.T);
  }

  /** Adamın çizgilerini deliğe doğru büker (yerinde): çekim güçlendikçe ayaklar değil deliğe bakan yanı uzar */
  function adamBuk(cizgiler, guc = null) { const g = guc ?? (S.evre === 'yutuldu' ? 0.9 * adam.uza : S.evre === 'tutun' ? 0.16 : S.evre === 'donus' ? 0.16 * (1 - yum(Z('donus', 1), Z('donus', 4), S.T)) : 0.05 * S.yol); if (g < 0.002) return cizgiler; const cx = adam.X, cy = adam.Y + 0.5, dx = S.H[0] - cx, dy = S.H[1] - cy, r = Math.hypot(dx, dy) || 1, ux = dx / r, uy = dy / r; for (const c of cizgiler) for (let i = 0; i < c.x.length; i++) { const px = c.x[i] - cx, py = c.y[i] - cy, a = px * ux + py * uy, n = -px * uy + py * ux, a2 = a * (1 + 2.6 * g) + g * Math.max(0, a + 0.5) * 1.4, n2 = n * (1 - 0.75 * g); c.x[i] = cx + ux * a2 - uy * n2; c.y[i] = cy + uy * a2 + ux * n2; } return cizgiler; }
  /** Bölümün çizgilerini (kendi çizgisi, oyuncununkiler) ve isteğe bağlı olarak adamınkileri çizer */
  const HN = 48, hx = new Float32Array(HN), hy = new Float32Array(HN), hp = new Float32Array(HN).fill(0.8), hk = new Uint8Array(HN).map((_, i) => i % 4 > 1 ? 1 : 0);
  const BOS = [], gx = new Float32Array(9), gy = new Float32Array(9), gi = new Float32Array(9), gp = new Float32Array(9).fill(0.85); function cizdir(adamCizgileri = BOS) {
    if (!serit) return; serit.basla(); const n = kendi.n, i0 = Math.max(kendi.i0 || 0, n - 260); for (let i = i0; i < n; i++) kendi.isi[i] = 0.22 + 0.78 * Math.exp(-(n - 1 - i) * 0.045); const gk = S.evre === 'giris' ? 1 : S.evre === 'kirik' ? 1 : S.evre === 'kos' ? 1 : 0;
    if (!S.cizdi && S.evre === 'kos' && S.te > 1.1) { const t = (S.te - 1.1) % 2.7, n1 = Math.round(HN * yum(0, 1.15, t)), g = 0.55 * (1 - yum(1.7, 2.4, t)); if (n1 > 2 && g > 0.02) { for (let i = 0; i < n1; i++) { const q = i / (HN - 1); hx[i] = adam.X + 1.7 - 4.4 * q; hy[i] = adam.Y + 0.12 + 2.1 * q * q; } serit.ekle(hx, hy, hp, 0.9, n1, { kop: hk, gor: g, isi: 0.05 }); } }      // hiç çizmediyse: tozdan bir çizgi nereye çizileceğini gösterir
    if (gk && n > 2) { if (S.kv) { serit.ekle(kendi.x.subarray(i0, n), kendi.y.subarray(i0, n), kendi.p.subarray(i0, n), 1.15, n - i0, { yut: S.kv.yut, isi: 0.25 }); } else serit.ekle(kendi.x, kendi.y, kendi.p, 1.15, n, { isi: kendi.isi, i0 }); }
    for (const c of L) if (c.aktif && c.n > 1) serit.ekle(c.x, c.y, c.p, 1.1, c.n, { yut: c.yut, kop: c.kop, isi: 0.06 + (c.ulas ? 0.85 * Math.exp(-(S.t - c.ulas) * 2.6) : 0) });
    for (let i = 0; i < KN; i++) { if (kr.o[i] <= 0) continue; const h = 0.026; kx[0] = kr.X[i] - kr.vx[i] * h; ky[0] = kr.Y[i] - kr.vy[i] * h; kx[1] = kr.X[i] + 0.012; ky[1] = kr.Y[i] + 0.012; serit.ekle(kx, ky, kp, kr.b[i], 2, { gor: Math.min(1, kr.o[i] * 2) }); }
    if (adamCizgileri.length && S.T < 128) { const g = -0.62 * (1 - adam.uza) * yum(0.05, 0.4, S.yol); if (g < -0.01) { for (let i = 0; i < 9; i++) { const u = i / 8; gx[i] = adam.X; gy[i] = adam.Y - 0.35 + 1.95 * u; gi[i] = Math.min(-0.0001, g * Math.sin(Math.PI * u)); } serit.ekle(gx, gy, gp, 7.2, 9, { isi: gi }); } }
    const te = yum(Z('donus', 5.2), Z('donus', 7.5), S.T); for (const c of adamCizgileri) serit.ekle(c.x, c.y, c.p, (c.k || 1) * (1 - 0.28 * te), c.x.length, { gor: adam.gor * (1 - 0.25 * te), isi: 0.04 * (1 - te) });   // te: tahtaya varınca tahtadaki tebeşir izinin inceliğine iner, geçişte sıçramaz
    serit.bitir(hat);
  }
  function sifirla(yol = 0) { Object.assign(S, { evre: 'giris', t: 0, te: 0, yol, T: 104.1, kalem: 1, tutan: -1, zemin: true, kamVar: false, y0: null, kv: null, bitti: false, uzay: 0, rh: 0.25, taban: 0, sars: 0, kirT: 0, elde: 0, elX: 0, elY: 0, cizdi: false, ugultu: false, sus: 0, temiz: false }); Object.assign(adam, { X: 0, Y: 0, vx: AYAR.hiz[0], vy: 0, egim: 0, durum: 'kos', yon: 1, tut: null, uza: 0, gor: 1 }); kendi.n = 0; kendi.i0 = 0; uc.X = -7; uc.k = 0; S.H[0] = 5; S.H[1] = 1; kr.o.fill(0); for (const c of L) { c.aktif = false; c.ulas = 0; } ciz = null; while (uc.X < 1.5) { uc.X += ADIM; uc.Y = dalga(uc.X); kendi.x[kendi.n] = uc.X; kendi.y[kendi.n++] = uc.Y; } adam.Y = zeminY(0); if (yol > 0) { S.evre = 'kos'; S.T = yolT(yol); } kameraKur(0, 0); }
  sifirla(0);

  return {
    ad: 'uzay', uzay: true, kendiFizik: true, yuzeySes: 'uzay', moduller: ['gok', 'sinif', 'bogaz', 'tahta', 'tebesir', 'galaksi'], hat, zemin: [], basla: { X: 0, Y: 0 }, bitis: Infinity, duraklar: [{ X: 0, Y: 0 }], tebesirler: [], dip: -1e9,
    S, adam, uc, cizgiler: L, kendi, alan, cizgiBuk, kirinti, kendiCizgi, yolT, adamBuk, cizdir, sifirla, bas, surukle, birak, kirildi,
    T: () => S.T, uzayPayi: () => S.uzay, kalem: () => S.kalem, evre: () => S.evre, bittiMi: () => !!S.bitti,
    /** Dünya kamerası: girişte Boğaz'ın üstü, dönüşte tahtanın karşısı. Uzay kamerası b.uzayKam ile verilir. */
    kamera(k = {}) { if (S.T > 120) return sonKamera(k.oran || S.oran); const d = DURAK.suru, hs = k.oran ? Math.max(HS, 7.2 / k.oran) : S.HSe; return { p: V(...d.p), h: V(...d.h), fov: 2 * Math.atan(Math.tan(d.fov * RAD / 2) * hs / HS) / RAD, a: 0, odak: 900, e: 1.2 }; },
    uzayKam: () => _k,
    /** Göğe çıkışın mor gölgesi buraya taşar, deliğe yaklaştıkça söner: geçişte renk sıçramaz */
    bak: () => { const m = 1 - yum(0.04, 0.50, S.yol); return m > 0 ? { ca: 0.2 - 0.18 * (1 - S.uzay) * m, isikRenk: [1, 1 - 0.07 * m, 1 + 0.03 * m], golgeRenk: [0.0030 * m, 0, 0.0085 * m] } : null; },
    kur() { if (b && !serit) { serit = new Serit([b.uzay, b.sahne]); serit.o[1].visible = false; } },
    basladi() { { const q = o.oyun?.oran || S.oran; S.oran = q; S.HSe = Math.max(HS, 7.2 / q); S.W = S.HSe * q; } sifirla(0); { const t = o.oyun?.tebesir; if (t !== undefined) S.kalem = Math.max(0.55, Math.min(1, t)); }   // eldeki tebeşir buraya taşınır: yolda idareli çizen burada daha uzun dayanır
      if (b) { b.uzayKam = () => _k; b.uzayTeb = parca; const g = b.moduller?.galaksi; if (g?.P) { g.P.lx = AYAR.los; g.P.yazi = 1.9; } } serit?.gorun(true); },
    guncelle(dt, k) { guncelle(dt, k); if (serit) { serit.o[1].visible = S.T > 128 || S.uzay < 1; const g = b?.moduller?.galaksi; if (g?.P) g.P.lx = AYAR.los * (1 - yum(Z('donus', 2), Z('donus', 4), S.T)) - 1.9 * S.sus; serit.U.isik.value = kar(1, 0.42, yum(Z('donus', 3.5), Z('donus', 5.5), S.T)); serit.U.golge.value = 0.70 * (1 - yum(Z('donus', 2), Z('donus', 4.5), S.T)); } },
    bitti() { if (b) { b.uzayKam = null; b.uzayTeb = null; } serit?.gorun(false); }, kapat() { this.bitti(); serit?.kapat(); serit = null; },
  };
}

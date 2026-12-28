// Köprü örgüsü: oyuncunun çizdiği eğrinin altına tebeşirler köprü örer. Eğri tabliyedir; ayaklar, kemerler, kafes, kuleler ve askılar ondan doğar.
//   besle(id, {x,y,n}, hat)  her kare; çizgi uzadıkça yalnız yeni parçayı işler
//   bitir(id) · guncelle(dt) · sil(id)
// Bütün çizgiler tek örnekli ağdadır (Serit), tebeşirler tek ağda (Surucu), toz ve su tek ağda (Zerre): köprü sayısından bağımsız 3 çizim çağrısı, bir de ayna geçişinde 3.
import * as THREE from 'three';
import { DENIZ_Y } from '../cekirdek/dunya.js';
import { gokGLSL } from '../sahne/gok.js';
import * as G from '../cekirdek/glsl.js';

/** Elle ayarlanan sayılar. Uzunluklar adam boyu, süreler saniye. */
export const AYAR = {
  adim: 0.08, gecikme: 0.24, enAzAdim: 0.010,          // eğri örnek aralığı; örgü çizgiyi kaç sn geriden izler; adım başına en az süre
  yari: 0.15, kirisEn: 0.085, kirisDerin: 0.40,        // tabliyenin yarı genişliği; düz yerde ve dik yerde kafes kirişin derinliği
  aciklik: [0.62, 0.80, 0.80, 2.3],                    // ayak aralığı = k0 + k1 * suya yükseklik, [en az, en çok]
  kuleAra: 2.35, kuleBoy: 1.62, kuleEgim: 0.24,        // asma kulelerin arası, tabliyeden yüksekliği, kule için en çok eğim
  parlak: 0.45, taze: 3.6,                             // tebeşirin gece parlaklığı; yeni çizilen yerin ek ışığı
  tebesirBoy: 0.17, surunun: [4, 48],                  // çizen tebeşirin boyu; savrulan ek tebeşir: ilk ayakta 4, sonra 8, 16 .. en çok 48
};
const KAP = 40960, KAPS = 12288, KAPZ = 9000, { min, max, abs, sqrt, PI, sin, cos, hypot, floor, ceil } = Math;
const kis = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x, kar = (a, b, t) => a + (b - a) * t, yum = (a, b, x) => { const t = kis((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const PRE = { transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendEquation: THREE.AddEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor };
const PERDE = /* glsl */`uniform float uAyna, uTo; uniform vec3 uGoz; uniform float uPikselB; vec4 perde(vec3 w){ if(uAyna > 0.5) w.y = ${(2 * DENIZ_Y).toFixed(1)} - w.y; return projectionMatrix*viewMatrix*vec4(w, 1.0); }`;
const DORT = [0, -1, 0, 1, -1, 0, 1, 1, 0, 0, -1, 0, 1, 1, 0, 0, 1, 0];

/** Halka tampon: n örneklik öznitelikler; yazılan aralık karede bir kez yüklenir. */
class Halka {
  constructor(kap, adlar) { this.kap = kap; this.i = 0; this.dolu = 0; this.k0 = -1; const g = this.g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(DORT, 3)); this.A = adlar.map(ad => { const a = new THREE.InstancedBufferAttribute(new Float32Array(kap * 4), 4); a.setUsage(THREE.DynamicDrawUsage); g.setAttribute(ad, a); return a; }); g.instanceCount = 0; this.say = 0; }
  al() { const i = this.i; if (this.say === 0) this.k0 = i; this.say++; this.i = (i + 1) % this.kap; if (this.dolu < this.kap) { this.dolu = max(this.dolu, i + 1); this.g.instanceCount = this.dolu; } return i; }
  yukle() { if (!this.say) return; const n = min(this.say, this.kap), a = this.k0; for (const A of this.A) { if (a + n <= this.kap) A.addUpdateRange(a * 4, n * 4); else { A.addUpdateRange(a * 4, (this.kap - a) * 4); A.addUpdateRange(0, (a + n - this.kap) * 4); } A.needsUpdate = true; } this.say = 0; }
}

// Kamera göğe çıkarken çizgilerin, tebeşirlerin ve tozun arasından geçer: 60 ile 220 m arasında erirler, ekranı kaplamazlar (oyunda uzaklık 400 m'den çoktur).
/** Tebeşir çizgileri: A'dan B'ye uzayan, hep bakana dönük şeritler. */
export class Serit {
  constructor(ortak, zaman, { kap = KAP, yalnizAyna = 0, parlak = AYAR.parlak } = {}) {
    this.h = new Halka(kap, ['a0', 'a1', 'a2']); this.u = Object.assign(Object.create(null), { uGece: ortak.uGece, uGunes: ortak.uGunes, uBulut: ortak.uBulut, uAyna: ortak.uAyna, uGoz: ortak.uGoz, uPikselB: ortak.uPikselB, uTo: zaman, uYalniz: { value: yalnizAyna }, uPar: { value: parlak }, uTaze: { value: AYAR.taze } });
    this.m = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, side: THREE.DoubleSide, uniforms: this.u, ...PRE,
      vertexShader: /* glsl */`in vec4 a0, a1, a2; uniform float uYalniz; ${PERDE} out vec3 wp; out vec2 q; flat out vec4 vb;
        void main(){ gl_Position = vec4(2.0, 2.0, 2.0, 1.0); wp = vec3(0.0); q = vec2(0.0); vb = vec4(0.0); float t = uTo - a2.x; if(t < 0.0 || uTo > a2.z + 1.2 || (uYalniz > 0.5 && uAyna < 0.5)) return;
          float f = clamp(t/max(a2.y, 1e-3), 0.0, 1.0), L0 = distance(a0.xyz, a1.xyz); vec3 d = (a1.xyz - a0.xyz)/max(L0, 1e-4), p = a0.xyz + d*L0*f*position.x; vec3 g = uGoz - p; float uz = length(g), px = uz*uPikselB, w = max(a0.w, px*1.35), al = min(1.0, a0.w/(px*1.35))*smoothstep(60.0, 220.0, uz); vec3 s = cross(d, g/uz); float sl = length(s); s = sl > 1e-3 ? s/sl : vec3(0.0, 1.0, 0.0);
          p += d*(position.x*2.0 - 1.0)*w*0.42*smoothstep(0.6, 1.0, al) + s*w*0.5*position.y; wp = p; q = vec2((a2.w + L0*f*position.x)/a0.w, position.y); vb = vec4(a1.w*pow(al, 0.8), exp(-max(t - a2.y, 0.0)*2.6), clamp((uTo - a2.z)/1.0, 0.0, 1.0), px/a0.w); gl_Position = perde(p); }`,
      fragmentShader: /* glsl */`precision highp float; precision highp int; in vec3 wp; in vec2 q; flat in vec4 vb; out vec4 o; uniform vec3 uGoz; uniform float uPar, uTaze, uAyna; uniform highp sampler2D uBulut; ${gokGLSL}
        void main(){ if(uAyna > 0.5 && wp.y < ${(DENIZ_Y - 0.05).toFixed(2)}) discard; float n = texture(uBulut, vec2(q.x*0.055, q.y*0.045 + floor(q.x*0.0)*0.1)).a, n2 = texture(uBulut, vec2(q.x*0.013, 0.37 + q.y*0.10)).g, iri = 1.0 - smoothstep(0.10, 0.45, vb.w);   // iri: çizgi ekranda kalınsa kenarı kırılır, içi tanelenir
          float k = abs(q.y) + (n - 0.5)*0.85*iri, a = 1.0 - smoothstep(mix(0.35, 0.72, iri), 1.02, k); a *= mix(1.0, 0.62 + 0.75*smoothstep(0.30, 0.66, n*0.6 + n2*0.4), iri); a = clamp(a*vb.x, 0.0, 1.0); if(vb.z > 0.0) a *= smoothstep(vb.z*1.25 - 0.25, vb.z*1.25, n*0.8 + n2*0.2); if(a < 0.004) discard;
          vec3 c = vec3(0.90, 0.892, 0.85)*uPar*(1.0 + uTaze*vb.y); o = vec4(sis(c, uGoz, wp)*a, a); }` });
    this.o = new THREE.Mesh(this.h.g, this.m); this.o.frustumCulled = false; this.o.renderOrder = 30;
  }
  /** t0: doğuş, sure: çizilme, w: genişlik (m), par: parlaklık payı, s0: şerit boyunca doku kayması */
  ekle(ax, ay, az, bx, by, bz, w, par, t0, sure, s0 = 0) { const h = this.h, i = h.al() * 4, [A, B, C] = h.A; A.array[i] = ax; A.array[i + 1] = ay; A.array[i + 2] = az; A.array[i + 3] = w; B.array[i] = bx; B.array[i + 1] = by; B.array[i + 2] = bz; B.array[i + 3] = par; C.array[i] = t0; C.array[i + 1] = sure; C.array[i + 2] = 1e8; C.array[i + 3] = s0; return i / 4; }
}

/** Çizen ve savrulan tebeşirler. Her örnek bir hareket parçasıdır: a'dan b'ye, t0'dan t0+sure'ye. kip 0: ucu çizgide, eğik durur; kip 1: kavis çizerek uçar. */
class Surucu {
  constructor(ortak, zaman) {
    this.h = new Halka(KAPS, ['a0', 'a1', 'a2']);
    const m = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, side: THREE.DoubleSide, uniforms: { uGece: ortak.uGece, uGunes: ortak.uGunes, uAyna: ortak.uAyna, uGoz: ortak.uGoz, uPikselB: ortak.uPikselB, uTo: zaman }, ...PRE,
      vertexShader: /* glsl */`in vec4 a0, a1, a2; ${PERDE} out vec2 q; flat out vec3 vL; out vec3 wp; float hs(float n){ return fract(sin(n*12.9898)*43758.5453); }
        vec3 yol(float f, float r){ vec3 d = a1.xyz - a0.xyz; float L = length(d); vec3 y = normalize(cross(d, vec3(0.31, 0.2, 1.0)) + 1e-4), z = normalize(vec3(hs(r) - 0.5, hs(r + 3.0) - 0.2, hs(r + 5.0) - 0.5)); float e = f*f*(3.0 - 2.0*f); return a0.xyz + d*e + (y*sin(f*3.14159)*(hs(r + 7.0) - 0.35)*0.75 + z*sin(f*3.14159)*0.45 + y.yzx*sin(f*6.28318)*0.12)*L; }
        void main(){ gl_Position = vec4(2.0, 2.0, 2.0, 1.0); q = vec2(0.0); vL = vec3(1.0); wp = vec3(0.0); float t = uTo - a2.x, bo = a0.w, r = a1.w; if(t < 0.0 || t >= a2.y) return; float f = t/a2.y; vec3 p, a; float al = 1.0;
          if(a2.z < 0.5){ p = mix(a0.xyz, a1.xyz, f); vec3 d = normalize(a1.xyz - a0.xyz + 1e-4); a = normalize(vec3(0.0, 0.75, 0.0) - d*0.55 + vec3(0.25*sin(uTo*19.0 + r*6.0), 0.12*sin(uTo*23.0 + r*4.0), -0.55)); }
          else { p = yol(f, r); a = normalize(p - yol(min(f + 0.02, 1.0), r) + vec3(0.0, 1e-3, 0.0)); if(a2.w > 0.5){ al = 1.0 - smoothstep(0.55, 1.0, f); bo *= 1.0 - 0.7*f; } else al = smoothstep(0.0, 0.12, f); }
          vec3 u = p + a*bo; float ya = distance(uGoz, p); al *= smoothstep(60.0, 220.0, ya); float px = ya*uPikselB, R = max(bo*0.135, px*0.9); vec3 g = normalize(uGoz - p), s = cross(a, g); s /= max(length(s), 1e-3); vec3 e = mix(p, u, position.x) + a*(position.x*2.0 - 1.0)*R*0.35 + s*position.y*R; q = vec2(position.x*2.0 - 1.0, position.y); vL = vec3(bo*0.5/R, s.y, al); wp = e; gl_Position = perde(e); }`,
      fragmentShader: /* glsl */`precision highp float; in vec2 q; flat in vec3 vL; in vec3 wp; out vec4 o; uniform vec3 uGoz; ${gokGLSL} void main(){ float d = length(vec2(max(abs(q.x)*vL.x - vL.x + 0.35, 0.0)*1.6, q.y)), a = (1.0 - smoothstep(0.80, 1.0, d))*vL.z; if(a < 0.01) discard; float ust = q.y*sign(vL.y + 1e-3), uc = smoothstep(0.90, 0.97, -q.x); vec3 c = vec3(0.92, 0.91, 0.87)*mix(0.34, 1.05, smoothstep(-0.9, 0.75, ust)) + vec3(1.0, 0.98, 0.9)*uc*0.9; o = vec4(sis(c, uGoz, wp)*a, a); }` });
    this.o = new THREE.Mesh(this.h.g, m); this.o.frustumCulled = false; this.o.renderOrder = 32;
  }
  ekle(ax, ay, az, bx, by, bz, boy, t0, sure, kip, son, r) { const h = this.h, i = h.al() * 4, [A, B, C] = h.A; A.array[i] = ax; A.array[i + 1] = ay; A.array[i + 2] = az; A.array[i + 3] = boy; B.array[i] = bx; B.array[i + 1] = by; B.array[i + 2] = bz; B.array[i + 3] = r; C.array[i] = t0; C.array[i + 1] = sure; C.array[i + 2] = kip; C.array[i + 3] = son; }
}

/** Toz, serpinti, su sıçraması. Kapalı formda uçar: hız sürtünmeyle söner, ağırlık çeker, suya değince durur. */
export class Zerre {
  constructor(ortak, zaman) {
    this.h = new Halka(KAPZ, ['a0', 'a1', 'a2']);
    const m = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, side: THREE.DoubleSide, uniforms: { uGece: ortak.uGece, uGunes: ortak.uGunes, uBulut: ortak.uBulut, uAyna: ortak.uAyna, uGoz: ortak.uGoz, uPikselB: ortak.uPikselB, uTo: zaman }, ...PRE,
      vertexShader: /* glsl */`in vec4 a0, a1, a2; ${PERDE} out vec2 q; flat out vec3 vk; out vec3 wp; void main(){ gl_Position = vec4(2.0, 2.0, 2.0, 1.0); q = vec2(0.0); vk = vec3(0.0); wp = vec3(0.0); float t = uTo - a0.w; if(t < 0.0 || t > a1.w) return; float f = t/a1.w, k = a2.z; vec3 p = a0.xyz + a1.xyz*(1.0 - exp(-k*t))/k; p.y += a2.y*(t/k - (1.0 - exp(-k*t))/(k*k)); p.xz += vec2(sin(t*1.7 + a0.x), cos(t*1.3 + a0.z))*0.6*t; if(p.y < ${(DENIZ_Y + 0.2).toFixed(1)}) return;
          float bulut = step(a2.w, 0.0), par = abs(a2.w), px = distance(uGoz, p)*uPikselB, b = a2.x*(1.0 + bulut*2.4*sqrt(f)), w = max(b, px*1.5), al = smoothstep(60.0, 220.0, distance(uGoz, p))*par*min(1.0, b*b/(w*w)*1.4)*(1.0 - f)*smoothstep(0.0, 0.04 + 0.12*bulut, f); vec3 g = normalize(uGoz - p), s = normalize(cross(vec3(0.0, 1.0, 0.0), g)), y = cross(g, s); vec2 c = vec2(position.x*2.0 - 1.0, position.y); vec3 e = p + (s*c.x + y*c.y)*w; q = c; vk = vec3(al, bulut, fract(a0.x*0.317 + a0.w)); wp = e; gl_Position = perde(e); }`,
      fragmentShader: /* glsl */`precision highp float; in vec2 q; flat in vec3 vk; in vec3 wp; out vec4 o; uniform vec3 uGoz; uniform highp sampler2D uBulut; ${gokGLSL} void main(){ float d = dot(q, q), a = vk.x*max(exp(-d*2.6) - 0.074, 0.0)*1.08; if(d > 1.0) discard; if(vk.y > 0.5) a *= 1.5*smoothstep(0.40, 0.85, texture(uBulut, q*0.085 + vk.z).r*0.7 + texture(uBulut, q*0.23 + vk.z*3.0).a*0.4); if(a < 0.002) discard; o = vec4(sis(vec3(0.80, 0.79, 0.74)*0.62, uGoz, wp)*a, a); }` });
    this.o = new THREE.Mesh(this.h.g, m); this.o.frustumCulled = false; this.o.renderOrder = 31;
  }
  /** boy: yarıçap (m); agir: düşey ivme; surt: sürtünme; par < 0: yumuşak bulut */
  ekle(x, y, z, vx, vy, vz, t0, omur, boy, par = 0.8, agir = -4, surt = 1.2) { const h = this.h, i = h.al() * 4, [A, B, C] = h.A; A.array[i] = x; A.array[i + 1] = y; A.array[i + 2] = z; A.array[i + 3] = t0; B.array[i] = vx; B.array[i + 1] = vy; B.array[i + 2] = vz; B.array[i + 3] = omur; C.array[i] = boy; C.array[i + 1] = agir; C.array[i + 2] = surt; C.array[i + 3] = par; }
}

const _a = new THREE.Vector3(), _b = new THREE.Vector3(), _n = new THREE.Vector3(), Pa = [0, 0, 0], Pb = [0, 0, 0];

export class KopruOrgusu {
  /** o: { ortak (bogaz modülünün ortak uniformları), kok (THREE.Group; ayna geçişinde de çizilen küme), hat, su: suyun oyun Y'si ya da X => Y } */
  constructor(o) {
    this.zaman = { value: 0 }; this.hat = o.hat; this.suY = typeof o.su === 'function' ? o.su : () => o.su ?? 0; this.K = new Map(); this.R = 1; this.son = [0, 0];
    this.serit = new Serit(o.ortak, this.zaman); this.surucu = new Surucu(o.ortak, this.zaman); this.zerre = new Zerre(o.ortak, this.zaman); this.kok = new THREE.Group(); this.kok.add(this.serit.o, this.surucu.o, this.zerre.o); o.kok.add(this.kok);
  }
  get t() { return this.zaman.value; }
  rs() { this.R = (this.R * 16807) % 2147483647; return this.R / 2147483647; }
  guncelle(dt) { this.zaman.value += dt; for (const k of this.K.values()) if (!k.bitti && k.son && k.ux !== undefined) this._ucToz(k, dt); this.serit.h.yukle(); this.surucu.h.yukle(); this.zerre.h.yukle(); }

  // ---- oyun koordinatında çizim yardımcıları. w: tabliyenin enine kayma (adam boyu; + bakana yakın yüz)
  _yer(X, Y, w, o) { const h = this.hat; h.yer(X, Y, _a); h.normal(kis(X, 0, h.boy), _n); o[0] = _a.x + _n.x * w * h.u; o[1] = _a.y; o[2] = _a.z + _n.z * w * h.u; return o; }
  /** bir parça: [X,Y,w] -> [X,Y,w]; kalin metre */
  _ciz(k, x0, y0, w0, x1, y1, w1, kalin, par, t0, sure, s0 = 0) { const a = this._yer(x0, y0, w0, Pa), b = this._yer(x1, y1, w1, Pb), i = this.serit.ekle(a[0], a[1], a[2], b[0], b[1], b[2], kalin, par, t0, sure, s0); if (k) { k.ilk < 0 && (k.ilk = i); k.par.push(i); } return i; }
  /** sırayla çizilen çok parçalı çizgi. N: [X,Y,w, X,Y,w, ...]; teb: ucunda tebeşir var mı */
  _yol(k, N, kalin, par, t0, sure, teb = 0) {
    const n = N.length / 3 - 1, ds = sure / n, r = this.rs() * 100; let s = this.rs() * 500;
    for (let i = 0; i < n; i++) { const j = i * 3; this._ciz(k, N[j], N[j + 1], N[j + 2], N[j + 3], N[j + 4], N[j + 5], kalin, par, t0 + i * ds, ds, s); if (teb) this.surucu.ekle(Pa[0], Pa[1], Pa[2], Pb[0], Pb[1], Pb[2], teb * AYAR.tebesirBoy * this.hat.u, t0 + i * ds, ds, 0, 0, r); s += hypot(Pb[0] - Pa[0], Pb[1] - Pa[1], Pb[2] - Pa[2]); }
    if (teb) { const boy = teb * AYAR.tebesirBoy * this.hat.u; this._yer(N[0], N[1], N[2], Pa); const c = k.uc, v = min(0.34, max(0.12, t0 - this.t)); this.surucu.ekle(c[0], c[1], c[2], Pa[0], Pa[1], Pa[2], boy, t0 - v, v, 1, 0, r); const m = N.length - 3; this._yer(N[m], N[m + 1], N[m + 2], Pb); const u = this.hat.u, a = this.rs() * 6.283; this.surucu.ekle(Pb[0], Pb[1], Pb[2], Pb[0] + cos(a) * u * (0.4 + this.rs()), Pb[1] + u * (0.25 + 0.8 * this.rs()), Pb[2] + sin(a) * u * 0.8, boy, t0 + sure, 0.5 + 0.5 * this.rs(), 1, 1, r + 1);
      for (let i = 0; i < 3; i++) this.zerre.ekle(Pb[0], Pb[1], Pb[2], (this.rs() - 0.5) * 16, 3 + this.rs() * 8, (this.rs() - 0.5) * 16, t0 + sure, 0.8 + this.rs(), 0.5 + 0.5 * this.rs(), 0.8, -9, 1.6); }
  }
  _toz(X, Y, t0, n, { boy = 0.5, hiz = 10, omur = 1.6, par = 0.7, w = 0.15 } = {}) { for (let i = 0; i < n; i++) { this._yer(X, Y, (this.rs() * 2 - 1) * w, Pa); this.zerre.ekle(Pa[0], Pa[1], Pa[2], (this.rs() - 0.5) * hiz * 2, (this.rs() - 0.25) * hiz, (this.rs() - 0.5) * hiz, t0, omur * (0.5 + this.rs()), boy * (0.5 + this.rs()), par, -5 - 4 * this.rs(), 1.4); } }
  _bulut(X, Y, t0, n, boy, par = 0.10) { for (let i = 0; i < n; i++) { this._yer(X + (this.rs() - 0.5) * 0.2, Y, (this.rs() * 2 - 1) * 0.2, Pa); this.zerre.ekle(Pa[0], Pa[1], Pa[2], (this.rs() - 0.5) * 9, 1 + this.rs() * 5, (this.rs() - 0.5) * 6, t0, 1.6 + this.rs() * 1.4, boy * (0.7 + 0.6 * this.rs()), -par * 0.62, 0.4, 0.8); } }
  _ucToz(k, dt) { k.birik = (k.birik || 0) + dt * 60; while (k.birik > 1) { k.birik -= 1; if (this.t - k.sonBes < 0.12) this._toz(k.ux, k.uy, this.t, 2, { boy: 0.45, hiz: 9, omur: 1.3, w: 0.03 }); } }

  /** Suya değen ağır şey: halka halka sıçrama. X oyun, siddet 1 = adam boyunda bir düşüş */
  sicrama(X, siddet = 1) {
    const u = this.hat.u, t = this.t, y = this.suY(X); this._yer(X, y, 0, Pa); const [x0, , z0] = Pa, y0 = DENIZ_Y + 0.5;
    for (let i = 0; i < 900 * siddet; i++) { const a = this.rs() * 6.283, r = this.rs(), ic = r < 0.35, h = ic ? 0.25 + 1.45 * this.rs() * this.rs() : 0.15 + 0.85 * this.rs(), v = sqrt(u) * 6.6 * siddet; this.zerre.ekle(x0 + cos(a) * u * 0.12, y0, z0 + sin(a) * u * 0.12, cos(a) * v * (ic ? 0.30 * (1.3 - 0.7 * h) : 0.62) * (0.3 + 1.2 * this.rs()), v * h * 1.35, sin(a) * v * (ic ? 0.30 * (1.3 - 0.7 * h) : 0.62) * (0.3 + 1.2 * this.rs()), t + 0.10 * this.rs(), 1.8 + 1.8 * this.rs(), 0.6 + 1.5 * this.rs() * this.rs(), 1, -24, 0.30); }
    // taç: tebeşirle çizilmiş su fıskiyeleri; çizilir çizilmez dağılır
    for (let j = 0; j < 22; j++) { const a = j / 22 * 6.283 + 0.2 * this.rs(), vy = sqrt(u) * (3.6 + 3.4 * this.rs()) * siddet, vr = sqrt(u) * (1.1 + 1.5 * this.rs()), T = 1.55 * vy / 24, n = 10; let px = x0, py = y0, pz = z0; for (let i = 1; i <= n; i++) { const q = T * i / n, r = u * 0.10 + vr * q, X1 = x0 + cos(a) * r, Y1 = y0 + vy * q - 12 * q * q, Z1 = z0 + sin(a) * r, t1 = t + 0.02 + 0.55 * q; if (i > 1) { const k = this.serit.ekle(px, py, pz, X1, Y1, Z1, 1.7 * (1 - 0.6 * i / n), 1, t1, 0.55 * T / n, i * 4 + j * 31); this.serit.h.A[2].array[k * 4 + 2] = t1 + 0.35 + 0.25 * this.rs(); } px = X1; py = Y1; pz = Z1; } }
    for (let i = 0; i < 16 * siddet; i++) { const a = this.rs() * 6.283; this.zerre.ekle(x0 + cos(a) * u * 0.2, y0 + 1, z0 + sin(a) * u * 0.2, cos(a) * 22, 12 + 26 * this.rs(), sin(a) * 22, t + 0.15 * this.rs(), 1.6 + this.rs() * 1.2, 8 + 9 * this.rs(), -0.085, -8, 1.1); }
    for (let j = 0; j < 4; j++) { const R0 = u * (0.25 + 0.42 * j), n = 26; let on = null; for (let i = 0; i <= n; i++) { const a = i / n * 6.2832, p = [x0 + cos(a) * R0, DENIZ_Y + 0.25, z0 + sin(a) * R0]; if (on) { const q = this.serit.ekle(on[0], on[1], on[2], p[0], p[1], p[2], 0.7, 0.55 - 0.1 * j, t + 0.12 + 0.20 * j + 0.004 * i, 0.05, i * 3); this.serit.h.A[2].array[q * 4 + 2] = t + 0.5 + 0.35 * j; } on = p; } }
  }

  // ---- oyuncunun çizgisi ----
  _yeni(id, hat, x, y) { this.hat = hat || this.hat; const k = { id, par: [], ilk: -1, X: [x], Y: [y], T: [this.t + AYAR.gecikme], L: 0, okunan: 1, hx: x, hy: y, yon: 0, ayak: null, kule: null, tepe: x, egr: 0, uc: [0, 0, 0], sonBes: this.t, bitti: false, nayak: 0, son: 1, ka: this.rs() * 300, aci: 0, ust: null }; this.K.set(id, k); this._yer(x, y, 0, k.uc); this._yer(x, y, 0, Pa); for (let i = 0; i < 3; i++) this._bulut(x, y, this.t, 1, 7, 0.12); return k; }
  besle(id, nok, hat) {
    const n = nok.n ?? nok.x.length; if (n < 1) return; let k = this.K.get(id); if (!k) k = this._yeni(id, hat, nok.x[0], nok.y[0]); if (k.bitti) return;
    while (k.okunan < n) { const x = nok.x[k.okunan], y = nok.y[k.okunan]; k.okunan++; let d = hypot(x - k.hx, y - k.hy); k.sonBes = this.t; k.ux = x; k.uy = y; while (d >= AYAR.adim) { const f = AYAR.adim / d; k.hx += (x - k.hx) * f; k.hy += (y - k.hy) * f; this._nokta(k, k.hx, k.hy); d = hypot(x - k.hx, y - k.hy); } }
    if (k.ux !== undefined) this._yer(k.ux, k.uy, 0, k.uc);
  }
  _egim(k, i) { const a = max(0, i - 3), b = min(k.X.length - 1, i + 3), dx = k.X[b] - k.X[a]; return abs(dx) < 1e-3 ? 9 : (k.Y[b] - k.Y[a]) / dx; }
  _kiris(e) { return AYAR.kirisEn + AYAR.kirisDerin * yum(0.12, 0.95, abs(e)); }
  _nokta(k, x, y) {
    const i = k.X.length, x0 = k.X[i - 1], y0 = k.Y[i - 1], t0 = max(k.T[i - 1] + AYAR.enAzAdim, this.t + AYAR.gecikme), W = AYAR.yari; k.X.push(x); k.Y.push(y); k.T.push(t0); if (!k.yon && abs(x - k.X[0]) > 0.15) k.yon = Math.sign(x - k.X[0]);
    const dt = max(0.02, t0 - k.T[i - 1]), s = i * AYAR.adim * this.hat.u, boy = AYAR.tebesirBoy * this.hat.u;
    for (const w of [W, -W]) { this._ciz(k, x0, y0, w, x, y, w, w > 0 ? 2.3 : 1.7, w > 0 ? 1 : 0.72, t0 - dt, dt, s + k.ka); this.surucu.ekle(Pa[0], Pa[1], Pa[2], Pb[0], Pb[1], Pb[2], boy * 1.15, t0 - dt, dt, 0, 0, w + k.ka); }
    if (i % 2 === 0) this._ciz(k, x, y, W, x, y, -W, 0.55, 0.55, t0, 0.10);
    // kafes kiriş: eğim arttıkça derinleşir (kemer çizilirse omuzları kalın, tepesi ince olur)
    const e = this._egim(k, i), g = k.g = kar(k.g ?? AYAR.kirisEn, this._kiris(e), 0.22), gs = k.gs ?? g; k.gs = g; const tA = t0 + 0.05, su = this.suY(x) + 0.03;
    if (abs(x - x0) > 1e-4 && y - g > su) { for (const w of [W, -W]) this._ciz(k, x0, max(su, y0 - gs), w, x, y - g, w, w > 0 ? 1.25 : 0.9, w > 0 ? 0.9 : 0.6, tA, dt + 0.03, s); const ad = g > 0.2 ? 4 : 2; if (i % ad === 0) { const j = max(0, i - ad), gj = k.gz ?? g, ust = (k.zk = !k.zk); for (const w of [W, -W]) { const p = w > 0 ? 0.62 : 0.34; if (ust) this._ciz(k, k.X[j], k.Y[j], w, x, y - g, w, 0.5, p, tA + 0.03, 0.10); else this._ciz(k, k.X[j], k.Y[j] - gj, w, x, y, w, 0.5, p, tA + 0.03, 0.10); if (g > 0.13) this._ciz(k, x, y, w, x, y - g, w, 0.6, p, tA + 0.05, 0.12); } k.gz = g; } }
    if (i % 2 === 0) this._toz(x, y - 0.02, t0, 2, { boy: 0.45, hiz: 6, omur: 2.0 });
    // yalnız ilerleyen kısım ayak ve kule doğurur: geri dönen çizgi tabliye olarak kalır
    if (!k.yon || (x - k.tepe) * k.yon <= 0) return; k.tepe = x; if (!k.ayak) this._ayak(k, 0, true); this._tepelik(k, i);
    const c = max(0, y - this.suY(x)), A = AYAR.aciklik, ara = kis(A[0] + A[1] * c, A[2], A[3]); if (abs(x - k.ayak.x) >= ara) this._ayak(k, i, false);
  }
  /** i. noktada ayak; öncekiyle arasına kemer, gerekirse kule ve askı */
  _ayak(k, i, ilk) {
    const x = k.X[i], y = k.Y[i], su = this.suY(x), g = k.g ?? AYAR.kirisEn, c = y - g - su, t = max(this.t + 0.16, k.T[i] + 0.04), W = AYAR.yari, u = this.hat.u, o = k.ayak, e = this._egim(k, i); k.ayak = { i, x, y, c, t, e }; k.nayak++; if (c > 0.06) this.parca?.('ayak');
    if (c > 0.06) {
      const ub = 0.035 + 0.012 * c, ab = 0.055 + 0.055 * c, wa = W + 0.03 + 0.05 * c, n = max(1, min(9, Math.round(c / 0.27))), sure = 0.24 + 0.10 * min(3, c), yk = f => kar(y - g, su - 0.02, f), en = f => kar(ub, ab, f * f * 0.6 + f * 0.4), ew = f => kar(W, wa, f);
      for (const w of [1, -1]) for (const s of [-1, 1]) { const N = []; for (let j = 0; j <= n; j++) { const f = j / n; N.push(x + s * en(f), yk(f), w * ew(f)); } this._yol(k, N, w > 0 ? 1.7 : 1.2, w > 0 ? 1 : 0.62, t + (s + 1) * 0.02, sure, w > 0 ? 1 : 0.8); }
      for (let j = 0; j < n; j++) { const f = j / n, h = (j + 1) / n, tt = t + 0.10 + sure * f; for (const w of c < 0.28 ? [1] : [1, -1]) { const p = w > 0 ? 0.6 : 0.30; this._ciz(k, x - en(f), yk(f), w * ew(f), x + en(h), yk(h), w * ew(h), 0.55, p, tt, 0.12); this._ciz(k, x + en(f), yk(f), w * ew(f), x - en(h), yk(h), w * ew(h), 0.55, p, tt + 0.03, 0.12); if (j) this._ciz(k, x - en(f), yk(f), w * ew(f), x + en(f), yk(f), w * ew(f), 0.8, p + 0.1, tt, 0.08); } if (j) this._ciz(k, x + en(f), yk(f), ew(f), x + en(f), yk(f), -ew(f), 0.5, 0.4, tt, 0.1); }
      // suya değdiği yer: taban halkası, dalga, köpük
      const m = 14, ra = ab * 1.9, rw = wa * 1.35, th = t + sure; for (let h = 0; h < 2; h++) for (let j = 0; j < m; j++) { const a = j / m * 2 * PI, b = (j + 1) / m * 2 * PI, q = 1 + h * 0.75, id = this._ciz(k, x + cos(a) * ra * q, su + 0.012 * (1 - h) + 0.004, sin(a) * rw * q, x + cos(b) * ra * q, su + 0.012 * (1 - h) + 0.004, sin(b) * rw * q, h ? 0.5 : 1.5, h ? 0.34 : 0.85, th + 0.006 * j + 0.12 * h, 0.04, j * 4); if (h) this.serit.h.A[2].array[id * 4 + 2] = th + 0.8; }
      this._toz(x, su + 0.05, th, 14, { boy: 0.6, hiz: 15, omur: 1.3, par: 0.85 }); this._bulut(x, su + 0.05, th, 3, 6, 0.15);
    }
    if (o && !ilk) this._kemer(k, o, k.ayak);
    // kule: yalnız düze yakın ve kıvrılmayan yerde. Kemer ve dalga kulesiz kalır, onların süsü tepelik
    k.kuleX ??= k.X[0]; const donme = this._donme(k, i); if (c > 0.1 && abs(e) < AYAR.kuleEgim && donme < 0.30 && abs(x - k.kuleX) >= AYAR.kuleAra * (k.kule ? 1 : 0.42)) this._kule(k, i, t + 0.10); else if (k.kule && !k.kule.bag && donme > 0.45) this._askiSon(k, i);
    for (let j = 0, m = min(AYAR.surunun[1], AYAR.surunun[0] * 2 ** (k.nayak - 1)); j < m; j++) { const a = this.rs() * 6.283; this._yer(x - k.yon * (this.rs() * 1.6 - 0.3), y - this.rs() * max(0.1, c) + (this.rs() < 0.35 ? 1.4 * this.rs() : 0), (this.rs() - 0.5) * 0.5, Pb); this.surucu.ekle(k.uc[0], k.uc[1], k.uc[2], Pb[0], Pb[1], Pb[2], AYAR.tebesirBoy * u * (0.40 + 0.5 * this.rs()), this.t + 0.35 * this.rs(), 0.6 + 0.9 * this.rs(), 1, 1, a * 9); }
  }
  /** son bir adam boyunda eğimin ne kadar döndüğü */
  _donme(k, i) { const d = floor(0.55 / AYAR.adim), a = max(3, i - d), b = max(3, i - 2 * d); return abs(this._egim(k, i) - this._egim(k, a)) + abs(this._egim(k, a) - this._egim(k, b)); }
  _kemer(k, a, b) {
    const W = AYAR.yari, X = k.X, Y = k.Y, i0 = a.i, i1 = b.i, L = abs(b.x - a.x), c = min(a.c, b.c); if (i1 - i0 < 3 || c < 0.10) return; const g = k.g, h0 = min(max(a.c, b.c) * 0.9, L * 0.62), t = max(this.t + 0.20, b.t + 0.06), n = max(12, min(28, Math.round(L * 7) * 2)), yd = f => { const q = i0 + (i1 - i0) * f, j = min(i1 - 1, floor(q)), m = q - j; return [kar(X[j], X[j + 1], m), kar(Y[j], Y[j + 1], m)]; }, dus = f => h0 * (1 - sqrt(max(0, 1 - (2 * f - 1) ** 2))), alt = (f, ek) => { const [x, y] = yd(f), su = this.suY(x) + 0.02; return [x, max(su, y - g - 0.02 - dus(f) - ek)]; };
    // iki ucundan tepeye doğru örülür; dışta ve içte iki kaburga
    for (const w of [W, -W]) for (const ek of [0, 0.055]) for (const s of [0, 1]) { const N = []; for (let j = 0; j <= n / 2; j++) { const v = j / n, f0 = (1 - cos(v * PI)) / 2, f = s ? 1 - f0 : f0, p = alt(f, ek); N.push(p[0], p[1], w); } this._yol(k, N, ek ? 1.0 : 1.9, (w > 0 ? 1 : 0.62) * (ek ? 0.8 : 1), t + (ek ? 0.06 : 0), 0.34, ek ? 0 : w > 0 ? 1 : 0.75); }
    const m = max(4, Math.round(L / 0.13)); for (let j = 1; j < m; j++) { const f = j / m, [x, y] = yd(f), p = alt(f, 0), q = alt(f, 0.055), tt = t + 0.12 + 0.26 * min(f, 1 - f) * 2; for (const w of [W, -W]) { const pr = w > 0 ? 0.62 : 0.34; if (y - g - p[1] > 0.035) this._ciz(k, p[0], p[1], w, x, y - g, w, 0.6, pr, tt, 0.14); this._ciz(k, p[0], p[1], w, alt(min(1, f + 0.5 / m), 0.055)[0], alt(min(1, f + 0.5 / m), 0.055)[1], w, 0.45, pr, tt, 0.05); } if (j % 2) this._ciz(k, q[0], q[1], W, q[0], q[1], -W, 0.5, 0.42, tt, 0.1); }
  }
  _kule(k, i, t) {
    this.parca?.('kule');
    const x = k.X[i], y = k.Y[i], H = AYAR.kuleBoy, W = AYAR.yari + 0.02, b = f => 0.052 * (1 - 0.45 * f), y0 = f => y + H * f;
    for (const w of [W, -W]) for (const s of [-1, 1]) { const N = []; for (let j = 0; j <= 5; j++) { const f = j / 5; N.push(x + s * b(f), y0(f), w); } this._yol(k, N, 1.6, w > 0 ? 1 : 0.7, t, 0.36, w > 0 ? 1 : 0.8); }
    for (let j = 0; j < 6; j++) { const f = j / 6, h = (j + 1) / 6, tt = t + 0.08 + 0.34 * f; for (const w of [W, -W]) { const p = w > 0 ? 0.62 : 0.36; this._ciz(k, x - b(f), y0(f), w, x + b(h), y0(h), w, 0.5, p, tt, 0.08); this._ciz(k, x + b(f), y0(f), w, x - b(h), y0(h), w, 0.5, p, tt, 0.08); } }
    for (const f of [0.74, 0.80, 0.97, 1]) for (const s of [-1, 1]) this._ciz(k, x + s * b(f), y0(f), W, x + s * b(f), y0(f), -W, 1.1, 0.85, t + 0.34 * f + 0.05, 0.12); this._ciz(k, x, y0(1), W, x, y0(1.09), W, 1.0, 0.9, t + 0.42, 0.08); this._ciz(k, x, y0(1), -W, x, y0(1.09), -W, 0.8, 0.7, t + 0.42, 0.08); this._toz(x, y + H, t + 0.42, 10, { hiz: 12, boy: 0.5 });
    const o = k.kule, yeni = { i, x, y: y + H, t: t + 0.36, bag: false }; if (o && !o.bag) { this._kablo(k, o, yeni, max(t + 0.2, o.t)); } else this._aski(k, 0, k.Y[0] + 0.02, i, y + H, t + 0.30, 1.35); k.kule = yeni; k.kuleX = x;
  }
  /** iki kule arasında sarkan ana kablo ve askılar */
  _kablo(k, a, b, t) { a.bag = true; let taban = -1e9; const n = b.i - a.i, W = AYAR.yari + 0.02, bak = f => { const q = a.i + n * f, j = min(b.i - 1, floor(q)); return kar(k.Y[j], k.Y[j + 1], q - j); }; const sark = f => { const L = kar(a.y, b.y, f), q = 1 - (2 * f - 1) ** 2; return L - q * (kar(a.y, b.y, 0.5) - bak(0.5) - 0.20); }; this._askilar(k, a.x, b.x, sark, bak, t, W); }
  /** kuleden tabliyeye inen kablo (kıyı ucu) */
  _aski(k, i0, yA, i1, yB, t, us) { const n = i1 - i0, x0 = k.X[i0], x1 = k.X[i1], bak = f => { const q = i0 + n * f, j = kis(floor(q), min(i0, i1), max(i0, i1) - 1); return kar(k.Y[j], k.Y[j + 1], q - j); }; this._askilar(k, x0, x1, f => kar(yA, yB, Math.pow(f, us)), bak, t, AYAR.yari + 0.02); }
  _askilar(k, xa, xb, ust, bak, t, W) {
    const L = abs(xb - xa), n = max(6, ceil(L / 0.14)), sure = 0.22 + 0.10 * L; for (const w of [W, -W]) { const N = []; for (let j = 0; j <= n; j++) { const f = j / n; N.push(kar(xa, xb, f), max(bak(f) + 0.01, ust(f)), w); } this._yol(k, N, 1.3, w > 0 ? 0.95 : 0.65, t, sure, w > 0 ? 1 : 0.8); for (let j = 1; j < n; j++) { const f = j / n, x = kar(xa, xb, f), y1 = ust(f), y0 = bak(f); if (y1 - y0 > 0.06) this._ciz(k, x, y1, w, x, y0, w, 0.36, w > 0 ? 0.6 : 0.34, t + sure * f + 0.05, 0.16); } }
  }
  _askiSon(k, i) { const o = k.kule; if (!o || o.bag || i - o.i < 4) return; o.bag = true; this._askiTers(k, o, i); }
  _askiTers(k, o, i) { const n = i - o.i, bak = f => { const q = o.i + n * f, j = min(i - 1, floor(q)); return kar(k.Y[j], k.Y[j + 1], q - j); }; this._askilar(k, o.x, k.X[i], f => kar(k.Y[i] + 0.02, o.y, Math.pow(1 - f, 1.35)), bak, max(this.t + 0.12, o.t), AYAR.yari + 0.02); }
  /** dalganın her tepesine bir sorguç: direkten iki yana yelpaze gergiler. Geniş kemerin tepesi boş kalır */
  _tepelik(k, j) {
    const y = k.Y[j], x = k.X[j], E = 0.15, d = k.dal ||= { cik: true, dx: k.X[0], dy: k.Y[0], ty: k.Y[0], ti: 0 };
    if (d.cik) { if (y > d.ty) { d.ty = y; d.ti = j; } else if (d.ty - y > E) { const en = abs(k.X[d.ti] - d.dx); if (d.ty - d.dy > E && en > 0.2 && en < 1.75 && !(k.kule && abs(k.X[d.ti] - k.kule.x) < 0.8)) this._sorguc(k, d.ti, j, en); d.cik = false; d.dy = y; d.dx = x; } }
    else if (y < d.dy) { d.dy = y; d.dx = x; } else if (y - d.dy > E) { d.cik = true; d.ty = y; d.ti = j; }
    const f = k.yelp; if (f && j > f.son + 1 && j <= f.i + 18) { f.son = j; f.ek(j, max(f.t, k.T[j])); }
  }
  _sorguc(k, i, simdi, en) { const x = k.X[i], y = k.Y[i], H = 1.05 + 0.35 * min(1.6, en), W = AYAR.yari, t = this.t + 0.14; for (const w of [W, -W]) { const N = []; for (let j = 0; j <= 4; j++) N.push(x, y + H * j / 4, w * (1 - 0.8 * j / 4)); this._yol(k, N, 1.8, w > 0 ? 1 : 0.7, t, 0.26, 1); } this._toz(x, y + H, t + 0.26, 12, { hiz: 12 });
    const ek = (j, tt) => { const f = kis(abs(j - i) * AYAR.adim / 1.5), yy = y + H * (1 - 0.55 * f); for (const w of [W, -W]) this._ciz(k, x, yy, w * 0.3, k.X[j], k.Y[j], w, 0.6, w > 0 ? 0.75 : 0.42, tt, 0.16); }; k.yelp = { i, ek, son: simdi, t: t + 0.2 }; for (let q = 2; q <= 18; q += 2) if (i - q > 0) ek(i - q, t + 0.18 + 0.015 * q); for (let q = i + 2; q <= min(simdi, i + 18); q += 2) { ek(q, t + 0.18 + 0.015 * (q - i)); k.yelp.son = q; } }
  bitir(id) { const k = this.K.get(id); if (!k || k.bitti) return; k.bitti = true; const i = k.X.length - 1; if (i < 3) return; if (k.ayak && i - k.ayak.i > 4) this._ayak(k, i, false); this._askiSon(k, i); this._bulut(k.X[i], k.Y[i], this.t, 4, 8, 0.14); this._toz(k.X[i], k.Y[i], this.t + 0.2, 24, { hiz: 16, boy: 0.6 }); }
  /** Köprü toza döner: çizgiler tane tane dağılır, serpinti suya iner */
  sil(id) { const k = this.K.get(id); if (!k) return; const S = this.serit, C = S.h.A[2], A = S.h.A[0].array, B = S.h.A[1].array, t = this.t; let a = 1e9, b = -1; for (const i of k.par) { C.array[i * 4 + 2] = min(C.array[i * 4 + 2], t + 0.25 * this.rs()); a = min(a, i); b = max(b, i); } if (b >= 0) { C.addUpdateRange(a * 4, (b - a + 1) * 4); C.needsUpdate = true; }
    const n = k.par.length, m = min(900, n); for (let j = 0; j < m; j++) { const i = k.par[floor(j * n / m)] * 4, f = this.rs(); this.zerre.ekle(kar(A[i], B[i], f), kar(A[i + 1], B[i + 1], f), kar(A[i + 2], B[i + 2], f), (this.rs() - 0.5) * 10, (this.rs() - 0.3) * 8, (this.rs() - 0.5) * 8, t + 0.3 * this.rs(), 1.4 + 1.6 * this.rs(), 0.45 + 0.6 * this.rs(), 0.75, -7, 0.9); } this.K.delete(id); }
  hepsiniSil() { for (const id of [...this.K.keys()]) this.sil(id); }
  /** köprünün o X'te örülmüş olacağı an (sn; örgü saati). Yoksa null */
  hazirAn(id, X) { const k = this.K.get(id); if (!k) return null; for (let i = 0; i < k.X.length; i++) if ((k.X[i] - X) * (k.yon || 1) >= 0) return k.T[i]; return null; }
  kapat() { this.kok.removeFromParent(); for (const q of [this.serit, this.surucu, this.zerre]) { q.h.g.dispose(); q.o.material.dispose(); } this.K.clear(); }
}

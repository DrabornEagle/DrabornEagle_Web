// 3. bölüm: güneş batarken çatıların üstünde, denize doğru. Adam üç metre, çizgi yol, arkadan yağmur geliyor.
// Yol ve zemin cati_veri.json'da: gerçek çatı üçgenlerinden çıkarıldı (gecici/cati/cikar.mjs).
import * as THREE from 'three';
import { Hat } from './hat.js';
import { gokGLSL } from '../sahne/gok.js';
import VERI from './cati_veri.json';
import { sicrama } from './sicra.js';
import { gokYazi } from './masal.js';
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), kis = (x, a, b) => x < a ? a : x > b ? b : x, yum = (a, b, x) => { const t = kis((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); }, kar = (a, b, t) => a + (b - a) * t;

export const AYAR = {
  basX: 72.95,                                          // bölüm bu çatıdan başlar (veri daha gerisini de taşır)
  sonX: 126.2,                                          // son çatının ucu: buradan rıhtıma atlar ve havada deve dönüşür
  cikisSn: 2.9,
  genis: 12.8,          // yatay ekranda görünen genişlik (adam boyu)
  genisDik: 7.6,        // dik telefonda en az genişlik
  fov: 40, fovDik: 50,
  yan: 27,              // kameranın denize dönüklüğü (derece)
  yuksek: 10, yuksekEn: 27,   // adama yukarıdan bakış (derece): öndeki çatılar adamı örtüyorsa kendiliğinden yükselir
  egik: 5.5,            // adam ekranın ortasından bu kadar aşağıda (derece): gök ve deniz görünsün
  T0: 58.6, T1: 62.5,   // ışık: altından mora
  poz0: 0.15, poz1: 0.80,
  yagmurBas: -7.5,      // yağmurun başladığı yer
  yagmurBekle: 1.6,       // bölüm başında yağmur bu kadar bekler (sn)
  yagmurYakin: 3, yagmurUzak: 7.6,           // lastik: bu aralıkta hız yavaştan hızlıya gider
  yagmurYavas: 0.55, yagmurHizli: 3.9,         // adam boyu / sn
  hedefHiz: 4.1,        // adamın koşusu
  sacakHiz: 3.3,        // çatı kenarına bundan hızlı gelirse ve uçuşu karşıya yetmeyecekse yavaşlar
  // ritim: nefes (yakın, yavaş), rüzgar (hız), büyük uçuş (geniş, alçak, güneşe karşı)
  nefes: [90.9, 93.0, 96.2, 98.4], nefesHiz: 3.1,
  ruzgar: [100.7, 107.9], ruzgarHiz: 6.3, ruzgarUc: 105.452,      // ruzgarUc: rüzgarın onu kendiliğinden atlattığı küçük boşluğun kenarı
  buyuk: [111.4, 116.6, 123.9, 126.1], ucusBas: 118.75, ucusEn: 119.6, ucusSon: 123.9, ucusZk: 0.52, inisSn: 0.85,
  Tgun: 61.95,          // büyük uçuşta güneş hala ufkun üstünde; inince batar
  geriCekil: 8,        // can gidince yağmur durağın bu kadar gerisine çekilir
};

export function bolumCati(o = {}) {
  const u = VERI.u, hat = new Hat(VERI.yol.map(([x, z]) => [x, VERI.y0, z]), { u, taraf: 1 }), zemin = VERI.zemin, BOY = hat.boy, bitis = AYAR.sonX;
  // yolun yumuşatılmış yönü ve orta çizgisi: kamera kıvrımlarda başını sallamasın
  const n = Math.ceil(BOY) + 1, YX = new Float32Array(n), YZ = new Float32Array(n), CX = new Float32Array(n), CZ = new Float32Array(n), a = V(), c = V();
  for (let i = 0; i < n; i++) { hat.yer(Math.max(0, i - 13), 0, a); hat.yer(Math.min(BOY, i + 13), 0, c); const l = Math.hypot(c.x - a.x, c.z - a.z); YX[i] = (c.x - a.x) / l; YZ[i] = (c.z - a.z) / l; }
  for (let i = 0; i < n; i++) { let x = 0, z = 0, w = 0; for (let k = -6; k <= 6; k++) { hat.yer(kis(i + k, 0, BOY), 0, a); const q = 7 - Math.abs(k); x += a.x * q; z += a.z * q; w += q; } CX[i] = x / w; CZ[i] = z / w; }
  const ara = (D, X) => { X = kis(X, 0, n - 1.001); const i = X | 0; return D[i] + (D[i + 1] - D[i]) * (X - i); };
  // zemin yüksekliği: X'te en üstteki çatı, yoksa çevresinin ortalaması
  const cati = X => { let y = null; for (const p of zemin) { if (X < p[0][0] || X > p[p.length - 1][0]) continue; for (let i = 1; i < p.length; i++) if (X <= p[i][0]) { const v = p[i - 1][1] + (p[i][1] - p[i - 1][1]) * (X - p[i - 1][0]) / Math.max(1e-6, p[i][0] - p[i - 1][0]); if (y === null || v > y) y = v; break; } } return y; };
  const cizgiY = (p, X) => { for (let i = 1; i < p.length; i++) if (X <= p[i][0]) { const t = kis((X - p[i - 1][0]) / Math.max(1e-6, p[i][0] - p[i - 1][0]), 0, 1); return p[i - 1][1] + (p[i][1] - p[i - 1][1]) * t; } return p[p.length - 1][1]; };
  const YY = new Float32Array(n); { let son = zemin[0][0][1]; for (let i = 0; i < n; i++) { const v = cati(i); if (v !== null) son = v; YY[i] = son; } const e = YY.slice(); for (let i = 0; i < n; i++) { let t = 0, w = 0; for (let k = -7; k <= 7; k++) { const q = 8 - Math.abs(k); t += e[kis(i + k, 0, n - 1)] * q; w += q; } YY[i] = t / w; } }

  const YD = YY.map((_, i) => { let m = 1e9; for (let k = -2; k <= 3; k++) m = Math.min(m, YY[kis(i + k, 0, n - 1)]); return m; });
  // açıklık: adamı örten çatının üstünden bakmak için gereken açı; önceden yükselsin diye geniş bir pencerede ikinci en büyüğü (tek bir baca kamerayı oynatmasın), sonra yumuşatma
  const AC = new Float32Array(n); { const e = new Float32Array(n); for (let i = 0; i < n; i++) { let m = 0, m2 = 0; for (let k = -2; k <= 3; k++) { const v = i + k > 126 ? 0 : VERI.acik?.[i + k] ?? 0; if (v > m) { m2 = m; m = v; } else if (v > m2) m2 = v; } e[i] = m2; } for (let i = 0; i < n; i++) { let t = 0, w = 0; for (let k = -4; k <= 4; k++) { const q = 5 - Math.abs(k); t += e[kis(i + k, 0, n - 1)] * q; w += q; } AC[i] = t / w; } }

  // ---- yağmur duvarı: hatta koşut birkaç saydam perde, tek çizim -----------------------------------------------
  const KAT = [[-19, 0.8], [-9, 0.6], [4, 0.5], [16, 0.4], [32, 0.4], [55, 0.5]];                                       // [kameraya uzaklık yönünde yer (m, + adamın arkası), yoğunluk]
  let yag = null; const U = { uOn: { value: V() }, uIler: { value: V(-1, 0, 0) }, uNor: { value: V(0, 0, -1) }, uZ: { value: 0 }, uGuc: { value: 1 }, uTaban: { value: -30 }, uSer: { value: 0 } };
  function yagmurKur() {
    const b = o.b; if (!b) return; const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([0, 0, 0, 1, 0, 0, 1, 1, 0, 0, 1, 0]), 3)); g.setIndex([0, 1, 2, 0, 2, 3]);
    g.setAttribute('kat', new THREE.InstancedBufferAttribute(new Float32Array([...KAT].reverse().flatMap(([d, y], i) => [d, y, i * 7.3])), 3)); g.instanceCount = KAT.length;
    const m = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { ...U, uKam: b.U.uKam, uGece: b.gok.uGece, uGunes: b.gok.uGunes }, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
      vertexShader: `in vec3 kat; uniform vec3 uOn, uIler, uNor; uniform float uTaban; out vec2 k; out vec3 wp; flat out vec3 kt; void main(){ k = vec2(mix(-160.0, 48.0, position.x), mix(-6.0, 110.0, position.y)); vec3 p = uOn + uIler*k.x - uNor*kat.x; p.y = uTaban + k.y; k.x += 0.0; kt = kat; wp = p; gl_Position = projectionMatrix*viewMatrix*vec4(p, 1.0); }`,
      fragmentShader: `precision highp float; ${gokGLSL} uniform float uZ, uGuc, uSer; uniform vec3 uKam; in vec2 k; in vec3 wp; flat in vec3 kt; out vec4 o;
        float r1(vec2 p){ vec3 q = fract(vec3(p.xyx)*0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y)*q.z); }
        float gu(vec2 p){ vec2 i = floor(p), f = p - i; f = f*f*(3.0 - 2.0*f); return mix(mix(r1(i), r1(i + vec2(1,0)), f.x), mix(r1(i + vec2(0,1)), r1(i + vec2(1,1)), f.x), f.y); }
        // eğik çizgi katmanı: sütunlara böl, her sütunda kendi hızıyla düşen ince damla izi
        float iz(vec2 p, float en, float boy, float hiz, float t){ p.x += p.y*0.16; float s = floor(p.x/en), h = r1(vec2(s, t)); float y = p.y/boy + uZ*hiz/boy*(0.8 + 0.4*h) + h*37.0; float j = floor(y), h2 = r1(vec2(s + 0.5, j + t)); float x = (fract(p.x/en) - 0.2 - 0.6*h2); float g = max(0.045, fwidth(p.x/en)*0.7); float v = fract(y); return step(0.35, h2)*exp(-x*x/(g*g))*(0.045/g)*smoothstep(0.0, 0.12, v)*smoothstep(1.0, 0.35, v); }
        void main(){ float t = kt.z; vec2 p = k; float dal = 5.0*gu(vec2(p.y*0.07 + uZ*0.35, t)) + 2.2*gu(vec2(p.y*0.31 + uZ*1.4, t + 9.0)), sar = smoothstep(10.0, 60.0, p.y); float d = 6.0 - p.x - p.y*0.10 - dal + sar*sar*46.0;   // d: perdenin kenarından içeri (m); yukarıda bulut öne sarkar
          if(d < 0.0){ if(uSer < 0.01 || kt.x > 5.0 || kt.x < -15.0) discard; float s = iz(p, 0.55, 6.0, 36.0, t)*exp(d/17.0)*uSer*smoothstep(110.0, 80.0, p.y); if(s < 0.02) discard; vec3 Q = gokOrtami(vec3(0.0,1.0,0.0)); s = min(0.42*s, 0.6)*smoothstep(4.0, 15.0, length(wp - uKam)); o = vec4((Q*1.35 + gokRengi(normalize(wp - uKam))*0.25)*s, s); return; }   // önden giden serpinti
          float ic = smoothstep(0.0, 8.0, d), derin = smoothstep(6.0, 45.0, d), ust = smoothstep(110.0, 88.0, p.y), bul = smoothstep(15.0, 42.0, p.y + 9.0*gu(vec2(p.x*0.06 - uZ*0.25, t*3.0)));
          float yum = gu(vec2(p.x*0.05 + uZ*0.5, p.y*0.035 + uZ*0.9 + t)), top = gu(vec2(p.x*0.045 - uZ*0.12, p.y*0.06 + t*2.0))*0.6 + gu(vec2(p.x*0.13 - uZ*0.2, p.y*0.17 + t))*0.4;
          float sis = kt.y*(ic*(0.38 + 0.34*yum) + 0.36*derin) + bul*ic*(0.25 + 0.75*top)*kt.y*0.9;
          float c = iz(p, 0.42, 5.5, 34.0, t) + 0.8*iz(p + 3.7, 0.23, 3.4, 27.0, t + 3.0); c *= smoothstep(0.0, 3.0, d)*(0.55 + 0.45*gu(vec2(p.x*0.12 - uZ*2.0, t)))*(1.0 - bul);
          vec3 D = normalize(wp - uKam); vec3 amb = gokOrtami(vec3(0.0,1.0,0.0)); float l = dot(amb, vec3(0.3,0.6,0.1)); vec3 soguk = mix(amb, vec3(l), 0.35)*vec3(0.70,0.92,1.18);
          vec3 per = soguk*mix(mix(0.42, 0.26, derin), 0.17 + 0.20*top, bul); vec3 dam = soguk*1.5 + gokRengi(D)*0.30;
          float A = clamp(sis, 0.0, 0.92)*uGuc*ust, B = clamp(c*0.45, 0.0, 0.8)*uGuc*ust*smoothstep(4.0, 15.0, length(wp - uKam)); o = vec4(per*A*(1.0 - B) + dam*B, A + B - A*B); }` });
    yag = new THREE.Mesh(g, m); yag.frustumCulled = false; yag.renderOrder = 6; yag.name = 'yagmur'; b.sahne.add(yag);
  }

  // ---- martılar: çatının sırtında dizili dururlar, adam yaklaşınca denize doğru havalanırlar. Tek çizim -------------------------------
  const SURU = [[6.0, 5], [17.4, 9], [37.2, 6], [51.6, 8], [57.0, 7], [70.0, 9], [82.6, 7], [96.0, 9], [114.6, 11], [125.2, 6], [134, 9]].filter(([X]) => cati(X) !== null), KS = SURU.reduce((t, q) => t + q[1], 0);
  let kus = null, zaman = 0; const kalk = SURU.map(() => 1e9), KU = { uZ: { value: 0 }, uDeniz: { value: V(-1, 0, 0) } };
  function kusKur() {
    const b = o.b; if (!b) return; const P = [], S = [], I = [], nk = (x, y, z, w = 0, r = 0) => { P.push(x, y, z); S.push(w, r); return P.length / 3 - 1; };   // x: ileri, z: kanat yönü; w: kanat payı (işaretli), r: renk (0 ak, 1 boz, 2 gaga)
    const bas = nk(0.23, 0.035, 0, 0, 2), kuy = nk(-0.24, 0.02, 0, 0, 0), ust = nk(0.03, 0.075, 0, 0, 0), alt = nk(0.02, -0.055, 0, 0, 0), sa = nk(0.03, 0.01, 0.055, 0, 0), so = nk(0.03, 0.01, -0.055, 0, 0); I.push(bas, sa, ust, bas, ust, so, bas, alt, sa, bas, so, alt, kuy, ust, sa, kuy, so, ust, kuy, sa, alt, kuy, alt, so);
    for (const y of [1, -1]) { const a = nk(0.10, 0.03, 0.03 * y, 0, 1), c = nk(-0.08, 0.03, 0.03 * y, 0, 1), d = nk(0.13, 0.03, 0.30 * y, 0.5 * y, 1), e = nk(-0.05, 0.03, 0.30 * y, 0.5 * y, 1), f = nk(-0.02, 0.03, 0.64 * y, y, 3); I.push(a, c, d, d, c, e, d, e, f); }
    const g = new THREE.InstancedBufferGeometry(), yer = new Float32Array(KS * 4), ek = new Float32Array(KS * 4); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('kn', new THREE.Float32BufferAttribute(S, 2)); g.setIndex(I); let i = 0, tk = 7; const r = () => { tk = (tk * 16807) % 2147483647; return tk / 2147483647; };
    SURU.forEach(([X, m], j) => { for (let q = 0; q < m; q++) { const x = X + (q - m / 2) * 0.21 + (r() - 0.5) * 0.09, y = cati(x) ?? cati(X), h = hat.yer(x, y, V()); yer.set([h.x, h.y + 0.10, h.z + (r() - 0.5) * 0.12, r() * 6.28], i * 4); ek.set([1e9, r(), r(), j], i * 4); i++; } });
    g.setAttribute('yer', new THREE.InstancedBufferAttribute(yer, 4)); g.setAttribute('ek', new THREE.InstancedBufferAttribute(ek, 4)); g.instanceCount = KS;
    const m = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, side: THREE.DoubleSide, uniforms: { ...KU, uKam: b.U.uKam, uGece: b.gok.uGece, uGunes: b.gok.uGunes },
      vertexShader: `in vec2 kn; in vec4 yer, ek; uniform float uZ; uniform vec3 uDeniz, uKam; out vec3 wp; out float rk; float yakinda(vec3 c){ return min(1.0, distance(uKam, c)/27.0); }   // kameraya sokulan kuş ekranda büyümez: kaba üçgenleri görünmesin
#ifdef ESLIK
      void main(){ float W = ek.w*yakinda(yer.xyz), a = abs(kn.x), c = uZ*(12.5 + 3.0*sin(yer.w*5.0)) + yer.w, sz = 0.35 + 0.65*smoothstep(-0.5, 0.5, sin(uZ*0.9 + yer.w)), kan = sin(c)*0.85*sz + 0.16, uc = sin(c - 0.9)*0.7*sz; vec3 p = position*W;
        if(a > 0.01){ float z = abs(p.z), k1 = 0.36*W, k0 = 0.03*W, ic = min(z, k1), dis = z - ic; vec2 q = vec2(k0 + cos(kan)*(ic - k0) + cos(kan + uc)*dis, sin(kan)*(ic - k0) + sin(kan + uc)*dis); p = vec3(p.x, p.y + q.y, q.x*sign(p.z)); }
        vec3 ileri = vec3(ek.x, 0.0, ek.y), yan = vec3(-ileri.z, 0.0, ileri.x), yk = normalize(vec3(0.0,1.0,0.0) + yan*ek.z); yan = normalize(cross(ileri, yk)); wp = yer.xyz + ileri*p.x + yk*(p.y - 0.06*W*sin(c)) + yan*p.z; rk = kn.y; gl_Position = projectionMatrix*viewMatrix*vec4(wp, 1.0); }
#else
      void main(){ float t = uZ - ek.x - ek.y*0.45, u = smoothstep(0.0, 0.35, t), a = abs(kn.x); t = max(t, 0.0); vec3 p = position*(1.0 + 0.25*ek.z);
        float c = uZ*(11.0 + 4.0*ek.z)*u + yer.w, sz = mix(1.0, 0.30 + 0.70*smoothstep(-0.9, 0.2, sin(uZ*0.7 + yer.w)), smoothstep(1.6, 3.0, t)), kan = sin(c)*0.95*sz + 0.16, uc = sin(c - 0.9)*0.7*sz;
        if(a > 0.01){ float z = abs(p.z), ic = min(z, 0.36), dis = z - ic; vec2 q = vec2(0.03 + cos(kan)*(ic - 0.03) + cos(kan + uc)*dis, sin(kan)*(ic - 0.03) + sin(kan + uc)*dis); p = mix(vec3(p.x*0.5 - 0.16*a, p.y + 0.012, 0.055*(1.0 - 0.4*a)*sign(p.z)), vec3(p.x, p.y + q.y, q.x*sign(p.z)), u); }
        p.y += (1.0 - u)*0.018*step(0.93, sin(uZ*1.7 + yer.w*3.0))*step(0.1, p.x)*-2.0;
        float ay = yer.w*0.35 + (ek.z - 0.5)*0.5*u; vec3 ileri = normalize(uDeniz + vec3(0.0, 0.0, (ek.z - 0.42)*1.5)); ileri = normalize(mix(vec3(cos(yer.w), 0.0, sin(yer.w)), ileri, u)); vec3 yan = vec3(-ileri.z, 0.0, ileri.x); float yat = 0.35*sin(uZ*0.8 + yer.w)*u; vec3 yk = normalize(vec3(0.0,1.0,0.0) + yan*yat); yan = normalize(cross(ileri, yk));
        vec3 o = yer.xyz + ileri*(2.6*t + 1.15*t*t/(1.0 + 0.12*t)) + vec3(0.0, 1.0, 0.0)*((2.6 + 2.4*ek.y)*t - 0.10*t*t + 0.25*sin(c)*-0.10*u); o.y = max(o.y, yer.y);
        p *= yakinda(o); wp = o + ileri*p.x + yk*p.y + yan*p.z; rk = kn.y; if(t > 14.0) wp = vec3(0.0, -500.0, 0.0); gl_Position = projectionMatrix*viewMatrix*vec4(wp, 1.0); }
#endif
`,
      fragmentShader: `precision highp float; ${gokGLSL} uniform vec3 uKam; in vec3 wp; in float rk; out vec4 o; void main(){ vec3 n = normalize(cross(dFdx(wp), dFdy(wp))); if(dot(n, uKam - wp) < 0.0) n = -n; vec3 alb = rk < 0.5 ? vec3(0.82) : rk < 1.5 ? vec3(0.62,0.64,0.67) : rk < 2.5 ? vec3(0.80,0.62,0.30) : vec3(0.10); if(rk > 1.0 && rk < 3.0) alb = mix(vec3(0.62,0.64,0.67), vec3(0.09), smoothstep(1.6, 2.6, rk)); float g = dot(n, uGunes); vec3 L = gokOrtami(n)*1.15 + gunesIsigi()*(max(g, 0.0)*0.30 + 0.16*max(-g, 0.0)); o = vec4(sis(alb*L, uKam, wp), 1.0); }` });
    kus = new THREE.Mesh(g, m); kus.frustumCulled = false; kus.name = 'martilar'; b.sahne.add(kus); esKur(m, g);
  }
  function kusSifirla() { kalk.fill(1e9); if (kus) { const e = kus.geometry.attributes.ek; for (let i = 0; i < KS; i++) e.array[i * 4] = 1e9; e.needsUpdate = true; } }
  function kusla(dt, g, oy) { if (!kus) return; zaman += dt; KU.uZ.value = zaman; for (let j = 0; j < SURU.length; j++) if (kalk[j] > 1e8 && g.X > SURU[j][0] - 2.6 && g.X < SURU[j][0] + 2) { kalk[j] = zaman; const e = kus.geometry.attributes.ek; for (let i = 0; i < KS; i++) if (e.array[i * 4 + 3] === j) e.array[i * 4] = zaman; e.needsUpdate = true; oy.ses?.olay?.('marti', { x: 0.1, siddet: 0.8 }); } }

  // ---- rüzgar, büyük uçuş ve martılar ------------------------------------------------------------------------------
  let ruz = 0, ucus = null, uctu = false, inisT = 0, dmlT = 0, inisX = 0;
  /** Verilen yere varan atış. sn: havada kalma süresi (oyun zamanı) */
  const at = (g, X1, Y1, sn) => { const vx = (X1 - g.fX) / sn, vy = (Y1 - g.zY) / sn + 6.5 * sn; g._birak(vx, vy); g.v = vx; g.hop = true; };
  function sicrat(g, oy) {
    const d = oy.d; if (!d?.destek || !g.yerde || !g.taban || oy.asama !== 'oyna') return;
    if (ruz > 0.5 && g.taban.zemin && g.v > 4.4 && g.X > AYAR.ruzgarUc - 0.35 && g.X < AYAR.ruzgarUc + 0.05 && !d.destek(AYAR.ruzgarUc + 0.3, 6.6, 8.4)) { at(g, 107.0, cati(107.0), Math.max(0.27, (107.0 - g.X) / Math.max(5.2, g.v))); oy.ses?.olay?.('firla', {}); oy.c3?.toz?.(g.X, g.Y, hat, { n: 60, vx: -1.2, vy: 0.5, dagit: 0.6 }); bulutSal(g.X, g.Y, 0.45); return; }
    // son boşluk: çizdiğin yolun tepesinden (ya da ucundan) martılarla birlikte havalanır. Yol ne kadar yüksekse uçuş o kadar uzun
    if (uctu || g.taban.zemin || g.X < AYAR.ucusBas || g.X > 122.3) return; const q = d.destek(g.X + 0.32, g.Y - 0.9, g.Y + 0.7), acik = g.taban.acik; if (!q ? acik : q.Y > g.Y + 0.02 || g.X < AYAR.ucusEn) return;
    uctu = true; ucus = { t: 0, sn: 1.12 + 0.17 * kis(g.Y - 6.7, 0, 2.2) }; at(g, AYAR.ucusSon, cati(AYAR.ucusSon), ucus.sn); oy.ses?.olay?.('firla', {}); oy._sars?.(0, 0.4); oy.adam?.jest?.('sevin'); oy.c3?.toz?.(g.X, g.Y, hat, { n: 220, vx: -0.8, vy: 0.6, dagit: 1.0, yay: 0.12 }); esSal(g); oy.ses?.olay?.('marti', { x: 0.2, siddet: 1 });
  }
  /** Boşluğa düşen karşı evin duvarına çarpar, dibe kayar: gövdenin içinden geçip gözden yitmesin, tozu da görünsün */
  const DUVAR = zemin.filter((p, i) => i && p[0][0] - zemin[i - 1][zemin[i - 1].length - 1][0] > 0.7).map(p => p[0]);
  function duvaraCarp(g, oy) { if (g.yerde || g.oldu || !(g.vy < 0)) return; for (const [x, y] of DUVAR) if (g.fX > x - 0.22 && g.fX < x + 0.9 && g.zY < y - 0.5) { const h = g.vx; g.fX = x - 0.22; g.eX = Math.min(g.eX, g.fX); g.X = Math.min(g.X, g.fX); if (h > 0.5) { g.vx = g.v = -0.12 * h; oy.ses?.olay?.('kon', { siddet: 0.5 }); oy._sars?.(0.4, 0); oy.c3?.toz?.(g.X + 0.15, g.Y + 0.5, hat, { n: 70, vx: -1.2, vy: 0.4, dagit: 0.7, yay: 0.2 }); } return; } }
  function hareket(dt, g, oy) {
    const kos = !oy.asama || oy.asama === 'oyna'; ruz += ((kos && g.X > AYAR.ruzgar[0] && g.X < AYAR.ruzgar[1] ? 1 : 0) - ruz) * (1 - Math.exp(-dt * 4)); if (!kos) { ucus = null; return; }
    bolum.hedefHiz = kar(kar(AYAR.hedefHiz, AYAR.nefesHiz, nefesK(g.X)), AYAR.ruzgarHiz, ruz) * (inisX && g.X > inisX ? 0.8 : 1); sicrat(g, oy); duvaraCarp(g, oy);
    if (ucus) { ucus.t += dt; if (g.yerde || g.oldu) { if (g.yerde && g.X > 122.6) { inisT = AYAR.inisSn; inisX = g.X; bulutSal(g.X, g.Y, 1); oy.c3?.toz?.(g.X, g.Y + 0.05, hat, { n: 420, vx: 1.1, vy: 0.5, dagit: 1.7, yay: 0.28, bulut: 0.34 }); oy.c3?.toz?.(g.X - 0.2, g.Y + 0.05, hat, { n: 160, vx: -1.6, vy: 0.3, dagit: 0.8, yay: 0.2, bulut: 0.4 }); oy._sars?.(0.5, -1.5); oy.durak = 0.09; oy.ses?.olay?.('indi', {}); oy.adam?.jest?.('sevin'); } ucus = null; } }
    if (BU.uYas.value < 9) BU.uYas.value += dt;
    if (inisX && g.X > inisX - 1) oy.binT = 0;                                   // nefes alırken arkadaki köprüsüne geri dönmesin
    if (inisT > 0) inisT = Math.max(0, inisT - dt);
    if (oy.c3?.toz && ruz > 0.3 && g.v > 4) { const R = Math.random; for (let i = 0; i < 3; i++) if (R() < ruz * dt * 60) oy.c3.toz(g.X - 2 + 9 * R(), g.Y - 0.6 + 3.2 * R() * R(), hat, { n: 1, vx: 8 + 5 * R(), vy: 0.2 * R(), dagit: 0.3, yay: 0.05, bulut: 0.05 }); }
  }
  /** Yağmura yakın çizgiler ıslanır: gölgelendirici soldurup akıtır (cizgi3b uIslak), alt kenarından tebeşirli damla düşer */
  function islat(dt, oy) {
    const c = oy.c3, X = bolum.tehlikeX, W = c?.U?.uIslak?.value; if (!W) return; const w = U.uIler.value, p = U.uOn.value; W.set(w.x, w.z, w.x * p.x + w.z * p.z, 6.5 * u);
    if ((dmlT -= dt) > 0 || !oy.d) return; dmlT = 0.05; const R = Math.random; for (const L of oy.d.liste) { if (L.zemin || !L.canli || L.x1 < X || L.x0 > X + 4.5) continue; for (let k = 0; k < 2; k++) { const i = R() * (L.n - 1) | 0, x = L.x[i] - X; if (L.olu[i] || x < 0 || R() > 1.05 - x / 4.5) continue; c.toz(L.x[i], L.y[i] - 0.03, hat, { n: 1, vx: 0, vy: -1.6 - 1.6 * R(), dagit: 0.05, yay: 0.02, bulut: 0 }); } }
  }
  // İniş bulutu: kiremit tozu, zeminden iki yana açılan yumuşak kümeler. Tek çizim, 2 saniye
  let bulut = null; const BU = { uYas: { value: 9 }, uYer: { value: V() }, uYon: { value: V() }, uGuc: { value: 1 } };
  function bulutKur() {
    const b = o.b, N = 70, T = new Float32Array(N * 3); for (let i = 0; i < N * 3; i++) { const s = Math.sin(i * 91.7 + 3.1) * 24634.63; T[i] = s - Math.floor(s); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(T, 3));
    const m = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, transparent: true, depthWrite: false, uniforms: { ...BU, uKam: b.U.uKam, uPiksel: b.U.uPiksel, uGece: b.gok.uGece, uGunes: b.gok.uGunes },
      vertexShader: `uniform float uYas, uGuc, uPiksel; uniform vec3 uYer, uYon, uKam; out float al; flat out float h; void main(){ vec3 r = position; float yon = r.x < 0.35 ? -1.0 : 1.0, f = 1.0 - exp(-uYas*(2.2 + 2.0*r.y)), y = uYas/(0.9 + 1.2*r.z); vec3 p = uYer + uYon*yon*f*(0.6 + 5.6*r.y)*uGuc + vec3(-uYon.z, 0.0, uYon.x)*(r.z - 0.5)*5.0*f*uGuc + vec3(0.0, (0.25 + 2.0*r.x*r.z)*f*uGuc + 0.35*uYas, 0.0);
        float uz = length(uKam - p); p += (uKam - p)/uz*1.2; al = y > 1.0 ? 0.0 : smoothstep(0.0, 0.06, uYas)*(1.0 - y)*(1.0 - y); h = r.x*61.0 + r.z*17.0; gl_PointSize = al <= 0.0 ? 0.0 : min(260.0, (0.7 + 2.3*f + 0.8*r.y)*uGuc/(uz*uPiksel)); gl_Position = al <= 0.0 ? vec4(2.0,2.0,2.0,1.0) : projectionMatrix*viewMatrix*vec4(p, 1.0); }`,
      fragmentShader: `precision highp float; ${gokGLSL} in float al; flat in float h; out vec4 o; void main(){ vec2 q = gl_PointCoord*2.0 - 1.0; float d = length(q) + 0.16*sin(q.x*5.0 + h)*cos(q.y*4.0 + h*1.7), n = 0.5 + 0.25*sin(q.x*9.0 + h*3.1 + 2.0*sin(q.y*6.0 + h)) + 0.25*sin(q.y*11.0 - h*2.3 + 2.0*sin(q.x*7.0)), a = al*0.20*smoothstep(1.0, 0.10, d)*(0.35 + 1.1*n); if(a < 0.004) discard; vec3 L = gokOrtami(vec3(0.0,1.0,0.0))*0.9 + gunesIsigi()*0.10; o = vec4(vec3(0.86,0.70,0.58)*L, a); }` });
    bulut = new THREE.Points(g, m); bulut.frustumCulled = false; bulut.renderOrder = 23; bulut.name = 'inisBulutu'; b.sahne.add(bulut);
  }
  function bulutSal(X, Y, guc) { if (!bulut) return; hat.yer(X, Y, BU.uYer.value); hat.teget(X, BU.uYon.value); BU.uYas.value = 0; BU.uGuc.value = guc; }
  // Eşlikçi martılar: boşluğun altından havalanır, uçarken yanında süzülür, sonra denize açılırlar. Yerleri her kare burada hesaplanır.
  const ES = 22, EK = Array.from({ length: ES }, (_, i) => { const r = q => { const s = Math.sin(i * 127.1 + q * 311.7) * 43758.5453; return s - Math.floor(s); }; return { gec: 0.45 * r(1) * r(1), x: -2.4 + 5.4 * ((i * 0.618) % 1), y: -0.9 + 3.1 * r(3), z: (i % 3 === 0 ? 1 : -1) * (0.7 + 3.6 * r(4) * r(4)), dx: -1.5 + 4 * r(5), dy: 2.6 + 2.4 * r(6), faz: 6.28 * r(7), b: 1.7 + 0.9 * r(8), P: V(), V: V(), hz: 0.8 + 0.4 * r(9) }; });
  let es = null, esT = -1; const e1 = V(), e2 = V(), e3 = V();
  function esSal(g) { if (!es) return; esT = 0; for (const q of EK) q.P.set(NaN, 0, 0); }
  function esGizle() { esT = -1; if (es) { const E = es.geometry.attributes.ek; for (let i = 0; i < ES; i++) E.setW(i, 0); E.needsUpdate = true; } }
  function esKur(ana, sekil) {
    const g = new THREE.InstancedBufferGeometry(); for (const ad of ['position', 'kn']) g.setAttribute(ad, sekil.attributes[ad]); g.setIndex(sekil.index); for (const ad of ['yer', 'ek']) { const a = new THREE.InstancedBufferAttribute(new Float32Array(ES * 4), 4); a.setUsage(THREE.DynamicDrawUsage); g.setAttribute(ad, a); } g.instanceCount = ES;
    const m = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, side: THREE.DoubleSide, defines: { ESLIK: 1 }, uniforms: ana.uniforms, vertexShader: ana.vertexShader, fragmentShader: ana.fragmentShader }); es = new THREE.Mesh(g, m); es.frustumCulled = false; es.name = 'eslik'; o.b.sahne.add(es);   // hep görünür (boyu 0): gölgelendiricisi ilk karede derlenir, uçuşta takılmaz
  }
  function esle(dt, g) {
    if (!es || esT < 0) return; esT += dt; if (esT > 7) { esGizle(); return; } if (ucus) dt = Math.min(0.03, dt * 1.8); const Y = es.geometry.attributes.yer, E = es.geometry.attributes.ek, X = g.X; hat.yer(X, g.Y, e1); hat.teget(X, e2);
    for (let i = 0; i < ES; i++) { const q = EK[i], t = Math.max(0, esT - q.gec); let yat = 0;
      if (Number.isNaN(q.P.x)) { hat.yer(X + q.dx + 0.6, g.Y - q.dy, q.P); q.P.x += -e2.z * q.z * u * 0.45; q.P.z += e2.x * q.z * u * 0.45; q.V.set(e2.x * 6, 9, e2.z * 6); }
      if (t > 0) { if (ucus || esT < 0.5) { const sz = 0.35 * Math.sin(zaman * 1.3 * q.hz + q.faz); e3.set(e1.x + e2.x * (q.x + sz) * u - e2.z * q.z * u, e1.y + (q.y + 0.4 * sz) * u, e1.z + e2.z * (q.x + sz) * u + e2.x * q.z * u); const K = 26, S = 8.2; q.V.x += ((e3.x - q.P.x) * K + (e2.x * g.vx * u - q.V.x) * S) * dt; q.V.y += ((e3.y - q.P.y) * K * 0.8 + (g.vy * u * 0.7 - q.V.y) * S) * dt; q.V.z += ((e3.z - q.P.z) * K + (e2.z * g.vx * u - q.V.z) * S) * dt; }
        else { const h = 1 - Math.exp(-dt * 1.4); q.V.x += (-17 * q.hz - q.V.x) * h; q.V.y += (3.2 * q.hz - q.V.y) * h; q.V.z += (e2.z * 6 + 2.6 * Math.sin(q.faz) - q.V.z) * h; }
        q.P.addScaledVector(q.V, dt); yat = kis((e2.x * q.V.z - e2.z * q.V.x) * 0.05, -0.7, 0.7); }
      const l = Math.hypot(q.V.x, q.V.z) || 1; Y.setXYZW(i, q.P.x, t > 0 ? q.P.y : -500, q.P.z, q.faz); E.setXYZW(i, q.V.x / l, q.V.z / l, yat + 0.12 * Math.sin(zaman * 1.1 + q.faz), q.b * (0.55 + 0.45 * yum(0, 0.4, t))); }
    Y.needsUpdate = E.needsUpdate = true;
  }

  let masal = null;   // gökte "uz gitmiş,"
  let bitB = -1, sic = null, yakin = 0, sesT = 0, gercekY = null;   // gercekY: adamın o anki yüksekliği (düşerken kamera geride kalmasın)
  // ---- kamera ----------------------------------------------------------------------------------------------------
  const pen = ([a, b, c, d], X) => yum(a, b, X) * (1 - yum(c, d, X)), nefesK = X => pen(AYAR.nefes, X), hizK = X => yum(99.6, 102.4, X) * (1 - yum(107.4, 110.6, X)), buyukK = X => pen(AYAR.buyuk, X);
  /** Kameranın denize dönüklüğü (derece); yalnız X'e bağlı: açıklık tablosu (cati_veri acik) bununla hesaplandı */
  const yanX = X => AYAR.yan + 11 * nefesK(X) + 13 * hizK(X) + 21 * buyukK(X);
  const INIS = 11;   // son çatıda en az bakış açısı (derece): öndeki dam adamı örtmesin, kamera dama değmesin
  const dur = { X: null, Y: 0, geri: 0, al: 0, ruz: 0, uc: 0, t: 0 }, P = V(), H = V(), R = { p: P, h: H, fov: AYAR.fov, a: 0, odak: 50, e: 0, roll: 0 };
  const BAK = { doygun: 1.05, isikRenk: [1, 1, 1], karartma: 0.28 };
  /** Boşlukların iki dudağı tebeşirle çizilidir: yolun nerede koptuğu, nereye çizileceği uzaktan okunur */
  function dudak(oy) {
    if (!oy?.c3?.uzat) return; let son = null; const ciz = (x0, x1) => { const id = oy.c3.ekle({ hat, kalin: 0.046, tozsuz: true, renk: 0 }), n = Math.max(5, Math.round((x1 - x0) / 0.11)); for (let i = 0; i <= n; i++) { const X = x0 + (x1 - x0) * i / n, y = cati(X); if (y !== null) oy.c3.uzat(id, X, y + 0.026 + 0.014 * Math.sin(X * 5.3), 0.55); } oy.c3.bitir(id); };
    for (const z of zemin) { const a = z[0][0], c = z[z.length - 1][0]; if (son !== null && a - son > 0.7 && a > AYAR.basX) { ciz(Math.max(AYAR.basX - 1, son - 1.25), son - 0.02); ciz(a + 0.02, Math.min(c, a + 1.25)); } if (son === null || c > son) son = c; }
  }
  const bolum = {
    ad: 'cati', kalin: 0.086, hat, zemin, u, basla: { X: AYAR.basX, Y: cati(AYAR.basX) }, bitis, duraklar: [AYAR.basX, ...VERI.duraklar.filter(X => X > AYAR.basX + 1)].map(X => ({ X, Y: cati(X) })), tebesirler: (VERI.tebesirler || []).filter(q => q[0] > AYAR.basX + 1).map(([X, Y]) => ({ X, Y })).concat({ X: 119.9, Y: 9.9, renk: 2 }),
    cati, dip: X => ara(YD, X) - (o.oyun?.aktif ? 3.6 : 2.3),   // çatıların ardında gözden yitmeden tozlaşır; kendini kurtarmak için çiziyorsa biraz daha zamanı var
    T: X => X < 112 ? kar(AYAR.T0, AYAR.Tgun, kis((X - AYAR.basX) / (112 - AYAR.basX), 0, 1)) : kar(AYAR.Tgun, AYAR.T1, yum(122.5, bitis, X)),
    tehlikeX: AYAR.basX + AYAR.yagmurBas, tehlikeAd: 'yagmur', parca: 0.32, bereket: 1.2, hedefHiz: AYAR.hedefHiz, adimSes: 'cati', moduller: ['gok', 'sokak', 'bogaz'],
    /** Saçak freni: çatı eğimi adamı hızlandırıp boşluğa atmasın. Karşı çatıya uçarak yetişecekse ya da önünde çizgi varsa karışmaz. */
    dursun(g, oy) {
      if (inisT > 0) return true; if (ruz > 0.5 && g.X < AYAR.ruzgarUc) return false;
      if (!g.yerde || !(g.v > AYAR.sacakHiz) || (g.taban && !g.taban.zemin)) return false; const d = oy.d; let p = null; for (const z of zemin) if (g.X >= z[0][0] - 0.05 && g.X <= z[z.length - 1][0] + 0.05 && Math.abs(cizgiY(z, g.X) - g.Y) < 0.5) { p = z; break; } if (!p) return false;
      const [kx, ky] = p[p.length - 1], uz = kx - g.X; if (uz > (g.v * g.v - AYAR.sacakHiz * AYAR.sacakHiz) / 17 + 0.35) return false; if (d.destek(kx + 0.14, ky - 0.4, ky + 0.42) || d.destek(kx + 0.3, ky - 0.5, ky + 0.42)) return false;
      const q = p[p.length - 2], e = Math.atan2(ky - q[1], kx - q[0]); let x = kx, y = ky, vy = g.v * Math.sin(e); const vx = g.v * Math.cos(e); for (let i = 0; i < 60; i++) { const y0 = y; vy -= 13 * 0.03; x += vx * 0.03; y += vy * 0.03; if (d.destek(x, y, y0 + 0.02) && d.destek(x + 0.35, y - 0.6, y0 + 0.45)) return false; if (y < ky - 7) break; } return true;
    },
    /** Oyunun zaman çarpanı: büyük uçuşta ağır çekim, konmadan hemen önce açılır */
    agir: () => ucus ? kar(1, AYAR.ucusZk, yum(0.0, 0.10, ucus.t) * (1 - yum(ucus.sn - 0.22, ucus.sn - 0.08, ucus.t))) : 1,
    yanX,
    /** Yağmur yaklaştıkça bütün kare soğur */
    bak: () => { BAK.doygun = 1.05 - 0.20 * yakin; BAK.karartma = 0.28 + 0.16 * yakin; BAK.isikRenk[0] = 1 - 0.07 * yakin; BAK.isikRenk[1] = 1 - 0.02 * yakin; BAK.isikRenk[2] = 1 + 0.03 * yakin; return BAK; },
    sure: 0,
    kamera(k) {
      const dt = dur.X === null || k.t < dur.t || Math.abs(k.X - dur.X) > 9 ? 1e3 : Math.min(0.1, k.t - dur.t); dur.t = k.t; const y = (h, q) => 1 - Math.exp(-dt * h) * (q || 1), hiz = Math.abs(k.hiz || 0), kf0 = k.kafa || 0, yer = cati(k.X), havada = yer === null ? 1 : yum(0.25, 1.4, k.Y - yer);
      if (dt > 100) { dur.X = k.X; dur.Y = k.Y; dur.geri = 0; dur.al = 0; dur.ruz = 0; dur.uc = 0; } dur.X += (k.X - dur.X) * y(9); { const hy = gercekY === null || kf0 > 0.5 ? k.Y : gercekY; dur.Y += (hy - dur.Y) * y(havada > 0.5 ? 6 : 3.6); dur.Y = kis(dur.Y, hy - 1.3, hy + 0.9); } dur.geri += (yum(2.6, 7.5, hiz) - dur.geri) * y(0.9); dur.al += (havada * yum(2.5, 5.5, hiz) - dur.al) * y(1.6);
      dur.ruz += (hizK(k.X) * yum(3.6, 5.8, hiz) - dur.ruz) * y(2.6); dur.uc += ((ucus ? 1 : 0) - dur.uc) * y(ucus ? 1.6 : 1.1); const nk = nefesK(dur.X), hk = hizK(dur.X), bk = buyukK(dur.X), ucK = dur.uc;
      const X = dur.X, oran = k.oran || 16 / 9, dikey = yum(1.3, 0.62, oran), kf = k.kafa || 0, genis = kar(kar(AYAR.genis, AYAR.genisDik, dikey) * (1 + 0.30 * dur.geri * (1 - bk)) * (1 - 0.26 * nk - 0.10 * hk + kar(0.62, 0.42, dikey) * bk - 0.42 * ucK), kar(7.2, 3.1, dikey), kf), fov = kar(AYAR.fov, AYAR.fovDik, dikey) + ((13 * dur.ruz + 9 * bk) * kar(1, 0.7, dikey) - 3 * nk) * (1 - kf), d = genis * u / 2 / (Math.tan(fov * Math.PI / 360) * oran);
      const yx = ara(YX, X), yz = ara(YZ, X), yan = yanX(X) * Math.PI / 180, yk = Math.min(AYAR.yuksekEn, Math.max(AYAR.yuksek - 4 * dur.al - 3 * nk - 4 * dur.ruz - 7.5 * bk - 2 * ucK, ara(AC, X) + 2 - bk, kar(INIS, 18, dikey) * yum(122.6, 124.2, X))) * Math.PI / 180, eg = yk - kar(AYAR.egik, 4, dikey) * Math.PI / 180;
      // yatay bakış: hatta dik yön, denize doğru döndürülmüş
      const dx = yx * Math.sin(yan) + yz * Math.cos(yan), dz = yz * Math.sin(yan) - yx * Math.cos(yan), one = genis * (kar(kar(0.20, 0.15, dikey) + kar(0.12, 0.04, dikey) * bk + kar(0.07, 0.02, dikey) * Math.max(nk, hk), 0.12, kf) - kar(0.15, 0.06, dikey) * yakin * (1 - kf)), mx = ara(CX, X) + yx * one * u, mz = ara(CZ, X) + yz * one * u, my = VERI.y0 + (kar(dur.Y, ara(YY, X), 0.2 * (1 - kf)) + 0.5) * u, c = d * Math.cos(yk);
      P.set(mx - dx * c, my + d * Math.sin(yk), mz - dz * c); H.set(mx, P.y - c * Math.tan(eg), mz);
      P.x += 0.10 * Math.sin(k.t * 0.37); P.y += 0.12 * Math.sin(k.t * 0.53 + 1);
      R.fov = fov; R.odak = d; R.a = 0; R.e = X < 112 ? kar(AYAR.poz0, 0.62, kis((X - AYAR.basX) / (112 - AYAR.basX), 0, 1)) : kar(0.62, AYAR.poz1, yum(122.5, bitis, X)); R.roll = (-0.055 * dur.ruz + 0.030 * ucK * Math.sin(k.t * 0.9)) * (1 - kf); return R;
    },
    kur() { masal ||= gokYazi(o.b); if (!yag) yagmurKur(); if (!kus) kusKur(); if (!bulut && o.b) bulutKur(); if (yag) yag.visible = true; },
    /** Son çatının ucunda oyuncunun çizgisi varsa uçuşu o başlatır: adam üstünden koşar ya da kayar, ucundan fırlar */
    bitisBekle(g, oy) {
      const uc = zemin.reduce((e, z) => z[0][0] < bitis && z[z.length - 1][0] > e ? z[z.length - 1][0] : e, 0); if (bitB < 0) bitB = oy.ta; if (oy.ta - bitB > 2.2 || !g.yerde) return false;
      const T = g.taban; if (T && !T.zemin) return T.x1 > g.X + 0.16 && g.X < bitis + 2.4 && g.Y > cati(bitis - 0.3) - 2.8;
      return g.X < uc - 0.02 && oy.ta - bitB < 1.1 && !!oy.d?.liste?.some(L => !L.zemin && L.canli && L.x0 < uc + 0.2 && L.x1 > uc + 0.5);
    },
    /** Son çatıdan rıhtıma atlar; havada üç metreden Boğaz'ın devine büyür */
    CIKIS_SN: AYAR.cikisSn, cikis(t, { ilk, nokta }, hedef) { if (!sic || sic.h !== hedef) { sic = { h: hedef, f: sicrama({ ilk, nokta, u, hedef, T0: AYAR.T1, yon: [-1, 0] }) }; } U.uGuc.value = 1 - yum(0.0, 0.22, t); if (yag) yag.visible = t < 0.24; return sic.f(t); },
    basladi(oy) { bitB = -1; masal?.basla(); dudak(oy); U.uGuc.value = 1; bolum.tehlikeX = AYAR.basX + AYAR.yagmurBas; bolum.sure = 0; dur.X = null; gercekY = null; kusSifirla(); ucus = null; uctu = false; inisT = inisX = ruz = 0; esGizle(); },
    /** Can gidince: yağmur durağın gerisine çekilir */
    /** Düştüğü boşluktan toz yükselir: nerede yittiği çatıların üstünden okunur */
    oldu(sebep, oy) { if (sebep !== 'dus') return; const g = oy.g, i = kis(Math.round(g.X), 0, n - 1); oy.c3?.toz?.(g.X, Math.max(g.Y + 0.5, YD[i] - 0.35), hat, { n: 200, vx: 0.1, vy: 2.0, dagit: 0.8, yay: 0.22, bulut: 0.35 }); },
    geri(X) { bolum.tehlikeX = Math.min(bolum.tehlikeX, X - AYAR.geriCekil); },
    yenidenDogdu(cp) { if (cp.X < AYAR.basX + 1) masal?.yeniden(); bolum.geri(cp.X); ucus = null; uctu = false; inisT = inisX = ruz = 0; },
    /** oy: oyunun kendisi ({ g: { X, Y }, asama, ses }); yalnız koşarken ilerler */
    guncelle(dt, oy) {
      const g = oy.g || oy; gercekY = oy.g && !oy.adamGizli ? g.Y + Math.min(0, g.vy || 0) * 0.12 : null; const kos = !oy.asama || oy.asama === 'oyna', ar = g.X - bolum.tehlikeX; if (oy.asama === 'dustu' && oy.cp) bolum.tehlikeX += Math.min(0, oy.cp.X - AYAR.geriCekil - bolum.tehlikeX) * (1 - Math.exp(-dt * 4.5));   // yağmur bir karede yok olmaz, geri çekilir
      if (kos) { bolum.sure += dt; if (bolum.sure > AYAR.yagmurBekle) bolum.tehlikeX += dt * kar(AYAR.yagmurYavas, AYAR.yagmurHizli, yum(AYAR.yagmurYakin, AYAR.yagmurUzak, ar)) * (ar > 24 ? 1 + (ar - 24) * 0.25 : 1); }
      const y = yum(12, 3.5, ar); yakin += (y - yakin) * (1 - Math.exp(-dt * 1.5)); if (oy.ses && (sesT -= dt) < 0) { sesT = 0.15; oy.ses.olay?.('yagmur', { siddet: 0.12 + 0.95 * yakin }); oy.ses.gerilim?.(0.75 * yum(9, 2.5, ar)); }
      masal?.guncelle(dt, oy, ar); hareket(dt, g, oy); kusla(dt, g, oy); esle(dt, g); o.yagmurX = bolum.tehlikeX; const X = bolum.tehlikeX, q = kis(X, 0, BOY); hat.yer(q, 0, U.uOn.value); const yx = ara(YX, q), yz = ara(YZ, q); U.uIler.value.set(yx, 0, yz); U.uNor.value.set(yz * -1, 0, yx); if (X < 0) U.uOn.value.addScaledVector(U.uIler.value, X * u);
      U.uTaban.value = VERI.y0 + (ara(YY, q) - 4.5) * u; U.uZ.value += dt; if (U.uZ.value > 600) U.uZ.value -= 600; U.uSer.value = (0.30 + 0.70 * yakin) * (1 - 0.75 * buyukK(g.X)); islat(dt, oy);
    },
    kapat() { masal?.kapat(); masal = null; if (yag) { yag.removeFromParent(); yag.geometry.dispose(); yag.material.dispose(); yag = null; } if (kus) { kus.removeFromParent(); kus.geometry.dispose(); kus.material.dispose(); kus = null; } if (es) { es.removeFromParent(); es.geometry.dispose(); es.material.dispose(); es = null; } if (bulut) { bulut.removeFromParent(); bulut.geometry.dispose(); bulut.material.dispose(); bulut = null; } { const W = o.c3?.U?.uIslak?.value; if (W) W.w = 0; } o.oyun?.ses?.olay?.('yagmur', { siddet: 0 }); o.oyun?.ses?.gerilim?.(0); },
  };
  return bolum;
}

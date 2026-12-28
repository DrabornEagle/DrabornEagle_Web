// Masal yol boyunca sürer: "Az gitmiş," sınıfın yeşil duvarında, "uz gitmiş," çatıların göğünde. (Başı bolum_tahta.js: "Bir varmış, kafası yokmuş.")
import * as THREE from 'three';
import { Hat } from './hat.js';
import { diz } from '../yazi/yazi.js';
import { gokGLSL } from '../sahne/gok.js';
import { SINIF } from '../cekirdek/dunya.js';
const V = () => new THREE.Vector3(), kis = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x, yum = (a, b, x) => { const t = kis((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const SES = { x: 0.25, siddet: 0.32 };                                   // kalem sesi kısık: söz arkada yazılır

// ---- Duvar: tahtanın sağı, gönyenin altı, prizin solu --------------------------------------------------
export const DUVAR = { metin: 'Az gitmiş,', x: 2.27, y: 1.235, boy: 0.108, dik: { metin: 'Az\ngitmiş,', x: 2.26, y: 1.365, boy: 0.094, ara: 2.05 }, kalin: 0.128, z: SINIF.z0 + 0.006, bekle: 0.10, sure: 1.15, tohum: 23 };   // x, y: yazının solu ve taban çizgisi (m); boy: küçük harf (m); dik ekranda iki satır: adam koşarken kadrajda kalsın; kalin: harf boyunun payı
/** Duvara elle yazar. Çizgi 3B tebeşirdir: sınıfın ışığını ve gölgesini alır, ek çizim çağrısı yok; bölüm değişince c3.temizle() ile gider */
export function duvarYazi() {
  const D = DUVAR, u = 0.20, hat = new Hat([[0, 0, D.z], [4, 0, D.z]], { u, taraf: 1 }); let z = null, t = -1, id = 0, no = 0, i = 0, c3 = null;
  const birak = () => { if (id && c3) c3.bitir(id); id = 0; };
  return {
    hat, get z() { return z; }, get bitti() { return t < 0; },
    basla(oy) { birak(); c3 = null; t = -1; if (!oy?.c3?.uzat) return; c3 = oy.c3; const A = oy.oran < 1 ? D.dik : D; if (z?.metin !== A.metin) z = diz(A.metin, { x: A.x, y: A.y, boy: A.boy, satirAra: A.ara || 2.6, sure: D.sure, tohum: D.tohum, titreme: 0.9 }); t = -D.bekle; no = i = 0; this.acik = true; },
    acik: false,
    guncelle(dt, oy) {
      if (!this.acik || !(dt > 0) || (t < 0 && oy.asama === 'kafa')) return; t += dt; let yaz = false; const W = z.vurus;
      while (no < W.length) { const v = W[no], n = v.x.length; if (v.t[i] > t) break; if (i === 0) id = c3.ekle({ hat, kalin: z.boy * D.kalin / u, renk: 0 }); while (i < n && v.t[i] <= t) { c3.uzat(id, v.x[i] / u, v.y[i] / u, kis((v.p[i] * v.k[i] - 0.45) / 0.75)); i++; yaz = true; } if (i < n) break; birak(); no++; i = 0; }
      if (yaz) oy.ses?.olay?.('yazi', SES); if (no >= W.length) this.acik = false;
    },
    kapat() { birak(); this.acik = false; c3 = null; },
  };
}

// ---- Gök: denizin ve karşı kıyının üstü ----------------------------------------------------------------
export const GOK = { metin: 'uz gitmiş,', uzak: 1500, bekle: 0.45, sure: 1.35, kal: 5.3, dagil: 1.3, yagmur: 3.6, tohum: 23,      // kal: bu saniyede dağılmaya başlar; yagmur: kenar adama bu kadar (adam boyu) yaklaşırsa hemen
  yatay: { x: 0.02, y: 0.745, en: 0.80, boy: 0.36 }, dik: { x: 0.0, y: 0.50, en: 1.30, boy: 0.24 } };                              // ekran payı (-1..1): orta nokta, en çok en ve boy
/** Kameranın göğünde asılı durur, adam koşarken gecikerek gelir. b: film bağlamı (yoksa boş) */
export function gokYazi(b) {
  if (!b?.yazi?.Levha) return null;
  const A = GOK, dz = diz(A.metin, { x: 0, y: 0, boy: 0.074, sure: A.sure, tohum: A.tohum, titreme: 0.5 }), k = dz.kutu, L = new b.yazi.Levha([{ vurus: dz.vurus, kutu: k, T0: 0, kalin: 0.0125 }], { o: V(), u: new THREE.Vector3(1, 0, 0), v: new THREE.Vector3(0, 1, 0) }, { pm: 1400 }), o = L.o, ox = (k.x0 + k.x1) / 2, oy_ = (k.y0 + k.y1) / 2;
  L.d.removeFromParent(); L.d.material.dispose();                         // mercek kapalı: derinlik geçişi gereksiz, tek çizim çağrısı
  o.renderOrder = 5.5; o.visible = false; o.name = 'masal'; o.matrixAutoUpdate = false;                                        // yağmur perdesinin, tozun ve adamın arkasında
  Object.assign(L.u, { uGece: b.gok.uGece, uGunes: b.gok.uGunes, uKam: b.U.uKam });
  o.material.fragmentShader = /* glsl */`precision highp float; precision highp int; ${gokGLSL} in vec4 k; in vec3 wp; uniform sampler2D t; uniform float sol; uniform vec3 uKam; out vec4 o; ${GUR}
    void main(){ float b = texture(t, k.zw).r, h = texture(t, k.zw, 4.2).r; if(b < 0.012 && h < 0.012) discard; float n = 0.5*gu(k.xy*90.0) + 0.5*gu(k.xy*420.0), kal = sol > 0.0 ? smoothstep(sol*1.3 - 0.3, sol*1.3, 0.001 + n) : 1.0;
      float gr = 0.6*gu(k.xy*260.0) + 0.4*gu(k.xy*620.0), a = smoothstep(gr*0.55, gr*0.55 + 0.42, b)*0.96*kal, g = 0.52*smoothstep(0.0, 0.50, h)*(1.0 - smoothstep(0.0, 0.5, sol));
      vec3 Q = gokRengi(normalize(wp - uKam)); float l = dot(Q, vec3(0.3, 0.6, 0.1)); vec3 T = (mix(Q, vec3(l), 0.55)*0.9 + 1.15*max(l, 0.6))*vec3(1.0, 0.985, 0.95); float A = a + g*(1.0 - a); if(A < 0.004) discard;   // tebeşir hep arkasındaki gökten açık; çevresinde hafif bir koyuluk
      o = vec4((T*a + Q*vec3(0.44, 0.41, 0.46)*g*(1.0 - a))/A, A); }`;
  b.sahne.add(o);
  const u = 3, tz = new Hat([[0, 0, 0], [1, 0, 0]], { u: 1, taraf: 1 }), ileri = V(), sag = V(), yuk = V(), yer = V(), ist = V(), TOZ = { n: 2, vx: 0.9, vy: 0.25, dagit: 0.55, yay: 0.05, bulut: 0.10 }; let t = -1, sol = -1, S = 1, U = u, bekliyor = false;
  /** Ekrandaki yerine koy. f: 1 hemen, küçükse gecikerek */
  function koy(K, oran, f) {
    const A0 = oran < 1 ? A.dik : A.yatay, uz = A.uzak, tn = Math.tan(K.fov * Math.PI / 360); ileri.subVectors(K.h, K.p).normalize(); sag.set(-ileri.z, 0, ileri.x).normalize(); yuk.crossVectors(sag, ileri).normalize();
    const s = uz * tn * Math.min(oran * A0.en / (k.x1 - k.x0), A0.boy / (k.y1 - k.y0)); S = f === 1 ? s : S + (s - S) * f; U = uz * tn / 7.5; ist.copy(ileri).multiplyScalar(uz).addScaledVector(yuk, uz * tn * A0.y).addScaledVector(sag, uz * tn * oran * A0.x); if (f === 1) yer.copy(ist); else yer.lerp(ist, f);
    const e = o.matrix.elements, x = yer.x + K.p.x - (sag.x * ox + yuk.x * oy_) * S, y = yer.y + K.p.y - (sag.y * ox + yuk.y * oy_) * S, z = yer.z + K.p.z - (sag.z * ox + yuk.z * oy_) * S;
    e[0] = sag.x * S; e[1] = sag.y * S; e[2] = sag.z * S; e[4] = yuk.x * S; e[5] = yuk.y * S; e[6] = yuk.z * S; e[8] = -ileri.x * S; e[9] = -ileri.y * S; e[10] = -ileri.z * S; e[12] = x; e[13] = y; e[14] = z; e[3] = e[7] = e[11] = 0; e[15] = 1; o.matrixWorldNeedsUpdate = true;
  }
  /** Harflerin kendisi toza döner: yazının üstünden tane kaldır */
  function tozla(c3, n) {
    if (!c3?.toz) return; const P = tz.P, e = o.matrix.elements, B = 40 * U; tz.u = U; P[0][0] = e[12]; P[0][1] = P[1][1] = e[13]; P[0][2] = e[14]; P[1][0] = e[12] + sag.x * B; P[1][2] = e[14] + sag.z * B; tz.S[1] = tz.boy = 40;
    for (let i = 0; i < n; i++) { const v = dz.vurus[Math.random() * dz.vurus.length | 0], j = Math.random() * v.x.length | 0; c3.toz(v.x[j] * S / U, v.y[j] * S / U, tz, TOZ); }
  }
  return {
    o, levha: L, dz, get t() { return t; }, get sol() { return sol; },
    /** Bölüm açılınca: baştan yaz */
    basla() { t = 0; sol = -1; bekliyor = false; L.u.sol.value = 0; o.visible = false; },
    /** Can bölümün ilk durağında gidince söz yeni kafayla birlikte yeniden yazılır */
    yeniden() { t = -1; sol = -1; o.visible = false; bekliyor = true; },
    guncelle(dt, oy, yagmurAra = 99) {
      if (bekliyor && oy.asama === 'oyna') this.basla(); if (t < 0 || !oy.k || (t < A.bekle && oy.asama === 'kafa')) return; t += dt; const T = t - A.bekle; koy(oy.k, oy.oran, T < 0.1 ? 1 : 1 - Math.exp(-dt * 3.2));
      if (T > 0) { o.visible = true; L.guncelle(b.r, T); if (T < A.sure && dz.uc(T).temas) oy.ses?.olay?.('yazi', SES); }
      if (sol < 0 && T > 0 && (t > A.kal || yagmurAra < A.yagmur && T > A.sure + 0.6 || oy.asama === 'dustu' || oy.asama === 'gecis')) sol = 0;
      if (sol >= 0) { sol += dt / A.dagil; L.u.sol.value = kis(sol); if (sol < 0.75) tozla(oy.c3, Math.min(14, 1 + dt * 600 | 0)); if (sol >= 1) { o.visible = false; t = -1; sol = -1; } }
    },
    kapat() { o.removeFromParent(); o.geometry.dispose(); o.material.dispose(); L.rt.dispose(); L.ag.g.dispose(); /* vuruş gölgelendiricisi bırakılmaz: yeniden açılınca derleme takılması olmasın */ t = -1; bekliyor = false; },
  };
}
const GUR = /* glsl */`float r1(vec2 p){ vec3 q = fract(vec3(p.xyx)*0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y)*q.z); } float gu(vec2 p){ vec2 i = floor(p), f = p - i; f = f*f*(3.0 - 2.0*f); return mix(mix(r1(i), r1(i + vec2(1,0)), f.x), mix(r1(i + vec2(0,1)), r1(i + vec2(1,1)), f.x), f.y); }`;

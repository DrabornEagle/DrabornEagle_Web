// 6. bölüm: son. Kara delik sınıftaki tahtada bir tebeşir resmi; elinde silgi var. Sarmalı silersen adam kurtulur, silmezsen göbeğe gömülür.
// Silgi gerçek: iz b.elIz üzerinden tahtanın kendi silmesine gider (nesne/tahta/silme.js). Ne kadar silindiği işlemcide 64x32 kaba ızgarada tutulur.
import * as THREE from 'three';
import { Hat } from './hat.js';
import { Z, kis, yum, kar } from '../cekirdek/plan.js';
import { TAHTA, OLUK } from '../cekirdek/dunya.js';
import { MERKEZ } from '../cekirdek/desen.js';
import { SILGI } from '../cekirdek/kalem.js';
import { titre } from '../cekirdek/kamera.js';
import { dokulKur, dokumGLSL, DOKUM } from '../nesne/tahta/dokul.js';
const V = (x, y, z) => new THREE.Vector3(x, y, z), U = 0.20, W = TAHTA.x1 - TAHTA.x0, H = TAHTA.y1 - TAHTA.y0, RAD = Math.PI / 180;
export const AYAR = {
  esik: 0.45,         // sarmalın bu kadarı silinince adam kurtulur
  sure: 19,           // silmeye başladıktan sonra yutulma süresi (sn). Benzetim: 19 ile acemi kazanır, 3-4 saniye oyalanan yüzde 5-10 kaybeder; esik 0,54 ve sure 15 ile acemilerin yüzde 70'i kaybediyordu
  gorunen: 1.3,       // gözle görülen silme, sayılandan bu kadar güçlü
  guc: 0.34,          // silginin bir geçişte aldığı pay: düşükse daha çok sürtmek gerekir (1 = filmdeki silgi)
  geri: 0.30,         // silinen her pay adamı göbekten bu kadar geri çeker
  gev: 0.80,          // eşikte çekimin ne kadarı kalkmış olur
  r0: 1.45, r1: 0.14, // adamın göbekten uzaklığı: başta ve yutulurken (adam boyu)
  don: 1.9,           // göbeğe varana dek kaç radyan döner
};
/** Son bölümün duruşu: tahtanın tam karşısı. { p, h, fov, a, odak, e, q } ; yazi: 0 sarmal kadrajı, 1 son söz kadrajı */
export function sonKamera(oran = 16 / 9, yazi = 0) {
  const f = Math.max(1, 1.52 / (1.78 * oran)), fov = 2 * Math.atan(Math.tan(17 * RAD) * f) / RAD, x = MERKEZ[0] - (oran > 1 ? 0.10 * (1 - yazi) : 0), y = kar(1.525, 1.41, yazi), z = TAHTA.z + kar(2.911, 2.42, yazi);
  return { p: V(x, y, z), h: V(x, y, 0), fov, a: 0.008, odak: z - TAHTA.z, e: 0.35, q: new THREE.Quaternion() };
}
// sarmalın kaba yoğunluğu (0..1): halkanın zarfı ve iki ana kol; desen.js'teki desenin işlemcideki sade eşi
function sarmal(x, y) { const dx = x - MERKEZ[0], dy = y - MERKEZ[1], r = Math.hypot(dx, dy); if (r < 0.29 || r > 1.2) return 0; const s = Math.atan2(dy, dx) + 3.1 * Math.log(r / 0.30); return Math.exp(-Math.pow(Math.max(r - 0.35, 0) / 0.27, 1.5)) * (0.30 + 0.70 * Math.pow(0.5 + 0.5 * Math.cos(2 * s), 2)); }

export const NX = 64, NY = 32;
export class SilIzgara {
  constructor() { this.agirlik = new Float32Array(NX * NY); this.kalan = new Float32Array(NX * NY); this.top = 0; for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) { const w = sarmal(TAHTA.x0 + (i + 0.5) / NX * W, TAHTA.y0 + (j + 0.5) / NY * H); this.agirlik[j * NX + i] = w; this.top += w; } this.bastan(); }
  bastan() { this.kalan.fill(1); this.silinen = 0; }
  /** Silginin (x0,y0)->(x1,y1) kayması (tahta metresi); aci: uzun kenarın yönü */
  gec(x0, y0, x1, y1, aci, guc) {
    const L = Math.hypot(x1 - x0, y1 - y0); if (L < 1e-5) return 0; const c = Math.cos(aci), s = Math.sin(aci), a = SILGI.en / 2, b = SILGI.boy / 2, n = Math.max(1, Math.ceil(L / 0.02)), al = 1 - Math.exp(-50 * guc * L / n), R = a + 0.03; let once = this.silinen;
    for (let k = 0; k < n; k++) { const u = (k + 0.5) / n, cx = x0 + (x1 - x0) * u, cy = y0 + (y1 - y0) * u, i0 = Math.max(0, Math.floor((cx - R - TAHTA.x0) / W * NX)), i1 = Math.min(NX - 1, Math.floor((cx + R - TAHTA.x0) / W * NX)), j0 = Math.max(0, Math.floor((cy - R - TAHTA.y0) / H * NY)), j1 = Math.min(NY - 1, Math.floor((cy + R - TAHTA.y0) / H * NY));
      for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) { let ic = 0; for (let q = 0; q < 4; q++) { const px = TAHTA.x0 + (i + 0.25 + 0.5 * (q & 1)) / NX * W - cx, py = TAHTA.y0 + (j + 0.25 + 0.5 * (q >> 1)) / NY * H - cy; if (Math.abs(px * c + py * s) < a && Math.abs(-px * s + py * c) < b) ic++; } if (!ic) continue; const m = j * NX + i, d = this.kalan[m] * al * ic / 4; this.kalan[m] -= d; this.silinen += d * this.agirlik[m] / this.top; } }
    return this.silinen - once;
  }
  kalanYer(x, y) { const i = kis(Math.floor((x - TAHTA.x0) / W * NX), 0, NX - 1), j = kis(Math.floor((y - TAHTA.y0) / H * NY), 0, NY - 1); return this.kalan[j * NX + i]; }
}

/** Kurtuluşta sarmalın kalanı toz olup dökülür: gölgelendirici tozu tahtadan alır, taneler aynı anda aynı yerden düşer. Tahta modülünün malzemesine bir kez eklenir; uSar < 0 iken hiçbir şey değişmez. */
export function sonHazirla(b) { // yüklemede bir kez çağrılırsa 6. bölümün başında derleme takılması olmaz
    const m = b.moduller.tahta.kok.children.find(o => o.material?.uniforms?.gal).material; if (m.uniforms.uSar) return m; m.uniforms.uSar = { value: -1 };
     m.fragmentShader = m.fragmentShader.replace('void main(){\n  vec2 m = wp.xy', 'uniform float uSar;\nvoid main(){\n  vec2 m = wp.xy').replace('  // panel ek yeri', `  if(uSar > 0.0){ float td = dokumAni(m) + 0.22*(mix(mk.a*mk.a, 0.5, K) - 0.5), gon = smoothstep(td - 0.06, td + 0.12, uSar), perde = 0.0, ser = fract(eleman() + uSar*613.7), hz = 1.6 + 5.0*(0.6*dg2(vec2(m.x*330.0, 1.0)) + 0.4*dg2(vec2(m.x*90.0, 5.0)));
      for(int i=0;i<10;i++){ float ge = (float(i) + ser)/10.0*0.55; vec2 m2 = m + vec2((dg2(vec2(m.x*120.0, m.y*3.0 + ge)) - 0.5)*0.03*ge, 0.5*hz*ge*ge + 0.05*ge); if(m2.y > ${TAHTA.y1.toFixed(3)}) break; float a = uSar - ge - dokumAni(m2); perde += textureLod(rt, (m2 - ORG)/BOY, 1.0).g*smoothstep(0.0, 0.02, a)*exp(-max(a, 0.0)/0.07)*(1.0 - 0.9*ge); }
      iz.g = mix(iz.g, iz.g*0.055, gon) + perde*0.10*(0.15 + 1.7*smoothstep(0.3, 0.8, dg2(m*vec2(760.0, 90.0)))); }
  // panel ek yeri`); m.needsUpdate = true; return m;
}
/** Bir kez kurulur, bolum kapaninca gizlenir: finalin acilisinda yeniden kurmak ve golgelendirici derlemek 72 ms takiliyordu */
const HAZIR = new WeakMap();
export class SarmalDokum {
  constructor(b, n = 60000) {
    const tahta = b.moduller.tahta, m = sonHazirla(b); this.uT = m.uniforms.uSar; this.isit = 4;
    // taneler: filmdeki dökülmenin aynı parçacıkları, kaynağı sarmalın kolları
    const R = b.yazi.rastgele(4242), D = []; let dene = 0; while (D.length < 5000 && dene++ < 200000) { const a = R() * 6.2832, r = 0.29 + 0.75 * R(), x = MERKEZ[0] + r * Math.cos(a), y = MERKEZ[1] + r * Math.sin(a); if (y > TAHTA.y1 - 0.01 || y < TAHTA.y0 + 0.01 || x > TAHTA.x1 || R() * 0.8 > sarmal(x, y) * r) continue; const t = 0.012; D.push([x, y, x - Math.sin(a) * t, y + Math.cos(a) * t, 0, 0, 0, 0, 0.012]); }
    const sahte = Object.create(b); sahte.U = { ...b.U, uT: this.uT }; this.o = dokulKur(sahte, { D }, m.uniforms, { n }); tahta.kok.add(this.o); this.asil = this.o.geometry.attributes.a.array.slice();
  }
  /** izgara: silinmiş yerlerden tane çıkmaz */
  basla(izgara) { const A = this.o.geometry.attributes.a, d = A.array; d.set(this.asil); for (let i = 0; i < d.length; i += 4) if (izgara && izgara.kalanYer(d[i], d[i + 1]) < 0.25 + 0.5 * d[i + 2]) d[i + 1] = -50; A.needsUpdate = true; this.o.visible = true; this.uT.value = DOKUM[0]; }
  guncelle(dt) { if (this.uT.value < 0) { if (this.isit > 0 && --this.isit === 0) this.o.visible = false; return; } if (this.uT.value > 0) { this.uT.value += dt; if (this.uT.value > DOKUM[0] + 6) this.o.visible = false; } }
  bastan() { this.uT.value = -1; this.o.visible = true; this.isit = 4; }      // birkaç kare görünür kalır (taneler doğmamış): gölgelendirici baştan derlenir
}
/** Sarmalın hala çektiği: kollar boyunca göbeğe akan toz taneleri (tahtanın hemen önünde). guc: 0..1 */
export class Akis {
  constructor(b, n = 1400) {
    const A = new Float32Array(n * 3), R = b.yazi.rastgele(515); for (let i = 0; i < n * 3; i++) A[i] = R(); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(A, 3)); this.u = { t: { value: 0 }, guc: { value: 0 }, h: { value: 1080 }, ...b.isik.U };
    const m = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, uniforms: this.u, transparent: true, depthWrite: false, vertexShader: `precision highp float; precision highp int; uniform float t, guc, h; out vec4 r; ${b.isikGLSL}
      void main(){ float u = fract(position.x + t*(0.10 + 0.07*position.z)), q = 0.80*pow(1.0 - u, 0.60) + 0.02, a = (position.y < 0.5 ? 0.0 : 3.14159) + (fract(position.y*2.0) - 0.5)*1.5 - 3.1*log(q/0.30); vec3 p = vec3(${MERKEZ[0].toFixed(3)} + q*cos(a), ${MERKEZ[1].toFixed(3)} + q*sin(a), ${(TAHTA.z + 0.004).toFixed(4)} + 0.010*position.z);
        gl_Position = projectionMatrix*viewMatrix*vec4(p, 1.0); float iri = pow(fract(position.z*7.31), 3.0), cap = mix(0.0011, 0.0034, iri), px = cap*projectionMatrix[1][1]*h*0.5/gl_Position.w; gl_PointSize = max(px, 1.6); float ic = smoothstep(0.03, 0.10, q)*smoothstep(0.0, 0.12, u);
        r = vec4(vec3(0.86, 0.85, 0.80)*(ortam(p, vec3(0,0,1)) + gRenk*gGun*0.10*gunesGorur(p)), ic*guc*min(1.0, px*px/2.56)*(p.y < ${TAHTA.y1.toFixed(3)} && p.y > ${TAHTA.y0.toFixed(3)} ? 0.9 : 0.0)); }`,
      fragmentShader: `precision highp float; in vec4 r; out vec4 o; void main(){ float a = r.a*smoothstep(1.0, 0.4, length(gl_PointCoord*2.0 - 1.0)); if(a < 0.004) discard; o = vec4(r.rgb, a); }` });
    this.o = new THREE.Points(g, m); this.o.frustumCulled = false; this.o.renderOrder = 9; this.o.visible = false; b.sahne.add(this.o); this.b = b;
  }
  guncelle(dt, guc) { this.u.t.value += dt * (0.35 + 0.9 * guc); this.u.guc.value += (guc - this.u.guc.value) * (1 - Math.exp(-dt * 2.5)); this.u.h.value = this.b.motor.h; this.o.visible = this.u.guc.value > 0.01; }
  kapat() { this.o.removeFromParent(); this.o.geometry.dispose(); this.o.material.dispose(); }
}
void dokumGLSL;

export function bolumSon(o = {}) {
  const b = o.b, olay = o.olay || (() => {}), hat = new Hat([[TAHTA.x0, TAHTA.y0, TAHTA.z + 0.001], [TAHTA.x1, TAHTA.y0, TAHTA.z + 0.001]], { u: U }), izg = new SilIzgara(); hat.M = new THREE.Matrix4().set(U, 0, 0, TAHTA.x0 - MERKEZ[0], 0, U, 0, TAHTA.y0 - MERKEZ[1], 0, 0, U, 0, 0, 0, 0, 1);      // M: Serit için (kökeni MERKEZ)
  const HX = (MERKEZ[0] - TAHTA.x0) / U, HY = (MERKEZ[1] - TAHTA.y0) / U, YER = (OLUK.y + 0.002 - TAHTA.y0) / U;
  const adam = { X: 0, Y: 0, vx: 0, vy: 0, egim: 0, durum: 'tutun', yon: 1, bak: [HX, HY], tut: null, olcek: 1, aci: 0, gor: 1 }, S = { evre: 'sil', t: 0, te: 0, T: Z('donus', 7.6), g: 0, yaz: 0 }, el = { x: 1.0, y: 1.2, bas: false, silgi: true, aci: 0.3, w: 0, hiz: 0 }, hedef = { x: 1.0, y: 1.2, bas: false }; let iz = null, dokum = null, akis = null;
  const evreGec = e => { S.evre = e; S.te = 0; olay('evre', { bolum: 'son', evre: e }); };
  const icinde = (x, y) => x > TAHTA.x0 + 0.01 && x < TAHTA.x1 - 0.01 && y > TAHTA.y0 + 0.01 && y < TAHTA.y1 - 0.01;

  /** Kimse silmediyse silgi bir iki kez kendisi gösterir: sarmalın sağ kolunda kısa, gerçek bir sürtme. İmleç oynarsa bırakır. */
  const goster = { x: 0, y: 0, bas: false }; function ipucu(dt) {
    if (Math.hypot(hedef.x - S.ox, hedef.y - S.oy) > 0.004) { S.ox = hedef.x; S.oy = hedef.y; S.oynadi = S.t; } if (hedef.bas) S.dokundu = true; if (S.dokundu || S.evre !== 'sil' || S.t < 2.2 || S.t - S.oynadi < 1.1 || S.ipT > 6.4) return null;
    S.ipT += dt; const t = S.ipT % 3.2, a = (38 - 76 * yum(0.7, 1.9, t)) * RAD, r = 0.50 + 0.07 * Math.sin(Math.max(0, t - 0.7) * 15), g = yum(0, 0.6, t) * (1 - yum(2.3, 3.0, t)); goster.x = kar(hedef.x, MERKEZ[0] + r * Math.cos(a), g); goster.y = kar(hedef.y, MERKEZ[1] + r * Math.sin(a), g); goster.bas = t > 0.7 && t < 2.0; return goster;
  }
  function silgiSur(dt) { // imleç silgidir: oyun koordinatı hedef.x, y tahta metresi
    const hd = ipucu(dt) || hedef, px = el.x, py = el.y, k = 1 - Math.exp(-dt * (hd.bas ? 38 : 22)); el.x += (hd.x - el.x) * k; el.y += (hd.y - el.y) * k; const dx = el.x - px, dy = el.y - py, d = Math.hypot(dx, dy); el.hiz = d / Math.max(dt, 1e-3); el.w += ((S.evre === 'sil' && S.t > 0.25 || S.evre === 'kurtuldu' ? 1 : 0) - el.w) * (1 - Math.exp(-dt * (S.t < 1.4 ? 4.5 : 8)));
    // uzun kenar süpürme yönüne diktir
    if (d > 1e-4) { let h = Math.atan2(dy, dx) + Math.PI / 2; while (h - el.aci > Math.PI / 2) h -= Math.PI; while (h - el.aci < -Math.PI / 2) h += Math.PI; el.aci += (h - el.aci) * (1 - Math.exp(-d / 0.10)); }
    el.bas = hd.bas && S.evre === 'sil' && icinde(el.x, el.y);
    if (el.bas) { if (!iz) { iz = { tur: 'sil', n: [[el.x, el.y, AYAR.guc * AYAR.gorunen, el.aci]], T: S.T, aci: el.aci }; b?.elIz.push(iz); } else { const s = iz.n[iz.n.length - 1]; if (Math.hypot(el.x - s[0], el.y - s[1]) > 0.006) { iz.n.push([el.x, el.y, AYAR.guc * AYAR.gorunen, el.aci]); const once = S.sil; izg.gec(s[0], s[1], el.x, el.y, el.aci, AYAR.guc); S.sil = kis(izg.silinen / AYAR.esik); S.geri += Math.max(0, S.sil - (once || 0)) * AYAR.geri; if (Math.floor(S.sil * 4) > Math.floor((once || 0) * 4)) olay('silindi', { pay: S.sil }); } } if (b) b.elSurum++; } else iz = null;
  }
  function adamKoy() { // göbekte: S.g 0 (kenarda asılı) .. 1 (yutuldu)
    const g = S.g, r = kar(AYAR.r0, AYAR.r1, Math.pow(g, 1.15)), a = 112 * RAD - AYAR.don * g * g, sal = Math.sin(S.t * 2.1) * (0.05 + 0.10 * g); adam.olcek = kar(1, 0.42, Math.pow(g, 2.2)); adam.aci = (a - 112 * RAD) * 0.85 + sal * 0.6; const ex = HX + r * Math.cos(a), ey = HY + r * Math.sin(a); (adam.tut ||= [0, 0])[0] = ex; adam.tut[1] = ey; adam.X = ex; adam.Y = ey - 1.0; adam.egim = 0; adam.durum = 'tutun'; }
  function guncelle(dt, k = {}) {
    dt = Math.max(0, Math.min(dt, 0.05)); if (k.oran) S.oran = k.oran; S.t += dt; S.te += dt; const e = S.evre; silgiSur(dt); dokum?.guncelle(dt); akis?.guncelle(dt, e === 'sil' || e === 'yutuldu' ? 1 - 0.75 * (S.sil || 0) : 0); if (b) b.el = el.w > 0.002 ? el : null;
    if (S.T < Z('donus', 10) && e !== 'yazi') S.T = Math.min(Z('donus', 10), S.T + dt);
    if (e === 'sil') { S.sil = kis(izg.silinen / AYAR.esik); const cek = 1 - AYAR.gev * S.sil; S.g += dt / AYAR.sure * cek * (el.bas ? 0.6 : S.dokundu ? 1 : 0.62); { const q = S.geri * (1 - Math.exp(-dt * 5)); S.geri -= q; S.g = Math.max(0, S.g - q); } o.ses?.gerilim?.(Math.round(kis(S.g * 1.1 - 0.1) * 20) / 20); if (S.g > 0.55 && !S.telas) { S.telas = true; olay('saskin', {}); } adam.bak[0] = S.dokundu ? (el.x - TAHTA.x0) / U : HX; adam.bak[1] = S.dokundu ? (el.y - TAHTA.y0) / U : HY; adamKoy(); if (izg.silinen >= AYAR.esik) { adam.vx = 0.5; adam.vy = 1.6; adam.X += Math.sin(adam.aci) * adam.olcek; adam.Y = adam.tut[1] - Math.cos(adam.aci) * adam.olcek; adam.tut = null; dokum?.basla(izg); iz = null; o.ses?.gerilim?.(0); evreGec('kurtuldu'); olay('kurtuldu', { silinen: izg.silinen, sure: S.t }); } else if (S.g >= 1) { evreGec('yutuldu'); olay('yutuldu', { silinen: izg.silinen }); o.oldur?.('delik'); } }
    else if (e === 'yutuldu') { adam.olcek = 0.42 * (1 - yum(0, 0.6, S.te)); adam.gor = 1 - yum(0.3, 0.6, S.te); adam.aci -= dt * 6; }
    else { // serbest: yerçekimi geri geldi; oluğa iner, durur, yazıya bakar
      if (S.te > 0.35 || e !== 'kurtuldu') { if (!S.indi) { adam.vy -= 9.81 / U * 0.42 * dt; adam.Y += adam.vy * dt; adam.X += adam.vx * dt; adam.aci *= Math.exp(-dt * 6); adam.olcek += (1 - adam.olcek) * (1 - Math.exp(-dt * 5)); adam.durum = 'hava'; if (adam.Y <= YER) { adam.Y = YER; S.indi = true; adam.vx = adam.vy = 0; adam.aci = 0; adam.olcek = 1; S.indiT = S.t; olay('indi', { hiz: 9 }); } } else { adam.durum = 'dur'; adam.bak[0] = (el.x - TAHTA.x0) / U; adam.bak[1] = (el.y - TAHTA.y0) / U; const q = S.t - S.indiT; if (q > 0.55 && S.jest < 1) { S.jest = 1; o.oyun?.adam?.jest?.('sevin'); olay('sevin', {}); } else if (q > 2.4 && S.jest < 2) { S.jest = 2; o.oyun?.adam?.jest?.('el_salla', 2.2); } } }
      if (e === 'kurtuldu' && S.te > 5.2) { evreGec('sessiz'); }
      else if (e === 'sessiz' && S.te > 1.2) { S.T = Z('silgi', 0.35); if (b) b.kalemEl = null; evreGec('yazi'); S.yazT = -1; }
      else if (e === 'yazi') { S.T = Math.min(Z('silgi', 7.6), S.T + dt); S.yaz = yum(0, 3.5, S.te); if (b?.kalem?.temas && S.te - (S.yazT ?? -1) > 0.26) { S.yazT = S.te; olay('yazi', { x: 0.2 }); } adam.bak[0] = HX; adam.bak[1] = HY; if (S.T >= Z('silgi', 7.6) && !S.bitti) { S.bitti = true; evreGec('bitti'); olay('oyun_bitti', { sure: S.t }); } }
    }
  }
  /** Adamın çizgilerini (oyun koordinatı) yerinde küçültür ve döndürür; tutunurken elin, yoksa ayağın çevresinde */
  function adamBuk(cizgiler) { const s = adam.olcek, c = Math.cos(adam.aci), z = Math.sin(adam.aci), ox = adam.tut ? adam.tut[0] : adam.X, oy = adam.tut ? adam.tut[1] : adam.Y; if (Math.abs(s - 1) < 1e-3 && Math.abs(z) < 1e-3) return cizgiler; for (const q of cizgiler) for (let i = 0; i < q.x.length; i++) { const x = (q.x[i] - ox) * s, y = (q.y[i] - oy) * s; q.x[i] = ox + x * c - y * z; q.y[i] = oy + x * z + y * c; } return cizgiler; }
  const gizliKalem = { p: V(0.95, -6, 0.1), n: V(0, 0, 1), a: V(0.6, -0.36, 0.74).normalize(), temas: 0, hiz: 0, L: 0.012 };
  function sifirla() { Object.assign(S, { evre: 'sil', t: 0, te: 0, T: Z('donus', 7.6), g: 0, sil: 0, dokundu: false, yaz: 0, indi: false, bitti: false, geri: 0, telas: false, oynadi: 0, ox: hedef.x, oy: hedef.y, ipT: 0, jest: 0, indiT: 0 }); Object.assign(adam, { olcek: 1, aci: 0, gor: 1, vx: 0, vy: 0, yon: 1 }); izg.bastan(); iz = null; dokum?.bastan(); el.w = 0; if (b) { b.elIz = []; b.elSurum++; b.elSildi = true; b.kalemEl = gizliKalem; } adamKoy(); }
  adamKoy();
  return {
    ad: 'son', uzay: false, kendiFizik: true, silgiElde: true, yuzey: 'tahta', elTahta: false, moduller: ['gok', 'sinif', 'tahta', 'tebesir'], hat, zemin: [], basla: { X: adam.X, Y: adam.Y }, bitis: Infinity, duraklar: [{ X: adam.X, Y: adam.Y }], tebesirler: [], dip: -1e9,
    S, adam, el, izgara: izg, adamBuk, sifirla,
    /** imleç: oyun koordinatı (hat.isin), basili */
    silgi(X, Y, basili) { hedef.x = TAHTA.x0 + X * U; hedef.y = TAHTA.y0 + Y * U; hedef.bas = basili; },
    bas(X, Y) { this.silgi(X, Y, true); }, surukle(X, Y) { this.silgi(X, Y, hedef.bas); }, birak() { hedef.bas = false; },
    silinis: () => kis(izg.silinen / AYAR.esik), T: () => S.T, evre: () => S.evre, bittiMi: () => !!S.bitti,
    kamera(k = {}) { const c = sonKamera(k.oran || S.oran || 16 / 9, S.yaz), t = S.t, g = yum(0, 1.5, t); c.p.x += titre(t, 1) * 0.012 * g; c.p.y += titre(t, 2) * 0.010 * g; { const q = S.yk = (S.yk || 0) + ((S.evre === 'sil' ? Math.pow(S.g, 1.6) : S.evre === 'yutuldu' ? 1 : 0) - (S.yk || 0)) * (1 - Math.exp(-2.76 * Math.max(0, t - (S.ykT ?? t)))); S.ykT = t; c.p.z -= 0.62 * q; c.p.x += (MERKEZ[0] - c.p.x) * 0.5 * q; c.p.y += (MERKEZ[1] - c.p.y) * 0.4 * q; c.h.x = c.p.x; c.h.y = c.p.y; c.odak = c.p.z - TAHTA.z; } return c; },
    kur() { if (b?.moduller?.tahta && !dokum) { const d = HAZIR.get(b)?.dokum; dokum = d || new SarmalDokum(b); if (d) d.bastan(); else HAZIR.set(b, { ...HAZIR.get(b), dokum }); } if (b && !akis) { const a = HAZIR.get(b)?.akis; akis = a || new Akis(b); if (a) a.o.visible = true; else HAZIR.set(b, { ...HAZIR.get(b), akis }); } }, basladi() { sifirla(); }, guncelle, bitti() { if (b) { b.el = null; b.kalemEl = null; } }, kapat() { this.bitti(); if (akis) { akis.o.visible = false; akis = null; } if (dokum) { dokum.bastan(); dokum.o.visible = false; dokum = null; } },
  };
}

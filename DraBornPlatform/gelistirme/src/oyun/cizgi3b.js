// Tahtadan çıkan tebeşir: havada asılı çizgiler, çizgi adam, toz ve oyuncunun elindeki tebeşir. Her ölçekte (u) aynı görünür, bulunduğu yerin ışığını alır.
// Çizgi parçaları tek ağda örneklenir (instanced): parça başına iki uç + iki ortak teğet; ek yerinde köşeler çakışır, üst üste binme olmaz.
import * as THREE from 'three';
import * as G from '../cekirdek/glsl.js';
import { gokGLSL } from '../sahne/gok.js';
import { SINIF, TAHTA } from '../cekirdek/dunya.js';
import { hacimKur } from '../nesne/tebesir/hacim.js';
import { govdeMalzemesi, durusYaz, isikU, KUTU, RENK } from '../nesne/tebesir/govde.js';

const PARCA = 9000, ADAM = 1500, TANE = 7000, B = 20, TB = 12, SONSUZ = 1e9;   // B: parça başına sayı, TB: tane başına
export const AYAR = {
  kalin: 0.045,        // çizgi kalınlığı (adam boyu)
  enAz: 2.6,           // ekranda en ince çizgi (piksel)
  adim: 0.10,          // çizgi parçasının en uzunu (adam boyu); silgi bu incelikte keser
  dagilma: 0.42,       // silinen parçanın dağılma süresi (sn)
  tebesirBoy: 0.125,   // tam boy tebeşir / ekran yüksekliği (dik ekranda biraz kısalır)
  tebesirEnAz: 0.030,  // tükenirken bile eldeki tebeşirin boyu (m; tam boy 0,080)
  elIsi: [0.95, 1.05, 0.65],      // eldeki tebeşirin kendi sıcak ışığı: sınıf, gündüz dışarı, gece
  taban: [1.05, 1.10],            // adamın, halkanın ve yardım çizgisinin en az ışığı: sınıf, dışarı
  haleIc: 0.60,        // sınıfta adamın çevresindeki koyuluk
  halka: 0.40,         // toplanacak tebeşirin çevresindeki halkanın yarıçapı (adam boyu)
  tozUc: 26,           // çizerken adam boyu başına dökülen tane
  tozSil: 34,          // silinirken adam boyu başına çıkan tane
  hale: 0.82,          // gündüz dışarıda çizgiyi çevreleyen koyuluk (0 kapalı)
  okunur: 0.10,        // sınıfın en loş yerinde çizgiye eklenen ışık
  parcaBoy: 0.36,      // yoldaki tebeşir parçasının boyu (adam boyu)
  gece: 1.22,          // gecede ve uzayda çizginin kendi ışığı
};
const V3 = () => new THREE.Vector3(), _a = V3(), _b = V3(), _c = V3(), _d = V3(), _t = V3(), _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _y = new THREE.Vector3(0, 1, 0);
const kes = (x, a, b) => x < a ? a : x > b ? b : x, F = x => x.toFixed(4), sac = x => { const y = Math.sin(x * 12.9898) * 43758.5453; return y - Math.floor(y); };

// Çizginin esnemesi: ayağın altındaki yük (uYk: dünya yeri, çökme m; uYg: 1/u, çizginin tohumu) ve yayılan darbeler (uDY: yer, an; uDG: güç m, 1/u, tohum). JS'teki esne() ile aynı formül.
const DALGA = { hiz: 9, son: 4.2, az: 0.42, fr: 30, komsu: 0.3 }, DARBE = 4;
const esneGLSL = /* glsl */`
uniform vec4 uDY[${DARBE}], uDG[${DARBE}], uYk, uYg, uBit, uIslak; uniform float uAdOfs;
float esne(vec3 p, float toh){ float y = 0.0; if(uYk.w != 0.0){ float r = length(p - uYk.xyz)*uYg.x; y -= uYk.w*exp(-1.5*(sqrt(r*r + 0.06) - 0.245))*(abs(toh - uYg.y) < 0.5 ? 1.0 : ${F(DALGA.komsu)}); }
  for(int i = 0; i < ${DARBE}; i++){ vec4 g = uDG[i]; if(g.x <= 0.0) continue; float r = length(p - uDY[i].xyz)*g.y, t = uZaman - uDY[i].w - r/${F(DALGA.hiz)}; if(t > 0.0) y -= g.x*exp(-t*${F(DALGA.son)} - r*${F(DALGA.az)})*sin(t*${F(DALGA.fr)})*(abs(toh - g.z) < 0.5 ? 1.0 : ${F(DALGA.komsu)}); } return y; }
`;
// Yağmur: uIslak = (yağmurun gittiği yön x, z; kenarı; genişlik m, 0: kapalı). Kenara yakın çizgi ıslanır: sarkar, alt kenarı akar, solar (bolum_cati.js)
const islakGLSL = /* glsl */`
float islak(vec3 p){ return uIslak.w > 0.0 ? 1.0 - smoothstep(0.0, uIslak.w, dot(p.xz, uIslak.xy) - uIslak.z) : 0.0; }
float damla(float s, float toh){ float k = 92.0/max(uIslak.w, 1e-3), v = 0.5 + 0.5*sin(s*k + toh*1.7)*sin(s*k*0.37 + toh); return v*v*v*v; }
`;
// Renkli tebeşir: parçanın tohumuna 100*renk, tozun türüne 10*renk eklenir
const renkGLSL = `vec3 boya(float r){ return ${RENK.slice(0, 3).map((c, i) => `r < ${i}.5 ? vec3(${c.map(F)}) : `).join('')}vec3(${RENK[3].map(F)}); } vec3 boyaT(float r){ return r > 3.5 ? 1.5*boya(r - 4.0) : boya(r); }`;   // toz: 4 ve üstü, kendi ışıyan ve yükselen tane
const isikGLSL = b => /* glsl */`
${b.isikGLSL}
${b.gok ? gokGLSL : 'uniform vec3 uGunes; uniform float uGece; vec3 gunesIsigi(){ return vec3(9.5,6.6,3.9)*(1.0-uGece); } vec3 gokOrtami(vec3 n){ return mix(vec3(0.30,0.32,0.36), vec3(0.008), uGece)*(0.6+0.4*n.y); }'}
uniform float uUzay, uOkunur, uKendi;
bool cIc(vec3 p){ return p.x > ${F(SINIF.x0 - 0.32)} && p.x < ${F(SINIF.x1 + 0.3)} && p.y > -0.3 && p.y < ${F(SINIF.h + 0.2)} && p.z > -0.3 && p.z < 11.0; }
// tebeşire gelen ışık. n: yüzeyin baktığı yön, gun: güneşi görme payı (sınıfta dışarıdan verilir)
vec3 cIsik(vec3 p, vec3 n, float gun){
  if(uUzay > 0.5) return vec3(1.0,0.99,0.93)*uKendi;
  if(cIc(p)) return 1.15*ortam(p, n) + uOkunur*vec3(0.92,1.0,0.95) + gRenk*gGun*0.27*gun*(0.22 + 0.78*max(0.25 + 0.75*dot(n,gYon),0.0));
  float g = smoothstep(0.30, 0.85, uGece); vec3 L = gokOrtami(n)*1.1 + gunesIsigi()*0.30*(0.34 + 0.66*max(dot(n,uGunes),0.0)) + 0.10; return mix(L, vec3(1.0,0.985,0.90)*uKendi, g); }
`;
const seritVS = /* glsl */`
in vec4 a, b, ta, tb, d; uniform vec3 uKam; uniform float uPiksel, uEnAz, uZaman, uGece; ${esneGLSL} ${islakGLSL} out vec3 wp, yan, goz; out vec4 q; out vec2 uc; flat out vec4 ek; flat out vec3 bo; out float taze; ${renkGLSL}
void main(){
  float x = position.x, ol = uZaman - d.y; if(ol > ${F(1.0)}*d.z || d.z <= 0.0){ gl_Position = vec4(2.0,2.0,2.0,1.0); return; }
  float toh = floor(d.w/4.0 + 0.01), rk = d.x < -5.0 ? 0.0 : floor(toh/100.0); toh -= 100.0*rk; bo = boya(rk)*(rk > 0.5 ? 1.0 - 0.36*smoothstep(0.15, 0.5, uGece) : 1.0); vec2 es = d.x < -5.0 ? vec2(uAdOfs) : vec2(esne(a.xyz, toh), esne(b.xyz, toh)); float isl = d.x < -5.0 ? 0.0 : islak(mix(a.xyz, b.xyz, x)), dm = 0.0; if(isl > 0.0){ es -= isl*isl*uIslak.w*0.012*vec2(damla(a.w*0.5, toh), damla(b.w*0.5, toh)); dm = isl*damla(mix(a.w, b.w, x), toh)*uIslak.w*0.050; }
  vec3 a1 = a.xyz + vec3(0.0, es.x, 0.0), b1 = b.xyz + vec3(0.0, es.y, 0.0);
  vec3 D = b1 - a1; float l = max(length(D), 1e-6); D /= l; vec3 p = mix(a1, b1, x), T = normalize(mix(ta.xyz, tb.xyz, x)); float w = mix(ta.w, tb.w, x);
  vec3 v = uKam - p; float uz = length(v); v /= uz; float en = max(w, uz*uPiksel*uEnAz), hp = en*0.5/(uz*uPiksel), ey = 1.0 + 1.0/hp;
#ifdef HALE
  ey = d.x < -5.0 ? 5.4 : toh > 97.5 ? 3.4 : 2.7;
#endif
 
  vec3 S = normalize(cross(T, v)); float m = clamp(dot(T, D), 0.6, 1.0), sa = 0.0;
  float kA = mod(floor(d.w), 2.0), kB = floor(mod(d.w, 4.0)/2.0), h = en*0.5*ey; if(x < 0.5 && kA > 0.5) sa = -h; if(x > 0.5 && kB > 0.5) sa = h;
  p += D*sa + S*position.y*h/m; if(position.y*S.y < 0.0) p.y -= dm; wp = p - vec3(0.0, mix(es.x, es.y, x), 0.0); yan = S; goz = v; float iz = x*l + sa; uc = vec2(kA > 0.5 ? iz : 9.0*en, kB > 0.5 ? l - iz : 9.0*en)/(en*0.5);
  q = vec4((mix(a.w, b.w, x) + sa)/max(w,1e-6)*2.0, position.y*ey, hp, w/en); ek = vec4(mod(toh*7.31, 97.0), ol/max(d.z,1e-3), d.x < -5.0 ? 1.0 : toh > 97.5 ? 0.4 : 0.0, isl); taze = exp(-max(uZaman - d.x, 0.0)*5.0); if(uBit.x > 0.5 && d.x > -5.0 && abs(toh - uBit.x) < 0.5){ float f = (uZaman - uBit.y)/uBit.w, k = (mix(a.w, b.w, x)/uBit.z - f*1.3 + 0.12)*9.0; taze += 2.8*exp(-k*k)*(1.0 - smoothstep(0.75, 1.0, f)); }          // bitince baştan sona geçen ışıltı
  gl_Position = projectionMatrix*viewMatrix*vec4(p, 1.0); vec4 o = projectionMatrix*viewMatrix*vec4(p + v*en*0.75, 1.0); gl_Position.z = o.z/o.w*gl_Position.w;       // derinlik göze yarım kalınlık yakın: sıranın üstünde yatan çizgi tahtaya gömülmesin
}`;
// Tebeşir greni: yarı kalınlık birimiyle ölçülür, her ölçekte aynı. Dönen: örtme; tn: tane parlaklığı
const grenGLSL = /* glsl */`
in vec3 wp, yan, goz; in vec4 q; in vec2 uc; flat in vec4 ek; in float taze;
float cOrt(out float tn){
  float t = ek.x, s = q.x, y = q.y, hp = q.z, k = min(uc.x, uc.y), r = k < 0.0 ? length(vec2(k, y)) : abs(y);
  float basinc = 0.5*dg2(vec2(s*0.16 + t, t)) + 0.5*dg2(vec2(s*0.55, t + 5.0));                                                  // elin basıncı: uzun ve kısa dalga
  float K = smoothstep(2.0, 6.5, hp), K2 = smoothstep(5.0, 15.0, hp);
  float kenar = K*(0.26*(dg2(vec2(s*1.5, sign(y)*3.0 + t)) - 0.5) + 0.22*(dg2(vec2(s*4.6, sign(y)*7.0 + t)) - 0.5)) - 0.10*K + 0.16*(basinc - 0.5);     // kırık kenar
  float lif = dg2(vec2(s*0.42 + t, y*4.6 + t)), tane = K > 0.0 ? dg2(vec2(s*3.4, y*3.4 + t)) : 0.5, ince = K2 > 0.0 ? dg2(vec2(s*9.5 + 3.0, y*9.5 + t)) : 0.5;
  float puruz = 0.5 + 0.80*(lif - 0.5)*mix(0.5,1.0,K) + 0.72*K*(tane - 0.5) + 0.62*K2*(ince - 0.5), r1 = r/(1.0 + kenar);
  float dolu = 0.98 + 0.50*(basinc - 0.5) - 0.58*r1*r1*r1, g = mix(0.42, 0.21, K);
  float ort = smoothstep(-g, g, dolu - puruz - 0.10), dis = clamp((1.0 + kenar - r)*hp/mix(1.0, 1.6, K) + 0.5, 0.0, 1.0); tn = mix(1.0, clamp(0.70 + 0.62*(1.0 - puruz) + 0.30*K2*(ince - 0.5), 0.45, 1.12), K); if(K2 > 0.0) tn *= 1.0 + K2*(1.10*(ince - dg2(vec2(s*9.5 + 3.35, y*9.5 + t - 0.45))) + 0.45*(tane - dg2(vec2(s*3.4 + 0.25, y*3.4 + t - 0.3))));      // tanelerin ışığa bakan yanı
  if(ek.y > 0.0){ float n = 0.55*dg2(vec2(s*0.8 + t, y*1.3)) + 0.45*dg2(vec2(s*3.1, y*3.1 + t)); ort *= smoothstep(-0.06, 0.10, n*0.86 + 0.10 - ek.y); }                 // silinirken lekelenip dağılır
  if(ek.w > 0.0){ float w = ek.w*ek.w; ort *= 1.0 - w*(0.25 + 0.55*dg2(vec2(s*0.9 + t, y*0.5))); tn *= 1.0 - 0.22*ek.w; }                                       // ıslanınca solar, akar
  return ort*dis; }
`;

export class Cizgi3B {
  /** b: filmin bağlamı. sahne: b.sahne (varsayılan) ya da b.uzay; golge: sınıfta güneş gölgesi */
  constructor(b, { sahne = b.sahne, golge = true, parca = PARCA, tane = TANE } = {}) {
    this.b = b; this.t = 1; this.renk = 0; this._tr = 0; this.kok = new THREE.Group(); this.kok.matrixAutoUpdate = false; sahne.add(this.kok); this.uzay = sahne === b.uzay;
    this.ruzgar = V3().set(0.10, 0.02, 0.0);           // tozu sürükleyen rüzgar (adam boyu / sn, dünya yönünde)
    const gokU = b.gok || { uGece: { value: 0 }, uGunes: { value: b.isik.U.gYon.value.clone() } };
    const U = this.U = { ...b.isik.U, ...gokU, uKam: b.U.uKam, uPiksel: b.U.uPiksel, uZaman: { value: 1 }, uEnAz: { value: AYAR.enAz }, uUzay: { value: this.uzay ? 1 : 0 }, uTaban: { value: new THREE.Vector2(AYAR.taban[0], AYAR.taban[1]) }, uOkunur: { value: AYAR.okunur }, uKendi: { value: AYAR.gece }, uRuzgar: { value: this.ruzgar }, uDY: { value: Array.from({ length: DARBE }, () => new THREE.Vector4()) }, uDG: { value: Array.from({ length: DARBE }, () => new THREE.Vector4()) }, uYk: { value: new THREE.Vector4() }, uYg: { value: new THREE.Vector4(1, -1, 0, 0) }, uBit: { value: new THREE.Vector4(0, 0, 1, 1) }, uAdOfs: { value: 0 }, uIslak: { value: new THREE.Vector4(1, 0, 0, 0) } };
    this._yk = { X: 0, Y: 0, hat: null, toh: -1, hedef: 0, y: 0, v: 0, w: 0, bas: false }; this.dNo = 0;
    const govde = `precision highp float; precision highp int; out vec4 o; ${G.gurultu} ${grenGLSL}`;
    const mR = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, uniforms: U, transparent: true, depthWrite: false, side: THREE.DoubleSide, vertexShader: seritVS, fragmentShader: `${govde} flat in vec3 bo; uniform vec2 uTaban; ${isikGLSL(b)}
      void main(){ float tn, a = cOrt(tn); if(a < 0.004) discard; float y = clamp(q.y, -1.0, 1.0); vec3 n = normalize(goz*sqrt(max(0.10, 1.0 - y*y)) + yan*(y + 0.5*(tn - 0.95)));
        vec3 L = cIsik(wp, n, uUzay < 0.5 && cIc(wp) ? gunesGorur(wp + gYon*0.004) : 1.0); if(ek.z > 0.2 && uUzay < 0.5){ a = min(1.0, a*1.3); L += 0.9*max(vec3(1.0,0.985,0.93)*(cIc(wp) ? uTaban.x : uTaban.y) - L, 0.0); }   // adam gölgede de okunur
        o = vec4(vec3(0.90,0.89,0.84)*bo*L*tn*(1.0 + 0.35*taze), a); }` });
    // ikinci geçiş yalnız derinlik yazar: alan derinliği çizgiyi arkasıyla birlikte bulandırmasın, saydam nesneler sırayı bilsin
    const mD = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, uniforms: U, colorWrite: false, depthWrite: true, transparent: true, side: THREE.DoubleSide, vertexShader: seritVS, fragmentShader: `${govde} void main(){ float tn; if(cOrt(tn) < 0.42) discard; o = vec4(0.0); }` });
    // gündüz açık renk duvarın önünde de okunsun: çizginin çevresinde yumuşak, sıcak bir koyuluk (çizgilerden önce çizilir)
    const mH = this.mH = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, defines: { HALE: 1 }, uniforms: { ...U, uHale: { value: 0 }, uHaleC: { value: 1 } }, transparent: true, depthWrite: false, side: THREE.DoubleSide, vertexShader: seritVS, fragmentShader: `precision highp float; in vec4 q; in vec2 uc; flat in vec4 ek; uniform float uHale, uHaleC; out vec4 o; void main(){ float k = min(uc.x, uc.y), r = k < 0.0 ? length(vec2(k, q.y)) : abs(q.y), a = uHale*(ek.z > 0.5 ? 0.62*pow(1.0 - smoothstep(0.4, 5.3, r), 1.5) + 0.40*(1.0 - smoothstep(0.7, 2.2, r)) : ek.z > 0.2 ? 1.15*pow(1.0 - smoothstep(0.7, 3.3, r), 1.4) : uHaleC*pow(1.0 - smoothstep(0.55, 2.65, r), 1.6))*(1.0 - clamp(ek.y*1.6, 0.0, 1.0)); if(a < 0.004) discard; o = vec4(ek.z > 0.5 ? vec3(0.020,0.032,0.026) : vec3(0.055,0.030,0.028), a); }` });
    // güneşin gözünden: ışığa dönük şerit, gölge haritasına
    const mG = this.mG = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, uniforms: { gYon: b.isik.U.gYon, uZaman: U.uZaman, uGor: { value: 1 } }, side: THREE.DoubleSide, vertexShader: `in vec4 a, b, ta, tb, d; uniform vec3 gYon; uniform float uZaman, uGor;
      void main(){ if(uGor < 0.5 || d.z <= 0.0 || abs(d.x + 3.0) < 0.5 || uZaman - d.y > 0.45*d.z){ gl_Position = vec4(2.0,2.0,2.0,1.0); return; } vec3 T = normalize(mix(ta.xyz, tb.xyz, position.x)), D = normalize(b.xyz - a.xyz + 1e-9); float w = max(mix(ta.w, tb.w, position.x)*0.94, 0.0052);
        vec3 p = mix(a.xyz, b.xyz, position.x) + normalize(cross(T, gYon) + 1e-6)*position.y*w*0.5 + D*(position.x - 0.5)*w*0.3; gl_Position = projectionMatrix*viewMatrix*vec4(p, 1.0); }`, fragmentShader: `precision highp float; out vec4 o; void main(){ o = vec4(gl_FragCoord.z,0.0,0.0,1.0); }` });
    const ag = (n, sira) => { const g = new THREE.InstancedBufferGeometry(), dz = new Float32Array(n * B), ib = new THREE.InstancedInterleavedBuffer(dz, B); ib.setUsage(THREE.DynamicDrawUsage);
      g.setAttribute('position', new THREE.Float32BufferAttribute([0, -1, 0, 1, -1, 0, 0, 1, 0, 1, 1, 0], 3)); g.setIndex([0, 1, 2, 2, 1, 3]); ['a', 'b', 'ta', 'tb', 'd'].forEach((ad, i) => g.setAttribute(ad, new THREE.InterleavedBufferAttribute(ib, 4, i * 4))); g.instanceCount = 0;
      const L = [mR, mD, mH].map((m, i) => { const o = new THREE.Mesh(g, m); o.frustumCulled = false; o.matrixAutoUpdate = false; o.renderOrder = i === 2 ? 20.8 : sira + i * 0.5; this.kok.add(o); return o; }); const s = new THREE.Mesh(g, mG); s.golgeMal = mG; s.frustumCulled = false; if (golge && !this.uzay) b.isik.golgeVer(s); return { g, dz, ib, L }; };
    this.cz = ag(parca, 21); this.ad = ag(ADAM, 22); this.golge = golge && !this.uzay;
    // duvara düşen gölge: çizgi ve adam duvardan ayrıldıkça güneşin yönünde kayar, açılır, solar (sınıfın loş duvarında da ayrılma okunsun)
    const mW = this.mW = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, uniforms: { uZaman: U.uZaman, uKoyu: { value: 0 } }, transparent: true, depthWrite: false, side: THREE.DoubleSide, vertexShader: `in vec4 a, b, ta, tb, d; uniform float uZaman; out vec3 k; out vec2 w;
      void main(){ float x = position.x, ol = (uZaman - d.y)/max(d.z, 1e-3); vec3 p = mix(a.xyz, b.xyz, x), T = normalize(mix(ta.xyz, tb.xyz, x)); float z = p.z; if(d.z <= 0.0 || ol > 1.0 || z > 0.9 || z < 0.0){ gl_Position = vec4(2.0,2.0,2.0,1.0); return; }
        vec2 g = p.xy + vec2(1.10,-0.34)*z, t = T.xy + vec2(1.10,-0.34)*T.z + 1e-5; t = normalize(t); float kal = mix(ta.w, tb.w, x), en = kal*1.25 + z*0.16; g += vec2(-t.y, t.x)*position.y*en*0.5; w = g; k = vec3(position.y, 0.62*exp(-z*3.0)*(0.35 + 0.65*kal*1.25/en)*(1.0 - max(ol, 0.0)), 0.0); gl_Position = projectionMatrix*viewMatrix*vec4(g, 0.004, 1.0); }`,
      fragmentShader: `precision highp float; in vec3 k; in vec2 w; uniform float uKoyu; out vec4 o; void main(){ if(w.x < ${F(TAHTA.x1 + TAHTA.cerceve)} && w.y > ${F(TAHTA.y0 - TAHTA.cerceve)} && w.y < ${F(TAHTA.y1 + TAHTA.cerceve)}) discard; float y = 1.0 - k.x*k.x, a = uKoyu*k.y*y*y; if(a < 0.004) discard; o = vec4(0.004, 0.010, 0.006, a); }` });
    this.dg = this.uzay ? [] : [this.cz, this.ad].map(q => { const o = new THREE.Mesh(q.g, mW); o.frustumCulled = false; o.matrixAutoUpdate = false; o.renderOrder = 20.4; o.visible = false; this.kok.add(o); return o; });
    this.n = parca; this.bos = []; this.ust = 0; this.cizgiler = new Map(); this.no = 0; this.sX = new Float32Array(parca); this.sY = new Float32Array(parca); this.kir0 = SONSUZ; this.kir1 = -1; this.olen = [];
    this._toz(tane, isikGLSL(b)); this._temas(); this._tebesirKur();
    this.kutu = [9, 9, -9, -9]; this.eskiKutu = [9, 9, -9, -9]; this.bekleyen = false; this.zemin = null;
  }

  // ---- çizgiler ------------------------------------------------------------
  /** Yeni çizgi aç; numarasını döndürür. kalin: adam boyu birimi; tozsuz: yazarken toz dökme; hizli: sık nokta gelirse birleştirme eşiği; belirgin: yardım çizgisi, gölgede de parlak ve koyu kenarlı */
  ekle({ hat, kalin = AYAR.kalin, tozsuz = false, renk = -1, belirgin = false } = {}) { const id = ++this.no; this.cizgiler.set(id, { hat, kalin, tozsuz, renk, p: [], son: null, s: belirgin ? Math.random() * 40 * kalin * hat.u : 0, toh: belirgin ? 99 : (id * 37) % 97 + 1, X: 0, Y: 0, bitti: false, art: 0 }); return id; }
  /** Çizgiyi (X, Y) noktasına uzat. basinc 0..1 */
  uzat(id, X, Y, basinc = 0.7) {
    const c = this.cizgiler.get(id); if (!c || c.bitti) return; const w = c.kalin * c.hat.u * (0.62 + 0.54 * kes(basinc, 0, 1));
    if (c.son === null) { c.son = -1; c.X = X; c.Y = Y; c.w = w; return; }
    const dx = X - c.X, dy = Y - c.Y, l = Math.hypot(dx, dy); if (l < 0.012) return; const n = Math.min(400, Math.max(1, Math.ceil(l / AYAR.adim))), X0 = c.X, Y0 = c.Y, w0 = c.w;
    for (let i = 1; i <= n; i++) this._parca(c, X0 + dx * i / n, Y0 + dy * i / n, w0 + (w - w0) * i / n);
    if (!c.tozsuz) { c.art += l * AYAR.tozUc; const k = Math.min(60, c.art | 0); if (k > 0) { c.art -= k; const h = c.hat; this._tr = c.renk < 0 ? this.renk : c.renk; for (let i = 0; i < k; i++) { const f = Math.random(); this._tane(X0 + dx * f, Y0 + dy * f, h, dx / l * 0.5, dy / l * 0.5, 0.30, 0.03); } this._tr = 0; } }
  }
  _parca(c, X, Y, w) {
    const i = this.bos.length ? this.bos.pop() : this.ust < this.n ? this.ust++ : this._enEski(); if (i < 0) return; const D = this.cz.dz, o = i * B, h = c.hat; h.yer(c.X, c.Y, _a); h.yer(X, Y, _b); _t.subVectors(_b, _a); const l = _t.length() || 1e-6; _t.divideScalar(l);
    let ta = _t, kapA = 1; const e = c.son; _c.copy(_t);
    if (e >= 0) { const q = e * B, x = D[q + 12], y = D[q + 13], z = D[q + 14], cs = x * _t.x + y * _t.y + z * _t.z; if (cs > 0.35) { ta = _c.set(x + _t.x, y + _t.y, z + _t.z).normalize(); D[q + 12] = ta.x; D[q + 13] = ta.y; D[q + 14] = ta.z; kapA = 0; D[q + 19] = Math.floor(D[q + 19] / 4) * 4 + (D[q + 19] % 2); } this._kirlet(e); }
    D[o] = _a.x; D[o + 1] = _a.y; D[o + 2] = _a.z; D[o + 3] = c.s; c.s += l; D[o + 4] = _b.x; D[o + 5] = _b.y; D[o + 6] = _b.z; D[o + 7] = c.s; D[o + 8] = ta.x; D[o + 9] = ta.y; D[o + 10] = ta.z; D[o + 11] = c.w; D[o + 12] = _t.x; D[o + 13] = _t.y; D[o + 14] = _t.z; D[o + 15] = w;
    D[o + 16] = this.t; D[o + 17] = SONSUZ; D[o + 18] = AYAR.dagilma; D[o + 19] = (c.toh + 100 * (c.renk < 0 ? this.renk : c.renk)) * 4 + 2 + kapA; this.sX[i] = (c.X + X) / 2; this.sY[i] = (c.Y + Y) / 2; c.p.push(i); c.son = i; c.X = X; c.Y = Y; c.w = w; this._kirlet(i); this._kutuya(_a, w); this._kutuya(_b, w);
  }
  _enEski() { for (const [id, c] of this.cizgiler) if (c.p.length > 1) return c.p.shift(); else if (c.bitti) this.cizgiler.delete(id); return -1; }
  _kirlet(i) { if (i < this.kir0) this.kir0 = i; if (i > this.kir1) this.kir1 = i; }
  bitir(id) { const c = this.cizgiler.get(id); if (c) c.bitti = true; }
  /** Çizgiyi toza çevir. toz: false ise tozsuz siler */
  sil(id, { toz = true } = {}) { const c = this.cizgiler.get(id); if (!c) return; for (const i of c.p) this._oldur(c, i, toz); this.cizgiler.delete(id); }
  /** Bundan sonra çizilen çizgilerin ve eldeki tebeşirin rengi (0 beyaz, 1 sarı, 2 pembe, 3 mavi) */
  renkVer(r) { this.renk = r | 0; }
  /** Çizginin son parçasının rengi */
  renkAl(id) { const c = this.cizgiler.get(id), i = c && c.p.length ? c.p[c.p.length - 1] : -1; return i < 0 ? 0 : Math.floor(this.cz.dz[i * B + 19] / 400); }
  /** X0..X1 arasını sil (id null ise bütün çizgilerde). Y0, Y1 verilirse yalnız o yükseklikte. Silinen parça sayısını döndürür. */
  silAralik(id, X0, X1, Y0 = -SONSUZ, Y1 = SONSUZ) {
    let n = 0; if (X1 < X0) { const q = X0; X0 = X1; X1 = q; } const D = this.cz.dz, is = (c, no) => { let k = 0; for (let j = 0; j < c.p.length; j++) { const i = c.p[j], x = this.sX[i], y = this.sY[i]; if (x >= X0 && x <= X1 && y >= Y0 && y <= Y1) { if (i === c.son) c.son = -1; this._oldur(c, i, true); n++; } else c.p[k++] = i; } c.p.length = k; if (!k && c.bitti) this.cizgiler.delete(no); };
    if (id === null || id === undefined) for (const [no, c] of this.cizgiler) is(c, no); else { const c = this.cizgiler.get(id); if (c) is(c, id); } return n;
  }
  _oldur(c, i, toz) {
    const D = this.cz.dz, o = i * B, l = (D[o + 7] - D[o + 3]) / c.hat.u; D[o + 17] = this.t + Math.random() * 0.05; D[o + 18] = toz ? AYAR.dagilma : 0.02; this.olen.push(i); this._kirlet(i); this._kutuya(_a.set(D[o], D[o + 1], D[o + 2]), D[o + 11]); this._kutuya(_a.set(D[o + 4], D[o + 5], D[o + 6]), D[o + 11]);
    if (toz) { let k = l * AYAR.tozSil; k = Math.floor(k) + (Math.random() < k % 1 ? 1 : 0); this._tr = Math.floor(D[o + 19] / 400); for (let j = 0; j < k; j++) this._tane(this.sX[i] + (Math.random() - 0.5) * l, this.sY[i], c.hat, 0, 0.10, 0.42, 0.13, Math.random() * AYAR.dagilma * 0.7); this._tr = 0; }
  }
  /** Her şeyi anında kaldır (bölüm değişince) */
  temizle() { this.cizgiler.clear(); this.olen.length = 0; this.bos.length = 0; this.ust = 0; this.cz.g.instanceCount = this.ad.g.instanceCount = this.adN = 0; this.kir0 = SONSUZ; this.kir1 = -1; this.tD.fill(0); this.tB.clearUpdateRanges(); this.tK0 = 0; this.tK1 = this.tN - 1; this.tSon = -9; this._tb = null; this.parcalar(null); { const k = this._yk; k.hat = null; k.y = k.v = k.w = 0; this.U.uYk.value.w = this.U.uAdOfs.value = this.U.uBit.value.x = 0; for (const g of this.U.uDG.value) g.x = 0; } this.tm.o.visible = false; if (this.golge) this.b.isik.kirli = true; this.bekleyen = false; }

  // ---- esneme ---------------------------------------------------------------
  _tohum(id) { const c = id ? this.cizgiler.get(id) : null; return c ? c.toh : -1; }
  /** Çizgiye vuran darbe: (X, Y) yerinden iki yana yayılan sönümlü dalga. guc: adam boyu (0.01 adım, 0.05 sert iniş); id: basılan çizgi (ötekiler az kıpırdar) */
  darbe(X, Y, hat, guc, id = 0) { const i = this.dNo++ % DARBE, a = this.U.uDY.value[i], g = this.U.uDG.value[i]; hat.yer(X, Y, _d); a.set(_d.x, _d.y, _d.z, this.t); g.set(guc * hat.u, 1 / hat.u, this._tohum(id), 0); }
  /** Her kare: adam çizginin üstünde. guc: çökme (adam boyu), 0: çizgide değil. tekme: iniş hızı (adam boyu/sn) */
  yuk(X, Y, hat, id, guc, tekme = 0) { const k = this._yk; k.bas = guc > 0; k.hedef = guc * hat.u; if (tekme) k.v += tekme * hat.u; if (k.bas) { k.X = X; k.Y = Y; k.hat = hat; k.toh = this._tohum(id); } }
  _yukGuncelle(dt) {
    const k = this._yk, U = this.U, W = 25, S = 0.26, h = dt / 4; for (let i = 0; i < 4; i++) { k.v += (W * W * (k.hedef - k.y) - 2 * S * W * k.v) * h; k.y += k.v * h; } if (!k.bas && Math.abs(k.y) < 1e-6 && Math.abs(k.v) < 1e-5) k.y = k.v = 0;
    k.w += ((k.bas ? 1 : 0) - k.w) * (1 - Math.exp(-dt * 20)); if (!k.hat) { U.uAdOfs.value = 0; return; } k.hat.yer(k.X, k.Y, _d); U.uYk.value.set(_d.x, _d.y, _d.z, k.y); U.uYg.value.set(1 / k.hat.u, k.toh, 0, 0); U.uAdOfs.value = k.w < 0.002 ? 0 : k.w * this.esne(_d.x, _d.y, _d.z, k.toh);
  }
  /** (x, y, z) dünya noktasında çizginin düşey kayması (m); gölgelendiricideki esne() */
  esne(x, y, z, toh) {
    const U = this.U, k = U.uYk.value, m = U.uYg.value; let o = 0; if (k.w) { const r = Math.hypot(x - k.x, y - k.y, z - k.z) * m.x; o -= k.w * Math.exp(-1.5 * (Math.sqrt(r * r + 0.06) - 0.245)) * (Math.abs(toh - m.y) < 0.5 ? 1 : DALGA.komsu); }
    for (let i = 0; i < DARBE; i++) { const a = U.uDY.value[i], g = U.uDG.value[i]; if (g.x <= 0) continue; const r = Math.hypot(x - a.x, y - a.y, z - a.z) * g.y, t = this.t - a.w - r / DALGA.hiz; if (t > 0) { const s = Math.exp(-t * DALGA.son - r * DALGA.az); if (s < 1e-3 && r < 1) { g.x = 0; continue; } o -= g.x * s * Math.sin(t * DALGA.fr) * (Math.abs(toh - g.z) < 0.5 ? 1 : DALGA.komsu); } } return o;
  }
  /** Çizgi bitti: baştan sona geçen ışıltı ve silkelenen toz. x, y: oyun koordinatında n nokta; id: 3B çizgi (tahtada yok) */
  silkele(x, y, n, hat, id = 0) {
    if (n < 4) return; let uz = 0; for (let i = 1; i < n; i++) uz += Math.hypot(x[i] - x[i - 1], y[i] - y[i - 1]); if (uz < 0.5) return; const sn = kes(uz * 0.075, 0.28, 0.75), c = id ? this.cizgiler.get(id) : null; if (c && c.s > 0) this.U.uBit.value.set(c.toh, this.t, c.s, sn);
    const m = Math.min(90, Math.round(uz * 11)); this._tr = this.renkAl(id); for (let i = 0; i < m; i++) { const f = Math.random(), j = Math.min(n - 1, Math.floor(f * n)); this._tane(x[j], y[j] - 0.02, hat, 0.10, -0.25, 0.20, 0.05, (0.08 + f * 0.8) * sn); } this._tr = 0;
  }
  /** Yere vuran ayağın çevresinde yatay açılan toz halkası. guc 0..1 */
  halka(X, Y, hat, guc = 0.5) {
    const n = Math.round(24 + 90 * guc), D = this.tD, hz = (1.1 + 2.3 * guc) * hat.u; hat.normal(X, _c); for (let i = 0; i < n; i++) { const a = (i + Math.random()) / n * 6.2832, o = this.tI * TB, c = Math.cos(a) * hz * (0.6 + 0.5 * Math.random()), s = Math.sin(a) * hz * 0.8 * (0.6 + 0.5 * Math.random()); this._tane(X, Y + 0.02, hat, 0, 0.12 + 0.45 * guc * Math.random(), 0.05, 0.30); D[o + 4] += _t.x * c + _c.x * s; D[o + 6] += _t.z * c + _c.z * s; }
  }

  // ---- adam ----------------------------------------------------------------
  /** Her kare: adamın çizgileri (oyun koordinatı). null: adam yok. kalin: taban kalınlık */
  adam(cizgiler, hat, { kalin = AYAR.kalin * 1.12 } = {}) {
    const D = this.ad.dz; let n = 0, dip = SONSUZ; this.adHat = hat; const ayak = this.ayak ||= [0, 0, 0, 0]; ayak[3] = 0;
    if (cizgiler) for (let k = 0; k < cizgiler.length; k++) {
      const c = cizgiler[k], m = c.x.length, kal = kalin * hat.u * (c.k ?? 1); let s = 0, ilk = -1, e = -1; if (m < 2) continue; hat.yer(c.x[0], c.y[0], _a); if (k === 0) this._adX = _a.x; let w0 = kal * (0.62 + 0.54 * (c.p ? c.p[0] : 0.7));
      for (let i = 1; i < m && n < ADAM; i++) {
        hat.yer(c.x[i], c.y[i], _b); if (c.p && (c.p[i] <= 0 || c.p[i - 1] <= 0)) { _a.copy(_b); e = -1; w0 = kal * (0.62 + 0.54 * Math.max(0.3, c.p[i])); continue; } _t.subVectors(_b, _a); const l = _t.length(); if (l < 1e-6 * hat.u) continue; _t.divideScalar(l); const w1 = kal * (0.62 + 0.54 * (c.p ? c.p[i] : 0.7)), o = n * B; let kap = 1; _c.copy(_t);
        if (e >= 0) { const q = e * B, x = D[q + 12], y = D[q + 13], z = D[q + 14]; if (x * _t.x + y * _t.y + z * _t.z > 0.2) { _c.set(x + _t.x, y + _t.y, z + _t.z).normalize(); D[q + 12] = _c.x; D[q + 13] = _c.y; D[q + 14] = _c.z; kap = 0; D[q + 19] -= 2; } } else ilk = n;
        D[o] = _a.x; D[o + 1] = _a.y; D[o + 2] = _a.z; D[o + 3] = s; s += l; D[o + 4] = _b.x; D[o + 5] = _b.y; D[o + 6] = _b.z; D[o + 7] = s; D[o + 8] = _c.x; D[o + 9] = _c.y; D[o + 10] = _c.z; D[o + 11] = w0; D[o + 12] = _t.x; D[o + 13] = _t.y; D[o + 14] = _t.z; D[o + 15] = w1; D[o + 16] = -9; D[o + 17] = SONSUZ; D[o + 18] = 1; D[o + 19] = (k * 13 + 5) * 4 + 2 + kap;
        this._kutuya(_a, w1); this._kutuya(_b, w1); if (c.y[i] < dip) { dip = c.y[i]; ayak[0] = c.x[i]; ayak[1] = c.y[i]; ayak[3] = 1; } e = n++; _a.copy(_b); w0 = w1;
      }
    }
    this.adN = n; this.ad.g.instanceCount = n; if (n) { this.ad.ib.clearUpdateRanges(); this.ad.ib.addUpdateRange(0, n * B); this.ad.ib.needsUpdate = true; }
    // ayakların altı: en alttaki birkaç noktanın temas gölgesi
    if (!n || !cizgiler) { ayak[3] = 0; } else { let x0 = SONSUZ, x1 = -SONSUZ; for (const c of cizgiler) for (let i = 0; i < c.x.length; i++) if (c.y[i] < dip + 0.10) { if (c.x[i] < x0) x0 = c.x[i]; if (c.x[i] > x1) x1 = c.x[i]; } ayak[0] = (x0 + x1) / 2; ayak[2] = x1 - x0; }
  }
  /** Temas gölgesinin düşeceği yüzey: bölümün zemin dizisi [[[X,Y],...],...], ya da (X, Y) => Y, ya da null (gölge yok). Eşyanın üstü için verilir; tebeşir çizgisi gölge almaz. */
  zeminVer(f) {
    if (!Array.isArray(f)) { this.zemin = f || null; return; }
    this.zemin = (X, Y) => { let en = null; for (const L of f) { const n = L.length; if (n < 2 || X < L[0][0] || X > L[n - 1][0]) continue; for (let i = 1; i < n; i++) if (X <= L[i][0]) { const a = L[i - 1], c = L[i], y = a[1] + (c[1] - a[1]) * (X - a[0]) / Math.max(1e-6, c[0] - a[0]); if (y <= Y + 0.12 && (en === null || y > en)) en = y; break; } } return en; };
  }
  _temas() {
    const g = new THREE.PlaneGeometry(2, 2), u = { p: { value: V3() }, t: { value: V3() }, n: { value: V3() }, r: { value: new THREE.Vector2(0.1, 0.05) }, g: { value: 0 } };
    const o = new THREE.Mesh(g, new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, uniforms: u, transparent: true, depthWrite: false, side: THREE.DoubleSide, vertexShader: `uniform vec3 p, t, n; uniform vec2 r; out vec2 k; void main(){ k = position.xy; vec4 v = viewMatrix*vec4(p + t*k.x*r.x + n*k.y*r.y, 1.0); gl_Position = projectionMatrix*v; vec4 y = projectionMatrix*vec4(v.xyz*0.996, 1.0); gl_Position.z = y.z/y.w*gl_Position.w; }`,
      fragmentShader: `precision highp float; in vec2 k; uniform float g; out vec4 o; void main(){ float d = dot(k,k), a = g*(0.62*exp(-d*3.6) + 0.38*exp(-d*16.0) - 0.017); if(a < 0.003) discard; o = vec4(0.0,0.0,0.0,a); }` })); o.frustumCulled = false; o.visible = false; o.renderOrder = 20.5; this.kok.add(o); this.tm = { o, u };
  }
  _temasGuncelle() {
    const a = this.ayak, { o, u } = this.tm; o.visible = false; if (!a || !a[3] || !this.zemin || !this.adHat || !this.ad.g.instanceCount) return; const Y = this.zemin(a[0], a[1]); if (Y === null || Y === undefined) return; const h = this.adHat, yk = a[1] - Y; if (yk < -0.15 || yk > 0.9) return;
    h.yer(a[0], Y + 0.004, u.p.value); h.teget(a[0], u.t.value); h.normal(a[0], u.n.value); const y = Math.max(0, yk); u.r.value.set((0.13 + a[2] * 0.62 + y * 0.35) * h.u, (0.105 + y * 0.30) * h.u); u.g.value = 0.66 * Math.exp(-y * 3.4); o.visible = true;
  }

  // ---- toz -----------------------------------------------------------------
  _toz(n, isik) {
    const g = new THREE.BufferGeometry(), D = this.tD = new Float32Array(n * TB), ib = this.tB = new THREE.InterleavedBuffer(D, TB); ib.setUsage(THREE.DynamicDrawUsage); this.tN = n; this.tI = 0; this.tK0 = SONSUZ; this.tK1 = -1; this.tSar = false; this.tSon = -9;
    g.setAttribute('position', new THREE.InterleavedBufferAttribute(ib, 3, 0)); g.setAttribute('t0', new THREE.InterleavedBufferAttribute(ib, 1, 3)); g.setAttribute('v', new THREE.InterleavedBufferAttribute(ib, 4, 4)); g.setAttribute('e', new THREE.InterleavedBufferAttribute(ib, 4, 8));
    // e: tohum, ömür, u, tür (0 un, 1 kırıntı, 2 bulut)
    const m = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, uniforms: this.U, transparent: true, depthWrite: false, vertexShader: `precision highp float; in float t0; in vec4 v, e; uniform vec3 uKam, uRuzgar; uniform float uZaman, uPiksel; out vec4 r; flat out vec2 k; ${isik} ${renkGLSL}
      void main(){ float y = uZaman - t0; if(y < 0.0 || y > e.y || e.y <= 0.0){ gl_Position = vec4(2.0,2.0,2.0,1.0); gl_PointSize = 1.0; return; }
        float rk = floor(e.w*0.1 + 0.01), tur = e.w - 10.0*rk, iri = step(0.5, tur)*step(tur, 1.5), bul = step(1.5, tur), h = fract(e.x*7.13), tau = mix(0.20 + 0.22*h, 0.75, iri), f = tau*(1.0 - exp(-y/tau)), dus = rk > 3.5 ? -0.20 - 0.25*h : mix(0.10 + 0.42*h*h, 2.6, iri)*mix(1.0, 0.25, bul);
        vec3 p = position + v.xyz*f + e.z*(uRuzgar*(y - f)*(1.0 - 0.8*iri) - vec3(0.0, dus, 0.0)*(y - f));
        p += e.z*0.075*min(y, 1.6)*(1.0 - iri)*vec3(sin(e.x*61.0 + y*2.3), 0.6*sin(e.x*37.0 + y*1.9), sin(e.x*83.0 + y*2.1));
        vec3 w = uKam - p; float uz = length(w); w /= uz; float yk = y/e.y, px = v.w*(1.0 + bul*3.4*yk)/(uz*uPiksel), b = clamp(px, 1.7, 90.0);
        float a = mix(0.95, (rk > 3.5 ? 0.055 : 0.030)*(uUzay > 0.5 ? 0.45 : cIc(position) ? 1.0 : mix(1.0, 0.45, uGece)), bul)*smoothstep(1.0, 0.45, yk)*mix(1.0, smoothstep(0.0, 0.12, y), bul)*max(min(1.0, px*px/(b*b)), 0.22*(1.0 - bul));
        r = vec4(vec3(0.90,0.89,0.84)*boyaT(rk)*max(cIsik(p, w, uUzay < 0.5 && cIc(p) ? gunesHizli(p) : 1.0), vec3(1.0,0.94,0.80)*(rk > 3.5 ? 0.95 : 0.0)), a); k = vec2(e.x, bul); gl_PointSize = b; gl_Position = projectionMatrix*viewMatrix*vec4(p, 1.0); }`,
      fragmentShader: `precision highp float; precision highp int; in vec4 r; flat in vec2 k; out vec4 o; ${G.gurultu} void main(){ vec2 q = gl_PointCoord*2.0 - 1.0; float an = atan(q.y, q.x), d = length(q)*(1.0 + (1.0 - k.y)*(0.16*sin(an*3.0 + k.x*40.0) + 0.10*sin(an*5.0 + k.x*90.0))); float a = r.a*(k.y > 0.5 ? max(0.0, exp(-d*d*3.0) - 0.05)*smoothstep(0.18, 0.80, 0.65*dg2(q*1.7 + k.x*97.0) + 0.35*dg2(q*4.3 + k.x*53.0) + 0.12)*1.7 : 1.0 - smoothstep(0.52, 0.98, d)); if(a < 0.003) discard; o = vec4(r.rgb, a); }` });
    const o = this.tO = new THREE.Points(g, m); o.frustumCulled = false; o.matrixAutoUpdate = false; o.renderOrder = 24; o.visible = false; this.kok.add(o);
  }
  _tane(X, Y, hat, vx, vy, dag, bulut, gec = 0) {
    const i = this.tI, D = this.tD, o = i * TB, u = hat.u, R = Math.random; if (++this.tI >= this.tN) { this.tI = 0; this.tSar = true; } if (i < this.tK0) this.tK0 = i; if (i > this.tK1) this.tK1 = i;
    hat.yer(X, Y, _d); const tur = R() < bulut ? 2 : R() < 0.13 ? 1 : 0, a = R() * 6.2832, z = R() * 2 - 1, r = Math.sqrt(1 - z * z) * dag * (0.25 + R()), s = AYAR.kalin * u * 0.35; hat.teget(X, _t);
    D[o] = _d.x + (R() - 0.5) * s; D[o + 1] = _d.y + (R() - 0.5) * s; D[o + 2] = _d.z + (R() - 0.5) * s; D[o + 3] = this.t + gec + R() * 0.03; D[o + 4] = u * (_t.x * vx + Math.cos(a) * r); D[o + 5] = u * (vy + z * dag * (0.25 + R())); D[o + 6] = u * (_t.z * vx + Math.sin(a) * r);
    D[o + 7] = u * (tur === 2 ? 0.07 + 0.10 * R() : tur === 1 ? 0.009 + 0.010 * R() * R() : 0.0035 + 0.0055 * R() * R()); D[o + 8] = R(); const om = tur === 1 ? 0.7 + 0.5 * R() : tur === 2 ? 0.9 + 0.9 * R() : 0.8 + 1.7 * R() * R(); D[o + 9] = om; D[o + 10] = u; D[o + 11] = tur + 10 * this._tr; const son = this.t + gec + om + 0.1; if (son > this.tSon) this.tSon = son;
  }
  /** Toz püskürt. vx, vy: adam boyu/sn (hat yönünde, yukarı); dagit: gelişigüzel hız; yay: başlangıç yarıçapı (adam boyu) */
  toz(X, Y, hat, { n = 40, vx = 0, vy = 0, dagit = 0.7, yay = 0.03, bulut = 0.12, renk = 0 } = {}) { n = Math.min(n, this.tN >> 1); this._tr = renk; for (let i = 0; i < n; i++) { const a = Math.random() * 6.2832, r = Math.sqrt(Math.random()) * yay; this._tane(X + Math.cos(a) * r, Y + Math.sin(a) * r, hat, vx, vy, dagit, bulut); } this._tr = 0; }

  // ---- eldeki tebeşir --------------------------------------------------------
  _tebesirKur() {
    const b = this.b, isk = this.isk = isikU(b), hac = hacimKur(b.r, b.kalite < 0.75 ? 64 : 128), m = govdeMalzemesi(b, hac, isk), ol = m.uniforms.kOl = { value: 0.001 }; m.uniforms.kYak = { value: 0.93 }; m.uniforms.kIsi = { value: V3() }; const de = (s, a, c) => { if (!s.includes(a)) console.error('tebeşir: beklenen parça yok', a); return s.split(a).join(c); };
    // gövde milimetreyle tanımlı; kOl dünyadaki boyunu verir. Derinlik göze doğru çekilir: tebeşir oyuncunun elinde, eşyaya gömülmez.
    m.vertexShader = 'uniform float kOl; ' + de(m.vertexShader, 'kR*yq*0.001', 'kR*yq*kOl'); let f = m.fragmentShader; f = de(f, 'in vec3 yq;', 'in vec3 yq; uniform float kOl, kYak; uniform vec3 kIsi;'); f = de(f, 'float zg = (viewMatrix', 'L += alb*kIsi*(0.45 + 0.55*ao)*(0.50 + 0.50*max(dot(N, tbGeceYon), 0.0)); float zg = (viewMatrix');   // elde ve havada: gölgede griye düşmez, biçimi kalır
    f = de(f, '(uKam - kP)*kR*1000.0', '(uKam - kP)*kR/kOl'); f = de(f, 'wp = kP + kR*q*0.001', 'wp = kP + kR*q*kOl'); f = de(f, 'vec4(wp,1.0)).z;', 'vec4(wp,1.0)).z*kYak;'); m.fragmentShader = f;
    const o = this.tO2 = new THREE.Mesh(KUTU, m); o.frustumCulled = false; o.renderOrder = 26; o.visible = false; this.kok.add(o); this._k = { p: V3(), a: V3(), n: V3(), L: 0.08 }; this._yuz = [0.80, 0.6]; this._sal = 0;
    o.onBeforeRender = (r, s, kam) => this._tebesirYer(kam, ol, m.uniforms);
    this.pr = []; this._prVer = () => { const n = govdeMalzemesi(b, hac, isk); n.uniforms.kOl = { value: 0.001 }; n.uniforms.kYak = { value: 0.997 }; n.uniforms.kIsi = { value: V3() }; n.vertexShader = m.vertexShader; n.fragmentShader = m.fragmentShader; const q = new THREE.Mesh(KUTU, n), k = { p: V3(), a: V3(), n: V3(), L: 0.020 }; q.frustumCulled = false; q.renderOrder = 23; q.visible = false; q.userData = { X: 0, Y: 0, hat: null, k, i: this.pr.length }; q.onBeforeRender = (r, s, kam) => this._parcaYer(q, kam); this.kok.add(q); this.pr.push(q); return q; };
    const cg = new THREE.CylinderGeometry(1, 1, 1, 14); cg.translate(0, 0.5, 0); const c = this.tG = new THREE.Mesh(cg, this.b.isik.m); c.matrixAutoUpdate = false; c.matrix.makeScale(0, 0, 0); c.matrixWorld.copy(c.matrix); c.frustumCulled = false; if (this.golge) this.b.isik.golgeVer(c);
  }
  /** Eldeki tebeşir. boy: 0..1 kalan. null: el boş. goster: false gizler */
  tebesir(o) { if (!o || o.goster === false) { this._tb = null; return; } const t = this._tb ||= { X: 0, Y: 0, hat: null, boy: 1, basili: false, hiz: 0, yb: 0 }; t.X = o.X; t.Y = o.Y; t.hat = o.hat; t.boy = kes(o.boy ?? 1, 0, 1); t.basili = !!o.basili; t.hiz = Math.min(12, Math.abs(o.hiz || 0)); t.renk = o.renk ?? this.renk; }
  /** Yoldaki tebeşir parçaları: havada ağır ağır dönen gerçek tebeşir. liste: [{ X, Y, var }] (var === false: toplandı) ya da null. Bir kez ya da her kare çağrılabilir. */
  parcalar(liste, hat) { const n = liste ? liste.length : 0; for (let i = 0; i < Math.max(n, this.pr.length); i++) { if (i >= n) { this.pr[i].visible = false; continue; } const q = this.pr[i] || this._prVer(), t = liste[i], d = q.userData; d.X = t.X; d.Y = t.Y; d.hat = hat; d.uc = t.uc || 0; d.renk = t.renk || 0; q.visible = t.var !== false; } }
  _parcaYer(q, kam) {
    const d = q.userData, k = d.k, u = q.material.uniforms, U = d.hat.u, z = this.t, f = d.i * 1.7, e = kam.projectionMatrix.elements, by = AYAR.parcaBoy * (d.renk ? 1.2 : 1), ol = by * U / 20; u.kOl.value = ol; { const c = RENK[d.renk || 0], g = d.renk ? (1.12 + 0.14 * Math.sin(z * 2.6 + f)) * (1.6 - 0.6 * this.isk.tbIc.value) : 1; u.kRenk.value.set(c[0] * g, c[1] * g, c[2] * g); } d.hat.teget(d.X, _a); d.hat.normal(d.X, _b);
    const c = z * 1.5 + f; k.a.copy(_y).addScaledVector(_a, 0.62 * Math.cos(c)).addScaledVector(_b, 0.62 * Math.sin(c)).normalize(); k.n.copy(_b); d.hat.yer(d.X, d.Y + 0.045 * Math.sin(z * 2.1 + f), k.p).addScaledVector(k.a, -by * U * 0.5); if (d.uc > 0 && this._tb && this._mm) { const e = d.uc * d.uc * (3 - 2 * d.uc), H = this._k, m = this._mm; k.p.lerp(_c.copy(H.p).addScaledVector(H.a, (H.L * 1000 - 13) * m), e).addScaledVector(_y, 0.55 * U * Math.sin(Math.PI * e) * (1 - e)); k.a.lerp(H.a, e).normalize(); k.n.lerp(H.n, e).normalize(); u.kOl.value = ol + (m - ol) * e; }   // toplandı: eldeki tebeşirin ucuna uçar
    durusYaz(u, k, { yuvar: (z * 0.9 + f) * (1 - d.uc) + 0.6 * d.uc + 9 * d.uc * (1 - d.uc), temas: 0, facet: this._yuz, yuz: 0 }); u.zP.value.set(e[10], e[14]); this._isikYer(k.p, kam.matrixWorld.elements); this._isi(u, 0.75 + 0.25 * d.uc);
  }
  /** Uçan parçanın oyun koordinatındaki yeri (tozu ardında kalsın) */
  _ucX(q, y) { const d = q.userData, t = this._tb, e = d.uc * d.uc * (3 - 2 * d.uc), a = y ? d.Y : d.X, c = t ? (y ? t.Y : t.X) : a; return a + (c - a) * e + (y ? 0.55 * Math.sin(Math.PI * e) * (1 - e) : 0); }
  /** Tebeşirin kendi sıcak ışığı (_isikYer'den sonra). g: pay */
  _isi(u, g) { const E = AYAR.elIsi, n = kes((this.U.uGece.value - 0.25) / 0.6, 0, 1); g *= this.isk.tbIc.value ? E[0] : E[1] + (E[2] - E[1]) * n; u.kIsi.value.set(1.10 * g, 0.98 * g, 0.76 * g); }
  /** Toplanacak tebeşirlerin çevresinde nabız gibi atan, elle çizilmiş kesik halka. Adamın örnekli ağına eklenir: ayrı çizim yok. Alınınca büyüyüp dağılır. */
  _halkalar(dt) {
    const D = this.ad.dz, KES = 7, PR = 4, z = this.t; let n = this.adN || 0; const n0 = n;
    for (const q of this.pr) {
      const d = q.userData, h = d.hat; if (!q.visible || !h || n + KES * PR > ADAM) continue; const U = h.u, uc = d.uc || 0, f = d.i * 1.7, R = AYAR.halka * (d.renk ? 0.92 : 1) * (1 + 0.09 * Math.sin(z * 3.4 + f)) * (1 + 1.5 * uc * (2 - uc));
      if (!uc) d.pat = false; else if (!d.pat) { d.pat = true; this._tr = 4 + (d.renk || 0); for (let i = 0; i < 44; i++) { const a = (i + Math.random()) / 44 * 6.2832, c = Math.cos(a), s = Math.sin(a); this._tane(d.X + c * R, d.Y + s * R, h, c * 1.9, s * 1.9, 0.25, 0.10); } this._tr = 0; }
      if (uc > 0.97) continue; if (!uc && Math.random() < dt * 9) { this._tr = 4 + (d.renk || 0); this._tane(d.X + (Math.random() - 0.5) * 0.5, d.Y - 0.1 + (Math.random() - 0.5) * 0.4, h, 0, 0.35, 0.06, 0); this._tr = 0; }
      const kare = Math.floor(z * 7) + d.i * 13, w = 0.042 * U; h.teget(d.X, _t);
      for (let k = 0; k < KES; k++) {
        const r1 = sac(k * 7.1 + kare * 3.3), r2 = sac(k * 3.7 + kare * 5.9), a0 = z * 0.45 + f + (k + 0.10 * r1) / KES * 6.2832, da = 6.2832 / KES * (0.56 + 0.10 * r2) / PR, rr = R * (1 + 0.035 * (r1 - 0.5));
        for (let j = 0; j < PR; j++) {
          const o = n++ * B, a = a0 + j * da, b = a + da, ra = rr * (1 + 0.02 * Math.sin(a * 5 + kare)), rb = rr * (1 + 0.02 * Math.sin(b * 5 + kare)), ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b), l = rr * da * U, s0 = (k * 11.3 + d.i * 5.1) * w + j * l;
          h.yer(d.X + ca * ra, d.Y + sa * ra, _a); h.yer(d.X + cb * rb, d.Y + sb * rb, _b); D[o] = _a.x; D[o + 1] = _a.y; D[o + 2] = _a.z; D[o + 3] = s0; D[o + 4] = _b.x; D[o + 5] = _b.y; D[o + 6] = _b.z; D[o + 7] = s0 + l;
          D[o + 8] = -sa * _t.x; D[o + 9] = ca; D[o + 10] = -sa * _t.z; D[o + 11] = w * (0.8 + 0.1 * j); D[o + 12] = -sb * _t.x; D[o + 13] = cb; D[o + 14] = -sb * _t.z; D[o + 15] = w * (0.9 + 0.1 * j); D[o + 16] = -3; D[o + 17] = z - uc * 0.95 + 1e-4; D[o + 18] = 1; D[o + 19] = (98 + 100 * (d.renk || 0)) * 4 + (j ? 0 : 1) + (j === PR - 1 ? 2 : 0);
        }
      }
    }
    this.ad.g.instanceCount = n; if (n > n0) { this.ad.ib.clearUpdateRanges(); this.ad.ib.addUpdateRange(0, n * B); this.ad.ib.needsUpdate = true; }
  }
  _isikYer(p, e) {
    const ic = !this.uzay && p.x > SINIF.x0 - 0.3 && p.z > -0.3 ? 1 : 0, g = this.uzay ? 1 : ic ? 0 : kes((this.U.uGece.value - 0.25) / 0.6, 0, 1), I = this.isk; I.tbIc.value = ic; I.tbGolgeli.value = this.uzay ? 0 : 1; I.tbGece.value.set(0.66, 0.70, 0.62).multiplyScalar(ic ? 0.24 : 0.92 * g); I.tbGeceYon.value.set(-0.62 * e[0] + 0.62 * e[4] + 0.48 * e[8], -0.62 * e[1] + 0.62 * e[5] + 0.48 * e[9], -0.62 * e[2] + 0.62 * e[6] + 0.48 * e[10]).normalize(); I.tbDUc.value.setScalar(0);
  }
  _tebesirYer(kam, ol, u) {
    const t = this._tb, k = this._k; if (!t) return; const e = kam.matrixWorld.elements, p = kam.projectionMatrix.elements; t.hat.yer(t.X, t.Y, k.p); _a.set(e[12], e[13], e[14]).sub(k.p); const uz = _a.length(), dr = Math.abs(_a.x * e[8] + _a.y * e[9] + _a.z * e[10]); _a.divideScalar(uz);
    const ek = AYAR.tebesirBoy * kes(0.55 + 0.45 * p[5] / p[0], 0.7, 1) * 2.16 / p[5] * dr, mm = ek / 80; ol.value = mm; k.p.addScaledVector(_a, mm * 5);
    const z = this.t, ti = t.yb * Math.min(1, t.hiz * 0.4 + 0.12), x = 0.60 + 0.030 * ti * Math.sin(z * 71) + 0.02 * Math.sin(z * 1.3), y = 0.70 + 0.026 * ti * Math.sin(z * 83 + 1) + 0.05 * (1 - t.yb), w = 0.40;
    k.a.set(e[0] * x + e[4] * y + e[8] * w, e[1] * x + e[5] * y + e[9] * w, e[2] * x + e[6] * y + e[10] * w).normalize(); k.n.set(e[8], e[9], e[10]).multiplyScalar(0.8).addScaledVector(_y, 0.25).normalize(); k.L = AYAR.tebesirEnAz + (0.080 - AYAR.tebesirEnAz) * t.boy; this._yuz[0] = 0.74; durusYaz(u, k, { yuvar: 0.6, temas: 0, facet: this._yuz, yuz: 0 }); u.zP.value.set(p[10], p[14]);
    this._isikYer(k.p, e); this._isi(u, 1 + 0.25 * t.yb);
    this._mm = mm;
  }

  // ---- kare ----------------------------------------------------------------
  gorunur(a) { a = !!a; if (this.kok.visible === a) return; this.kok.visible = a; this.mG.uniforms.uGor.value = a ? 1 : 0; if (this.golge) { this.b.isik.kirli = true; this.bekleyen = false; } }
  _kutuya(p, w) { if (!this.golge) return; const e = this.b.isik.U.gMat.value.elements, x = e[0] * p.x + e[4] * p.y + e[8] * p.z + e[12], y = e[1] * p.x + e[5] * p.y + e[9] * p.z + e[13], z = e[2] * p.x + e[6] * p.y + e[10] * p.z + e[14], k = this.kutu, r = w * 0.12 + 0.002; if (x < -0.02 || x > 1.02 || y < -0.02 || y > 1.02 || z < 0 || z > 1) return; if (x - r < k[0]) k[0] = x - r; if (y - r * 2 < k[1]) k[1] = y - r * 2; if (x + r > k[2]) k[2] = x + r; if (y + r * 2 > k[3]) k[3] = y + r * 2; }
  /** Duvar gölgesi: 0 kapalı, 1 tam (tahta bölümü ve sınıfa çıkış) */
  duvarGolge(g) { this.mW.uniforms.uKoyu.value = g; for (const o of this.dg) o.visible = g > 0.01; }
  /** Her kare, u.kare'den önce. dt sn, kam: THREE.PerspectiveCamera (son karenin kamerası yeter) */
  guncelle(dt, kam) {
    this.t += dt; this.U.uZaman.value = this.t; this._yukGuncelle(dt); const cz = this.cz, D = cz.dz;
    if (this.olen.length) { let k = 0; for (const i of this.olen) { if (this.t > D[i * B + 17] + D[i * B + 18] + 0.05) { D[i * B + 18] = 0; this._kirlet(i); this.bos.push(i); } else { this.olen[k++] = i; if (this.golge) { const o = i * B; this._kutuya(_a.set(D[o], D[o + 1], D[o + 2]), D[o + 11]); this._kutuya(_a.set(D[o + 4], D[o + 5], D[o + 6]), D[o + 11]); } } } this.olen.length = k; }
    cz.g.instanceCount = this.ust; if (this.kir1 >= 0) { cz.ib.addUpdateRange(this.kir0 * B, (this.kir1 - this.kir0 + 1) * B); cz.ib.needsUpdate = true; this.kir0 = SONSUZ; this.kir1 = -1; }
    if (this.tK1 >= 0) { const tB = this.tB; if (this.tSar) tB.addUpdateRange(0, this.tN * TB); else tB.addUpdateRange(this.tK0 * TB, (this.tK1 - this.tK0 + 1) * TB); tB.needsUpdate = true; this.tK0 = SONSUZ; this.tK1 = -1; this.tSar = false; } this.tO.visible = this.t < this.tSon;
    const hl0 = this.uzay || !kam ? 0 : (kam.position.x > SINIF.x0 ? kes((SINIF.x0 + 1.25 - (this._adX ?? 9)) / 0.7, 0, 1) : 1) * AYAR.hale * (1 - kes((this.U.uGece.value - 0.3) / 0.45, 0, 1)), hI = !this.uzay && kam && kam.position.x > SINIF.x0 ? Math.max(hl0, AYAR.haleIc) : 0, hl = Math.max(hl0, hI); this.mH.uniforms.uHale.value = hl; this.mH.uniforms.uHaleC.value = hI ? Math.max(0.5, hl0 / AYAR.hale) : 1; cz.L[2].visible = this.ad.L[2].visible = hl > 0.01;
    const t = this._tb; this.tO2.visible = !!t; if (t) { t.yb += ((t.basili ? 1 : 0) - t.yb) * Math.min(1, dt * 14); const c = RENK[t.renk || 0], g = t.renk ? 1.5 - 0.5 * this.isk.tbIc.value : 1, v = this.tO2.material.uniforms.kRenk.value, h = 1 - Math.exp(-dt * 9); v.set(v.x + (c[0] * g - v.x) * h, v.y + (c[1] * g - v.y) * h, v.z + (c[2] * g - v.z) * h); } if (t && t.basili && t.hat && Math.random() < dt * (18 + 9 * t.hiz)) { this._tr = 4 + (t.renk || 0); this._tane(t.X, t.Y, t.hat, 0, 0.12, 0.28, 0.20); this._tane(t.X, t.Y, t.hat, 0, 0.12, 0.5, 0); this._tr = 0; }   // çizerken ucunda parlayan toz bulutu
    this._halkalar(dt); for (const q of this.pr) if (q.visible && q.userData.renk) { const d = q.userData; this._tr = d.renk; if (Math.random() < dt * (d.uc ? 90 : 26)) { const a = Math.random() * 6.2832, r = d.uc ? 0.1 : 0.16 + 0.34 * Math.random(); this._tane(d.uc ? this._ucX(q, 0) : d.X + Math.cos(a) * r, d.uc ? this._ucX(q, 1) : d.Y + Math.sin(a) * r, d.hat, -Math.sin(a) * 0.12, 0.10 + Math.cos(a) * 0.12, 0.05, 0.10); } this._tr = 0; } this._temasGuncelle(); if (this.golge) this._golge(t);
  }
  _golge(t) { // sınıfın gölge haritasını yalnız değişen dikdörtgende yenile
    const I = this.b.isik, c = this.tG; if (!this.kok.visible) t = null; const k = this.kutu, e = this.eskiKutu, kk = this._k;
    if (t && this._mm && kk.p.x > SINIF.x0 - 0.3) { _q.setFromUnitVectors(_y, kk.a); const r = this._mm * 5; c.matrix.compose(kk.p, _q, _a.set(r, kk.L * 1000 * this._mm, r)); this._kutuya(kk.p, r * 2); this._kutuya(_b.copy(kk.p).addScaledVector(kk.a, kk.L * 1000 * this._mm), r * 2); } else c.matrix.makeScale(0, 0, 0); c.matrixWorld.copy(c.matrix);
    if (I.kirli && !this.bekleyen) { I.rt.scissorTest = false; }   // başkası bütününü istiyor
    else { if (k[2] < k[0] && e[2] < e[0]) { this.bekleyen = false; return; } const n = I.n, x0 = Math.max(0, Math.floor(Math.min(k[0], e[0]) * n) - 3), y0 = Math.max(0, Math.floor(Math.min(k[1], e[1]) * n) - 3), x1 = Math.min(n, Math.ceil(Math.max(k[2], e[2]) * n) + 3), y1 = Math.min(n, Math.ceil(Math.max(k[3], e[3]) * n) + 3); if (x1 > x0 && y1 > y0) { I.rt.scissor.set(x0, y0, x1 - x0, y1 - y0); I.rt.scissorTest = true; I.kirli = true; this.bekleyen = true; } }
    if (!this._sar) { this._sar = true; const eski = I.once.bind(I); I.once = () => { const v = I.kirli; eski(); if (v && !I.kirli) { this.bekleyen = false; I.rt.scissorTest = false; const q = this.eskiKutu; this.eskiKutu = this.kutu; this.kutu = q; q[0] = q[1] = 9; q[2] = q[3] = -9; } }; }
  }
  kapat() { this.kok.removeFromParent(); const s = this.b.isik.golge; for (let i = s.length - 1; i >= 0; i--) if (s[i] === this.tG || s[i].geometry === this.cz.g || s[i].geometry === this.ad.g) s.splice(i, 1); this.b.isik.rt.scissorTest = false; this.b.isik.kirli = true; this.golge = false; this.cz.g.dispose(); this.ad.g.dispose(); this.tO.geometry.dispose(); }
}

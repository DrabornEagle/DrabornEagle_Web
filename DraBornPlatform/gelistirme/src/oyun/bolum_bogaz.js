// 4. bölüm: gece, Boğaz. Tebeşir adam dev boyda; arada 1500 metre su. Oyuncu bir çizgi çeker, tebeşirler çoğalıp altına köprü örer.
// Dünya filmin boğazıdır (sahne/bogaz.js). Burada eklenenler: üç kayalık (ortadaki fener adası), köprü örgüsü, gökteki soru, adamın sudaki yansıması, bölüm için yeniden çizilmiş vapur rotaları.
import * as THREE from 'three';
import { KIYI, KARSI_X, DENIZ_Y, RIHTIM_Y } from '../cekirdek/dunya.js';
import { yerH, rast, fbm } from '../sahne/bogaz/arazi.js';
import { Kur } from '../sahne/bogaz/yapilar.js';
import { kurAg } from '../sahne/bogaz/simgeag.js';
import { Hat } from './hat.js';
import { KopruOrgusu, Serit } from './bogaz_kopru.js';
import { GokKafa } from './bogaz_gok.js';
import { Trafik } from './bogaz_trafik.js';
import { Goge } from './bogaz_goge.js';
export { AYAR } from './bogaz_kopru.js';

const { min, max, abs, sin, cos, PI, hypot } = Math, kis = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x, kar = (a, b, t) => a + (b - a) * t, yum = (a, b, x) => { const t = kis((x - a) / (b - a)); return t * t * (3 - 2 * t); };
/** Ayarlanabilir sayılar */
export const BOGAZ = {
  u: 52,                                                // adam boyu (m). 40-60 arasında çalışır; boşluklar adam boyuyla ölçüldüğünden u büyüdükçe kısalır
  kiyiPay: 1.5, tepePay: 2.9,                           // rıhtımda ve karşı tepede yürünen yer (adam boyu)
  ada: [{ f: 0.225, yari: 0.78, h: 0.52 }, { f: 0.490, yari: 0.86, h: 0.80, fener: 1 }, { f: 0.752, yari: 0.76, h: 0.60 }],   // f: iki kıyı arasında yeri (0..1), yarı boy ve yükseklik adam boyu
  genis: 12.5, genisDik: 9.2, fov: 34, fovDik: 50,      // ekranda görünen genişlik (adam boyu), yatay ve dik ekran
  kamY: 22,                                             // kameranın sudan yüksekliği (m)
  isik: [[0, 63.4], [0.55, 63.75], [0.80, 65.0], [1, 67.7]],   // yol payı -> film zamanı: uzun mor alaca, karşı kıyıda gece
  poz: [1.10, 1.30],                                    // poz (EV): alacada, gecede
  yaziKal: 5.0,                                         // gökteki soru bu saniyede toza dönmeye başlar
  vapurHiz: 11, cikisSn: 4.6, Tcikis: 77.8,            // çıkışın süresi ve sonundaki film zamanı
};

/** Kayalık: tepesi yürünen düzlük, çevresi yarık yarık uçurum. ust(x): x metredeki tepe yüksekliği (denizden, m) */
function kaya(k, cx, cz, a, b, ust, tohum) {
  const NA = 88, PR = [[0, 1], [0.45, 1], [0.80, 1], [0.93, 0.985], [1.0, 0.90], [1.035, 0.74], [1.07, 0.56], [1.13, 0.42], [1.17, 0.30], [1.27, 0.20], [1.36, 0.10], [1.52, 0.045], [1.66, -0.10]], N = PR.length, P = [];
  for (let j = 0; j < N; j++) for (let i = 0; i <= NA; i++) {
    const t = (i % NA) / NA * 2 * PI, c = cos(t), s = sin(t), dis = Math.pow(Math.pow(abs(c), 3) + Math.pow(abs(s), 3), -1 / 3), [r0, h0] = PR[j], kn = yum(0.8, 1.05, r0), yar = abs(fbm(c * 3.1 + tohum, s * 3.1, 4, tohum)) * 0.9, iri = fbm(c * 1.3 + tohum, s * 1.3 + 4, 2, tohum + 9);
    const r = r0 * dis * (1 + kn * (0.24 * iri - 0.20 * yar)) , x = c * r * a, z = s * r * b * (1 + 0.25 * iri), H = ust(kis(x, -a, a)), h = H * (h0 + (h0 < 0.95 && h0 > 0 ? 0.13 * fbm(c * 5 + j * 1.7, s * 5 + tohum, 3, tohum + j) : 0)) + (r0 < 0.95 && abs(z) > 5 ? 1.6 * fbm(x / 13, z / 13, 3, tohum) * (r0 > 0.4 ? 1 : 0) : 0); P.push([x, h, z]); }
  const q = (j, i) => P[j * (NA + 1) + i]; k.yer(0, cx, DENIZ_Y, cz); const yer = (j, i, dis = 1.004) => { const p = q(j, i); return [cx + p[0] * dis, DENIZ_Y + p[1] + 0.25, cz + p[2] * dis]; }; for (let j = 0; j < N - 1; j++) for (let i = 0; i < NA; i++) { const g = 0.13 + 0.05 * ((i * 7 + j * 13) % 5) / 4; k.boya([g * 1.05, g, g * 0.90], 1, j < 4 ? 0.16 : 0.85); const A = q(j, i), B = q(j, i + 1), C = q(j + 1, i + 1), D = q(j + 1, i); if (j) k.uc(A, B, C); k.uc(A, C, D); }
  return { yer, NA, N };
}
function fenerKule(k, L, x, y, z, H) { // beyaz kule, kırmızısız: filmin taş ve kurşun dili
  k.yer(0, x, y, z); const T = [0.60, 0.57, 0.50]; k.boya(T, 1, 0.8); k.kutu(-7, 7, -8, 1.2, -6, 6); k.boya(T, 9, 0.9); k.kutu(-6, 6, 1.2, 6.2, -4.5, 4.5); k.boya([0.20, 0.21, 0.22], 2, 0.5); k.kutu(-6.4, 6.4, 6.2, 9.4, -5, 5, 0.30);
  k.boya(T, 4, 1); k.don([[2.7, 0], [2.0, H * 0.80], [2.9, H * 0.82], [3.0, H * 0.845], [1.7, H * 0.85]], 16, 11, 0); k.boya([0.9, 0.86, 0.7], 3, 1); k.don([[1.5, H * 0.85], [1.5, H * 0.95]], 12, 11, 0); k.boya([0.18, 0.19, 0.20], 2, 0.6); k.don([[2.0, H * 0.95], [1.2, H * 0.985], [0.2, H], [0, H * 1.06]], 12, 11, 0);
  L.push([x + 11, y + H * 0.90, z, 3.2, 0.95], [x + 11, y + H * 0.90, z - 1.6, 1.4, 0.9]); for (const q of [-5, 0, 5]) L.push([x + q, y + 3.2, z - 5.2, 0.34, 0.62]);
}

export function bolumBogaz(o) {
  const { u: uy } = o, b = o.b || uy.b, B = BOGAZ, u = B.u, bogaz = b.moduller.bogaz, { ortak, yans, tekne } = bogaz, mal = tekne.V[0].g.children[0].material, isikM = tekne.V[0].g.children[1].material;
  const x0 = KIYI.x + B.kiyiPay * u, deniz = KIYI.x - KARSI_X, sonX = KARSI_X - B.tepePay * u - 260, z0 = KIYI.z, hat = new Hat([[x0, RIHTIM_Y, z0], [KIYI.x, RIHTIM_Y, z0], [(KIYI.x + KARSI_X) / 2, RIHTIM_Y, z0], [KARSI_X, RIHTIM_Y, z0], [sonX, RIHTIM_Y, z0]], { u });
  const Xk = B.kiyiPay, Xs = Xk + deniz / u, Xb = Xs + B.tepePay, suY = (DENIZ_Y - RIHTIM_Y) / u, dunyaX = X => x0 - X * u;
  // ---- zemin ----
  const adalar = B.ada.map((a, i) => { const X = Xk + (Xs - Xk) * a.f; return { ...a, X, X0: X - a.yari, X1: X + a.yari, ust: d => a.h + 0.030 * sin(d * 3.1 + i * 2) + 0.018 * sin(d * 7.3 + i) }; });   // ust(d): merkeze göre X kayması -> Y
  const zemin = [[[-1.5, 0], [Xk, 0]]]; for (const a of adalar) { const p = []; for (let j = 0; j <= 10; j++) { const d = kar(-a.yari, a.yari, j / 10); p.push([a.X + d, a.ust(d) - 0.05 * Math.pow(abs(d) / a.yari, 8)]); } zemin.push(p); }
  const tepeY = X => { let s = 0; for (let j = -2; j <= 2; j++) s += yerH(dunyaX(X) + j * 14, z0); return (s / 5 - RIHTIM_Y + 6 + 11 * yum(Xs + 0.8, Xs + 2.6, X)) / u; }; { const p = []; for (let X = Xs - 0.12; X < Xb + 3.5; X += 0.22) p.push([X, max(0.10, tepeY(max(X, Xs + 0.3)))]); zemin.push(p); }
  const sonNokta = [Xb, tepeY(Xb)];

  // ---- sahne ----
  const kayalar = []; const yb = new THREE.Vector3(), ys = new THREE.Vector3(), yu = new THREE.Vector3(), yh = new THREE.Vector3(); let kok = null, org = null, golge = null, levha = null, yaziG = null, eskiR = null, eskiB = null, t = 0, yaziT = -1, islak = false, gok = null, gokAcik = false, yildizVar = false, bakT = -1, bakSon = -1, inisT = -1, huzme = null, trafik = null, goge = null; const V3 = () => new THREE.Vector3(), kp = V3(), kh = V3(), cp = V3(), ch = V3(), ap = V3(), aq = V3(), ac = V3(), vq = V3(), kSon = { p: V3(), h: V3(), fov: B.fov };
  const rota = (xm, z1, H, R, sag) => { const C = 2 * H + 2 * PI * R, D = PI * R; return q => { q = ((q % C) + C) % C; if (q < H) return { x: xm, z: z1 + q, yon: PI / 2, duz: yum(0, 170, q) }; if (q < H + D) { const f = (q - H) / R; return { x: xm + sag * (1 - cos(f)) * R, z: z1 + H + sin(f) * R, yon: PI / 2 - sag * f, duz: 0 }; } if (q < 2 * H + D) return { x: xm + sag * 2 * R, z: z1 + H - (q - H - D), yon: -PI / 2, duz: yum(0, 170, q - H - D) }; const f = (q - 2 * H - D) / R; return { x: xm + sag * (1 + cos(f)) * R, z: z1 - sin(f) * R, yon: -PI / 2 - sag * f, duz: 0 }; }; };
  let basamak = -1, parcaT = -9;
  /** Köprünün her parçası bir basamak yukarıdan çınlar; ara verilirse baştan */
  function parcaSes(tur) { if (t - parcaT > 2.6) { basamak = -1; o.ses?.olay?.('kopru_kuruluyor', { siddet: 0.45 }); } parcaT = t; basamak++; const n = basamak < 6 ? basamak : 4 + basamak % 2; o.ses?.olay?.('kopru_' + n, { siddet: tur === 'kule' ? 1 : 0.7, x: 0.15 }); }
  function kur() { if (kok) return;
    kok = new THREE.Group(); kok.visible = false; yans.add(kok); kayalar.length = 0; org = new KopruOrgusu({ ortak, kok, hat, su: suY }); org.parca = parcaSes; golge = new Serit(ortak, org.zaman, { kap: 900, yalnizAyna: 1, parlak: 0.95 }); kok.add(golge.o); trafik = new Trafik(ortak, hat); kok.add(trafik.o);
    const k = new Kur(), L = [], R = rast(909); adalar.forEach((a, i) => { const cx = dunyaX(a.X), ust = x => (a.ust(-x / u)) * u + RIHTIM_Y - DENIZ_Y - 0.6, bz = a.fener ? 30 : 23; kayalar.push(kaya(k, cx, z0, a.yari * u, bz, ust, 11 + i * 17));
      if (a.fener) fenerKule(k, L, cx + 4, DENIZ_Y + ust(0) - 0.8, z0 + 17, 34); else for (let j = 0; j < 3; j++) { const x = (R() - 0.5) * a.yari * u * 1.1, z = 11 + R() * 5, w = 3 + R() * 2.5; k.yer((R() - 0.5) * 0.7, cx + x, DENIZ_Y + ust(x) - 0.6, z0 + z); k.boya([0.56, 0.52, 0.44], 9, 0.8); k.kutu(-w, w, -2, 4.6, -3, 3); k.boya([0.20, 0.10, 0.07], 0, 0); k.kutu(-w - 0.5, w + 0.5, 4.6, 7.4, -3.5, 3.5, 0.35); L.push([cx + x, DENIZ_Y + ust(x) + 2.2, z0 + z - 3.4, 0.4, 0.55]); }
      // eteğinde küçük iskele ve fenerler
      const ix = cx - a.yari * u * 0.55, iz = z0 - bz * 1.42; k.yer(0, ix, DENIZ_Y, iz); k.boya([0.17, 0.13, 0.09], 1, 0.5); k.kutu(-9, 9, 0.9, 1.5, -9, 7); for (let q = -8; q <= 8; q += 4) k.kutu(q - 0.3, q + 0.3, -3, 2.4, -8.8, -8.2); L.push([ix - 8, DENIZ_Y + 5, iz - 8, 0.65, 0.40], [ix + 8, DENIZ_Y + 5, iz - 8, 0.65, 0.40]); for (let q = 0; q < 5; q++) { const x = (R() - 0.5) * a.yari * u * 2.1; L.push([cx + x, DENIZ_Y + 3.4 + R() * 4, z0 - bz * (1.38 + 0.1 * R()), 0.32, 0.42]); } });
    const m = new THREE.Mesh(kurAg(k), mal); m.frustumCulled = false; kok.add(m);
    { const g = new THREE.BufferGeometry(), P = [], V = [], W = []; for (const [x, y, z, i, r] of L) { P.push(x, y, z); V.push(i, r, 9, 0.40); W.push(R()); } g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('v1', new THREE.Float32BufferAttribute(V, 4)); g.setAttribute('v2', new THREE.Float32BufferAttribute(W, 1)); const p = new THREE.Points(g, isikM); p.frustumCulled = false; p.renderOrder = 2; kok.add(p); }
    // fenerin dönen huzmesi
    { const a = adalar.find(q => q.fener), g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([0, -1, 0, 1, -1, 0, 1, 1, 0, 0, -1, 0, 1, 1, 0, 0, 1, 0], 3)); huzme = new THREE.Mesh(g, new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor, uniforms: { uAyna: ortak.uAyna, uGoz: ortak.uGoz, uM: { value: new THREE.Vector3(dunyaX(a.X) + 15, DENIZ_Y + a.h * u + 30, z0 + 17) }, uTo: org.zaman },
      vertexShader: `uniform vec3 uM, uGoz; uniform float uTo, uAyna; out vec2 q; out float g; void main(){ float a = uTo*0.42 + 1.9; vec3 d = vec3(cos(a), 0.015, sin(a)), y = normalize(uGoz - uM), s = normalize(cross(d, y)); float L = 620.0; vec3 p = uM + d*L*position.x + s*position.y*(0.9 + 26.0*position.x); q = position.xy; g = 0.35 + 1.3*pow(max(dot(d, y), 0.0), 6.0); if(uAyna > 0.5) p.y = ${(2 * DENIZ_Y).toFixed(1)} - p.y; gl_Position = projectionMatrix*viewMatrix*vec4(p, 1.0); }`,
      fragmentShader: `precision highp float; in vec2 q; in float g; out vec4 o; void main(){ float a = exp(-q.y*q.y*5.0)*pow(1.0 - q.x, 2.2)*smoothstep(0.0, 0.02, q.x)*0.055*g; o = vec4(vec3(1.0, 0.86, 0.58)*a, 0.0); }` })); huzme.frustumCulled = false; huzme.renderOrder = 29; kok.add(huzme); }
    // basılan yerlerin kenarı tebeşirle çizilmiştir: gece de okunur
    const S = org.serit, ci = (p, w, par, dy, dw) => { let s = 0; for (let j = 1; j < p.length; j++) { const A = hat.yer(p[j - 1][0], p[j - 1][1] + dy, V3()), C = hat.yer(p[j][0], p[j][1] + dy, V3()); S.ekle(A.x, A.y, A.z - dw, C.x, C.y, C.z - dw, w, par, -5, 0.01, s); s += A.distanceTo(C); } };
    ci(zemin[0], 1.9, 0.9, 0.004, 0); ci(zemin[4], 1.7, 0.8, 0.004, 0);
    // kayalıklar da tebeşirle çizilmiş gibi: dudakta dolgun çizgi, yarıklarda aşağı inen taramalar, su boyunda kesik iz
    for (const { yer, NA } of kayalar) { const cz = (A, C, w, par, s0) => S.ekle(A[0], A[1], A[2], C[0], C[1], C[2], w, par, -5, 0.01, s0), on = i => { const a = (i % NA) / NA; return a > 0.46 || a < 0.04; };   // yalnız bakana dönük yarı
      for (let i = 0; i < NA; i++) if (on(i)) { cz(yer(3, i), yer(3, i + 1), 2.0, 1, i * 5); if (R() < 0.7) cz(yer(8, i), yer(8, i + 1), 0.7, 0.30 + 0.2 * R(), i * 5); if (R() < 0.62) cz(yer(11, i, 1.0), yer(11, i + 1, 1.0), 0.8, 0.45, i * 5); if (R() < 0.34) { const son = 5 + (R() * R() * 7 | 0), ey = R() < 0.5 ? 1 : -1; let i2 = i; for (let j = 3; j < son; j++) { const n = (i2 + (R() < 0.45 ? ey : 0) + NA) % NA; cz(yer(j, i2), yer(j + 1, n), 0.8, 0.46 * (1 - (j - 3) / 8), j * 6 + i); i2 = n; } if (R() < 0.5) for (let j = 4; j < 9; j++) cz(yer(j, (i + 1) % NA), yer(j, (i + 2) % NA), 0.5, 0.20, j * 9); } } }
    // gökteki soru
    const dz = b.yazi.diz('Ya tebeşir,\nkendinden iyisini çizerse?', { x: 0, y: 0, boy: 0.074, sure: 2.6, tohum: 37, titreme: 0.06 }); levha = new b.yazi.Levha([{ vurus: dz.vurus, kutu: dz.kutu, T0: 0, kalin: 0.013 }], { o: new THREE.Vector3(), u: new THREE.Vector3(-1, 0, 0), v: new THREE.Vector3(0, 1, 0) }, { pm: 1500, parlak: 0.80 }); yaziG = dz; levha.o.visible = false; levha.o.renderOrder = 28; b.sahne.add(levha.o); gok = new GokKafa(b.sahne); goge = new Goge(b, org.zaman);
  }
  /** Soruyu kameranın gördüğü göğe oturt; adam yürürken gecikerek gelir, göğe asılı durur. f: 1 hemen */
  function yaziKoy(f = 1) { const { p, h, fov } = kSon, uz = 1500, tn = Math.tan(fov * PI / 360), oran = uy.motor.w / uy.motor.h, l = levha.o, k = yaziG.kutu, S = min(uz * tn * oran * (oran > 1 ? 1.24 : 1.68) / (k.x1 - k.x0), uz * tn * 0.90 / 0.40);
    yb.subVectors(h, p).normalize(); ys.set(-yb.z, 0, yb.x).normalize(); yu.crossVectors(ys, yb).normalize(); yb.multiplyScalar(uz).addScaledVector(yu, uz * tn * 0.56).addScaledVector(ys, oran > 1 ? uz * tn * oran * 0.10 : 0).add(p); f === 1 ? yh.copy(yb) : yh.lerp(yb, f); if (oran < 1) { const g = yh.distanceTo(yb), en = uz * tn * oran * 0.09; if (g > en) yh.lerp(yb, 1 - en / g); }   // dik ekranda yazı kenara yakın: adam koşunca kesilecek kadar geride kalmaz
    l.scale.setScalar(S); l.position.set(yh.x + (k.x0 + k.x1) / 2 * S, yh.y - (k.y0 + k.y1) / 2 * S, yh.z); l.updateMatrixWorld(); }
  /** Harcanan kafalar: takılı olan hariç, en son beşi */
  const harcanan = oyun => { const K = oyun?.kafalar || []; return (oyun?.adam?.kafaVar && oyun.asama !== 'dustu' ? K.slice(0, -1) : K).slice(-5); };
  const yazidan = q => { const V = yaziG.vurus, v = V[(org.rs() * V.length) | 0], j = (org.rs() * v.x.length) | 0; cp.set(-v.x[j], v.y[j], 0).applyMatrix4(levha.o.matrixWorld); gok.yerel(kSon.p, cp, q); };   // yazının tozundan bir tane
  function gokKoy(f) { gok.koy(kSon, uy.motor.w / uy.motor.h, uy.motor.h, f); }
  function gokAc(oyun) { gokAcik = true; gokKoy(1); const K = harcanan(oyun); if (!K.length) { gok.parilti(yazidan); return; } K.forEach((k, i) => gok.ekle(k, yazidan, 0.22 * i)); bakT = 1.2 + 0.16 * K.length; o.ses?.olay?.('gok_kafa', { siddet: 0.8 }); }
  /** Dev adamın rıhtıma inişi: yer sarsılır, taşta toz ve tebeşir halkası, denizde kıyıdan açılan dalga */
  function inis(oyun) {
    const X = basla.X, t0 = org.t, S = org.serit, x = dunyaX(X); oyun._sars?.(0.25, -1); oyun.durak = 0.06; if (oyun.adam) oyun.adam.basv += 8; oyun.olay?.('indi', { siddet: 1 }); oyun.c3?.halka?.(X, 0, hat, 1);
    org._toz(X, 0.03, t0, 170, { boy: 0.8, hiz: 26, omur: 1.7, par: 0.85, w: 0.35 }); org._bulut(X, 0.05, t0, 16, 9, 0.17); org._bulut(X + 0.35, 0.03, t0 + 0.08, 8, 11, 0.12); org._bulut(X - 0.35, 0.03, t0 + 0.08, 8, 11, 0.12);
    for (let j = 0; j < 7; j++) { const r = u * (0.34 + 0.44 * j), n = 56, td = t0 + 0.05 + 0.13 * j; let on = null; for (let i = 0; i <= n; i++) { const a = i / n * 2 * PI, px = x + cos(a) * r, pz = z0 + sin(a) * r, su = px < KIYI.x - 1, p = su === (j > 2) || (j === 2 && !su) ? [px, su ? DENIZ_Y + 0.3 : RIHTIM_Y + 0.35, pz] : null; if (on && p) { const q = S.ekle(on[0], on[1], on[2], p[0], p[1], p[2], j > 2 ? 1.0 : 1.3, 0.95 - 0.10 * j, td + 0.002 * i, 0.04, i * 5 + j * 41); S.h.A[2].array[q * 4 + 2] = td + 0.34 + 0.05 * j; } on = p; } }
    inisT = 0.16;
  }
  function yaziTozu(n) { const l = levha.o, V = yaziG.vurus; for (let i = 0; i < n; i++) { const v = V[(org.rs() * V.length) | 0], j = (org.rs() * v.x.length) | 0; cp.set(-v.x[j], v.y[j], 0).applyMatrix4(l.matrixWorld); org.zerre.ekle(cp.x, cp.y, cp.z, (org.rs() - 0.5) * 26 - 8, (org.rs() - 0.5) * 16, -20 * org.rs(), org.t, 1.6 + 1.8 * org.rs(), 1.6 + 1.4 * org.rs(), 0.85, -16, 0.7); } }

  const ckp = V3(), ckh = V3();   // çıkış kamerasının kendi yeri: ortak cp, ch aynı karede yazı tozuyla ezilip kamerayı tozun içine atıyordu
  let kapaniyor = false;
  function temizle() { if (!kok) return; if (eskiR) tekne.V.forEach((v, i) => Object.assign(v, eskiR[i])); if (eskiB) tekne.B.forEach((q, i) => { [q.x, q.z] = eskiB[i]; }); eskiR = eskiB = null; gidis = null; kapaniyor = false; org.kapat(); trafik.kapat(); gok.kapat(); goge.kapat(); golge.h.g.dispose(); golge.m.dispose(); kok.traverse(q => { if (q.isMesh || q.isPoints) { q.geometry.dispose(); if (q === huzme) q.material.dispose(); } }); kok.removeFromParent(); levha.o.removeFromParent(); levha.o.geometry.dispose(); levha.o.material.dispose(); levha.d.material.dispose(); levha.ag.g.dispose(); levha.rt.dispose(); kok = org = golge = levha = huzme = gok = trafik = goge = null; }
  const isikT = f => { const L = B.isik; let i = 1; while (i < L.length - 1 && f > L[i][0]) i++; return kar(L[i - 1][1], L[i][1], kis((f - L[i - 1][0]) / (L[i][0] - L[i - 1][0]))); }, pozF = f => kar(B.poz[0], B.poz[1], yum(0.55, 0.95, f)), Tson = B.isik[B.isik.length - 1][1];
  const BAK = [0, 9], BOS = [], denizde = X => X > Xk && X < Xs && !adalar.some(a => X > a.X0 && X < a.X1); let gidis = null;
  /** çıkışta adamın dünyadaki yolu: önce tepeden açılan sarmal, sonra sonraki bölümün başladığı yere */
  function gokYol(q, hedef, o) { const [X, Y] = bolum.kendiCizgi(max(0, q) * B.cikisSn); hat.yer(X, Y, o); if (gidis?.varis) { const w = yum(0.30, 0.86, q), f = 9.4 * q, r = 95 * sin(PI * kis(q / 0.86)) ** 2; vq.copy(gidis.varis).addScaledVector(gidis.sag, (q - 1) * varisYeri.kay); vq.y += 190 * (1 - yum(0.66, 1.0, q)); o.lerp(vq, w); o.x -= r * sin(f); o.y += r * (0.9 - cos(f)) + 60 * sin(PI * kis(q)); o.z += r * 0.6 * cos(f); if (q > 1) o.y += (q - 1) * 130; } return o; }
  /** çıkışın vardığı yer: sonraki bölümün kamerasında adamın duracağı nokta (uzayın ilk karesiyle aynı yer ve boy; kay: son süzülüşün yana payı, dar ekranda kısa) */
  function varisYeri(hedef) { const tn = Math.tan(hedef.fov * PI / 360), oran = uy.motor.w / uy.motor.h, d = u * max(8.9, 7.2 / oran) / (2 * tn); varisYeri.kay = 1.6 * tn * oran * d; yb.subVectors(hedef.h, hedef.p).normalize(); ys.set(-yb.z, 0, yb.x).normalize(); yu.crossVectors(ys, yb).normalize(); return hedef.p.clone().addScaledVector(yb, d).addScaledVector(ys, (oran < 1 ? -0.39 : -0.41) * tn * oran * d).addScaledVector(yu, (oran < 1 ? -0.04 : 0.012) * tn * d); }
  function gogeOr(hedef) { gidis = { hat: new Hat([[0, 0, 0], [-1e4, 0, 0]], { u }), varis: hedef?.p ? varisYeri(hedef) : null, sag: null, q: 0, uc: new Hat([[0, 0, 0], [-1e4, 0, 0]], { u }) }; gidis.sag = ys.clone(); const n = 260, S = B.cikisSn, A = V3(), C = V3(), t0 = org.t, w = q => u * (0.05 + 0.95 * yum(0.02, 0.42, q) - 0.45 * yum(0.62, 0.90, q)), Q = j => j / n * 1.18, rs = () => org.rs() - 0.5; if (hedef?.p) goge.kur(yb.subVectors(hedef.h, hedef.p).normalize(), gidis.sag);
    const nok = (j, k, o) => { const q = Q(j); gokYol(q, hedef, o); if (k) { const f = q * 21 + k * PI, r = w(q); o.x += r * cos(f) * 0.55; o.y += r * sin(f) + u * 0.45; o.z += r * cos(f); } return o; }, an = j => max(0, Q(j) - 0.11) * S;   // kalın çizgi adamın hep biraz önünde; arkada kalanı toza döner
    { let s = 0; nok(0, 0, A); for (let j = 1; j <= n && Q(j) <= 1; j++) { nok(j, 0, C); const a = t0 + an(j - 1), d = max(0.012, an(j) - an(j - 1)), son = t0 + Q(j) * S + 0.04, i = org.serit.ekle(A.x, A.y, A.z, C.x, C.y, C.z, 5.0, 1, a, d, s); org.serit.h.A[2].array[i * 4 + 2] = son; org.surucu.ekle(A.x, A.y, A.z, C.x, C.y, C.z, u * 0.26, a, d, 0, 0, 0); s += A.distanceTo(C);
      for (let z = 0; z < 6; z++) { const f = org.rs(), m = org.rs(); goge.ekle(kar(A.x, C.x, f) + 5 * rs(), kar(A.y, C.y, f) + 5 * rs(), kar(A.z, C.z, f) + 5 * rs(), 46 * rs(), 38 * rs() + 5, 46 * rs(), son + 0.05 + 0.75 * org.rs(), 1.0 + 1.9 * org.rs(), 0.7 + 2.6 * m * m * m, org.rs(), 1.3, org.rs()); } A.copy(C); } }
    for (let k = 1; k < 3; k++) { let s = k * 77; nok(0, k, A); for (let j = 1; j <= n; j++) { nok(j, k, C); const a = t0 + Q(j - 1) * S + 0.02, d = 1.18 * S / n, i = org.serit.ekle(A.x, A.y, A.z, C.x, C.y, C.z, 1.5, 0.72, a, d, s); org.serit.h.A[2].array[i * 4 + 2] = a + 0.30 + 0.35 * org.rs();   // iki seyrek sarmal kuyruklu yıldız gibi: ucu parlar, ardı söner
      for (let z = 0; z < 2; z++) { const e = (0.5 + org.rs()) / A.distanceTo(C) * 34; const f = org.rs(), m = org.rs(); goge.ekle(kar(A.x, C.x, f) + 9 * rs(), kar(A.y, C.y, f) + 9 * rs(), kar(A.z, C.z, f) + 9 * rs(), (C.x - A.x) * e + 44 * rs(), (C.y - A.y) * e + 44 * rs(), (C.z - A.z) * e + 44 * rs(), a + 0.10 * org.rs(), 0.35 + 1.5 * org.rs() * org.rs(), 0.7 + 2.9 * m * m * m, org.rs(), 1.3, org.rs()); } s += A.distanceTo(C); A.copy(C); } } goge.yukle(); }
  const basla = { X: 0.55, Y: 0 };
  /** Kamera: suya yakın, geniş. Yol boyunca hafifçe döner; karşı kıyıda su tarafına geçer (öteki yanda tepe ve cami adamı örter) */
  function kamera(k) {
    const oran = k.oran || 16 / 9, kafa = k.kafa || 0, dik = 1 - yum(0.6, 1.35, oran), fov = kar(B.fov, B.fovDik, dik), G = kar(kar(B.genis, B.genisDik, dik), kar(6.4, 3.1, dik), kafa), tn = Math.tan(fov * PI / 360), D = G * u / (2 * tn * oran), f = kis(k.X / Xb), aci = kar(-0.10, 0.16, yum(0, 0.3, f)) - 0.24 * yum(0.42, 0.70, f) + 0.72 * yum(0.80, 0.94, f), on = G * kar(0.17, 0.19, dik) * (1 - 0.5 * dik * kafa), Yk = max(0, k.Y), X = k.X + on;
    const cx = dunyaX(X), son = yum(Xs - 1, Xb, k.X), bas = 1 - yum(0.8, 2.4, k.X), yk = B.kamY + 26 * son + 26 * bas * (1 - 0.3 * kafa) + Yk * u * 0.22; kp.set(cx + sin(aci) * D, DENIZ_Y + yk, z0 - cos(aci) * D); const gorY = G / oran; kh.set(cx, RIHTIM_Y + (gorY * kar(0.235, 0.16, dik) * (1 - 0.35 * kafa) + kafa * 0.35 + Yk * kar(0.62, 1, kafa)) * u, z0);
    { const yy = yerH(kp.x, kp.z); if (yy > DENIZ_Y + 1) kp.y = max(kp.y, yy + 34); }   // kamera karaya düşerse çatıların üstünde kalsın
    kp.y += 0.8 * sin((k.t || 0) * 0.37); kp.x += 1.4 * sin((k.t || 0) * 0.29 + 1); kSon.p.copy(kp); kSon.h.copy(kh); kSon.fov = fov;
    return { p: kp, h: kh, fov, a: 0, odak: D, e: pozF(f) };
  }
  const bolum = {
    ad: 'bogaz', hat, zemin, basla, bitis: Xb, duraklar: [{ X: 0.7, Y: 0 }, ...adalar.map(a => ({ X: a.X, Y: a.ust(0) })), { X: Xs + 0.9, Y: tepeY(Xs + 0.9) }],
    tebesirler: [{ X: kar(Xk, adalar[0].X0, 0.55), Y: 0.95 }, { X: adalar[0].X + 0.2, Y: adalar[0].h + 0.55 }, { X: kar(adalar[0].X1, adalar[1].X0, 0.5), Y: 1.75 }, { X: kar(adalar[1].X1, adalar[2].X0, 0.35), Y: 1.35 }, { X: kar(adalar[1].X1, adalar[2].X0, 0.72), Y: 1.05 }, { X: kar(adalar[2].X1, Xs, 0.5), Y: 1.25 }, { X: kar(adalar[0].X1, adalar[1].X0, 0.56), Y: 2.95, renk: 3 }],
    dip: suY - 0.45, T: X => isikT(kis(X / Xb)), kamera, kur,
    get orgu() { return org; }, _trafik: () => trafik, adalar, su: suY,
    basladi(k) { bolum.toplandi = false; t = 0; yaziT = 0; islak = false; gokAcik = yildizVar = false; bakT = bakSon = inisT = -1; gok.sifirla(); trafik.sifirla(); if (k?.ses) inis(k); kok.visible = true; kamera({ X: basla.X, Y: 0, oran: uy.motor.w / uy.motor.h, t: 0 }); yaziKoy(); levha.o.visible = true; levha.u.sol.value = 0;
      const ar = [[adalar[0].X1, adalar[1].X0], [adalar[1].X1, adalar[2].X0], [adalar[2].X1, Xs]]; eskiR = tekne.V.map(v => ({ r: v.r, v: v.v, s0: v.s0 })); const ta = b.U.uTa.value; tekne.V.forEach((v, i) => { const m = dunyaX((ar[i][0] + ar[i][1]) / 2); v.r = rota(m - 55, z0 - 300, 1000, 55, 1); v.v = B.vapurHiz; v.s0 = [40, 1210, -330][i] - ta * v.v; });
      eskiB = tekne.B.map(q => [q.x, q.z]); [[3.6, 70], [11.4, 160], [17.6, -90], [21.4, 230], [27.2, 60], [6.0, 330]].forEach(([X, z], i) => { tekne.B[i].x = dunyaX(X); tekne.B[i].z = z0 + z; }); },
    moduller: ['gok', 'sokak', 'bogaz'], bereket: 1.6, parca: 0.13, bak: () => gidis ? { ca: 0.02, isikRenk: [1, 1 - 0.07 * gidis.q, 1 + 0.03 * gidis.q], golgeRenk: [0.0030 * gidis.q, 0, 0.0085 * gidis.q] } : { ca: 0.02 },   // ince beyaz çizgide renk saçağı mor okunuyor
    /** k: oyunun kendisi (k.g gövde) ya da { X, Y } */
    guncelle(dt, k) {
      t += dt; if (t > 0.5 && !gidis) goge.gor(false); const g = k?.g || k; if (g) { BAK[0] = g.X + 0.7; BAK[1] = g.Y + 4; } if (yaziT >= 0) { yaziT += dt; if (yaziT > 0) levha.guncelle(b.r, yaziT); yaziKoy(1 - Math.exp(-dt * 3.2)); const s = kis((yaziT - B.yaziKal) / 1.5); levha.u.sol.value = s; if (s > 0 && s < 0.8) yaziTozu(min(30, dt * 1000) | 0); if (s > 0.30 && !gokAcik && !gidis) gokAc(k); if (s >= 1) { levha.o.visible = false; yaziT = -1; } }
      if (gokAcik) { gok.guncelle(dt); if (!gidis) gokKoy(1 - Math.exp(-dt * 3.2)); if (!yildizVar && g && g.X > Xb * 0.80) { yildizVar = true; gok.yildizlar(); } }
      if (bakT > 0 && k?.adam && k.asama === 'oyna') { bakT -= dt; if (bakT <= 0) { if (k.g?.yerde && (!k.adam.jestVar || k.adam.jAd === 'sevin')) { bakT = -1; bakSon = t + 2.1; k.adam.jest?.('el_salla', 2.1); } else bakT = 0.12; } }
      if (t < bakSon - 0.4 && k?.adam?.jAd === 'sevin') k.adam.jest('el_salla', bakSon - t);      // yolda tebeşir toplasa da selamı yarım kalmaz
      if (inisT > 0 && (inisT -= dt) <= 0) org.sicrama(Xk + 0.30, 0.42);
      if (g && k.asama !== 'gecis') { if (g.Y < suY + 0.02 && !g.yerde && denizde(g.X)) { if (!islak) org.sicrama(g.X, 1); islak = true; } else if (g.Y > suY + 0.15) islak = false; }
      if (k?.aktif) bolum.cizgiUzadi(k.aktif, k); org.guncelle(dt); trafik.guncelle(dt, org.K, g ? g.X : null, k?.g?.yerde ? k.g.taban?.id : undefined); if (k?.adam && !gidis) bolum.yansit(k.adamGizli ? BOS : k.adam.cizgiler()); },
    cizgiBasladi(L, oyun) { bolum.cizgiUzadi(L, oyun); }, cizgiUzadi(L, oyun) { const N = oyun.d.noktalar(L.id); if (N) org.besle(L.id, N, hat); }, cizgiBitti(L, oyun) { bolum.cizgiUzadi(L, oyun); org.bitir(L.id); },
    /** adamın gözü: kafalar göğe çıkınca bir an onlara döner (oyun koordinatı), yoksa null */
    get bakYeri() { return t < bakSon && gok ? BAK : null; },
    oldu(sebep, oyun) { const g = oyun.g; BAK[0] = g.X; if (gokAcik && !gidis && oyun.kafalar?.length) { const w = hat.yer(g.X, max(suY, g.Y) + 0.8, V3()), q0 = gok.yerel(kSon.p, w, [0, 0]); if (gok.ekle(oyun.kafalar[oyun.kafalar.length - 1], q => { q[0] = q0[0] + (org.rs() - 0.5) * 0.9; q[1] = q0[1] + (org.rs() - 0.5) * 0.7; }, 0.25)) o.ses?.olay?.('gok_kafa', { siddet: 0.6 }); } if (!islak && denizde(g.X)) { org.sicrama(g.X, 1); islak = true; } },
    // köprü: oyuncunun çizgisi (c3 ile aynı veri)
    besle(id, nok) { org.besle(id, nok, hat); }, bitir(id) { org.bitir(id); }, sil(id) { org.sil(id); },
    /** Adamın çizgilerini suya yansıt. C: adam.cizgiler() çıktısı. Her kare çağrılır */
    yansit(C, kalin = 0.045) { const h = golge.h, w = kalin * u; h.i = 0; let n = 0; for (const c of C) for (let i = 1; i < c.x.length && n < h.kap; i++, n++) { hat.yer(c.x[i - 1], c.y[i - 1], cp); hat.yer(c.x[i], c.y[i], ch); golge.ekle(cp.x, cp.y, cp.z, ch.x, ch.y, ch.z, w * (c.k ?? 1), c.p ? c.p[i] : 1, -9, 0.01, i * w); } h.dolu = h.g.instanceCount = n; h.yukle(); },
    /** Bölüm sonu: çizgi kendi kendine göğe uzar. t sn -> [X, Y]; sarmal gittikçe açılır */
    kendiCizgi(s) { const [X, Y] = sonNokta, f = 1.55 * s, r = 0.42 + 0.17 * s; return [X + 0.62 * s + r * sin(f), Y + 0.05 + 0.10 * s + 0.16 * s * s + r * (1 - cos(f))]; },
    kendiSure: 7,
    cikisBasla() { o.ses?.olay?.('goge'); },
    CIKIS_SN: B.cikisSn,
    /** Çıkış: çizgi kendi kendine göğe uzar, sürü çevresinde sarmal örer, adam ona kapılıp yükselir; son anda sonraki bölümün başlangıcına oturur.
     *  t 0..1; ilk: çıkış anındaki kamera; hedef: { p, h, fov, e, adam: Vector3, u }. Döner: { adam, hat, kam, T } */
    cikis(q, { ilk, oyun } = {}, hedef = null) {
      if (q > 0.30 && !bolum.toplandi) { bolum.toplandi = true; oyun?.c3?.parcalar?.(null, hat); }   // alınmamış tebeşir kadrajdan çıkınca kalkar: gökten bakınca denizin üstünde asılı kalmasın
     
      const i = ilk || kSon, e = yum(0, 1, q), e2 = e * e; if (!gidis) gogeOr(hedef); gok?.sonum(q); goge?.ac(q); const G = gidis; G.q = yum(0, 0.6, q); gokYol(q, hedef, ap); gokYol(q + 0.006, hedef, aq); const H = G.hat; H.P[0][0] = ap.x; H.P[1][0] = ap.x - 1e4; for (const p of H.P) { p[1] = ap.y; p[2] = ap.z; }
      const uc = q > 0.01 && q < 0.86 ? G.uc : null; if (uc) { gokYol(Math.min(1, q + 0.108), hedef, ac); uc.P[0][0] = ac.x; uc.P[1][0] = ac.x - 1e4; for (const p of uc.P) { p[1] = ac.y; p[2] = ac.z; } }   // çizginin ucunda tebeşir: göğe giden yolu o çiziyor
      ckp.copy(i.p); const yk = sin(PI * kis(q)) ** 2; ckp.y += 200 * e2 + 60 * e + 150 * yk; ckp.z += 60 * e - 170 * yk;   // tepede kamera adamla birlikte yükselir: kent aşağıda küçülür
      ckh.copy(i.h); ckh.y += 150 * yk; let fov = kar(i.fov, 46, e); if (hedef?.p) { const w = yum(0.30, 1, q); ckp.lerp(hedef.p, w); ckh.lerp(hedef.h, w); fov = kar(fov, hedef.fov, w); } ckh.lerp(ap, 0.80 * yum(0, 0.35, q) * (1 - yum(0.72, 1, q)));
      const vx = -(aq.x - ap.x), vy = aq.y - ap.y, n = hypot(vx, vy) || 1; return { adam: { vx: vx / n * 4, vy: vy / n * 4, egim: 0.45 * Math.atan2(vy, abs(vx) + 0.3 * n) * (1 - yum(0.8, 1, q)) }, hat: H, kam: { p: ckp, h: ckh, fov, a: 0, odak: 900, e: kar(i.e ?? B.poz[1], hedef?.e ?? B.poz[1], e), roll: 0 }, T: kar(Tson, B.Tcikis, e), uc }; },
    bitti() {},
    /** Yarıda bırakılırsa hemen, göğe çıkışla biterse çizgiler toza döndükten sonra (3 sn) her şeyi kaldırır */
    kapat() {
      if (!kok || kapaniyor) return; if (!gidis || o.oyun?.gidis) { temizle(); return; } /* çıkış yarıda kesildi (Baştan): eski köprü yeni oyunun penceresinden görünmesin */ kapaniyor = true; o.birakilan = temizle; bolum.yansit(BOS); const S = org.serit, C = S.h.A[2]; for (let i = 0; i < S.h.dolu; i++) { const k = i * 4 + 2; if (C.array[k] > 1e7 && C.array[k - 2] >= 0) C.array[k] = org.t + 0.25 + 0.9 * org.rs(); } C.addUpdateRange(0, S.h.dolu * 4); C.needsUpdate = true;
      let son = b.U.uTa.value, sure = 0; S.o.onBeforeRender = () => { if (!kok) return; const ta = b.U.uTa.value, d = kis(ta - son, 0, 0.05); son = ta; org.zaman.value += d; sure += d; if (sure > 3) { S.o.onBeforeRender = () => {}; setTimeout(temizle, 0); } }; },
  };
  return bolum;
}

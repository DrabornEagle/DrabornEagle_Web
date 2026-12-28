// 2. bölüm: sınıf. Adam tahtadan çıkar, eşyaların üstünde sağdan sola, pencereye koşar.
// Zemin çizgileri modelin gerçek üst yüzeyinden ölçüldü (gecici/bolum_sinif/zemin.mjs); eşya kopyalarının yeri değişirse yeniden ölçülmeli.
import * as THREE from 'three';
import { Hat } from './hat.js';
import OLCU from './bolum_sinif_zemin.json';
import { duvarYazi } from './masal.js';
const U = 0.20, Y0 = 0.75, D = Math.PI / 180;                    // adam boyu (m), Y=0'ın yüksekliği (sıra üstü), derece
const kis = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x, yum = (a, b, x) => { const t = kis((x - a) / (b - a)); return t * t * (3 - 2 * t); }, yum5 = t => { t = kis(t); return t * t * t * (t * (t * 6 - 15) + 10); };

// ---- Yol ------------------------------------------------------------------------------------------
export const SANDALYE = { x: 1.345, z: 1.925, aci: 45 * D };      // kopya sandalye: arkalığının tepesi yolun üstünde
const NOKTA = [[3.42, 1.31], [3.05, 1.31], [2.74, 1.298], [2.525, 1.287], [2.31, 1.232], [2.10, 1.27], [SANDALYE.x, SANDALYE.z], [0.66, 2.55], [0.45, 2.66], [0.0, 2.71], [-0.6, 2.72], [-1.87, 2.72], [-2.5, 2.72], [-3.05, 2.67], [-3.95, 2.36], [-4.40, 2.23], [-5.6, 2.05]];
export function hatKur() {
  const e = new THREE.CatmullRomCurve3(NOKTA.map(([x, z]) => new THREE.Vector3(x, Y0, z)), false, 'centripetal'), P = e.getSpacedPoints(420).map(p => [p.x, p.y, p.z]);
  return new Hat(P, { u: U, taraf: -1 });
}

// ---- Eşya kopyaları: modeldeki sandalye, defter destesi ve defter başka yerlere de konur --------------
const okt = (x, y, o) => { x = x * 2 - 1; y = y * 2 - 1; const z = 1 - Math.abs(x) - Math.abs(y), t = Math.max(-z, 0); return o.set(x + (x >= 0 ? -t : t), y + (y >= 0 ? -t : t), z).normalize(); };
const oktYaz = (n, a, i) => { const l = Math.abs(n.x) + Math.abs(n.y) + Math.abs(n.z); let x = n.x / l, y = n.y / l; if (n.z < 0) { const q = x; x = (1 - Math.abs(y)) * (q >= 0 ? 1 : -1); y = (1 - Math.abs(q)) * (y >= 0 ? 1 : -1); } const M = a.array.constructor === Uint16Array ? 65535 : 255; a.array[i * 2] = Math.round((x * 0.5 + 0.5) * M); a.array[i * 2 + 1] = Math.round((y * 0.5 + 0.5) * M); };
/** Bağlı parçalardan bütünüyle `ic` içinde kalanların köşe listesi */
function parca(g, on, ic) {
  const p = g.attributes.position.array, ix = g.index.array, n = p.length / 3, A = new Int32Array(n).fill(-1), al = [];
  for (let i = 0; i < n; i++) if (on(p[i * 3], p[i * 3 + 1], p[i * 3 + 2])) { A[i] = i; al.push(i); }
  const kok = i => { while (A[i] !== i) i = A[i] = A[A[i]]; return i; }, H = new Map(), kotu = new Set(), sinir = [];
  for (const i of al) { const k = `${Math.round(p[i * 3] * 2e4)},${Math.round(p[i * 3 + 1] * 2e4)},${Math.round(p[i * 3 + 2] * 2e4)}`, o = H.get(k); if (o === undefined) H.set(k, i); else A[kok(i)] = kok(o); }
  for (let f = 0; f < ix.length; f += 3) { const a = ix[f], b = ix[f + 1], c = ix[f + 2], v = (A[a] >= 0) + (A[b] >= 0) + (A[c] >= 0); if (!v) continue; if (v < 3) { for (const q of [a, b, c]) if (A[q] >= 0) sinir.push(q); continue; } A[kok(a)] = kok(b); A[kok(b)] = kok(c); }
  for (const q of sinir) kotu.add(kok(q)); for (const i of al) if (!ic(p[i * 3], p[i * 3 + 1], p[i * 3 + 2])) kotu.add(kok(i));
  return al.filter(i => !kotu.has(kok(i)));
}
/** Köşe listesinden yeni geometri; her matris bir kopya */
function kopyala(g, liste, M) {
  const yeni = new Map(liste.map((v, i) => [v, i])), ix = g.index.array, f = []; for (let i = 0; i < ix.length; i += 3) if (yeni.has(ix[i]) && yeni.has(ix[i + 1]) && yeni.has(ix[i + 2])) f.push(yeni.get(ix[i]), yeni.get(ix[i + 1]), yeni.get(ix[i + 2]));
  const o = new THREE.BufferGeometry(), m = liste.length, k = M.length, v = new THREE.Vector3();
  for (const [ad, a] of Object.entries(g.attributes)) { const c = a.itemSize, d = new a.array.constructor(m * k * c); for (let q = 0; q < k; q++) for (let i = 0; i < m; i++) for (let j = 0; j < c; j++) d[(q * m + i) * c + j] = a.array[liste[i] * c + j]; const y = new THREE.BufferAttribute(d, c, a.normalized); if (a.isFloat16BufferAttribute) y.isFloat16BufferAttribute = true; o.setAttribute(ad, y); }
  const P = o.attributes.position, N = o.attributes.nor, F = new Uint32Array(f.length * k);
  for (let q = 0; q < k; q++) { for (let i = 0; i < m; i++) { const j = q * m + i; v.fromBufferAttribute(P, j).applyMatrix4(M[q]); P.setXYZ(j, v.x, v.y, v.z); okt(N.getX(j), N.getY(j), v).transformDirection(M[q]); oktYaz(v, N, j); } for (let i = 0; i < f.length; i++) F[q * f.length + i] = f[i] + q * m; }
  o.setIndex(new THREE.BufferAttribute(F, 1)); return o;
}
const don = (x0, y0, z0, x, y, z, a) => new THREE.Matrix4().makeTranslation(x, y, z).multiply(new THREE.Matrix4().makeRotationY(a)).multiply(new THREE.Matrix4().makeTranslation(-x0, -y0, -z0));
export function esyaKopyalari(g) {
  const o = [];
  { const L = parca(g, (x, y, z) => x > 1.7 && x < 2.55 && z > 0.2 && z < 1.05 && y < 0.95, () => true), c = 24 * D, yz = 0.274;   // sandalye; tepe merkezi yerelde (0, -yz)
    const tx = 2.18 - yz * Math.sin(c), tz = 0.66 - yz * Math.cos(c); o.push(kopyala(g, L, [don(tx, 0, tz, SANDALYE.x, 0, SANDALYE.z, SANDALYE.aci - c)])); }
  { const L = parca(g, (x, y, z) => x > 2.99 && x < 3.23 && z > 1.22 && z < 1.53 && y > 0.7595 && y < 0.84, () => true), h = 0.0550;   // deste: soldaki sırada üç kat
    o.push(kopyala(g, L, [0, 1, 2].map(i => don(3.108, 0.7603, 1.373, -2.44 + [0, 0.008, -0.006][i], Y0 + 0.0004 + i * h, 2.72 + [0, -0.01, 0.006][i], [0.10, -0.06, 0.05][i])))); }
  { const L = parca(g, (x, y, z) => x > 2.54 && x < 2.94 && z > 1.15 && z < 1.58 && y > 0.7595 && y < 0.80, () => true);   // büyük defter: ortadaki sırada
    o.push(kopyala(g, L, [don(2.77, 0.7603, 1.37, -0.06, Y0 + 0.0004, 2.715, 0.06)])); }
  return o;
}
/** Açık pencere kanadı: içeri açıkken adamı ve son boşluğu örtüyordu, dışarı açılır */
const KANAT = { x: -4.144, z: 2.563, aci: 98 * D, ek: 140 * D, m: [1.17, 1.93] };
export function kanatSec(g) {
  const s = Math.sin(KANAT.aci), c = -Math.cos(KANAT.aci), boy = (x, z) => (x - KANAT.x) * s + (z - KANAT.z) * c, on = (x, y, z) => x > -4.25 && x < -3.1 && z > 2.40 && z < 2.90 && y > 0.90 && y < 2.3;
  const L = parca(g, on, (x, y, z) => { const b = boy(x, z); return b > -0.03 && b < 1.0 && Math.abs(-(x - KANAT.x) * c + (z - KANAT.z) * s) < 0.075 && y > 0.952 && y < 2.20; });
  const m = new Set(parca(g, on, (x, y, z) => boy(x, z) < 0.07 && Math.min(Math.abs(y - KANAT.m[0]), Math.abs(y - KANAT.m[1])) < 0.06)); return L.filter(i => !m.has(i));   // menteşeler kasada kalır
}
function kanatDon(g, L, a) {
  const P = g.attributes.position, N = g.attributes.nor, cn = g.attributes.cn, s = Math.sin(a), c = Math.cos(a), v = new THREE.Vector3();   // y ekseninde: x' = c x - s z  (+x'ten +z'ye)
  for (const i of L) { const x = P.getX(i) - KANAT.x, z = P.getZ(i) - KANAT.z; P.setX(i, KANAT.x + c * x - s * z); P.setZ(i, KANAT.z + s * x + c * z); if (N) { okt(N.getX(i), N.getY(i), v); const q = v.x; v.x = c * q - s * v.z; v.z = s * q + c * v.z; oktYaz(v, N, i); } if (cn) { const q = cn.getX(i), w = cn.getZ(i); cn.setX(i, c * q - s * w); cn.setZ(i, s * q + c * w); } }
  P.needsUpdate = true; if (N) N.needsUpdate = true; if (cn) cn.needsUpdate = true;
}

// ---- Tepki veren eşya: küre döner, bardaktaki çay çalkalanır, defterlerden toz kalkar -------------------
function esyaTepki(o, hat, Z) {
  const S = { kure: null, w: 0, a: 0, cay: null, tx: 0, tz: 0, vx: 0, vz: 0, dal: 0, faz: 0, cX: 4.48, camT: 0, cinladi: false, deste: false, t: 0 }, tg = new THREE.Vector3(), D = Z.engeller.find(e => e.ad === 'deste'), DX0 = D.X - 0.45, DX1 = D.X + 0.47;
  const orta = (g, m) => { const P = g.attributes.position, K = g.attributes.mk, a = [1e9, 1e9, 1e9], c = [-1e9, -1e9, -1e9]; let n = 0; for (let i = 0; i < P.count; i++) { if (Math.round(K.getX(i) * 255) !== m) continue; n++; const q = [P.getX(i), P.getY(i), P.getZ(i)]; for (let j = 0; j < 3; j++) { a[j] = Math.min(a[j], q[j]); c[j] = Math.max(c[j], q[j]); } } return n ? { x: (a[0] + c[0]) / 2, y: (a[1] + c[1]) / 2, z: (a[2] + c[2]) / 2, ust: c[1], r: (c[1] - a[1]) / 2 } : null; };
  const yakinX = p => { let en = 1e9, X = 0; for (let x = 0; x < 12; x += 0.05) { hat.yer(x, 0, tg); const d = Math.hypot(tg.x - p.x, tg.z - p.z); if (d < en) { en = d; X = x; } } return X; };
  S.kur = (g, U) => { S.U = U; const k = orta(g, 9), c = orta(g, 22); if (k) S.kure = { X: yakinX(k), Y: (k.y - Y0) / hat.u, R: k.r / hat.u }; if (c) { S.cay = c; S.cX = yakinX(c); S.cY = (c.ust - Y0) / hat.u; U.uCayY.value.set(c.x, c.ust, c.z); } };
  S.calkala = (guc, yon) => { hat.teget(S.cX, tg); S.vx += tg.x * guc * yon * 6.5; S.vz += (tg.z * yon + 0.35) * guc * 6.5; S.dal = Math.min(0.42, S.dal + 0.34 * guc); };
  S.kalem = { x: 0, z: 0, vx: 0, vz: 0 }; S.sars = (g, oy) => { const k = S.kalem; k.vx += 5.5 * g; k.vz -= 3.0 * g; S.calkala(1.1 * g, 1); S.cinla(oy, 0.14 * g); };   // masaya sert iniş: kalemlik sallanır, çay çalkalanır
  S.cinla = (oy, s) => { if (S.t < S.camT) return; S.camT = S.t + 1.6; oy.olay('cam', { siddet: s, x: 0.1 }); };
  S.guncelle = (dt, oy) => {
    if (!S.U || !(dt > 0)) return; S.t += dt; { const k = S.kalem, h = dt / 3, W = 40; if (k.x || k.vx) { for (let i = 0; i < 3; i++) { k.vx += (-W * W * k.x - 7 * k.vx) * h; k.vz += (-W * W * k.z - 7 * k.vz) * h; k.x += k.vx * h; k.z += k.vz * h; } if (Math.abs(k.vx) + Math.abs(k.vz) < 0.01) k.x = k.z = k.vx = k.vz = 0; } o.b.kalemlik = k; } const g = oy.g, m = oy.imlec, uc = oy.uc, K = S.kure, ciz = m.bas && !!oy.aktif && uc.hazir, oyna = oy.asama === 'oyna';
    if (K) { let hd = 0, tut = 0; const cev = 2 * Math.PI * K.R; if (ciz && Math.hypot(uc.X - K.X, uc.Y - K.Y) < K.R * 1.12) { hd = kis(-uc.hX * 0.55 / cev, -0.55, 0.55); tut = 5; } else if (oyna && g.yerde && Math.abs(g.X - K.X) < K.R && g.Y - K.Y < K.R + 0.4 && g.Y > K.Y) { hd = kis(g.vx * 0.30 / cev, 0, 0.45); tut = 6; }   // tebeşir yüzeyi iter; ayak geriye kaydırır
      if (tut) S.w += (hd - S.w) * (1 - Math.exp(-dt * tut)); else S.w *= Math.exp(-dt * 0.55); if (Math.abs(S.w) < 1e-4) S.w = 0; S.a = (S.a + S.w * dt) % 1; S.U.uKureD.value = S.a; }
    if (S.cay) { const d = Math.abs(g.X - S.cX); if (oyna && d < 1.3 && g.Y < S.cY + 1.6) { const y = 1 - d / 1.3; for (const q of g.olaylar) if (q.ad === 'adim' || q.ad === 'kon') S.calkala(y * (q.ad === 'kon' ? 1 : 0.6), 1); if (d < 0.35 && !S.cinladi) { S.cinladi = true; S.calkala(0.7, 1); S.cinla(oy, 0.22); } } else if (d > 1.6) S.cinladi = false;
      if (ciz && uc.hiz > 1.5 && Math.hypot(uc.X - S.cX, uc.Y - S.cY) < 0.42) { if (S.t > S.camT) S.calkala(0.8, Math.sign(uc.hX) || 1); S.cinla(oy, 0.18); }
      const W = 21, h = dt / 2; for (let i = 0; i < 2; i++) { S.vx += (-W * W * S.tx - 2.4 * S.vx) * h; S.vz += (-W * W * S.tz - 2.4 * S.vz) * h; S.tx += S.vx * h; S.tz += S.vz * h; } const l = Math.hypot(S.tx, S.tz); if (l > 0.38) { S.tx *= 0.38 / l; S.tz *= 0.38 / l; } S.dal *= Math.exp(-dt * 1.5); S.faz += dt * 34; S.U.uCay.value.set(S.tx, S.tz, S.dal < 1e-3 ? 0 : S.dal, S.faz % 6.28319); }
    const ust = oyna && g.yerde && g.X > DX0 && g.X < DX1 && g.Y - D.Y < 0.4; if (ust && !S.deste) { S.deste = true; oy.c3?.halka?.(g.X, D.Y + 0.01, hat, 0.55); oy.c3?.toz?.(g.X + 0.15, D.Y + 0.02, hat, { n: 90, vx: 0.2, vy: 0.55, dagit: 0.45, yay: 0.30, bulut: 0.4 }); oy.olay('kon', { siddet: 0.35 }); } else if (!ust && (g.X < DX0 - 0.6 || g.X > DX1 + 0.6)) S.deste = false;
  };
  return S;
}

/** Ağır geometri taraması bir kez yapılır (yükleme perdesi arkasında), bölüm yeniden kurulunca saklanan sonuç kullanılır */
const SAKLI = new Map(), birKez = (ad, g, f) => { const k = ad + g.uuid; if (!SAKLI.has(k)) SAKLI.set(k, f(g)); return SAKLI.get(k); };

// ---- Bölüm ----------------------------------------------------------------------------------------
export function bolumSinif(o = {}) {
  const hat = hatKur(), Z = OLCU, v1 = new THREE.Vector3(), v2 = new THREE.Vector3(), B = Z.yer;   // B: önemli X'ler
  // Kamera defteri. X: adamın yeri, g: görünen genişlik (adam boyu, yatay ekran), d: yana dönüş (derece, + : sağdan sola bakar), e: yükseliş açısı, on: öne bakış (genişlik payı), y: bakılan yükseklik (adam boyu), f: görüş açısı, a: mercek, ev: poz
  const DEFTER = [
    { X: 0, g: 10.5, d: 14, e: 7, on: 0.17, y: 1.25, f: 40, a: 0.016, ev: 0.40 },
    { X: B.kure - 2.2, g: 9.5, d: 20, e: 4, on: 0.17, y: 1.45, f: 42, a: 0.018, ev: 0.40 },
    { X: B.kure + 0.6, g: 12, d: 30, e: 9, on: 0.20, y: 1.0, f: 42, a: 0.014, ev: 0.40 },
    { X: B.sandalye, g: 13.5, d: 30, e: 13, on: 0.18, y: 0.8, f: 40, a: 0.012, ev: 0.38 },
    { X: B.orta + 1, g: 13.5, d: 14, e: 12, on: 0.19, y: 0.95, f: 40, a: 0.012, ev: 0.38 },
    { X: B.ortaSon, g: 15, d: 16, e: 12, on: 0.20, y: 0.8, f: 40, a: 0.012, ev: 0.36 },
    { X: B.sol + 1.5, g: 12.5, d: 30, e: 10, on: 0.19, y: 1.1, f: 40, a: 0.013, ev: 0.32 },
    { X: B.solSon, g: 11.5, d: 40, e: 7, on: 0.20, y: 1.35, f: 42, a: 0.013, ev: 0.22 },
    { X: B.denizlik + 1.6, g: 10, d: 44, e: 3, on: 0.14, y: 1.7, f: 44, a: 0.012, ev: 0.15 },
  ], AN = Object.keys(DEFTER[0]).filter(k => k !== 'X'), q = {};
  const egim = AN.map(k => DEFTER.map((d, i) => { const a = DEFTER[i - 1], c = DEFTER[i + 1]; if (!a || !c) return 0; const m = (d[k] - a[k]) / (d.X - a.X), n = (c[k] - d[k]) / (c.X - d.X); return m * n <= 0 ? 0 : 2 * m * n / (m + n); }));   // tekdüze kübik: taşma yok
  function oku(X) { const n = DEFTER.length; X = kis(X, DEFTER[0].X, DEFTER[n - 1].X); let i = 0; while (i < n - 2 && DEFTER[i + 1].X < X) i++; const a = DEFTER[i], c = DEFTER[i + 1], h = c.X - a.X, t = (X - a.X) / h, t2 = t * t, t3 = t2 * t; AN.forEach((k, j) => { q[k] = (2 * t3 - 3 * t2 + 1) * a[k] + (t3 - 2 * t2 + t) * h * egim[j][i] + (3 * t2 - 2 * t3) * c[k] + (t3 - t2) * h * egim[j][i + 1]; }); return q; }
  const kam = { p: new THREE.Vector3(), h: new THREE.Vector3(), fov: 40, a: 0, odak: 1, e: 0.35 };
  function kamera(k, c = kam) {
    const X = k.X, r = oku(X), dik = k.oran < 1, or = k.oran || 16 / 9, ka = yum(0, 1, k.kafa || 0), g0 = dik ? Math.max(7.3, r.g * 0.66) : or < 1.6 ? r.g * Math.max(0.75, or / 1.6) : r.g, g = g0 + ((dik ? 3.1 : 7.5) - g0) * ka, on = (dik ? r.on * 1.35 : r.on) * (1 - ka),   // ka: kafa çizilirken kamera yaklaşır, adam ortada
      f = dik ? r.f + 8 : r.f, e = (r.e + (dik ? 4 : 0)) * D, d = r.d * D;
    const yuk = kis(k.Y ?? 0, -1, 4), m = g * U / 2 / (Math.tan(f * D / 2) * or); hat.yer(X + g * on, 0, v1); hat.yer(X + g * on * 0.5, 0, v2); c.h.set((v1.x + v2.x) / 2, Y0 + ((r.y + 0.35 * yuk + (dik ? 0.6 : 0)) * (1 - ka) + ((k.Y ?? 0) + 0.95) * ka) * U, (v1.z + v2.z) / 2);
    c.p.set(c.h.x + Math.sin(d) * Math.cos(e) * m, c.h.y + Math.sin(e) * m, c.h.z + Math.cos(d) * Math.cos(e) * m); c.p.x = Math.min(c.p.x, 3.75);
    hat.yer(X, (k.Y ?? 0) + 0.5, v1); c.fov = f; c.a = r.a; c.e = r.ev; v2.subVectors(c.h, c.p).normalize(); c.odak = Math.max(0.2, v1.sub(c.p).dot(v2)); return c;
  }

  // Adamın tek başına uçtuğu anlar için küçük perde: hat.yer(0, 0) = ayak, X yönü = yon
  const perde = u => new Hat([[-50 * u, 0, 0], [50 * u, 0, 0]], { u, taraf: 1 });
  function perdeKoy(h, yer, yx, yz, u, kp) { const l = Math.hypot(yx, yz) || 1; yx /= l; yz /= l; h.u = u; for (const [i, s] of [[0, 0], [1, 40]]) { h.P[i][0] = yer.x + yx * s * u; h.P[i][1] = yer.y; h.P[i][2] = yer.z + yz * s * u; } h.S[1] = h.boy = 40; let nx = -yz, nz = yx; if (nx * (kp.x - yer.x) + nz * (kp.z - yer.z) < 0) { nx = -nx; nz = -nz; } h.N[0][0] = h.N[1][0] = nx; h.N[0][1] = h.N[1][1] = nz; }
  const ucus = { kam: { p: new THREE.Vector3(), h: new THREE.Vector3(), fov: 34, a: 0, odak: 1, e: 0.35 }, hat: perde(U), adam: { X: 0, Y: 0, yer: new THREE.Vector3(), u: U, vx: 0, vy: 0, egim: 0, durum: 'ucus' }, T: 0, bitti: false };
  const k2 = { p: new THREE.Vector3(), h: new THREE.Vector3(), fov: 40, a: 0, odak: 1, e: 0.35 }, bas = new THREE.Vector3(), son = new THREE.Vector3();
  /** Giriş anı. t: 0..1 (GIRIS_SN saniye). nokta: tahtadaki çıkış yeri. k: { oran }. ilk: tahta bölümünün son kamerası { p, h, fov, a, e } (yoksa tahtaya dik bakan bir kamera) */
  function giris(t, nokta, k = {}, ilk = null) {
    t = kis(t); const oran = k.oran || 16 / 9, u = kis((t - 0.04) / 0.84), A = ucus.adam, c = ucus.kam; if (nokta) bas.copy(nokta); else bas.set(2.1, 1.3, 0.04); hat.yer(basla.X, basla.Y, son);
    const h = 0.52, yy = bas.y + (son.y - bas.y) * u + 4 * h * u * (1 - u); A.yer.set(bas.x + (son.x - bas.x) * (u * 0.8 + 0.2 * u * u), yy, bas.z + (son.z - bas.z) * (0.75 * u + 0.25 * u * u)); A.yer.z = Math.max(A.yer.z, bas.z + 0.05 * yum(0, 0.06, t));   // önce yüzeyden kalkar
    const s = yum(0.35, 0.92, u), yon = s * Math.PI; A.vx = 5 * (1 - s) + 2 * s; A.vy = u < 1 ? ((son.y - bas.y) + 4 * h * (1 - 2 * u)) / (0.84 * GIRIS_SN) / U : 0; A.durum = u >= 1 ? 'kos' : 'ucus'; A.egim = 0; A.u = U;
    kamera({ X: basla.X, Y: basla.Y, oran }, k2); const w = yum5(t / 0.98), y = yum(0.05, 0.75, t), dik = oran < 1 ? 1.7 : 1;
    const px = ilk ? ilk.p.x : bas.x - 0.25, py = ilk ? ilk.p.y : bas.y + 0.05, pz = ilk ? ilk.p.z : 2.1 * dik, hx = ilk ? ilk.h.x : bas.x - 0.25, hy = ilk ? ilk.h.y : bas.y + 0.05, hz = ilk ? ilk.h.z : 0.04, kav = Math.sin(Math.PI * w);
    c.p.set(px + (k2.p.x - px) * w + 0.32 * kav, py + (k2.p.y - py) * w + 0.10 * kav, pz + (k2.p.z - pz) * w - 0.38 * kav);
    const iz = 0.55 * Math.sin(Math.PI * yum(0, 1, t)); c.h.set(hx + (k2.h.x - hx) * y, hy + (k2.h.y - hy) * y, hz + (k2.h.z - hz) * y); c.h.x += (A.yer.x - c.h.x) * iz; c.h.y += (A.yer.y + 0.1 - c.h.y) * iz; c.h.z += (A.yer.z - c.h.z) * iz;
    c.fov = (ilk?.fov ?? 34) * (1 - w) + k2.fov * w; c.a = (ilk?.a ?? 0) * (1 - w) + k2.a * w + 0.022 * Math.sin(Math.PI * yum(0.05, 1, t)); c.e = (ilk?.e ?? 0.35) * (1 - w) + k2.e * w;
    perdeKoy(ucus.hat, A.yer, Math.cos(yon), Math.sin(yon) * 0.9 + (1 - s) * u * 0.5, U, c.p); v2.subVectors(c.h, c.p).normalize(); c.odak = Math.max(0.2, v1.copy(A.yer).setY(A.yer.y + 0.1).sub(c.p).dot(v2)); ucus.T = 0; ucus.bitti = t >= 1; return ucus;
  }
  // Çıkış: adam denizlikten atlar, büyür; kamera pencereden geçip çatıların üstüne açılır. s: pencereden uzaklık (m), log ölçekte akar
  const CIKIS = [   // t, kamera (s, y, z), bakış (s, y, z), adam (s, y, z)
    { t: 0 }, { t: 0.19, k: [-0.30, 1.30, 2.55], b: [2.2, 1.35, 2.10], a: [1.2, 1.42, 2.22] }, { t: 0.34, k: [0.35, 1.52, 2.12], b: [8, 2.0, 1.9], a: [2.6, 1.62, 2.10] },
    { t: 0.60, k: [9, 6.5, 2.6], b: [40, 6.5, 0], a: [17, 6.0, 1.6] }, { t: 1, k: [118, 21, 24], b: [230, 5, -14], a: [146, 13.5, 13] } ];
  const ah = s => Math.asinh(s / 0.5), geri = q => 0.5 * Math.sinh(q);
  function egri(ad, j, t, ilk, sonu) { const n = CIKIS.length, al = i => { const d = i === 0 ? ilk[j] : i === n - 1 && sonu ? sonu[j] : CIKIS[i][ad][j]; return j === 0 ? ah(d) : j === 1 ? ah(d - 0.9) : ah((d - 2.1) * 2); }; let i = 0; while (i < n - 2 && CIKIS[i + 1].t < t) i++; const eg = m => m <= 0 ? (al(1) - al(0)) / (CIKIS[1].t) * 0.35 : m >= n - 1 ? (al(n - 1) - al(n - 2)) / (1 - CIKIS[n - 2].t) * 0.45 : (al(m + 1) - al(m - 1)) / (CIKIS[m + 1].t - CIKIS[m - 1].t), h = CIKIS[i + 1].t - CIKIS[i].t, x = (t - CIKIS[i].t) / h, x2 = x * x, x3 = x2 * x, r = (2 * x3 - 3 * x2 + 1) * al(i) + (x3 - 2 * x2 + x) * h * eg(i) + (3 * x2 - 2 * x3) * al(i + 1) + (x3 - x2) * h * eg(i + 1); return j === 0 ? geri(r) : j === 1 ? geri(r) + 0.9 : geri(r) / 2 + 2.1; }
  const dizi = v => [-4 - v.x, v.y, v.z];
  /** Çıkış anı. t: 0..1 (CIKIS_SN saniye). hedef (isteğe bağlı): 3. bölümün başlangıcı { p, h, fov, a, e, adam: Vector3 (ayak), yon: Vector3 (ilerleme), u, T } */
  function cikis(t, k = {}, hedef = null) {
    t = kis(t); const oran = k.oran || 16 / 9, A = ucus.adam, c = ucus.kam; kamera({ X: bolum.bitis, Y: Z.denizlikY, oran }, k2); hat.yer(bolum.bitis, Z.denizlikY, bas);
    const ik = dizi(k2.p), ib = dizi(k2.h), ia = dizi(bas), sa = hedef && dizi(hedef.adam), sk = sa && [sa[0] - 24, sa[1] + 7, sa[2] + 5], sb = sa && [sa[0] + 60, sa[1] - 3, sa[2] - 6];
    c.p.set(-4 - egri('k', 0, t, ik, sk), egri('k', 1, t, ik, sk), egri('k', 2, t, ik, sk)); c.h.set(-4 - egri('b', 0, t, ib, sb), egri('b', 1, t, ib, sb), egri('b', 2, t, ib, sb));
    A.yer.set(-4 - egri('a', 0, t, ia, sa), egri('a', 1, t, ia, sa), egri('a', 2, t, ia, sa));
    if (hedef) {   // pencereden çıkınca kamera adamın çevresinde döner ve tam 3. bölümün kamerasına oturur
      const g = yum5((t - 0.36) / 0.64); if (g > 0) { v1.subVectors(c.p, A.yer); v2.subVectors(hedef.p, hedef.adam); const r1 = v1.length(), r2 = v2.length(), e1 = Math.asin(v1.y / r1), e2 = Math.asin(v2.y / r2), a1 = Math.atan2(v1.z, v1.x); let da = Math.atan2(v2.z, v2.x) - a1; da -= 2 * Math.PI * Math.round(da / 2 / Math.PI);
        const r = r1 * Math.pow(r2 / r1, g), e = e1 + (e2 - e1) * g, a = a1 + da * g; v1.set(Math.cos(a) * Math.cos(e), Math.sin(e), Math.sin(a) * Math.cos(e)).multiplyScalar(r); c.p.copy(A.yer).add(v1);
        v1.subVectors(c.h, A.yer); v2.subVectors(hedef.h, hedef.adam); const g3 = yum(0, 0.8, g); c.h.copy(A.yer).add(v1.lerp(v2, g3).multiplyScalar(1 - (oran < 1 ? 0.75 : 0.3) * Math.sin(Math.PI * g))); } }   // dönüşün ortasında bakış adama yaslanır
    if (hedef) { const La = 11 * yum(0.40, 0.72, t) * (1 - yum(0.80, 1, t)), Lc = 6 * yum(0.48, 0.70, t) * (1 - yum(0.78, 1, t)); A.yer.y += La; c.p.y += La + Lc; c.h.y += La; }   // çatıların üstünden aşan büyük kavis (yükseklik haritasıyla ölçüldü: kamera ve bakış hiçbir çatıya girmez)
    const us = hedef?.u ?? 3; const l0 = Math.log(U), l1 = Math.log(A.yer.distanceTo(c.p) * 0.135), l2 = Math.log(us), g1 = yum(0, 0.35, t), g2 = yum(0.7, 1, t); A.u = Math.exp((l0 + (l1 - l0) * g1) * (1 - g2) + l2 * g2);   // ekranda aynı boy kalır, dünyada büyür
    A.vx = 6; A.vy = 5 * (1 - 2 * t); A.durum = 'ucus'; A.egim = 0;
    const w = yum5(t); c.fov = k2.fov * (1 - w) + (hedef?.fov ?? (oran < 1 ? 58 : 45)) * w; c.a = k2.a * (1 - yum(0.1, 0.5, t)) + (hedef?.a ?? 0) * w; c.e = k2.e + ((hedef?.e ?? 0.30) - k2.e) * yum(0.2, 0.8, t);
    hat.teget(bolum.bitis, v1); const ya = Math.atan2(v1.z, v1.x), yb = 244 * D, yf = ya < 0 ? ya + 2 * Math.PI : ya, yc = hedef ? (hedef.yon ? Math.atan2(hedef.yon.z, hedef.yon.x) : Math.atan2(hedef.h.x - hedef.p.x, hedef.p.z - hedef.h.z)) : yb, yd = yc < 0 ? yc + 2 * Math.PI : yc, ye = yf + (yb - yf) * yum(0, 0.3, t) + (yd - yb) * yum(0.6, 1, t); perdeKoy(ucus.hat, A.yer, Math.cos(ye), Math.sin(ye), A.u, c.p); v2.subVectors(c.h, c.p).normalize(); c.odak = Math.max(0.2, v1.copy(A.yer).setY(A.yer.y + A.u * 0.5).sub(c.p).dot(v2));
    ucus.T = t < T_GEC ? 0 : (hedef?.T ?? 58); ucus.bitti = t >= 1; return ucus;
  }
  const T_GEC = 0.38;                                               // kamera pencereyi geçince dış ışığa atla

  const GIRIS_SN = 1.6, CIKIS_SN = 3.2, basla = { X: Z.basla[0], Y: Z.basla[1] }, ekli = []; let ge = null, camG = null, kanatL = null, kanatC = null; const tepki = esyaTepki(o, hat, Z), masal = duvarYazi();
  const bolum = {
    ad: 'sinif', hedefHiz: 2.9, hat, zemin: Z.zemin, basla, bitis: Z.bitis, duraklar: Z.duraklar.map(([X, Y]) => ({ X, Y })), tebesirler: [...Z.tebesirler.map(([X, Y]) => ({ X, Y })), { X: 14.75, Y: 3.15, renk: 1 }], engeller: Z.engeller, bosluklar: Z.bosluklar,
    dip: (0.16 - Y0) / U, ucusHizi: 4.4, T: () => 0, kamera, giris, cikis, GIRIS_SN, CIKIS_SN,
    /** Eşya kopyalarını ve kanadı bir kez kurar; oyun açılırken (yükleme perdesi arkasında) çağır */
    kur() {
      const b = o.b, s = b?.moduller?.sinif; if (!s || ekli.length) return; const E = []; s.kok.traverse(m => { if (m.isMesh && !m.isInstancedMesh && m.geometry.attributes.iA) E.push(m); if (m.isMesh && m.geometry.attributes.cn && m.geometry.attributes.uvc) camG = m.geometry; }); if (!E.length) return; ge = E[0].geometry; tepki.kur(ge, s.U);
      for (const g of birKez('esya', ge, esyaKopyalari)) { const m = new THREE.Mesh(g, E[0].material); m.frustumCulled = false; m.matrixAutoUpdate = false; s.kok.add(m); b.isik.golgeVer(m); ekli.push(m); }
      kanatL = birKez('kanat', ge, kanatSec); kanatDon(ge, kanatL, KANAT.ek); if (camG) { kanatC = birKez('kanat', camG, kanatSec); kanatDon(camG, kanatC, KANAT.ek); } b.isik.kirli = true;
    },
    basladi(oy) { masal.basla(oy); },   // duvarda "Az gitmiş,"
    guncelle(dt, oyun) { masal.guncelle(dt, oyun); const X = oyun.g.X; bolum.ucusHizi = X > B.kure && X < 7.3 || oyun.g.taban?.zemin ? 99 : 4.4; tepki.guncelle(dt, oyun); }, tepki,   // eşyanın kenarında hep durur; küreden inen kısa çizginin ucunda da: hızıyla boşluğa savrulmasın
    kapat() { masal.kapat(); if (!ekli.length) return; const b = o.b; for (const m of ekli) { m.removeFromParent(); const i = b.isik.golge.indexOf(m); if (i >= 0) b.isik.golge.splice(i, 1); m.geometry.dispose(); } ekli.length = 0; kanatDon(ge, kanatL, -KANAT.ek); if (camG) kanatDon(camG, kanatC, -KANAT.ek); b.isik.kirli = true; }
  };
  return bolum;
}
/** Sonraki bölümün başlangıcından cikis() hedefi. Bir kez çağır, sonucu sakla. */
export function hedefKur(b, oran = 16 / 9, t = 0) {
  const { X, Y } = b.basla, K = b.kamera({ X, Y, hiz: 0, oran, t }), h = { p: K.p.clone(), h: K.h.clone(), fov: K.fov, a: K.a || 0, e: K.e ?? 0.3, adam: b.hat.yer(X, Y, new THREE.Vector3()), yon: b.hat.teget(X, new THREE.Vector3()), u: b.hat.u, T: typeof b.T === 'function' ? b.T(X) : b.T }; b.basladi?.(); return h;
}
export default bolumSinif;

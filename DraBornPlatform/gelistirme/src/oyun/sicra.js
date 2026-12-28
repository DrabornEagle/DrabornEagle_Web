// Bölümler arası sıçrama: adam havada bir ölçekten ötekine büyür. Görüntü sabit bir noktadan uzaklaşır gibi açılır (yer değişimi boyla orantılı), adam ekranda aynı boyda kalır.
import * as THREE from 'three';
import { Hat } from './hat.js';
const V = () => new THREE.Vector3(), kis = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x, yum = (a, b, x) => { const t = kis((x - a) / (b - a)); return t * t * (3 - 2 * t); }, kar = (a, b, t) => a + (b - a) * t, yum5 = t => { t = kis(t); return t * t * t * (t * (6 * t - 15) + 10); };
const v1 = V(), v2 = V();
/** ilk: çıkıştaki kamera { p, h, fov, a, e }; nokta: adamın yeri; u: boyu; hedef: { p, h, fov, a, e, adam, u, T } (oyun.js kurar); T0: ışığın zamanı; kavis: zıplamanın yüksekliği (o anki adam boyu) */
export function sicrama({ ilk, nokta, u, hedef, T0, kavis = 2.4, yon = [-1, 0] }) {
  const A = V(), P = V(), H = V(), hat = new Hat([[0, 0, 0], [yon[0], 0, yon[1]]], { u }), kam = { p: P, h: H, fov: 34, a: 0, e: 0, odak: 10, roll: 0 }, adam = { vx: 6, vy: 5, egim: 0, durum: 'ucus' }, C = { hat, adam, kam, T: T0 }, u1 = hedef.u, L = Math.log(u1 / u);
  v1.subVectors(ilk.p, nokta); v2.subVectors(hedef.p, hedef.adam); const r1 = v1.length() / u, r2 = v2.length() / u1, e1 = Math.asin(v1.y / v1.length()), e2 = Math.asin(v2.y / v2.length()), a1 = Math.atan2(v1.z, v1.x); let da = Math.atan2(v2.z, v2.x) - a1; da -= 2 * Math.PI * Math.round(da / 2 / Math.PI);
  const b1 = V().subVectors(ilk.h, nokta).multiplyScalar(1 / u), b2 = V().subVectors(hedef.h, hedef.adam).multiplyScalar(1 / u1);   // bakış noktası, adam boyuyla
  return t => {
    t = kis(t); const g = yum5(t), U = u * Math.exp(L * g), s = (U - u) / (u1 - u), z = Math.sin(Math.PI * kis(t * 1.02)), r = Math.exp(kar(Math.log(r1), Math.log(r2), g)) * U * (1 + 0.16 * z), e = kar(e1, e2, g), a = a1 + da * g;
    A.copy(nokta).lerp(hedef.adam, s); P.copy(A).add(v1.set(Math.cos(a) * Math.cos(e), Math.sin(e), Math.sin(a) * Math.cos(e)).multiplyScalar(r)); H.copy(A).add(v1.copy(b1).lerp(b2, g).multiplyScalar(U));
    A.y += kavis * U * 4 * t * (1 - t); H.y += 0.55 * kavis * U * 4 * t * (1 - t); hat.u = U; for (let i = 0; i < 2; i++) { hat.P[i][0] = A.x + (i ? yon[0] * 1e4 : 0); hat.P[i][1] = A.y; hat.P[i][2] = A.z + (i ? yon[1] * 1e4 : 0); }
    hat.S[1] = 1e4 / U; hat.boy = hat.S[1]; adam.vx = 5; adam.vy = 7 * (1 - 2 * t); kam.fov = kar(ilk.fov, hedef.fov, g); kam.a = kar(ilk.a || 0, hedef.a || 0, g); kam.e = kar(ilk.e || 0, hedef.e || 0, g); v2.subVectors(H, P).normalize(); kam.odak = Math.max(0.2, v1.copy(A).sub(P).dot(v2)); C.T = kar(T0, hedef.T ?? T0, yum(0.1, 0.9, t)); return C;
  };
}

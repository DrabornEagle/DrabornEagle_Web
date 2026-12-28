// Görüntüsüz dünya: Oyun sınıfının beklediği b, dunya ve c3'ün küçük vekilleri. Kamera ve ışın hesabı gerçektir.
import * as THREE from 'three';
import * as yazi from '../src/yazi/yazi.js';
import * as plan from '../src/cekirdek/plan.js';
import { bolumTahta } from '../src/oyun/bolum_tahta.js'; import { bolumSinif } from '../src/oyun/bolum_sinif.js'; import { bolumCati } from '../src/oyun/bolum_cati.js'; import { bolumBogaz } from '../src/oyun/bolum_bogaz.js'; import { bolumUzay } from '../src/oyun/bolum_uzay.js'; import { bolumSon } from '../src/oyun/bolum_son.js';
import { Oyun } from '../src/oyun/oyun.js';
const bos = () => { };
export function dunyaVekil(en = 1920, boy = 1080) {
  const motor = { w: en, h: boy, bak: {} }, U = { uT: { value: 0 }, uTa: { value: 0 } }, mal = { material: null }, tk = () => ({ g: { children: [mal, mal] }, r: null, v: 0, s0: 0 });
  const kam = new THREE.PerspectiveCamera(34, en / boy, 0.05, 9000), uKam = new THREE.PerspectiveCamera(40, en / boy, 0.01, 1e5);
  const b = { THREE, r: null, motor, U, plan, yazi, sahne: new THREE.Scene(), uzay: new THREE.Scene(), isik: { golge: [], U: {}, golgeVer: bos }, el: null, elIz: [], elSurum: 0, kam, uKam, moduller: { tahta: {}, bogaz: { ortak: {}, yans: new THREE.Group(), tekne: { V: [tk(), tk(), tk()], B: [] } } } };
  function kare({ k, uzay = 0 }) {
    kam.aspect = motor.w / motor.h; kam.position.copy(k.p); kam.up.set(0, 1, 0); kam.lookAt(k.h); if (k.roll) kam.rotateZ(k.roll); kam.fov = k.fov || 34; kam.updateProjectionMatrix(); kam.updateMatrixWorld();
    if (uzay > 0 && b.uzayKam) { const q = b.uzayKam(); uKam.position.copy(q.p); uKam.quaternion.copy(q.q); uKam.fov = q.fov; uKam.aspect = kam.aspect; uKam.updateProjectionMatrix(); uKam.updateMatrixWorld(); }
  }
  return { b, motor, kare, kam, uKam, ac: bos };
}
const sus = (B, ...ad) => { for (const a of ad) B[a] = bos; return B; };
export const BOLUMLER = [bolumTahta, bolumSinif, bolumCati, o => sus(bolumCatiSonrasi(o), 'kur', 'basladi', 'guncelle', 'cizgiBasladi', 'cizgiUzadi', 'cizgiBitti', 'oldu', 'yansit', 'kapat'), bolumUzay, o => sus(bolumSon(o), 'kur')];
const bolumCatiSonrasi = o => { const B = bolumBogaz(o); B.cikis = null; return B; };
{ const C = BOLUMLER[2]; BOLUMLER[2] = o => sus(C(o), 'kur'); }
let sayac = 0; const c3Vekil = () => new Proxy({ ekle: () => ++sayac }, { get: (t, a) => t[a] || bos });
export function oyunKur({ en = 1920, boy = 1080 } = {}) { const dunya = dunyaVekil(en, boy); return new Oyun({ dunya, bolumler: BOLUMLER, c3: c3Vekil(), ses: null }); }

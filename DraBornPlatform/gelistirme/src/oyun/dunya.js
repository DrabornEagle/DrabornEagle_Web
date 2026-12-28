// Dünya: filmin modüllerini oyunun kamerasıyla çizer. Filmdeki uygulama.js'in canlı kolu; farkları: kamera dışarıdan gelir, her en boy oranı olur, modüller bölüme göre açılır.
import * as THREE from 'three';
import { Motor } from '../cekirdek/motor.js';
import * as plan from '../cekirdek/plan.js';
import { Isik, isikGLSL } from '../cekirdek/isik.js';
import { ucBagla } from '../cekirdek/kamera.js';
import { cizgiS } from '../cekirdek/yazilar.js';
import { kalem, silgi } from '../cekirdek/kalem.js';
import * as yazi from '../yazi/yazi.js';
import isciSokak from 'isci:./isci_sokak.js';
/** Sokak ağlarını yan iş parçacığında kurdurur; olmazsa null döner, modül kendisi kurar */
const sokakYanda = () => new Promise(c => { try { const u = URL.createObjectURL(new Blob([isciSokak], { type: 'text/javascript' })), w = new Worker(u), bit = v => { w.terminate(); URL.revokeObjectURL(u); c(v); }; setTimeout(() => bit(null), 20000); w.onmessage = e => bit(e.data); w.onerror = w.onmessageerror = e => { e.preventDefault?.(); bit(null); }; } catch { c(null); } });
const V = (x, y, z) => new THREE.Vector3(x, y, z);

export async function dunyaKur(moduller, { tuval, en, boy, msaa = 4, kalite = 1, adim = null } = {}) {
  const sokakSoz = moduller.sokak ? sokakYanda() : null;
  const motor = new Motor(tuval, { msaa, en, boy, ornek: kalite < 0.75 ? 28 : 64 }), r = motor.r, U = { uT: { value: 0 }, uTa: { value: 0 }, uKam: { value: V(0, 0, 0) }, uEkran: { value: new THREE.Vector2(en, boy) }, uPiksel: { value: 0.001 } };
  const b = { THREE, r, motor, U, plan, yazi, sahne: new THREE.Scene(), uzay: new THREE.Scene(), isik: new Isik(r, kalite < 0.75 ? 2048 : 4096), isikGLSL, film: false, oyun: true, sokakSoz, el: null, elIz: [], elSurum: 0, kalem: null, kalite, poz: {} };
  const kam = new THREE.PerspectiveCamera(34, en / boy, 0.05, 9000), uKam = new THREE.PerspectiveCamera(40, en / boy, 0.01, 1e5); b.kam = kam; b.uKam = uKam;
  ucBagla(T => { const o = kalem(T, 0); return [o.p.x, o.p.y, o.p.z]; }, cizgiS);
  const M = []; let say = 0; const adlar = Object.keys(moduller);
  // her modülden sonra derleme ve doku yüklemesi ekran kartına verilir; sonraki modül işlemcide kurulurken onlar orada sürer
  const verilen = new Set(), onden = () => { try { r.compile(b.sahne, kam); r.compile(b.uzay, uKam); for (const s of [b.sahne, b.uzay]) s.traverse(o => { const m = o.material; if (!m || !m.uniforms || verilen.has(m)) return; verilen.add(m); for (const k in m.uniforms) { const t = m.uniforms[k].value; if (t && t.isTexture && !t.isRenderTargetTexture && !t.isDepthTexture && t.image && t.version > 0 && !verilen.has(t)) { verilen.add(t); r.initTexture(t); } } }); r.getContext().flush(); } catch (e) { console.warn('önden yükleme:', e?.message || e); } };
  for (const [ad, m] of Object.entries(moduller)) { const x = await m.kur(b); x.ad ||= ad; x.acik = true; M.push(x); onden(); await adim?.(++say / adlar.length, ad); }
  b.moduller = Object.fromEntries(M.map(m => [m.ad, m])); b.isik.yon(); if (b.isik.rt) { r.setRenderTarget(b.isik.rt); r.setClearColor(0xffffff, 1); r.clear(true, true, false); r.setRenderTarget(null); }
  const bakVars = { ...motor.bak }, _f = V(0, 0, 0), kaynak = { sarsinti: 0 };

  /** Bir kare. z: { T, ta, k: { p, h, fov, a, odak, e, roll }, uzay (0..1), bak (motor.bak üstüne yazılacaklar), tohum } */
  function kare({ T, ta, k, uzay = 0, bak = null, tohum = 0 }) {
    Object.assign(motor.bak, bakVars); if (bak) Object.assign(motor.bak, bak); U.uT.value = T; U.uTa.value = ta;
    b.kalem = b.kalemEl || kalem(T, ta, b.el); b.silgi = b.silgiEl || silgi(T, ta, b.el); if (b.tebBoy !== undefined && !b.kalemEl) b.kalem.L = b.tebBoy;
    kam.aspect = motor.w / motor.h; kam.position.copy(k.p); kam.up.set(0, 1, 0); kam.lookAt(k.h); if (k.roll) kam.rotateZ(k.roll); kam.fov = k.fov || 34;
    const uzak = k.p.distanceTo(k.h); kam.near = Math.min(k.yakin ?? 0.3, Math.max(0.01, uzak * 0.1)); kam.far = 9000; kam.updateProjectionMatrix(); kam.updateMatrixWorld();
    motor.bak.odak = k.odak || uzak; motor.bak.acik = k.a || 0; if (k.e !== undefined && k.e !== null) motor.bak.poz = k.e; else motor.bak.poz = 0.35;
    if (uzay > 0) for (const m of M) m.kamera?.(T, ta, uKam, motor.bak);
    if (uzay > 0) { uKam.aspect = motor.w / motor.h; uKam.updateProjectionMatrix(); uKam.updateMatrixWorld(); }
    b.isik.U.gYum.value = 2.0;
    const katman = (sahne, kk, uz) => { U.uKam.value.setFromMatrixPosition(kk.matrixWorld); U.uPiksel.value = 2 * Math.tan(kk.fov * Math.PI / 360) / motor.h; for (const m of M) if ((!!m.uzay) === uz) { const e = m.acik && (m.etkin && !m.zorla ? m.etkin(T) : true); if (m.kok) m.kok.visible = e; if (e) { m.guncelle?.(T, ta, kk); m.once?.(r, kk, T, ta); } } if (!uz) b.isik.once(); };
    if (uzay < 1) { katman(b.sahne, kam, false); kaynak.sonra?.(kam); motor.temizle(motor.ana); r.setRenderTarget(motor.ana); r.render(b.sahne, kam); }
    if (uzay > 0) { katman(b.uzay, uKam, true); const h = uzay < 1 ? motor.ikinci : motor.ana; motor.temizle(h); r.setRenderTarget(h); r.render(b.uzay, uKam);
      if (uzay < 1) { motor.gHarman.u.t.value = motor.ikinci.texture; motor.gHarman.u.a.value = uzay; motor.gHarman.ciz(r, motor.ana); } }
    motor.sonuc({ kam: uzay < 1 ? kam : null, tohum });
  }
  const boyut = (w, h) => { motor.boyut(w, h); U.uEkran.value.set(w, h); };
  const ac = (...adlar2) => { for (const m of M) m.acik = adlar2.includes(m.ad); };
  return { b, motor, kare, kam, uKam, M, boyut, ac, kaynak, _f };
}

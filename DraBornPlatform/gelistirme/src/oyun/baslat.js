// Sayfa: tuval, yükleme perdesi, giriş olayları, boyut, döngü, duraklama, tuşlar.
import { dunyaKur } from './dunya.js';
import { Oyun } from './oyun.js';
import { isit } from './isit.js';
import { tebesirDugmesi } from './tebesir_dugmesi.js';
import { TAHTA } from '../cekirdek/dunya.js';
const NET_ESIK = 5.5;   // ms: tahtada bir karenin üst sınırı (en ağır dünya bunun yaklaşık iki katı)
const ileti = m => globalThis.ileti ? globalThis.ileti(m) : console.error(m), webgl2 = () => { try { return !!document.createElement('canvas').getContext('webgl2'); } catch { return false; } };
export async function baslat(sec) {
  if (!webgl2()) { ileti('Bu tarayıcı oyunu çizemiyor (WebGL2 yok).\nTarayıcını güncelle ya da donanım hızlandırmayı aç.'); return null; }
  try { return await kur(sec); } catch (e) { console.error(e); ileti('Oyun açılamadı.\nSayfayı yenile ya da başka bir tarayıcıda dene.'); return null; }
}
async function kur({ moduller, bolumler, C3 = null, Ses = null, hazirOnce = null, isitma = true }) {
  const T0 = performance.now(), OL = { bas: Math.round(T0), adim: [], bolum: [], takilma: [] }, ani = ad => OL.adim.push(ad + ' ' + Math.round(performance.now() - T0));
  const $ = k => document.getElementById(k), tuval = $('tuval'), perde = $('perde'), dis = $('dis'), ic = $('ic'); let olcek = 1; const dokunmatik = matchMedia('(pointer: coarse)').matches; let enCok = dokunmatik ? 1500 : 1920;
  const PARMAK = 50; let oyunu = null;   // tebeşirin ucu parmağın bu kadar üstünde (CSS pikseli: telefonda yaklaşık 8 mm)
  const boyutla = () => { const w = innerWidth, h = innerHeight, dpr = Math.min(devicePixelRatio || 1, 2), uzun = Math.max(w, h) * dpr, s = Math.min(1, enCok / uzun) * dpr * olcek; if (oyunu) oyunu.parmakPay = PARMAK / h; tuval.style.width = w + 'px'; tuval.style.height = h + 'px'; return [Math.max(64, Math.round(w * s / 2) * 2), Math.max(64, Math.round(h * s / 2) * 2)]; };
  // perde: tebeşir çizgisi yükleme ilerledikçe çizilir. Yalnız transform oynar, ana iş parçacığı doluyken de akar.
  const kare = () => new Promise(c => { const z = setTimeout(c, 50); requestAnimationFrame(() => { clearTimeout(z); setTimeout(c, 0); }); });
  const adim = async (o, ad) => { if (ad) ani(ad); if (dis) { dis.style.transform = `translateX(${(o - 1) * 100}%)`; ic.style.transform = `translateX(${(1 - o) * 100}%)`; } await kare(); };
  const [w0, h0] = boyutla(); await adim(0.04, 'perde'); const pay = isitma ? 0.45 : 0.95;
  const ses = Ses ? new Ses() : null; ses?.hazirla?.(); if (ses?.tebesir) tebesirDugmesi(k => ses.tebesir(k));
  const dunya = await dunyaKur(moduller, { tuval, en: w0, boy: h0, msaa: dokunmatik ? 2 : 4, kalite: dokunmatik ? 0.6 : 1, adim: (o, ad) => adim(0.04 + pay * o, ad) });
  const c3 = C3 ? new C3(dunya.b, { sahne: dunya.b.sahne }) : null, oyun = new Oyun({ dunya, bolumler, c3, ses }); oyunu = oyun; boyutla(); if (isitma) await isit(oyun, dunya, (o, ad) => adim(0.49 + 0.51 * o, ad), ani); await hazirOnce?.(oyun, dunya);
  // ---- ölçüm: 34 ms'yi aşan kareler ve nedenleri (derleme, doku, köşe verisi, işlemci)
  const r = dunya.motor.r, sayi = () => [r.info.programs.length, r.info.memory.textures, r.info.memory.geometries], bolumAc = oyun.bolumAc.bind(oyun);
  oyun.bolumAc = (...a) => { const t = performance.now(), p = r.info.programs.length; bolumAc(...a); OL.bolum.push(`${oyun.bol.ad} ${Math.round(performance.now() - t)} ms, derleme ${r.info.programs.length - p}`); if (OL.bolum.length > 24) OL.bolum.shift(); };
  // ---- giriş
  const yer = e => [e.clientX / innerWidth, e.clientY / innerHeight]; let kimlik = null, tus = false; const birak = () => { kimlik = null; tus = false; oyun.birak_(); };
  addEventListener('pointermove', e => { if (e.pointerType === 'touch' && e.pointerId !== kimlik) return; if (e.pointerId === kimlik && e.pointerType !== 'touch') { if (e.buttons & 1) tus = true; else if (tus) birak(); }   // düğme görmediğimiz bir yerde bırakıldıysa çizgi yapışık kalmasın
    oyun.imlecGit(...yer(e), e.pointerType === 'touch'); });
  addEventListener('pointerdown', e => { if (e.button > 0) return; if (kimlik !== null && e.pointerId !== kimlik && !(e.isPrimary && e.pointerType === 'touch')) return; kimlik = e.pointerId; oyun.basla_(...yer(e), e.pointerType !== 'mouse', e.pointerType === 'touch'); e.preventDefault(); }, { passive: false });
  const kaldir = e => { if (e.pointerId === kimlik) birak(); }; addEventListener('pointerup', kaldir); addEventListener('pointercancel', kaldir); addEventListener('blur', birak);
  for (const t of ['touchstart', 'touchmove', 'touchend', 'contextmenu', 'gesturestart', 'gesturechange', 'dblclick']) addEventListener(t, e => e.preventDefault(), { passive: false });
  const bastan = () => { if (oyun.solGit) return; oyun.solGit = () => { oyun.basT = 0; oyun.sonucK = null; oyun.sonuc = null; oyun.sEl = null; oyun.ucanKafa = null; oyun.b.el = null; oyun.sifirla(); oyun.acilis = 0.4; }; };
  const tamEkran = () => { const d = document, k = d.documentElement; try { const s = d.fullscreenElement || d.webkitFullscreenElement ? (d.exitFullscreen || d.webkitExitFullscreen).call(d) : (k.requestFullscreen || k.webkitRequestFullscreen).call(k); s?.catch?.(() => { }); } catch { } };
  addEventListener('keydown', e => { if (e.repeat || e.metaKey || e.ctrlKey || e.altKey) return; const t = (e.key || '').toLocaleLowerCase('tr'); if (t === 'm') { ses?.sus?.(); $('sessiz')?.classList.toggle('var', !!ses?.sessiz); } else if (t === 'f') tamEkran(); else if (t === 'r') bastan(); });
  const ayarla = () => { const [w, h] = boyutla(); if (w !== dunya.motor.w || h !== dunya.motor.h) dunya.boyut(w, h); }; addEventListener('resize', ayarla); visualViewport?.addEventListener('resize', ayarla); addEventListener('orientationchange', () => { birak(); for (const s of [60, 300, 800]) setTimeout(ayarla, s); });   // bazı telefonlar yeni ölçüyü geç söyler
  tuval.addEventListener('webglcontextlost', e => { e.preventDefault(); dur = true; ses?.sus?.(true); ses?.c?.suspend?.(); ileti('Görüntü bağlantısı koptu.\nSayfayı yenile.'); });
  // ---- döngü. Sekme gizliyken durur; dönünce ilk kare sıfır adımla başlar.
  let son = performance.now(), sureler = [], kotu = 0, iyi = 0, bos = 0, kilit = false, dur = false, istek = 0, otur = null;
  const olcekle = o => { olcek = o; sureler.length = 0; iyi = 0; ayarla(); };
  const uyum = ham => { if (!(ham < 200 && ham > 0)) return; sureler.push(ham); if (sureler.length <= 50) return; sureler.sort((a, c) => a - c); const o = sureler[25], enKisa = sureler[10]; sureler.length = 0; if (!sabit && enKisa < 9.5 && o > 9.6) sabit = true;   // 120 Hz ekranda yetişemiyorsa düzensiz 80 yerine düzgün 60
   
    if (o > 31.5 && o < 35) { if (++bos === 5) { kilit = true; olcekle(1); } } else { bos = 0; if (o > 35) kilit = false; }   // küçültmek işe yaramıyorsa ekran 30 kareye kilitli (pil koruma): netliği geri ver
    if (o > 20 && olcek > 0.5 && !kilit) { kotu++; olcekle(Math.max(0.5, olcek * 0.86)); } else if (olcek < 1 && kotu < 3 && (o < 12 || (o < 17.4 && ++iyi > 8))) olcekle(Math.min(1, olcek * 1.07)); };
  let sabit = false;
  const tik = t => {
    if (sabit && t - son > 0 && t - son < 12.4) { istek = requestAnimationFrame(tik); return; }
    istek = 0; if (dur) return; istek = requestAnimationFrame(tik); const ham = Math.max(0, t - son); son = t; const n0 = sayi(), a0 = performance.now(); { const B0 = oyun.bol; let k = Math.min(ham, 260) / 1000; while (k > 0.05 && oyun.bol === B0) { oyun.tik(1 / 30); k -= 1 / 30; } if (oyun.bol === B0) oyun.tik(k); }   /* uzun karede oyun saati geri kalmaz: kayıp zaman küçük adımlarla yetişir. Dünya değişince durur: imleç yeni kamerayı ancak çizimden sonra bilir */
    const a1 = performance.now(); uyum(ham); /* çizimden önce: tuvalin boyu değişince içi silinir, boş kare görünmesin */ oyun.ciz(); const a2 = performance.now(); otur?.(t); window.durum = oyun.durum; oyun.durum.olcum = OL;
    if (ham > 34 || a2 - a0 > 20) { const n1 = sayi(); OL.takilma.push(`${((t - T0) / 1000).toFixed(1)} sn ${oyun.bol.ad}: kare ${Math.round(ham)}, mantık ${Math.round(a1 - a0)}, çizim ${Math.round(a2 - a1)}, derleme ${n1[0] - n0[0]}, doku ${n1[1] - n0[1]}, ağ ${n1[2] - n0[2]}`); if (OL.takilma.length > 24) OL.takilma.shift(); } };
  document.addEventListener('visibilitychange', () => { if (document.hidden) { if (istek) cancelAnimationFrame(istek); istek = 0; dur = true; birak(); if (ses?.uyandiMi) ses.c?.suspend?.(); } else if (dur && !r.getContext().isContextLost()) { dur = false; sureler.length = 0; if (ses?.uyandiMi) ses.c?.resume?.(); if (!istek) istek = requestAnimationFrame(t => { son = t; tik(t); }); } });
  // ---- keskin ekran: kart yetiyorsa tuval büyür. Perde kapalıyken denenir; her kare sonunda bir piksel okunur ki süre gerçek olsun.
  const gercek = Math.max(innerWidth, innerHeight) * Math.min(devicePixelRatio || 1, 2);
  if (!dokunmatik && gercek > 2100) {
    const gl = r.getContext(), px = new Uint8Array(4), olc = en => { enCok = en; ayarla(); const L = []; for (let i = 0; i < 8; i++) { const a = performance.now(); oyun.ciz(); gl.readPixels(1, 1, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); if (i > 2) L.push(performance.now() - a); } L.sort((a, c) => a - c); ani(`net ${en}: ${L[2].toFixed(1)} ms`); return L[2]; };
    if (olc(2560) > NET_ESIK) enCok = 1920; else if (gercek > 2700 && olc(3072) > NET_ESIK) enCok = 2560;
    ayarla();
  }
  // ---- perde açılır: tebeşir çizgisi tahtadaki zemin çizgisinin yerine oturur; kamera yürürken onu izler, üstüne binince erir
  ayarla(); oyun.tik(0.016); oyun.ciz(); oyun.ciz(); await adim(1, 'hazir'); const hat = $('hat'), z = oyun.bol.zemin?.[0];
  if (hat && z && oyun.tahtada) {
    const v = oyun.k.p.clone(), B = oyun.bol, G = hat.offsetWidth, Y = hat.offsetHeight, uc = q => { B.hat.yer(q[0], 0, v); v.z = TAHTA.z; v.project(dunya.kam); return [(v.x + 1) / 2 * innerWidth, (1 - v.y) / 2 * innerHeight]; }; let t0 = 0;
    otur = t => { t0 ||= t; const g = (t - t0) / 1000, e = Math.min(1, g / 0.9), k = e * e * e * (e * (e * 6 - 15) + 10), a = uc(z[0]), c = uc(z[z.length - 1]), s = 1 + ((c[0] - a[0]) / G - 1) * k, x = (innerWidth - G) / 2, y = innerHeight / 2; hat.style.transform = `translate(${x + (a[0] - x) * k}px,${y + (a[1] - y) * k - Y * s / 2}px) scale(${s})`; hat.style.opacity = 1 - Math.min(1, Math.max(0, (g - 0.8) / 0.4)); if (g > 1.25 || oyun.bol !== B) { hat.style.display = 'none'; otur = null; } };
  } else if (hat) hat.style.display = 'none';
  perde?.classList.add('acik'); window.oyun = oyun; window.durum = oyun.durum; window.hazir = true; dur = document.hidden; if (!dur && !istek) istek = requestAnimationFrame(t => { son = t; tik(t); }); return oyun;
}

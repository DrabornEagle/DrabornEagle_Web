// Oyunun çekirdeği: bölümler, imleç, çizgi, adamın hayatı, tebeşir hesabı, kamera, geçişler.
import * as THREE from 'three';
import { Hat } from './hat.js';
import { Dunya2B, Govde } from './fizik.js';
import { Adam } from './adam.js';
import { TahtaAdam } from './tahta_ciz.js';
import { ileriBak, duvarPayi, binis } from './bakis.js';
import { TAHTA } from '../cekirdek/dunya.js';
import { SILGI, SILGI_YERI } from '../cekirdek/silgi.js';
import { diz } from '../yazi/yazi.js';
import { Sonuc, Harita } from './sonuc.js';
import { oneriYol } from './oneri.js';
import { Kopus } from './kopus.js';
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), kis = (x, a, b) => x < a ? a : x > b ? b : x, kar = (a, b, t) => a + (b - a) * t;
const yum = (a, b, x) => { const t = kis((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const SOLUK = [0.0030, 0.0058, 0.0046];
export const AYAR = { kapasite: 47, kafaBedeli: 2.2, parca: 0.24, yavas: 0.42 };   // kapasite: tam tebeşirin çizebildiği yol (adam boyu)

export class Oyun {
  /** dunya: dunyaKur() sonucu; bolumler: [o => bölüm]; c3: 3B çizgi; ses */
  constructor({ dunya, bolumler, c3 = null, ses = null }) {
    this.w = dunya; this.b = dunya.b; this.c3 = c3; this.ses = ses; this.yap = bolumler; this.tahta = this.b.moduller.tahta; this.tAdam = dunya.tahtaAdam || new TahtaAdam(this.b);
    this.ta = 0; this.zk = 1; this.imlec = { u: 0.62, v: 0.45, bas: false, var: false, dokun: false, son: -1e9 }; this.uc = { X: 0, Y: 0, hiz: 0, hX: 0, hazir: false }; this.nd = new THREE.Vector2(); this.isin = new THREE.Raycaster();
    this.k = { p: V(0, 1.4, 5), h: V(0, 1.4, 0), fov: 34, a: 0.01, odak: 5, e: 0.35 }; this.kv = null; this.silgiE = null; this.durum = {}; this.o = { THREE, u: dunya, b: this.b, ses, c3, oldur: s => this.oldur(s), yutma: false, olay: (a, v) => this.olay(a, v), oyun: this };
    this.sifirla();
  }
  sifirla() {
    this.o.birakilan?.(); this.o.birakilan = null; this.ses?.silgiBitti?.(); this.sesS = this.sesli = this.kBas = false; this.imlec.bas = false; this.izler = []; this.olumler = []; this.haritaZ = []; this.hrt = null; this.renkler = new Set(); this.renk = 0; this._olukRenk(false); this.topla = null; this.akan = null;   // havadaki parça yeni oyuna sayılmasın
    this.tebesir = 1; this.gosterTeb = 1; this.kafalar = []; this.gecen = 0; this.yol = 0; this.bas0 = false; this.adam = new Adam(); this.b.elIz = []; this.yazilar = []; this.acilis = 0; this.kafaDeneme = 0; this.sonuc = null; this.sonucK = null; this.b.elSildi = false; this.b.kalemEl = null; this.bolumAc(0); this.kv = null;
  }
  olay(ad, veri) { this.ses?.olay?.(ad, veri || {}); this.sonOlay = ad; }

  // ---------------------------------------------------------------- bölüm
  bolumAc(i, { gecis = false, hazir = null } = {}) {
    if (this.topla) for (const t of this.topla) if (t.var && t.uc) { this.tebesir = Math.min(1, this.tebesir + this._pay()); if (t.renk) this.renk = t.renk; } this.silgiK = null; this.durak = 0; this.tekme = 0; this.sonCizgi = 0; this.geri = this.onDuvar = false; this.binX = this.ilerX = this.sonIler = undefined;
    this.uc.hazir = false; /* basılı kalan parmak eski dünyanın yerinden yenisine çizgi çekip tebeşiri bitirmesin */ this.kopus = null; this.bol?.kapat?.(); if (i > this.bi && !this.sonuc) this.tebesir = Math.max(this.tebesir, 0.4);   // yeni dünyaya eli boş girilmez
    this.bi = i; const B = this.bol = hazir || this.yap[i](this.o); this.tahtada = B.yuzey === 'tahta'; this.d = new Dunya2B(); this.zid = this.d.zeminKoy(B.zemin, { silinir: !!B.silinirZemin }); this.g = new Govde(this.d, B.basla); this.enX = B.basla.X; if (!B.kendiFizik) (this.haritaZ ||= [])[i] = { Z: B.zemin, a: B.basla.X - 0.6, c: B.bitis }; this.cizgiler = new Map(); this.aktif = null; this.gidis = null;
    this.kX = B.basla.X; this.kY = B.basla.Y; this.kH = 0; this.cp = B.basla; this.silgiD = null; this.topla = (B.tebesirler || []).map(t => ({ ...t, var: true }));
    this.w.ac(...(B.moduller || (B.uzay ? ['gok', 'sinif', 'tahta', 'tebesir', 'bogaz', 'galaksi'] : B.ad === 'son' ? ['gok', 'sinif', 'tahta', 'tebesir', 'galaksi'] : ['gok', 'sinif', 'tahta', 'tebesir', 'sokak', 'bogaz'])));
    if (this.tahtada) { this.c3?.gorunur?.(true); const E = this.b.elIz; for (const z of B.zemin) E.push(this._zeminIz(z)); if (B.baslik) this.yaz(B.baslik.metin, { ...B.baslik, sure: 0 }); }
    B.kur?.(this); this.c3?.gorunur?.(!B.uzay); this.b.silgiEl = null; this.zk = 1; this.ses?.zamanOlcek?.(1); this.ses?.kay?.(0); this.adamGizli = false; this.tehlike = -1e9; if (this.c3) this.c3.zeminVer?.(this.tahtada ? null : X => this._zeminY(X)); this.asama = this.adam.kafaVar ? 'oyna' : 'kafa'; this.kafaV = []; this.kafaE = []; this.kafaA = null; this.ucanKafa = null; this.asT = 0; if (this.c3) { this.c3.temizle?.(); this.c3.renkVer?.(this.tahtada || B.kendiFizik ? 0 : this.renk); } this._olukRenk(B.ad === 'son' || B.ad === 'kayip');
    if (!gecis) B.basladi?.(this); this.ses?.ortam?.(B.ortam || B.ad, 1.5); this.ses?.muzik?.(B.muzik === undefined ? B.ad : B.muzik, { guc: B.muzikGuc ?? 0.8, sn: 2 }); this.ses?.gerilim?.(0);
  }
  _zeminIz(z) { const h = this.bol.hat, v = V(); return { tur: 'ciz', T: 0, bitti: true, kal: 0.0128, n: z.map(([X, Y], i) => { h.yer(X, Y, v); return [v.x, v.y, 0.72 + 0.16 * Math.sin(i * 0.9 + z[0][0])]; }) }; }
  /** Tahtaya el yazısı; sure 0 ise hemen, yoksa akarak yazılır */
  yaz(metin, { x, y, boy = 0.1, kalin = 0.010, sure = 0, hizala = 'sol', tohum = 5, titreme = 0.9, bekle = 0, silik = 1 } = {}) {
    const z = diz(metin, { x, y, boy, hizala, sure: sure || 1, tohum, titreme }), Y = { z, T0: this.ta + bekle, sure, e: [], bitti: false, silik }; for (const v of z.vurus) { const e = { tur: 'ciz', T: 0, bitti: false, kal: kalin, n: [], v, i: 0 }; Y.e.push(e); } this.yazilar.push(Y); this._yaziAkit(Y); return Y;
  }
  _yaziAkit(Y) { if (Y.bitti) return; const t = Y.sure ? this.ta - Y.T0 : 1e9; let hepsi = true, ciziyor = false; for (const e of Y.e) { const v = e.v, n = v.x.length; if (e.i === 0 && v.t[0] <= t) this.b.elIz.push(e); while (e.i < n && v.t[e.i] <= t) { e.n.push([v.x[e.i], v.y[e.i], (kis((v.p[e.i] - 0.62) / 0.36, 0, 1.05) + 1.722) * Y.silik - 1.722]); e.i++; ciziyor = true; } if (e.i >= n) e.bitti = true; else hepsi = false; } if (hepsi) Y.bitti = true; if (ciziyor && Y.sure) this.ses?.olay?.('yazi', { x: 0 }); }

  // ---------------------------------------------------------------- imleç
  /** parmak: dokunuşla geliyor; tebeşirin ucu parmağın üstünde durur (silgi parmağın altında kalır) */
  imlecGit(u, v, parmak = false) { const m = this.imlec; m.hu = u; m.hv = v; m.parmak = parmak; m.u = u; m.v = parmak && this.parmakUstte?.() !== false && this.asama !== 'kafa' && !this.bol.silgiElde && !this.sonucK ? v - this._parmakPay(v) : v; m.var = true; m.son = this.ta; }
  basla_(u, v, dokun = false, parmak = false) { this.ses?.uyandir?.(); const m = this.imlec; m.dokun = dokun; this.imlecGit(u, v, parmak); this.uc.hazir = false; m.bas = true; m.yeni = true; m.gir = parmak ? 1 : 0; m.girSn = this.bas0 ? 0.13 : 0.30; }
  /** parmakPay (ekran boyunun payı, baslat.js) kadar yukarı; kenarlarda erir: uç ekrandan çıkmaz, en alta da ulaşır */
  _parmakPay(v) { const o = this.parmakPay || 0; return o > 0 ? o * kis(Math.min(v, 1 - v) / (2 * o), 0, 1) : 0; }
  birak_() { this.imlec.bas = false; }
  /** İmlecin oyun düzlemindeki yeri (son çizilen kameraya göre) */
  _yer() { const m = this.imlec, kam = this.w.kam; this.nd.set(m.u * 2 - 1, 1 - m.v * 2); this.isin.setFromCamera(this.nd, kam); return this.bol.hat.isin(this.isin.ray, this.kX); }
  _imlec(dt) {
    const m = this.imlec, q = this._yer(), c = this.uc; if (!q) { if (!m.bas && (this.aktif || this.kafaA)) this._cizBitir(); return; } const u = this.bol.hat.u;
    if (!c.hazir) { c.X = q[0]; c.Y = q[1]; c.hazir = true; c.hiz = 0; }
    const px = c.X, py = c.Y, k = 1 - Math.exp(-dt * (m.bas ? 34 : 20)); c.X += (q[0] - c.X) * k; c.Y += (q[1] - c.Y) * k; const dx = c.X - px, dy = c.Y - py; c.hiz = kar(c.hiz, Math.hypot(dx, dy) / Math.max(dt, 1e-3), 1 - 0.6 ** (dt * 60)); c.hX = dx / Math.max(dt, 1e-3);
    c.gX = c.gY = 0; if (m.gir > 0) { m.gir = Math.max(0, m.gir - dt / m.girSn); this.nd.set(m.hu * 2 - 1, 1 - m.hv * 2); this.isin.setFromCamera(this.nd, this.w.kam); const f = this.bol.hat.isin(this.isin.ray, this.kX), e = m.gir * m.gir * (3 - 2 * m.gir); if (f) { c.gX = (f[0] - q[0]) * e; c.gY = (f[1] - q[1]) * e; } }   // dokununca tebeşir parmağın altından süzülüp yerine çıkar; çizgi kaymaz
    const p = kis(1.05 - c.hiz * u * (0.2 / u) * 0.16, 0.45, 1); this.ucP = p;
    if (m.bas && m.yeni && this.asama === 'kafa' && (this.kadBek = (this.kadBek || 0) + dt) < 0.9 && !this._kadrajda()) { /* kamera adama yetişsin, çizgi o an başlar */ } else if (m.bas && m.yeni) { m.yeni = false; this.kadBek = 0; this._cizBasla(p); } else if (m.bas) { if (!this.aktif && !this.kafaA && this.asama === 'oyna' && (!this.durUc || Math.hypot(c.X - this.durUc[0], c.Y - this.durUc[1]) > 0.4) && c.hiz > 2) { this.durUc = null; this._cizBasla(p); } else this._cizUzat(p); } else if (this.aktif || this.kafaA) this._cizBitir();
    const cizi = m.bas && (this.aktif || this.kafaA); if (cizi) this.ses?.ciz?.({ hiz: c.hiz / 13, basinc: p, x: m.u * 2 - 1, yuzey: this.bol.yuzeySes || (this.tahtada ? 'tahta' : 'hava') }); else if (this.sesli) this.ses?.cizBitti?.(); this.sesli = cizi;
  }
  _cizBasla(p) {
    const c = this.uc;
    if (this.asama === 'kafa' || (this.asama === 'uyan' && this.asT < 0.0)) { const v = { x: [c.X], y: [c.Y], p: [p] }; this.kafaV.push(v); this.kafaA = v; if (this.tahtada) { const e = this._tahtaIz(0.0098); this.kafaE.push(e); this._iziEkle(e, c.X, c.Y, p); } else if (this.c3) { v.id = this.c3.ekle({ hat: this.bol.hat, kalin: 0.05, renk: 0 }); this.c3.uzat(v.id, c.X, c.Y, p); } this.kafaSon = this.ta; return; }
    if (this.asama !== 'oyna' && this.asama !== 'uyan') return; if (this.tebesir <= 0) { this.olay('tik'); return; }
    this._oneriSil(); const id = this.d.baslat(c.X, c.Y, p, this.imlec.parmak ? { miknatis: 0.85 } : undefined), L = this.aktif = { id, n: 0, uz: 0, e: null, c3: null }; if (!this.tahtada) L.c3 = this._havaCizgi(); this.cizgiler.set(id, L); this._esitle(L); this.bol.cizgiBasladi?.(L, this);
  }
  _havaCizgi() { return this.c3?.ekle({ hat: this.bol.hat, kalin: this._kalin() }) || 0; }
  /** Renkli çizgi köprünün beyaz örgüsünden taşsın diye Boğaz'da biraz kalındır */
  _kalin() { return this.bol.kalin || (this.renk && this.bol.ad === 'bogaz' ? 0.088 : 0.060); }
  _tahtaIz(kal) { const e = { tur: 'ciz', T: 0, bitti: false, kal, n: [] }; this.b.elIz.push(e); return e; }
  _iziEkle(e, X, Y, p) { const v = this._v ||= V(); this.bol.hat.yer(X, Y, v); e.n.push([v.x, v.y, p]); }
  _esitle(L) { // fizikteki noktalar çizime geçer
    const N = this.d.noktalar(L.id); if (!N) return; const kx = this.tahtada ? this.bol.cerceveX ?? 1e9 : -1e9;
    for (; L.n < N.n; L.n++) { const i = L.n, p = N.p ? N.p[i] : 0.8, X = N.x[i], Y = N.y[i]; if (this.tahtada && X <= kx) { if (!L.e) { if (L.c3) { this.c3?.uzat(L.c3, X, Y, p); this.c3?.bitir(L.c3); L.c3 = null; } L.e = this._tahtaIz(0.0125); } this._iziEkle(L.e, X, Y, p); } else { if (!L.c3) { L.c3 = this._havaCizgi(); if (L.e && i) this.c3?.uzat(L.c3, N.x[i - 1], N.y[i - 1], p); if (L.e) { this._iziEkle(L.e, X, Y, p); L.e.bitti = true; L.e = null; } } this.c3?.uzat(L.c3, X, Y, p); } }
  }
  _cizUzat(p) {
    const c = this.uc; if (this.kafaA) { const v = this.kafaA, n = v.x.length; if (Math.hypot(c.X - v.x[n - 1], c.Y - v.y[n - 1]) > 0.014) { v.x.push(c.X); v.y.push(c.Y); v.p.push(p); if (this.tahtada) this._iziEkle(this.kafaE[this.kafaE.length - 1], c.X, c.Y, p); else if (v.id !== undefined) this.c3?.uzat(v.id, c.X, c.Y, p); } if (!this.kafaA.dur || Math.hypot(c.X - v.dur[0], c.Y - v.dur[1]) > 0.13) { v.dur = [c.X, c.Y]; this.kafaSon = this.ta; } if (n > 900) this._cizBitir(); return; }
    const L = this.aktif; if (!L) return; const D = L.dur; if (!D || Math.hypot(c.X - D[0], c.Y - D[1]) > 0.28) L.dur = [c.X, c.Y, this.ta]; else if (this.ta - D[2] > 1.3 && L.n > 6) { this.durUc = [c.X, c.Y]; this._cizBitir(); return; }   // düğme basılı ama el duruyor: titreme tebeşir yemesin, el kımıldayınca yeni çizgi
    this.d.uzat(L.id, c.X, c.Y, p); this._esitle(L); const uz = this.d.uzunluk(L.id), h = Math.max(0, uz - L.uz); L.uz = uz; this.yol += h * this.bol.hat.u; this.tebesir -= h / (AYAR.kapasite * (this.bol.bereket || 1)); this.bol.cizgiUzadi?.(L, this);
    if (this.tebesir <= 0) { this.tebesir = 0; this.olay('tebesir_kirildi'); this._cizBitir(); this.imlec.bas = false; }
  }
  _cizBitir() {
    if (this.kafaA) { if (this.tahtada) this.kafaE[this.kafaE.length - 1].bitti = true; else if (this.kafaA.id !== undefined) this.c3?.bitir(this.kafaA.id); this.kafaA = null; this.kafaSon = this.ta; return; }
    const L = this.aktif; if (!L) return; const n0 = L.n, r = this.d.bitir(L.id), kay = r && r.ilk < n0; if (kay && L.c3 && !L.e && !this.tahtada) { this.c3?.sil(L.c3, { toz: false }); L.c3 = this.c3?.ekle({ hat: this.bol.hat, kalin: this._kalin(), tozsuz: true }); L.n = 0; } else if (kay && L.e) { const N = this.d.noktalar(L.id); L.n = Math.max(0, N.n - 1); } this._esitle(L); if (L.e) L.e.bitti = true; if (L.c3) this.c3?.bitir(L.c3); { const N = this.d.noktalar(L.id); if (N && this.bol.ad !== 'bogaz') this.c3?.silkele?.(N.x, N.y, N.n, this.bol.hat, L.c3 || 0); } L.bitti = true; this._hatirla(L); this.bol.cizgiBitti?.(L, this); this.aktif = null;
  }

  /** Uzun süre ilerleyemeyene yazısız yardım: tebeşir tozundan kesik bir çizgi yolun geçebileceği yeri gösterir, dağılır */
  _oneri(dt) {
    const g = this.g, b = this.ileri, H = this.onr ||= { t: 0, n: 0, d: null, ids: [], y: null, i: 0, s: 0 }, yeni = H.d !== this.d, dur = this.asama === 'oyna' && g.yerde && Math.abs(g.v) < 0.3 && !this.aktif && !!b && b.tur !== 'acik' && this.tebesir > 0;
    if (yeni || H.n !== this.d.sayac || !dur) { if (H.y) this._oneriSil(yeni); H.t = yeni ? 0 : H.n !== this.d.sayac ? Math.min(H.t, 2.2) : Math.max(0, H.t - 2 * dt); H.n = this.d.sayac; H.d = this.d; if (!dur) return; }
    const esik = this.bi === 0 && !this.izler?.length ? 1.4 : 5.5;   // ilk boşluk: ne yapılacağı hemen görünsün
    H.t += dt; if (!H.y) { if (H.t > esik) { H.y = oneriYol(this); H.i = 0; H.s = 0; if (H.y) { this.adam.jest?.('isaret'); this.ses?.olay?.('yazi', { x: 0.2, siddet: 0.4 }); } else H.t = 0; } return; }
    H.s += dt; const n = Math.ceil(H.y.length / 6); for (; H.i < n && H.s > H.i * 0.075; H.i++) { const id = this.c3?.ekle({ hat: this.bol.hat, kalin: 0.052, tozsuz: true, renk: 0, belirgin: true }); if (!id) continue; for (let j = H.i * 6; j < Math.min(H.y.length, H.i * 6 + 4); j++) this.c3.uzat(id, H.y[j][0], H.y[j][1], 0.7); this.c3.bitir(id); H.ids.push(id); }
    if (H.s > n * 0.075 + 1.5) { this._oneriSil(); H.t = esik - 1.9; }
  }
  _oneriSil(hemen = false) { const H = this.onr; if (!H) return; if (!hemen) for (const id of H.ids) this.c3?.sil(id, { toz: true }); H.ids.length = 0; H.y = null; }
  /** Çizilen her çizgi sonuç tahtasındaki yol haritası için saklanır */
  _hatirla(L) { const N = this.d.noktalar(L.id); if (!N || N.n < 2) return; const x = [], y = []; let sx = 1e9, sy = 0; for (let i = 0; i < N.n; i++) if (i === N.n - 1 || Math.hypot(N.x[i] - sx, N.y[i] - sy) > 0.16) { sx = N.x[i]; sy = N.y[i]; x.push(sx); y.push(sy); } (this.izler ||= []).push({ b: this.bi, x, y }); }
  // ---------------------------------------------------------------- kafa
  _kafaBak(dt) {
    if (!this.kafaV.length || this.ta - this.kafaSon < (this.kafaA ? 1.1 : this._yuzeGider() ? 1.15 : 0.62)) return;
    let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9, uz = 0;
    for (const v of this.kafaV) for (let i = 0; i < v.x.length; i++) { x0 = Math.min(x0, v.x[i]); x1 = Math.max(x1, v.x[i]); y0 = Math.min(y0, v.y[i]); y1 = Math.max(y1, v.y[i]); if (i) uz += Math.hypot(v.x[i] - v.x[i - 1], v.y[i] - v.y[i - 1]); }
    if (uz < 0.22 && this.kafaA) { this.kafaSon = this.ta; return; } if (this.kafaA) this._cizBitir();   // basıp düşünen beklenir; parmağını kaldırmayı unuttuysa da kafa tamamdır
    if (uz < 0.22) { this._kafaIzSil(); this.kafaV = []; return; }                                            // nokta: sayma
    const [bx, by] = this.adam.boyun(), cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, uzak = Math.hypot(cx - bx, cy - (by + 0.17));
    if (uzak > 1.7 && this.kafaDeneme < 1) { this.kafaDeneme++; this.kafaV = []; this.kafaE = []; this.adam.jest?.('hayir'); this.olay('saskin'); return; }     // uzağa çizdi: karalama tahtada kalır, adam boynunu gösterir
    const yakin = uzak < 0.42, rel = this.kafaV.map(v => ({ x: v.x.map(a => a - (yakin ? bx : cx)), y: v.y.map(a => a - (yakin ? by : cy - 0.17)), p: v.p }));
    this._kafaIzSil(); this.kafaV = []; this.kafaDeneme = 0; if (yakin) this._kafaTak(rel); else this.ucanKafa = { rel, x: cx, y: cy - 0.17, t: 0 };
  }
  /** Tebeşir hala kafanın içinde dolaşıyor: göz çizmeye hazırlanıyor olabilir, acele etme */
  _yuzeGider() { const [bx, by] = this.adam.boyun(), c = this.uc; return Math.hypot(c.X - bx, c.Y - by - 0.17) < 0.30 && c.hiz > 0.25; }
  _kafaIzSil() {
    if (this.tahtada) { let k = [1e9, 1e9, -1e9, -1e9]; for (const e of this.kafaE) { e.bitti = true; for (const p of e.n) { k[0] = Math.min(k[0], p[0]); k[1] = Math.min(k[1], p[1]); k[2] = Math.max(k[2], p[0]); k[3] = Math.max(k[3], p[1]); } } if (k[2] > k[0]) this.b.elIz.push({ tur: 'bosluk', kutu: [k[0] - 0.012, k[1] - 0.02, k[2] + 0.012, k[3] + 0.012], n: [], bitti: true }); }
    else for (const v of this.kafaV) if (v.id !== undefined) this.c3?.sil(v.id, { toz: false }); this.kafaE = [];
  }
  _kafaTak(rel) {
    this.adam.kafaKoy(rel); this.kafalar.push(rel); this.tebesir = Math.max(0.02, this.tebesir - AYAR.kafaBedeli / AYAR.kapasite); this.olay('kafa_kondu'); this.asama = 'uyan'; this.asT = 0; { const ilk = !this.bas0 && this.bol.uyanIlk; this.adam.jest?.(ilk ? 'dogus' : 'uyan', ilk ? 0 : 2.3); this.ilkUyan = ilk || 0; const [bx, by] = this.adam.boyun(); this.c3?.toz?.(bx, by + 0.17, this.bol.hat, { n: 60, vx: 0, vy: 0.25, dagit: 0.45, yay: 0.2, bulut: 0.1 }); } this.ses?.olay?.('uyan', {});
    if (!this.bas0) { this.bas0 = true; this.bol.ilkKafa?.(this); }
  }

  // ---------------------------------------------------------------- hayat
  oldur(sebep = 'dus') {
    if (this.bol.kendiFizik) { if (this.sonuc !== 'yokmus') { this.sonuc = 'yokmus'; this.olay('kaybetti'); } return; }
    if (this.asama !== 'oyna' && this.asama !== 'uyan') return; this.asama = 'dustu'; this.asT = 0; this.cp = this._durakBul(); this.sebep = sebep; (this.olumler ||= []).push([this.bi, this.g.X, this.sonX && sebep === 'dus' ? this.sonX : this.g.X]); if (sebep === 'dus') this.ders = { d: this.d, X: this.sonX, hop: this.g.hop }; if (this.aktif) this._cizBitir(); this.imlec.bas = false; this.kafaA = null;
    this.olay(sebep === 'dus' ? 'dus' : 'toz_oldu', {}); const g = this.g; this.c3?.toz?.(g.X, g.Y + 0.5, this.bol.hat, { n: 420, vx: g.vx * 0.4, vy: Math.max(0.5, g.vy * 0.2) }); this.bol.oldu?.(sebep, this); this.adamGizli = true;
  }
  /** Düşünce dönülecek güvenli yer. Düştüğü an belli olur: kamera bölümün başına savrulup geri gelmesin */
  _durakBul(D = this.bol.duraklar || [this.bol.basla]) { let cp = D[0]; for (const c of D) if (c.X <= this.enX + 0.5) cp = c; return cp; }
  _yenidenDog() {
    const B = this.bol, D = B.duraklar || [B.basla]; if (this.tebesir <= 0.03) { this._kaybet(); return; }
    const cp = this.cp = this._durakBul(D); this.g = new Govde(this.d, { X: cp.X, Y: cp.Y + 0.02 }); this.adam.kafasizYap(); this.adamGizli = false; this.geri = false; this.asama = 'kafa'; this.asT = 0; this.kafaV = []; this.kafaE = []; this.olay('saskin');
    if (this.silgiD) { const D = this.silgiD, X = Math.min(D.X, cp.X - 5.5); D.kay = D.X - X; D.X = X; if (D.e && D.kay > 0.03) { D.e.bitti = true; D.e = null; } this._zeminYenile(cp.X - 1.6); } B.yenidenDogdu?.(cp, this);
  }
  _zeminYenile(X0) { // silginin yediği zemin geri çizilir
    const B = this.bol; for (const z of B.zemin) { const s = z.filter(p => p[0] >= X0); if (s.length < 2) continue; const orta = s[s.length >> 1]; if (this.d.destek(s[0][0] + 0.02, s[0][1] - 0.3, s[0][1] + 0.3) && this.d.destek(orta[0], orta[1] - 0.3, orta[1] + 0.3)) continue; this.d.zeminKoy([s], { silinir: true }); if (this.tahtada) { const z = this._zeminIz(s), e = { ...z, n: [], bitti: false }; this.b.elIz.push(e); (this.akan ||= []).push({ e, n: z.n, i: 0 }); } } }
  _kaybet() { this.asama = 'bitti'; this.asT = 0; this.sonuc = 'yokmus'; this.olay('kaybetti'); this.bol.kaybetti?.(this); this.solGit ||= () => this._kayipTahta(); }

  // ---------------------------------------------------------------- silgi (tahta bölümü)
  _silgi(dt) {
    const S = this.bol.silgi; if (!S) { if (!this.silgiK) this.b.silgiEl = null; return; } const h = this.bol.hat, g = this.g; let D = this.silgiD;
    if (!D) { if (this.asama === 'oyna' && g.X > S.uyanX) { D = this.silgiD = { X: Math.max(S.bas, g.X - (S.geri ?? 6)), faz: 0, t: 0, e: null, uc: 0 }; this.olay('silgi_geliyor'); this.adam.jest?.('panik'); this.ses?.gerilim?.(0.15); } else { this.b.silgiEl = null; return; } }
    D.t += dt; const E0 = 1.15; const q = this._q ||= new THREE.Quaternion(), e = this._e ||= new THREE.Euler(), z = TAHTA.z + SILGI.yuk / 2;
    if (D.t < E0) { const t = yum(0, E0, D.t), v = h.yer(D.X, 0.9, this._sv ||= V()); const p = SILGI_YERI.clone().lerp(V(v.x, v.y, z), t); p.z += 0.24 * Math.sin(Math.PI * t); p.y += 0.40 * Math.sin(Math.PI * t); { const av = h.yer(g.X, g.Y, this._sv3 ||= V()), d = (p.x - av.x) / 0.30, ust = av.y + 0.40 - p.y; if (ust > 0) p.y += ust * Math.exp(-d * d); } e.set(-Math.PI / 2 * (1 - t), 0, 0.56 * t); this.b.silgiEl = { p, q: q.setFromEuler(e).clone(), temas: 0, hiz: 0 }; return; }
    const kovala = this.asama === 'oyna' || this.asama === 'gecis', fark = g.X - D.X, kv = Math.max(0, g.vx || 0), hz = !kovala ? 0 : fark > 4.6 ? Math.max(S.hizCok, kv * 1.12 + 0.5 * (fark - 4.6)) : fark < 2.4 ? S.hiz * 0.72 : Math.max(S.hiz, kv * 0.9); D.hz = kar(D.hz || 0, hz, 1 - Math.exp(-dt * 3)); const W = 2 * Math.PI * 1.65, n = 3, zem = this._zy = kar(this._zy ?? 0.9, kis(g.Y, 0, 2) * 0.7 + 0.95, 1 - Math.exp(-dt * 2));
    if (D.kay) { D.kay *= Math.exp(-dt * 4.5); if (D.kay < 0.03) D.kay = 0; }   // yeniden doğuşta silgi tahtadan kalkıp geriye süzülür, ışınlanmaz
    if (!D.e && !D.kay) { D.e = { tur: 'sil', T: 0, bitti: false, n: [] }; this.b.elIz.push(D.e); this.olay('silgi_kondu', { x: -0.7 }); } const yakin = 0.1 + 0.9 * (1 - kis((fark - 0.8) / 6.5, 0, 1)) ** 1.4; this.ses?.gerilim?.(this.asama === 'oyna' ? yakin : 0); let x = 0, y = 0, a = 0; const v = this._sv ||= V();
    const canli = D.hz > 0.05 && !D.kay; for (let i = 0; i < n; i++) { D.X = Math.min(S.son, D.X + D.hz * dt / n); if (canli) D.faz += W * dt / n * kis(D.hz / S.hiz, 0.4, 1.35); const sF = Math.sin(D.faz), Y = zem + (sF > 0 ? Math.max(2.35, 4.15 - zem) : 2.35) * sF; h.yer(D.X + (D.kay || 0), Y, v); x = v.x; y = kis(v.y, TAHTA.y0 + 0.06, TAHTA.y1 - 0.06); a = 0.30 + 0.26 * Math.cos(D.faz); if (canli) { D.e.n.push([x, y, 0.9, a]); } }
    let kalk = canli ? 0 : 0.012; if (D.kay) { const av = h.yer(g.X, g.Y, this._sv3 ||= V()), d = (x - av.x) / 0.30, ust = av.y + 0.40 - y; kalk += 0.10 * Math.min(1, D.kay / 0.8); if (ust > 0) y += ust * Math.exp(-d * d); }
    D.a = a; e.set(0, 0, a); this.b.silgiEl = { p: V(x, y, z + kalk), q: q.setFromEuler(e).clone(), temas: canli ? 1 : 0, hiz: canli ? 3.2 : 0 }; if (canli) this.ses?.silgi?.({ hiz: Math.abs(Math.cos(D.faz)) * 0.9 + 0.1, x: (x - this.k.h.x) / 1.4, kovala: yakin }); else this.ses?.silgiBitti?.();
    if (canli) this.d.silBolge(-1e9, D.X - 0.10, -1e9, 1e9); this.tehlike = D.X; if (g.X < D.X + 0.42 && this.asama === 'oyna') this.oldur('silgi');
  }

  /** Adam çerçeveden atladı: silgi hızını alamaz, çerçeveye çarpar, sersemler, oluğa düşer. D: bölümdeki silgi, h: tahtanın hattı */
  _silgiKacBasla(D, h, p) { D.e.bitti = true; const e = { tur: 'sil', T: 0, bitti: false, n: [] }; this.b.elIz.push(e); this.silgiK = { faz: 0, t: 0, x: p.x, y: p.y, z: p.z, a: D.a ?? 1.45, vx: Math.max(1.2, (D.hz || 0) * h.u), vy: 0, va: 0, r: 0, hat: h, e, el: { p: V(p.x, p.y, p.z), q: new THREE.Quaternion(), temas: 1, hiz: 3 }, q1: new THREE.Quaternion().setFromEuler(new THREE.Euler(-Math.PI / 2 + 0.05, 0, 0.12)) }; }
  _silgiKac(dt) {
    const K = this.silgiK; if (!K || K.faz === 3) return; const h = K.hat, X = x => (x - h.P[0][0]) / h.u, Y = y => (y - h.P[0][1]) / h.u, xC = TAHTA.x1 - SILGI.boy / 2 - 0.002, z0 = TAHTA.z + SILGI.yuk / 2, dip = SILGI_YERI.y, e = this._e ||= new THREE.Euler(); K.t += dt;
    if (K.faz === 0) { const n = 4; for (let i = 0; i < n; i++) { K.vx = Math.min(6.5, K.vx + 22 * dt / n); K.x = Math.min(xC, K.x + K.vx * dt / n); K.a += (1.5 - K.a) * Math.min(1, dt * 5); K.e.n.push([K.x, K.y, 1, K.a]); }
      if (K.x >= xC) { K.faz = 1; K.t = 0; K.e.bitti = true; const g = kis(K.vx / 4, 0.6, 1); K.vx = -0.62 * g; K.vy = 0.55 * g; K.va = 9 * g; K.el.temas = 0; K.el.hiz = 0; this.olay('silgi_vur', { x: 0.6 }); this.ses?.silgiBitti?.(); this._sars(1, -0.25); this.c3?.toz?.(X(TAHTA.x1 - 0.01), Y(K.y), h, { n: 520, vx: -2.6, vy: 0.5, dagit: 1.9, yay: 0.36, bulut: 0.34 }); } }
    else { const yer = K.faz === 2; if (!yer) { const s = yum(0.10, 0.34, K.t); K.vy -= 7.5 * s * dt; K.vx *= Math.exp(-dt * 3.2); K.vy *= Math.exp(-dt * 1.2); K.va += (-K.va * 5 + 90 * Math.sin(K.t * 26) * (1 - s)) * dt; K.x = kis(K.x + K.vx * dt, 0, xC); K.y += K.vy * dt; K.a += K.va * dt * (1 - s); K.r = kis((K.r) + dt * 4.2 * s, 0, 1);      // sersemler, sonra yer çekimi
        if (K.y <= dip) { K.y = dip; if (K.vy < -0.5) { this.olay('kon', { siddet: kis(-K.vy / 3, 0.3, 0.9), x: 0.6 }); this.c3?.toz?.(X(K.x), Y(dip - 0.015), h, { n: 130, vy: 0.9, dagit: 0.8, yay: 0.35, bulut: 0.35 }); } K.vy *= -0.24; if (Math.abs(K.vy) < 0.12) { K.faz = 2; K.t = 0; } } }
      else { K.r = Math.min(1, K.r + dt * 6); if (K.t > 0.6) K.faz = 3; } }
    K.x = Math.min(K.x, xC - (SILGI.en - SILGI.boy) / 2 * K.r); const w = K.r * K.r * (3 - 2 * K.r), p = K.el.p; p.set(K.x, K.y, kar(z0, SILGI_YERI.z, w) + 0.02 * Math.sin(Math.PI * w)); K.el.q.setFromEuler(e.set(0, 0, K.a)).slerp(K.q1, w); this.b.silgiEl = K.el;
  }
  // ---------------------------------------------------------------- darbe
  /** Kameraya küçük darbe. x, y: -1..1; en çoğu ekran yüksekliğinin yüzde 0,6'sı */
  _sars(x, y) { const S = this.sar ||= { x: 0, y: 0, vx: 0, vy: 0 }; S.vx += 0.26 * x; S.vy += 0.26 * y; }
  _sarsGuncelle(dt) { const S = this.sar; if (!S) return; const h = dt / 3; for (let i = 0; i < 3; i++) { S.vx += (-576 * S.x - 24 * S.vx) * h; S.vy += (-576 * S.y - 24 * S.vy) * h; S.x = kis(S.x + S.vx * h, -0.006, 0.006); S.y = kis(S.y + S.vy * h, -0.006, 0.006); } }
  /** Sert inişte 60 ms'lik duraklama: zaman çarpanı */
  _duraklama(dt) { if (!(this.durak > 0)) return 1; this.durak -= dt; return 0.06; }
  /** Adamın ağırlığı bastığı çizgiyi esnetir */
  _esnet() {
    const c = this.c3; if (!c?.yuk) return; const g = this.g, B = this.bol, t = this.asama === 'oyna' && g.yerde ? g.taban : null, id = t && !t.zemin && !this.tahtada ? this.cizgiler.get(t.id)?.c3 || 0 : 0; if (id) { const zy = this._zeminY(g.X); this.esK = (zy === null ? 1 : yum(0.02, 0.5, g.Y - zy)) * (B.esneme ?? (B.ad === 'bogaz' ? 0.15 : 1)); this.sonCizgi = id; }
    c.yuk(g.X, g.Y, B.hat, id, id ? (g.durum === 'kay' ? 0.062 : 0.05) * this.esK + 1e-5 : 0, id ? this.tekme * this.esK : 0); this.tekme = 0; this.basC = id;
  }
  // ---------------------------------------------------------------- kare
  tik(hamDt) {
    const dt = Math.min(0.05, hamDt); this.ta += dt; this.asT += dt; this._solma(dt); const g = this.g, B = this.bol, m = this.imlec; if (this.kafaV.length && this.asama === 'kafa') { /* kafa çizilirken kamera durur */ } else if (m.var || this.b.kalite < 0.75) this.acilis = Math.min(1, this.acilis + dt / 1.8); else this.acilis = Math.min(1, this.acilis + dt / 4.2);
    for (const Y of this.yazilar) this._yaziAkit(Y); if (this.akan) { let var_ = false; for (const A of this.akan) { A.i += dt * A.n.length / 0.55; while (A.e.n.length < Math.min(A.n.length, A.i)) A.e.n.push(A.n[A.e.n.length]); if (A.e.n.length >= A.n.length) A.e.bitti = true; else var_ = true; } if (!var_) this.akan = null; } this._silgiKac(dt); this.kopus?.guncelle(dt); this._sarsGuncelle(dt);
    if (B.kendiFizik) { this._kendi(dt); return; }
    this._imlec(dt);
    // ağır çekim: havadayken çizene zaman ver
    const havada = this.asama === 'oyna' && g.durum === 'hava' && (g.havaSure ?? 1) > 0.10, hedefZk = Math.min(havada && m.bas ? AYAR.yavas : 1, B.agir?.(this) ?? 1); this.zk += (hedefZk - this.zk) * (1 - Math.exp(-dt * (hedefZk < this.zk ? 14 : 6))); const gdt = dt * this.zk * this._duraklama(dt); this.ses?.zamanOlcek?.(this.zk);
    if (this.asama === 'kafa') { this._kafaBak(dt); if (this.ucanKafa) { const U = this.ucanKafa, [bx, by] = this.adam.boyun(); U.t += dt / 0.34; if (U.t >= 1) { this.ucanKafa = null; this._kafaTak(U.rel); } else { const t = U.t * U.t * (3 - 2 * U.t); U.sx = kar(U.x, bx, t); U.sy = kar(U.y, by, t) + 0.5 * Math.sin(Math.PI * t); } } }
    else if (this.asama === 'uyan') { if (this.asT > (B.uyanSure ?? (this.kafalar.length > 1 ? 0.9 : this.ilkUyan ? (this.aktif ? 1.4 : this.ilkUyan) : 1.7))) { this.asama = 'oyna'; this.asT = 0; } }
    else if (this.asama === 'dustu') { if (this.asT > 0.95) this._yenidenDog(); }
    if (this.asama === 'gecis' && this.gidis) { const G = this.gidis; G.t = Math.min(1, G.t + dt / G.sure); G.r = G.f(G.t); if (this.kopus) this._cikisAni(dt, G); if (G.t >= 1) { this.gidis = null; this.asama = 'oyna'; this.asT = 0; this.kv = null; G.sonra(); if (this.bol.kendiFizik) { this._kendi(dt); return; } this.g.v = this.g.vx = Math.max(this.g.vx || 0, 1.5); this._adam(gdt); this._cizim(dt); this._kamera(dt); return; } }
    if (this.asama === 'oyna') { this.gecen += dt; g.guncelle(gdt, { dip: typeof B.dip === 'function' ? B.dip(g.X) : B.dip, hedefHiz: B.hedefHiz || 2.6, ucus: this._ucus(g, B), tavan: this.ders ? (g.X > this.ders.X - 3.5 ? 2.4 : undefined) : undefined, hopsuz: !!this.ders?.hop && Math.abs(g.X - this.ders.X) < 1, dursun: !!B.dursun?.(g, this) || (this._duvar(g) && !(this.ileriGit > this.ta)) }); if (!(Math.abs(g.X - this.ilerX) < 0.3) || this.cekil || this.geri || this.onDuvar) { this.ilerX = g.X; this.ilerT = this.ta; } if (this.tebesir > 0 || !(g.X < this.sonIler + 0.3 && g.X > this.sonIler - 9)) { this.sonIler = g.X; this.sonIlerT = this.ta; } this._bin(gdt); for (const o of g.olaylar || []) this._govdeOlay(o); this.enX = Math.max(this.enX, g.X); if (g.X > B.bitis && this.asama === 'oyna' && !B.bitisBekle?.(g, this)) this._bitir(); }
    if (this.bol !== B) { this._adam(gdt); this._cizim(dt); this._kamera(dt); return; }                       // bu karede bölüm değişti
    if (this.asama === 'oyna' && this.tebesir <= 0 && !this.aktif && this.ileri && this.ileri.tur !== 'acik' && Math.abs(g.v) < 0.3 && !this.geri) { this.carT = (this.carT || 0) + dt; if (this.carT > 2.4) { this.carT = 0; this._kaybet(); } } else this.carT = 0; if (this.asama === 'oyna' && this.tebesir <= 0 && this.ta - this.sonIlerT > 6 && !this.topla.some(t => t.uc && t.var)) this._kaybet();   // tebeşir yok, yol yok: ne olursa olsun burada biter
    for (const t of this.topla) if (t.var) { if (t.uc) { t.uc = Math.min(1, t.uc + dt / 0.52); if (t.uc >= 1) { t.var = false; this.tebesir = Math.min(1, this.tebesir + this._pay()); this.olay('tik'); if (t.renk) { this.renk = t.renk; this.c3?.renkVer?.(t.renk); } this.c3?.toz?.(this.uc.X + 0.15, this.uc.Y + 0.2, B.hat, { n: t.renk ? 130 : 40, vx: 0, vy: 0.2, dagit: t.renk ? 0.8 : 0.5, yay: 0.08, renk: t.renk || 0 }); } } else if (Math.hypot(g.X - t.X, g.Y + 0.5 - t.Y) < 0.75) { t.uc = 1e-3; this.olay('tebesir_topla'); if (t.renk) { this.renkler.add(t.renk); this.olay('renk'); } this.adam.jest?.('sevin'); this.c3?.toz?.(t.X, t.Y, B.hat, { n: t.renk ? 160 : 90, vx: 0, vy: 0.6, renk: t.renk || 0 }); } }
    B.guncelle?.(gdt, this); this._silgi(gdt);
    if (B.tehlikeX !== undefined && B.tehlikeX > -1e8 && !B.silgi) { if (this.d.silBolge(-1e9, B.tehlikeX, -1e9, 1e9).length) this.c3?.silAralik(null, -1e9, B.tehlikeX); if (g.X < B.tehlikeX + 0.3 && this.asama === 'oyna') this.oldur(B.tehlikeAd || 'silgi'); }
    this._oneri(dt); this._esnet(); this._adam(gdt); this._cizim(dt); this._kamera(dt);
    this.durum = { bolum: B.ad, asama: this.asama, x: +g.X.toFixed(2), y: +g.Y.toFixed(2), hal: g.durum, tebesir: +this.tebesir.toFixed(3), kafa: this.kafalar.length, sure: +this.gecen.toFixed(1), silgi: this.silgiD ? +this.silgiD.X.toFixed(1) : null, uc: [+this.uc.X.toFixed(2), +this.uc.Y.toFixed(2)], iz: this.b.elIz.length };
  }
  _duvar(g) { const b = this.ileri ||= {}; if (!g.yerde) { this.onDuvar = false; return false; } ileriBak(this.d, g.X, g.Y, 4.6, b); const C = this.cekil; if (C) { if (C.d !== this.d || g.X > C.dur + 0.3) this.cekil = null; else { b.tur = 'duvar'; b.X = C.dur + 0.1; b.h = C.h; b.tepe = b.X; this.onDuvar = true; return true; } } this.onDuvar = b.tur === 'duvar' && b.X - g.X < duvarPayi(b.h) + g.v * g.v * 0.05; return this.onDuvar; }
  /** Beklerken çizilen yola biner: üstünden geçiyorsa zıplar, başı geride kaldıysa geri yürür */
  _bin(dt) {
    const g = this.g, b = this.ileri; const onceGeri = this.geri; this.geri = false; if (!(g.X < this.binX + 0.4 && g.X > this.binX - 6)) { this.binX = g.X; this.denendi = new Map(); } if (!g.yerde || !b || this.asama !== 'oyna') { this.binT = 0; return; } if (this._takil(dt, g, b)) return; if (b.tur === 'acik' || Math.abs(g.v) > 0.35) { this.binT = 0; return; } this.binT = (this.binT || 0) + dt; if (this.binT < 0.16) return;
    const q = binis(this.d, g.X, g.Y, b.X, this._bq ||= {}, this.denendi); if (!q) return; const uz = q.X - g.X; if (this.cekil && Math.abs(uz) < 0.2) this.cekil = null;
    if (Math.abs(uz) < 0.16 || (uz > 0 && uz < 0.6 && q.dy > 0.36)) { if (q.dy <= 0.34 && uz <= 0) return; const at = this._hopDene(g, uz, q.dy, q.id); if (!at) { this.denendi.set(q.id, 9); this.binT = 0; return; } g._birak(0, 0); g.vy = at.vy; g.vx = at.vx; g.v = g.vx; g.hop = true; this.binT = 0; this.ses?.adim?.(this.bol.adimSes || 'hava', 0.8); return; }
    if (uz < 0 && g.taban && q.id === g.taban.id) { this.denendi.set(q.id, 9); return; }   // zaten o çizginin üstünde: bir ileri bir geri titremesin
    if (uz < 0) { if (this._geriAdim(dt, g) && !onceGeri) this.denendi.set(q.id, (this.denendi.get(q.id) || 0) + 1); }
    else { this.ileriGit = this.ta + 0.2; }
  }
  /** Kenarda durma hızı. Az önce uçup düştüğü yerde dersini almıştır: aynı kısa çizgi onu ikinci kez öldürmez */
  _ucus(g, B) { if (g.yerde) { this.sonX = g.X; const L = this.ders; if (L && (L.d !== this.d || g.X > L.X + 0.6)) this.ders = null; else if (L && g.X > L.X - 3.5) return 99; } return B.ucusHizi; }
  /** Kendi zıplamasıyla ölmez: atlayışı önce aklında dener; tutmuyorsa null */
  _hopDene(g, uz, dy, id) {
    if (this.ders?.hop && Math.abs(g.X - this.ders.X) < 1) return null;
    for (const ek of [0.22, 0.4, 0.65]) for (const ote of [0.12, 0.3, 0]) { const h = Math.max(0.15, dy + ek), t = Math.sqrt(2 * h / 13) + Math.sqrt(2 * 0.22 / 13), vy = Math.sqrt(2 * 13 * h), vx = Math.max(0.25, uz + ote) / t, s = this._deneG ||= new Govde(this.d, {}); s.d = this.d; s.koy(g.fX, g.zY); s.zY = g.zY; s.ofs = g.ofs; s._birak(0, 0); s.vx = vx; s.vy = vy; s.v = vx; s.hop = true; for (let i = 0; i < 90 && !s.yerde && s.zY > g.Y - 0.7; i++) s.guncelle(1 / 60, { dip: -1e9 }); if (s.yerde && s.taban && (s.taban.id === id || s.fX > g.X + 0.7)) return { vx, vy }; }
    return null;
  }
  /** Toplanan parçanın değeri: tebeşir kısaldıkça her parça daha çok işe yarar */
  _pay() { return (this.bol.parca ?? AYAR.parca) * (1 + 0.9 * (1 - this.tebesir)); }
  _geriAdim(dt, g) { const X = g.fX - 2.5 * dt, y = this.d.destek(X, g.zY - 0.4, g.zY + 0.38); if (!y) return false; const q = g.zY - y.Y; if (Math.abs(q) > 0.12) g.ofs += q; g.fX = X; g.zY = y.Y; g.v = g.vx = 0; return this.geri = true; }
  /** Dibine girip çıkamadığı yerde: birkaç adım geri çekilir, yeni çizgiye yer açar, bekler */
  _takil(dt, g, b) {
    let C = this.cekil; if (!C) { this.takT = (g.durum === 'takildi' && Math.abs(g.v) < 0.1 || this.ta - this.ilerT > 2.5 && g.durum !== 'kenar' && g.durum !== 'dur' || this.onDuvar && Math.abs(g.v) < 0.1 && b.tur === 'duvar' && b.X - g.X < 0.45 * duvarPayi(b.h)) && !this.aktif ? (this.takT || 0) + dt : 0; if (this.takT < 0.8) return false; let h = 0.4; for (let i = 1; i < 14; i++) { const w = this.d.destek(g.X + i * 0.06, g.Y + 0.3, g.Y + 4); if (w && this.d.cizgiler.get(w.id)?.zemin) h = Math.max(h, w.Y - g.Y); } this.takT = 0; C = this.cekil = { d: this.d, dur: g.X, h, X: g.X - Math.min(2.6, duvarPayi(h)), n: this.d.sayac, vardi: false }; }
    if (this.d.sayac !== C.n) { if (this.aktif) return !C.vardi; if (C.son === undefined) C.son = this.ta; if (this.ta - C.son > 0.5 && !binis(this.d, g.X, g.Y, C.dur + 0.1, this._bq ||= {}, this.denendi)) this.cekil = null; return false; }
    if (!C.vardi && (g.fX <= C.X || !this._geriAdim(dt, g))) C.vardi = true; if (b) b.tur = 'duvar'; return true;
  }
  /** Kendi fiziği olan bölüm (uzay, son): imleç bölüme gider, adamın yerini bölüm verir */
  _kendi(dt) {
    const B = this.bol, m = this.imlec, uz = B.uzayPayi?.() || 0, oran = this.oran; this.nd.set(m.u * 2 - 1, 1 - m.v * 2); this.isin.setFromCamera(this.nd, uz > 0.5 ? this.w.uKam : this.w.kam); const q = B.hat.isin(this.isin.ray), c = this.uc;
    if (q) { const px = c.X, py = c.Y; if (!c.hazir || (m.bas && m.yeni)) { c.X = q[0]; c.Y = q[1]; c.hazir = true; } else { const k = 1 - Math.exp(-dt * 34); c.X += (q[0] - c.X) * k; c.Y += (q[1] - c.Y) * k; } c.hiz = kar(c.hiz, Math.hypot(c.X - px, c.Y - py) / Math.max(dt, 1e-3), 1 - 0.6 ** (dt * 60));
      if (m.bas && m.yeni) { m.yeni = false; this.kBas = B.bas(c.X, c.Y, 0.85) !== false; } else if (m.bas || B.silgiElde) { if (B.silgiElde && m.bas && !this.kBas) this.kBas = B.bas(c.X, c.Y, 0.85) !== false; B.surukle(c.X, c.Y, kis(1.05 - c.hiz * 0.03, 0.5, 1)); }; }
    if (!m.bas && this.kBas) { this.kBas = false; B.birak(); } const cizi = m.bas && this.kBas; if (B.silgiElde) { if (cizi && B.el?.bas) this.ses?.silgi?.({ hiz: Math.min(1, B.el.hiz / 3), x: m.u * 2 - 1 }); else if (this.sesli) this.ses?.silgiBitti?.(); } else { if (cizi && (B.kalem?.() ?? 1) > 0) this.ses?.ciz?.({ hiz: c.hiz / 13, basinc: 0.8, x: m.u * 2 - 1, yuzey: 'uzay' }); else if (this.sesli) this.ses?.cizBitti?.(); } this.sesli = cizi;
    if (this.asama === 'oyna') this.gecen += dt; const K = this._KK ||= {}; K.oran = oran; K.ta = this.ta; K.t = this.ta; B.guncelle(dt, K); if (this.bol !== B) return; if (B.kalem) this.tebesir = Math.max(0, B.kalem());
    this.ses?.hareket?.(9); this.adam.guncelle(dt, B.adam); const L = B.adamBuk ? B.adamBuk(this.adam.cizgiler()) : this.adam.cizgiler(); if (B.cizdir) { B.cizdir(L); this.tAdam.gizle(); } else if ((B.adam.gor ?? 1) > 0.05) this.tAdam.ciz(L, B.hat, B.hat.u, B.hat.P[0][0], B.hat.P[0][1], Math.floor(this.ta * 11), false); else this.tAdam.gizle();
    this.c3?.adam?.([], B.hat); this.c3?.tebesir?.(null); this.c3?.guncelle?.(dt, this.w.kam); const cc = B.kamera(K), k = this.k; k.p.copy(cc.p); k.h.copy(cc.h); k.fov = cc.fov; k.a = cc.a || 0; k.odak = cc.odak || 0; k.e = cc.e; k.roll = cc.roll || 0;
    this.durum = { bolum: B.ad, asama: this.asama, evre: B.evre?.(), T: +(B.T?.() || 0).toFixed(1), x: +B.adam.X.toFixed(2), y: +B.adam.Y.toFixed(2), tebesir: +this.tebesir.toFixed(3), kafa: this.kafalar.length, sure: +this.gecen.toFixed(1), sil: B.silinis ? +B.silinis().toFixed(2) : undefined };
    if (B.ad === 'son' && B.S.evre === 'kurtuldu' && B.S.te > 1.3 && !this.hrt && oran >= 1) this.hrt = new Harita(this);   // toz dökülünce tahta oyuncunun bütün çizgilerini hatırlar
    if (this.hrt) { const s = this.hrt.guncelle(dt); if (s && B.S?.indi) { B.adam.bak[0] = (s.x - TAHTA.x0) / 0.2; B.adam.bak[1] = (s.y - TAHTA.y0) / 0.2; } }
    if (this.sonucK) { const s = this._sonucKam(oran), t = oran < 1 ? yum(0.2, 3.2, this.sonucK.t) : yum(0.1, 2.0, this.sonucK.t); if (B.ad !== 'kayip') { k.p.lerp(s.p, t); k.h.lerp(s.h, t); k.odak += (s.odak - k.odak) * t; k.fov += (s.fov - k.fov) * t; } this._sonucSur(dt); }
    else if (this.sonuc === 'yokmus' && B.ad === 'son') { if (!this.solGit && B.S.te > 1.0) this.solGit = () => this._kayipTahta(); }
    else if (B.bittiMi?.()) { if (this.bi + 1 < this.yap.length) { this.kBas = false; this.bolumAc(this.bi + 1); this._kendi(dt); /* adam bu karede de çizilir: sönüp yanmaz */ } else { this.asama = 'bitti'; this.asT = 0; this.sonuc = 'varmis'; this.sonucK = new Sonuc(this, true); this.olay('kazandi'); } }
  }
  _govdeOlay(o) { const y = this.bol.adimSes || (this.tahtada ? 'tahta' : 'hava'); const g = this.g, h = this.bol.hat; if (o.ad === 'adim') { const s = kis((o.hiz || 2) / 5, 0.3, 1); this.ses?.adim?.(y, s); if (this.basC) this.c3?.darbe?.(g.X, g.Y, h, 0.020 * s * (this.esK ?? 1), this.basC); if (g.taban && !g.taban.zemin) this.c3?.toz?.(g.X, g.Y - 0.02, h, { n: 5, vx: 0.2, vy: -0.15, dagit: 0.25, bulut: 0, renk: this.basC ? this.c3.renkAl?.(this.basC) || 0 : 0 }); } else if (o.ad === 'firla') { if (this.sonCizgi) this.c3?.darbe?.(g.X, g.Y, h, 0.035 * (this.esK ?? 1), this.sonCizgi); if ((o.hiz || 0) > 2) this._sars(0, 0.3); } else if (o.ad === 'kon') { this.olay('kon', { siddet: kis((o.hiz || 4) / 10, 0.2, 1) }); const s = kis(((o.hiz || 0) - 0.8) / 7.5, 0, 1), c = g.taban && !g.taban.zemin && !this.tahtada ? this.cizgiler.get(g.taban.id)?.c3 : 0; this.c3?.halka?.(g.X, g.Y, h, 0.15 + 0.85 * s); this._sars(0, -(0.15 + 0.85 * s)); if (c) { this.tekme = 0.7 + 2.4 * s; this.c3?.darbe?.(g.X, g.Y, h, (0.02 + 0.06 * s) * (this.bol.ad === 'bogaz' ? 0.15 : 1), c); } if ((o.hiz || 0) > 6.2) this.durak = 0.06; } else if (o.ad === 'dus') { this._sars(0, -0.9); this.oldur('dus'); } else if (o.ad === 'kenar') { this.ses?.olay?.('kenar', {}); } }
  _adam(dt) {
    const g = this.g, a = this.adam, m = this.imlec, G = this._G ||= {}; G.X = g.X; G.Y = g.Y; G.vx = g.vx; G.vy = g.vy; G.egim = g.egim || 0; G.yon = 1; G.t = this.ta; G.bak = this.bol.bakYeri || [this.uc.X, this.uc.Y]; G.yon = this.geri ? -1 : 1; if (this.geri) { G.vx = -2.5; } G.durum = this.asama === 'oyna' ? (this.geri ? 'kos' : this.onDuvar && Math.abs(g.vx) < 0.4 ? 'takildi' : g.durum) : 'dur'; if (this.asama !== 'oyna') { G.vx = 0; G.vy = 0; } if (this.gidis) { const r = this.gidis.r.adam; G.X = 0; G.Y = 0; G.vx = r.vx; G.vy = r.vy; G.egim = r.egim || 0; G.durum = this.kopus && r.durum === 'kos' ? 'dur' : 'hava'; if (G.durum === 'dur') G.vx = G.vy = 0; G.bak = [3, 0.6]; } G.cirpin = this.gidis && this.kopus ? yum(0.08, 0.26, this.gidis.t) * (1 - yum(0.74, 0.87, this.gidis.t)) : 0; G.zeminY = null; G.ciziyor = !!this.kafaA || this.kafaV.length > 0; G.bas = m.bas && !!(this.aktif || this.kafaA); G.yolCiziyor = !!this.aktif; G.yolGoster = this.bi === 0 && !this.cizgiler.size; a.guncelle(dt, G); this.ses?.kay?.(this.asama === 'oyna' && g.durum === 'kay' ? g.v : 0); this.ses?.hareket?.(this.asama === 'oyna' ? Math.abs(g.v) : 0, this.gidis ? (this.bi === 3 ? 0.36 : this.gidis.sure > 2 ? 2 : 1) : this.asama === 'oyna' && g.durum === 'hava' ? g.havaSure || 0 : 0, kis((g.X - this.bol.basla.X) / (this.bol.bitis - this.bol.basla.X), 0, 1));
  }
  /** Adamın düzlemi: yeri yoldan, yönü kameradan. Yol kıvrılınca adam yandan görünüp incelmesin */
  _yuzHat(h, X0 = this.g.X, K = null) {
    const H = this._yh ||= { u: 1, h: null, cx: 0, rx: 1, rz: 0, tf: 1, boy: 1e6, yer(X, Y, v) { this.h.yer(this.cx, Y, v); const d = (X - this.cx) * this.u; v.x += this.rx * d; v.z += this.rz * d; return v; }, teget(X, v) { return v.set(this.rx, 0, this.rz); }, normal(X, v) { return v.set(-this.rz * this.tf, 0, this.rx * this.tf); } };
    const t = h.teget(X0, this._yt ||= V()), e = this.w.kam.matrixWorld.elements; let x = K ? K.p.z - K.h.z : e[0], z = K ? K.h.x - K.p.x : e[2], l = Math.hypot(x, z) || 1; const c0 = (x * t.x + z * t.z) / l, s = (c0 < 0 ? -1 : 1) / l * 0.88, w = 0.55 + 0.45 * Math.min(1, Math.abs(c0) * 1.6); x = t.x * 0.12 + x * s; z = t.z * 0.12 + z * s; l = Math.hypot(x, z) || 1; H.h = h; H.u = h.u; H.tf = h.taraf ?? 1; H.cx = X0; H.rx = x / l * w; H.rz = z / l * w; H.boy = h.boy; return H;
  }
  _cizim(dt) {
    const B = this.bol, b = this.b, h = B.hat, bol = Math.floor(this.ta * 11), C = this.adamGizli ? [] : this.adam.cizgiler(); let L = C; if (this.ucanKafa && this.ucanKafa.sx !== undefined) { const U = this.ucanKafa; L = [...C, ...U.rel.map(v => ({ x: v.x.map(a => a + U.sx), y: v.y.map(a => a + U.sy), p: v.p, k: 1.05 }))]; }
    if (this.gidis) { this.tAdam.gizle(); this.c3?.adam(L, this._yuzHat(this.gidis.r.hat, 0, this.gidis.r.kam)); b.el = null; b.kalemEl = this._yokKalem ||= { p: V(0, -50, 0), a: V(0, 1, 0), n: V(0, 0, 1), L: 0.01, temas: 0, hiz: 0 }; { const U = this.gidis.r.uc, tb = this.c3?._tb; if (U && this.gidU !== this.gidis) { this.gidU = this.gidis; const f = this.gidO ||= V(); if (tb?.hat) { tb.hat.yer(tb.X, tb.Y, f); f.x -= U.P[0][0]; f.y -= U.P[0][1]; f.z -= U.P[0][2]; } else f.set(0, 0, 0); } if (U) { const w = Math.exp(-this.gidis.t * 18), f = this.gidO; for (const p of U.P) { p[0] += f.x * w; p[1] += f.y * w; p[2] += f.z * w; } } this.c3?.tebesir?.(U ? { X: 0, Y: 0, hat: U, boy: this.gosterTeb, basili: true, hiz: 4 } : null); }   /* elindeki tebeşir çizginin ucuna süzülür */ this.c3?.duvarGolge?.(this.kopus ? 1 - yum(0.45, 0.85, this.gidis.t) : 0); this.c3?.guncelle?.(dt, this.w.kam); return; }
    if (this.tahtada) { const kenar = B.cerceveX ?? 1e9; const kop = L.length && this.g.X > kenar - 0.26 && this.izB !== B ? 0.34 : 0; if (kop) this.izB = B; if (L.length && this.g.X < kenar) this.tAdam.ciz(L, h, h.u, h.P[0][0], h.P[0][1], bol, !this.gidis, kop); else this.tAdam.gizle(); if (this.c3) this.c3.adam(this.g.X >= kenar ? L : [], this._yuzHat(h)); }
    else { this.tAdam.gizle(); this.c3?.adam(L, this._yuzHat(h)); }
    this.gosterTeb += (this.tebesir - this.gosterTeb) * (1 - Math.exp(-dt * 8)); const c = this.uc, m = this.imlec, goster = m.var || this.tahtada;
    if (this.tahtada && B.elTahta !== false) { const v = this._tv ||= V(); if (!m.var || (!m.bas && this.asama === 'kafa' && !this.kafaV.length && !this.ucanKafa && this.ta - m.son > (m.dokun ? 3 : 6))) this._ipucu(v); else h.yer(c.X + (c.gX || 0), c.Y + (c.gY || 0), v); { const w = this.asama === 'uyan' && !m.bas ? 1 : 0; this.kacK = (this.kacK || 0) + (w - (this.kacK || 0)) * (1 - Math.exp(-dt * (m.bas ? 30 : 7))); const f = this.kacK; if (f > 0.002) { const q = f * (1 - yum(0.08, 0.42, Math.abs(v.x - h.P[0][0] - this.g.X * h.u))); v.x += 0.19 * q; v.y += 0.07 * q; } } const E = b.el ||= { x: 0, y: 0, bas: false, silgi: false, aci: 0.2, w: 0, hiz: 0 }; E.x = v.x; E.y = v.y; E.bas = m.bas && !!(this.aktif || this.kafaA) && v.x > TAHTA.x0 && v.x < TAHTA.x1 && v.y > TAHTA.y0 && v.y < TAHTA.y1; E.w += ((goster ? 1 : 0) - E.w) * (1 - Math.exp(-dt * 9)); E.hiz = c.hiz * h.u; E.hizX = c.hX * h.u; b.tebBoy = 0.016 + 0.064 * this.gosterTeb; if (this.c3) this.c3.tebesir?.(null); }
    else { b.el = null; b.kalemEl = b.kalemEl || { p: V(0, -50, 0), a: V(0, 1, 0), n: V(0, 0, 1), L: 0.01, temas: 0, hiz: 0 }; if (goster) this.c3?.tebesir?.({ X: c.X + (c.gX || 0), Y: c.Y + (c.gY || 0), hat: h, boy: this.gosterTeb, basili: m.bas, hiz: c.hiz, renk: this.asama === 'kafa' ? 0 : undefined }); }
    if (this.tahtada) b.kalemEl = null; this.c3?.duvarGolge?.(this.tahtada ? 1 : 0); this.c3?.parcalar?.(this.topla.length ? this.topla : null, h); this.c3?.guncelle?.(dt, this.w.kam);
  }
  /** Kimse dokunmadıysa tebeşir kafanın yerini havada tarif eder */
  _ipucu(v) { const [bx, by] = this.adam.boyun(), t = this.ta % 4.2, a = -Math.PI / 2 + 6.283 * yum(0.9, 2.5, t), r = 0.17, giris = yum(0, 0.9, t), cik = yum(2.9, 4.0, t), X = bx + r * Math.cos(a), Y = by + 0.17 + r * Math.sin(a), c = this.uc; c.X = kar(kar(bx + 1.1, X, giris), bx + 1.1, cik); c.Y = kar(kar(by + 0.5, Y, giris), by + 0.5, cik); c.hiz = 1; c.hX = 0; this.bol.hat.yer(c.X, c.Y, v); }   // adam da ona bakar; fare kımıldayınca tebeşir buradan ele süzülür
  /** Başsız gövde kadrajın ortalarında mı? Değilse kafa çizimi kamerayı bekler */
  _kadrajda() { const [bx, by] = this.adam.boyun(), v = this.bol.hat.yer(bx, by + 0.15, this._kv ||= V()); v.project(this.w.kam); return v.z < 1 && Math.abs(v.x) < 0.64 && Math.abs(v.y) < 0.82; }
  _kamera(dt) {
    if (this.gidis) { const c = this.gidis.r.kam, k = this.k; k.p.copy(c.p); k.h.copy(c.h); k.fov = c.fov; k.a = c.a; k.odak = c.odak; k.e = c.e; k.roll = c.roll || 0; return; }
    if (this.kv && this.asama === 'kafa' && this.kafaV.length) return;   // kafa çizilirken kamera kıpırdamaz: çizilen yuvarlak yamulmasın
    const g = this.g, B = this.bol, K = this._K ||= {}; const hedefX = this.adamGizli ? this.cp.X : g.X, hizH = this.asama === 'oyna' ? g.vx : 0; this.kH += (hizH - this.kH) * (1 - Math.exp(-dt * 2.2)); this.kX += (hedefX - this.kX) * (1 - Math.exp(-dt * (this.asama === 'kafa' ? 7.5 : 4.2))); this.kY += (g.Y - this.kY) * (1 - Math.exp(-dt * 3)); if (this.adamGizli) this.kY += (this.cp.Y - this.kY) * (1 - Math.exp(-dt * 3));
    K.X = this.kX; K.Y = this.kY; K.hiz = this.kH; K.oran = this.w.motor.w / this.w.motor.h; K.t = this.ta; K.acilis = yum(0.12, 1, this.acilis); { const h = this.asama === 'kafa' || (this.asama === 'uyan' && this.asT < (this.ilkUyan ? 2.5 : 0.9)) ? 1 : 0; this.kK = this.kv ? this.kK + (h - this.kK) * (1 - Math.exp(-dt * 2.4)) : h; K.kafa = this.kK; const td = this.silgiD && this.asama !== 'bitti' ? 1 : 0; this.tehK = (this.tehK || 0) + (td - (this.tehK || 0)) * (1 - Math.exp(-dt * 1.9)); K.tehdit = this.tehK; } const c = this.gidis ? this.gidis.kamera(this.gidis.t, K) : B.kamera(K), k = this.k, f = this.kv ? 1 - Math.exp(-dt * (B.kamSert || 7)) : 1; this.kv = true;
    k.p.lerp(c.p, f); k.h.lerp(c.h, f); k.fov += ((c.fov || 34) - k.fov) * f; k.a = c.a ?? 0; k.odak = c.odak || 0; k.e = c.e; k.roll = c.roll || 0;
  }
  _zeminY(X) { let en = null; const gy = this.g.Y + 0.4; for (const z of this.bol.zemin) { if (X < z[0][0] || X > z[z.length - 1][0]) continue; for (let i = 1; i < z.length; i++) if (X <= z[i][0]) { const a = z[i - 1], c = z[i], t = (X - a[0]) / Math.max(1e-6, c[0] - a[0]), Y = a[1] + (c[1] - a[1]) * t; if (Y < gy && (en === null || Y > en)) en = Y; break; } } return en; }
  get oran() { return this.w.motor.w / this.w.motor.h; }
  // ---------------------------------------------------------------- sonuç
  /** Tahtanın oluğundaki renkli tebeşirler; toplanmayanın yerinde toz izi durur */
  _olukRenk(acik) { this.b.moduller?.tebesir?.olukRenk?.(acik ? this.renkler : null, this.oran < 1); }
  /** Kaybedilen oyunun tahtası: temiz tahta, "Bir yokmuş." */
  _kayipTahta() {
    const hat = new Hat([[TAHTA.x0, TAHTA.y0, TAHTA.z + 0.001], [TAHTA.x1, TAHTA.y0, TAHTA.z + 0.001]], { u: 0.20 }), adam = { X: 3, Y: 1, vx: 0, vy: 0, egim: 0, durum: 'dur', yon: 1, bak: [0, 0], gor: 0 }; const bi = this.bi; this.b.elIz = []; this.b.elSildi = false; this.yazilar = [];
    this.bolumAc(bi, { hazir: { ad: 'kayip', ortam: 'sinif', muzik: null, kendiFizik: true, silgiElde: true, hat, zemin: [], basla: { X: 3, Y: 1 }, bitis: Infinity, adam, moduller: ['gok', 'sinif', 'tahta', 'tebesir', 'sokak', 'bogaz'], bas() { }, surukle() { }, birak() { }, guncelle: () => { this.b.kalemEl = this._yokKalem ||= { p: V(0, -50, 0), a: V(0, 1, 0), n: V(0, 0, 1), L: 0.01, temas: 0, hiz: 0 }; }, T: () => 0, evre: () => 'kayip', kamera: k => this._sonucKam(k.oran) } });
    this.asama = 'bitti'; this.sonuc = 'yokmus'; this.sonucK = new Sonuc(this, false); this.kv = null; this.b.kalemEl = this._yokKalem ||= { p: V(0, -50, 0), a: V(0, 1, 0), n: V(0, 0, 1), L: 0.01, temas: 0, hiz: 0 };
  }
  _sonucKam(oran) { const dik = oran < 1, h = dik ? Math.max(1.52, 0.80 / oran) : 2.92 / Math.min(oran, 1.9), d = h / 0.6115, x = dik ? 0.35 : -0.40, y = dik ? 1.515 : 1.49; const c = this._sk ||= { p: V(), h: V(), fov: 34, a: 0.008, odak: d, e: 0.35 }; c.p.set(x + 0.012 * Math.sin(this.ta * 0.31), y + 0.008 * Math.sin(this.ta * 0.43), TAHTA.z + d); c.h.set(x, y, 0); c.odak = d; return c; }
  _sonucSur(dt) { // imleç silgi: sonuç tahtasında
    if (this.sonucK.dik !== this.oran < 1) { this._olukRenk(true); this.b.elIz.length = Math.min(this.b.elIz.length, this.sonucK.iz0); if (this.hrt) { const H = new Set(this.hrt.iz); this.b.elIz = this.b.elIz.filter(e => !H.has(e)); this.hrt = null; } this.yazilar = []; this.sonucK = new Sonuc(this, this.sonucK.kazandi); }   // telefon döndü: yazıları yeni kadraja yeniden yaz
    const B = this.bol, m = this.imlec, E = this.sEl ||= { x: 1, y: 1.1, bas: false, silgi: true, aci: 0.3, w: 0, hiz: 0 }, v = this._sv2 ||= V(); this.nd.set(m.u * 2 - 1, 1 - m.v * 2); this.isin.setFromCamera(this.nd, this.w.kam); const r = this.isin.ray, t = (TAHTA.z - r.origin.z) / r.direction.z; v.copy(r.origin).addScaledVector(r.direction, t);
    const bos = m.dokun && !m.bas && (this.sBos = (this.sBos || 0) + dt) > 0.7; if (!m.dokun || m.bas) this.sBos = 0; if (bos) { const q = this.sonucK.kutular.find(q => q.ad === 'bastan' && q.hazir); if (q) v.set(q.k[2] + 0.055, (q.k[1] + q.k[3]) / 2 + 0.01, v.z); else v.set(E.x, E.y, v.z); }   // parmak kalkınca silgi yazının üstünde kalmaz, kutunun yanında bekler
    const px = E.x, py = E.y, k = 1 - Math.exp(-dt * (m.bas ? 38 : bos ? 5 : 20)); if (m.bas && !E.bas) { m.yeni = false; if (m.dokun) { E.x = v.x; E.y = v.y; } } /* m.yeni'yi _kendi harcamıştır: basışı silginin kendisi bilir */ E.x += (v.x - E.x) * k; E.y += (v.y - E.y) * k; const dx = E.x - px, dy = E.y - py, d = Math.hypot(dx, dy); E.hiz = d / Math.max(dt, 1e-3); E.w += (1 - E.w) * (1 - Math.exp(-dt * 6)); E.bas = m.bas;
    if (d > 1e-4) { let h = Math.atan2(dy, dx) + Math.PI / 2; while (h - E.aci > Math.PI / 2) h -= Math.PI; while (h - E.aci < -Math.PI / 2) h += Math.PI; E.aci += (h - E.aci) * (1 - Math.exp(-d / 0.10)); } this.b.el = E; if (m.bas) this.ses?.silgi?.({ hiz: Math.min(1, E.hiz / 3), x: m.u * 2 - 1 }); else if (this.sesS) this.ses?.silgiBitti?.(); this.sesS = m.bas;
    const A = this.sonucK.kazandi && (B.adam.gor ?? 1) > 0.05 ? B.adam : null, ay = A ? [TAHTA.x0 + A.X * 0.2, TAHTA.y0 + A.Y * 0.2] : null, s = this.sonucK.guncelle(dt, E.x, E.y, m.bas, E.aci, ay);
    if (A) { const uz = Math.hypot(E.x - ay[0], E.y - ay[1] - 0.1); A.bak[0] = (E.x - TAHTA.x0) / 0.2; A.bak[1] = (E.y - TAHTA.y0) / 0.2; if (uz < 0.34 && !bos && this.sonucK.t > 3 && !(this.korkT > this.ta)) { this.korkT = this.ta + 2.2; this.adam.jest?.('hayir'); this.ses?.olay?.('saskin', {}); } }
    if (s === 'adam') { B.adam.gor = 0; this.ses?.olay?.('toz_oldu', {}); const h = new Hat([[ay[0] - 1, ay[1], TAHTA.z + 0.02], [ay[0] + 1, ay[1], TAHTA.z + 0.02]], { u: 0.2 }); this.c3?.toz?.(5, 0.5, h, { n: 500, vx: 0, vy: 0.4, yay: 0.3 }); this.sonucK.sonra(this.sonucK.t + 0.9, () => { if (this.oran < 1) this.sonucK.yaz('Bir yokmuş.', 0.35, 0.915, 0.060, 0.0075, 1.0, { hizala: 'orta' }); else this.sonucK.yaz('Bir yokmuş.', Math.min(ay[0] - 0.05, 0.27), 0.93, 0.075, 0.0085, 1.0); this.ses?.olay?.('kaybetti', {}); }); this.basT = this.ta + 4.2; }
    if (s === 'devam') this.solGit ||= () => this._devam();
    else if (s === 'bastan' || (this.basT && this.ta > this.basT)) { this.basT = 0; this.solGit = () => { this.sonucK = null; this.sonuc = null; this.sEl = null; this.b.el = null; this.sifirla(); this.acilis = 0.4; }; }
  }
  /** Kaybedilen dünyanın başından, yeni bir tebeşirle. Harcanan kafalar, yol ve süre sayılmayı sürdürür */
  _devam() {
    const bi = this.bi, s = {}; for (const k of ['kafalar', 'gecen', 'yol', 'izler', 'olumler', 'haritaZ', 'renkler', 'renk']) s[k] = this[k];
    this.basT = 0; this.sonucK = null; this.sonuc = null; this.sEl = null; this.ucanKafa = null; this.b.el = null; this.sifirla(); Object.assign(this, s); this.yazilar = []; this.bas0 = true; this.acilis = 1;   // ilk dünyanın açılış yazısı başka dünyada akmasın
    if (bi > 3) { this.adam.kafaKoy(s.kafalar[s.kafalar.length - 1]); this.tebesir = 1; } this.bolumAc(bi); this.kv = null;
  }
  /** Tahtadan sınıfa sıçrarken: gövdeden toz savrulur, masaya inince diz kırılır, toz halkası açılır, kalemlik ve çay titrer */
  _cikisAni(dt, G) {
    const c = this.c3, h = this.bol.hat, B = this.bol, r = G.r, X = B.basla.X, Y = B.basla.Y; if (!c) return; B.tepki?.guncelle?.(dt, this);
    if (r.durum !== 'kos') { const L = this.adam.cizgiler(), n = 260 * dt * (1 - yum(0.10, 0.62, G.t)) + 22 * dt; for (let i = Math.floor(n) + (Math.random() < n % 1 ? 1 : 0); i > 0; i--) { const q = L[Math.random() * L.length | 0], j = q ? Math.random() * q.x.length | 0 : 0; if (q) c.toz(q.x[j], q.y[j], r.hat, { n: 1, vx: -0.35, vy: 0.10 * (r.vy || 0) - 0.1, dagit: 0.35, yay: 0.02, bulut: 0.10 }); } return; }
    if (this.kopus.indi) return; this.kopus.indi = true; c.halka(X, Y, h, 0.8); c.toz(X, Y + 0.03, h, { n: 90, vy: 0.5, dagit: 0.8, yay: 0.2, bulut: 0.25 }); this._sars(0, -0.8); this.olay('indi', { siddet: 0.8, x: 0.2 }); B.tepki?.sars?.(1, this);
  }
  _bitir() { const D = this.silgiD, h = this.bol.hat, el = this.b.silgiEl; let K = null; this.kopus = null; if (this.bol.ad === 'tahta' && this.c3?.cz?.dz) { if (this.aktif) this._cizBitir(); K = new Kopus(this.c3, [...this.cizgiler.values()].map(L => L.c3).filter(Boolean), TAHTA.x1 + TAHTA.cerceve); } this._bitir_(); if (K && this.gidis) { K.kur(this.c3, (ad, s) => { if (ad === 'kir') { this.olay('cizgi_kir', { x: -0.1 }); this._sars(0.35, -0.4); } else this.olay('tik', { siddet: 0.7 * s, x: 0.1 }); }); this.kopus = K; } if (D?.e && el && this.gidis) this._silgiKacBasla(D, h, el.p); }
  _bitir_() {
    if (this.bi + 1 >= this.yap.length) { this.asama = 'bitti'; this.sonuc = 'varmis'; this.asT = 0; this.olay('kazandi'); return; }
    const B = this.bol, k = this.k, oran = this.oran, nokta = B.hat.yer(this.g.X, this.g.Y), ilk = { p: k.p.clone(), h: k.h.clone(), fov: k.fov, a: k.a, e: k.e, odak: k.odak }; if (this.aktif) this._cizBitir(); this.imlec.bas = false; this.sesli && this.ses?.cizBitti?.(); this.ses?.silgiBitti?.();
    if (B.cikis) { const N = this.yap[this.bi + 1](this.o), k0 = N.kamera({ X: N.basla.X, Y: N.basla.Y, hiz: 0, oran, t: this.ta, acilis: 1, kafa: 0 }), hedef = { p: k0.p.clone(), h: k0.h.clone(), fov: k0.fov, a: k0.a, e: k0.e, adam: N.hat.yer(N.basla.X, N.basla.Y), u: N.hat.u, T: N.T ? N.T(N.basla.X) : 0 }; this.gidis = { t: 0, sure: B.CIKIS_SN || 2.5, f: t => B.cikis(t, { oran, ilk, nokta, oyun: this }, hedef), sonra: () => { this.bolumAc(this.bi + 1, { hazir: N }); if (B.ad === 'cati') this.olay('gumbur'); } }; B.cikisBasla?.(this); }
    else { this.bolumAc(this.bi + 1, { gecis: true }); const N = this.bol; if (N.giris) this.gidis = { t: 0, sure: N.GIRIS_SN || 1.6, f: t => N.giris(t, nokta, { oran }, ilk), sonra: () => N.basladi?.(this) }; else N.basladi?.(this); }
    if (this.gidis) { this.asama = 'gecis'; this.asT = 0; this.gidis.r = this.gidis.f(0); this.olay(B.ad === 'cati' ? 'kabar' : 'cerceve'); if (B.ad === 'tahta') this.olay('sessizlik', { siddet: 1.4 }); }
  }
  _solma(dt) { const h = this.solGit ? 1 : 0; this.sol = (this.sol || 0) + ((h ? 1.02 : -0.02) - (this.sol || 0)) * (1 - Math.exp(-dt * (h ? 5 : 3.2))); this.sol = kis(this.sol, 0, 1); if (this.solGit && this.sol >= 0.995) { const f = this.solGit; this.solGit = null; f(); } }
  ciz() {
    const S = this.sar, k = this.k; if (!S || Math.abs(S.x) + Math.abs(S.y) < 1e-5) { this._ciz(); return; }
    const px = k.p.x, py = k.p.y, pz = k.p.z, hx = k.h.x, hy = k.h.y, hz = k.h.z, u = 2 * Math.tan((k.fov || 34) * Math.PI / 360) * (k.odak || k.p.distanceTo(k.h)), l = Math.hypot(hx - px, hz - pz) || 1, sx = -(hz - pz) / l * S.x * u, sz = (hx - px) / l * S.x * u, sy = S.y * u;
    k.p.set(px + sx, py + sy, pz + sz); k.h.set(hx + sx, hy + sy, hz + sz); this._ciz(); k.p.set(px, py, pz); k.h.set(hx, hy, hz);   // darbe takip kamerasına karışmaz
  }
  /** Günün saati yola bağlıdır; adam bir adım geri atınca güneş geri doğmasın */
  _isikX() { if (this.asama !== 'oyna' || this._isB !== this.bol) { this._isB = this.bol; return this._isX = this.kX; } return this._isX = Math.max(this._isX, this.kX); }
  _ciz() { const B = this.bol; const bk = this._bk ||= {}; for (const q in bk) delete bk[q]; Object.assign(bk, B.bak?.(this) || null); if (this.sol > 0) { bk.solma = this.sol; bk.solmaRenk = SOLUK; } this.w.kare({ T: this.gidis ? this.gidis.r.T || 0 : B.T ? B.T(this._isikX()) : 0, ta: this.ta, k: this.k, uzay: B.uzayPayi?.(this) || 0, bak: bk, tohum: (this.ta * 60) | 0 }); }
}

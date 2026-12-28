// Oyunun bütün sesi. Malzeme: varlik/oyunses/*.m4a (KAYNAK.md) ve filmden el.m4a, saat.m4a.
// Tebeşir kayıt çalmaz: elin hızı ve basıncı ses iş parçacığında taneli senteze gider (tebesirDsp), döngü yoktur.
//
//   const ses = new OyunSes(); ses.hazirla();                 beklemek şart değil
//   ses.uyandir()                                             ilk dokunuşta (tekrar çağrılabilir); ortam, müzik, gerilim o an doğru yerden başlar
//   ses.ciz({ hiz, basinc, x, yuzey }); ses.cizBitti()        hiz: ekran genişliği/sn, x: -1..1, yuzey: 'tahta'|'hava'|'su'|'uzay'
//   ses.silgi({ hiz, x }); ses.silgiBitti()
//   ses.adim(yuzey, siddet); ses.kay(hiz)                     hiz: adam boyu/sn, 0: dur
//   ses.olay(ad, { x, siddet })                               adlar: aşağıda OLAY; sonuçta true: çaldı
//   ses.ortam('sinif'|'cati'|'bogaz'|'uzay'|'sessiz', sn)
//   ses.muzik('tahta'|'sinif'|'cati'|'bogaz'|'uzay'|'son'|null, { guc: 0..1, sn })   aynı adla yeniden çağrılırsa yalnız gücü değişir
//   ses.gerilim(0..1): keçe hışırtısı, titrek teller ve hızlanan nabız; 0: bir anda kesilir
//   ses.hareket(hız, havada geçen sn, bölümün neresinde 0..1) her kare: adam durunca müzik nefesini tutar, büyük uçuşta yalnız rüzgar kalır, açık havada bölüm ilerledikçe büyür
//   ses.zamanOlcek(k); ses.sus(bool)                          ağır çekim de müziği ve ortamı çeker
//   ses.silgi({ hiz, x, kovala: 0..1 })                       kovala: oyuncunun elindeki değil, peşteki silgi (ayrı ses; tebeşiri bastırmaz)
import { oku } from './veri.js';
import VAR, { BILGI } from '../../varlik/oyunses/liste.js';
import el from '../../varlik/ses/el.m4a';
import saat from '../../varlik/ses/saat.m4a';

const kis = (x, a, b) => x < a ? a : x > b ? b : x, yum = (a, b, x) => { const t = kis((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); }, db = d => 10 ** (d / 20);
const HAM = { ...VAR, el, saat };

// ---- ayarlar (dB) ----
export const DUZEY = { ana: 0, tebesir: 0, efekt: 0, muzik: -1, ortam: 0, gerilim: -14, kece: -3.5, tel: -4, nabiz: -3, ruzgar: -13 };
/** Olay: s dosya, g dB, h hız (perde), o rastgele perde payı, y yankı 0..1, m müziği kısma dB, sus: müzik ve ortam bu kadar sn tam susar, sessizde 0: o sırada hiç çalmaz. l: birden çok katman; b gecikme sn. */
export const OLAY = {
  kafa_kondu: { l: [{ s: 'kafa', g: -5, y: .3 }, { s: 'toz', g: -17, h: 1.3 }] },
  uyan: { s: 'uyan', g: -8, o: .05, y: .3, m: -5 },
  sevin: { s: 'sevin', g: -9, o: .07, y: .3 },
  kenar: { s: 'kenar', g: -10, o: .07, y: .3 },
  saskin: { s: 'saskin', g: -8, o: .06, y: .3 },
  kon: { l: [{ s: 'tik', g: -9, h: .8, o: .1, y: .2 }, { s: 'vur', g: -15, h: 1.5, o: .1 }] },
  dus: { s: 'dus', g: -9, o: .06, y: .4, m: -12 },
  toz_oldu: { l: [{ s: 'toz', g: -3, o: .08, y: .4 }, { s: 'toz', g: -9, h: .55, o: .08, y: .5, b: .07 }], m: -12 },
  tebesir_topla: { s: 'topla', g: -6, y: .4 },
  renk: { l: [{ s: 'topla', g: -12, no: 4, y: .7 }, { s: 'topla', g: -15, no: 5, y: .9, b: .09 }, { s: 'dokunus', g: -14, h: 1.5, y: .8, b: .02 }] },   // renkli tebeşir: küçük ışıltı
  silgi_geliyor: { l: [{ s: 'vin', g: -3, y: .25 }, { s: 'silgi_geliyor', g: -13, y: .2, b: 1.0 }], m: -9 },   // oluktan kalkar, başın üstünden geçer
  silgi_kondu: { l: [{ s: 'pat', g: -2, y: .35 }, { s: 'toz', g: -12, h: .7, y: .3, b: .02 }], m: -9 },
  kabar: { s: 'kabar', g: -15, y: .25 },
  gumbur: { s: 'gumbur', g: -15, y: .5, m: -7 },   // müziğin altında kalır
  goge: { l: [{ s: 'toz', g: -14, h: .7, y: .9 }, { s: 'kabar', g: -20, h: .68, y: .5, b: .1 }, ...[0, 1, 2, 3, 4, 5].map(i => ({ s: 'topla', g: -17 + .7 * i, no: i, h: i < 3 ? .5 : 1, y: 1, b: .25 + .78 * i - .03 * i * i }))] },   // göğe çıkış: perdeler tırmanır, soluk uzaya varınca doruğa ulaşır
  silgi_vur: { s: 'vur', g: -2, o: .05, y: .4, m: -4 },
  cerceve: { s: 'cerceve', g: -5, o: .06, y: .3 },
  cam: { s: 'cam', g: -4, y: .15 },
  vapur: { s: 'vapur', g: -6, y: .3 },
  marti: { s: 'marti', g: -11, o: .08, y: .3 },
  kopru_kuruluyor: { s: 'kopru', g: -5, y: .3 },
  ...Object.fromEntries([0, 1, 2, 3, 4, 5].map(i => ['kopru_' + i, { l: [{ s: 'dokunus', g: -15, h: .8 + .05 * i, o: .04, y: .4, b: .14 }, { s: 'topla', g: -18, no: i, y: .7, b: .18 }] }])), gok_kafa: { l: [{ s: 'toz', g: -15, h: 1.3, y: .8 }, { s: 'topla', g: -15, h: .5, no: 2, y: 1, b: .9 }, { s: 'topla', g: -17, h: .5, no: 4, y: 1, b: 1.3 }] },   // köprünün parçaları; göğe çıkan kafalar
  tebesir_kirildi: { s: 'kirildi', g: -3, o: .05, y: .3, sus: 1.6 },
  delik: { s: 'delik', g: -6, y: .3, m: -6 },
  zil: { s: 'zil', g: -8, y: 0 },
  kazandi: { s: 'kazandi', g: -6, y: .5, m: -8 },
  kaybetti: { s: 'kaybetti', g: -6, y: .6, m: -14 },
  tik: { s: 'tik', g: -10, o: .06, y: .2 },
  // bölümlerin kendi olayları
  firla: { s: 'toz', g: -14, h: .7, o: .1, y: .3 },
  indi: { l: [{ s: 'vur', g: -7, h: .9, y: .4 }, { s: 'toz', g: -9, y: .4 }] },
  cizgi_koptu: { s: 'kirildi', g: -8, h: 1.25, o: .08, y: .6, sessizde: 0 },
  cizgi_kir: { l: [{ s: 'kirildi', g: -4, h: .9, o: .04, y: .35 }, { s: 'tik', g: -10, h: .7, y: .3, b: .03 }, { s: 'toz', g: -13, y: .3, b: .05 }] },   // çerçeveden taşan çizgi kırılır
  cizgi_yutuldu: { s: 'toz', g: -9, h: .45, o: .1, y: .8, sessizde: 0 },
  tutunuyor: { s: 'kenar', g: -9, o: .06, y: .6 },
  tutundu: { l: [{ s: 'dokunus', g: -6, y: .6 }, { s: 'topla', g: -16, h: .5, y: .8, no: 2 }] },
  donus: { s: 'topla', g: -12, h: .5, y: 1, no: 4 },
  yutuldu: { l: [{ s: 'dus', g: -7, y: .9 }, { s: 'vur', g: -6, h: .45, b: .45, y: .8 }], m: -6 },
  silindi: { s: 'toz', g: -15, h: 1.2, o: .15, y: .2, ara: .35 },
  kurtuldu: { l: [{ s: 'dokunus', g: -9, y: .5 }, { s: 'topla', g: -20, y: .8, no: 5, b: .03 }], sus: 2.6 },   // çekim bir anda biter: önce sessizlik, sevinç inişten sonra
};
/** Adım yüzeyleri: çizgi her yerde tebeşirdir, altındaki dünya ona karışır. */
const ADIM = {
  tahta: [{ s: 'tik', g: -17, h: 1.35, o: .16 }], cizgi: [{ s: 'tik', g: -17, h: 1.35, o: .16 }], hava: [{ s: 'tik', g: -17, h: 1.5, o: .16, y: .3 }],
  sinif: [{ s: 'tik', g: -15, h: .95, o: .12, y: .2 }], ahsap: [{ s: 'tik', g: -14, h: .72, o: .12, y: .2 }],
  cati: [{ s: 'kiremit', g: -13, o: .10, y: .2 }, { s: 'tik', g: -22, h: 1.4, o: .15 }],
  bogaz: [{ s: 'vur', g: -9, h: .55, o: .06, y: .6 }, { s: 'damla', g: -20, h: .6, o: .3, y: .5 }],
  uzay: [{ s: 'topla', g: -24, h: .5, o: 0, y: 1 }],
};
Object.assign(ADIM, { kiremit: ADIM.cati, su: ADIM.bogaz, masa: ADIM.ahsap, cerceve: ADIM.ahsap });
const ORTAM = {   // döngüler: [dosya, dB]; ara: arada bir duyulan uzak sesler [olay, en az sn, en çok sn, dB]
  sinif: { d: [['ort_sinif', -1], ['saat', 21]] },
  cati: { d: [['ort_cati', -3]], ara: ['marti', 9, 22, -9] },
  bogaz: { d: [['ort_bogaz', -2]], ara: ['vapur', 24, 48, -11] },
  uzay: { d: [['ort_uzay', -2]] },
  sessiz: { d: [] },
};
const SESSIZ = new Set(['evre', 'bolum_bitti', 'oyun_bitti', 'bosluk', 'adim']), ORTAM_ES = { tahta: 'sinif', son: 'sinif' };
const GIRIS = { cati: 11.15 };                                                                        // parçaya buradan girilir (ölçü başı): bütün çalgılar 11 saniye sonra katılır
const SIRA = ['tahta', 'sinif', 'cati', 'bogaz', 'uzay', 'son'];                                       // müzik önden çözülür: sıradaki
const YUZEY = { tahta: { no: 0, y: .20 }, hava: { no: 1, y: .30 }, su: { no: 2, y: .40 }, uzay: { no: 3, y: .75 } };

/** Tebeşirin sesi. Ses iş parçacığında çalışır; dışarıdan hiçbir şeye dokunmaz (kaynağı metin olarak taşınır).
 *  havuz[0] yavaş sürtme, [1] hızlı karalama, [2] keçe. ayar({ v, p, tur, kip, olcek }): hız, basınç 0..1, yüzey no, kip 0 tebeşir 1 keçe 2 kayma. */
function tebesirDsp(SR) {
  let havuz = null, hv = 0, hp = 0, v = 0, p = 0, tur = 0, kip = 0, olcek = 1, son = 0, sure = .16, z = 0x2545F491;
  const R = () => { z ^= z << 13; z ^= z >>> 17; z ^= z << 5; return (z >>> 0) / 4294967296; };
  const T = Array.from({ length: 6 }, () => ({ b: null, i: 0, d: 1, n: 0, k: 0, w: 0 })), PEN = new Float32Array(1025); for (let i = 0; i < 1025; i++) PEN[i] = .5 - .5 * Math.cos(Math.PI * 2 * i / 1024);
  let yeni = 0, kir = 0, kirH = 1, dar = 0, s1 = 0, s2 = 0, h1 = 0, hx = 0, gf = 2100, gfh = 2100, faz = 0, ga = 0, gah = 0, gk = 0, dal = 0, ses = 0, alt = 0;
  // tınlayan gövdeler: [frekans, sönüm sn, düzey]; tahta paneli, havada ince cam tozu, suda boğuk, uzayda uzun çınlayan
  const G = [[[196, .013, .9], [430, .008, .8], [905, .005, .7], [2650, .0022, .9]], [[2349, .05, .10], [3520, .04, .08], [2650, .0025, .7], [5274, .03, .05]], [[310, .010, .8], [590, .009, .8], [1040, .006, .6], [1700, .003, .5]], [[587, .25, .12], [880, .22, .10], [1480, .18, .07], [147, .12, .3]]]
    .map(l => l.map(([f, s, g]) => { const r = Math.exp(-1 / (s * SR)), w = 2 * Math.PI * f / SR; return { a: 2 * r * Math.cos(w), b: -r * r, g: g * Math.sin(w), x: 0, y: 0 }; }));
  return {
    havuzVer(h) { havuz = h; },
    ayar(o) { hv = o.v; hp = o.p; if (o.tur !== undefined) tur = o.tur; if (o.kip !== undefined) kip = o.kip; if (o.olcek) olcek = o.olcek; if (o.sure) sure = o.sure; son = 0; },
    isle(y, n) {
      if (!havuz) { y.fill(0); return; }
      if ((son += n / SR) > sure) hp = 0;                                                               // kareler durduysa kendiliğinden söner
      if (hp <= 0 && ses < 1e-5 && p < 1e-4) { y.fill(0); v = 0; yeni = 0; return; }
      const av = 1 - Math.exp(-1 / (.009 * SR)), ap = 1 - Math.exp(-1 / ((hp > p ? .004 : .012) * SR)), S = G[tur], kay = kip === 2, kece = kip === 1; let tepe = 0;
      for (let i = 0; i < n; i++) {
        v += (hv - v) * av; p += (hp - p) * ap; const u = v / .8, u1 = u > 1.6 ? 1.6 : u;
        if (--yeni <= 0) {                                                                              // yeni tane
          const g = T.find(q => q.n <= 0), L = Math.floor((.050 + .045 * R()) * SR); yeni = Math.floor(L * (.30 + .08 * R()));
          if (g) { const b = havuz[kece ? 2 : R() < (u - .35) * 1.1 ? 1 : 0]; g.b = b; g.d = (kece ? .75 + .30 * u1 : kay ? .50 + .28 * u1 : .70 + .50 * u1) * (.93 + .14 * R()) * (tur === 3 ? .6 : tur === 2 ? .8 : 1) * olcek; g.n = L; g.w = 1024 / L; g.k = 0; g.i = R() * (b.length - L * g.d * 1.01 - 4); }
        }
        let x = 0; for (let j = 0; j < 6; j++) { const g = T[j]; if (g.n <= 0) continue; const k = g.i | 0, f = g.i - k, b = g.b; x += (b[k] + (b[k + 1] - b[k]) * f) * PEN[g.k | 0]; g.i += g.d; g.k += g.w; g.n--; }
        // kırıntı: yavaşken tek tek duyulan kuru taneler, hızlanınca birleşip hışırtı olur
        let vur = 0; if (!kece && R() < (26 + 620 * u1) * (u > .01 ? 1 : 0) / SR) { vur = (R() < .5 ? -1 : 1) * (.35 + 1.1 * R() * R()); kirH = Math.abs(vur) * 1.5; }
        dar += (kirH - dar) * .012; kirH *= 1 - 1 / ((.0035 + .010 * u1) * SR); const der = kece ? 0 : .80 - .52 * Math.min(1, u1); x *= 1 - der + der * 1.9 * dar;
        // gövde: kırıntılar paneli çınlatır
        let c = 0; const it = vur + x * (kece ? .05 : .03); for (let j = 0; j < 4; j++) { const q = S[j], t = it + q.a * q.x + q.b * q.y; q.y = q.x; q.x = t; c += t * q.g; }
        // gıcır: hızda, basınçta, ara sıra; tutup bırakan ucun ince ıslığı
        if (--gk <= 0) { gk = (.05 + .22 * R()) * SR; const e = !kece && !kay && u > .85 && R() < .30 + .22 * (u - .85); gah = e ? (.35 + .65 * R()) * Math.min(1, (u - .85) * 1.1) * p : 0; if (e) gfh = 1750 + 900 * R() + 260 * u1; }
        ga += (gah - ga) * .0009; gf += (gfh * (tur === 3 ? .5 : 1) - gf) * .0006; let gc = 0; if (ga > 1e-4) { faz += 2 * Math.PI * (gf + 900 * x) / SR; if (faz > 6.2832) faz -= 6.2832; gc = ga * (Math.sin(faz) + .35 * Math.sin(2 * faz + .6) + .12 * Math.sin(3 * faz)) * (.45 + 2.2 * Math.abs(x)); }
        const g = Math.pow(p, .75) * 1.5 * Math.tanh(Math.pow(u, .6) / 1.35) * (kece ? 1 : 1 + .7 * Math.max(0, 1 - u / .5));
        dal += 2 * Math.PI * 5.2 / SR; const fc = (kece ? 900 + 2100 * u1 : kay ? 1300 + 2600 * u1 : tur === 2 ? (900 + 2300 * u1) * (1 + .35 * Math.sin(dal)) : 2500 + 5600 * u1) * olcek, a = 1 - Math.exp(-2 * Math.PI * fc / SR);
        let o = (x * (kece ? 2.2 : 1.25) + gc * .17) * g + c * (kece ? .05 : kay ? .045 : tur === 3 ? .05 : tur === 1 ? .10 : tur === 2 ? .05 : .026) * Math.min(1, g * 2.2);
        s1 += (o - s1) * a; s2 += (s1 - s2) * a; o = .35 * s1 + .65 * s2; if (tur === 1 || tur === 3) { h1 += (o - h1) * .045; o -= h1 * .85; }
        const m = o < 0 ? -o : o; if (m > tepe) tepe = m; y[i] = o;
      }
      ses = tepe;
    },
  };
}

export class OyunSes {
  constructor(mobil=false) {
    this.b = {}; this.isler = {}; this.ist = { ortam: null, ortamSn: 1, muzik: null, guc: 1, gerilim: 0, yagmur: 0, kay: 0 }; this.k = 1; this.sessiz = false; this.son = {}; this.top = { i: 0, t: -9 }; this.cizen = null; this.yol = 0; this.kuyruk = []; this.sayac = {};
    try { this.c = new (globalThis.AudioContext || globalThis.webkitAudioContext)({ sampleRate: 48000, latencyHint: 'interactive' }); } catch (e) { console.warn('ses kapali:', e?.message || e); this.c = null; return; }
    const c = this.c, kazanc = (d, hedef) => { const g = c.createGain(); g.gain.value = d; if (hedef) g.connect(hedef); return g; };
    // ana yol: toplam -> ağır çekim süzgeci -> sınırlayıcı -> yumuşak tavan (üst üste binen efektler kırpılmaz)
    this.ana = kazanc(db(DUZEY.ana)); const f = this.suz = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 20000; f.Q.value = .4;
    const s = c.createDynamicsCompressor(); s.threshold.value = -8; s.knee.value = 6; s.ratio.value = 14; s.attack.value = .002; s.release.value = .16; const tavan = c.createWaveShaper(), eg = new Float32Array(2049); for (let i = 0; i < 2049; i++) { const x = (i / 1024 - 1) * 1.5, m = Math.abs(x); eg[i] = Math.sign(x) * (m < .6 ? m : .6 + .22 * Math.tanh((m - .6) / .22)); } tavan.curve = eg;
    this.ana.connect(f).connect(s).connect(kazanc(db(-2.5) / 1.5)).connect(tavan).connect(c.destination);
    this.anaT = kazanc(db(DUZEY.ana) / 1.5, tavan); this.gT = kazanc(db(DUZEY.tebesir), this.anaT);          // eldeki tebeşir sınırlayıcının 6 ms'lik ön bakışını beklemez
    this.gE = kazanc(db(DUZEY.efekt), this.ana); this.kis_ = kazanc(1, this.ana); this.cek_ = kazanc(1, this.ana); this.sus_ = kazanc(1, this.cek_);          // kis_: olay müziği kısar; sus_: ortam ve müziği susturan "sessizlik"; cek_: uçuşta çekilir
    this.kis_.disconnect(); this.kis_.connect(this.sus_); this.mS = c.createBiquadFilter(); this.mS.type = 'lowpass'; this.mS.frequency.value = 18000; this.mS.Q.value = .3; this.gM = kazanc(db(DUZEY.muzik), this.mS); this.mS.connect(this.kis_); this.gO = kazanc(db(DUZEY.ortam), this.sus_); this.gerO = kazanc(.72, this.cek_); this.gerY = kazanc(0, this.gerO); this.gG = kazanc(0, this.gerY); this.gK = kazanc(0, this.gerY); this.gKs = c.createBiquadFilter(); this.gKs.type = 'peaking'; this.gKs.Q.value = .8; this.gKs.gain.value = 7; this.gKs.frequency.value = 600; this.gKs.connect(this.gK); this.gL = kazanc(0, this.gerY); this.gN = kazanc(1, this.gerY); this.gR = kazanc(0, this.ana);
    // yankı: küçük oda ile geniş açık alan arası; dünya değişince boyu değişir
    this.yk = [this._yanki(mobil ? .12 : .55, .22, .5, 3), this._yanki(mobil ? .32 : 2.6, .75, .32, 9)].map(ir => { const v = c.createConvolver(), g = kazanc(0, this.ana); v.buffer = ir; v.connect(g); return { v, g }; }); this.yG = kazanc(1); this.yk.forEach(q => this.yG.connect(q.v)); this.yk[0].g.gain.value = 1;
    c.onstatechange = () => this._uyandi();
    if (globalThis.addEventListener && !globalThis.document?.getElementById('basla')) { const u = () => this.uyandir(); for (const a of ['pointerdown', 'pointerup', 'touchend', 'keydown', 'click']) addEventListener(a, u, { capture: true, passive: true }); document.addEventListener('visibilitychange', () => { if (!this.uyandiMi) return; document.hidden ? c.suspend() : c.resume(); }); }
  }
  get acik() { return this.c?.state === 'running'; }
  _yanki(sure, ton, g, tohum) {
    const c = this.c, n = Math.floor(sure * c.sampleRate), ir = c.createBuffer(2, n, c.sampleRate); let z = tohum * 7919 + 1; const R = () => { z = Math.imul(z ^ z >>> 15, 0x2c1b3c6d) + 0x9e3779b9 | 0; return ((z ^ z >>> 13) >>> 0) / 2147483648 - 1; };
    for (let k = 0; k < 2; k++) { const x = ir.getChannelData(k); let l = 0, e = 0; for (let i = 0; i < n; i++) { const t = i / n; l += (.12 + .6 * Math.exp(-t * 4)) * (R() - l); x[i] = l * Math.exp(-6.9 * t) * (1 - Math.exp(-i / (c.sampleRate * .008 * (1 + ton * 3)))); e += x[i] * x[i]; } e = g / Math.sqrt(e); for (let i = 0; i < n; i++) x[i] *= e; } return ir;
  }

  // ---- yükleme ----
  _coz(ad) {
    if (this.b[ad] || !this.c) return Promise.resolve(this.b[ad]);
    if (!HAM[ad]) return Promise.resolve(null);
    return this.isler[ad] ||= oku(HAM[ad])
      .then(d => this.c.decodeAudioData(typeof HAM[ad] === 'string' ? d.buffer : d.slice().buffer))
      .then(b => this.b[ad] = b)
      .catch(e => { console.warn('Ses açılamadı', ad, e.message); return null; })
      .finally(() => { delete this.isler[ad]; });
  }
  async hazirla(mobil=false) {
    if (!this.c) return this; if (this._haz) return this._haz;
    return this._haz = (async () => {
      await Promise.all(['el', 'tebesir', 'silgi'].map(a => this._coz(a))); await this._elKur();
      if (mobil) {
        // İlerideki bölüm seslerini aynı anda çözmek mobilde oyunu kilitleyebilir.
        this.tamam = Promise.all(['saat','dokunus','topla','toz'].map(a=>this._coz(a)));
        this._uygula();
        return this;
      }
      const B = BILGI; await Promise.all([...Object.keys(B).filter(a => B[a].tur === 'efekt'), 'saat', 'ort_sinif', 'm_tahta'].map(a => this._coz(a))); this._uygula();
      this.tamam = Promise.all(['gerilim', 'ger_kece', 'ger_tel', 'ruzgar'].map(a => this._coz(a))); return this;
    })();
  }
  async _elKur() {
    const c = this.c, t = this.b.tebesir, k = this.b.silgi; if (!t || !k) return; const P = BILGI.tebesir.parca, d = t.getChannelData(0), al = ([a, b]) => d.slice(Math.floor(a * c.sampleRate), Math.floor(b * c.sampleRate)), havuz = [al(P[0]), al(P[1]), k.getChannelData(0).slice(Math.floor(.3 * c.sampleRate), k.length - Math.floor(.3 * c.sampleRate))];
    let yap = null;
    try { const u = URL.createObjectURL(new Blob([`const dsp=${tebesirDsp.toString()};registerProcessor('tebesir',class extends AudioWorkletProcessor{constructor(){super();this.d=dsp(sampleRate);this.port.onmessage=e=>e.data.havuz?this.d.havuzVer(e.data.havuz):this.d.ayar(e.data)}process(i,o){this.d.isle(o[0][0],o[0][0].length);return true}})`], { type: 'text/javascript' })); await c.audioWorklet.addModule(u); yap = () => { const n = new AudioWorkletNode(c, 'tebesir', { numberOfInputs: 0, outputChannelCount: [1] }); n.port.postMessage({ havuz }); return { n, ayar: o => n.port.postMessage(o) }; }; this.yol_ = 'worklet'; }
    catch (e) { console.warn('ses is parcacigi yok, yedek yol:', e?.message || e); yap = () => { const n = c.createScriptProcessor(512, 0, 1), d = tebesirDsp(c.sampleRate); d.havuzVer(havuz); n.onaudioprocess = q => d.isle(q.outputBuffer.getChannelData(0), 512); return { n, ayar: o => d.ayar(o) }; }; this.yol_ = 'yedek'; }
    const kur = (g, hedef = this.gT) => { const q = yap(), pan = c.createStereoPanner(), G = c.createGain(), y = c.createGain(); G.gain.value = g; y.gain.value = .2; q.n.connect(G).connect(pan).connect(hedef); G.connect(y).connect(this.yG); return { ...q, pan: pan.pan, y: y.gain, yz: '' }; };
    this.uc = kur(db(BILGI.tebesir.g ?? 0)); this.kayU = kur(db((BILGI.tebesir.g ?? 0) - 5)); this.kovU = kur(db((BILGI.tebesir.g ?? 0) - 2), this.gerO);
  }

  // ---- uyanış: istenen durum saklanır, ses açılınca uygulanır ----
  uyandir() { const c = this.c; if (!c || c.state === 'running' || c.state === 'closed') return; try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch { } this.uyandiMi = true; this.uyanT = performance.now(); c.resume().then(() => this._uyandi()).catch(() => { }); }
  _uyandi() { if (!this.acik) return; this.uyandiMi = true; this._uygula(); const t = performance.now(); for (const [z, f] of this.kuyruk.splice(0)) if (t - z < 700) f(); }
  _simdi(f) { if (this.acik) return f(); if (this.kuyruk.length < 6) this.kuyruk.push([performance.now(), f]); else this.kuyruk[5] = [performance.now(), f]; return false; }
  _uygula() { if (!this.acik) return; this._ortam(); this._muzik(); this._gerilim(); this._yagmur(); this._cek(); }

  // ---- tek atımlık sesler ----
  _dilim(ad, no) { const b = this.b[ad], B = BILGI[ad] || {}; if (!b) return null; const n = B.n || 1; if (no === undefined || no === null) { let s = this.sayac[ad] ?? -1, i; do i = Math.floor(Math.random() * n); while (n > 1 && i === s); no = this.sayac[ad] = i; } const d = B.d || b.duration, P = B.pay ?? .05; if (B.tam) return [P, b.duration - P]; no = kis(no, 0, n - 1); (this.bas ||= {}); const a = ad + no; if (this.bas[a] === undefined) { const x = b.getChannelData(0), i0 = Math.max(0, Math.floor((P - .03 + no * d) * b.sampleRate)), i1 = Math.min(x.length, Math.floor((P + (no + (B.n ? .9 : .2)) * d) * b.sampleRate)); let m = 0; for (let i = i0; i < i1; i++) m = Math.max(m, Math.abs(x[i])); let i = i0; while (i < i1 && Math.abs(x[i]) < m * .03) i++; this.bas[a] = Math.max(i0, i - 48) / b.sampleRate; } return [this.bas[a], B.n ? P + (no + 1) * d - this.bas[a] - .005 : b.duration - this.bas[a]]; }
  _cal({ s, g = 0, h = 1, o = 0, y = 0, b: gec = 0, no = null }, { x = 0, k = 1, hedef = this.gE } = {}) {
    if (s === 'tik') { const T = BILGI.tik; return this._cal2('el', T.a + (no ?? (this.tikS = ((this.tikS ?? 0) + 1 + Math.floor(Math.random() * (T.n - 1))) % T.n)) * T.d, T.d - .01, g, h * (1 + o * (Math.random() * 2 - 1)), y, gec, x, k, hedef); }
    if (!this.b[s] && HAM[s]) {
      if (!this.isler[s]) {
        const an=this.c.currentTime;
        this._coz(s).then(b=>{if (b && this.acik && this.c.currentTime-an<.35) this._cal({s,g,h,o,y,b:gec,no},{x,k,hedef});});
      }
      return null;
    }
    const d = this._dilim(s, no); if (!d) return null; return this._cal2(s, d[0], d[1], g + (BILGI[s].g || 0), h * (1 + o * (Math.random() * 2 - 1)), y, gec, x, k, hedef);
  }
  _cal2(ad, a, L, g, h, y, gec, x, k, hedef) {
    const c = this.c, b = this.b[ad]; if (!b) return null; const s = c.createBufferSource(), G = c.createGain(); s.buffer = b; const r = h * (.75 + .25 * this.k); s.playbackRate.value = r; G.gain.value = db(g) * k; s.connect(G);
    if (x && c.createStereoPanner) { const p = c.createStereoPanner(); p.pan.value = kis(x * .7, -.8, .8); G.connect(p).connect(hedef); } else G.connect(hedef); if (y) { const q = c.createGain(); q.gain.value = y; G.connect(q).connect(this.yG); }
    s.start(c.currentTime + gec, a, L); s.g = G; s.son = c.currentTime + gec + L / r; return s;
  }
  _muzikKis(d, sn) { const g = this.kis_.gain, t = this.c.currentTime; g.cancelScheduledValues(t); g.setValueAtTime(g.value, t); g.linearRampToValueAtTime(db(d), t + .08); g.setValueAtTime(db(d), t + .08 + sn); g.linearRampToValueAtTime(1, t + sn + 1.4); }
  olay(ad, { x = 0, siddet = 1 } = {}) {
    if (!this.c || SESSIZ.has(ad)) return false; if (!(Math.abs(x) <= 1.5)) x = 0; if (!Number.isFinite(siddet)) siddet = 1; if (ad === 'yagmur') { if (Math.abs(siddet - this.ist.yagmur) < .02 && siddet) return true; this.ist.yagmur = siddet; if (this.acik) this._yagmur(); return true; }
    return this._simdi(() => {
      const t = this.c.currentTime; if (t - (this.son[ad] ?? -9) < (OLAY[ad]?.ara ?? (ad === 'tik' || ad === 'yazi' ? .03 : .06))) return false; this.son[ad] = t;
      if (ad === 'sessizlik') { this._sus(siddet === 1 ? 2.6 : siddet); return true; }
      if (ad === 'yazi') return this._yazi(x, siddet); const O = OLAY[ad]; if (!O) { console.warn('bilinmeyen ses olayi:', ad); SESSIZ.add(ad); return false; } if (O.sessizde === 0 && t < (this.susT || 0)) return false;
      if (O.sus) this._sus(O.sus);
      const k = kis(siddet, 0, 1.5) ** .8; if (O.m) this._muzikKis(O.m * Math.min(1, siddet), ad === 'kazandi' ? 6 : ad === 'kaybetti' ? 4.5 : ad === 'delik' ? 5 : .5); let no = null;
      if (ad === 'tebesir_topla') { this.top.i = t - this.top.t < 5 ? this.top.i + 1 : 0; this.top.t = t; no = Math.min(this.top.i, BILGI.topla.n - 1); }                       // art arda toplandıkça perde yükselir
      let r = false; for (const q of O.l || [O]) { const s = this._cal({ ...q, no: q.no ?? no }, { x, k }); if (s && s.son > t + 2.4) { this.uzun = (this.uzun || []).filter(z => z.son > t); this.uzun.push(s); } r = !!s || r; } return r;
    });
  }
  /** Gerçek sessizlik: müzik, ortam ve kuyruğu süren uzun sesler L sn susar, sonra yavaşça dolar */
  _sus(L, geri = 1.8) { const g = this.sus_.gain, t = this.c.currentTime; this.susT = t + L; g.cancelScheduledValues(t); g.setValueAtTime(g.value, t); g.linearRampToValueAtTime(0, t + .14); g.setValueAtTime(0, t + .14 + L); g.linearRampToValueAtTime(1, t + .14 + L + geri); for (const s of this.uzun || []) if (s.son > t) s.g.gain.setTargetAtTime(0, t, .10); this.uzun = []; }
  /** Yazı: her çağrı tek vuruş, elin sırasıyla (uzun, kısa, kısa, orta), perdesi ve boyu değişir. Üst üste binmez: sık çağrılınca vuruşlar arka arkaya dizilir, fazlası atlanır */
  _yazi(x, k) {
    if (this.tebesirKapali) return true;
    const c = this.c, t = c.currentTime, bos = this.yazS || 0; if (bos > t + .07) return true; const i = this.yazN = (this.yazN ?? -1) + 1, q = i % 7, r = Math.random, L = [.15, .062, .085, .19, .055, .11, .075][q] * (.8 + .45 * r()), b = Math.max(0, bos - t) + .004 + .022 * r(), hizli = q === 1 || q === 4;
    this.yazP = kis((this.yazP ?? 1) * (.88 + .25 * r()), .74, 1.36); const h = this.yazP * [.92, 1.24, 1.1, .82, 1.32, 1.0, 1.16][q], P = BILGI.tebesir.parca[hizli ? 1 : 0], g = [0, -5, -3, 1, -6, -1.5, -4][q] + 3 * r() - 1.5, pan = kis(x + .30 * (r() - .5), -1, 1);
    const s = this._cal2('tebesir', P[0] + r() * (P[1] - P[0] - .5), L * h + .02, -30, h, .15, b, pan, k, this.gT); if (!s) return false; const G = s.g.gain, v = db((BILGI.tebesir.g ?? 0) + (hizli ? 0 : 3) + g) * k, a = t + b; G.setValueAtTime(0, a); G.linearRampToValueAtTime(v, a + .008); G.linearRampToValueAtTime(v * .55, a + L * .6); G.linearRampToValueAtTime(0, a + L * .97);
    if (q % 3 !== 2) this._cal({ s: 'tik', g: -17 + g, h: 1.0 + .35 * r(), b }, { x: pan, k }); this.yazS = a + L + (q === 6 ? .05 : .012); return true;
  }

  // ---- el ----
  /** Tebeşir öndedir: çizerken müzik geri çekilir */
  _elde(e) { if (this.elK === e) return; this.elK = e; if (!this.acik) return; this._muzik(); this.gerO.gain.setTargetAtTime(e ? .19 : .72, this.c.currentTime, e ? .05 : .2); this.gO.gain.setTargetAtTime(db(DUZEY.ortam) * (e ? .55 : 1), this.c.currentTime, e ? .08 : .4); }
  ciz({ hiz = 0, basinc = .7, x = 0, yuzey = 'tahta' } = {}) {
    if (!this.c) return; if (!this.acik) this.uyandir(); const t = this.c.currentTime, Y = YUZEY[yuzey] || YUZEY.tahta, U = this.uc, p = kis(basinc, .15, 1), K = this.tebesirKapali; if (!K) this._elde(true);
    if (this.cizen !== 'tebesir') { this.cizen = 'tebesir'; this.yol = 0; this.cizH = 0; if (!K) this._simdi(() => { this._cal({ s: 'dokunus', g: (Y.no === 0 ? -6 : -11) + 6 * (p - .7), h: Y.no === 3 ? .6 : Y.no === 2 ? .75 : 1, o: .05, y: Y.y }, { x, hedef: this.gT }); return true; }); }
    const hz = hiz + 1.5 * Math.max(0, hiz - (this.cizH ?? hiz)); this.cizH = hiz;                          // gelen hız yumuşatılmış: hızlanırken öne alınır, ses elin gerisinde kalmaz
    if (U && this.acik && !K) { U.ayar({ v: kis(hz, 0, 4), p, tur: Y.no, kip: 0, olcek: .7 + .3 * this.k, sure: .16 }); U.pan.setTargetAtTime(kis(x * .6, -.7, .7), t, .03); if (U.yz !== yuzey) { U.yz = yuzey; U.y.setTargetAtTime(Y.y, t, .05); } }
    const d = t - (this.cizT ?? t); this.cizT = t; if (d > 0 && d < .2 && Y.no > 1) { this.yol += hiz * d; const ad = Y.no === 2 ? .045 : .11; if (this.yol > ad) { this.yol = this.yol > 2 * ad ? 0 : this.yol - ad; if (this.acik) Y.no === 2 ? this._cal({ s: 'damla', g: -19, h: .7, o: .3, y: .5 }, { x }) : this._cal({ s: 'topla', g: -21, h: .5, y: 1, no: [0, 2, 3, 4, 3, 2][(this.cam_ = (this.cam_ ?? -1) + 1) % 6] }, { x }); } }
  }
  cizBitti() { if (!this.c || this.cizen !== 'tebesir') return; this.cizen = null; this._elde(false); this.uc?.ayar({ v: 0, p: 0 }); if (this.acik && !this.tebesirKapali) this._cal({ s: 'tik', g: -21, h: 1.5, o: .1, y: .15 }, { hedef: this.gT }); }
  silgi({ hiz = 0, x = 0, kovala = 0 } = {}) {
    if (!this.c) return; if (!this.acik) this.uyandir(); const t = this.c.currentTime, U = this.uc;
    if (kovala) { const K = this.kovU; if (K && this.acik) { this.kov = true; K.ayar({ v: kis(hiz, 0, 4), p: .35 + .6 * kis(kovala, 0, 1), tur: 0, kip: 1, olcek: (.8 + .35 * kovala) * (.7 + .3 * this.k), sure: .16 }); K.pan.setTargetAtTime(kis(x * .7, -.8, .8), t, .05); } return; }
    if (this.cizen !== 'silgi') { this.cizen = 'silgi'; this._simdi(() => !!this._cal({ s: 'tik', g: -9, h: .42, o: .06, y: .25 }, { x, hedef: this.gT })); }
    if (U && this.acik) { U.ayar({ v: kis(hiz, 0, 4), p: .9, tur: 0, kip: 1, olcek: .7 + .3 * this.k, sure: .16 }); U.pan.setTargetAtTime(kis(x * .6, -.7, .7), t, .03); }
  }
  silgiBitti() { if (this.kov) { this.kov = false; this.kovU?.ayar({ v: 0, p: 0 }); } if (!this.c || this.cizen !== 'silgi') return; this.cizen = null; this.uc?.ayar({ v: 0, p: 0 }); }

  // ---- adam ----
  adim(yuzey = 'tahta', siddet = .6, x = 0) { if (!this.acik) return; const t = this.c.currentTime; if (t - (this.son.adim ?? -9) < .05) return; const sik = t - (this.son.adim ?? -9) < .21; this.son.adim = t; this.ay = !this.ay; siddet *= sik && !this.ay ? .35 : 1; for (const q of ADIM[yuzey] || ADIM.tahta) this._cal({ ...q, h: (q.h || 1) * (this.ay ? 1 : 1.08) }, { x, k: .4 + .8 * kis(siddet, 0, 1.2) }); }
  kay(hiz = 0) { const h = this.tebesirKapali ? 0 : Math.max(0, hiz || 0); if (h === this.ist.kay && !h) return; this.ist.kay = h; if (this.kayU && this.acik) this.kayU.ayar({ v: kis(h / 9, 0, 2.2), p: h > .05 ? .75 : 0, tur: 0, kip: 2, olcek: .7 + .3 * this.k, sure: 1.5 }); }

  // ---- döngüler ----
  _dongu(ad, hedef, sn, g, ofs = null) {
    const c = this.c, b = this.b[ad], D = BILGI[ad]?.dongu || [.125, b.duration - .375], s = c.createBufferSource(), G = c.createGain(), t = c.currentTime; s.buffer = b; s.loop = true; [s.loopStart, s.loopEnd] = D; s.playbackRate.value = this._hizM(); G.gain.setValueAtTime(0, t); G.gain.setTargetAtTime(g, t, sn / 3); s.connect(G).connect(hedef); s.start(t, ofs ?? D[0] + Math.random() * (D[1] - D[0])); return { s, G, ad };
  }
  _birak(k, sn) { if (!k) return; const t = this.c.currentTime, g = k.G.gain; g.cancelScheduledValues(t); g.setTargetAtTime(0, t, sn / 3); k.s.stop(t + sn * 2 + .1); }
  _hizM() { return .72 + .28 * this.k; }
  ortam(ad, sn = 1.5) { ad = ORTAM_ES[ad] || ad; this.ist.ortam = ad; this.ist.ortamSn = sn; if (this.acik) this._ortam(); else for (const [a] of ORTAM[ad]?.d || []) this._coz(a); }
  _ortam() {
    const ad = this.ist.ortam, sn = this.ist.ortamSn; if (!ad || this.calanO?.ad === ad) return; const O = ORTAM[ad] || ORTAM.sessiz, no = this.noO = (this.noO || 0) + 1, eski = this.calanO, t = this.c.currentTime; this.calanO = { ad, l: [] }; for (const k of eski?.l || []) this._birak(k, sn); const genis = ad === 'sinif' || ad === 'sessiz' ? 0 : 1; this.yk[0].g.gain.setTargetAtTime(1 - genis, t, sn / 3); this.yk[1].g.gain.setTargetAtTime(genis, t, sn / 3);
    for (const [a, g] of O.d) this._coz(a).then(b => { if (b && no === this.noO) this.calanO.l.push(this._dongu(a, this.gO, sn, db(g + (BILGI[a]?.g || 0)))); }); this.araT = O.ara ? t + 3 + Math.random() * 5 : 0; clearInterval(this.araI);
    if (O.ara) this.araI = setInterval(() => { if (!this.acik || this.c.currentTime < this.araT) return; const [o, a, b, g] = O.ara; this.araT = this.c.currentTime + a + (b - a) * Math.random(); this._cal({ ...OLAY[o], g: OLAY[o].g + g, y: .6 }, { x: Math.random() * 1.8 - .9, hedef: this.gO }); }, 500);
  }
  _yagmur() {
    const g = kis(this.ist.yagmur || 0, 0, 1.3), z = this.c.currentTime; if (g < .3) this.gokH = true; else if (g > .5 && this.gokH && z - (this.gokT ?? -99) > 9) { this.gokH = false; this.gokT = z; this._coz('gok').then(() => this._cal({ s: 'gok', g: -7, y: .3 }, { x: -.6 })); }   // gök gürültüsü yağmur yaklaşınca
    if (g > 0 && !this.yag) { this.yag = 1; this._coz('yagmur').then(b => { if (b && this.yag === 1) this.yag = this._dongu('yagmur', this.gO, 2, db(3 + (BILGI.yagmur?.g || 0)) * kis(this.ist.yagmur, 0, 1.3)); }); } else if (this.yag?.G) { if (g > 0) this.yag.G.gain.setTargetAtTime(db(3 + (BILGI.yagmur?.g || 0)) * g, this.c.currentTime, .4); else { this._birak(this.yag, 2.5); this.yag = null; } } else if (!g) this.yag = null; }
  _susAc() { const t = this.c.currentTime, g = this.sus_.gain; if (g.value > .98 && t > (this.susT || 0)) return; g.cancelScheduledValues(t); g.setValueAtTime(g.value, t); g.linearRampToValueAtTime(1, t + 1); }
  muzik(ad, { guc = 1, sn = 2.4 } = {}) { if (ad !== this.ist.muzik) { this.enerji = 1; this.ucH = 0; if (this.acik) this._cek(); } this.ist.muzik = ad || null; this.ist.guc = kis(guc, 0, 1); this.ist.muzikSn = sn; if (this.acik) this._muzik(); else if (ad) this._coz('m_' + ad); }
  _muzik() {
    const { muzik: ad, guc, muzikSn: sn = 2.4, gerilim = 0 } = this.ist, t = this.c.currentTime, e = this.enerji ?? 1, tau = e < (this.enS ?? 1) ? .7 : .28; this.enS = e;     // e: adam durunca 0, koşunca 1
    this.gM.gain.setTargetAtTime(db(DUZEY.muzik) * (guc ? .25 + .75 * guc : 0) * (.40 + .60 * e) * (ad === 'cati' || ad === 'bogaz' ? .52 + .54 * (this.yolM ?? 1) : 1) * (1 - .35 * gerilim) * (this.elK ? .72 : 1), t, tau); this.mS.frequency.setTargetAtTime(700 * 25 ** (guc * (1 - .3 * gerilim) * (.55 + .45 * e)), t, tau);
    if ((this.calanM?.ad ?? null) === ad) return; const no = this.noM = (this.noM || 0) + 1; const eski = this.calanM; this.calanM = { ad }; if (ad) this._susAc(); if (eski?.s) this._birak(eski, sn); if (!ad) return;
    this._coz('m_' + ad).then(b => { if (!b || no !== this.noM) return; const q = this._dongu('m_' + ad, this.gM, eski?.s ? sn : .3, db(BILGI['m_' + ad].g || 0), GIRIS[ad] ?? .22); this.calanM = { ...q, ad }; const i = SIRA.indexOf(ad); if (SIRA[i + 1] && !navigator.connection?.saveData && !matchMedia('(pointer: coarse)').matches) this._coz('m_' + SIRA[i + 1]); for (let j = 0; j < SIRA.length; j++) if (j !== i && j !== i + 1 && !(j === 0)) delete this.b['m_' + SIRA[j]]; });   // uzun parçalar bellekte birikmesin
  }
  gerilim(k = 0) { k = kis(k, 0, 1); if (Math.abs(k - this.ist.gerilim) < .015 && k && k < 1) return; if (k === this.ist.gerilim) return; this.ist.gerilim = k; if (this.acik) { this._gerilim(); if (this.ist.muzik) this._muzik(); } }
  _gerilim() {
    const k = this.ist.gerilim, t = this.c.currentTime, T = (g, v, s = .18) => g.gain.setTargetAtTime(v, t, s), Y = this.gerY.gain;
    if (k > 0 && !this.ger) { this.ger = []; for (const [a, h] of [['gerilim', this.gG], ['ger_kece', this.gKs], ['ger_tel', this.gL]]) this._coz(a).then(b => { if (b) this.ger.push(this._dongu(a, h, .05, 1, .125)); }); }
    if (k > 0 && !this.gerA) { this.gerA = true; Y.cancelScheduledValues(t); Y.setTargetAtTime(this.ist.ortam === 'uzay' ? .45 : 1, t, .12); this.nabT = t + .15; this.nabN = 0; clearInterval(this.nabI); this.nabI = setInterval(() => this._nabiz(), 50); }
    if (!k) { if (this.gerA) { this.gerA = false; Y.cancelScheduledValues(t); Y.setTargetAtTime(0, t, .018); clearInterval(this.nabI); } return; }   // kurtulunca bir anda kesilir
    T(this.gG, db(DUZEY.gerilim + (BILGI.gerilim?.g || 0)) * k ** 1.1); T(this.gK, db(DUZEY.kece - (this.ist.ortam === 'cati' ? 6 : 0)) * (.10 + .90 * k ** 1.5)); T(this.gL, db(DUZEY.tel) * k ** 2.2); this.gKs.frequency.setTargetAtTime(480 + 820 * k, t, .18);
  }
  /** Nabız: uzakta saniyede iki, ensede sekiz vuruş (iki ses dönüşümlü: hiçbiri saniyede dörtten sık çalmaz); yaklaştıkça sertleşir ve incelir */
  _nabiz() { if (!this.acik || !this.gerA) return; const t = this.c.currentTime, k = this.ist.gerilim; if (this.nabT < t - .3) this.nabT = t; while (this.nabT < t + .11) { const i = this.nabN++; this._cal({ s: 'nabiz', no: k > .72 ? 1 + i % 2 : i % 2, g: DUZEY.nabiz - 13 * (1 - k) - (i % 2 ? 4 : 0), h: .90 + .30 * k, o: .02, y: .12, b: Math.max(0, this.nabT - t) }, { hedef: this.gN }); this.nabT += 1 / (1.9 * 4.15 ** k) / (.5 + .5 * this.k); } }

  // ---- nefes ----
  hareket(hiz = 0, hava = 0, yol = 1) { const y = Math.round(8 * yol) / 8; if (y !== this.yolM) { this.yolM = y; if (this.acik && this.ist.muzik) this._muzik(); } const e = Math.round(5 * yum(.15, 2.0, hava > .12 ? 9 : hiz)) / 5, h = yum(.26, .55, hava); if (e !== (this.enerji ?? 1)) { this.enerji = e; if (this.acik && this.ist.muzik) this._muzik(); } if (h !== this.ucH) { this.ucH = h; this.disari = hava > 1.5; if (this.acik) this._cek(); } }
  /** Büyük boşlukta (uçuş ya da ağır çekim) müzik ve ortam çekilir, yalnız rüzgar kalır; inişte geri dolar */
  _cek() {
    const h = Math.max(yum(.95, .55, this.k), this.ucH || 0), o = this.cekH || 0; if (h === o || (Math.abs(h - o) < .05 && h > 0 && h < 1)) return; this.cekH = h; const t = this.c.currentTime, ic = this.ist.ortam === 'sinif' && !this.disari ? .18 : 1; this.cek_.gain.setTargetAtTime(1 - .965 * h, t, h > o ? .07 : .24); this.gR.gain.setTargetAtTime(db(DUZEY.ruzgar) * h * ic, t, h > o ? .10 : .16);
    if (h > 0 && !this.ruz) { this.ruz = {}; this._coz('ruzgar').then(b => { if (b) this.ruz = this._dongu('ruzgar', this.gR, .03, 1); }); }
  }

  // ---- genel ----
  zamanOlcek(k = 1) { k = kis(k, .1, 1); if (Math.abs(k - this.k) < .005) return; this.k = k; if (!this.c) return; const t = this.c.currentTime, h = this._hizM(); for (const q of [this.calanM, ...(this.calanO?.l || []), ...(this.ger || []), this.yag]) q?.s?.playbackRate.setTargetAtTime(h, t, .06); this.suz.frequency.setTargetAtTime(k > .98 ? 20000 : 1400 * 10 ** k, t, .06); if (this.acik) this._cek(); }
  /** Yalnız tebeşir: eldeki çizgi, kendi kendine yazan yazı ve çizgide kayma susar. Silgi, adımlar, müzik ve ortam kalır */
  tebesir(kapali) { this.tebesirKapali = !!kapali; if (!kapali) return; if (this.cizen === 'tebesir') { this._elde(false); this.uc?.ayar({ v: 0, p: 0 }); } this.kayU?.ayar({ v: 0, p: 0 }); this.ist.kay = 0; }
  sus(evet = !this.sessiz) { this.sessiz = !!evet; if (!this.c) return; const g = this.ana.gain, t = this.c.currentTime; g.cancelScheduledValues(t); g.setValueAtTime(g.value, t); g.linearRampToValueAtTime(this.sessiz ? 0 : db(DUZEY.ana), t + .1); const h = this.anaT.gain; h.cancelScheduledValues(t); h.setValueAtTime(h.value, t); h.linearRampToValueAtTime(this.sessiz ? 0 : db(DUZEY.ana) / 1.5, t + .1); }
}
export default OyunSes;

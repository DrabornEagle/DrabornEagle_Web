// Tebeşirle çizilmiş çöp adam. Kafasını oyuncu çizer. Çıktısı yalnız çizgi listesi.
// Poz: her durum, adamın baktığı yön +x olacak biçimde bir sayı dizisi (P) yazar; sonra yöne göre aynalanır,
// durum değişince eski pozdan yenisine yumuşar, eller ve kafa yayla gecikerek gelir.

export const AYAR = {
  bacak: 0.209, kol: 0.17, govde: 0.27, ayak: 0.062, omuz: 0.028, // kemik boyları (adam boyu 1)
  titreHz: 11, titre: 0.0036,          // çizgi kaynaması: saniyede kaç kez, ne kadar
  elK: 1300, elC: 44, kafaK: 210, kafaC: 13, basK: 330, basC: 17, // yaylar
  gecis: 0.085,                        // durum değişiminde yumuşama (sn)
  sikil: 16.5,                         // kenarda bu kadar bekletilirse oturur (sn)
  goz: 1.18,                           // eklenen gözlerin boyu
  kafaEnAz: 0.18, kafaEnCok: 0.75,     // kafa genişliği sınırı
  adimTaban: 0.5, adimHiz: 0.26, adimEnCok: 2.3, // adım boyu = taban + hız * adimHiz
};

let nn = 0;
const HX = nn++, HY = nn++, GV = nn++, BL = nn++, KA = nn++, E1X = nn++, E1Y = nn++, E2X = nn++, E2Y = nn++, D1 = nn++, D2 = nn++,
  A1X = nn++, A1Y = nn++, U1X = nn++, U1Y = nn++, A2X = nn++, A2Y = nn++, U2X = nn++, U2Y = nn++, Z1 = nn++, Z2 = nn++,
  KT = nn++, KV = nn++, KW = nn++, GZ = nn++, MU = nn++, KP = nn++, ZP = nn++, N = nn;
const AYNA = [HX, GV, BL, KA, E1X, E2X, D1, D2, A1X, U1X, A2X, U2X, Z1, Z2, KT];

const { sin, cos, PI, abs, min, max, exp, hypot, sqrt, atan2, tan } = Math;
const TAU = PI * 2;
const kis = (v, a, b) => v < a ? a : v > b ? b : v;
const kar = (a, b, t) => a + (b - a) * t;
const yum = t => { t = kis(t, 0, 1); return t * t * (3 - 2 * t); };
const ara = (t, a, b) => yum((t - a) / (b - a));                 // a'da 0, b'de 1
const pen = (t, a, b, g = 0.15) => ara(t, a, a + g) * (1 - ara(t, b - g, b)); // pencere: a ile b arası 1

function vurus(n, k = 1) { return { x: new Float32Array(n), y: new Float32Array(n), p: new Float32Array(n), k, f: new Float32Array(6), u: 0.3 }; }

// Jest süreleri (sn)
const JEST = { uyan: 4.0, el_salla: 1.8, sevin: 1.6, isaret: 1.5, panik: 1.4, alkis: 1.6, selam: 1.7, hayir: 2.2, omuz: 1.3, dogus: 4.3, gidik: 0.95 };

export class Adam {
  constructor(tohum = 7) {
    this._r = tohum * 7919 + 13;
    this.P = new Float32Array(N); this.B = new Float32Array(N); this.W = new Float32Array(N); this.Fark = new Float32Array(N);
    this.el = new Float32Array(8);            // iki elin yeri ve hızı (boyuna göre)
    this.ruh = 'sakin';                       // sakin | mutlu | korku | merak | uzgun | uykulu
    this.kafaVar = false; this.durum = ''; this.t = 0; this.dt0 = 0; this.faz = 0; this.yon = 1; this.kafasizT = 0;
    this.X = 0; this.Y = 0; this.vx = 0; this.vy = 0; this.ax = 0; this.ay = 0; this._ilk = true;
    this.ka = 0; this.kav = 0; this.bas = 0; this.basv = 0; this.sal = 0; this.salv = 0;
    this.bx = 0; this.by = 0; this.kirpT = 2; this.kirp = 0;
    this.jAd = null; this.jT = 0; this.jS = 1;
    this._boy = [0, 0.68]; this._mer = [0, 0.85];
    this.kafa = []; this.kutu = { x0: -0.15, x1: 0.15, y0: 0, y1: 0.3 }; this.gozVar = true; this.otur = 0;
    this.govde = vurus(12, 1.05); this.kol1 = vurus(14); this.kol2 = vurus(14); this.bac1 = vurus(18, 1.05); this.bac2 = vurus(18, 1.05);
    this.goz1 = vurus(11, 0.95); this.goz2 = vurus(11, 0.95);
    this.halkaGoster = true; this.bek = 0; this.halka = vurus(64, 0.75); this.zler = [vurus(10, 0.7), vurus(10, 0.7), vurus(10, 0.7)];
    this.liste = []; this.titT = 0; this._titret();
    this.tvx = 0; this.tv = 0; this.tx = null; this.ty = 0; this.gid = 0; this.gidT = 0; this.izl = 0; this.yolN = 0; this.yolA = 0; this.yol = vurus(66, 0.75);
  }
  _rs() { this._r = (this._r * 1103515245 + 12345) & 0x7fffffff; return this._r / 0x7fffffff; }
  _titret() {
    const d = v => { for (let i = 0; i < 6; i++) v.f[i] = this._rs() * TAU; };
    d(this.govde); d(this.kol1); d(this.kol2); d(this.bac1); d(this.bac2); d(this.goz1); d(this.goz2); d(this.halka);
    for (const z of this.zler) d(z); for (const k of this.kafa) d(k);
  }

  // ---- kafa ----
  kafaKoy(vuruslar) {
    let x0 = 9e9, x1 = -9e9, y0 = 9e9, y1 = -9e9;
    const gir = vuruslar.filter(v => v && v.x && v.x.length).slice(0, 28);
    for (const v of gir) for (let i = 0; i < v.x.length; i++) { x0 = min(x0, v.x[i]); x1 = max(x1, v.x[i]); y0 = min(y0, v.y[i]); y1 = max(y1, v.y[i]); }
    if (!gir.length) { x0 = y0 = -0.01; x1 = y1 = 0.01; }
    const en0 = x1 - x0, boy0 = y1 - y0, buyuk = max(en0, boy0, 1e-3);
    // makul sınıra oturt: genişlik (yatık ya da dik çizgi kafalarda büyük kenar)
    let s = 1; const A = AYAR;
    if (max(en0, boy0 * 0.8) < A.kafaEnAz) s = A.kafaEnAz / max(en0, boy0 * 0.8, 1e-3);
    if (en0 * s > A.kafaEnCok) s = A.kafaEnCok / en0; if (boy0 * s > 0.8) s = 0.8 / boy0;
    const en = en0 * s, boy = boy0 * s, cx0 = (x0 + x1) / 2;
    // boyna değsin: alt kenar boynun az altında, boyun kutunun içinde
    let cx = kis(cx0, -en * 0.28, en * 0.28); let alt = kis(y0, -min(0.05, boy * 0.16), 0.004);
    this.kutu = { x0: cx - en / 2, x1: cx + en / 2, y0: alt, y1: alt + boy };
    this.kafa = []; let gozBul = 0, murekkep = 0;
    for (const v of gir) {
      const n = v.x.length; let L = 0, a0 = 9e9, a1 = -9e9, b0 = 9e9, b1 = -9e9;
      for (let i = 0; i < n; i++) { if (i) L += hypot(v.x[i] - v.x[i - 1], v.y[i] - v.y[i - 1]); a0 = min(a0, v.x[i]); a1 = max(a1, v.x[i]); b0 = min(b0, v.y[i]); b1 = max(b1, v.y[i]); }
      murekkep += L * s;
      const m = kis(Math.ceil(L * s / 0.013) + 1, 4, 200), o = vurus(m); o.x0 = new Float32Array(m); o.y0 = new Float32Array(m); o.p0 = new Float32Array(m); o.u = L * s;
      let j = 0, yol = 0;
      for (let i = 0; i < m; i++) { // eşit aralıklı yeniden örnekle
        const h = L * i / (m - 1); let sg = 0;
        while (j < n - 2 && yol + (sg = hypot(v.x[j + 1] - v.x[j], v.y[j + 1] - v.y[j])) < h) { yol += sg; j++; }
        const j2 = min(j + 1, n - 1); sg = hypot(v.x[j2] - v.x[j], v.y[j2] - v.y[j]); const f = sg > 1e-6 ? kis((h - yol) / sg, 0, 1) : 0;
        o.x0[i] = (kar(v.x[j], v.x[j2], f) - cx0) * s + cx; o.y0[i] = (kar(v.y[j], v.y[j2], f) - y0) * s + alt;
        o.p0[i] = v.p && v.p.length ? kar(v.p[j] ?? 1, v.p[j2] ?? 1, f) : 0.9;
      }
      if (L < 1e-4) for (let i = 0; i < m; i++) { o.x0[i] += cos(i * 2) * 0.004; o.y0[i] += sin(i * 2) * 0.004; } // tek nokta
      // içerideki küçük vuruşlar yüz sayılır: bakışla kayar, gözse kırpar
      const mx = (a0 + a1) / 2, my = (b0 + b1) / 2, ic = gir.length > 1 && max(a1 - a0, b1 - b0) < buyuk * 0.45 && abs(mx - cx0) < en0 * 0.4 && abs(my - (y0 + y1) / 2) < boy0 * 0.4;
      o.ic = ic; o.goz = ic && my > y0 + boy0 * 0.42; o.my = (my - y0) * s + alt; if (o.goz) gozBul++;
      this.kafa.push(o);
    }
    this.gozVar = gozBul === 0;                                  // göz yoksa biz ekleriz
    this.dolu = murekkep > (en + boy) * 3.6;                     // karalama: göz yerlerini boş bırak
    this.gx = cx; this.gy = alt + boy * 0.54; this.ga = kis(en * 0.17, 0.034, 0.085); this.gb = kis(en / 0.32, 0.75, 1.8);
    // eller en çok ne kadar kalkar: kafa kocamansa altında kalsın, yüzü kesmesin
    const ya = en / 2; this.elTavan = ya > 0.235 ? max(0, alt + boy / 2 - boy / 2 * sqrt(max(0, 1 - (0.29 / ya) ** 2)) - 0.02) : 0.215;
    // çizildiği yerden boynun üstüne kayarak otursun
    this.ot = { s: 1 / s, dx: cx0 - cx / s, dy: y0 - alt / s }; this.otur = 1;
    this.kafaVar = true; this.bas = 0; this.basv = 5; this.kav += 3; this._titret(); this._gec(); this.halkaN = 0;
  }
  kafasizYap() { this.kafaVar = false; this.kafasizT = 0; this.bek = 0; this.halkaN = this.halkaA = 0; this.jAd = null; this._gec(); }
  jest(ad, sure) { if (!JEST[ad]) return; if (!this.kafaVar) { this.kafasizT = ad === 'hayir' ? 3.95 : this.kafasizT; return; } this.jAd = ad; this.jT = 0; this.jS = JEST[ad] / (sure || JEST[ad]); this.jZ = 0; }
  get jestVar() { return !!this.jAd; }
  boyun() { return this._boy; }
  kafaMerkezi() { return this._mer; }
  _gec() { this._gecis = true; }

  // ---- ana döngü ----
  guncelle(dt, g) {
    dt = kis(dt, 0, 0.05); this._dt = dt; const A = AYAR, P = this.P, W = this.W, F = this.Fark; this.t += dt;
    const yon = g.yon < 0 ? -1 : 1, vx = g.vx || 0, vy = g.vy || 0, durum = g.durum || 'dur';
    if (durum !== this.durum) {
      if (this.durum === 'hava' && durum !== 'tutun') { this.basv += kis(-this.vy * 1.25, 1.2, 10); }     // iniş: diz kırılır, kafa basılır
      if (durum === 'hava' && vy > 0.5) this.basv -= 3.5;                         // sıçrayış: uzar
      this.durum = durum; this.dt0 = 0; this.tau = A.gecis; this._oturdu = false; this._gec();
    }
    if (yon !== this.yon) { this.yon = yon; this._gec(); }
    this.dt0 += dt; this.kafasizT += dt;
    if (dt > 0) { const m = 1 - exp(-dt / 0.05); let ax = (vx - this.vx) / dt, ay = (vy - this.vy) / dt; if (this._ilk || abs(g.X - this.X) > 1.5) ax = ay = 0;
      this.ax += (kis(ax, -40, 40) - this.ax) * m; this.ay += (kis(ay, -40, 40) - this.ay) * m; }
    const ds = (this._ilk ? 0 : hypot(vx, vy) * (vx * yon < -0.01 ? -1 : 1)) * dt;
    this.X = g.X; this.Y = g.Y; this.vx = vx; this.vy = vy; this.g = g;
    const e = kis((g.egim || 0) * yon, -1.2, 1.2); this.e = e; this.hiz = hypot(vx, vy);

    // bakış
    let lx = 0, ly = 0;
    if (g.bak) { const dx = g.bak[0] - this._mer[0], dy = g.bak[1] - this._mer[1], d = hypot(dx, dy) + 1e-4, k = min(1, d / 0.7) / d; lx = dx * k; ly = dy * k; } else lx = yon * 0.6;
    const mb = 1 - exp(-dt / 0.07); this.bx += (lx - this.bx) * mb; this.by += (ly - this.by) * mb;

    this._tebesirHisset(dt, g, durum);

    // poz
    this._temel(); const L = this;
    if (!this.kafaVar && (durum === 'dur' || durum === 'kenar' || durum === 'takildi' || durum === 'otur')) L._kafasiz(this.kafasizT);
    else switch (durum) {
      case 'kos': L._kos(ds, false); break; case 'tirman': L._kos(ds, true); break; case 'kay': L._kay(); break; case 'hava': L._hava(); break;
      case 'kenar': { const otu = this.dt0 > A.sikil; if (otu !== this._oturdu) { this._oturdu = otu; if (otu) { this._gec(); this.tau = 0.17; } }
        if (otu) { L._otur(false); const c = pen((this.dt0 - A.sikil) % 5, 2.6, 4.4, 0.25); if (c > 0) this._salla(c, this.t * 13); } else L._kenar(this.dt0); break; } case 'takildi': L._takildi(this.dt0); break; case 'otur': L._otur(false); break; case 'uyu': L._otur(true); break;
      case 'tutun': L._tutun(dt); break; default: L._dur(); }
    if (this.jAd && this.kafaVar) {
      this.jT += dt * this.jS; const T = JEST[this.jAd], t = this.jT, w = ara(t, 0, 0.14) * (1 - ara(t, T - 0.25, T));
      this.B.set(P); this['_j_' + this.jAd](t); for (let i = 0; i < N; i++) P[i] = kar(this.B[i], P[i], w);
      if (t >= T) this.jAd = null;
    }
    this._ruhla();
    if (yon < 0) for (const i of AYNA) P[i] = -P[i];
    // durum geçişi: eski çıktı ile yeni poz arasındaki fark söner
    if (this._gecis && !this._ilk) for (let i = 0; i < N; i++) F[i] = W[i] - P[i];
    this._gecis = false; const sn = exp(-dt / (this.tau || A.gecis));
    for (let i = 0; i < N; i++) { F[i] *= sn; W[i] = P[i] + F[i]; }

    // kalkan eller yüzün önünden değil, kafanın yanından geçsin
    if (this.kafaVar && durum !== 'tutun') for (let j = 0; j < 2; j++) { const i = j ? E2X : E1X, x = W[i], y = W[i + 1], yar = min(0.27, (x > 0 ? this.kutu.x1 : -this.kutu.x0) * 0.98 + (this._dok ? 0.012 : 0.055)), k = ara(y, -0.03, 0.07), ger = yar * k; if (abs(x) < ger) W[i] = (x > 0 || (x === 0 && !j) ? 1 : -1) * ger; if (k > 0) W[i + 1] = min(y, kar(y, this.elTavan, k)); }
    this._dok = false;

    // yaylar
    const E = this.el; if (this._ilk) { E[0] = W[E1X]; E[1] = W[E1Y]; E[2] = W[E2X]; E[3] = W[E2Y]; this.ka = W[KA]; this._ilk = false; }
    const adim = Math.max(1, Math.ceil(dt / 0.0045)), h = dt / adim, gev = durum === 'hava' ? 0.5 : 1;
    const itx = -this.ax * 0.9, ity = -kis(this.ay, -25, 25) * 0.7;
    const kaH = W[KA] + kis(-this.ax * 0.012, -0.3, 0.3) + this.bx * 0.07 * W[KW];
    for (let s = 0; s < adim; s++) {
      for (let j = 0; j < 4; j++) { const it = j & 1 ? ity : itx; E[4 + j] += ((W[E1X + j] - E[j]) * A.elK * gev - E[4 + j] * A.elC * sqrt(gev) + it * 3) * h; E[j] += E[4 + j] * h; }
      this.kav += ((kaH - this.ka) * A.kafaK - this.kav * A.kafaC) * h; this.ka += this.kav * h;
      this.basv += (-this.bas * A.basK - this.basv * A.basC) * h; this.bas += this.basv * h;
    }
    this.bas = kis(this.bas, -0.35, 0.62); this.ka = kis(this.ka, -1.3, 1.3);
    if (this.otur > 0) this.otur = max(0, this.otur - dt / 0.22);
    // göz kırpma
    this.kirpT -= dt; if (this.kirpT < 0) { this.kirpT = this._rs() < 0.2 ? 0.22 : 1.6 + this._rs() * 3; this.kirp = 1; } this.kirp = max(0, this.kirp - dt / 0.13);
    // titreme
    this.titT += dt; if (this.titT > 1 / A.titreHz) { this.titT %= 1 / A.titreHz; this._titret(); }
    this._kur();
  }

  /** Tebeşir ne yapıyor? Hızını izler; gövdeye değerse kafa savrulur, bastırılırsa gıdıklanır. */
  _tebesirHisset(dt, g, durum) {
    if (!g.bak || !(dt > 0)) return; if (this.tx === null) { this.tx = g.bak[0]; this.ty = g.bak[1]; } const vx = (g.bak[0] - this.tx) / dt, vy = (g.bak[1] - this.ty) / dt, m = 1 - exp(-dt / 0.06); this.tx = g.bak[0]; this.ty = g.bak[1];
    this.tvx += (kis(vx, -12, 12) - this.tvx) * m; this.tv += (min(12, hypot(vx, vy)) - this.tv) * m; this.gid += ((g.ciziyor && !this.kafaVar ? kis(this.tv / 1.3, 0, 1) : 0) - this.gid) * (1 - exp(-dt / 0.12));
    if (!this.kafaVar || durum === 'hava' || durum === 'tutun') return; const dx = g.bak[0] - g.X, dy = g.bak[1] - g.Y; if (abs(dx) > 0.2 || dy < 0.24 || dy > 1.12 || this.tv < 1) return;
    this.kav += this.tvx * dt * (dy > 0.6 ? 7 : 3); if (g.bas && !this.jAd && this.t > this.gidT) { this.gidT = this.t + 2.4; this.jest('gidik'); }
  }

  // ---- pozlar (yön +x) ----
  _temel() {
    const P = this.P; P.fill(0); P[HY] = 0.413; P[E1X] = 0.10; P[E1Y] = -0.285; P[E2X] = -0.10; P[E2Y] = -0.285; P[D1] = 0.5; P[D2] = -0.7;
    P[A1X] = 0.05; P[A2X] = -0.052; P[U1X] = 1; P[U2X] = 0.75; P[Z1] = 1; P[Z2] = 1; P[KW] = 1; P[GZ] = 1;
  }
  _yer(ax) { return ax * tan(kis(this.e, -1.1, 1.1)); }
  _egimAyak() { const P = this.P, c = cos(this.e), s = sin(this.e); // ayakları eğime oturt
    for (let j = 0; j < 2; j++) { const a = j ? A2X : A1X, x = P[a], y = P[a + 1], ux = P[a + 2], uy = P[a + 3]; P[a] = x * c; P[a + 1] = x * s + y; P[a + 2] = ux * c - uy * s; P[a + 3] = ux * s + uy * c; } }
  _dur() {
    const P = this.P, t = this.t, nef = sin(t * 2.1), ag = sin(t * 0.62) + 0.35 * sin(t * 1.37 + 1);
    P[Z1] = 0.7; P[Z2] = -0.15; P[HX] = ag * 0.02; P[HY] += -0.004 - abs(ag) * 0.004 + nef * 0.002; P[GV] = -ag * 0.05 + 0.01; P[BL] = 0.007 + nef * 0.004; P[KA] = ag * 0.07;
    P[E1X] += ag * 0.014; P[E2X] += ag * 0.014; P[E1Y] += nef * 0.006; P[E2Y] += nef * 0.006;
    const u = (t * 0.13) % 1, el = pen(u, 0.55, 0.78, 0.06); // arada bir: el belde, ayak ucu yere vurur
    P[E2X] = kar(P[E2X], -0.035, el); P[E2Y] = kar(P[E2Y], -0.235, el); P[D2] = -0.9; const v = max(0, sin(t * 11)) * el; P[U1Y] += v * 0.55;
    P[GV] -= this.e * 0.12; this._egimAyak(); P[HX] += this._hipE();
  }
  _hipE() { return -sin(this.e) * 0.03; }
  _bacak(f, D, R, h, o) { // bir bacağın koşu içindeki yeri; f: 0 basış anı
    const P = this.P, al = AYAR.ayak, q0 = 0.95; f -= Math.floor(f); let x, y, a;
    if (f < D) { const s = f / D; x = R * (0.5 - s) + 0.015; y = 0; a = 0.3 * (1 - ara(s, 0, 0.2)); const q = ara(s, 0.55, 1) * q0; a -= q; x += al * (1 - cos(q)); y += al * sin(q); }
    else { const u = (f - D) / (1 - D), xs = -R * 0.5 + 0.015 + al * (1 - cos(q0)), ys = al * sin(q0), xe = R * 0.5 + 0.015;
      const k = yum(u) + 0.13 * sin(PI * kis((u - 0.55) / 0.45, 0, 1)); x = kar(xs, xe, k); y = ys * (1 - u) * (1 - u) + h * sin(PI * Math.pow(u, 0.72)) * (1 - 0.35 * u); a = kar(-q0 - 0.35 * sin(PI * min(1, u * 1.6)), 0.3, yum(u * 1.1)); }
    P[o] = x; P[o + 1] = y; P[o + 2] = cos(a); P[o + 3] = sin(a);
  }
  _kos(ds, tir) {
    const P = this.P, A = AYAR, v = this.hiz, k = ara(v, 0.8, 3.2), e = this.e;
    let L = min(A.adimTaban + A.adimHiz * v, A.adimEnCok); if (tir) L = min(L, 0.62); this.faz += ds / L; this.faz -= Math.floor(this.faz);
    const f = this.faz, D = min(0.6, (tir ? 0.36 : 0.44) / L), R = D * L, dalga = cos(4 * PI * (f - D / 2)), ham = min(1, 0.25 + v * 0.4);
    this._bacak(f, D, R, kar(0.07, 0.2, k), A1X); this._bacak(f + 0.5, D, R, kar(0.07, 0.2, k), A2X);
    P[HX] = 0.01 * k; P[HY] = kar(0.392, 0.378, k) - dalga * kar(-0.008, 0.026, k); P[GV] = 0.05 + 0.055 * min(v, 6) + kis(e, -0.7, 0.9) * (e > 0 ? 0.42 : 0.3); P[BL] = 0.014 + 0.014 * k;
    P[KA] = -P[GV] * 0.25 + sin(4 * PI * f) * 0.03;
    const sw = cos(TAU * f) * ham;
    P[E1X] = 0.05 - 0.195 * sw; P[E1Y] = kar(-0.27, -0.185, k) + 0.085 * k * -sw + 0.02 * abs(sw); P[E2X] = 0.05 + 0.195 * sw; P[E2Y] = kar(-0.27, -0.185, k) + 0.085 * k * sw + 0.02 * abs(sw);
    P[D1] = P[D2] = -1; P[KW] = 0.55; P[KT] = 0.8; P[KV] = kis(e, -0.6, 0.6) * 0.6;
    if (tir) { // dik yokuş: eller önden tutunur
      const u1 = 0.5 + 0.5 * sin(TAU * f), u2 = 1 - u1; P[HY] = 0.355 - dalga * 0.008; P[GV] = 0.18 + max(0, e) * 0.5; P[BL] = 0.03;
      P[E1X] = kar(0.12, 0.25, u1); P[E1Y] = kar(-0.16, 0.02, u1); P[E2X] = kar(0.12, 0.25, u2); P[E2Y] = kar(-0.16, 0.02, u2); P[KV] = 0.6; }
    this._egimAyak(); P[HX] += this._hipE() * 0.8;
  }
  _kay() {
    const P = this.P, t = this.t, e = this.e, v = min(1, this.hiz / 7), w = sin(t * 5.1) * 0.6 + sin(t * 8.3) * 0.4;
    P[A1X] = 0.17; P[A2X] = -0.155; P[U1X] = 1; P[U2X] = 0.9; const hb = kar(0.355, 0.305, v) + w * 0.008; this._egimAyak();
    P[HX] = -sin(e) * hb * 0.42 - 0.025; P[HY] = hb * cos(e * 0.6); P[GV] = e * 0.45 + 0.16 + w * 0.05; P[BL] = 0.03; P[KA] = -P[GV] * 0.5;
    P[E1X] = 0.27; P[E1Y] = -0.07 + w * 0.05; P[E2X] = -0.25; P[E2Y] = 0.085 - w * 0.07; P[D1] = 0.2; P[D2] = -0.2; P[Z1] = 1; P[Z2] = -0.8; P[KW] = 0.35; P[KT] = 0.9; P[KV] = -0.2; P[MU] = 0;
  }
  _hava() {
    const P = this.P, t = this.t, d = ara(-this.vy, 0.5, 5), y = 1 - d, w = t * kar(9, 19, d); P[HY] = 0.40;
    P[GV] = 0.14 * y - 0.12 * d + sin(t * 7) * 0.05 * d; P[BL] = 0.03 * y - 0.03 * d; P[KA] = 0.12 * y - 0.18 * d;
    // yükselirken kollar yukarı açık, bacaklar uçuş adımı; düşerken çırpınır
    P[E1X] = kar(0.28, 0.25 + 0.05 * cos(w), d); P[E1Y] = kar(0.12 + 0.03 * sin(t * 8), 0.06 + 0.15 * sin(w), d); P[E2X] = kar(-0.285, -0.25 + 0.05 * cos(w + 2), d); P[E2Y] = kar(0.03 + 0.03 * sin(t * 8 + 2), 0.06 + 0.15 * sin(w + 2), d); P[D1] = 0.7; P[D2] = -0.7;
    P[A1X] = kar(0.2 + 0.02 * sin(t * 5), 0.13 + 0.07 * sin(w * 0.7), d); P[A1Y] = kar(0.13, 0.08 + 0.06 * cos(w * 0.7), d); P[A2X] = kar(-0.24 + 0.02 * sin(t * 5 + 1), -0.13 + 0.07 * sin(w * 0.7 + 2.6), d); P[A2Y] = kar(0.09, 0.08 + 0.06 * cos(w * 0.7 + 2.6), d);
    const c = this.g.cirpin || 0; if (c > 0) { // tahtadan sınıfa ilk sıçrayış: kollar yel değirmeni, bacaklar havada koşar
      const q = t * 19, r = t * 15; P[E1X] = kar(P[E1X], 0.24 + 0.08 * cos(q), c); P[E1Y] = kar(P[E1Y], 0.07 + 0.20 * sin(q), c); P[E2X] = kar(P[E2X], -0.24 + 0.08 * cos(q + 2.6), c); P[E2Y] = kar(P[E2Y], 0.07 + 0.20 * sin(q + 2.6), c);
      P[A1X] = kar(P[A1X], 0.05 + 0.17 * cos(r), c); P[A1Y] = kar(P[A1Y], 0.12 + 0.08 * sin(r), c); P[A2X] = kar(P[A2X], 0.02 - 0.19 * cos(r), c); P[A2Y] = kar(P[A2Y], 0.12 - 0.08 * sin(r), c); P[GV] += c * (0.10 + 0.13 * sin(t * 9.5)); }
    P[U1X] = 0.95; P[U1Y] = 0.3; P[U2X] = 0.7; P[U2Y] = -0.7; P[Z1] = 1; P[Z2] = kar(1, 0.6, d);
    P[KW] = 0.3; P[KT] = 0.7; P[KV] = kar(0.4, -0.9, d); P[GZ] = 1 + d * 1.1; P[MU] = 0;
  }
  _kenar(t) {
    const P = this.P, T = this.t; P[A1X] = 0.05; P[A2X] = -0.1; P[U1X] = 1; P[U1Y] = 0;
    const d1 = 1 - ara(t, 0.6, 0.95); // önce: denge kaybı
    const w = T * 15, sal = sin(t * 8.5) * d1 * exp(-t * 0.8);
    P[HX] = -0.01; P[HY] = 0.406; P[GV] = 0.05; P[BL] = 0.012;
    const u = t < 0.95 ? -1 : (t - 0.95) % 7.6, tur = Math.floor((t - 0.95) / 7.6), sab = min(1, max(0, tur)); let ay = 0; this.yolA = 0;
    if (u >= 0) {
      const as = pen(u, 0, 1.25, 0.25), go = pen(u, 1.1, 3.5, 0.22), say = pen(u, 3.5, 5.4, 0.22), cag = pen(u, 5.4, 7.6, 0.22);
      // aşağı bak
      P[GV] += as * 0.24; P[HX] -= as * 0.045; P[KA] += as * 0.34; P[KW] = 1 - as; P[KT] = as * 0.7; P[KV] = -as; P[E2X] = kar(P[E2X], -0.17, as); P[E2Y] = kar(P[E2Y], -0.16, as); P[E1X] = kar(P[E1X], 0.0, as); P[E1Y] = kar(P[E1Y], -0.24, as);
      const yk = pen(u, 0.2, 1.15, 0.18); ay = yk * (0.03 - 0.085 * max(0, sin((u - 0.3) * 13))); P[A1X] += yk * 0.13; P[U1Y] -= yk * 0.55; P[HX] -= yk * 0.022; P[Z1] = kar(P[Z1], 0.4, yk);    // ayağıyla kenarın ötesini yoklar: basacak yer yok
      // tebeşire dön, boşluğu göster: el buradan oraya bir yol çizer
      const y = (u - 1.35) / 0.95, yy = yum(y - Math.floor(y)), yol = u > 1.35 ? yy : 0;
      P[E1X] = kar(P[E1X], kar(0.15, 0.315, yol), go); P[E1Y] = kar(P[E1Y], kar(-0.2, -0.03, yol) + 0.045 * sin(PI * yol), go); P[D1] = kar(P[D1], -0.5, go); P[GV] += go * (yol * 0.09 - 0.04); P[KA] += go * -0.08; this.yolN = u > 1.35 ? (y < 1 ? yol : 1) : 0; this.yolA = u > 1.35 ? 1 - ara(u, 4.6, 5.8) : 0;     // elinin çizdiği yol havada kısa bir an kalır
      // sabırsız: eller belde, ayak vurur
      const vur = max(0, sin(u * 13)); P[E1X] = kar(P[E1X], 0.04, say); P[E1Y] = kar(P[E1Y], -0.232, say); P[E2X] = kar(P[E2X], -0.04, say); P[E2Y] = kar(P[E2Y], -0.232, say); P[D1] = kar(P[D1], 1, say); P[D2] = -1;
      P[U1Y] += say * vur * 0.6; P[GV] -= say * 0.07; P[KA] += say * (0.1 * sin(u * 3.2)); P[HX] -= say * 0.012;
      // el eder: gel, çiz
      const c = sin(u * 9) * 0.5 + 0.5; P[E2X] = kar(P[E2X], -0.27 + 0.06 * c, cag); P[E2Y] = kar(P[E2Y], 0.09 + 0.12 * c, cag); P[ZP] += cag * sab * abs(sin(u * 9)) * 0.05; P[HY] += cag * 0.006;
      if (cag > 0.01) { P[E1X] = kar(P[E1X], 0.29, cag); P[E1Y] = kar(P[E1Y], -0.12, cag); P[D1] = kar(P[D1], -0.5, cag); }
    } else {
      P[GV] = 0.16 + sal * 0.42; P[HX] = -0.02 - sal * 0.05; P[KA] = 0.2 - sal * 0.3; P[BL] = 0.02 - sal * 0.03;
      P[E1X] = kar(P[E1X], 0.17 + 0.11 * cos(-w), d1); P[E1Y] = kar(P[E1Y], 0.06 + 0.17 * sin(-w), d1); P[E2X] = kar(P[E2X], -0.17 + 0.11 * cos(-w + 2.4), d1); P[E2Y] = kar(P[E2Y], 0.06 + 0.17 * sin(-w + 2.4), d1);
      P[A2Y] = max(0, sal) * 0.09; P[U2Y] = -max(0, sal) * 0.9; P[KW] = 0; P[KT] = 0.7; P[KV] = -0.9; P[GZ] = 1 + 0.9 * d1;
    }
    // oyuncu yol çizerken: gözü tebeşirde, elleri göğsünde, sabırsız
    this.izl += ((this.g.yolCiziyor ? 1 : 0) - this.izl) * (1 - exp(-this._dt / 0.1)); const z = this.izl; if (z > 0.002) { const q = abs(sin(T * 8)); this.yolA *= 1 - z; ay *= 1 - z; P[A1X] = kar(P[A1X], 0.055, z); P[A2X] = kar(P[A2X], -0.055, z); P[U1Y] = kar(P[U1Y], 0, z); P[U2X] = kar(P[U2X], 0.9, z); P[U2Y] = kar(P[U2Y], 0, z); P[A2Y] *= 1 - z; P[HX] = kar(P[HX], 0.012, z); P[HY] = kar(P[HY], 0.402 + 0.011 * q, z); P[GV] = kar(P[GV], 0.09, z); P[KA] = kar(P[KA], -0.05, z); P[KW] = kar(P[KW], 1, z); P[GZ] = kar(P[GZ], 1.24, z); P[E1X] = kar(P[E1X], 0.045, z); P[E1Y] = kar(P[E1Y], -0.125 + 0.012 * q, z); P[E2X] = kar(P[E2X], 0.0, z); P[E2Y] = kar(P[E2Y], -0.13 + 0.012 * q, z); P[D1] = kar(P[D1], 1, z); P[D2] = kar(P[D2], -1, z); }
    P[A1Y] = 0; this._egimAyak(); P[A1Y] += ay;
  }
  _takildi(t) {
    const P = this.P, u = t % 6.2, dok = 1 - ara(u, 1.5, 1.8), yuk = pen(u, 1.5, 4.0, 0.25), om = pen(u, 4.0, 6.2, 0.25), v = max(0, sin(u * 10));
    P[HY] = 0.408; P[GV] = 0.10 * dok - 0.05 * yuk; P[KA] = -0.05 * dok - 0.16 * yuk;
    P[E1X] = kar(P[E1X], 0.225 - v * 0.05, dok); P[E1Y] = kar(P[E1Y], 0.03 + 0.05 * sin(u * 5), dok); P[E2X] = kar(P[E2X], 0.2 - (1 - v) * 0.04, dok); P[E2Y] = kar(P[E2Y], -0.09, dok); P[D1] = kar(P[D1], -0.6, dok); P[D2] = kar(P[D2], -0.8, dok);
    const it = abs(sin(u * 5)) * 0.05; P[E1X] = kar(P[E1X], 0.14, yuk); P[E1Y] = kar(P[E1Y], 0.245 + it, yuk); P[D1] = kar(P[D1], 0.8, yuk); P[HY] += yuk * it * 0.2;
    P[KW] = 1 - dok * 0.8; P[KT] = dok; P[KV] = dok * 0.5 + yuk * 0.4;
    this._omuz(om, sin(u * 5)); this._egimAyak();
  }
  _omuz(w, s = 0) { const P = this.P; P[E1X] = kar(P[E1X], 0.2, w); P[E1Y] = kar(P[E1Y], -0.05 + 0.02 * s, w); P[E2X] = kar(P[E2X], -0.2, w); P[E2Y] = kar(P[E2Y], -0.05 + 0.02 * s, w); P[D1] = kar(P[D1], 0.15, w); P[D2] = kar(P[D2], -0.15, w); P[HY] += w * 0.006; P[KA] += w * 0.16; }
  _otur(uyu) {
    const P = this.P, t = this.t, n = sin(t * (uyu ? 1.35 : 2));
    P[HX] = -0.1; P[HY] = 0.028; P[A1X] = uyu ? 0.21 : 0.285; P[A2X] = uyu ? 0.07 : 0.12; P[U1X] = 0.95; P[U1Y] = 0.25; P[U2X] = 0.95; P[U2Y] = 0.2; P[Z1] = P[Z2] = 0.9;
    if (uyu) { P[GV] = 0.3 + n * 0.02; P[BL] = -0.05 - n * 0.006; P[KA] = 0.42 + n * 0.05; P[E1X] = 0.125; P[E1Y] = -0.13; P[E2X] = 0.05; P[E2Y] = -0.15; P[D1] = P[D2] = -0.3; P[KP] = 1; P[KW] = 0; P[KT] = 0.4; P[KV] = -0.5; }
    else { P[GV] = -0.2 + n * 0.01; P[BL] = -0.012; P[KA] = 0.08 + sin(t * 0.8) * 0.06; P[E2X] = -0.13; P[E2Y] = -0.285; P[E1X] = 0.215; P[E1Y] = -0.13; P[D1] = -0.4; P[D2] = -1; P[U1Y] = 0.3 + 0.3 * max(0, sin(t * 4)); }
    this._egimAyak();
  }
  _tutun(dt) {
    const P = this.P, g = this.g, t = this.t, y = this.yon, gx = g.tut ? (g.tut[0] - g.X) * y : 0, gy = g.tut ? g.tut[1] - g.Y : 1.0; // tutunma noktası (verilmezse ayak altının 1 boy üstü)
    this.salv += (-this.sal * 22 - this.salv * 1.3 - this.ax * y * 1.1 - this.vx * y * 0.5) * dt + sin(t * 2.4) * 0.9 * dt; this.sal = kis(this.sal + this.salv * dt, -1.1, 1.1);
    const a = this.sal, k = 0.225, el = min(0.215, max(0.12, (this.kutu.x1 - this.kutu.x0) * 0.5 + 0.05)), bx = gx - sin(a) * k, by = gy - cos(a) * k, a2 = a * 1.12, tk = sin(t * 6.5);
    P[GV] = a2; P[HX] = bx - sin(a2) * AYAR.govde; P[HY] = by - cos(a2) * AYAR.govde; P[BL] = -a * 0.04; P[E1X] = gx + el - bx; P[E1Y] = gy - by; P[E2X] = gx - el - bx; P[E2Y] = gy - by; P[D1] = 0.9; P[D2] = -0.9;
    const a3 = a * 1.5; P[A1X] = P[HX] - sin(a3) * 0.37 + 0.06 + tk * 0.05; P[A1Y] = P[HY] - cos(a3) * 0.375 + 0.03 + max(0, tk) * 0.05; P[A2X] = P[HX] - sin(a3) * 0.39 - 0.05 - tk * 0.05; P[A2Y] = P[HY] - cos(a3) * 0.385 + max(0, -tk) * 0.05;
    P[U1X] = 0.7; P[U1Y] = -0.7; P[U2X] = 0.6; P[U2Y] = -0.8; P[KA] = -a * 0.4 + 0.08; P[GZ] = 1.5;
  }

  // Başsız: 'burada bir şey eksik'. Yoklar, parmağıyla havaya kafa çizer, tebeşire işaret eder, boynunu gösterir, rica eder.
  _kafasiz(t) {
    // tebeşir boynun yanına gelince: kıpırdamadan, hevesle bekler (oyuncu çizerken boyun yerinde dursun)
    const g = this.g, uz = g.bak ? hypot(g.bak[0] - this._boy[0], g.bak[1] - this._boy[1] - 0.16) : 9, ist = g.ciziyor || uz < (this.bek > 0.5 ? 0.62 : 0.46) ? 1 : 0;
    this.bek += (ist - this.bek) * (1 - exp(-this._dt / 0.09)); if (ist && this.bek > 0.9) this.kafasizT = 3.15;   // tebeşir uzaklaşırsa: 'sen, bana' ile sürer
    this._kafasizOyun(t); const w = this.bek; if (w > 0.002) {
      const P = this.P, B = this.B; B.set(P); this._temel(); const h = sin(this.t * 6.5);
      P[U1X] = 0.9; P[U2X] = -0.9; P[Z2] = -1; P[HY] = 0.413; P[E1X] = 0.014; P[E1Y] = -0.15 + h * 0.007; P[E2X] = -0.014; P[E2Y] = -0.15 + h * 0.007; P[D1] = 1; P[D2] = -1;   // eller göğüste kavuşmuş
      const k = this.gid, s = this.t * 19; if (k > 0.01) { // çizilirken gıdıklanır: kalça kıvrılır, ayak kalkar, yumruklar titrer; boyun yerinden oynamaz
        P[HX] = 0.026 * sin(s) * k; P[GV] = -Math.asin(P[HX] / AYAR.govde); P[BL] = 0.022 * sin(s + 0.9) * k; const a = max(0, sin(s * 0.5)) * k, c = max(0, -sin(s * 0.5)) * k; P[A1Y] = a * 0.045; P[A2Y] = c * 0.045; P[U1Y] = -a * 0.7; P[U2Y] = -c * 0.7;
        P[E1X] += 0.02 * k * (1 + sin(s * 1.3)); P[E2X] -= 0.02 * k * (1 + sin(s * 1.3 + 1)); P[E1Y] += 0.03 * k; P[E2Y] += 0.03 * k; }
      this._egimAyak(); for (let i = 0; i < N; i++) P[i] = kar(B[i], P[i], w);
      this.halkaN = max(this.halkaN || 0, w); this.halkaA = kar(this.halkaA || 0, g.ciziyor ? 0.35 : 1, w); }
  }
  _kafasizOyun(t) {
    const P = this.P, by = this.bx * this.yon, T = 7.4, u = t % T, R = 0.128, cy = 0.158;
    P[U1X] = 0.9; P[U2X] = -0.9; P[A1X] = 0.06; P[A2X] = -0.06; P[Z2] = -1; P[Z1] = 1; P[HY] = 0.411 + sin(t * 2.3) * 0.003; P[BL] = sin(t * 1.3) * 0.008;
    const yok = pen(u, -0.3, 1.35, 0.25), ciz = pen(u, 1.25, 3.3, 0.22), gos = pen(u, 3.2, 5.0, 0.22), ric = pen(u, 4.9, 7.5, 0.22);
    // 1. iki el boşluğu yoklar: yaklaşır, bulamaz, içinden geçer
    const s = u * 7.5, ic = ara(u, 0.6, 0.95) * (1 - ara(u, 1.1, 1.35));
    P[E1X] = kar(P[E1X], 0.15 - 0.03 * sin(s) - 0.12 * ic, yok); P[E1Y] = kar(P[E1Y], 0.14 + 0.05 * sin(s * 0.5) + 0.04 * ic, yok); P[E2X] = kar(P[E2X], -0.15 + 0.03 * sin(s + 0.8) + 0.12 * ic, yok); P[E2Y] = kar(P[E2Y], 0.14 - 0.05 * sin(s * 0.5) - 0.04 * ic, yok);
    P[GV] += yok * 0.05 * sin(s * 0.5); P[HY] -= yok * 0.012 * ic;
    // 2. parmak havada bir daire çizer
    const q = yum((u - 1.5) / 1.35), a = PI / 2 - TAU * q - 0.0; // tepeden başlar, saat yönünde
    const hx = cos(a) * R, hy = cy + sin(a) * R; P[E1X] = kar(P[E1X], hx, ciz); P[E1Y] = kar(P[E1Y], hy, ciz); P[D1] = kar(P[D1], 1, ciz); P[E2X] = kar(P[E2X], -0.045, ciz); P[E2Y] = kar(P[E2Y], -0.225, ciz); P[D2] = kar(P[D2], -1, ciz);
    P[GV] += ciz * -0.10 * cos(a); P[HX] += ciz * 0.02 * cos(a);
    this.halkaN = u > 1.5 ? q : 0; this.halkaA = u > 1.5 ? (1 - ara(u, 5.6, 7.2)) : 0; this.halkaR = R; this.halkaY = cy;
    // 3. tebeşiri gösterir (sen), sonra boynunu (bana)
    const sen = pen(u, 3.2, 4.1, 0.2) , yanx = by >= 0 ? 1 : -1, gl = hypot(this.bx, this.by) + 1e-3, dx = this.bx * this.yon / gl, dy = this.by / gl, it = 0.03 * sin(u * 16);
    const o = yanx > 0 ? E1X : E2X, o2 = yanx > 0 ? E2X : E1X, dd = yanx > 0 ? D1 : D2;
    P[o] = kar(P[o], dx * (0.3 + it), sen); P[o + 1] = kar(P[o + 1], dy * (0.3 + it) - 0.02, sen); P[dd] = kar(P[dd], yanx * 0.3, sen); P[GV] += sen * dx * 0.12;
    const ben = pen(u, 4.0, 5.0, 0.18); for (let j = 0; j < 2; j++) { const oo = j ? E2X : E1X, y = j ? -1 : 1; P[oo] = kar(P[oo], y * (0.075 + 0.02 * sin(u * 16)), ben); P[oo + 1] = kar(P[oo + 1], 0.075 + 0.02 * sin(u * 16), ben); } P[D1] = kar(P[D1], 1, ben); P[D2] = kar(P[D2], -1, ben);
    P[HY] -= ben * 0.01;
    // 4. rica: zıplayarak iki eliyle çağırır, sonra omuz düşer
    const zi = pen(u, 4.95, 6.3, 0.2), z = abs(sin((u - 4.95) * 6.6)); P[ZP] += zi * z * 0.075; P[HY] -= zi * (1 - z) * 0.03; P[E1X] = kar(P[E1X], 0.17 + 0.05 * sin(u * 13.2), zi); P[E1Y] = kar(P[E1Y], 0.22, zi); P[E2X] = kar(P[E2X], -0.17 + 0.05 * sin(u * 13.2), zi); P[E2Y] = kar(P[E2Y], 0.22, zi);
    this._omuz(pen(u, 6.25, 7.4, 0.2) * ric, sin(u * 6)); P[BL] += pen(u, 6.25, 7.4, 0.3) * 0.02;
    P[GV] += this.bx * this.yon * 0.05; this._egimAyak();
  }

  // ---- jestler: pozun üstüne yazar ----
  get _ayakta() { return this.durum === 'dur' || this.durum === 'kenar' || this.durum === 'takildi'; }
  _ziplat(z, h) { if (!this._ayakta) return; const P = this.P, y = abs(sin(z)); P[ZP] = y * h; P[HY] = 0.412 - (1 - ara(y, 0, 0.45)) * 0.06; const k = ara(y, 0.2, 0.8); P[A1X] = kar(0.06, 0.1, k); P[A2X] = kar(-0.06, -0.1, k); P[A1Y] = k * 0.045; P[A2Y] = k * 0.045; P[U1X] = 0.9; P[U2X] = -0.7; P[U1Y] = P[U2Y] = -0.75 * k; P[Z2] = -1; }
  _yokla(w, s) { // iki el kafanın iki yanında
    this._dok = w > 0.5; const P = this.P, K = this.kutu, y = this.yon, xa = kis(y > 0 ? K.x1 : -K.x0, 0.05, 0.25) + 0.02, xb = kis(y > 0 ? -K.x0 : K.x1, 0.05, 0.25) + 0.02, yy = kis((K.y0 + K.y1) / 2, 0.05, 0.2);
    P[E1X] = kar(P[E1X], xa + 0.025 * sin(s), w); P[E1Y] = kar(P[E1Y], yy + 0.055 * sin(s * 0.5), w); P[E2X] = kar(P[E2X], -xb - 0.025 * sin(s + 1), w); P[E2Y] = kar(P[E2Y], yy - 0.055 * sin(s * 0.5), w); P[D1] = kar(P[D1], 1, w); P[D2] = kar(P[D2], -1, w); }
  _salla(w, s) { const P = this.P, o = this.bx * this.yon >= -0.2 ? 0 : 2, y = o ? -1 : 1; const yr = kis((this.yon * y > 0 ? this.kutu.x1 : -this.kutu.x0) + 0.10, 0.2, 0.265); P[E1X + o] = kar(P[E1X + o], y * (yr + 0.05 * sin(s)), w); P[E1Y + o] = kar(P[E1Y + o], 0.105 - 0.045 * sin(s), w); P[o ? D2 : D1] = kar(P[o ? D2 : D1], y * 0.5, w); P[KA] += w * 0.09 * y; }
  _j_uyan(t) {
    const P = this.P; if (this._ayakta) { P[HX] = 0; P[GV] = 0; P[HY] = 0.411; }
    P[KP] = 1 - ara(t, 0.3, 0.42); this._yokla(1 - ara(t, 1.05, 1.25), t * 13);
    const b = pen(t, 0.95, 1.9, 0.12), c = sin((t - 0.95) * 6.6); P[KA] += b * c * 0.2; P[KW] = 1 - b; P[KT] = b * c * 1.1;     // sağa sola
    const sas = pen(t, 1.75, 2.25, 0.1); P[GZ] = 1 + sas * 1.3; this._omuz(0); P[E1X] = kar(P[E1X], 0.24, sas); P[E1Y] = kar(P[E1Y], 0.06, sas); P[E2X] = kar(P[E2X], -0.24, sas); P[E2Y] = kar(P[E2Y], 0.06, sas); P[HY] += sas * 0.012;
    const sv = pen(t, 2.2, 3.05, 0.12); if (sv > 0) { const z = (t - 2.2) * 7.4; if (sv > 0.5) this._ziplat(z, 0.17); P[E1X] = kar(P[E1X], 0.15, sv); P[E1Y] = kar(P[E1Y], 0.27, sv); P[E2X] = kar(P[E2X], -0.15, sv); P[E2Y] = kar(P[E2Y], 0.27, sv); P[MU] = sv; }
    const el = ara(t, 3.0, 3.15); this._salla(el, t * 15); P[MU] = max(P[MU], el * 0.9);
  }
  /** İlk kafa: gözler kapalı, ilk nefes, iki kırpış, kendine bakar, kafasını yoklar, sevinir, sana el sallar */
  _j_dogus(t) {
    const P = this.P; if (this._ayakta) { P[HX] = 0; P[GV] = 0; P[HY] = 0.411; } P[E1X] = 0.10; P[E1Y] = -0.285; P[E2X] = -0.10; P[E2Y] = -0.285; P[D1] = 0.5; P[D2] = -0.5;
    P[KP] = max(1 - ara(t, 0.5, 0.6), pen(t, 0.80, 0.92, 0.05), pen(t, 1.02, 1.14, 0.05));
    const nef = pen(t, 0.18, 0.98, 0.3), ver = pen(t, 0.9, 1.4, 0.2); P[HY] += nef * 0.02 - ver * 0.022; P[GV] -= nef * 0.10; P[KA] += -nef * 0.17 + ver * 0.10; P[GZ] = 1 + nef * 0.24; P[E1X] += nef * 0.055; P[E2X] -= nef * 0.055; P[E1Y] += nef * 0.05; P[E2Y] += nef * 0.05; if (this._ayakta) { P[ZP] = nef * 0.012; P[U1Y] = P[U2Y] = 0; }
    const s = pen(t, 1.3, 2.2, 0.14), q = ara(t, 1.66, 1.82), n = sin(t * 9) * 0.012; P[KW] = 1 - s; P[KT] = kar(P[KT], kar(0.95, -0.95, q), s); P[KV] = kar(P[KV], -1, s); P[KA] += s * kar(0.17, -0.17, q);       // ellerine bakar: önce biri, sonra öteki
    P[E1X] = kar(P[E1X], 0.20, s); P[E1Y] = kar(P[E1Y], kar(-0.035, -0.09, q) + n, s); P[E2X] = kar(P[E2X], -0.20, s); P[E2Y] = kar(P[E2Y], kar(-0.09, -0.035, q) - n, s); P[D1] = kar(P[D1], -0.6, s); P[D2] = kar(P[D2], 0.6, s);
    const y = pen(t, 2.14, 2.66, 0.1); this._yokla(y, (t - 2.14) * 15); P[GZ] += y * 0.7;
    const sv = pen(t, 2.6, 3.32, 0.1); if (sv > 0) { if (sv > 0.4) this._ziplat((t - 2.62) * 9.2, 0.18); P[E1X] = kar(P[E1X], 0.15, sv); P[E1Y] = kar(P[E1Y], 0.27, sv); P[E2X] = kar(P[E2X], -0.15, sv); P[E2Y] = kar(P[E2Y], 0.27, sv); P[MU] = sv; }
    const el = ara(t, 3.26, 3.4); this._salla(el, t * 15); P[MU] = max(P[MU], el * 0.9);
  }
  /** Tebeşir gövdesine değdi: iki büklüm güler */
  _j_gidik(t) { const P = this.P, s = sin(t * 25), k = 1 - ara(t, 0.6, 0.95) * 0.6; P[MU] = 1; P[GZ] = 1; P[KA] = 0.13 * s * k + 0.05; P[KW] = 0.6; P[BL] = 0.02 * s * k; P[E1X] = 0.055 + 0.012 * s; P[E1Y] = -0.16; P[E2X] = -0.045 + 0.012 * s; P[E2Y] = -0.18; P[D1] = 1; P[D2] = -1; if (this._ayakta) { P[HX] = -0.02 * s * k; P[GV] = 0.10 + 0.07 * s * k; P[HY] = 0.395 + 0.008 * s; const a = max(0, s) * k; P[A2Y] = a * 0.04; } }
  _j_el_salla(t) { this._salla(1, t * 15); this.P[MU] = 0.9; this.P[KW] = 1; }
  _j_sevin(t) { const P = this.P; this._ziplat(t * 7.85, 0.24); const s = sin(t * 15.7) * 0.04; P[E1X] = 0.16 + s; P[E1Y] = 0.265; P[E2X] = -0.16 + s; P[E2Y] = 0.265; P[D1] = 0.6; P[D2] = -0.6; P[MU] = 1; P[KA] = s; }
  _j_isaret(t) { const P = this.P, i = sin(t * 12) * 0.02; P[E1X] = 0.31 + i; P[E1Y] = 0.03; P[D1] = -0.3; P[KW] = 0.2; P[KT] = 1; P[KV] = 0.1; if (this._ayakta) { P[GV] = 0.12; P[HX] = 0.02; P[E2X] = -0.045; P[E2Y] = -0.23; P[D2] = -1; } }
  _j_panik(t) { const P = this.P, w = t * 21; P[KW] = 0; P[KT] = -1; P[KV] = 0.05; P[KA] = -0.22; P[GZ] = 2.1; P[MU] = 0; P[E1X] = 0.15 + 0.05 * sin(w); P[E1Y] = 0.21 + 0.06 * cos(w); P[E2X] = -0.13 + 0.05 * sin(w + 2); P[E2Y] = 0.21 + 0.06 * cos(w + 2); P[D1] = 0.6; P[D2] = -0.6; if (this._ayakta) { P[GV] = 0.14; P[HX] = 0.03; P[HY] -= 0.02; } }
  _j_alkis(t) { const P = this.P, c = abs(sin(t * 12)); P[E1X] = 0.018 + 0.13 * c; P[E1Y] = -0.14; P[E2X] = 0.002 - 0.13 * c; P[E2Y] = -0.14; P[D1] = 0.9; P[D2] = -0.9; P[MU] = 1; P[ZP] += this._ayakta ? c * 0.012 : 0; }
  _j_selam(t) { const P = this.P, w = pen(t, 0.15, 1.35, 0.35); P[GV] = w * 1.0; P[HX] = -w * 0.085; P[BL] = -w * 0.02 + 0.01; P[KA] = w * 0.45; P[E1X] = kar(0.1, 0.02, w); P[E1Y] = kar(-0.28, -0.13, w); P[D1] = kar(0.5, 0.6, w); P[E2X] = kar(-0.1, -0.27, w); P[E2Y] = kar(-0.28, 0.08, w); P[KP] = pen(t, 0.35, 1.1, 0.12); P[KW] = 1 - w; }
  _j_hayir(t) { const P = this.P, c = sin(t * 11.5); P[KA] = c * 0.13; P[KW] = 0.4; P[KT] = c * 1.1; P[KV] = 0.1; P[GZ] = 1.5; const i = sin(t * 11.5 + 1.2) * 0.045; P[E1X] = 0.19 + i; P[E1Y] = 0.05; P[E2X] = -0.19 + i; P[E2Y] = 0.05; P[D1] = 0.35; P[D2] = -0.35; if (this._ayakta) { P[HX] = -0.012; P[HY] -= 0.012; } }
  _j_omuz(t) { this._omuz(1, 0); this.P[HY] += 0.004; this.P[BL] -= 0.01; }

  _ruhla() {
    const P = this.P, r = this.ruh; if (!this.kafaVar) return;
    if (r === 'mutlu') { P[MU] = max(P[MU], 0.8); P[KA] += sin(this.t * 3) * 0.04; } else if (r === 'korku') { P[GZ] = max(P[GZ], 1.9); P[E1X] += sin(this.t * 43) * 0.004; P[E2X] += sin(this.t * 47) * 0.004; P[HX] += sin(this.t * 51) * 0.0025; }
    else if (r === 'merak') { P[GZ] = max(P[GZ], 1.35); P[KA] += 0.12; } else if (r === 'uzgun') { P[KA] += 0.22; P[BL] -= 0.018; P[KV] -= 0.3; P[GZ] *= 0.85; } else if (r === 'uykulu') P[KP] = max(P[KP], 0.55 + 0.35 * sin(this.t * 0.9));
    if (P[GZ] > 1.25) P[MU] *= 0.15;
  }

  // ---- pozdan çizgilere ----
  _ik(ax, ay, bx, by, l, px, py, esne) { // a: kök, b: hedef; orta eklemi ve ucu bulur
    let dx = bx - ax, dy = by - ay, d = hypot(dx, dy) + 1e-6; const en = 2 * l * esne; if (d > en) { dx *= en / d; dy *= en / d; d = en; }
    const h = sqrt(max(0, l * l - d * d / 4)), nx = -dy / d, ny = dx / d, s = kis((nx * px + ny * py) * 2.6, -1, 1);
    this._ox = ax + dx / 2 + nx * h * s; this._oy = ay + dy / 2 + ny * h * s; this._ux = ax + dx; this._uy = ay + dy;
  }
  _uzuv(v, n, ax, ay, ox, oy, ux, uy, k) { const c1x = ax + (ox - ax) * k, c1y = ay + (oy - ay) * k, c2x = ux + (ox - ux) * k, c2y = uy + (oy - uy) * k;
    for (let i = 0; i < n; i++) { const t = i / (n - 1), s = 1 - t, a = s * s * s, b = 3 * s * s * t, c = 3 * s * t * t, d = t * t * t; v.x[i] = a * ax + b * c1x + c * c2x + d * ux; v.y[i] = a * ay + b * c1y + c * c2y + d * uy; } }
  _bitir(v, A, ucp = 0.72) { // titreme, basınç, listeye koy
    const n = v.x.length, f = v.f, u = v.u * 9;
    for (let i = 0; i < n; i++) { const t = i / (n - 1), q = t * u, uc = 1 + 0.9 * abs(2 * t - 1); v.x[i] += A * uc * (0.6 * sin(q + f[0]) + 0.4 * sin(q * 2.7 + f[1])); v.y[i] += A * uc * (0.6 * sin(q + f[2]) + 0.4 * sin(q * 2.7 + f[3]));
      if (ucp) v.p[i] = (0.86 + 0.12 * sin(q * 1.6 + f[4])) * (t > 0.8 ? kar(1, ucp, (t - 0.8) * 5) : 1); }
    this.liste.push(v);
  }
  _kur() {
    const W = this.W, A = AYAR, X = this.X, Y = this.Y + W[ZP], E = this.el, T = A.titre; this.liste.length = 0;
    const cok = kis(this.bas, -0.3, 0.6), havada = this.durum === 'hava' || this.durum === 'tutun';
    let hx = X + W[HX], hy = Y + W[HY] - (havada ? 0 : cok * 0.34 * min(1, W[HY] / 0.3));
    const gb = A.govde * (1 - cok * 0.1), sg = sin(W[GV] + (havada ? 0 : cok * 0.35 * this.yon)), cg = cos(W[GV] + (havada ? 0 : cok * 0.35 * this.yon)), bx = hx + sg * gb, by = hy + cg * gb;
    this._boy[0] = bx; this._boy[1] = by;
    // gövde: kalçadan boyna, hafif kavisli
    const ka = W[BL] * 1.35; this._uzuv(this.govde, 12, hx, hy, (hx + bx) / 2 - cg * ka * 2, (hy + by) / 2 + sg * ka * 2, bx, by, 0.6); this._bitir(this.govde, T, 0.95);
    // bacaklar
    for (let j = 0; j < 2; j++) {
      const v = j ? this.bac2 : this.bac1, a = j ? A2X : A1X; let ax = X + W[a], ay = Y + W[a + 1], ux = W[a + 2], uy = W[a + 3]; const g = this.g;
      if (!havada && g.zeminY) { const z = g.zeminY(ax); if (z != null && abs(z - (this.Y + W[a] * tan(this.e * this.yon))) < 0.25) ay += z - (this.Y + W[a] * tan(kis(this.e * this.yon, -1.1, 1.1))); }
      this._ik(hx, hy, ax, ay + 0.006, A.bacak, W[j ? Z2 : Z1], 0.55, 1.05); this._uzuv(v, 14, hx, hy, this._ox, this._oy, this._ux, this._uy, 0.9);
      const L = hypot(ux, uy) + 1e-5, fb = A.ayak * min(1, L); ux /= L; uy /= L; for (let i = 14; i < 18; i++) { const t = (i - 13) / 4; v.x[i] = this._ux + ux * fb * t; v.y[i] = this._uy + uy * fb * t; }
      this._bitir(v, T, 0.8);
    }
    // kollar
    const ox = bx - sg * A.omuz, oy = by - cg * A.omuz;
    for (let j = 0; j < 2; j++) { const v = j ? this.kol2 : this.kol1; this._ik(ox, oy, bx + E[j * 2], by + E[j * 2 + 1], A.kol, W[j ? D2 : D1], -0.55, 1.06); this._uzuv(v, 14, ox, oy, this._ox, this._oy, this._ux, this._uy, 0.88); this._bitir(v, T); }
    if (this.yolA > 0.02 && this.durum === 'kenar' && this.g.yolGoster) this._yolIzi();
    // kafa
    const th = this.ka + (havada ? 0 : cok * 0.12 * this.yon) + W[GV] * 0.35, c = cos(th), s = sin(th), sy = 1 - cok * 0.55, sx = 1 + cok * 0.38;
    if (!this.kafaVar) { this._mer[0] = bx; this._mer[1] = by + 0.158; this._halka(bx, by); return; }
    const K = this.kutu, w = this.otur * this.otur, kx = kis(kar(W[KT], this.bx, W[KW]), -1, 1), ky = kis(kar(W[KV], this.by, W[KW]), -1, 1), en = K.x1 - K.x0, boy = K.y1 - K.y0;
    const mx = (K.x0 + K.x1) / 2 * sx, my = (K.y0 + K.y1) / 2 * sy; this._mer[0] = bx + mx * c + my * s; this._mer[1] = by - mx * s + my * c;
    const kap = kis(max(W[KP], this.kirp > 0 ? sin(this.kirp * PI) * 1.3 : 0), 0, 1), kayx = kx * en * 0.15, kayy = ky * boy * 0.1, gx = this.gx + kayx, gy = this.gy + kayy, ga = this.ga * (1 - 0.18 * abs(kx));
    for (const v of this.kafa) {
      const n = v.x.length, o = this.ot, ks = v.goz ? kar(1, 0.12, kap) : 1, bg = v.goz ? 1 + (W[GZ] - 1) * 0.22 : 1;
      for (let i = 0; i < n; i++) {
        let x = v.x0[i], y = v.y0[i]; v.p[i] = v.p0[i];
        if (v.ic) { y = v.my + (y - v.my) * ks * bg; x += kayx * 0.6; y += kayy * 0.6; }
        if (this.dolu && this.gozVar) { const r = 0.03 * this.gb * (0.95 + 0.25 * W[GZ]), d = min(hypot(x - gx - ga, y - gy), hypot(x - gx + ga, y - gy)); if (d < r) v.p[i] = 0; }
        if (w > 0) { x = kar(x, x * o.s + o.dx, w); y = kar(y, y * o.s + o.dy, w); }
        x *= sx; y *= sy; v.x[i] = bx + x * c + y * s; v.y[i] = by - x * s + y * c;
      }
      this._bitir(v, v.ic ? T * 0.45 : T * 0.8, 0);
    }
    if (this.gozVar && this.otur === 0) { // iki küçük göz: nokta, korkunca halka, sevinince yay, uykuda çizgi
      const b = this.gb * A.goz, bu = max(0, W[GZ] - 1), rx = (0.0045 + 0.0165 * bu) * b, ry = (0.0125 * W[GZ] ** 0.5 + 0.0085 * bu) * b * (1 - kap * 0.92), mu = kis(W[MU], 0, 1) * (1 - kap), rk = rx + kap * 0.010 * b;
      for (let j = 0; j < 2; j++) { const v = j ? this.goz2 : this.goz1, cx = gx + (j ? ga : -ga); v.u = 0.05;
        for (let i = 0; i < 11; i++) { const t = i / 10, a = t * TAU * 1.02 + 1.2, q = 2 * t - 1; let x = cos(a) * rk, y = sin(a) * ry; x = kar(x, q * 0.021 * b, mu); y = kar(y, 0.017 * b * (0.7 - q * q), mu); x = (cx + x) * sx; y = (gy + y) * sy; v.x[i] = bx + x * c + y * s; v.y[i] = by - x * s + y * c; }
        this._bitir(v, T * 0.3, 0.95); }
    }
    if (this.durum === 'uyu') this._zler(this._mer[0] + this.yon * (en * 0.3 + 0.02), this._mer[1] + boy * 0.4);
  }
  _halka(bx, by) { // parmağın havada bıraktığı soluk iz: kafanın yeri
    const v = this.halka, a = this.halkaA || 0; if (!this.halkaGoster || !(this.halkaN > 0.01) || a < 0.02) return; const n = v.x.length, R = this.halkaR; v.u = 0.4;
    for (let i = 0; i < n; i++) { const t = i / (n - 1) * this.halkaN, q = PI / 2 - TAU * t * this.yon; v.x[i] = this.X + cos(q) * R; v.y[i] = this.Y + 0.677 + this.halkaY + sin(q) * R; }
    this._bitir(v, AYAR.titre * 0.9, 1); for (let i = 0; i < n; i++) { const z = (i / (n - 1) * this.halkaN * 13) % 1; v.p[i] *= (z < 0.62 ? 0.62 : 0) * a; }
  }
  _yolIzi() { // kenarda beklerken elinin havada çizdiği yol: 'buradan oraya'. Uzadıkça söner
    const v = this.yol, n = v.x.length, D = this.yon; v.u = 0.6; for (let i = 0; i < n; i++) { const t = i / (n - 1) * this.yolN, d = 0.26 + 1.75 * t; v.x[i] = this.X + D * d; v.y[i] = this.Y + 0.012 + 0.10 * sin(PI * t * 0.9); }
    this._bitir(v, AYAR.titre * 0.8, 1); for (let i = 0; i < n; i++) { const t = i / (n - 1) * this.yolN, z = (t * 9) % 1; v.p[i] *= (z < 0.6 ? 0.62 : 0) * this.yolA * (1 - 0.75 * t); }
  }
  _zler(x, y) {
    for (let j = 0; j < 3; j++) { const v = this.zler[j], t = (this.dt0 * 0.33 + j / 3) % 1; if (this.dt0 * 0.33 + j / 3 < 1 && j) continue; const b = 0.035 + 0.05 * t, cx = x + this.yon * (0.05 + 0.13 * t) + sin(t * 7) * 0.02, cy = y + 0.03 + t * 0.32, d = 0.15 * sin(t * 5 + j); v.u = b * 3; const q = min(1, t * 6) * (1 - ara(t, 0.7, 1));
      for (let i = 0; i < 10; i++) { const u = i / 9 * 3, k = min(2, Math.floor(u)), f = u - k; let px = k === 0 ? f : k === 1 ? 1 - f : f, py = k === 0 ? 1 : k === 1 ? 1 - f : 0; px = (px - 0.5) * b * 0.85; py *= b; v.x[i] = cx + px * cos(d) - py * sin(d); v.y[i] = cy + px * sin(d) + py * cos(d); }
      this._bitir(v, 0.002, 0.9); for (let i = 0; i < 10; i++) v.p[i] *= q * 0.85; }
  }
  cizgiler() { return this.liste; }
}

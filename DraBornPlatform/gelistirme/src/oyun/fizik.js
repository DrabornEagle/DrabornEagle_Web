// Oyunun kalbi: çizgi yoldur. Birim adam boyu, X ilerleme yönü, Y yukarı. Bağımlılık yok, Node'da da çalışır.

export const AYAR = {
  adim: 1 / 120,        // sabit adım (sn)
  yercekimi: 13,
  suzulme: 0.72,        // havada tepe noktasına yakınken (|vy| < 3.5) yerçekimi çarpanı
  enDusus: 11,          // en hızlı düşüş
  ivme: 9,              // koşuya kalkış
  surtunme: 2.4,        // hedef hızın üstündeyken düzde yavaşlama
  fren: 22,             // kenarda duruş
  kalemFreni: 30,       // çizilmekte olan çizginin ucunda duruş (kalemi geçmez)
  ucusHizi: 3.8,        // bundan yavaşsa kenarda durur, hızlıysa uçar
  enHiz: 9,
  kayma: 0.92,          // inişte yerçekiminin ne kadarı hıza döner
  direnc: 0.105,        // hızın karesiyle artan direnç
  basamak: 0.38,        // kendi çıktığı basamak (zemin)
  kaldir: 0.45,         // çizgiye alınırken en çok yükselme
  kaldirBekle: 0.85,    // kenarda ya da duvarda beklerken alınacağı en yüksek yeni çizgi
  inis: 0.3,            // hop yapmadan inilen basamak
  pay: 0.1,             // kenardan bu kadar içeride durur
  kopru: 0.3,           // görmezden gelinen boşluk (hop bile yok)
  hop: 0.68,            // hop ile geçilen en uzun boşluk
  hopYukari: 0.6, hopAsagi: 1.0, hopAsagiZemin: 0.95,
  adimBoyu: 0.62,       // 'adim' olayları arası yol
  aralik: 0.07,         // çizgi örnek aralığı
  yumusat: 0.3,         // 1: ham el, küçüldükçe yumuşar
  miknatis: 0.5,
}
const DIK = Math.tan(67 * Math.PI / 180)      // bundan dik parçaya basılmaz
const TIRMAN = Math.tan(65 * Math.PI / 180)   // basılan her yere tırmanılır: arada kalan eğim adamı kilitliyordu
const BLOK = 16
const der = a => a * Math.PI / 180
const kis = (a, b, c) => a < b ? b : a > c ? c : a

class Cizgi {
  constructor(id, tur, silinir) {
    this.id = id; this.zemin = tur; this.silinir = silinir; this.acik = false
    this.x = new Float32Array(64); this.y = new Float32Array(64); this.p = new Float32Array(64); this.n = 0
    this.olu = new Uint8Array(64)             // i. parça (i ile i+1 arası) silindi mi
    this.canli = 0                            // yaşayan parça sayısı
    this.kutu = new Float64Array(4 * 8)       // her BLOK parça için [x0, x1, y0, y1]
    this.x0 = 1e9; this.x1 = -1e9; this.y0 = 1e9; this.y1 = -1e9
    this.boy = 0; this.isaret = 1
    this.bakis = { x: this.x, y: this.y, p: this.p, n: 0 }
  }
  ekle(x, y, p) {
    if (this.n === this.x.length) {
      const b = f => { const g = new f.constructor(f.length * 2); g.set(f); return g }
      this.x = b(this.x); this.y = b(this.y); this.p = b(this.p); this.olu = b(this.olu)
      this.bakis.x = this.x; this.bakis.y = this.y; this.bakis.p = this.p
    }
    const n = this.n
    this.x[n] = x; this.y[n] = y; this.p[n] = p; this.n = n + 1; this.bakis.n = n + 1
    if (n > 0) { this.boy += Math.hypot(this.x[n] - this.x[n - 1], this.y[n] - this.y[n - 1]); this.canli++; this.kutula(n - 1) }
  }
  kutula(i) {                                 // i. parçayı kutusuna kat (kutu yalnız büyür)
    const b = (i / BLOK) | 0
    if (b * 4 + 4 > this.kutu.length) { const k = new Float64Array(this.kutu.length * 2); k.set(this.kutu); this.kutu = k }
    const k = this.kutu, o = b * 4, x = this.x, y = this.y
    if (i % BLOK === 0) { k[o] = 1e9; k[o + 1] = -1e9; k[o + 2] = 1e9; k[o + 3] = -1e9 }
    for (let j = i; j < i + 2; j++) {
      if (x[j] < k[o]) k[o] = x[j]; if (x[j] > k[o + 1]) k[o + 1] = x[j]
      if (y[j] < k[o + 2]) k[o + 2] = y[j]; if (y[j] > k[o + 3]) k[o + 3] = y[j]
    }
    if (k[o] < this.x0) this.x0 = k[o]; if (k[o + 1] > this.x1) this.x1 = k[o + 1]
    if (k[o + 2] < this.y0) this.y0 = k[o + 2]; if (k[o + 3] > this.y1) this.y1 = k[o + 3]
  }
  yenile() {
    this.x0 = this.y0 = 1e9; this.x1 = this.y1 = -1e9; this.boy = 0
    for (let i = 0; i < this.n - 1; i++) { this.kutula(i); this.boy += Math.hypot(this.x[i + 1] - this.x[i], this.y[i + 1] - this.y[i]) }
  }
}

export class Dunya2B {
  constructor() {
    this.cizgiler = new Map(); this.liste = []; this.sayac = 0
    this.surum = 0                            // her değişiklikte artar
    this.bY = 0; this.bE = 0; this.bC = null  // _bul sonucu (bellek ayırmadan)
    this.kacin = 0                            // numarası bundan küçük çizgiler o an yok sayılır
    this.yX = 0; this.yY = 0                  // _yakin sonucu
  }
  _yeni(zemin, silinir) {
    const c = new Cizgi(++this.sayac, zemin, silinir)
    this.cizgiler.set(c.id, c); this.liste.push(c); this.surum++
    return c
  }

  zeminKoy(diziler, { silinir = false } = {}) {
    return diziler.map(d => {
      const c = this._yeni(true, silinir)
      if (d.length) c.isaret = d[d.length - 1][0] < d[0][0] ? -1 : 1
      d.forEach(([x, y], i) => {
        if (i && silinir) {                   // silinebilen zemin sık örneklenir ki silgi parça koparabilsin
          const [a, b] = d[i - 1], k = Math.ceil(Math.hypot(x - a, y - b) / 0.12)
          for (let j = 1; j < k; j++) c.ekle(a + (x - a) * j / k, b + (y - b) * j / k, 1)
        }
        c.ekle(x, y, 1)
      })
      return c.id
    })
  }

  // --- oyuncunun çizgisi
  baslat(X, Y, p = 0.8, { miknatis = AYAR.miknatis } = {}) {
    const c = this._yeni(false, true)
    c.acik = true; c.mik = miknatis
    c.kx = c.ky = 0
    if (miknatis > 0 && this._yakin(X, Y, miknatis, c)) { c.kx = this.yX - X; c.ky = this.yY - Y }
    c.kR = Math.max(0.6, 3 * Math.hypot(c.kx, c.ky))
    c.hx = X; c.hy = Y; c.hp = p              // son ham nokta
    c.ox = X; c.oy = Y; c.op = p              // eğrinin vardığı yer (ham noktaların ortası)
    c.qx = X; c.qy = Y; c.qp = p              // yumuşatılmış uç
    c.sx = X; c.sy = Y; c.s = 0               // son örnek (kaydırılmamış) ve yolu
    c.ekle(X + c.kx, Y + c.ky, p)
    return c.id
  }
  _ornek(c, x, y, p, son) {
    c.qx += (x - c.qx) * AYAR.yumusat; c.qy += (y - c.qy) * AYAR.yumusat; c.qp += (p - c.qp) * AYAR.yumusat
    if (son) { c.qx = x; c.qy = y; c.qp = p }
    const d = Math.hypot(c.qx - c.sx, c.qy - c.sy)
    if (d < (son ? 0.012 : AYAR.aralik * 0.95)) return
    c.s += d; c.sx = c.qx; c.sy = c.qy
    const t = kis(1 - c.s / c.kR, 0, 1), w = t * t * (3 - 2 * t)   // baştaki mıknatıs kayması yol boyunca söner
    c.ekle(c.qx + c.kx * w, c.qy + c.ky * w, c.qp)
  }
  _egri(c, bx, by, bp, son) {                 // o noktasından b'ye, denetim noktası h olan yumuşak eğri
    const ax = c.ox, ay = c.oy, ap = c.op, hx = c.hx, hy = c.hy
    const L = Math.hypot(hx - ax, hy - ay) + Math.hypot(bx - hx, by - hy), k = Math.min(4000, Math.ceil(L / 0.0175))
    for (let i = 1; i <= k; i++) {
      const t = i / k, u = 1 - t
      this._ornek(c, u * u * ax + 2 * u * t * hx + t * t * bx, u * u * ay + 2 * u * t * hy + t * t * by, ap + (bp - ap) * t, false)
    }
    if (son || k === 0) this._ornek(c, bx, by, bp, son)
    c.ox = bx; c.oy = by; c.op = bp
  }
  uzat(id, X, Y, p = 0.8) {
    const c = this.cizgiler.get(id)
    if (!c || !c.acik || !(Math.abs(X) < 1e7) || !(Math.abs(Y) < 1e7)) return 0
    const n = c.n
    this._egri(c, (c.hx + X) / 2, (c.hy + Y) / 2, p, false)
    c.hx = X; c.hy = Y; c.hp = p
    if (c.n !== n) this.surum++
    return c.n - n
  }
  // Döner: { n, ilk } ; ilk: yeri değişmiş olabilecek ilk nokta (uç mıknatısı son noktaları kaydırır)
  bitir(id) {
    const c = this.cizgiler.get(id)
    if (!c) return null
    let ilk = c.n
    if (c.acik) {
      this._egri(c, c.hx, c.hy, c.hp, true)
      c.acik = false; this.surum++
      const e = c.n - 1
      if (e > 0 && c.mik > 0 && c.boy > 0.25 && this._yakin(c.x[e], c.y[e], c.mik, c)) {
        const dx = this.yX - c.x[e], dy = this.yY - c.y[e], R = Math.min(c.boy, Math.max(0.6, 3 * Math.hypot(dx, dy)))
        let s = 0, px = c.x[e], py = c.y[e]
        for (let i = e; i >= 0; i--) {
          s += Math.hypot(c.x[i] - px, c.y[i] - py); px = c.x[i]; py = c.y[i]
          if (s >= R) break
          const t = 1 - s / R, w = t * t * (3 - 2 * t)
          c.x[i] += dx * w; c.y[i] += dy * w; ilk = i
        }
        c.yenile()
      }
    }
    return { n: c.n, ilk: Math.min(ilk, c.n) }
  }

  noktalar(id) { const c = this.cizgiler.get(id); return c ? c.bakis : null }
  uzunluk(id) { const c = this.cizgiler.get(id); return c ? c.boy : 0 }
  canliAraliklar(id) {                        // yaşayan nokta aralıkları [[a, b], ...] (b dahil)
    const c = this.cizgiler.get(id), r = []
    if (c) for (let i = 0; i < c.n - 1; i++) if (!c.olu[i]) { const a = i; while (i < c.n - 1 && !c.olu[i]) i++; r.push([a, i]) }
    return r
  }

  sil(id) {
    const c = this.cizgiler.get(id)
    if (!c) return false
    this.cizgiler.delete(id); this.liste.splice(this.liste.indexOf(c), 1); this.surum++
    return true
  }
  silBolge(x0, x1, y0 = -1e9, y1 = 1e9) {
    const r = []
    for (const c of this.liste) {
      if (!c.silinir || !c.canli || c.x1 < x0 || c.x0 > x1 || c.y1 < y0 || c.y0 > y1) continue
      let a = -1
      for (let i = 0; i < c.n; i++) {
        const v = i < c.n - 1 && !c.olu[i] && kesiyor(c.x[i], c.y[i], c.x[i + 1], c.y[i + 1], x0, x1, y0, y1)
        if (v) { c.olu[i] = 1; c.canli--; if (a < 0) a = i }
        else if (a >= 0) { r.push({ id: c.id, a, b: i }); a = -1 }
      }
    }
    if (r.length) this.surum++
    return r
  }

  destek(X, Yalt, Yust) {
    return this._bul(X, Yalt, Yust, Yust, 0) ? { Y: this.bY, egim: this.bE, id: this.bC.id } : null
  }
  // mod 0: en yüksek, 1: en alçak, 2: en yeni. Üst sınır zemin ve çizgi için ayrı.
  _bul(X, alt, ustZ, ustC, mod) {
    let var_ = false, eY = 0, eM = 0, eC = null
    const L = this.liste
    for (let q = 0; q < L.length; q++) {
      const c = L[q], ust = c.zemin ? ustZ : ustC
      if (X < c.x0 - 1e-5 || X > c.x1 + 1e-5 || c.y1 < alt || c.y0 > ust || c.canli === 0 || (c.id < this.kacin && !c.zemin)) continue
      const k = c.kutu, x = c.x, y = c.y, son = c.n - 1
      for (let b = 0, i0 = 0; i0 < son; b += 4, i0 += BLOK) {
        if (X < k[b] - 1e-5 || X > k[b + 1] + 1e-5 || k[b + 3] < alt || k[b + 2] > ust) continue
        const i1 = i0 + BLOK < son ? i0 + BLOK : son
        for (let i = i0; i < i1; i++) {
          const ax = x[i], bx = x[i + 1]
          if (ax < bx ? (X < ax - 1e-5 || X > bx + 1e-5) : (X < bx - 1e-5 || X > ax + 1e-5)) continue
          if (c.olu[i]) continue
          const dx = bx - ax, dy = y[i + 1] - y[i]
          if ((dx < 0 ? -dx : dx) * DIK < (dy < 0 ? -dy : dy) || (dx < 1e-6 && dx > -1e-6)) continue
          const Y = y[i] + dy * kis((X - ax) / dx, 0, 1)
          if (Y < alt || Y > ust) continue
          if (!var_ || (mod === 0 ? Y > eY : mod === 1 ? Y < eY : c !== eC || Y > eY)) { var_ = true; eY = Y; eM = dy / dx; eC = c }
        }
      }
    }
    if (var_) { this.bY = eY; this.bE = Math.atan(eM); this.bC = eC }
    return var_
  }
  // xa..xb arasında, ayağı y+alt'tan aşağıda, tepesi y+ust'ten yukarıda yükselen dik parça var mı. Döner: X ya da Infinity
  _duvar(xa, xb, y, alt, ust, hepsi) {
    let r = Infinity
    const L = this.liste
    for (let q = 0; q < L.length; q++) {
      const c = L[q]
      if ((!c.zemin && !hepsi) || !c.canli || xb < c.x0 || xa > c.x1 || c.y1 < y + ust || c.y0 > y + alt) continue
      const k = c.kutu, son = c.n - 1
      for (let b = 0, i0 = 0; i0 < son; b += 4, i0 += BLOK) {
        if (xb < k[b] || xa > k[b + 1]) continue
        const i1 = Math.min(i0 + BLOK, son)
        for (let i = i0; i < i1; i++) {
          if (c.olu[i]) continue
          const ax = c.x[i], bx = c.x[i + 1], sol = Math.min(ax, bx)
          if (sol > xb || Math.max(ax, bx) < xa || sol >= r) continue
          const ay = c.y[i], by = c.y[i + 1]
          if (Math.abs(by - ay) <= DIK * Math.abs(bx - ax)) continue
          const yuk = Math.abs(bx - ax) < 1e-4 ? (by - ay) * (c.zemin ? c.isaret : 1) * (c.zemin ? 1 : Math.sign(by - ay)) : (by - ay) * Math.sign(bx - ax)
          if (yuk <= 0) continue              // sağa doğru inen yüz: engel değil
          // zincirin tepesi: ardışık dik parçalar tek duvardır
          let lo = Math.min(ay, by), hi = Math.max(ay, by)
          for (let s = 1; s >= -1; s -= 2) for (let j = i + s, m = 0; j >= 0 && j < son && m < 24 && !c.olu[j]; j += s, m++) {
            const ey = c.y[j + 1] - c.y[j], ex = c.x[j + 1] - c.x[j]
            if (Math.abs(ey) <= DIK * Math.abs(ex)) break
            lo = Math.min(lo, c.y[j], c.y[j + 1]); hi = Math.max(hi, c.y[j], c.y[j + 1])
          }
          if (lo <= y + alt && hi > y + ust) r = Math.max(xa, sol)
        }
      }
    }
    return r
  }
  // En yakın basılabilir nokta (mıknatıs)
  _yakin(X, Y, r, haric) {
    let e = r * r, v = false
    for (const c of this.liste) {
      if (c === haric || !c.canli || X < c.x0 - r || X > c.x1 + r || Y < c.y0 - r || Y > c.y1 + r) continue
      for (let i = 0; i < c.n - 1; i++) {
        if (c.olu[i]) continue
        const ax = c.x[i], ay = c.y[i], dx = c.x[i + 1] - ax, dy = c.y[i + 1] - ay
        if (Math.abs(dy) > DIK * Math.abs(dx)) continue
        const t = kis(((X - ax) * dx + (Y - ay) * dy) / (dx * dx + dy * dy || 1), 0, 1)
        const px = ax + dx * t, py = ay + dy * t, d = (px - X) ** 2 + (py - Y) ** 2
        if (d < e) { e = d; v = true; this.yX = px; this.yY = py }
      }
    }
    return v
  }
}
function kesiyor(ax, ay, bx, by, x0, x1, y0, y1) {   // parça ile dikdörtgen
  let t0 = 0, t1 = 1
  for (let e = 0; e < 2; e++) {
    const a = e ? ay : ax, d = e ? by - ay : bx - ax, lo = e ? y0 : x0, hi = e ? y1 : x1
    if (Math.abs(d) < 1e-9) { if (a < lo || a > hi) return false; continue }
    const u = (lo - a) / d, v = (hi - a) / d
    t0 = Math.max(t0, Math.min(u, v)); t1 = Math.min(t1, Math.max(u, v))
  }
  return t0 <= t1
}

const TARA = 0.06                             // önü yoklama aralığı
const PENCERE = 10                            // diklik ölçülen örnek sayısı

export class Govde {
  constructor(dunya, { X = 0, Y = 0 } = {}) {
    this.d = dunya; this.yon = 1; this.olaylar = []
    this.iz = new Float64Array(64)            // yoklamanın yükseklikleri
    this.t0 = { bos: 0, tur: 0, kX: 0, kY: 0, uc: false, m: 0, cizgi: null }
    this.t1 = { ...this.t0 }
    this.koy(X, Y)
  }
  // Işınla (yeniden doğuş): altında destek varsa basar
  koy(X, Y) {
    this.fX = X; this.zY = Y; this.ofs = 0; this.vx = this.vy = this.v = 0; this.egim = 0
    this.durum = 'dur'; this.kenarSure = 0; this.havaSure = 0; this.birik = 0; this.adimYol = 0
    this.mod = 0; this.kopruX = -1e9; this.kacin = 0; this.kacinX = -1e9; this.bekId = 0; this.durSure = 0; this.hop = false; this.oldu = false; this.taban = null
    this.olaylar.length = 0
    this.yerde = this.d._bul(X, Y - 0.5, Y + AYAR.kaldir, Y + AYAR.kaldir, 0)
    if (this.yerde) { this.zY = this.d.bY; this.egim = this.d.bE; this.taban = this.d.bC } else this.durum = 'hava'
    this.eX = this.fX; this.eY = this.zY
    this.X = this.fX; this.Y = this.zY
    return this
  }
  olay(ad, hiz) { this.olaylar.push({ ad, hiz }) }

  guncelle(dt, { dip = -20, hedefHiz = 2.6, dursun = false, ucus = AYAR.ucusHizi, tavan = AYAR.enHiz, hopsuz = false } = {}) {
    this.tavan = tavan; this.hopsuz = hopsuz
    this.ucus = ucus                          // bundan yavaşsa kenarda durur
    this.olaylar.length = 0
    const h = AYAR.adim
    this.birik += kis(dt || 0, 0, 0.25)
    while (this.birik >= h - 1e-9) {
      this.birik -= h
      this.eX = this.fX; this.eY = this.zY + this.ofs
      if (this.yerde) this._yer(h, hedefHiz, dursun)
      else this._hava(h, hedefHiz)
      if (!this.oldu && this.zY < dip && (this.zY < dip - 0.7 || !this.yerde && this.vy < 0 && !this.d._bul(this.fX, this.zY - 0.8, this.zY + 0.1, this.zY + 0.1, 0))) {   // çizginin üstündeyse biraz batabilir: çizgi onu taşıyor
        this.oldu = true; this.olay('dus', Math.hypot(this.vx, this.vy)) }
    }
    const a = kis(this.birik / h, 0, 1)       // ekran adımla denk gelmese de titremez
    this.X = this.eX + (this.fX - this.eX) * a
    this.Y = this.eY + (this.zY + this.ofs - this.eY) * a
    return this
  }

  // Önünü yokla. r.tur: 0 yol açık, 1 boşluk, 2 duvar ya da çok dik. r.bos: oraya kadar yatay yol
  _yokla(r, mod, L) {
    const d = this.d, iz = this.iz
    let y = this.zY, sx = this.fX, kayip = 0, c = this.taban
    r.tur = 0; r.bos = L; r.kX = -1e9; r.uc = false; r.m = Math.tan(this.egim); r.cizgi = c
    iz[0] = y
    const N = Math.min(40, Math.ceil(L / TARA))
    let egimVar = false
    for (let i = 1; i <= N; i++) {
      const x = this.fX + i * TARA
      const w = d._duvar(sx, x, y, AYAR.basamak, c && !c.zemin ? 1 : AYAR.basamak, false)
      if (w < Infinity) { r.tur = 2; r.bos = Math.max(0, w - this.fX); return r }
      if (d._bul(x, y - AYAR.inis - kayip * 0.05, y + AYAR.basamak, y + AYAR.kaldir, mod)) {
        if (kayip && r.kX < -1e8) { r.kX = x; r.kY = d.bY }
        y = d.bY; c = d.bC; sx = x; kayip = 0; iz[i] = y
        if (i >= PENCERE && y - iz[i - PENCERE] > PENCERE * TARA * TIRMAN) { r.tur = 2; r.bos = (i - PENCERE) * TARA; return r }
        if (i === 5) { r.m = (y - this.zY) / (5 * TARA); egimVar = true }
      } else {
        iz[i] = y; kayip++
        if (kayip * TARA > AYAR.kopru || i === N) {
          let a = sx, b = sx + TARA             // kenarın tam yeri
          for (let q = 0; q < 6; q++) { const m = (a + b) / 2; if (d._bul(m, y - AYAR.inis, y + AYAR.basamak, y + AYAR.kaldir, mod)) a = m; else b = m }
          if (i === N && kayip * TARA <= AYAR.kopru) {   // yoklama bitti ama boşluk belki kapanıyor: biraz daha bak
            for (let q = 1; q <= 6; q++) if (d._bul(a + q * 0.05, y - AYAR.inis, y + AYAR.basamak, y + AYAR.kaldir, mod)) {
              if (r.kX < -1e8) { r.kX = a + q * 0.05; r.kY = d.bY }
              return r
            }
          }
          r.tur = d._duvar(a - 0.02, a + 0.12, y, AYAR.basamak, 0.2, true) < Infinity ? 2 : 1
          r.bos = Math.max(0, a - this.fX); r.kenarY = y; r.cizgi = c
          r.uc = !!(c && c.acik && Math.abs(c.x[c.n - 1] - a) < 0.3)
          if (!egimVar && sx > this.fX + 0.05) r.m = (y - this.zY) / (sx - this.fX)
          return r
        }
      }
    }
    return r
  }

  // Kenarın ötesinde (ya da hemen altında) küçük bir hopla varılacak yer var mı
  _hopYeri(kx, y) {
    const d = this.d
    for (let g = 0.04; g <= AYAR.hop; g += 0.05) {
      const x = kx + g
      if (!d._bul(x, y - AYAR.hopAsagi, y + AYAR.basamak, y + AYAR.hopYukari, 0)) continue
      if (d.bC.zemin && d.bY < y - AYAR.hopAsagiZemin) continue
      const t = d.bY
      if (!d._bul(x + 0.1, t - 0.25, t + 0.25, t + 0.25, 0)) continue
      this.hX = x + 0.1; this.hY = d.bY
      return true
    }
    return false
  }

  _yer(h, hedef, dursun) {
    if (this.fX > this.kacinX && this.taban && this.taban.id !== this.kacin) this.kacin = 0
    this.d.kacin = this.kacin
    this._yerde(h, hedef, dursun)
    this.d.kacin = 0
  }
  // Beklerken (kenar, duvar, çıkmaz çizgi) ayağının altına ya da biraz üstüne daha yeni bir yol çizildiyse ona geçer
  _yeniyeGec(enAz) {
    const d = this.d, t = this.taban, Y = this.zY
    if (!t) return false
    const eski = d.kacin
    d.kacin = Math.max(enAz, t.zemin ? eski : t.id + 1)
    if (d._bul(this.fX, t.zemin ? Y - 0.02 : Y - AYAR.hopAsagi, Y + 0.1, Y + AYAR.kaldirBekle, 2) && !d.bC.zemin) {
      this.zY = d.bY; this.taban = d.bC; d.kacin = d.bC.id
      const r = this._yokla(this.t1, 0, 0.8)
      if (!r.tur || r.bos > 0.5 || r.uc) {
        this.ofs += Y - this.zY; this.kacin = d.kacin; this.kacinX = this.fX + 2.5
        this.mod = 0; this.durSure = 0
        return true
      }
      this.zY = Y; this.taban = t
    }
    d.kacin = eski
    return false
  }

  _yerde(h, hedef, dursun) {
    const d = this.d, A = AYAR
    // 1. ayağın altı. Yakında üstten geçen çizgi adamı kaldırır
    const kopruda = this.fX < this.kopruX
    if (!kopruda) {
      const pay = Math.max(0.12, 1 - Math.abs(this.ofs) / A.kaldir)
      if (d._bul(this.fX, this.zY - A.inis, this.zY + A.basamak * pay, this.zY + A.kaldir * pay, this.mod)) {
        this.ofs -= d.bY - this.zY; this.zY = d.bY; this.taban = d.bC
      } else {                                // altı silindi
        const c = Math.cos(this.egim)
        this._birak(this.v * c, Math.min(0, this.v * Math.sin(this.egim)))
        this.olay('bosluk', this.v)
        return this._hava(h, hedef)
      }
    }
    // 2. önü. En yüksek yol kapalıysa alttaki yol denenir (dik çizginin altından yenisi çizilmiş olabilir)
    const L = Math.max(0.66, this.v * this.v / (2 * A.kalemFreni) + 0.35)
    let r = this._yokla(this.t0, 0, L), hopVar = false
    this.mod = 0
    if (r.tur) {
      const q = this._yokla(this.t1, 1, L)
      if (!q.tur || q.bos > r.bos + 0.1) { r = q; this.mod = 1 }
      if (r.tur && r.bos < 0.25 && this.durSure > 0.1 && !dursun && this._yeniyeGec(0)) return
      if (this.durSure > 0.3) this.kacin = 0  // yeni yol da çıkmazsa eskiler yeniden görünür
      if (r.tur === 1 && !this.hopsuz && !(this.hopYok === d.surum && Math.abs(this.fX + r.bos - this.hopYokX) < 0.12)) hopVar = this._hopYeri(this.fX + r.bos, r.kenarY)
    }
    // beklerken çizilen yol, eski karalamalardan önce gelir
    if ((!r.tur || hopVar) && (this.durum === 'kenar' || this.durum === 'takildi') && d.sayac > this.bekId && !dursun) {
      const t = this.taban
      if (!t.zemin && t.id > this.bekId) { this.kacin = t.id; this.kacinX = this.fX + 2.5; this.bekId = d.sayac }
      else if (this._yeniyeGec(this.bekId + 1)) { this.bekId = d.sayac; return }
    }
    // 3. eğim ve hız
    const hedefE = Math.atan(kis(r.m, -1.9, 1.7))
    this.egim += (hedefE - this.egim) * (1 - Math.exp(-h * 16))
    const e = this.egim, g = A.yercekimi
    let v = this.v
    let hd = dursun ? 0 : hedef * (e > 0 ? 1 - 0.5 * Math.min(1, e / der(55)) : 1 + 0.25 * Math.min(1, -e / der(12)))
    if (e < der(-12) && !dursun) {
      v += (g * Math.sin(-e) * A.kayma - A.direnc * v * v) * h
      if (v < hd) v = Math.min(hd, v + A.ivme * h)
    } else if (v < hd) v = Math.min(hd, v + A.ivme * h)
    else v = Math.max(hd, v - (dursun ? 9 : A.surtunme + Math.max(0, g * Math.sin(e))) * h)
    v = v > this.tavan ? Math.max(this.tavan, v - 14 * h) : Math.min(v, A.enHiz)
    // 4. kenar, duvar
    const ce = Math.cos(e)
    let bekle = false
    if (r.tur && (!hopVar || dursun)) {
      const yavas = v < this.ucus || r.uc || r.tur === 2
      if (yavas) {
        const pay = r.tur === 2 ? 0.14 : A.pay
        const sinir = Math.sqrt(2 * (r.uc ? A.kalemFreni : A.fren) * Math.max(0, r.bos - pay)) / ce
        if (v > sinir) v = sinir < 0.12 ? 0 : sinir
        bekle = r.bos < pay + 0.06
      }
    }
    if (hopVar && r.bos < 0.13 && !dursun && v < this.ucus + 0.4) {
      if (this.golge || this._hopTutar(v)) return this._hopla(v)
      this.hopYok = d.surum; this.hopYokX = this.fX + r.bos; this.v = this.vx = 0; return   // tutmayacak hop: kenarda bekler
    }
    // 5. ilerle
    const dx = v * ce * h, nX = this.fX + dx, eski = this.zY
    this.v = v
    if (dx > 0) {
      const pay = Math.max(0.15, dx * 1.9 + 0.03, A.basamak - Math.abs(this.ofs))
      if (d._bul(nX, eski - A.inis - dx, eski + Math.min(pay, A.basamak), eski + Math.min(pay + 0.07, A.kaldir), this.mod)) {
        // hızla tepeden aşınca yol ayağın altından kaçıyorsa uç
        if (v > 5 && this.taban && r.tur === 0) {
          const t = 0.42 / (v * ce), b = eski + v * Math.sin(e) * t - 0.5 * g * t * t
          if (this.iz[7] < b - 0.22 && this.mod === 0) { this._birak(v * ce, v * Math.sin(e)); this.olay('firla', v); return }
        }
        this.zY = d.bY; this.taban = d.bC; this.kopruX = -1e9
      } else if (r.kX > nX && r.kX - nX < 0.5) {
        this.kopruX = r.kX; this.zY += (r.kY - this.zY) * dx / (r.kX - this.fX)
      } else if (!kopruda && (!r.tur || r.bos > dx + 0.08) && d._bul(nX + 0.035, eski - A.inis - dx, eski + A.basamak, eski + A.kaldir, this.mod)) {
        this.kopruX = nX + 0.035; this.zY += (d.bY - this.zY) * dx / (dx + 0.035)   // küçük bir çıkıntının dik yüzü: yol açık, ayak boşa düşmesin (kürenin mili)
      } else if (kopruda) { /* köprünün son adımı */ } else {
        this._birak(v * ce, v * Math.sin(e)); this.olay('firla', v)
        return
      }
      this.fX = nX
      this.ofs -= this.zY - eski - Math.tan(e) * dx
    }
    this.ofs = kis(this.ofs * Math.exp(-h * (Math.abs(this.ofs) > 0.4 ? 12 : 17)), -0.95, 0.95)
    this.vx = v * ce; this.vy = v * Math.sin(e)
    // 6. durum ve olaylar
    if (v < 0.12) this.durSure += h; else this.durSure = 0
    const once = this.durum
    if (bekle && !dursun && v < 0.3) {
      if (this.durSure > 0.05 || once === 'kenar' || once === 'takildi') {
        const yeni = r.tur === 2 ? 'takildi' : 'kenar'
        if (yeni !== once) { this.olay(yeni, 0); this.bekId = d.sayac }
        this.durum = yeni
      }
    } else if (v < 0.12) this.durum = 'dur'
    else if (e < der(-20) && v > hedef * (once === 'kay' ? 0.9 : 1.1)) this.durum = 'kay'
    else if (once === 'kay' && e < der(-8) && v > hedef * 1.2) this.durum = 'kay'
    else this.durum = e > der(once === 'tirman' ? 22 : 28) ? 'tirman' : 'kos'
    this.kenarSure = this.durum === 'kenar' ? this.kenarSure + h : 0
    if (this.durum === 'kos' || this.durum === 'tirman') {
      this.adimYol += v * h
      const boy = A.adimBoyu * (this.durum === 'tirman' ? 0.75 : 1)
      if (this.adimYol >= boy) { this.adimYol -= boy; this.olay('adim', v) }
    }
  }

  _birak(vx, vy) {
    this.yerde = false; this.vx = vx; this.vy = vy; this.durum = 'hava'; this.havaSure = 0; this.kenarSure = 0
    this.kopruX = -1e9; this.hop = false; this.zY += this.ofs; this.ofs = 0; this.taban = null; this.durSure = 0
  }
  // Hopu önce gölgede dener: karşıya basmıyorsa atlamaz
  _hopTutar(v) {
    const s = this.g2 ||= new Govde(this.d); s.golge = true; s.d = this.d; s.koy(this.fX, this.zY); s.zY = this.zY; s.ofs = this.ofs; s.hX = this.hX; s.hY = this.hY; s._hopla(v)
    const k = this.d.kacin; this.d.kacin = 0; for (let i = 0; i < 150 && !s.yerde && s.zY > this.zY - 1.3; i++) s._hava(AYAR.adim, 0)
    this.d.kacin = k
    return s.yerde && s.fX > this.fX + 0.05
  }
  _hopla(v) {
    this._birak(0, 0)
    const g = AYAR.yercekimi, dx = this.hX - this.fX, dy = this.hY - this.zY
    const t = Math.max(0.2, dx / Math.max(v, 2.4), dy > 0 ? Math.sqrt(2 * dy / g) * 1.2 + 0.05 : (1.8 + Math.sqrt(3.24 - 2 * g * dy)) / g)   // aşağıya da küçük bir sıçrayışla iner: kenara takılmaz
    this.vx = dx / t; this.vy = dy / t + 0.5 * g * t; this.v = this.vx; this.hop = true
    this.olay('firla', this.vx)
  }

  _hava(h, hedef) {
    const d = this.d, A = AYAR
    this.havaSure += h; this.durum = 'hava'
    const g = A.yercekimi * (this.hop ? 1 : Math.abs(this.vy) < 3.5 ? A.suzulme : 1)
    const Y0 = this.zY, X0 = this.fX
    let X1 = X0 + this.vx * h, Y1 = Y0 + this.vy * h - 0.5 * g * h * h
    this.vy = Math.max(-A.enDusus, this.vy - g * h)
    if (this.vx > 0 && d._duvar(X0, X1 + 0.12, Y1, A.kaldir, A.kaldir, false) < Infinity) { X1 = X0; this.vx *= Math.exp(-2 * h) }
    this.fX = X1; this.zY = Y1
    this.egim += (kis(Math.atan2(this.vy, Math.max(1, this.vx)), -0.9, 0.7) - this.egim) * (1 - Math.exp(-h * 5))
    // iniş: çizginin üstünden altına geçti mi (düşerken biraz altında kalan da alınır)
    const dx = X1 - X0, pay = this.vy < 0 ? A.kaldir : 0.04
    if (d._bul(X1, Y1, Y0 + pay + dx * DIK, Y0 + pay + dx * DIK, 0)) {
      const m = Math.tan(d.bE), Ys = d.bY
      if (this.vy < m * this.vx + 1e-6 && Y0 >= Ys - m * dx - pay) {
        const e = d.bE, c = Math.cos(e), s = Math.sin(e)
        const carpma = Math.abs(-this.vx * s + this.vy * c)
        this.v = kis(Math.max(this.vx * c + this.vy * s, this.vx * 0.45, 0), 0, A.enHiz)
        this.ofs = kis(Y1 - Ys, -A.kaldir, 0.1); this.zY = Ys; this.taban = d.bC
        this.yerde = true; this.egim = e; this.mod = 0; this.hop = false
        this.durum = e < der(-20) ? 'kay' : 'kos'; this.vx = this.v * c; this.vy = this.v * s
        this.olay('kon', carpma); this.havaSure = 0; this.adimYol = 0.3
      }
    }
  }
}

// Fizik köprü testi: node gelistirme/test_fizik.mjs [ayrıntı]
import { Dunya2B, Govde, AYAR } from './src/oyun/fizik.js'
const durumlar = []
const test = (ad, f) => durumlar.push([ad, f])
const olsun = (k, m) => { if (!k) throw new Error(m) }
const yakin = (a, b, e, m) => olsun(Math.abs(a - b) <= e, `${m}: ${a.toFixed(3)} beklenen ${b} (+-${e})`)
let tohum = 7
const rast = () => { tohum = (tohum * 1664525 + 1013904223) >>> 0; return tohum / 4294967296 }
const kur = (...z) => { const d = new Dunya2B(); d.zeminKoy(z); return d }
const ciz = (d, nk, o) => { const id = d.baslat(nk[0][0], nk[0][1], 0.8, o); for (const [x, y] of nk.slice(1)) d.uzat(id, x, y, 0.8); d.bitir(id); return id }
const hat = (a, b, n, f = () => 0) => Array.from({ length: n + 1 }, (_, i) => { const t = i / n; return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t + f(t)] })
// koştur: her karede geri çağrı; olayları ve en uçları toplar
const kos = (g, sn, o = {}, f, fps = 60) => {
  const r = { ol: {}, enV: 0, sic: 0, enY: -1e9, durum: new Set() }
  let py = g.Y, px = g.X
  for (let i = 0; i < Math.round(sn * fps); i++) {
    f && f(i / fps, g); g.guncelle(1 / fps, o)
    olsun(Number.isFinite(g.X + g.Y + g.v + g.vx + g.vy + g.egim), 'NaN')
    olsun(g.X >= px - 1e-6, 'geri gitti')
    for (const e of g.olaylar) r.ol[e.ad] = (r.ol[e.ad] || 0) + 1
    if (g.yerde) r.sic = Math.max(r.sic, Math.abs(g.Y - py) - Math.abs(g.X - px) * 1.7)
    r.enV = Math.max(r.enV, g.v); r.enY = Math.max(r.enY, g.Y); r.durum.add(g.durum); py = g.Y; px = g.X
  }
  return r
}
const DUZ = [[-2, 0], [5, 0]], UZAK = [[8, 0], [30, 0]]

test('düz koşu', () => { const g = new Govde(kur([[-2, 0], [40, 0]])), r = kos(g, 5); yakin(g.v, 2.6, 0.02, 'hız'); yakin(g.X, 12.6, 0.4, 'yol'); olsun(r.ol.adim > 15, 'adım olayı ' + r.ol.adim); olsun(g.durum === 'kos', g.durum) })
test('dursun', () => { const g = new Govde(kur([[-2, 0], [40, 0]])); kos(g, 1); kos(g, 1, { dursun: true }); olsun(g.v === 0 && g.durum === 'dur', g.durum + g.v) })
test('boşlukta durur', () => { const g = new Govde(kur(DUZ, UZAK)), r = kos(g, 6); olsun(g.durum === 'kenar', g.durum); olsun(g.X < 5 && g.X > 4.75, 'X ' + g.X); olsun(r.ol.kenar === 1, 'kenar olayı ' + r.ol.kenar); olsun(g.kenarSure > 2, 'süre') })
test('hiçbir yavaş hızda boşluğa yürümez', () => { for (let v = 0.5; v < 3.75; v += 0.25) { const g = new Govde(kur(DUZ, UZAK)); kos(g, 12, { hedefHiz: v }); olsun(g.durum === 'kenar', v + ' ' + g.durum) } })
test('köprüyle geçer', () => { const d = kur(DUZ, UZAK), g = new Govde(d); kos(g, 3); ciz(d, hat([4.8, 0.1], [8.2, 0.1], 30)); kos(g, 4); olsun(g.X > 11 && g.yerde, 'X ' + g.X) })
test('titrek çizgi', () => { const d = kur(DUZ, UZAK), g = new Govde(d); ciz(d, hat([4.8, 0], [8.2, 0], 90, () => (rast() - 0.5) * 0.12)); const r = kos(g, 6); olsun(g.X > 10, 'X ' + g.X); olsun(!r.ol.firla, 'uçtu'); olsun(r.sic < 0.06, 'sıçrama ' + r.sic) })
test('çok titrek çizgi', () => { const d = kur(DUZ, UZAK), g = new Govde(d); ciz(d, hat([4.8, 0], [8.2, 0], 60, () => (rast() - 0.5) * 0.35)); kos(g, 9); olsun(g.X > 10, 'X ' + g.X + g.durum) })
test('çok hızlı seyrek örnek', () => { const d = kur(DUZ, UZAK), g = new Govde(d), id = ciz(d, [[4.9, 0.1], [6.4, 0.7], [8.1, 0.1]]); olsun(d.noktalar(id).n > 40, 'n ' + d.noktalar(id).n); kos(g, 6); olsun(g.X > 10, 'X ' + g.X) })
test('geriye doğru çizilmiş köprü', () => { const d = kur(DUZ, UZAK), g = new Govde(d); ciz(d, hat([8.3, 0.2], [4.7, -0.2], 40)); kos(g, 6); olsun(g.X > 10, 'X ' + g.X) })
test('kesişen çizgiler', () => { const d = kur(DUZ, UZAK), g = new Govde(d); ciz(d, hat([4.8, 0], [8.2, 0], 30)); ciz(d, hat([5.5, -1.5], [7.5, 1.5], 30), { miknatis: 0 }); ciz(d, hat([5.5, 1.5], [7.5, -1.5], 30), { miknatis: 0 }); kos(g, 8); olsun(g.X > 7, 'X ' + g.X + g.durum) })
test('50 derece yokuşu çıkar', () => { const h = 3 * Math.tan(50 * Math.PI / 180), d = kur(DUZ, [[8, h], [20, h]]), g = new Govde(d); ciz(d, hat([5, 0], [8, h], 40)); const r = kos(g, 8); olsun(g.X > 9 && r.durum.has('tirman'), 'X ' + g.X); yakin(g.Y, h, 0.05, 'Y') })
test('70 derecelik yokuşta takılır', () => { const d = kur(DUZ), g = new Govde(d); ciz(d, hat([5, 0], [6, 2.75], 40)); const r = kos(g, 5); olsun(g.durum === 'takildi', g.durum); olsun(r.ol.takildi === 1, 'olay ' + r.ol.takildi); olsun(g.X < 5.1, 'X ' + g.X) })
test('dik çizginin altından yenisi çizilince yürür', () => { const d = kur(DUZ, UZAK), g = new Govde(d); ciz(d, hat([5, 0], [6, 2.75], 40)); kos(g, 4); ciz(d, hat([4.9, 0], [8.1, 0.1], 40)); kos(g, 5); olsun(g.X > 9, 'X ' + g.X + g.durum) })
test('basamak 0.35 çıkar', () => { const g = new Govde(kur([[-2, 0], [5, 0], [5, 0.35], [20, 0.35]])), r = kos(g, 4); olsun(g.X > 7, 'X ' + g.X); yakin(g.Y, 0.35, 0.01, 'Y'); olsun(r.sic < 0.08, 'sıçrama ' + r.sic) })
test('duvar 0.6 takılır, rampayla aşar', () => { const d = kur([[-2, 0], [5, 0], [5, 0.6], [20, 0.6]]), g = new Govde(d); kos(g, 4); olsun(g.durum === 'takildi', g.durum); ciz(d, hat([4.2, 0], [5.3, 0.7], 20)); kos(g, 3); olsun(g.X > 6, 'X ' + g.X + g.durum) })
test('ayrı kutu engel olur', () => { const g = new Govde(kur([[-2, 0], [20, 0]], [[5, 0], [5, 1], [6, 1], [6, 0]])); kos(g, 4); olsun(g.durum === 'takildi' && g.X < 5, g.durum + g.X) })
test('kayma ve uçma', () => { const d = kur([[-2, 6], [0.5, 6]], [[-2, 0], [40, 0]]), g = new Govde(d, { X: 0, Y: 6 }); ciz(d, [...hat([0.5, 6], [6, 2], 40), ...hat([6, 2], [7.5, 2.3], 10).slice(1)]); const r = kos(g, 6); olsun(r.durum.has('kay'), 'kaymadı'); olsun(r.enV > 5 && r.enV <= 9, 'hız ' + r.enV); olsun(r.ol.firla >= 1 && r.ol.kon >= 1, JSON.stringify(r.ol)); olsun(g.yerde, 'yerde değil') })
test('uçarak boşluk aşar', () => { const d = kur([[-2, 5], [0.5, 5], [5.5, 0.5], [7, 0.6]], [[10, 0], [40, 0]]), g = new Govde(d, { X: 0, Y: 5 }); const r = kos(g, 5); olsun(g.X > 10 && g.yerde && !r.ol.dus, 'X ' + g.X + ' ' + g.Y) })
test('havadayken altına çizilen çizgi tutar', () => { const d = kur([[-2, 5], [0.5, 5], [5.5, 0.5], [7, 0.6]]), g = new Govde(d, { X: 0, Y: 5 }); let id = 0; const r = kos(g, 3, {}, () => { if (g.durum === 'hava' && g.X > 7) { if (!id) id = d.baslat(g.X + 0.3, g.Y - 0.5); else if (g.X < 11) d.uzat(id, g.X + 1.6, -0.6) } }); olsun(r.ol.kon >= 1 && !r.ol.dus && g.yerde, JSON.stringify(r.ol) + g.Y) })
test('çizilirken üstünde koşar', () => { const d = kur(DUZ), g = new Govde(d); kos(g, 3); const id = d.baslat(4.9, 0.05); kos(g, 4, {}, t => d.uzat(id, 4.9 + t * 2.2, 0.05 + 0.3 * Math.sin(t * 2))); olsun(g.X > 12 && g.yerde, 'X ' + g.X); d.bitir(id) })
test('hızlı kayarken kalemi geçmez', () => { const d = kur([[-2, 0], [0.5, 0]]), g = new Govde(d), id = d.baslat(0.5, 0); const r = kos(g, 4, {}, t => { if (t < 3) d.uzat(id, 0.5 + t * 2.5, -t * 2) }); olsun(!r.ol.firla && g.yerde, JSON.stringify(r.ol)); olsun(g.X > 7, 'X ' + g.X) })
test('altı silinince düşer', () => { const d = kur(DUZ, UZAK), g = new Govde(d); const id = ciz(d, hat([4.8, 0], [8.2, 0], 40)); while (g.X < 6.4) g.guncelle(1 / 60); const s = d.silBolge(5.5, 7.8); olsun(s.length === 1 && s[0].id === id && s[0].b > s[0].a, 'aralık'); const r = kos(g, 4, { dip: -10 }); olsun(r.ol.dus === 1 && g.oldu, JSON.stringify(r.ol)); olsun(d.destek(5.2, -0.5, 0.5) && !d.destek(6.5, -0.5, 0.5) && d.destek(7.95, -0.5, 0.5), 'kalan parçalar') })
test('sil(id) sonrası düşer', () => { const d = kur(DUZ), g = new Govde(d), id = ciz(d, hat([4.9, 0], [12, 0], 40)); while (g.X < 8) g.guncelle(1 / 60); d.sil(id); kos(g, 0.5); olsun(g.durum === 'hava' && g.Y < -0.5, g.durum) })
test('üstten çekilen çizgi adamı alır', () => { const d = kur([[-2, 0], [30, 0]]), g = new Govde(d); kos(g, 0.5, { dursun: true }); ciz(d, hat([-0.8, 0.25], [6, 1.2], 40), { miknatis: 0 }); const r = kos(g, 2); olsun(g.Y > 0.7, 'Y ' + g.Y); olsun(r.sic < 0.12, 'sıçrama ' + r.sic) })
test('0.6 uzaktan başlayan çizgiye hop', () => { for (const [dx, dy] of [[0.6, 0], [0.55, 0.45], [0.5, -0.5], [0.3, 0.5], [0.1, -0.6], [0.6, -0.3]]) { const d = kur(DUZ), g = new Govde(d); kos(g, 3); ciz(d, hat([5 + dx, dy], [12, dy], 40), { miknatis: 0 }); kos(g, 2.5); olsun(g.X > 7 && g.yerde, `${dx},${dy}: X ${g.X} ${g.durum}`) } })
test('mıknatıs iki ucu bağlar', () => { const d = kur(DUZ, UZAK), id = ciz(d, hat([5.3, 0.3], [7.7, -0.3], 30)), k = d.noktalar(id); yakin(Math.hypot(k.x[0] - 5, k.y[0]), 0, 0.02, 'baş'); yakin(Math.hypot(k.x[k.n - 1] - 8, k.y[k.n - 1]), 0, 0.02, 'son'); for (let i = 1; i < k.n; i++) olsun(Math.hypot(k.x[i] - k.x[i - 1], k.y[i] - k.y[i - 1]) < 0.2, 'kopuk') })
test('çizgi oyuncunun çizgisi kalır', () => { const d = new Dunya2B(), f = x => 0.6 * Math.sin(x * 1.5), id = ciz(d, Array.from({ length: 121 }, (_, i) => [i * 0.05, f(i * 0.05)])), k = d.noktalar(id); let en = 0; for (let i = 0; i < k.n; i++) en = Math.max(en, Math.abs(k.y[i] - f(k.x[i]))); olsun(en < 0.05, 'sapma ' + en) })
test('alttan geçerken takılmaz', () => { const d = kur([[-2, 0], [30, 0]], [[3, 0.9], [8, 0.9]]), g = new Govde(d); ciz(d, hat([9, 0.6], [12, 2], 30), { miknatis: 0 }); const r = kos(g, 6); olsun(g.X > 13 && r.enY < 0.05, 'X ' + g.X + ' Y ' + r.enY) })
test('destek ve 67 derece', () => { const d = kur([[0, 0], [4, 0]], [[0, 1], [4, 2]], [[1, 0], [2, 2.6]]); yakin(d.destek(2, -1, 5).Y, 1.5, 1e-4, 'en yüksek'); yakin(d.destek(2, -1, 1).Y, 0, 1e-4, 'aralık'); olsun(d.destek(9, -5, 5) === null, 'null'); yakin(d.destek(1.5, 0.5, 1.2) ? 9 : 0, 0, 0, 'dik') })
test('silinir zemin parça parça silinir', () => { const d = new Dunya2B(); d.zeminKoy([[[0, 0], [10, 0]]], { silinir: true }); d.zeminKoy([[[0, -3], [10, -3]]]); d.silBolge(4, 5); olsun(d.destek(3.5, -1, 1) && !d.destek(4.5, -1, 1) && d.destek(5.5, -1, 1) && d.destek(4.5, -4, -2), 'silme') })
test('silme bölgesi Y sınırına uyar', () => { const d = new Dunya2B(); ciz(d, hat([0, 0], [6, 0], 20)); ciz(d, hat([0, 3], [6, 3], 20)); d.silBolge(2, 3, 2, 4); olsun(d.destek(2.5, -1, 1) && !d.destek(2.5, 2, 4), 'Y') })
const sahneKos = fps => { tohum = 99; const d = kur([[-2, 6], [0.5, 6], [6, 1.5], [8, 1.7]], [[10.5, 0], [16, 0.4], [16, 0.7], [18, 0.7]]); ciz(d, hat([17.9, 0.6], [24, 3], 50, () => (rast() - 0.5) * 0.05)); const g = new Govde(d, { X: 0, Y: 6 }), r = []; for (let s = 0; s < 8; s++) { for (let i = 0; i < fps; i++) g.guncelle(1 / fps); r.push(g.X, g.Y) } return r }
test('15, 60, 144 fps aynı sonuç', () => { const a = sahneKos(15), b = sahneKos(144), c = sahneKos(60); a.forEach((v, i) => { yakin(v, b[i], 2e-3, '144 #' + i); yakin(v, c[i], 2e-3, '60 #' + i) }); olsun(a[14] > 20, 'X ' + a[14]) })
test('144 fps akıcı (adım titremesi yok)', () => { const g = new Govde(kur([[-2, 0], [40, 0]])); kos(g, 2, {}, null, 144); let p = g.X, lo = 9, hi = 0; for (let i = 0; i < 100; i++) { g.guncelle(1 / 144); lo = Math.min(lo, g.X - p); hi = Math.max(hi, g.X - p); p = g.X } olsun(hi - lo < 1e-4, `${lo} ${hi}`) })
test('koy ile yeniden doğar', () => { const d = kur(DUZ), g = new Govde(d); ciz(d, hat([4.9, 0], [6, 0], 9)); kos(g, 2); g.koy(1, 0.2); olsun(g.yerde && g.X === 1 && Math.abs(g.Y) < 1e-6 && g.v === 0, 'koy') })
test('rastgele 300 çizgi: NaN yok, takılı kalan yeni çizgiyle kurtulur', () => {
  tohum = 2024
  let kurtulan = 0, bekleyen = 0
  for (let tur = 0; tur < 30; tur++) {
    const d = kur([[-2, 0], [3, 0]]), g = new Govde(d)
    for (let k = 0; k < 10; k++) {
      let x = rast() * 12, y = (rast() - 0.5) * 4, a = (rast() - 0.5) * 3
      const n = 3 + (rast() * 40 | 0), id = d.baslat(x, y, rast())
      kos(g, 0.4, {}, () => { a += (rast() - 0.5) * 1.2; x += Math.cos(a) * 0.25; y += Math.sin(a) * 0.25; if (rast() < n / 40) d.uzat(id, x, y, rast()) })
      d.bitir(id)
      if (rast() < 0.2) d.silBolge(rast() * 12, rast() * 12, -1, 1)
    }
    kos(g, 6); if (g.durum === 'hava') kos(g, 4)
    if (g.oldu) continue
    olsun(g.durum === 'kenar' || g.durum === 'takildi', 'tuhaf durum ' + g.durum + ' v ' + g.v)
    bekleyen++
    const X = g.X, Y = g.Y
    ciz(d, hat([X - 0.2, Y + 0.05], [X + 8, Y + 0.3], 30))
    kos(g, 4)
    if (g.X > X + 1.5) kurtulan++; else if (process.argv[2]) console.log('   tur', tur, X, Y, g.X, g.Y, g.durum)
  }
  olsun(kurtulan === bekleyen, `kurtulan ${kurtulan}/${bekleyen}`)
})
test('bozuk girdi', () => { const d = kur(DUZ), g = new Govde(d), id = d.baslat(5, 0); d.uzat(id, NaN, 1); d.uzat(id, Infinity, 1); d.uzat(id, 5, 0); d.uzat(99, 1, 1); d.bitir(id); d.bitir(id); d.sil(77); g.guncelle(0); g.guncelle(NaN); g.guncelle(5); kos(g, 3) })
test('hız: 40 çizgi, 5000 parça, kare 0.2 ms altı', () => {
  const d = kur([[-2, 0], [5, 0]])
  let say = 0
  for (let k = 0; k < 40; k++) { const id = ciz(d, hat([5 + k * 0.4, 0.02 * k], [14 + k * 0.4, 0.02 * k], 60, () => (rast() - 0.5) * 0.05), { miknatis: 0 }); say += d.noktalar(id).n }
  const g = new Govde(d); kos(g, 1)
  let en = 0, top = 0, kare = 0
  for (let q = 0; q < 6; q++) { g.koy(0, 0); for (let i = 0; i < 500; i++) { const t = performance.now(); g.guncelle(1 / 60); const s = performance.now() - t; top += s; kare++; en = Math.max(en, s) } }
  g.koy(4.9, 0)
  console.log(`   parça ${say}, ortalama ${(top / kare).toFixed(4)} ms, en çok ${en.toFixed(2)} ms`)
  olsun(say >= 5000 && top / kare < 0.2, 'yavaş')
})

let kotu = 0
for (const [ad, f] of durumlar) try { f(); console.log('GEÇTİ  ' + ad) } catch (e) { kotu++; console.log('KALDI  ' + ad + ' :: ' + (e.message || e) + (e.message && process.argv[2] ? '\n' + e.stack : '')) }
console.log(`${durumlar.length - kotu}/${durumlar.length}`)
process.exit(kotu ? 1 : 0)

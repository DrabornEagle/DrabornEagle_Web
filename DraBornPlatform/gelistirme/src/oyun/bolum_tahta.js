// 1. bölüm: tahtanın yüzeyi. Oyunun ilk dakikası. Kafa, ilk boşluk, rampa, silgi, çerçevenin dışı.
import * as THREE from 'three';
import { Hat } from './hat.js';
import { TAHTA } from '../cekirdek/dunya.js';
export const U = 0.20, X0 = -2.0, Y0 = 1.10;                          // adam boyu (m); X=0'ın dünyadaki x'i; Y=0'ın yüksekliği
const V = (x, y, z) => new THREE.Vector3(x, y, z), gx = x => (x - X0) / U, gy = y => (y - Y0) / U, kis = (x, a, b) => x < a ? a : x > b ? b : x, yum = (a, b, x) => { const t = kis((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
// elle çekilmiş zemin çizgisi: düz ama insan eli
const cizgi = (xa, ya, xb, yb, toh = 1) => { const n = Math.max(6, Math.round(Math.abs(xb - xa) / 0.03)), o = []; for (let i = 0; i <= n; i++) { const t = i / n, x = xa + (xb - xa) * t; o.push([gx(x), gy(ya + (yb - ya) * t + 0.0035 * Math.sin(x * 9 + toh * 2.1) + 0.0018 * Math.sin(x * 27 + toh * 5.3))]); } return o; };
export const CERCEVE_X = gx(TAHTA.x1 + TAHTA.cerceve);                // çerçevenin dış kenarı (oyun X'i)
export function bolumTahta(o) {
  const hat = new Hat([[X0, Y0, TAHTA.z + 0.001], [TAHTA.x1, Y0, TAHTA.z + 0.001], [TAHTA.x1 + 0.02, Y0, TAHTA.cerceveZ + 0.012], [3.4, Y0, 0.16]], { u: U, taraf: 1 });
  const zemin = [cizgi(-1.98, 1.10, -0.66, 1.10, 1), cizgi(0.00, 1.10, 0.40, 1.10, 2), cizgi(0.76, 1.42, 1.10, 1.42, 3), cizgi(1.66, 1.24, 2.02, 1.24, 4)];
  const dikey = (o.oyun?.oran ?? 2) < 1, BASLIK = { metin: 'Tebeşir', x: dikey ? -1.72 : -0.98, y: dikey ? 1.79 : 1.70, boy: dikey ? 0.12 : 0.165, kalin: dikey ? 0.0135 : 0.0165 };     // dik ekranda başlık adamın üstüne gelir, kesilmez
  let okT = 0, okVar = false, okBas = 0, masal = null; void okBas; let cizT = 0, cizBek = false, sevindi = false, omuzT = -9, gidik = false;
  return {
    ad: 'tahta', hedefHiz: 2.75, yuzey: 'tahta', ortam: 'sinif', muzik: 'tahta', muzikGuc: 0.55, hat, zemin, silinirZemin: true, basla: { X: gx(-1.62), Y: 0 }, bitis: CERCEVE_X + 0.25, dip: gy(TAHTA.y0 + 0.03),
    duraklar: [{ X: gx(-1.62), Y: 0 }, { X: gx(0.12), Y: gy(1.10) }, { X: gx(0.86), Y: gy(1.42) }, { X: gx(1.74), Y: gy(1.24) }],
    tebesirler: [], T: () => 0, cerceveX: gx(TAHTA.x1 - 0.004), disari: false,
    // başlık açılışta silik bir iz; adam canlanıp el sallarken kendiliğinden yeniden, parlak yazılır
    /** Açılış: masal onun derdini söyler. Kafa çizilince söz artık doğru değildir, harfler toza döner */
    basladi(oy) { if (oy.kafalar.length) return; const A = dikey ? { x: -1.739, y: 1.549, boy: 0.031, ara: 0.074 } : { x: -1.420, y: 1.412, boy: 0.047, ara: 0.088 }; masal = [['Bir varmış,', 0.45, 0.75], ['kafası', 1.35, 0.45], ['yokmuş.', 1.90, 0.50]].map(([m, bekle, sure], i) => oy.yaz(m, { x: A.x, y: A.y - i * A.ara, boy: A.boy, kalin: A.boy * 0.125, sure, bekle, tohum: 11 + i * 6 })); },
    uyanIlk: 3.3, ilkKafa(oyun) { if (masal) { const S = new Set(masal.flatMap(Y => Y.e)); oyun.b.elIz = oyun.b.elIz.filter(e => !S.has(e)); oyun.yazilar = oyun.yazilar.filter(Y => !masal.includes(Y)); for (const e of S) for (let i = 0; i < e.n.length; i += 5) oyun.c3?.toz?.(gx(e.n[i][0]), gy(e.n[i][1]), hat, { n: 7, vx: 0.5, vy: 0.35 }); if (S.size) oyun.olay('toz_oldu', { siddet: 0.45 }); masal = null; } oyun.yaz('Tebeşir', { ...BASLIK, sure: 1.1, bekle: 2.7 }); },
    baslik: { ...BASLIK, kalin: 0.0150, silik: 0.17 },
    cizgiBasladi(L, oy) { cizBek = oy.asama === 'oyna' && oy.g.durum === 'kenar'; },      // beklerken çizildi: yol olursa sevinir
    cizgiBitti(L, oy) { if (oy.asama === 'oyna') cizT = oy.ta; },
    kapat() { o.oyun?.adam && (o.oyun.adam.ruh = 'sakin'); },
    // silgi: adam üçüncü basamağa varınca uyanır, soldan sağa zikzak silerek gelir
    silgi: { uyanX: gx(0.18), hiz: 0.92, hizCok: 2.3, geri: 5.6, bas: gx(-2.02), son: gx(2.03) },
    botSon: [gx(2.62), gy(1.36)],
    /** Çizdiğine tepki: yol olduysa sevinir, olmadıysa omuz silker; silgi yakınken gözü korkudan büyür */
    _ruh(oy) {
      const a = oy.adam, g = oy.g, D = oy.silgiD; if (!a) return; a.ruh = D && D.t > 0.5 && g.X - D.X < 3.4 && oy.asama === 'oyna' ? 'korku' : 'sakin';
      if (a.jAd === 'gidik') { if (!gidik) { gidik = true; oy.ses?.olay?.('sevin', { siddet: 0.45 }); } } else gidik = false;
      if (!cizT || oy.aktif || oy.asama !== 'oyna') return; const q = oy.ta - cizT; if (g.v > 0.5) { cizT = 0; if (cizBek && !sevindi) { sevindi = true; a.jest?.('sevin', 1.15); oy.ses?.olay?.('sevin', {}); } } else if (q > 0.9) { cizT = 0; if (g.durum === 'kenar' && oy.ta - omuzT > 4 && !a.jestVar) { omuzT = oy.ta; a.jest?.('omuz'); } }
    },
    /** Çerçevenin dibinde bekleyene ipucu: yeşil duvara elle çizilmiş küçük bir ok */
    guncelle(dt, oy) {
      this._ruh(oy);
      if (okVar || !oy.c3) return; const g = oy.g; if (oy.asama === 'oyna' && g.X > gx(1.80) && !oy.aktif && Math.abs(g.v) < 0.2) { okT += dt; if (okT > 2.6) { okVar = true; okBas = oy.ta; } } else okT = 0;
      if (okVar) { const Y0k = gy(1.36), a = CERCEVE_X + 0.75, V1 = [[a, Y0k - 0.02], [a + 0.5, Y0k + 0.10], [a + 1.0, Y0k + 0.12], [a + 1.55, Y0k + 0.03]], V2 = [[a + 1.18, Y0k + 0.33], [a + 1.58, Y0k + 0.02], [a + 1.12, Y0k - 0.22]]; for (const v of [V1, V2]) { const id = oy.c3.ekle({ hat, kalin: 0.045 }); for (let i = 1; i < v.length; i++) for (let j = 0; j <= 6; j++) { const t = j / 6; oy.c3.uzat(id, v[i - 1][0] + (v[i][0] - v[i - 1][0]) * t, v[i - 1][1] + (v[i][1] - v[i - 1][1]) * t, 0.6); } oy.c3.bitir(id); } oy.ses?.olay?.('yazi', { x: 0.4 }); oy.adam.jest?.('isaret'); }
    },
    kamera(k) {
      const oran = k.oran, dik = yum(1.2, 0.7, oran), acilis = k.acilis ?? 1, kafa = k.kafa ?? 0, ax = k.X * U + X0, ay = k.Y * U + Y0;     // acilis 0: sınıfın bütünü, 1: oyun; kafa 1: başsız gövdeye yakın plan
      const son = yum(gx(1.45), gx(2.0), k.X), td = (k.tehdit || 0) * (1 - 0.5 * son); let gen = 2.36 + 0.72 * son + 0.50 * td, x = kis(ax + 0.62 - 0.56 * td, -0.93, 1.62) + 0.42 * son, y = 1.415 - 0.10 * son;
      gen += (1.14 - gen) * kafa; x += (ax + 0.17 - x) * kafa; y += (ay + 0.160 - y) * kafa;
      const dUst = 0.6115, d1 = gen / (dUst * Math.max(oran, 1.6)), d2 = (1.62 + (0.45 - 1.62) * kafa) / (dUst * Math.min(oran, 1.6)); let d = d1 + (Math.max(d1, d2) - d1) * dik; x += (ax + 0.28 - 0.24 * kafa - 0.20 * td * (1 - kafa) - x) * dik; y += 0.025 * kafa * dik;
      const g = 1 - acilis; d += (2.80 + 1.70 * dik - d) * g; x += (-0.70 - 0.62 * dik - x) * g; y += (1.42 + 0.05 * dik - y) * g;
      const p = V(x + 0.10 * g - 0.16 * son, y + 0.015, TAHTA.z + d), h = V(x + 0.10 * son, y, TAHTA.z);
      p.x += 0.012 * Math.sin(k.t * 0.31) * d; p.y += 0.007 * Math.sin(k.t * 0.43 + 1) * d;                                   // elde kamera nefesi
      return { p, h, fov: 34, a: 0.010, odak: p.distanceTo(V(p.x, p.y, TAHTA.z)), e: 0.52 };
    },
  };
}

// İleri bakış: adamın önünde yol açık mı, duvar mı var, boşluk mu? Duvarın dibine kadar gidip sıkışmasın diye, rampa sığacak kadar geride durur.
const G = { adim: 0.06, cik: 0.38, in_: 0.42 };
export function ileriBak(d, X, Y, menzil = 4.6, o = {}) {
  let x = X, y = Y; o.X = x; o.Y = y; o.h = 0; o.tur = 'acik';
  while (x < X + menzil) {
    const q = d.destek(x + G.adim, y - G.in_, y + G.cik); if (q) { x += G.adim; y = q.Y; continue; }
    if (d.destek(x + G.adim * 2, y - G.in_, y + G.cik)) { x += G.adim * 2; continue; }
    o.X = x; o.Y = y; let w = null, i0 = 1; for (; i0 < 5 && !w; i0++) w = d.destek(x + G.adim * i0, y + G.cik, y + 7); i0--; if (w && d.cizgiler.get(w.id)?.zemin && (i0 === 1 || !d.destek(x + G.adim * i0, y - G.in_, y + G.cik))) { let t = w.Y, k = i0, bos = 0; for (let i = i0; i < 26; i++) { const z = d.destek(x + G.adim * i, t - 0.1, t + 1.2); if (!z) { if (++bos > 3) break; continue; } bos = 0; t = Math.max(t, z.Y); k = i; if (t - z.Y > 0.25) break; } o.h = t - y; o.tepe = x + G.adim * k; o.tur = 'duvar'; return o; }
    o.tur = 'bosluk'; return o;
  }
  return o;
}
export const duvarPayi = h => Math.min(3.4, h / 0.92 + 0.35);
/** Adam beklerken: oyuncunun çizdiği yola nereden binebilir? En ucuz yer: { X, Y, dy (ayaktan yükseklik) } ya da null. Çizgi engelin (hedefX) ötesine uzanmalı. */
export function binis(d, X, Y, hedefX, o = {}, denendi = null) {
  let en = 3.2, bul = false; for (const c of d.cizgiler.values()) { if (c.zemin || !c.canli || denendi?.get(c.id) > 2 || c.x1 < Math.min(hedefX + 0.25, X + 1.2) || c.x0 > X + 2.5) continue;
    for (let i = 0; i < c.n; i += 1) { if (c.olu[i] && c.olu[Math.max(0, i - 1)]) continue; const x = c.x[i], y = c.y[i]; if (x < X - 5 || x > Math.min(hedefX + 0.6, X + 2.5)) continue; const dy = y - Y; if (dy < -0.45 || dy > 1.22) continue; if (c.x1 - x < 0.7) continue; const m = Math.abs(x - X) * (x > X ? 0.55 : 0.8) + Math.max(0, dy - 0.3) * 0.55; if (m < en) { en = m; bul = true; o.X = x; o.Y = y; o.dy = dy; o.id = c.id; } } }
  return bul ? o : null;
}

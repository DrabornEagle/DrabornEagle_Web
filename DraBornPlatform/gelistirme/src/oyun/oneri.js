// Yazısız yardım: adamın önündeki engeli ya da boşluğu geçebilecek bir yolun kesik çizgisi. Yalnız uzun süre ilerleyemeyene gösterilir.
import { ileriBak } from './bakis.js';
/** o: Oyun. Dönen: [[X, Y], ...] (0,08 adım boyu aralıkla) ya da null */
export function oneriYol(o) {
  const g = o.g, Z = o.bol.zemin, son = o.bol.botSon, b = ileriBak(o.d, g.X, g.Y, 4.4, {}); if (b.tur === 'acik') return null; const S = 0.78, duvar = b.tur === 'duvar';
  const tav = X => { let y = -1e9; for (const z of Z) for (let i = 1; i < z.length; i++) { const [ax, ay] = z[i - 1], [cx, cy] = z[i]; if (X < ax || X > cx) continue; y = Math.max(y, ay + (cy - ay) * (cx > ax ? (X - ax) / (cx - ax) : 1)); } return y; };
  const x0 = duvar ? g.X + 0.05 : b.X - 0.25, y0 = duvar ? g.Y : b.Y; let x1 = null, y1 = 0;
  for (let X = b.X + (duvar ? 0.2 : 0.35); X < b.X + 14; X += 0.06) { const y = tav(X); if (y < -1e8) continue; let duz = true; for (let q = 0.06; q < 0.55; q += 0.12) if (Math.abs(tav(X + q) - y) > 0.16) duz = false; if (duz && (!duvar || Math.abs(y - b.Y) < 0.9 && X > b.tepe)) { x1 = X + 0.3; y1 = tav(x1); break; } }
  if (x1 === null) { if (!son) return null; [x1, y1] = son; } const n = Math.ceil((x1 - x0) / 0.08), tepe = [], yol = []; for (let i = 0; i <= n; i++) tepe.push(tav(x0 + (x1 - x0) * i / n));
  for (let i = 0; i <= n; i++) { const t = i / n, e = t * t * (3 - 2 * t); let y = y0 + (y1 - y0) * e + 0.05; for (let j = 0; j <= n; j++) if (tepe[j] > -1e8) y = Math.max(y, tepe[j] + (j === 0 || j === n ? 0.04 : 0.11) - S * Math.abs(i - j) * (x1 - x0) / n); yol.push([x0 + (x1 - x0) * t, y]); } return yol;
}

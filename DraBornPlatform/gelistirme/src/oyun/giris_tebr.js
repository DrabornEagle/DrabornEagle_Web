// Geliştirme: eldeki ve toplanacak tebeşir, adamın okunurluğu, yardım çizgisi; dört dünya parçası art arda (robotla)
import { baslat } from './baslat.js'; import { KUR } from './kur.js'; import { botla } from './baslat_bot.js'; import { KAFA1 } from './bot.js';
const S = [[0, 1, 5.0, 0], [4.2, 1, 17.5, 1], [9.2, 2, 84, 0], [13.4, 2, 96, 1], [18.4, 3, 0, 1]];   // an, bölüm, X, robot
baslat({ ...KUR, hazirOnce: o => {
  const kf = KAFA1.map(z => ({ x: z.map(q => q[0]), y: z.map(q => q[1]), p: z.map(() => 0.8) })); o.adam.kafaKoy(kf); o.kafalar.push(kf); o.acilis = 1; o.bas0 = true; let n = -1, t = 0;
  const bot = botla(o, { kaydet: false }), adim = bot.adim.bind(bot), tik = o.tik.bind(o); bot.adim = dt => { if (n < 0 || S[n][3]) adim(dt); else { const g = o.g; bot.gitE(0.62, 0.42 + 0.02 * Math.sin(t * 2)); } };
  const zem = X => { for (let d = 0; d < 4; d += 0.1) for (const x of [X + d, X - d]) { const y = o._zeminY(x, 1e9); if (y !== null && y !== undefined && y > -50) return [x, y]; } return [X, 0]; };
  const ac = i => { const [, b, X, r] = S[i]; bot.plan = null; bot.sakin = 0; o.imlec.bas = false; o.bolumAc(b); o.asama = 'oyna'; o.tebesir = 0.55; if (X) { const [x, y] = zem(X); o.g.koy(x, y + 0.05); o.enX = o.kX = x; o.kY = y; } o.kv = null; if (b === 2) o.bol.tehlikeX = X - 9; n = i; };
  o.tik = dt => { t += Math.min(dt, 0.05); if (n + 1 < S.length && t >= S[n + 1][0]) ac(n + 1); tik(dt); if (n >= 0 && !S[n][3] && o.onr && !o.onr.y && o.onr.t > 0.5 && o.onr.t < 4.8) o.onr.t = 4.8; o.durum.n = n; };
} });

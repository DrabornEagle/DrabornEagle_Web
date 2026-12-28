// Boğaz bölümü gerçek oyunla: robot oynar, her boşlukta başka türlü bir çizgi çeker.
import { baslat } from './baslat.js'; import { botla } from './baslat_bot.js'; import { bolumBogaz } from './bolum_bogaz.js'; import { Cizgi3B } from './cizgi3b.js';
import * as gok from '../sahne/gok.js'; import * as sokak from '../sahne/sokak.js'; import * as bogaz from '../sahne/bogaz.js'; import * as tahta from '../nesne/tahta.js'; import * as tebesir from '../nesne/tebesir.js';
import * as galaksi from '../sahne/galaksi.js'; import { bolumUzay } from './bolum_uzay.js';
import { Govde } from './fizik.js';
import P from './dene_bogazoyun.json';
const SEK = { duz: () => 0, kemer: f => 1.7 * Math.sin(Math.PI * f), dalga: f => 0.40 * Math.sin(f * Math.PI * 6) * Math.min(1, 6 * f, 6 * (1 - f)) + 0.25 * Math.sin(Math.PI * f), dus: f => 0 };
baslat({ moduller: { gok, sokak, bogaz, tahta, tebesir, ...(P.uzay ? { galaksi } : {}) }, C3: Cizgi3B, bolumler: P.uzay ? [bolumBogaz, bolumUzay] : [bolumBogaz], hazirOnce: o => { const bot = botla(o, { kaydet: false, hizi: P.hiz || 8, bekle: 0.15 }), eski = bot.kopru.bind(bot); let i = 0;
  if (P.yeniden) setTimeout(() => o.bolumAc(0), P.yeniden * 1000);
  if (P.X) { let y = 0; for (const z of o.bol.zemin) for (const q of z) if (Math.abs(q[0] - P.X) < 0.25) y = q[1]; o.g = new Govde(o.d, { X: P.X, Y: y + 0.05 }); o.kY = y; o.bol.duraklar.unshift({ X: P.X, Y: y }); o.enX = o.kX = P.X; }
  bot.kopru = () => { const y = eski(); if (!y) return null; if (bot.sakin <= bot.bekle) return y; const s = P.sekil[i++ % P.sekil.length], f0 = SEK[s]; return s === 'dus' ? y.slice(0, 14) : y.map(([X, Y], j) => [X, Y + f0(j / (y.length - 1))]); }; } });

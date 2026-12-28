// Gösteride adamın beklediği yerler: girdi dosyasını oynatır, hızın düştüğü aralıkları yazar
import fs from 'node:fs'; import { oyunKur } from './vekil.js';
const S = JSON.parse(process.env.GOS || '{}'), g = JSON.parse(fs.readFileSync(S.dene, 'utf8')).girdi; const rast = t => () => { t = (t * 16807) % 2147483647; return t / 2147483647; };
Math.random = rast(4242); const o = oyunKur({}); o.tik(0.016); o.ciz(); let i = 0, t = 0, son = [0.5, 0.5], b0 = -1, xs = 0; const top = {}, L = [];
while (t < 75) { while (i < g.length && g[i].t <= t) { const e = g[i++]; if (e.fare) { son = e.fare; o.imlecGit(...son); } if (e.basili === true) o.basla_(...son, false); if (e.basili === false) o.birak_(); } o.tik(1 / 60); o.ciz(); t += 1 / 60; const y = o.asama === 'oyna' && !o.bol.kendiFizik && Math.abs(o.g.vx ?? o.g.v) < 0.6; if (y && b0 < 0) { b0 = t; xs = o.g.X; } if (!y && b0 >= 0) { if (t - b0 > 0.15) { L.push(`${o.bol.ad} X${xs.toFixed(1)} ${b0.toFixed(1)}sn ${(t - b0).toFixed(2)}`); top[o.bol.ad] = (top[o.bol.ad] || 0) + t - b0; } b0 = -1; } }
console.log(JSON.stringify(top)); console.log(L.join('\n'));

// Geliştirme: bölüm geçişlerini arka arkaya gerçek yoldan geçirir, takılmaları ölçer (giris_akis.json: { bas, son })
import { baslat } from './baslat.js'; import { KUR } from './kur.js'; import { KAFA1 } from './bot.js'; import P from './giris_akis.json';
baslat({ ...KUR, isitma: P.isitma !== false, hazirOnce: (o, d) => { const r = d.motor.r, ciz = o.ciz.bind(o), YN = []; o.ciz = () => { const e = new Set(r.info.programs); ciz(); const y = r.info.programs.filter(p => !e.has(p)); o.durum.yeni = YN; if (y.length) { const B = []; for (const s of [d.b.sahne, d.b.uzay]) s.traverse(q => { const m = q.material; if (m && y.includes(r.properties.get(m).currentProgram)) B.push(`${q.name || q.type}/${q.parent?.name || q.parent?.type} sıra ${q.renderOrder} tut ${!!m.tutulan} fs ${m.fragmentShader?.length} vs ${m.vertexShader?.slice(0, 50)}`); }); YN.push(`${o.bol.ad} ${o.ta.toFixed(1)}: ${y.length} | ` + B.join(' || ')); } };
  const kf = KAFA1.map(z => ({ x: z.map(q => q[0]), y: z.map(q => q[1]), p: z.map(() => 0.8) })), tik = o.tik.bind(o); let t = 0, bek = 0, ilk = true;
  o.tik = dt => { tik(dt); t += Math.min(dt, 0.05); if (ilk) { ilk = false; o.adam.kafaKoy(kf); o.kafalar.push(kf); o.acilis = 1; o.bas0 = true; o.bolumAc(P.bas); bek = t + 1.2; return; }
    if (o.asama === 'gecis') { bek = t + 1.2; return; } if (t < bek || o.bi >= P.son) return;
    bek = t + 1.2; const B = o.bol; if (B.kendiFizik) { o.bolumAc(o.bi + 1); return; } o.asama = 'oyna'; o.g.X = B.bitis + 0.05; o.enX = o.kX = B.bitis; o._bitir(); };
} });

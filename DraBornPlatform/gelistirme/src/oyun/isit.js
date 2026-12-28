// Isıtma: yükleme perdesi kapalıyken her bölüm bir kez kurulur, derlenir, gerçek hedeflere çizilir. Sonra oyun başlangıç durumuna döner.
// Bölümler kapanırken malzemelerini bırakır; ilk örnekler burada elde tutulur ki gölgelendiriciler silinmesin, ikinci kuruluşta hazır bulunsun.
export async function isit(oyun, dunya, adim, not = () => { }) {
  const { b, motor } = dunya, r = motor.r, gl = r.getContext(), ses = oyun.ses, oSes = oyun.o.ses, bos = () => { }, n = oyun.yap.length, sahneler = [b.sahne, b.uzay]; oyun.ses = oyun.o.ses = null;
  const tut = () => { for (const s of sahneler) s.traverse(o => { for (const m of [].concat(o.material || [])) if (!m.tutulan) { m.tutulan = true; m.dispose = bos; } }); };
  const dene = f => { try { return f(); } catch (e) { not('HATA ' + (e?.stack || e).toString().slice(0, 220).replace(/\s+/g, ' ')); console.warn('isitma:', e?.message || e); } };
  const ac = i => { oyun.ta = 0; oyun.kv = null; oyun.bolumAc(i); return oyun.bol; };
  /** Gizli ve görüş dışı ne varsa küçük bir köşeye çiz: doku, köşe verisi ve boru hattı ekran kartına çıkar */
  const hepsi = (s, k) => {
    const L = []; s.traverse(o => { L.push([o, o.visible, o.frustumCulled, Object.hasOwn(o, 'onBeforeRender') ? o.onBeforeRender : null]); }); const G = L.map(q => q[0].geometry).filter(g => g?.isInstancedBufferGeometry && g.instanceCount === 0); for (const g of G) g.instanceCount = 1;   /* henüz boş örnekli ağlar (trafik, gök kafaları, köprü) hiç çizilmezdi: boru hattı ilk görünüşte kurulur, takılırdı */
    for (const q of L) { const o = q[0]; o.visible = true; o.frustumCulled = false; if (q[3]) o.onBeforeRender = bos; }
    const h = motor.ana; h.viewport.set(0, 0, 96, 54); motor.temizle(h); r.setRenderTarget(h); dene(() => r.render(s, k)); h.viewport.set(0, 0, h.width, h.height); r.setRenderTarget(null); for (const g of G) g.instanceCount = 0;
    for (const [o, g, f, e] of L) { o.visible = g; o.frustumCulled = f; if (e) o.onBeforeRender = e; }
  };
  try {
    // 1) hepsini koşut derlemeye ver
    dene(() => { for (const k in motor) if (motor[k]?.s?.isScene) r.compile(motor[k].s, dunya.kam); });
    for (let i = 0; i < n; i++) { dene(() => { ac(i); r.setRenderTarget(motor.ana); r.compile(b.sahne, dunya.kam); r.compile(b.uzay, dunya.uKam); r.setRenderTarget(null); }); tut(); await adim(0.05 + 0.25 * (i + 1) / n, 'derle ' + i); }
    { const t0 = performance.now(), P = r.info.programs, say = P.length; for (;;) { let k = 0; for (const p of P) if (!p.isReady()) k++; await adim(0.30 + 0.25 * (1 - k / Math.max(1, say)), k ? null : 'derlendi'); if (!k || performance.now() - t0 > 6000) break; } }
    // 2) her bölümü çiz
    for (let i = 0; i < n; i++) {
      dene(() => {
        const B = ac(i), c3 = oyun.c3;
        if (i === 0) b.elIz.push({ tur: 'ciz', T: 0, bitti: true, kal: 0.01, n: [[0, 1.2, 0.8], [0.2, 1.2, 0.8]] }, { tur: 'bosluk', kutu: [0, 1.1, 0.1, 1.3], n: [], bitti: true }, { tur: 'sil', T: 0, bitti: true, n: [[0, 1.2, 1, 0.3], [0.2, 1.2, 1, 0.3]] });      // tahtanın kendi geçişleri: vuruş, kafa boşluğu, silgi
        dene(() => { if (!c3 || B.uzay) return; const id = c3.ekle({ hat: B.hat, kalin: 0.06 }), X = B.basla.X, Y = B.basla.Y + 0.6, N = { n: 24, x: [], y: [], p: [] }; for (let j = 0; j < 24; j++) { N.x.push(X + j * 0.12); N.y.push(Y); N.p.push(0.8); c3.uzat(id, X + j * 0.12, Y, 0.8); } c3.bitir(id); c3.toz(X, Y, B.hat, { n: 60 }); B.besle?.(9999, N); });
        if (!B.kendiFizik) dene(() => { oyun.tik(1 / 60); B.guncelle?.(1.2, oyun); });      // gökteki yazı gibi zamanla başlayan çizimler de ısınsın
        const S = B.uzayPayi ? B.S : null; for (const [T, u] of S ? [[S.T, 0.5], [112, 1], [128, 1], [133, 0.5]] : [[0, 0], [0, 0]]) { dene(() => oyun.tik(1 / 60)); if (S) { S.T = T; S.uzay = u; } dene(() => oyun.ciz()); } if (!i) not('ilk kare');
        hepsi(b.sahne, dunya.kam); if (!i) not('gizliler'); if (B.uzay || i === n - 1) hepsi(b.uzay, dunya.uKam); gl.finish();
      }); await adim(0.55 + 0.40 * (i + 1) / n, 'ciz ' + i);
    }
  } finally {
    oyun.ses = ses; oyun.o.ses = oSes; oyun.ta = 0; oyun.sol = 0; oyun.gidis = null; oyun.ucanKafa = null; oyun.silgiD = null; oyun.gosterTeb = 1; oyun.uc.hazir = false; oyun.imlec.var = false; b.el = null; b.kalemEl = null; b.uzayKam = null; b.uzayTeb = null; dene(() => oyun.sifirla()); oyun.zk = 1; oyun.sonOlay = null;
  }
}

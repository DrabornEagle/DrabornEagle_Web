// Tebeşir sesini açıp kapatan küçük düğme (sol alt, klavyede T). Yalnız tebeşir susar; müzik, ortam ve öteki sesler kalır.
// Tercih bu tarayıcıda hatırlanır. Kullanım: tebesirDugmesi(kapali => ses.tebesir(kapali))
const ANAHTAR = 'tebesir-sesi';
const oku = () => { try { return localStorage.getItem(ANAHTAR) === 'kapali'; } catch { return false; } };
const yaz = k => { try { localStorage.setItem(ANAHTAR, k ? 'kapali' : 'acik'); } catch { /* gizli pencerede hatırlanmaz */ } };
const BICIM = `#tebesir-sesi{position:fixed;left:max(14px,env(safe-area-inset-left));bottom:max(14px,env(safe-area-inset-bottom));z-index:2;display:flex;align-items:center;gap:9px;height:44px;margin:0;padding:0 7px;border:0;border-radius:22px;background:rgba(12,18,14,.42);color:#ece6d6;font:500 15px/1 system-ui,-apple-system,"Segoe UI",sans-serif;cursor:pointer;opacity:.5;transition:opacity .25s,background .25s;touch-action:manipulation;-webkit-tap-highlight-color:transparent;-webkit-user-select:none;user-select:none}
#tebesir-sesi svg{width:30px;height:30px;flex:none;display:block}#tebesir-sesi .y{max-width:0;overflow:hidden;white-space:nowrap;transition:max-width .35s,padding .35s;padding-right:0}
#tebesir-sesi.acik .y,#tebesir-sesi:focus-visible .y{max-width:230px;padding-right:9px}#tebesir-sesi.acik,#tebesir-sesi:hover,#tebesir-sesi:focus-visible{opacity:1;background:rgba(12,18,14,.72)}
#tebesir-sesi .k{opacity:0;transition:opacity .2s}#tebesir-sesi[aria-pressed=true] .k{opacity:1}#tebesir-sesi[aria-pressed=true] .d{opacity:.18}#tebesir-sesi:focus-visible{outline:2px solid #f3d27a;outline-offset:2px}@media(hover:hover){#tebesir-sesi:hover .y{max-width:230px;padding-right:9px}}`;
const SIMGE = `<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6.200 25.400 4.900 20.700 15.300 10.300 20.100 15.100 9.700 25.500Z"/><path class="d" d="M20.300 5.200c2.700.3 4.900 2.500 5.300 5.200M21.100 1.600c4.300.6 7.700 4 8.300 8.300"/><path class="k" d="M3.500 4.500 28.500 28.500" stroke="#f0a08c" stroke-width="2.800"/></svg>`;

export function tebesirDugmesi(uygula) {
  let kapali = oku(), sayac = 0; uygula(kapali);
  const b = document.createElement('button'), s = document.createElement('style'); s.textContent = BICIM; b.id = 'tebesir-sesi'; b.type = 'button'; b.innerHTML = SIMGE + '<span class="y"></span>';
  const yazi = b.querySelector('.y'), goster = ms => { b.classList.add('acik'); clearTimeout(sayac); sayac = setTimeout(() => b.classList.remove('acik'), ms); };
  const ciz = () => { b.setAttribute('aria-pressed', String(kapali)); yazi.textContent = kapali ? 'Tebeşir sesi kapalı' : 'Tebeşir sesi açık'; b.setAttribute('aria-label', kapali ? 'Tebeşir sesini aç' : 'Tebeşir sesini kapat'); };
  const degis = () => { kapali = !kapali; yaz(kapali); uygula(kapali); ciz(); goster(2200); };
  // düğmeye basmak oyunda çizgi başlatmasın; çizerken üstünden geçen el de düğmeye takılmasın
  for (const a of ['pointerdown', 'pointerup', 'mousedown', 'touchstart', 'touchend', 'dblclick']) b.addEventListener(a, e => e.stopPropagation());
  b.addEventListener('click', e => { e.stopPropagation(); degis(); if (e.detail) b.blur(); });
  addEventListener('pointerdown', e => { if (!b.contains(e.target)) b.style.pointerEvents = 'none'; }, true); for (const a of ['pointerup', 'pointercancel', 'blur']) addEventListener(a, () => { b.style.pointerEvents = ''; }, true);
  addEventListener('keydown', e => { if (e.repeat || e.metaKey || e.ctrlKey || e.altKey || (e.key || '').toLocaleLowerCase('tr') !== 't') return; degis(); });
  ciz(); document.head.append(s); document.body.append(b); goster(7000); return b;
}

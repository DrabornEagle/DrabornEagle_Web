/* Açılış: oyuncunun seçtiği çizimi yükler (HD: app.js, Full HD: app-fhd.js). Full HD açılamazsa kendiliğinden HD'ye döner. */
(function () {
  var L = window.localStorage, v = null, n = 0; try { v = L.getItem('dbs_goruntu'); n = +L.getItem('dbs_fhddeneme') || 0; } catch (e) { v = null; }
  function yukle(f, h) { var s = document.createElement('script'); s.src = f; s.async = false; if (h) s.onerror = h; document.body.appendChild(s); }
  function hd(not) { try { L.removeItem('dbs_goruntu'); L.removeItem('dbs_fhddeneme'); if (not) L.setItem('dbs_fhdnot', '1'); } catch (e) { /* kayıt kapalı */ } yukle('app.js'); }
  if (v !== '"fhd"') return yukle('app.js'); if (n >= 2) return hd(true);
  try { L.setItem('dbs_fhddeneme', String(n + 1)); } catch (e) { /* kayıt kapalı */ } yukle('app-fhd.js', function () { hd(true); });
})();

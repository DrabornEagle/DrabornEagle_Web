// Hesap silme sayfası: giriş yapıp hesabı siler. Parola yalnızca oyun sunucusuna gider, hiçbir yerde saklanmaz.
(function () {
  var A = 'https://drabornsurvival.draborneagle.workers.dev/api/', $ = function (i) { return document.getElementById(i); }, f = $('f'), s = $('s'), b = $('b');
  function yaz(t, c) { s.textContent = t; s.className = c || ''; }
  async function api(p, o, t) { var r, d; try { r = await fetch(A + p, { method: 'POST', headers: Object.assign({ 'content-type': 'application/json' }, t ? { authorization: 'Bearer ' + t } : {}), body: JSON.stringify(o) }); } catch (e) { throw new Error('Sunucuya ulaşılamadı. Bağlantını denetle. · Could not reach the server.'); } d = await r.json().catch(function () { return {}; }); if (!r.ok) throw new Error(d.e || 'Hata · Error'); return d; }
  f.addEventListener('submit', async function (e) {
    e.preventDefault(); if (!$('k').checked) return; b.disabled = true; yaz('Siliniyor · Deleting');
    try { var g = await api('login', { u: $('u').value.trim(), p: $('p').value }); await api('delete', { p: $('p').value }, g.t); f.hidden = true; $('p').value = ''; yaz('Hesabın ve bütün verilerin silindi. · Your account and all its data have been deleted.', 'iyi'); }
    catch (x) { yaz(x.message, 'kotu'); } b.disabled = false;
  });
})();

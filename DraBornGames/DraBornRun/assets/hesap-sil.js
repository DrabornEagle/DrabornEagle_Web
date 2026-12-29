// Hesap silme formu: giriş yapar, aynı şifreyle siler. Şifre yalnız oyun sunucusuna gider, hiçbir yerde saklanmaz.
(() => {
  const API = 'https://draborn-run.draborneagle.workers.dev/api/', $ = id => document.getElementById(id), d = $('d');
  const say = (t, c = '') => { d.textContent = t; d.className = c; };
  const post = async (yol, veri, token) => {
    let r; try { r = await fetch(API + yol, { method: 'POST', headers: { 'content-type': 'application/json', ...(token ? { authorization: 'Bearer ' + token } : {}) }, body: JSON.stringify(veri) }); }
    catch { throw new Error('Sunucuya ulaşılamadı. İnternetini kontrol edip tekrar dene.'); }
    const y = await r.json().catch(() => null); if (!r.ok || !y) throw new Error(y?.err ?? 'Sunucu yanıt vermedi. Biraz sonra tekrar dene.'); return y;
  };
  $('f').addEventListener('submit', async e => {
    e.preventDefault(); const nick = $('n').value.trim(), pass = $('p').value;
    if (!nick || !pass) return say('Takma adını ve şifreni yaz.', 'kotu'); if (!$('o').checked) return say('Silmek için onay kutusunu işaretle.', 'kotu');
    $('b').disabled = true; say('Siliniyor');
    try { const { token } = await post('login', { nick, pass }); await post('delete', { pass }, token); $('f').reset(); say('Hesabın ve verilerin silindi.', 'iyi'); }
    catch (x) { say(x.message, 'kotu'); }
    $('b').disabled = false;
  });
})();

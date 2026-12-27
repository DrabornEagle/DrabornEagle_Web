/* Açılış ekranı: başlatıcıdan önce bir kez oynar. Bütün hareketler CSS dönüşümüdür; oyun arkada yüklenirken de akıcı kalır.
   Dokununca geçilir. Aynı oturumdaki yenilemelerde (ör. güncelleme sonrası) yeniden oynamaz. */
(function () {
  var E = document.getElementById('ac'), S = null, bitti = false, ses = null, coz; window.dbsAcilis = new Promise(function (r) { coz = r; });
  try { if (window.Yerel && window.Yerel.acildi) window.Yerel.acildi(); } catch (e) { /* eski kabuk */ }
  function kapat() { if (bitti) return; bitti = true; if (E) E.remove(); coz(); }
  try { S = window.sessionStorage; if (S.getItem('dbs_acilis')) return kapat(); S.setItem('dbs_acilis', '1'); } catch (e) { /* kayıt kapalı: yine oynar */ }
  if (!E) return kapat(); var sade = window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches, son = 0;
  // blok ve kor parçaları: yerleri sabit bir diziden, her açılışta aynı
  var t = 7, R = function () { t = (t * 16807) % 2147483647; return t / 2147483647; }, i, e, a, d, B = E.querySelector('.acb'), K = E.querySelector('.ack');
  for (i = 0; i < 18; i++) { e = document.createElement('i'); a = i / 18 * 6.283 + R() * .3; d = 34 + R() * 34; e.style.cssText = '--x:' + (Math.cos(a) * d).toFixed(1) + 'vw;--y:' + (Math.sin(a) * d * .62 - 6).toFixed(1) + 'vh;--r:' + (R() * 1000 - 500 | 0) + 'deg;--s:' + (.55 + R() * .9).toFixed(2) + ';background-position:' + (i % 8) / 7 * 100 + '% 0'; B.appendChild(e); }
  for (i = 0; i < 22; i++) { e = document.createElement('i'); e.style.cssText = 'left:' + (R() * 100).toFixed(1) + '%;--d:' + (3 + R() * 3).toFixed(2) + 's;--g:' + (-R() * 5).toFixed(2) + 's;--k:' + (R() * 16 - 8).toFixed(1) + 'vw;--b:' + (3 + R() * 5).toFixed(1) + 'px'; K.appendChild(e); }
  function gec() { if (son) return; son = 1; E.classList.add('son'); if (ses) { var v = ses.volume, z = setInterval(function () { v -= .07; if (v <= 0) { clearInterval(z); ses.pause(); } else ses.volume = v; }, 40); } coz(); setTimeout(kapat, 460); }
  function cal() { var y = .8; try { var A = JSON.parse(localStorage.getItem('dbs_ayar') || '{}'); if (typeof A.mus === 'number') y = A.mus; } catch (e) { /* varsayılan */ } if (y <= 0 || sade) return; try { ses = new Audio('audio/acilis.mp3'); ses.volume = Math.min(1, y); var p = ses.play(); if (p) p.catch(function () { ses = null; }); } catch (e) { ses = null; } }
  function basla() { if (E.classList.contains('on')) return; E.classList.add('on'); if (sade) E.classList.add('sade'); cal(); setTimeout(gec, sade ? 1500 : 5200); setTimeout(function () { E.addEventListener('pointerdown', gec); addEventListener('keydown', gec, { once: true }); }, 350); }
  // görseller çözülmeden başlamaz; bağlantı yavaşsa en çok 2,5 sn bekler
  Promise.all([].map.call(E.querySelectorAll('img'), function (g) { return g.decode ? g.decode().catch(function () {}) : 0; })).then(basla); setTimeout(basla, 2500);
})();

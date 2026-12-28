// Oyun saatinden bağımsız ekranlar. Duraklatıldığında sadece düğmeler giriş alır.
const $ = id => document.getElementById(id);
const baslik = { yardim: 'Nasıl oynanır?', ayarlar: 'Ayarlar', mola: 'Oyun durdu', onay: 'Emin misin?' };
const bolumler = { tahta: 'Tahta', sinif: 'Sınıf', cati: 'Çatılar', bogaz: 'Boğaz', uzay: 'Uzay', son: 'Dönüş' };
const oku = (ad, varsayilan) => {
  try { return localStorage.getItem('tebesir-' + ad) ?? varsayilan; } catch { return varsayilan; }
};
const yaz = (ad, deger) => {
  try { localStorage.setItem('tebesir-' + ad, deger); } catch { /* Gizli sekme */ }
};

export function arayuz(baslat) {
  const pencere = $('pencere'), mod = $('mod'), ayarlar = ['kalem','kilavuz','ustte'];
  let oyun, ses, sayfa, islem, yukleniyor = false, sessiz = oku('sessiz','0') === '1';
  const secilen = new URLSearchParams(location.search).get('mod') || oku('mod','auto');
  mod.value = ['hafif','3d'].includes(secilen) ? secilen : 'auto';
  const etkin = () => !!oyun && !pencere.open && !document.hidden && $('ileti').hidden;
  const sus = () => {
    ses?.sus(sessiz);
    $('ses').setAttribute('aria-pressed', String(sessiz));
    $('ses').title = $('ses').ariaLabel = sessiz ? 'Sesi aç' : 'Sesi kapat';
  };
  const tercih = ad => {
    yaz(ad, $(ad).checked ? '1':'0');
    if (ad === 'kalem') ses?.tebesir(!$('kalem').checked);
  };
  for (const ad of ayarlar) {
    $(ad).checked = oku(ad,'1') === '1';
    $(ad).onchange = () => tercih(ad);
  }
  mod.onchange = () => yaz('mod', mod.value);
  function tamDurum() {
    const acik = !!(document.fullscreenElement || document.webkitFullscreenElement);
    $('tam').setAttribute('aria-pressed', String(acik));
    $('tam').title = $('tam').ariaLabel = acik ? 'Tam ekrandan çık' : 'Tam ekran';
  }
  const doc = document.documentElement;
  $('tam').hidden = !(document.fullscreenEnabled || document.webkitFullscreenEnabled);
  $('tam').onclick = async () => {
    try {
      if (document.fullscreenElement || document.webkitFullscreenElement)
        await (document.exitFullscreen || document.webkitExitFullscreen).call(document);
      else await (doc.requestFullscreen || doc.webkitRequestFullscreen).call(doc);
    } catch { $('tam').hidden = true; }
    tamDurum();
  };
  for (const olay of ['fullscreenchange','webkitfullscreenchange']) document.addEventListener(olay,tamDurum);
  sus();
  $('ses').onclick = () => {
    sessiz = !sessiz; yaz('sessiz',sessiz ? '1':'0'); sus();
    if (etkin() && !sessiz) ses?.uyandir();
  };
  function ac(ad) {
    if (yukleniyor) return;
    if (!pencere.open && oyun) oyun.dur();
    sayfa = ad;
    for (const id in baslik) $(id).hidden = id !== ad;
    $('baslik').textContent = baslik[ad];
    $('mod').disabled = !!oyun;
    $('mod-bilgi').textContent = oyun
      ? (oyun.hafif ? 'Hafif mod' : '3B mod') + ' açık. Görüntü biçimini ana menüden değiştirebilirsin.'
      : 'Otomatik seçim cihazına göre yapılır. Oyun yavaşlarsa Hafif modu seç.';
    if (!pencere.open) pencere.showModal();
    pencere.scrollTop=0;
    $(ad).querySelector('button,input').focus({preventScroll:true});
  }
  function kapat() {
    if (oyun && sayfa !== 'mola') { ac('mola'); return; }
    pencere.close();
    if (oyun && !document.hidden) oyun.devam();
  }
  pencere.oncancel = e => {e.preventDefault();kapat();};
  for (const id of ['kapat','anladim','tamam','devam','iptal']) $(id).onclick=kapat;
  for (const id of ['nasil','mola-yardim']) $(id).onclick=()=>ac('yardim');
  for (const id of ['ayar','mola-ayar']) $(id).onclick=()=>ac('ayarlar');
  $('duraklat').onclick=()=>ac('mola');
  for (const id of ['ana','bastan']) $(id).onclick=()=>{
    islem=id;
    $('soru').textContent = (id==='ana' ? 'Ana menüye dönersen' : 'Baştan başlarsan') + ' bu oyundaki ilerlemen silinecek.';
    $('evet').textContent = id==='ana' ? 'Menüye dön' : 'Baştan başla';
    ac('onay');
  };
  $('evet').onclick = () => {
    if (islem==='ana') {
      const u=new URL(location.href);
      u.searchParams.delete('mod');
      if (u.href===location.href) location.reload(); else location.replace(u);
    } else {
      oyun.bastan(); sayfa='mola'; kapat();
    }
  };
  document.addEventListener('visibilitychange',()=>{
    if (document.hidden && oyun && !pencere.open) ac('mola');
    if (document.hidden) ses?.c?.suspend().catch(()=>{});
  });
  addEventListener('pagehide',()=>{ if (oyun && !pencere.open) ac('mola'); });
  addEventListener('keydown',e=>{
    if (e.repeat || e.ctrlKey || e.altKey || e.metaKey || e.target.tagName==='SELECT') return;
    const k=e.key.toLowerCase();
    if (k==='m') $('ses').click();
    if (k==='t') $('kalem').click();
    if (k==='f' && !$('tam').hidden) $('tam').click();
    if (k==='p' && pencere.open && sayfa==='mola') kapat();
    else if (etkin()) {
      if (k==='p' || k==='escape') {e.preventDefault(); ac('mola');}
      if (k==='r') $('bastan').click();
    }
  });
  let sonBolum, onceki, yuzde;
  function bilgi(o) {
    const b=o.bol.ad;
    if (sonBolum!==b) {
      sonBolum=b; $('bilgi').hidden = !bolumler[b] || b==='son';
      $('bolum').textContent=bolumler[b] || '';
    }
    const y=Math.round(o.tebesir*100);
    if(yuzde!==y) {yuzde=y;$('seviye').value=y/100;}
    let ipucu='';
    if ($('kilavuz').checked && !o.imlec.bas && !o.sonucK) {
      if (b==='son' && o.bol.S.evre==='sil') ipucu='Sarmalı sil, arkadaşını kurtar!';
      else if (b==='uzay' && o.bol.S.evre==='kos' && !o.bol.S.cizdi) ipucu='Tutunması için bir çizgi çiz.';
      else if (o.asama==='kafa' && !o.kafaV.length && !o.ucanKafa) ipucu='Çöp adama bir kafa çiz.';
      else if (b==='tahta' && o.asama==='oyna') {
        if (o.silgiD && o.silgiD.t<2.4) ipucu='Silgi geliyor!';
        else if (o.g.durum==='kenar' && o.g.X<7) ipucu='Boşluğu bir çizgiyle birleştir.';
        else if (o.g.durum==='kenar' && o.g.X<13) ipucu='Yukarı çıkması için bir rampa çiz.';
      }
    }
    if (ipucu!==onceki) {
      $('ipucu').textContent=ipucu; $('ipucu').hidden=!ipucu; onceki=ipucu;
    }
  }
  function ilerle(y, metin) {
    $('asama').textContent=metin;
    $('ilerleme').value=y;
  }
  $('basla').querySelector('span').textContent='Oyna';
  $('basla').disabled=false;
  $('basla').onclick = async () => {
    if (oyun || yukleniyor) return;
    yukleniyor=true;
    $('basla').hidden=$('nasil').hidden=$('ayar').hidden=true;
    $('yukleme').hidden=false;
    const bekleme=setTimeout(()=>{ if (mod.value!=='hafif') $('hizli').hidden=false; },4500);
    try {
      oyun = await baslat({
        tuval:$('tuval'), mod:mod.value, etkin, ilerle, bilgi,
        pay:()=>$('ustte').checked,
        sesiBagla(s) { ses=s; sus(); tercih('kalem'); ses?.uyandir(); }
      });
      yukleniyor=false;
      $('menu').hidden=true;
      $('kapak').width=$('kapak').height=1;
      $('tuval').hidden=$('duraklat').hidden=false;
      document.body.classList.add('oyunda');
      window.hazir=true;
      if (document.hidden) ac('mola'); else oyun.devam();
    } catch (e) {
      console.error(e); ses?.c?.suspend().catch(()=>{});
      window.ileti('Oyun açılamadı. İnternet bağlantını ve tarayıcı ayarlarını kontrol et.');
    } finally { clearTimeout(bekleme); }
  };
}

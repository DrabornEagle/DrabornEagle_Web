import { arayuz } from './arayuz/ekran.js';
import { OyunSes } from './ses.js';
import { Oyun } from './oyun.js';
import { hafifKur } from './hafif.js';

const bekle = () => new Promise(resolve => requestAnimationFrame(() => setTimeout(resolve, 0)));

const dokunmatik=matchMedia('(pointer:coarse)').matches || navigator.maxTouchPoints>1 ||
  /Android|Mobile|iPad|iPhone/i.test(navigator.userAgent);
function goruntu(tuval, mod) {
  if (mod==='hafif' || (mod==='auto' && ((navigator.deviceMemory || 8)<=4 || dokunmatik || navigator.connection?.saveData))) return null;
  const gl=tuval.getContext('webgl2',{alpha:false,antialias:false,stencil:false,powerPreference:'high-performance'});
  if (!gl) return null;
  const bilgi=gl.getExtension('WEBGL_debug_renderer_info');
  const surucu=bilgi ? gl.getParameter(bilgi.UNMASKED_RENDERER_WEBGL) : '';
  const uygun=gl.getExtension('EXT_color_buffer_float') && gl.getParameter(gl.MAX_TEXTURE_SIZE)>=4096;
  if (uygun && (mod==='3d' || !/swiftshader|llvmpipe|software rasterizer|softpipe/i.test(surucu))) return gl;
  gl.getExtension('WEBGL_lose_context')?.loseContext();
  return null;
}

// Kontrol düğmeleri ayrı. Çizim, başlatan işaretçiyi kaldırana kadar tuvale ait.
function giris(tuval, oyun, etkin) {
  let id=null, son=0;
  const yer=e=>[e.clientX/innerWidth, e.clientY/innerHeight];
  const birak=()=>{
    const onceki=id; id=null;
    if (onceki!==null && tuval.hasPointerCapture?.(onceki)) tuval.releasePointerCapture(onceki);
    oyun.birak_();
    if (!oyun.bol.kendiFizik && (oyun.aktif || oyun.kafaA)) oyun._cizBitir();
  };
  tuval.addEventListener('pointerdown',e=>{
    if (!etkin() || id!==null || e.button!==0 || !e.isPrimary) return;
    e.preventDefault(); id=e.pointerId; son=e.timeStamp;
    try { tuval.setPointerCapture(id); } catch { /* Bazı gömülü tarayıcılar */ }
    oyun.basla_(...yer(e),e.pointerType!=='mouse',e.pointerType==='touch');
    if (!oyun.bol.kendiFizik) oyun._imlec(1/60);
  });
  // Düşük kare hızında iki görüntü arasına sığan hızlı çemberler de kaydedilir.
  function izle(e) {
    oyun.imlecGit(...yer(e), e.pointerType==='touch');
    if (oyun.imlec.bas && !oyun.bol.kendiFizik && e.timeStamp-son >= 5) {
      oyun._imlec(Math.min((e.timeStamp-son)/1000, .04));
      son=e.timeStamp;
    }
  }
  tuval.addEventListener('pointermove',e=>{
    if (!etkin() || (id!==null && id!==e.pointerId)) return;
    if (id===null && e.pointerType==='touch') return;
    if (id!==null && e.pointerType!=='touch' && !(e.buttons&1)) {birak(); return;}
    const ham=e.getCoalescedEvents?.();
    if (ham?.length) for (const q of ham) izle(q);
    else izle(e);
  });
  for (const olay of ['pointerup','pointercancel','lostpointercapture']) {
    addEventListener(olay,e=>{
      if (id!==e.pointerId) return;
      if (olay==='pointerup' && etkin()) izle(e);
      birak();
    });
  }
  for (const olay of ['contextmenu','gesturestart','gesturechange','dragstart']) tuval.addEventListener(olay,e=>e.preventDefault());
  addEventListener('blur',birak);
  return birak;
}

async function calistir({tuval, mod, etkin, pay, ilerle, bilgi, sesiBagla}) {
  const ses=new OyunSes(dokunmatik);
  sesiBagla(ses);
  ses.hazirla(dokunmatik).catch(e=>console.warn('Ses hazırlığı',e));
  ilerle(6,'Tahta hazırlanıyor…');
  await bekle();
  const gl=goruntu(tuval,mod);
  const hafif=!gl;
  let olcek=1, dunya, oyun;
  function boyut() {
    const w=innerWidth,h=innerHeight;
    const ust=dokunmatik ? (hafif ? 1080 : 1120) : (hafif ? 1600 : 1920);
    const kat=Math.min(devicePixelRatio||1, dokunmatik?1.5:2, ust/Math.max(w,h))*olcek;
    return [w,h].map(n=>Math.max(64,Math.round(n*kat/2)*2));
  }
  const [en,boy]=boyut();
  if (hafif) {
    // Bir WebGL bağlamı açılmışsa aynı tuval ikinci bir bağlam alamaz.
    const yeni=tuval.cloneNode(false);tuval.replaceWith(yeni);tuval=yeni;
    ({dunya,oyun}=hafifKur(tuval,en,boy,ses));
  } else {
    ilerle(8,'3B sahneler yükleniyor…');
    const { dunyaKur, KUR }=await import('./ucboyut.js');
    const basamak={gok:'Gökyüzü',sinif:'Sınıf',sokak:'Sokak',bogaz:'Boğaz',galaksi:'Galaksi',tahta:'Tahta',tebesir:'Tebeşir'};
    dunya=await dunyaKur(KUR.moduller,{
      tuval,en,boy,msaa:dokunmatik?0:2,kalite:dokunmatik?.6:1,
      adim:async (o,ad)=>{ilerle(10+o*74,basamak[ad]+' hazırlanıyor…');await bekle();}
    });
    const c3=new KUR.C3(dunya.b,{sahne:dunya.b.sahne});
    oyun=new Oyun({dunya, bolumler:KUR.bolumler,c3,ses});
  }
  // Tam ısıtma bütün sahneleri iki kez kuruyordu. Burada sadece ilk kareyi çiz.
  ilerle(90,'Tebeşir hazır…');
  const birak=giris(tuval,oyun,etkin);
  let istek=0, zaman=0, boyutIstegi=0, ornekler=[], iyi=0;
  function ayarla() {
    const [w,h]=boyut();
    const yonDegisti=(w<h)!==(dunya.motor.w<dunya.motor.h);
    if(w!==dunya.motor.w || h!==dunya.motor.h) dunya.boyut(w,h);
    // İlk çizgi henüz başlamadıysa masal metnini yeni yöne göre yerleştir.
    if (yonDegisti && oyun.bi===0 && !oyun.bas0 && !oyun.imlec.bas &&
        oyun.asama==='kafa' && !oyun.kafaV.length && !oyun.ucanKafa) {
      const acilis=oyun.acilis;
      oyun.sifirla();
      oyun.acilis=acilis;
    }
    oyun.parmakPay=Math.min(38,innerHeight*.074)/innerHeight;
  }
  function yenidenBoyutla(){
    if (boyutIstegi) cancelAnimationFrame(boyutIstegi);
    boyutIstegi=requestAnimationFrame(()=>{
      birak(); ayarla();
      if(!istek && !gl?.isContextLost()) oyun.ciz();
    });
  }
  addEventListener('resize',yenidenBoyutla);
  window.visualViewport?.addEventListener('resize',yenidenBoyutla);
  addEventListener('orientationchange',()=>{
    birak(); yenidenBoyutla();
    setTimeout(yenidenBoyutla,320);
  });
  function uyum(ms) {
    if(ms<=0 || ms>=500) return;
    ornekler.push(ms);
    if(ornekler.length<40) return;
    const ortanca=ornekler.sort((a,b)=>a-b)[20];ornekler=[];
    iyi=ortanca<18?iyi+1:0;
    let yenisi=olcek;
    if(ortanca>(hafif && dokunmatik ? 36 : 26)) yenisi=Math.max(hafif?.68:.5,olcek*.84);
    else if(iyi>5) {yenisi=Math.min(1,olcek*1.08);iyi=0;}
    if(yenisi!==olcek){olcek=yenisi;ayarla();}
  }
  function dur() {
    if (istek) cancelAnimationFrame(istek);
    istek=0; birak();
    ses.cizBitti();ses.silgiBitti();ses.c?.suspend().catch(()=>{});
  }
  function hata(metin) {
    dur(); window.ileti(metin);
  }
  tuval.addEventListener('webglcontextlost',e=>{
    e.preventDefault();
    hata('Tarayıcı 3B görüntüyü durdurdu. Hafif modda tekrar deneyebilirsin.');
  });
  function tik(t) {
    istek=0;
    if(!etkin()) return;
    try {
      const ms=zaman?Math.max(0,t-zaman):0;
      // 90, 120 ve 144 Hz telefonlarda gereksiz tam ekran çizimlerini atla.
      if (dokunmatik && zaman && ms<15) {istek=requestAnimationFrame(tik);return;}
      zaman=t;
      const onceki=oyun.bol;
      let kalan=Math.min(ms,200)/1000;
      while (kalan>.05 && onceki===oyun.bol) {oyun.tik(1/30);kalan-=1/30;}
      if (onceki===oyun.bol) oyun.tik(kalan);
      uyum(ms);oyun.ciz();bilgi(oyun);
      window.durum=oyun.durum;
      istek=requestAnimationFrame(tik);
    } catch (e) { console.error(e); hata('Oyun durdu. Lütfen yeniden dene.'); }
  }
  function devam(){
    if(istek || !etkin())return;
    ornekler=[]; zaman=0; ses.uyandir();
    istek=requestAnimationFrame(tik);
  }
  function bastan(){
    oyunuTemizle(oyun); oyun.sifirla(); oyun.acilis=.38;
  }
  ayarla();
  // Kafa doğrudan parmağın altında, yol ise tercihe göre biraz yukarıda.
  oyun.parmakUstte=pay;
  oyun.tik(.016);oyun.ciz();
  window.oyun=oyun;window.durum=oyun.durum;
  ilerle(100,'Hazır!');
  return {dur,devam,bastan,hafif};
}
function oyunuTemizle(o) {
  o.basT=o.sol=0;
  o.solGit=o.sonucK=o.sonuc=o.sEl=o.ucanKafa=o.b.el=null;
  o.imlec.bas=o.imlec.yeni=o.imlec.var=false;
}
arayuz(calistir);

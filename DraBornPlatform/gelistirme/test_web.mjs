// Chromium'da dokunmatik giriş, ekran döndürme, bölüm geçişleri ve fare testi.
// URL verilmezse yalnızca bu klasörün web dosyalarını yerel bağlantıda sunar.
import assert from 'node:assert/strict';
import { existsSync, createReadStream } from 'node:fs';
import { createServer } from 'node:http';
import { join, extname } from 'node:path';
import { chromium } from 'playwright';

const adres = '/DraBornPlatform/';
const tipler = { '.js':'text/javascript', '.html':'text/html', '.m4a':'audio/mp4', '.bin':'application/octet-stream' };
const sunucu = createServer((istek, yanit) => {
  const yol = new URL(istek.url, 'http://localhost').pathname;
  const ad = yol.slice(adres.length) || 'index.html';
  if (!yol.startsWith(adres) || !/^(index\.html|tebesir\.js|paketler\/[a-zA-Z0-9_-]+\.js|gelistirme\/varlik\/[a-zA-Z0-9_/-]+\.(m4a|bin))$/.test(ad)) {
    yanit.writeHead(404).end();
    return;
  }
  const dosya = createReadStream(join(import.meta.dirname, '..', ad));
  dosya.on('error', () => yanit.writeHead(404).end());
  dosya.on('open', () => dosya.pipe(yanit.writeHead(200, {'Content-Type':tipler[extname(ad)]})));
});
let url = process.argv[2];
const tarayici = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH || (existsSync('/usr/bin/chromium') ? '/usr/bin/chromium' : undefined),
  args: ['--disable-gpu']
});
const hatalar=[];
async function ac(mobil) {
  const p=await tarayici.newPage({
    viewport: mobil ? {width:390,height:844} : {width:1280,height:720},
    isMobile:mobil, hasTouch:mobil, deviceScaleFactor:1
  });
  p.setDefaultTimeout(45000);
  p.on('pageerror', e=>hatalar.push(e.message));
  p.on('response', r=>{ if(r.status()>=400) hatalar.push(r.status()+' '+r.url()); });
  if (mobil) await p.addInitScript(()=>{
    const getContext=HTMLCanvasElement.prototype.getContext;
    window.glDenendi=false;
    HTMLCanvasElement.prototype.getContext=function(tur,...args) {
      if(tur.startsWith('webgl')) window.glDenendi=true;
      return getContext.call(this,tur,...args);
    };
  });
  await p.goto(url);
  assert.match(await p.title(),/Tebeşir/);
  if (mobil) {
    await p.tap('#nasil');
    assert.ok(await p.isVisible('#yardim'));
    await p.tap('#anladim');
    await p.tap('#ses');
    assert.equal(await p.getAttribute('#ses','aria-pressed'),'true');
    await p.tap('#ses');
    await p.tap('#basla');
  } else await p.click('#basla');
  await p.waitForFunction(()=>window.hazir || !document.getElementById('ileti').hidden);
  assert.ok(await p.evaluate(()=>window.hazir),await p.innerText('#ileti'));
  await p.waitForFunction(()=>window.oyun.ta>3.8);
  assert.equal(await p.evaluate(()=>window.oyun.asama),'kafa');
  if(mobil) {
    assert.ok(await p.evaluate(()=>!window.glDenendi && !window.oyun.b.r));
    assert.ok(await p.evaluate(()=>performance.getEntriesByType('resource').every(e=>!e.name.includes('ucboyut-'))));
  }
  return p;
}

async function ciz(p,mobil,kafa) {
  // Eklenen piksel payı, dokunurken köprünün parmağın üstünde görünmesini sağlar.
  const noktalar = await p.evaluate(kafa=>{
    const o=window.oyun, [x,y]=o.adam.boyun();
    return Array.from({length:kafa?29:19},(_,i)=>{
      const a=i*Math.PI/14;
      const v=(kafa ? o.bol.hat.yer(x+.17*Math.cos(a),y+.17+.17*Math.sin(a))
        : o.bol.hat.yer(6.52+i*.2,0)).project(o.w.kam);
      return [(1+v.x)*innerWidth/2,((1-v.y)/2+(kafa?0:o.parmakPay))*innerHeight];
    });
  },kafa);
  const cdp=mobil ? await p.context().newCDPSession(p) : null;
  for(const [i,[x,y]] of noktalar.entries()) {
    if(cdp) await cdp.send('Input.dispatchTouchEvent',{type:i?'touchMove':'touchStart',touchPoints:[{x,y}]});
    else {await p.mouse.move(x,y); if(!i)await p.mouse.down();}
    await p.waitForTimeout(15);
  }
  if(cdp) {
    await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
    await cdp.detach();
  } else await p.mouse.up();
}

async function bolumler(p) {
  // Menünün saati durdurduğu sırada sahneleri sabit zaman adımlarıyla sınar.
  const sonuc=await p.evaluate(()=>{
    const o=window.oyun;
    const ilerle=n=>{for(let i=0;i<n;i++){o.tik(1/60);if(i%30===0)o.ciz();}o.ciz();};
    const adlar=[o.bol.ad];
    for(let i=0;i<4;i++){
      o._bitir();
      ilerle(300);
      adlar.push(o.bol.ad);
    }
    o.bolumAc(5);
    ilerle(120);
    adlar.push(o.bol.ad);
    o.bol.izgara.silinen=1;
    ilerle(1330);
    const kazandi=o.sonucK?.kazandi;
    o._kayipTahta();
    ilerle(510);
    return {adlar,kazandi,kayip:o.sonucK?.kazandi===false && o.b.elIz.length>0};
  });
  assert.deepEqual(sonuc.adlar,['tahta','sinif','cati','bogaz','uzay','son']);
  assert.ok(sonuc.kazandi && sonuc.kayip);
  console.log('Altı bölüm, ilk dört geçiş, kazanma ve kaybetme ekranları geçti.');
}

try {
  if(!url) {
    await new Promise(resolve=>sunucu.listen(0,'127.0.0.1',resolve));
    url='http://127.0.0.1:'+sunucu.address().port+adres;
  }
  const p=await ac(true);
  await p.tap('#duraklat');
  const t=await p.evaluate(()=>window.oyun.ta);
  await p.tap('#mola-ayar');
  await p.tap('#tamam');
  assert.equal(await p.evaluate(()=>window.oyun.ta),t);
  await p.tap('#devam');
  await ciz(p,true,true);
  await p.waitForFunction(()=>window.oyun.g.durum==='kenar');
  await p.waitForTimeout(1800);
  await ciz(p,true,false);
  await p.waitForFunction(()=>window.oyun.g.X>10.5);
  await p.setViewportSize({width:844,height:390});
  await p.waitForFunction(()=>window.oyun.oran>2);
  await p.tap('#duraklat');
  assert.ok(await p.evaluate(()=>window.oyun.g.X>10 && window.oyun.adam.kafaVar));
  console.log('Dokunma, yardım, ses, duraklatma, kafa, köprü ve ekran döndürme geçti.');
  await bolumler(p);
  await p.tap('#bastan');
  await p.tap('#evet');
  await p.waitForFunction(()=>window.oyun.asama==='kafa' && !window.oyun.kafalar.length);
  await p.close();
  const masa=await ac(false);
  await ciz(masa,false,true);
  await masa.waitForFunction(()=>window.oyun.adam.kafaVar);
  await masa.keyboard.press('p');
  assert.ok(await masa.isVisible('#mola'));
  await masa.keyboard.press('p');
  assert.ok(await masa.isHidden('#mola'));
  assert.deepEqual(hatalar,[]);
  console.log('Baştan başlama, fare ve klavye geçti.');
} finally {
  await tarayici.close();
  if(sunucu.listening) sunucu.close();
}

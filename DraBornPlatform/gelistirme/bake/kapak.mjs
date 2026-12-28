// Doku ve fırça yalnızca tasarım değiştiğinde yeniden üretilir.
import { chromium } from 'playwright';
import { existsSync, writeFileSync } from 'node:fs';
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH || (existsSync('/usr/bin/chromium') ? '/usr/bin/chromium' : undefined)
});
try {
  const page = await browser.newPage();
  const veriler = await page.evaluate(() => {
    let tohum = 1453;
    const rast = () => (tohum = (Math.imul(1664525,tohum) + 1013904223) >>> 0) / 4294967296;
    const sari = '#ffdb68';
    function kagit(w,h) {
      const c = document.createElement('canvas');
      c.width = w; c.height = h;
      return c.getContext('2d', {willReadFrequently:true});
    }
    function doku() {
      const c = kagit(1024,768);
      c.fillStyle = '#1b4038'; c.fillRect(0,0,1024,768);
      // Keçe izleri ve toz için farklı boyda gürültü katmanları.
      for (const [w,h,a] of [[7,7,.16],[22,16,.08],[42,65,.045],[160,145,.047],[512,475,.053],[1024,768,.085]]) {
        const p = kagit(w,h), z = p.createImageData(w,h);
        for(let i=0;i<z.data.length;i+=4) {
          const v = rast()*255;
          z.data.set([v,v,v,255],i);
        }
        p.putImageData(z,0,0); c.globalAlpha = a; c.globalCompositeOperation = 'soft-light';
        c.drawImage(p.canvas,0,0,1024,768);
      }
      c.globalCompositeOperation='source-over';
      c.strokeStyle='#edf5e8'; c.lineCap='round';
      for(let j=0;j<90;j++) {
        const x = rast()*1250-130, y = rast()*770, a = (rast()-.5)*1.3;
        c.save(); c.translate(x,y); c.rotate(a);
        for(let i=0;i<52;i++) {
          c.globalAlpha=(.0015+rast()*.005); c.lineWidth=.5+rast()*5;
          const y0 = rast()*61;
          c.beginPath(); c.moveTo(-120*rast(),y0);
          c.quadraticCurveTo(95,y0-43+rast()*5,150+rast()*152,y0-29);
          c.stroke();
        }
        c.restore();
      }
      c.globalAlpha=1;
      const g=c.createRadialGradient(500,320,35,516,380,673);
      g.addColorStop(0,'#44776530'); g.addColorStop(.56,'#0f282535'); g.addColorStop(1,'#020f12bd');
      c.fillStyle=g;c.fillRect(0,0,1024,768);
      return c.canvas;
    }
    const zemin = doku();


    // Düzgün kenarların bir kısmını sil, tebeşir tanecikleri bırak.
    function toz(c, siddet=1) {
      const {width:w,height:h}=c.canvas, p=c.getImageData(0,0,w,h), d=p.data;
      for(let i=3;i<d.length;i+=4) {
        if(!d[i]) continue;
        const a=rast();
        d[i]*=1-siddet*(a<.042 ? .4+12*a : a<.24 ? a : rast()*.07);
      }
      c.putImageData(p,0,0);
    }
    function firca() {
      const c=kagit(405,126);
      c.scale(.5,.5);
      c.fillStyle=sari;
      c.fill(new Path2D('M49 26 Q398 5 762 21 Q792 25 794 68 L790 187 Q786 229 753 229 Q366 246 50 230 Q12 227 16 179 L17 58 Q20 28 49 26'));
      for(let i=0;i<570;i++){
        const y=13+rast()*228, g=Math.max(0,1-Math.min(y,252-y)/56)**2*85;
        c.globalAlpha=.28+rast()*.7;c.strokeStyle=i%7?'#ffdb65':'#ffe490';
        c.lineWidth=1+rast()*7;
        const x=rast()*55+g;
        c.beginPath();c.moveTo(x,y+rast()*11-5);
        c.quadraticCurveTo(320,y-8,810-rast()*54-g,y-5+rast()*12);c.stroke();
      }
      toz(c,.72);
      return c.canvas;
    }
    return {doku:zemin.toDataURL('image/webp',.9), firca:firca().toDataURL('image/webp',.89)};
  });
  for(const [ad,url] of Object.entries(veriler)) {
    writeFileSync(new URL('../varlik/'+ad+'.webp',import.meta.url),Buffer.from(url.split(',')[1],'base64'));
  }
} finally { await browser.close(); }

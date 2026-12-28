// Kapak ve menü kâğıtları doğrudan tuvale çizilir. Ağdan resim beklemez.
const $ = id => document.getElementById(id);
window.ileti = metin => {
  $('pencere').close?.();
  $('ileti').querySelector('p').textContent = metin;
  $('ileti').hidden = false;
};
$('hizli').onclick = $('hafif').onclick = () => {
  const u = new URL(location.href);
  u.searchParams.set('mod','hafif');
  location.replace(u);
};
window.onerror = () => { if (!window.hazir) window.ileti('Oyun açılamadı. Tekrar deneyebilirsin.'); };
let tohum = 1453;
const rast = () => (tohum = (Math.imul(1664525,tohum) + 1013904223) >>> 0) / 4294967296;
const mobil = matchMedia('(pointer:coarse)').matches || navigator.maxTouchPoints>1 || /Android|Mobile/i.test(navigator.userAgent);
const beyaz = '#fcfbed', sari = '#ffdb68', pus = '#cadacf', koyu = '#173831';
function kagit(w,h) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  return c.getContext('2d', {willReadFrequently:true});
}
function doku() {
  const c = kagit(mobil?640:1024,mobil?480:768);
  if(mobil)c.scale(.625,.625);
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
  for(let j=0;j<(mobil?35:90);j++) {
    const x = rast()*1250-130, y = rast()*770, a = (rast()-.5)*1.3;
    c.save(); c.translate(x,y); c.rotate(a);
    for(let i=0;i<(mobil?24:52);i++) {
      c.globalAlpha=(.0015+rast()*.005)*(mobil?2.6:1); c.lineWidth=.5+rast()*5;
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
const zemin = window.tahtaDoku = doku();
document.documentElement.style.setProperty('--doku', 'url('+zemin.toDataURL('image/jpeg',.82)+')');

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
  const c=kagit(mobil?405:810,mobil?126:252);
  if(mobil)c.scale(.5,.5);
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
  document.documentElement.style.setProperty('--firca','url('+c.canvas.toDataURL('image/webp',.9)+')');
}
firca();
const kapak=$('kapak');
function ciz(){
  if($('menu').hidden) return;
  tohum=83;
  const w=innerWidth,h=innerHeight,k=Math.min(devicePixelRatio||1,mobil?1.5:2,(mobil?1152:2300)/Math.max(w,h));
  kapak.width=Math.round(w*k);kapak.height=Math.round(h*k);
  const tahta=kapak.getContext('2d');
  tahta.scale(k,k); tahta.drawImage(zemin,0,0,w,h);
  const c=kagit(kapak.width,kapak.height);
  c.scale(k,k);c.lineJoin=c.lineCap='round';
  const grup=(x,y,s,fn,a=0)=>{
    c.save();c.translate(x,y);c.rotate(a);c.scale(s,s);fn();c.restore();
  };
  function iz(d,kal=3,renk=beyaz,alfa=1,dolu=false) {
    const p=typeof d==='string'?new Path2D(d):d;
    c.save(); c.strokeStyle=c.fillStyle=renk;
    if(dolu) { c.globalAlpha=alfa; c.fill(p); }
    for(let i=0;i<4;i++) {
      c.globalAlpha=alfa*[.70,.5,.25,.15][i];
      c.lineWidth=kal*[.91,.99,1.06,.92][i];c.stroke(p);
      c.translate((rast()-.5)*kal*.24,(rast()-.5)*kal*.22);
    }
    c.restore();
  }
  const nokta=(x,y,r,renk=beyaz,a=1)=> {
    c.globalAlpha=a;c.fillStyle=renk;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill();c.globalAlpha=1;
  };
  const yildiz=(x,y,s,renk,alfa=1)=>grup(x,y,s,()=>{
    iz('M0 -13Q1 -1 10 0Q1 1 0 13Q-1 1-10 0Q-1 -1 0 -13',2,renk,alfa);
  },rast()*.43-.21);
  const dik=w/h<.85, dar=h<540, daracik=w/h<1.5, telefon=w/h<.64;
  const boy=Math.min(w/(dik?804:918),h/(dar?954:852));
  const merkez=w/2, ufuk= h*(dik?.56:dar?.585:.59);
  const dugme=parseFloat(getComputedStyle($('basla')).height)||70;
  const basY=Math.min(ufuk+Math.min(h*.118,116),h-dugme-(dar?50:82)-parseFloat(getComputedStyle($('araclar')).top));
  document.documentElement.style.setProperty('--oyna-y',basY+'px');

  function bulut(x,y,s) {
    grup(x,y,s,()=>{
      iz('M-70 12Q-74-5-48-6C-52-33-17-46 2-21Q22-31 33-10Q69-12 66 8Q28 13-70 12M-47 18l38-1m11-1 32-1',2.7,pus,.46);
      iz('M-64 4l15-7m-9 10 21-11M23 9l26-12M39 9l19-9',1.8,pus,.35);
    });
  }
  const sisi= Math.min(Math.max(w/1310,.53),h/800,1.5);
  bulut(w*.095,ufuk-h*(daracik?.108:.19),sisi*.95);
  bulut(w*.86,ufuk-h*(daracik?.114:.224),sisi*.85);
  if (!daracik) {
    bulut(w*.957,ufuk-h*.136,sisi*.61);
    bulut(w*.175,ufuk-h*.078,sisi*.51);
  }
  // Kâğıt uçak ve dönüş izi
  grup(w*(daracik?.105:.145),h*(telefon?.139:daracik?.336:.185),sisi*(daracik?.8:1),()=>{
    c.setLineDash([8,11]);
    iz('M-340 88C-232 -21-127 176-78 87C-54 35-125 49-101 79C-78 103-49 72-23 33',2.6,beyaz,.66);
    c.setLineDash([]);
    iz('M-48 -3L52 -29 3 40-9 11-48-3ZM-9 11L52-29M-9 11L-18 30 -3 23M-18 30-18 8 52-29',3.4,beyaz,.93);
    iz('M-30 -2l14 6M-23 -5l11 6M-17 -6l9 4M1 18l22-22M1 13l17-14M4 23 27-3M6 28l11-12',2.2,beyaz,.45);
  },-.18);
  // Halkalı gezegen
  grup(w*(daracik?.88:.836),h*(telefon?.161:daracik?.345:.224),sisi*(daracik?.68:1),()=>{
    iz('M-33 0C-37-46 33-48 34 0M-31 8C-20 45 23 42 32 8M-31-6C-85-3-72 13 9 9C72 6 84-4 32-7M-32 -6Q-36 1-19 1Q3 4 36-3',3.2,beyaz,.78);
    iz('M-19-11Q-14-22-4-23M-20 14q6 6 12 8m-6-8 9 8m-1-8 8 6M12-16l10 5',3,pus,.5);
  },-.45);
  const deco=[[.065,.24,.61],[.229,.285,.88],[.26,.118,.43],[.69,.106,.67],[.938,.31,.61],[.76,.397,.76],[.34,.462,.5],[.068,.662,.85],[.213,.738,.6],[.81,.717,.7],[.93,.632,.54]];
  for(const [x,y,s] of deco){
    if (y<.39 && (daracik || (x>.21 && x<.79)))continue;
    if (daracik && y===.462)continue;
    yildiz(w*x,h*y,s*sisi*1.45,rast()<.5?sari:beyaz,.82);
  }
  for(let i=0;i<160;i++){
    const x=rast()*w,y=rast()*h;
    if(x>w*.24&&x<w*.77&&y<h*.84)continue;
    nokta(x,y,.3+rast()*1.6*sisi,pus,.28+rast()*.4);
  }
  // Harfler ayrı ayrı, tek parça beyaz tebeşirle.
  const logoS=Math.min(w/(dik?708:886),h/(dar?1050:daracik?1010:848));
  const kosucu=Math.min(boy*1.05,h/1000);
  const ty=Math.min(h*.286,ufuk-Math.min(108*boy,h*.088)-7*boy-147*kosucu-116*logoS-h*.033);
  grup(merkez,ty,logoS,()=>{
    const harf=(d,b=23)=>{
      iz(d,b,beyaz);
      iz(d,b*.97,beyaz,.75);
    };
    harf('M-262-55Q-213-66-139-63M-200-58Q-220 8-218 63',25);
    const e='M-162 32C-99 19-112-30-148-2C-188 34-169 91-111 44';
    harf(e,21);
    harf('M-75-74C-87-35-97 26-95 63M-93 36C-63-30-18-13-39 29C-49 52-78 73-90 53',22);
    grup(160,-2,1,()=>harf(e,21));
    harf('M128-7C102-19 55 6 90 22C104 29 132 34 119 50Q104 69 66 57',21);
    harf('M96 77Q110 94 82 101',12);
    harf('M165-6Q156 25 158 57',22);
    harf('M173-49l-2 4',26);
    harf('M205-8L195 58C201 18 234-19 260-8',22);
    // Kırıntılar, ince çizgiler ve sarı vurgular
    for(let j=0;j<510;j++){
      const x=rast()*530-265,y=rast()*145-75;
      nokta(x,y,rast()*1.7,beyaz,.13+rast()*.68);
    }
    iz('M-269 -4l-35-18M-275 19l-43 1M-265 43l-31 12M281-18l22-29M292 2 329-14M285 24l32 3',7,sari);
    iz('M-225 102Q-92 77 56 87M-201 106Q-68 81 62 86M125 90Q173 89 240 101M-137 109Q-33 95 51 97',5,sari);
    iz('M-230 100Q-99 80 45 85M143 91 217 102',2,sari);
  },-.052);

  // İki kıyı ve aralarında koşan kahraman.
  const kenar=Math.min(w*.218,boy*229);
  const sol=merkez-kenar,sag=merkez+kenar;
  const cimen=(x,y,s)=>grup(x,y,s,()=>{
    iz('M0 0Q-8-18-15-21M0 0Q-2-22 5-29M0 0Q9-15 19-16',3.6);
  });
  function kiyi(x,y,yon) {
    const en=(yon<0?x:w-x)+5;
    const k=Math.min((w*.002+1.6),5.4);
    const yol=t=>y+Math.sin(t*.043)*1.5+Math.sin(t*.013)*2.3+Math.sin(t*.095)*.45;
    const p=new Path2D();
    p.moveTo(x,y);
    for(let t=2;t<en+2;t+=3) p.lineTo(x+t*yon,yol(t));
    iz(p,k);grup(0,k*.88,1,()=>iz(p,k*.45,beyaz,.7));
    for(let t=10;t<en;t+=4+rast()*9) {
      const a=Math.min(t*.62,sisi*(13+22*rast()));
      iz('M'+(x+t*yon)+' '+(yol(t)+k)+'l'+(-.65*a)+' '+a,1+1.8*rast(),beyaz,.45+rast()*.4);
    }
    for(let t=0;t<en;t+=12) {
      const xx=x+t*yon;
      nokta(xx,yol(t)+9+rast()*sisi*39,rast()*1.4);
    }
    cimen(x+yon*en*.72,yol(en*.72),sisi*.8);
    cimen(x+yon*en*.78,yol(en*.78),sisi*.45);
  }
  kiyi(sol,ufuk,-1);kiyi(sag,ufuk,1);
  // Kesik sıçrama yolu
  const atla=t=>ufuk-Math.sin(t*Math.PI)*Math.min(108*boy,h*.088);
  c.setLineDash([Math.max(6,16*boy),Math.max(6,14*boy)]);
  const z=new Path2D();z.moveTo(sol,ufuk);
  for(let i=1;i<101;i++)z.lineTo(sol+kenar*i*.02,atla(i*.01));
  iz(z,Math.max(2.5,4.5*boy),sari);c.setLineDash([]);
  grup(sag+kenar*.25,ufuk,Math.min(boy*1.04,sisi*1.33),()=>{
    iz('M0 0Q-3-78 1-117',5);
    iz('M4-111Q28-120 48-109T89-107L87-64Q64-57 43-66T4-68Z',3,sari);
    for(let x=7;x<86;x+=3) {
      const y=-110-5*Math.sin(x*.074);
      iz('M'+x+' '+y+'l-1 '+(35+rast()*5),3+rast()*2,sari,.91);
    }
    nokta(1,-119,4.6);iz('M-14-1q15-6 29-1',3);
  });
  // Lamba gibi parlayan, küçük yüzlü çöp adam
  const fx=merkez-kenar*.20,fy=atla(.4)-boy*7;
  grup(fx,fy,kosucu,()=>{
    iz('M7-87Q-4-64-12-45M-12-45Q-30-20-39-20L-59-27M-12-45Q6-40 21-44L33-12M-2-75Q-23-57-44-68M-2-75Q20-58 44-86',7.2);
    iz('M10-139C-22-138-28-94 4-88C46-80 54-143 9-139',6.8);
    iz('M13-120l0 3m16-4-.3 3M9-108q9 11 20-2',4.3);
    iz('M-61 -52l-24 1m11 11-27 3m43 3-13 3',3,beyaz,.73);
    iz('M52-111l13-8m-9 18 21-1m-23 11 10 4',3.8,sari);
  },.03);
  // Uzakta Boğaz. Çizim suya yaklaşırken seyrelir.
  const derin= Math.min(w/1200,h/820);
  const baz=h-Math.max(21,h*.069);
  function ev(x,y,s,kat,cam) {
    grup(x,y,s,()=>{
      const a=-kat*14;
      iz('M0 2V'+a+'h'+cam*12+'V2M-3 '+a+'l8 -9h'+(cam*12-9)+'l4 8',1.4,pus,.33);
      for(let j=0;j<kat;j++)for(let i=0;i<cam;i++)if(rast()>.18)
        iz('M'+(i*12+5)+' '+(-j*14-6)+'v-4',2.6,rast()>.72?sari:pus,.21+rast()*.29);
    });
  }
  for(const yon of [-1,1]) {
    const t=yon<0?0:w,gen=w*(dik?.44:.31);
    let x=0;
    while(x<gen) {
      const m=2+Math.floor(rast()*4),s=derin*(.56+rast()*.65);
      ev(t-yon*x-(yon===1?m*12*s:0),baz-2,s,Math.ceil((.55+rast())*(5-4*x/gen)),m);
      x+=(m*12+3)*s;
    }
    for(let i=0;i<96;i++){
      const X=t-yon*rast()*gen,Y=baz+Math.pow(rast(),2)*h*.056;
      iz('M'+X+' '+Y+'h'+(rast()*62*derin),rast()*2+.5,pus,.23+rast()*.29);
    }
  }
  grup(w*.106,baz,derin,()=>{
    iz('M-21 -7L-23-109H23L21-4',2,koyu,1,true);
    iz('M-22 0l-1-108M22 0l1-108M-24-84h49M-28-98h55l1-10h-56Zm4-10v-24h48v24M-28-132L0-183l29 51Z M0-182v-10M-31-132H32',2.9,pus,.63);
    for(let x=-19;x<24;x+=8)iz('M'+x+' -99v-8m1-5v-11',3.5,pus,.45);
    for(let i=0;i<3;i++) iz('M-11 '+(-72+24*i)+'v9m11-9v9m11-9v9',3.5,pus,.48);
    iz('M-14-135 0-178M8-135 2-169M15-135 7-161',2,pus,.45);
  });
  grup(w*.89,baz,derin,()=>{
    iz('M-49 -4v-155h-9V-6M-49-153h9v139M-49-136h9m-9 17h9M-49-90h9m-230 5Q-143-80-49-143Q60-55 194-70M-319-52Q-82-71 174-57M-307-48Q-65-66 174-53',3,pus,.54);
    for(let i=-255;i<175;i+=12) {
      const n=i<-46?-85-58*(1-(Math.min(224,-i-46)/224))**2:-63-80*(1-(i+46)/250)**2;
      iz('M'+i+' -60V'+n,1.5,pus,.45);
    }
    nokta(-54,-162,2.9,sari,.9);
  });
  toz(c);
  tahta.drawImage(c.canvas,0,0,w,h);
}
let yenile;
addEventListener('resize',()=>{clearTimeout(yenile);yenile=setTimeout(ciz,80)});
ciz();

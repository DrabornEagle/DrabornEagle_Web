import { dunyaVekil, BOLUMLER } from '../../sim/vekil.js';
import { Oyun } from './oyun.js';
import { TAHTA } from '../cekirdek/dunya.js';
import { MERKEZ } from '../cekirdek/desen.js';
import { Vector3 } from 'three';

// Kamera, bölüm sırası, oyuncu, fizik ve ışın kesişimleri 3B sürümle ortaktır.
// Hafif mod aynı noktaları pahalı ara dokular oluşturmadan ekrana yansıtır.
export function hafifKur(tuval,en,boy,ses) {
  const dunya=dunyaVekil(en,boy);
  dunya.b.kalite=.6;
  const c=tuval.getContext('2d',{alpha:false,willReadFrequently:true});
  dunya.boyut=(w,h)=>{
    dunya.motor.w=tuval.width=w;
    dunya.motor.h=tuval.height=h;
  };
  dunya.boyut(en,boy);
  const katman=new Cizimler();
  dunya.tahtaAdam={ciz:L=>katman.tahta=L,gizle:()=>katman.tahta=[]};
  const bolumler=[...BOLUMLER];
  bolumler[4]=o=>{
    const b=BOLUMLER[4](o);
    b.kur=()=>{};
    // Basitleştirilmiş geçişte ilk kareden itibaren uzay kamerasını kullan.
    b.uzayPayi=()=>1;
    b.cizdir=L=>{katman.uzayAdam=L;};
    return b;
  };
  const oyun=new Oyun({dunya,bolumler,c3:katman,ses});
  const kamera=dunya.kare;
  dunya.kare=k=>{kamera(k); ciz(c,oyun,katman,k);};
  return {dunya,oyun};
}

const ak='#fffcec', sari='#ffdc72', renkler=[ak,'#ff9284','#ffdf65','#89e3ff','#a3ffb3','#e2afff'];
const v=new Vector3();
const tam=Math.PI*2;
const kis=(n,a,b)=>Math.min(b,Math.max(a,n));
function taneler(x) {const n=Math.sin(x*72.73+195.3)*5969;return n-Math.floor(n);}
function cember(c,x,y,r,renk) {
  c.fillStyle=renk;c.beginPath();c.arc(x,y,r,0,tam);c.fill();
}
function yol(c,n,kal,renk,kesik=false) {
  if(n.length<2 || !Number.isFinite(kal))return;
  c.beginPath();c.moveTo(...n[0]);
  for(let i=1;i<n.length;i++) c.lineTo(...n[i]);
  c.lineWidth=kal;c.strokeStyle=renk;
  if(kesik)c.setLineDash([kal*2,kal*2.5]);
  c.stroke(); if(kesik)c.setLineDash([]);
}
function resim(c,x,y,a,b,renk){
  c.fillStyle=renk;c.fillRect(x,y,a,b);
}
class Cizimler {
  constructor(){
    this.temizle();
    this.kagit=document.createElement('canvas');
    this.murekkep=this.kagit.getContext('2d',{willReadFrequently:true});
  }
  temizle(){
    this.id=0;this.izler=new Map();this.kirinti=[];this.tahta=[];this.kisi=null;this.kalem=null;
  }
  ekle({hat,kalin,renk=this.renk,belirgin}){
    this.izler.set(++this.id,{hat,kalin,renk:belirgin?sari:renkler[renk]||ak,n:[]});
    return this.id;
  }
  uzat(id,x,y){this.izler.get(id)?.n.push([x,y]);}
  bitir(id){if(this.izler.get(id)?.n.length===0)this.sil(id);}
  sil(id){this.izler.delete(id);}
  silAralik(id,a,b){
    for(const [k,q] of this.izler) {
      if(id && id!==k)continue;
      q.n=q.n.filter(p=>p[0]<a||p[0]>b);
      if(!q.n.length)this.sil(k);
    }
  }
  renkVer(i){this.renk=i;}
  adam(L,hat){this.kisi=L.length?{L,hat}:null;}
  tebesir(t){this.kalem=t;}
  toz(x,y,hat,{n=4,vx=0,vy=.5,yay=.15,renk=0}={}){
    if(this.kirinti.length>140)return;
    for(let i=0;i<Math.min(n,18);i++) {
      this.kirinti.push({x:x+yay*(Math.random()-.5),y,hat,renk:renkler[renk]||ak,
        vx:vx+Math.random()-.5,vy:vy+Math.random()*1.25,t:.25+.58*Math.random()});
    }
  }
  guncelle(dt){
    this.kirinti=this.kirinti.filter(z=>{
      z.t-=dt;z.vy-=4*dt;z.x+=dt*z.vx;z.y+=dt*z.vy;
      return z.t>0;
    });
  }
}

function fon(c,o,w,h) {
  const bol=o.bol.ad, t=o.ta;
  if (bol==='tahta'||bol==='son'||bol==='kayip') {
    c.drawImage(window.tahtaDoku,0,0,w,h);
    return;
  }
  const sinif=bol==='sinif',cati=bol==='cati',bogaz=bol==='bogaz';
  const renk=sinif?['#163233','#406760','#273e37']:cati?['#243e63','#b36769','#583f54']:bogaz?['#111a3a','#69456a','#1f3558']:['#0b1027','#262044','#091832'];
  const g=c.createLinearGradient(0,0,0,h);
  g.addColorStop(0,renk[0]);g.addColorStop(.69,renk[1]);g.addColorStop(1,renk[2]);
  resim(c,0,0,w,h,g);
  const m=Math.min(w,h);
  if(sinif) {
    const yan=m*.56,uz=m*.76;
    for(let x=-(o.kX*9)%yan;x<w;x+=yan){
      const y=h*.17;
      resim(c,x,y,yan*.82,uz,'#a4d5c639');
      resim(c,x+yan*.39,y,yan*.04,uz,'#33514c');
      resim(c,x,y+uz*.41,yan*.82,yan*.04,'#33514c');
      resim(c,x-6,y+uz,yan*.82+12,yan*.038,'#c2a88480');
    }
    cember(c,w*.77,h*.23,m*.068,'#233f39');
    cember(c,w*.77,h*.23,m*.061,'#e1debc');
    yol(c,[[w*.77-m*.034,h*.23],[w*.77,h*.23],[w*.77+m*.019,h*.23-m*.034]],m*.008,'#1f3632');
  }else{
    for(let i=0;i<132;i++){
      const x=(w*(1+taneler(i))-(o.kX*2)%w)%w;
      cember(c,x,taneler(i+303)*h,taneler(i+207)*m*.002+.4,'#f9fdffd9');
    }
    if(cati||bogaz){
      cember(c,w*.72,h*.26,m*.082,cati?'#ffe7af':'#ffeeca');
      for(let kat=0;kat<2;kat++){
        const genislik=m*.077, taban=h*(.74+.035*kat);
        for(let i=0;i<w/genislik+3;i++){
          const x=i*genislik-(o.kX*(kat+1)*m*.018)%(genislik*2);
          const yukseklik=(1.5+taneler(i%2+3*kat)*2.2)*genislik;
          resim(c,x,taban-yukseklik,genislik+1,yukseklik,kat?'#172c4066':'#0a22373b');
          for(let j=0;j<3;j++)resim(c,x+.27*genislik,taban-yukseklik+genislik*(j+.5)*.4,.16*genislik,.16*genislik,'#ffce783f');
        }
      }
      if(bogaz){
        resim(c,0,h*.77,w,h*.23,'#162e47');
        for(let i=0;i<95;i++){
          const u=taneler(i+1605);
          resim(c,w*taneler(i)+Math.sin(t*1.4+i)*6,h*(.77+.23*u),m*(.012+.06*u),1.2,i%7?'#82b7cf80':'#ffd77d8f');
        }
      }
    }
  }
  c.globalAlpha=.15;c.drawImage(window.tahtaDoku,0,0,w,h);c.globalAlpha=1;
}

// Çizgiler ayrı saydam katmanda. Silgi ve kafa taşınırken sadece mürekkep silinir.
function tahta(c,o,k,w,h,yansit) {
  if(k.kagit.width!==w||k.kagit.height!==h){k.kagit.width=w;k.kagit.height=h;}
  const p=k.murekkep;
  p.clearRect(0,0,w,h);p.lineCap=p.lineJoin='round';
  const nokta=(x,y)=>yansit(v.set(x,y,TAHTA.z));
  const a=nokta(0,1),b=nokta(0,1.2),olcek=Math.abs(a[1]-b[1])/.2;
  if(o.bol.ad==='son' && !o.sonucK) {
    const B=o.bol;
    for(let i=0;i<2900;i++) {
      const t=i/2900,r=.303+.46*t*t+.05*(taneler(i)-.5),aci=-3.1*Math.log(r/.3)+Math.PI*(i%2)+(taneler(i+36)-.5)*2;
      const x=MERKEZ[0]+Math.cos(aci)*r,y=MERKEZ[1]+Math.sin(aci)*r;
      const [px,py]=nokta(x,y);
      p.globalAlpha=(1-.77*t)*B.izgara.kalanYer(x,y)*.59;
      cember(p,px,py,.0028*olcek*(1+taneler(i+123)*2),ak);
    }
    p.globalAlpha=1;
  }
  for(const e of o.b.elIz) {
    if (e.tur==='bosluk') {
      const [x0,y0,x1,y1]=e.kutu;
      const [x,y]=nokta(x0,y0), [x2,y2]=nokta(x1,y1);
      p.clearRect(x,y,x2-x,y2-y);
    } else if (e.tur==='sil' && e.n.length) {
      p.globalCompositeOperation='destination-out';
      for (const [x,y,f,a] of e.n) {
        const [sx,sy]=nokta(x,y);
        p.save();p.globalAlpha=kis(f,0,1);p.translate(sx,sy);p.rotate(-a);
        resim(p,-.075*olcek,-.03*olcek,.15*olcek,.06*olcek,ak);p.restore();
      }
      p.globalCompositeOperation='source-over';
    } else if (e.tur==='ciz' && e.n.length) {
      const kal=Math.max(1,e.kal*olcek);
      p.globalAlpha=e.n[0][2]<0?.17:.96;
      yol(p,e.n.map(q=>nokta(q[0],q[1])),kal,ak);
      p.globalAlpha=1;
    }
  }
  c.drawImage(k.kagit,0,0);
  if (o.bol.ad==='tahta'){
    const [x,y]=nokta(TAHTA.x1,0);
    if (x<w && x>0) {
      resim(c,x,0,w-x,h,'#728c77');
      resim(c,x,0,olcek*.06,h,'#926344');
      resim(c,x,0,olcek*.008,h,'#ddab75');
    }
  }
  const sil=o.sEl || o.bol.el || o.b.silgiEl;
  if (sil) {
    const [x,y]=nokta(sil.p?.x??sil.x,sil.p?.y??sil.y);
    c.save();c.translate(x,y);c.rotate(-(sil.aci??o.silgiD?.a??0));c.scale(olcek,olcek);
    resim(c,-.078,-.024,.156,.06,'#172523');
    resim(c,-.075,-.034,.15,.055,'#d39959');
    resim(c,-.073,-.031,.146,.006,'#ffe4bb');c.restore();
  }
}
function ciz(c,o,k,{uzay,bak}) {
  const B=o.bol,w=c.canvas.width,h=c.canvas.height;
  const kamera=uzay>.5?o.w.uKam:o.w.kam;
  const yansit=q=>{
    q.project(kamera);
    return [(q.x+1)*w/2,(1-q.y)*h/2];
  };
  const nokta=(x,y,hat=B.hat)=>yansit(hat.yer(x,y,v));
  const birim=(x,y,hat=B.hat)=>kis(Math.abs(nokta(x,y,hat)[1]-nokta(x,y+1,hat)[1]),.1,h);
  const kisi=(L,hat=B.hat)=>{
    for(const q of L) {
      if(q===o.adam.halka)continue; // Yerini sarı kılavuz gösteriyor.
      const n=[],kal=Math.max(1.5,birim(q.x[0],q.y[0],hat)*.047*(q.k??1));
      for(let j=0;j<q.x.length;j++){
        if(q.p && q.p[j]<=0){yol(c,n,kal,ak);n.length=0;}
        else n.push(nokta(q.x[j],q.y[j],hat));
      }
      yol(c,n,kal,ak);
    }
  };
  c.lineCap=c.lineJoin='round';
  fon(c,o,w,h);
  if(!o.gidis && (o.tahtada || o.sonucK)) tahta(c,o,k,w,h,yansit);
  if(!o.gidis && !o.tahtada && !B.kendiFizik){
    const sira=B.ad==='sinif', cati=B.ad==='cati';
    for(const z of B.zemin){
      if(z.at(-1)[0]<o.kX-27 || z[0][0]>o.kX+36)continue;
      const n=z.map(([x,y])=>nokta(x,y));
      const a=n[0],b=n.at(-1);
      if (a[0]>w*1.3||b[0]<-w*.3)continue;
      const s=birim(...z[0]);
      if (!Number.isFinite(s) || s<1 || !a.every(Number.isFinite) || !b.every(Number.isFinite)) continue;
      c.beginPath(); c.moveTo(...a);
      for (const q of n)c.lineTo(...q);
      const alt=sira?Math.max(a[1],b[1])+.22*s:h+2;
      c.lineTo(b[0],alt);c.lineTo(a[0],alt);c.closePath();
      c.fillStyle=sira?'#906341':cati?'#3d2b3d':'#26354a'; c.fill();
      if(sira){
        for(const x of [a[0]+.1*s,b[0]-.23*s]) resim(c,x,alt-.02*s,.12*s,s*4,'#453d32');
      }else if(cati){
        yol(c,n,Math.max(4,s*.18),'#9f5347');
        for(let x=Math.max(-w,a[0]+s*.4);x<Math.min(w,b[0]-s*.25);x+=s*.95) {
          for(let j=1;j<4;j++)resim(c,x,Math.max(a[1],b[1])+s*j*.9,s*.34,s*.45,taneler(x+j)>.74?'#ffca7b':'#665060');
        }
      }else{
        for(let x=Math.max(-w,a[0]+s*.18);x<Math.min(w,b[0]);x+=s*.26)resim(c,x,Math.max(a[1],b[1])+s*.15,s*.03,s*taneler(x),'#43506a');
      }
      yol(c,n,Math.max(1.8,s*.046),sira?'#fed799':ak);
    }
    if (B.tehlikeX!==undefined && !B.silgi) {
      const x=nokta(B.tehlikeX,o.g.Y)[0];
      if(x>0&&x<w*1.5){
        resim(c,0,0,x,h,'#17345470');
        for(let i=0;i<180;i++){
          const u=taneler(i)*x,y=(taneler(i+200)+o.ta*1.8)%1*h;
          yol(c,[[u,y],[u-5,y+16]],1.5,'#d2eaffa8');
        }
      }
    }
  }
  if(B.uzay){
    const [x,y]=nokta(...B.S.H);
    const r=Math.max(2,Math.abs(nokta(B.S.H[0]+B.S.rh,B.S.H[1])[0]-x));
    const halo=c.createRadialGradient(x,y,0,x,y,r*2.8);
    halo.addColorStop(0,'#05081a');halo.addColorStop(.32,'#100822');halo.addColorStop(.37,'#f9d8b1');halo.addColorStop(.53,'#dd6d9470');halo.addColorStop(1,'#6e598a00');
    cember(c,x,y,r*2.8,halo);
    for(const q of [B.kendi,...B.cizgiler.filter(q=>q.aktif)]){
      let n=[];
      for(let i=Math.max(q.i0||0,q.n-300);i<q.n;i++){
        if(q.kop?.[i]||q.yut?.[i]>.9){yol(c,n,3,ak);n=[];}
        else n.push(nokta(q.x[i],q.y[i]));
      }
      yol(c,n,3,ak);
    }
    kisi(k.uzayAdam||[]);
  }
  for(const q of k.izler.values()){
    if(!q.n.length)continue;
    const n=q.n.map(p=>nokta(p[0],p[1],q.hat));
    const kal=kis(q.kalin*birim(...q.n[0],q.hat),1.8,24);
    yol(c,n,kal,q.renk);
  }
  if(k.tahta.length) kisi(k.tahta);
  if(k.kisi)kisi(k.kisi.L,k.kisi.hat);
  if(o.asama==='kafa'&&!o.kafaV.length&&!o.ucanKafa&&!B.kendiFizik){
    const [x,y]=o.adam.boyun(),s=birim(x,y)*.17;
    c.save();c.beginPath();c.arc(...nokta(x,y+.17),s,0,tam);
    c.setLineDash([s*.28,s*.26]);c.lineWidth=kis(.09*s,1.7,4);c.strokeStyle=sari;c.stroke();c.restore();
  }
  for(const q of k.kirinti){
    const [x,y]=nokta(q.x,q.y,q.hat);
    c.globalAlpha=kis(q.t*2,0,1);cember(c,x,y,1+taneler(q.x),q.renk);
  }
  c.globalAlpha=1;
  for(const t of o.topla){
    if(!t.var||Math.abs(t.X-o.kX)>22)continue;
    const [x,y]=nokta(t.X,t.Y), s=birim(t.X,t.Y);
    c.save();c.shadowColor=sari;c.shadowBlur=9;
    yol(c,[[x-s*.11,y+s*.14],[x+s*.11,y-s*.14]],s*.112,renkler[t.renk]||sari);
    c.restore();
  }
  const m=o.imlec;
  if(!o.gidis&&!B.silgiElde && (m.bas || (m.var&&!m.dokun))) {
    const [x,y]=nokta(o.uc.X,o.uc.Y);
    const f=Math.min(w,h)/550;
    c.save();c.translate(x,y);c.scale(f,f);c.rotate(-.78);
    const L=24+38*o.tebesir;
    resim(c,0,-5,L,11,'#c1c3b9');resim(c,0,-6,L,8,renkler[o.renk]||ak);
    cember(c,1,0,5,'#f5f4e2');c.restore();
  }
  if(bak.solma>0) resim(c,0,0,w,h,'rgba(11,28,22,'+bak.solma+')');
}

const clamp=(v,min,max)=>Math.max(min,Math.min(v,max));
const distance=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]);
const key=(x,y,z)=>(x+50)*10000+(z+50)*100+(y+20);
const int=v=>Math.floor(v+.5);
const available=['wood','stone','grass','lamp'];
export class Game{
  constructor(land,emit,record){
    this.land=land;
    this.emit=emit;
    this.tiles=new Map(land.tiles.map(row=>[key(...row),row]));
    this.foundation=new Map();
    for(const [x,y,z,w,h,d] of land.decor)if(w===1&&d===1&&h>=2&&y<0)this.foundation.set(key(x,0,z),y+h/2);
    this.edits=new Map();
    this.regen=new Map();
    this.bag={wood:0,stone:0,grass:0,lamp:0,gem:0,sword:0,pick:0};
    this.totals={wood:0,stone:0,gem:0,placed:0,sword:0,won:0};
    this.xp=0;this.stage=0;this.elapsed=0;this.hp=100;this.bossHP=land.bossMax;
    this.slot=0;this.time=0;this.meteors=[];this.foes=[];this.sparks=[];
    this.shot=-10;this.attack=0;this.wave=0;this.nextFire=0;this.enemyIndex=0;
    this.mined=0;this.lastMine=-5;this.forceSave=false;this.nextRegen=0;
    this.home();
    if(record?.version===land.version){
      if(record?.edits instanceof Array){
        for(const [id,value] of record.edits){
          if(!Number.isInteger(id))continue;
          if(value==null){
            const row=this.tiles.get(id);
            if(!row||!land.hard[row[3]])continue;
            this.tiles.delete(id);
            this.edits.set(id,null);
            if(['gem','rock','stone','slate','wood'].includes(row[3]))this.regen.set(id,[125,row]);
          }else if(Array.isArray(value)&&value.length===5&&value.slice(0,3).every(Number.isInteger)&&key(...value)===id&&available.includes(value[3])&&!this.tiles.has(id)){
            this.tiles.set(id,value);this.edits.set(id,value);
          }
        }
      }
      for(const field of ['xp','stage','elapsed','hp','bossHP','slot'])if(Number.isFinite(record[field]))this[field]=record[field];
      for(const field of ['bag','totals'])for(const k in this[field])if(Number.isFinite(record[field]?.[k]))this[field][k]=clamp(record[field][k],0,999);
      this.stage=clamp(Math.floor(this.stage),0,land.goals.length);
      this.slot=clamp(Math.floor(this.slot),0,5);
    }
  }
  save(){
    const {bag,totals,xp,stage,elapsed,hp,bossHP,slot}=this;
    return {version:this.land.version,bag,totals,xp,stage,elapsed,hp,bossHP,slot,edits:[...this.edits]};
  }
  home(){
    this.pos=[this.land.spawn[0],.502,this.land.spawn[2]];
    this.vy=0;this.yaw=0;this.pitch=-.13;this.grounded=true;
  }
  get eye(){return [this.pos[0],this.pos[1]+1.5,this.pos[2]]}
  get dir(){
    const t=Math.cos(this.pitch);
    return [t*Math.sin(this.yaw),Math.sin(this.pitch),-t*Math.cos(this.yaw)];
  }
  get night(){return this.elapsed>=this.land.sunset}
  get alive(){return this.night&&this.bossHP>0}
  get boss(){
    const p=(this.elapsed-this.land.sunset)/(this.land.cycle-this.land.sunset);
    return this.alive?[0,20-p*9,-.5+p*3]:null;
  }
  get focus(){
    const eye=this.eye,dir=this.dir;
    let last=eye.map(int);
    for(let d=.06;d<this.land.reach;d+=.038){
      const x=int(eye[0]+dir[0]*d),y=int(eye[1]+dir[1]*d),z=int(eye[2]+dir[2]*d);
      const block=this.tiles.get(key(x,y,z));
      if(block)return {block,last};
      if(y<(this.foundation.get(key(x,0,z))??-100))break;
      last=[x,y,z];
    }
    return null;
  }
  get current(){return this.land.goals[this.stage]}
  award(n){
    this.xp+=n;
    let advanced=false;
    while(this.current&&this.totals[this.current[0]]>=this.current[1]){
      this.xp+=25;this.stage++;advanced=true;
    }
    this.forceSave=true;
    if(advanced)this.emit('quest','Görev tamamlandı   +25 XP');
    return advanced;
  }
  collide(x,y,z){
    for(let px=int(x-.31);px<=int(x+.31);px++)for(let pz=int(z-.31);pz<=int(z+.31);pz++){
      if(y<(this.foundation.get(key(px,0,pz))??-100))return true;
      for(let py=int(y+.001);py<=int(y+1.79);py++)if(this.tiles.has(key(px,py,pz)))return true;
    }
    return false;
  }
  move(dx,dy,dz){
    const p=this.pos;
    if(!this.collide(p[0]+dx,p[1],p[2]))p[0]+=dx;
    if(!this.collide(p[0],p[1],p[2]+dz))p[2]+=dz;
    this.grounded=false;
    if(!this.collide(p[0],p[1]+dy,p[2]))p[1]+=dy;
    else {
      this.grounded=dy<0;
      if(dy<0)p[1]=Math.floor(p[1]+.5)+.5-1+.001;
      this.vy=0;
    }
    if(p[1]<-11){this.home();this.hurt(12)}
    if(Math.abs(p[0])<1.6&&Math.abs(p[2]+6)<.93&&Math.abs(p[1]-.5)<1.15){
      this.pos=[...this.land.portal];this.yaw=-Math.PI*.5;this.vy=0;
      this.emit('note','Buz Adası • Menüden üsse dönebilirsin');
    }
  }
  hurt(n){
    this.hp-=n;
    this.nextRegen=this.time+6;
    this.emit('hurt',n);
    if(this.hp<=0){
      this.home();this.hp=100;this.foes=[];this.meteors=[];
      this.wave=this.time+5;this.emit('note','Meydanda yeniden doğdun');
    }
    this.forceSave=true;
  }
  burst(p,k){
    for(let j=0;j<10;j++)this.sparks.push({p:p.slice(0,3),v:[Math.random()*5-2.5,Math.random()*4,Math.random()*5-2.5],k,size:.12,life:.36});
  }
  canCraft(r){
    if(['pick','sword'].includes(r.id)&&this.bag[r.id]||r.id==='heal'&&this.hp>=100||r.id==='lamp'&&this.bag.lamp>996)return false;
    return Object.entries(r.cost).every(([k,n])=>this.bag[k]>=n);
  }
  craft(id){
    const r=this.land.recipes.find(row=>row.id===id);
    if(!r||!this.canCraft(r))return false;
    for(const [k,n] of Object.entries(r.cost))this.bag[k]-=n;
    if(id==='heal')this.hp=Math.min(100,this.hp+40);
    else if(id==='lamp')this.bag.lamp+=3;
    else this.bag[id]=1;
    this.totals.sword=this.bag.sword;
    this.award(10);this.emit('craft',r.name+' hazır');return true;
  }
  strike(){
    const origin=this.eye,look=this.dir;
    let next=null,best=3.4;
    for(const f of this.foes){
      const center=[f.pos[0],f.pos[1]+.8,f.pos[2]],d=distance(origin,center);
      const delta=center.map((v,i)=>v-origin[i]);
      if(d>=best||delta.reduce((sum,n,i)=>sum+n*look[i],0)/d<.54)continue;
      let blocked=false;
      for(let j=1;j<12;j++)if(this.tiles.has(key(...origin.map((v,i)=>int(v+delta[i]*j/12))))){blocked=true;break}
      if(!blocked){next=f;best=d}
    }
    if(!next){this.emit('note','Yaklaş ve gölgeye nişan al');return}
    const dmg=(this.bag.sword?24:13)+Math.min(10,Math.floor(this.xp/100)+1);
    next.hp-=dmg;next.stun=this.time+.32;
    this.burst([next.pos[0],next.pos[1]+.86,next.pos[2]],'eye');
    if(next.hp<=0){this.foes.splice(this.foes.indexOf(next),1);this.award(18);this.emit('reward','Gölge dağıldı   +18 XP')}
    else this.emit('hit','Gölge   '+next.hp+' / 42');
  }
  blast(){
    if(!this.alive||this.time-this.shot<1.7||!this.bag.sword)return;
    this.shot=this.time;
    this.bossHP=Math.max(0,this.bossHP-15);
    this.burst(this.boss||[0,10,-15],'gem');
    this.emit('shot','');
    if(!this.bossHP){
      this.totals.won=1;this.award(100);
      this.emit('reward','Ay yenildi!   +100 XP');this.meteors=[];
    }
  }
  use(){
    if(this.time<this.attack)return;
    this.attack=this.time+(this.slot<2?.32:.42);
    this.emit('swing');
    const tool=this.land.hotbar[this.slot];
    if(tool==='sword'){this.strike();return}
    const hit=this.focus;
    if(!hit){this.emit('note','Biraz daha yaklaş');return}
    const [x,y,z,k,placed]=hit.block;
    const id=key(x,y,z);
    if(tool==='pick'){
      const limit=this.land.hard[k];
      if(!limit){this.emit('note','Korunan yapı');return}
      if(this.lastId!==id||this.time-this.lastMine>3)this.mined=0;
      this.lastId=id;this.lastMine=this.time;this.mined+=1+this.bag.pick;
      this.burst([x,y+.39,z],k);
      if(this.mined<limit){this.emit('mine',this.mined/limit);return}
      const item=this.land.loot[k]||'grass';
      if(this.bag[item]>=999){this.emit('note','Çanta dolu');return}
      this.mined=0;this.bag[item]++;
      if(!placed&&this.totals[item]!=null)this.totals[item]++;
      this.tiles.delete(id);
      this.edits.set(id,null);
      if(!placed&&['wood','stone','gem'].includes(item))this.regen.set(id,[this.time+125,hit.block]);
      this.emit('update');
      if(!this.award(placed?0:item==='gem'?8:2))this.emit('reward','+1 '+this.land.names[item]);
    }else{
      const [a,b,c]=hit.last;
      if(!this.bag[tool]){this.emit('note',this.land.names[tool]+' topla');return}
      if(Math.abs(x-a)+Math.abs(y-b)+Math.abs(z-c)!==1||Math.abs(a)>39||Math.abs(c)>37||b<0||b>22||
         (Math.abs(a)<=1&&c>=2&&c<=12)||(Math.abs(a)<=2&&c>=-12&&c<=-2)||
         (Math.abs(a-this.land.guide[0])<1&&Math.abs(c-this.land.guide[2])<1)){
        this.emit('note','Yolun dışına inşa et');return
      }
      const target=key(a,b,c);
      const row=[a,b,c,tool,true];
      this.tiles.set(target,row);
      if(this.collide(...this.pos)){this.tiles.delete(target);this.emit('note','Bir adım geri çekil');return}
      this.edits.set(target,row);this.bag[tool]--;this.totals.placed++;
      this.award(this.totals.placed<=3?1:0);this.emit('update');this.emit('place');
    }
  }
  tick(dt,input){
    this.time+=dt;
    this.elapsed+=dt;
    if(this.elapsed>=this.land.cycle){
      this.elapsed=0;this.bossHP=this.land.bossMax;
      this.meteors=[];this.foes=[];this.emit('note','Şafak söktü');
    }
    const a=this.yaw,p=this.pos;
    const len=Math.max(1,Math.hypot(input.right,input.forward)),speed=5*dt/len;
    if(input.jump&&this.grounded)this.vy=11.6;
    this.vy=Math.max(-28,this.vy-43*dt);
    this.move((input.right*Math.cos(a)+input.forward*Math.sin(a))*speed,this.vy*dt,
        (input.right*Math.sin(a)-input.forward*Math.cos(a))*speed);
    if(this.time>this.nextRegen&&this.hp<100){this.hp=Math.min(100,this.hp+1);this.nextRegen=this.time+1}
    if(input.use)this.use();
    for(const [id,[due,row]] of this.regen)if(this.time>due){
      if(this.tiles.has(id)){this.regen.delete(id);continue}
      if(distance(p,row)>2.1){
        this.tiles.set(id,row);this.edits.delete(id);this.regen.delete(id);this.emit('update');
      }
    }
    if(this.alive&&this.time>=this.wave&&this.foes.length<3){
      const [x,z]=this.land.enemies[this.enemyIndex++%this.land.enemies.length];
      this.foes.push({pos:[x,.5,z],hp:42,stun:0,next:0});
      this.wave=this.time+13;
    }
    if(this.alive&&this.time>=this.nextFire){
      this.meteors.push({pos:p.slice(),remaining:2.15});this.nextFire=this.time+6.6;
      this.emit('alarm','Meteor! Kırmızı alandan çık');
    }
    for(const f of this.foes){
      if(this.time<f.stun)continue;
      const diffX=p[0]-f.pos[0],diffZ=p[2]-f.pos[2],d=Math.hypot(diffX,diffZ);
      if(d<=1.62&&Math.abs(p[1]-f.pos[1])<1.5){
        if(this.time>=f.next){this.hurt(9);f.next=this.time+1.55}
      }else if(d>.001){
        const x=f.pos[0]+diffX/d*1.91*dt,z=f.pos[2]+diffZ/d*1.91*dt;
        for(let y=int(f.pos[1]-.5)+1;y>=int(f.pos[1]-.5)-2;y--){
          if(this.tiles.has(key(int(x),y,int(z)))&&!this.collide(x,y+.502,z)){f.pos=[x,y+.502,z];break}
        }
      }
    }
    for(const m of this.meteors){
      m.remaining-=dt;
      if(m.remaining<=0){
        this.burst(m.pos,'eye');
        let shelter=false;
        for(let y=int(p[1])+2;y<=23;y++)if(this.tiles.has(key(int(p[0]),y,int(p[2]))))shelter=true;
        if(!shelter&&distance(p,m.pos)<2.33)this.hurt(24);
      }
    }
    this.meteors=this.meteors.filter(m=>m.remaining>0);
    for(const s of this.sparks){s.life-=dt;s.v[1]-=10*dt;s.size=Math.max(.001,s.life*.33);for(let i=0;i<3;i++)s.p[i]+=dt*s.v[i]}
    this.sparks=this.sparks.filter(s=>s.life>0);
  }
}

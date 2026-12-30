// The same literal coordinates, palette, creatures and recipes feed Rojo and WebGL.
// Y is up. One world unit is a three-stud block. A tile is centred on its coordinate.
export const letters={
 D:['11110','11011','11011','11011','11011','11011','11110'],
 R:['11110','11011','11011','11110','11110','11011','11011'],
 A:['01110','11011','11011','11011','11111','11011','11011'],
 B:['11110','11011','11011','11110','11011','11011','11110'],
 O:['01110','11011','11011','11011','11011','11011','01110'],
 N:['110011','111011','111011','111111','110111','110111','110011'],
 L:['11000','11000','11000','11000','11000','11000','11111']
};
export function makeLand() {
  const tones = {
    moss:'79c54a', mint:'9bd958', fern:'60b446', earth:'995837', loam:'bd7544', grass:'87cb48',
    rock:'78859e', stone:'929eae', slate:'596381', cliff:'454965', deep:'313855', coal:'272940',
    snow:'e7fcff', ice:'80e2fb', pine:'16836a', tip:'41b55b', darkleaf:'227544', leaf:'43b646', lime:'7bd635',
    bloom:'f96b98', peach:'ffacc0', root:'79402c', wood:'995133', bark:'5e372a', cut:'edb05c', board:'ce7a38',
    path:'ebbe70', sand:'ffe299', straw:'f5d485', ochre:'d29650', brick:'978799', marble:'d1d9e8', wall:'a8b5ca',
    rim:'53658b', shadow:'243253', roof:'1479b3', blue:'125394', teal:'11c4d2', glint:'8affff', gem:'00efe5',
    gold:'ffae23', light:'ffe474', sky:'3cd5ff', flag:'ff405e', violet:'ae82ff', iris:'7354c6',
    lamp:'ffda75', water:'33b9eb', foam:'ccfaff', cloud:'f3fbff', eye:'ff5d43', dusk:'514569', moon:'8675ae'
  };
  const hard = {moss:1,mint:1,fern:1,grass:1,earth:1,loam:1,wood:2,board:1,
    leaf:1,pine:1,lime:1,darkleaf:1,bloom:1,peach:1,tip:1,rock:3,stone:3,slate:3,snow:1,ice:2,gem:4,lamp:1};
  const loot = {wood:'wood',board:'wood',stone:'stone',rock:'stone',slate:'stone',gem:'gem',ice:'stone',lamp:'lamp'};
  const recipes=[
    {id:'pick',name:'Çelik kazma',desc:'Bir vuruşta iki kat kazı gücü',cost:{wood:2,stone:2}},
    {id:'sword',name:'Ay kılıcı',desc:'Ay Canavarı’na ışın gönder',cost:{wood:3,stone:3,gem:2}},
    {id:'lamp',name:'Kristal fener',desc:'Üç ışık bloğu üret',cost:{wood:1,gem:1}},
    {id:'heal',name:'Can iksiri',desc:'40 can yenile',cost:{grass:3,wood:1}}
  ];
  const names={wood:'Odun',stone:'Taş',grass:'Çim',gem:'Kristal',lamp:'Fener'};
  const goals=[['wood',3,'3 odun topla'],['stone',3,'3 taş çıkar'],['gem',2,'2 kristal bul'],['placed',3,'3 blok yerleştir'],['sword',1,'Ay kılıcı üret'],['won',1,'Ay Canavarı’nı yen']];
  let seed=1273;
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  const pick=list=>list[Math.floor(rand()*list.length)];
  const cells=new Map(),decor=[],heights=new Map(),trees=[],clouds=[];
  const set=(x,y,z,k)=>cells.set([x,y,z].join(','),[x,y,z,k]);
  const box=(x,y,z,w,h,d,k)=>decor.push([x,y,z,w,h,d,k]);
  const ground=(x,z)=>heights.get(x+','+z);
  function island(cx,cz,rx,rz,base,type){
    for(let x=cx-rx;x<=cx+rx;x++) for(let z=cz-rz;z<=cz+rz;z++){
      const radius=Math.hypot((x-cx)/rx,(z-cz)/rz);
      const edge=radius+Math.sin(x*.72+z*.44)*.043+Math.cos(z*.65-x*.54)*.04;
      if(edge>1)continue;
      let y=base;
      const isCenter=type==='grove', road=isCenter&&((Math.abs(x)<=1&&z>=-12)||Math.abs(z-3)<=1);
      const inner=isCenter&&Math.abs(x)<9&&z<=0&&z>=-14;
      if(!inner&&!road&&Math.abs(z-3)>1&&Math.abs(x)>1&&radius>.64&&Math.sin(.56*x+.37*z)>0)y++;
      if(type==='snow'&&z<1)y+=Math.max(0,4-Math.floor(Math.abs(x-cx)*.74+Math.abs(z+1)*.84));
      const cap=road?pick(['sand','path','straw','path','ochre']):inner?pick(['wall','marble','wall']):type==='snow'?pick(['snow','ice','snow']):type==='ash'?pick(['rock','slate','stone']):pick(['moss','mint','moss','grass','fern']);
      heights.set(x+','+z,y);
      set(x,y,z,cap); set(x,y-1,z,type==='snow'?'ice':type==='ash'?'slate':pick(['earth','loam']));
      if(!road&&!inner&&rand()<.075)set(x,y-1,z,pick(['gem','rock']));
      const height=Math.max(2,Math.floor((1-radius)*rx*.54+rand()*2.9+1.6));
      const mid=pick(['cliff','slate','deep','rock','cliff']);
      box(x,y-1.5-height/2,z,1,height,1,mid);
      if(road||inner)continue;
      if(rand()<.15&&type!=='snow'&&type!=='ash'){
        const count=pick([1,2,3]);
        for(let i=0;i<count;i++){
          const dx=rand()*.65-.32,dz=rand()*.65-.32,h=.14+rand()*.38;
          box(x+dx,y+.5+h/2,z+dz,.085,h,.085,'darkleaf');
          if(rand()<.48)box(x+dx,y+.51+h,z+dz,.17,.14,.17,pick(['flag','lamp','peach','snow']));
        }
      }
    }
  }
  island(0,0,16,17,0,'grove'); island(-28,3,7,8,0,'snow'); island(28,3,7,8,0,'ash');
  island(0,28,6,6,0,'grove');
  // Suspended bridges. Only the deck is solid.
  for(const [dx,dz] of [[-1,0],[1,0],[0,1]])for(let n=14;n<=24;n++){
    for(let offset=-1;offset<=1;offset++){
      const x=n*dx+offset*dz,z=n*dz+offset*dx+(dx?3:0);
      set(x,0,z,n%2?'cut':'ochre');
      if(offset!==0&&n<=22&&n>=16){
        if(n%2===0)box(x,1,z,.2,1.32,.2,'root');
        box(x,1.45,z,dz?.12:1,.11,dx?.12:1,'wood');
      }
    }
  }
  function tree(x,z,kind='oak',height=4){
    const y=ground(x,z); if(y==null)return;
    trees.push([x,y,z]);
    for(let j=1;j<=height;j++)set(x,y+j,z,'wood');
    if(kind==='fir'){
      for(let j=0;j<4;j++){
        const span=j===0?2:j===3?0:1;
        for(let i=-span;i<=span;i++)for(let k=-span;k<=span;k++)if(Math.abs(i)+Math.abs(k)<=span+1&&(i||k||j>1))
          set(x+i,y+height+j-1,z+k,j===3?'snow':pick(['pine','tip','pine','darkleaf']));
      }
    }else{
      const colors=kind==='pink'?['bloom','peach','bloom']:['leaf','darkleaf','lime','leaf'];
      for(let j=0;j<3;j++)for(let i=-2;i<=2;i++)for(let k=-2;k<=2;k++)
        if((i||k||j>0)&&Math.abs(i)+Math.abs(k)<=3&&!(j===2&&(Math.abs(i)>1||Math.abs(k)>1))&&rand()>.09)
          set(x+i,y+height+j,z+k,pick(colors));
    }
  }
  for(const t of [[-3,8,'oak',3],[6,9,'pink',4],[-8,4,'pink'],[10,6,'oak'],[11,-4,'fir'],[-11,-5,'fir',5],[-10,9,'fir'],[2,14,'oak',3],[-6,13,'oak'],[-28,7,'fir'],[-25,0,'fir'],[-32,3,'fir'],[3,29,'pink'],[-3,27,'oak'],[8,-12,'fir']])tree(...t);
  function vein(x,z,large=false) {
    const y=ground(x,z)??0;
    for(const [dx,dz] of [[0,0],[1,0],[0,-1],[-1,-1]])set(x+dx,y+1,z+dz,pick(['rock','stone','slate']));
    set(x,y+2,z,'gem');set(x+1,y+1,z-1,'gem');
    if(large){set(x,y+3,z,'gem'); set(x+1,y+2,z,'gem');}
  }
  for(const pos of [[3,7],[-5,2],[9,1],[-10,0],[10,10],[-29,3,true],[27,6,true],[30,0,true],[0,29,true],[-6,10],[4,12]])vein(...pos);
  for(const [x,z] of [[-12,7],[7,13],[-4,15],[23,7]]){
    const y=ground(x,z); if(y==null) continue;
    for(let i=-1;i<=1;i++){
      const depth=i===0?19:14;
      box(x+i,y+.54-depth/2,z+1,1,depth,.89,i?'water':'sky');
      box(x+i,y+.51,z+.64,1,.16,1.71,'foam');
    }
  }
  // Twin gatehouses, stair-stepped blue roofs and a lantern above the keep.
  function spire(x,z,h,size,flag){
    for(let level=1;level<=h;level++)for(let dx=-size;dx<=size;dx++)for(let dz=-size;dz<=size;dz++){
      const border=Math.abs(dx)===size||Math.abs(dz)===size;
      if(border||level===h)set(x+dx,level,z+dz,level===1||level===h-1?'rim':level===h?'marble':Math.abs(dx)===size&&Math.abs(dz)===size?'wall':pick(['marble','wall','wall']));
    }
    for(const dy of [3,h-3])for(const side of [-1,1]){
      box(x,dy,z+side*(size+.51),.68,1.82,.12,'shadow');
      box(x,dy,z+side*(size+.58),.30,1.34,.08,'lamp');
      box(x+side*(size+.51),dy,z,.12,1.82,.68,'shadow');
      box(x+side*(size+.58),dy,z,.08,1.34,.3,'lamp');
    }
    const width=size*2+2;
    box(x,h+.54,z,width,.29,width,'gold');
    for(let j=0;j<width;j++)box(x,h+1+j*.82,z,width-j+.28,.84,width-j+.28,j%2?'roof':'blue');
    const top=h+width*.82+1;
    box(x,top,z,.49,.79,.49,'gold');box(x,top+1.1,z,.11,2.1,.11,'root');
    if(flag){box(x+.92,top+1.65,z,1.79,.92,.16,'flag');box(x+1.97,top+1.36,z,.74,.72,.16,'flag');box(x+.66,top+1.65,z+.09,.29,.29,.04,'light');}
  }
  for(const side of [-1,1]){
    spire(side*6,-3,7,1,true); spire(side*5,-10,10,1,false);
    for(let z=-10;z<=-3;z++)for(let y=1;y<=4+(z%2===0?1:0);y++)set(side*6,y,z,y===4?'rim':'wall');
    for(let x=2;x<=4;x++)for(let y=1;y<=(x%2===0?6:5);y++)set(side*x,y,-3,y===5?'rim':'wall');
    for(let z of [1,6,12]){
      box(side*1.72,1,z,.2,1.2,.2,'root');box(side*1.72,1.77,z,.48,.58,.48,'lamp');
      box(side*1.72,2.1,z,.6,.12,.6,'blue');
    }
    box(side*3.2,3.54,-2.43,1.13,2.63,.18,'blue');
    box(side*3.2,3.34,-2.32,.56,.58,.06,'gold');
  }
  spire(0,-10,13,2,true);
  for(let x=-1;x<=1;x++){set(x,5,-3,'rim');set(x,6,-3,'marble');}
  for(const side of [-1,1])box(side*1.63,2.7,-2.4,.28,4.36,.21,'gold');
  box(0,5.63,-2.24,1.25,1.25,.48,'teal');box(0,5.63,-1.96,.6,.6,.1,'glint');
  for(let y=1;y<=3;y++)for(const side of [-1,1])set(side*2,y,-6,'shadow');
  for(let x=-2;x<=2;x++)set(x,4,-6,'shadow');
  box(0,2.32,-6,3,3.65,.3,'teal');box(0,2.32,-5.81,2.54,3.3,.09,'gem');box(0,2.32,-5.73,2.01,2.9,.05,'glint');
  for(let i=0;i<24;i++){
    const angle=i*2.4,dist=39+rand()*37;
    const x=Math.cos(angle)*dist,z=Math.sin(angle)*dist,y=-6+rand()*14;
    const size=3+rand()*6;
    for(let j=0;j<4;j++)box(x,y-j*1.4,z,size*(1-j*.2),1.45,size*(1-j*.2),j===0?'moss':j===1?'earth':'cliff');
    box(x,y+2.35,z,1,3.3,1,'root');box(x,y+4.4,z,3.35,2.4,3.35,i%3?'leaf':'bloom');
    box(x,y+6,z,2,1.2,2,i%3?'lime':'peach');
    clouds.push([Math.round(x),Math.round(rand()*18+12),Math.round(z),Math.round(rand()*11+6)]);
  }
  // Voxel models are small arrays of cuboids. Both clients use the same silhouettes.
  const golem=[
    [0,.82,0,.98,.79,.69,'dusk'],[0,1.42,.02,.94,.77,.78,'coal'],[0,1.82,.02,.48,.12,.55,'iris'],
    [0,.87,.355,.24,.25,.07,'eye'],[0,1.19,.43,.33,.06,.04,'moon']
  ];
  const guide=[
    [0,.78,0,.61,.79,.5,'blue'],[0,1.4,0,.61,.61,.54,'cut'],[0,1.71,0,.91,.16,.82,'teal'],
    [0,1.86,0,.61,.2,.6,'blue'],[0,2.01,0,.34,.12,.31,'gold'],[0,.61,0,.66,.1,.54,'gold'],
    [0,1.2,.29,.45,.19,.08,'snow'],[.47,.93,.29,.06,1.86,.06,'root'],[.47,1.97,.29,.23,.27,.25,'gem']
  ];
  for(const s of [-1,1]){
    golem.push([s*.31,.26,0,.43,.49,.5,'coal'],[s*.67,.81,0,.3,.92,.52,'moon'],
      [s*.23,1.46,.425,.26,.12,.07,'eye'],[s*.38,1.88,.01,.17,.4,.23,'violet']);
    guide.push([s*.18,.22,0,.23,.44,.28,'shadow'],[s*.4,.92,0,.18,.49,.32,'teal'],[s*.135,1.44,.29,.07,.095,.03,'shadow']);
  }
  const boss=[[0,0,0,8,6,6,'moon'],[0,0,0,6,8,5.9,'moon'],[0,0,0,5.88,5.88,6.6,'dusk'],[0,-1.34,3.35,5.46,1.52,.23,'coal'],
    [0,3.2,0,3,.6,6.2,'violet'],[0,2.68,3.3,.74,.72,.28,'gem']];
  for(const s of [-1,1]){
    boss.push([s*4,.75,0,.94,2.52,2.66,'iris'],[s*4.5,2.4,0,.68,1.5,1.86,'violet'],
      [s*1.6,.81,3.45,2.22,1.32,.42,'coal'],[s*1.7,.76,3.71,1.22,.72,.2,'eye'],[s*1.62,.75,3.85,.35,.72,.08,'lamp'],
      [s*2.35,1.55,3.43,1.18,.34,.44,'shadow'],[s*2.25,-2.16,3.58,.44,1.63,.32,'snow']);
    for(let i=0;i<3;i++)boss.push([s*(i*.66+.33),-.88,3.54,.47,.47,.29,'snow'],[s*(i*.66+.33),-1.91,3.54,.47,.4,.29,'snow']);
  }
  const pickaxe=[[0,.43,0,.1,.92,.1,'root'],[0,.15,0,.12,.28,.13,'board'],[0,.83,0,.69,.15,.13,'teal'],
    [0,.82,0,.18,.23,.15,'gold'],[-.38,.74,0,.13,.19,.13,'gem'],[.38,.74,0,.13,.19,.13,'gem'],
    [-.45,.64,0,.1,.16,.11,'glint'],[.45,.64,0,.1,.16,.11,'glint']];
  const sword=[[0,.17,0,.12,.42,.12,'root'],[0,.35,0,.53,.09,.13,'gold'],[0,.68,0,.18,.63,.1,'marble'],
    [0,1.03,0,.1,.14,.08,'snow'],[0,.34,.07,.13,.13,.05,'gem'],[0,.01,0,.16,.08,.14,'gold']];
  const models={golem,guide,boss,pick:pickaxe,sword};
  return {letters,models,portal:[-25,.5,3],guide:[-2.7,.5,4.3],version:'0.1.0',placeId:'123375702156225',cycle:225,sunset:145,spawn:[0,1,11],
    tones,hard,loot,names,recipes,goals,tiles:[...cells.values()],decor,clouds,trees,
    hotbar:['pick','sword','wood','stone','grass','lamp'],bossMax:120,reach:5.5,
    enemies:[[-8,3],[8,3],[0,-1],[0,15]],camera:[14.5,14,37],look:[-9.7,6.8,3.8],portraitLook:[0,7.3,-1]};
}

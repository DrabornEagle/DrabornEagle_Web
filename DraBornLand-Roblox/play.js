import {makeLand} from './land.js';
import {Game} from './game.js';
import {renderer,unit} from './scene.js';
import {logo,icon} from './art.js';

const $=id=>document.getElementById(id);
const land=makeLand(),store='dkd_land_web_v1';
const touch=navigator.maxTouchPoints>0||matchMedia('(pointer:coarse)').matches;
document.body.classList.toggle('touch',touch);
$('title').innerHTML=logo();
$('controls').textContent=touch?'Sol taraftan yürü, sağda sürükleyerek bak. Kaz, Vur veya Koy düğmesini basılı tut. Yukarı okla zıpla.':'WASD ile yürü, fareyle bak, boşlukla zıpla. Sol tıkla kullan. 1–6 ile seç, E ile üret, Q ile Ay ışını gönder. Esc ile duraklat.';
let buffer,device,game,scene,playing=false,dialog='',last=0,tm=0,soundOn=true,canSave=true,lastSave=0;
try{buffer=JSON.parse(localStorage.getItem(store));soundOn=localStorage.getItem(store+'_audio')!=='0'}catch{canSave=false}
const input={right:0,forward:0,jump:false,use:false},keys=new Set();
let move=[0,0],stickId=null,lookId=null,lookLast,until=0,mineUntil=0,damageTo=0,viewChange=true,locked=false,lockAsked=false;
const active=()=>playing&&!dialog;
function save(){
  if(!game)return;
  try{localStorage.setItem(store,JSON.stringify(game.save()));canSave=true}catch{canSave=false}
  lastSave=game.time;game.forceSave=false;
}
function beep(kind){
  if(!soundOn)return;
  try{
    device??=new AudioContext();
    if(device.state==='suspended')device.resume();
    const [hz,end,duration,vol,type]=({
      mine:[240,55,.085,.12,'triangle'],place:[134,75,.09,.16,'triangle'],hurt:[114,42,.16,.08,'sawtooth'],
      alarm:[690,210,.43,.075,'sine'],hit:[290,47,.125,.12,'square'],quest:[450,1080,.26,.1,'sine'],
      shot:[1250,95,.29,.1,'sawtooth'],reward:[730,450,.095,.07,'sine'],craft:[450,880,.19,.09,'triangle']
    })[kind]||[380,290,.06,.053,'sine'];
    const osc=device.createOscillator(),gain=device.createGain(),now=device.currentTime;
    osc.type=type;
    osc.frequency.setValueAtTime(hz,now);osc.frequency.exponentialRampToValueAtTime(end,now+duration);
    gain.gain.setValueAtTime(vol,now);gain.gain.exponentialRampToValueAtTime(.0001,now+duration);
    osc.connect(gain);gain.connect(device.destination);osc.start(now);osc.stop(now+duration+.01);
  }catch{}
}
function updateSound(){
  $('sound').setAttribute('aria-pressed',String(soundOn));
  $('sound').querySelector('use').setAttribute('href',soundOn?'#ico-audio':'#ico-mute');
}
updateSound();
$('sound').onclick=()=>{
  soundOn=!soundOn;updateSound();beep();
  try{localStorage.setItem(store+'_audio',soundOn?'1':'0')}catch{}
};
if(!document.fullscreenEnabled)$('full').hidden=true;
$('full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{}};
function note(text){
  if(!text)return;
  $('note').textContent=text;$('note').hidden=false;until=tm+2.18;
}
function emit(kind,value){
  if(kind==='update'){viewChange=true;mineUntil=0;return}
  if(kind==='swing'){
    $('arm').classList.remove('swing');void $('arm').offsetWidth;$('arm').classList.add('swing');
    return;
  }
  if(kind!=='note')beep(kind);
  if(kind==='mine'){$('mineBar').querySelector('b').style.width=value*100+'%';mineUntil=tm+.64;return}
  if(kind==='hurt'){damageTo=tm+.2;return}
  if(kind==='reward'||kind==='craft'||kind==='place'||kind==='quest')refresh();
  note(value);
}
const slots=land.hotbar.map((id,i)=>{
  const button=document.createElement('button');
  button.setAttribute('aria-label',land.names[id]||(id==='pick'?'Kazma':'Kılıç'));
  button.onclick=()=>choose(i);
  $('hotbar').append(button);return button;
});
function refresh(){
  for(const [i,id] of land.hotbar.entries()){
    const item=icon(id,game.bag[id]);
    slots[i].innerHTML='<small>'+(i+1)+'</small>'+item+'<span>'+(i<2?(game.bag[id]?'★':''):game.bag[id])+'</span>';
    slots[i].classList.toggle('on',game.slot===i);
    if(game.slot===i)$('arm').innerHTML=item;
  }
  $('use').textContent=['Kaz','Vur'][game.slot]||'Koy';
  $('level').textContent='SV. '+(1+Math.floor(game.xp/100));
  $('xp').style.width=(game.xp%100)+'%';
  const [key,max,goal]=game.current||['won',1,'Kalen güvende!'];
  const count=Math.min(max,game.totals[key]);
  $('step').textContent=game.current?'GÖREV '+(game.stage+1)+'/6   •   '+count+'/'+max:'GÖK MUHAFIZI';
  $('task').textContent=goal;$('advance').style.width=count/max*100+'%';
}
function choose(i){
  if(!active())return;
  game.slot=i;input.use=false;mineUntil=0;beep();refresh();
  const id=land.hotbar[i];
  note(land.names[id]||(id==='pick'?(game.bag.pick?'Çelik kazma':'Kazma'):(game.bag.sword?'Ay kılıcı':'Kılıç')));
}
function crafting(){
  $('stock').innerHTML=['wood','stone','grass','gem'].map(k=>'<span>'+land.names[k]+' '+game.bag[k]+'</span>').join('');
  $('recipes').replaceChildren();
  for(const r of land.recipes){
    const row=document.createElement('article');
    const owned=['sword','pick'].includes(r.id)&&game.bag[r.id];
    const cost=Object.entries(r.cost).map(([k,n])=>n+' '+land.names[k]).join(' • ');
    row.innerHTML='<div><b>'+r.name+'</b><small>'+r.desc+'</small><em>'+cost+'</em></div><button>'+(owned?'Hazır':'Üret')+'</button>';
    const button=row.querySelector('button');
    button.disabled=!game.canCraft(r);
    button.onclick=()=>{if(game.craft(r.id)){show('');refresh();save()}};
    $('recipes').append(row);
  }
}
function mouseLook(){
  if(touch||!active()||!$('look').requestPointerLock)return;
  try{
    lockAsked=true;
    const promise=$('look').requestPointerLock();
    promise?.catch(()=>{lockAsked=false});
  }catch{lockAsked=false}
}
function clear(){
  keys.clear();input.use=false;input.jump=false;move=[0,0];stickId=null;lookId=null;
  $('stick').firstElementChild.style.transform='none';
}
function show(mode){
  clear();dialog=mode;
  $('shade').hidden=!mode;
  for(const id of ['help','craft','pauseMenu'])$(id).hidden=mode!==id;
  if(mode){
    saveIfPlaying();
    if(document.pointerLockElement)document.exitPointerLock();
    $('heading').textContent={help:'Nasıl oynanır?',craft:'Üretim',pauseMenu:'Oyun durdu'}[mode];
    if(mode==='craft')crafting();
    $('night').hidden=game.night;
    $('saveStatus').textContent=canSave?'İlerleme bu tarayıcıya kaydedildi.':'Depolama izni yok. Bu oturum geçici.';
    $('dialog').scrollTop=0;
  }else if(playing)mouseLook();
}
function saveIfPlaying(){if(playing)save()}
function closePanel(){show(dialog==='help'&&playing?'pauseMenu':'')}
$('how').onclick=()=>show('help');
$('guide').onclick=()=>show('help');
$('bag').onclick=()=>show('craft');
$('pause').onclick=()=>show('pauseMenu');
$('close').onclick=closePanel;
$('resume').onclick=()=>show('');
$('night').onclick=()=>{
  if(!game.night)game.elapsed=land.sunset;
  show('');note('Ay Canavarı kalenin üstünde. Yukarı bak!');
};
$('return').onclick=()=>{game.home();show('');note('Gök Meydanı')};
$('menuBack').onclick=()=>{
  save();playing=false;show('');$('menu').hidden=false;$('hud').hidden=true;
  $('start').querySelector('span').textContent='Devam et';
};
$('start').onclick=()=>{
  if(playing||!scene)return;
  playing=true;$('hud').hidden=false;$('menu').hidden=true;
  beep();show('');refresh();
  note(game.stage===0?'Ada • Ağaç gövdesine kazmayla vur':'Gök Meydanı’na hoş geldin');
};
$('blast').onclick=()=>game.blast();
document.addEventListener('pointerlockchange',()=>{
  const was=locked;
  locked=document.pointerLockElement===$('look');
  lockAsked=false;
  if(was&&!locked&&active())show('pauseMenu');
});
document.addEventListener('pointerlockerror',()=>{lockAsked=false});
function turn(dx,dy){
  game.yaw+=dx*(touch?.0051:.0029);
  game.pitch=Math.max(-1.48,Math.min(1.48,game.pitch-dy*(touch?.0051:.0029)));
}
document.addEventListener('mousemove',e=>{if(locked&&active())turn(e.movementX,e.movementY)});
document.addEventListener('keydown',e=>{
  if(e.code==='Escape'){
    if(dialog)closePanel();else if(active())show('pauseMenu');
    return;
  }
  if(!playing||e.repeat)return;
  if(e.code==='KeyE'&&(!dialog||dialog==='craft')){show(dialog?'':'craft');return}
  if(!active())return;
  if(/^Digit[1-6]$/.test(e.code))choose(Number(e.code.slice(-1))-1);
  if(e.code==='KeyQ')game.blast();
  if(e.code==='KeyB'){game.home();note('Gök Meydanı')}
  if(e.code==='Space'){input.jump=true;e.preventDefault()}
  keys.add(e.code);
});
document.addEventListener('keyup',e=>{keys.delete(e.code);if(e.code==='Space')input.jump=false});
window.addEventListener('blur',()=>{if(active())show('pauseMenu')});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&active())show('pauseMenu')});
window.addEventListener('pagehide',saveIfPlaying);
window.addEventListener('contextmenu',e=>e.preventDefault());
$('look').onwheel=e=>{if(active())choose((game.slot+(e.deltaY>0?1:5))%6)};
$('look').onpointerdown=e=>{
  if(!active())return;
  if(e.pointerType==='mouse'&&e.button===0){
    if(!locked&&!lockAsked)mouseLook();
    input.use=true;
  }
  if(!locked&&lookId===null){lookId=e.pointerId;lookLast=[e.clientX,e.clientY];$('look').setPointerCapture(e.pointerId)}
};
$('look').onpointermove=e=>{
  if(lookId!==e.pointerId||locked||!active())return;
  turn(e.clientX-lookLast[0],e.clientY-lookLast[1]);lookLast=[e.clientX,e.clientY];
};
function release(e){
  if(lookId===e.pointerId)lookId=null;
  if(e.pointerType==='mouse'||e.target===$('use'))input.use=false;
  if(e.target===$('jump'))input.jump=false;
  if(stickId===e.pointerId){stickId=null;move=[0,0];$('stick').firstElementChild.style.transform='none'}
}
for(const type of ['pointerup','pointercancel'])document.addEventListener(type,release);
for(const id of ['jump','use'])$(id).onpointerdown=e=>{if(active()){e.preventDefault();$(id).setPointerCapture(e.pointerId);input[id]=true;if(id==='use')game.use()}};
function joystick(e){
  if(!active()||stickId!==e.pointerId)return;
  const r=$('stick').getBoundingClientRect(),dx=e.clientX-r.left-r.width/2,dy=e.clientY-r.top-r.height/2;
  const radius=r.width*.35;
  const divisor=Math.max(radius,Math.hypot(dx,dy));
  move=[dx/divisor,-dy/divisor];
  $('stick').firstElementChild.style.transform='translate('+move[0]*radius+'px,'+(-move[1]*radius)+'px)';
}
$('stick').onpointerdown=e=>{stickId=e.pointerId;$('stick').setPointerCapture(e.pointerId);joystick(e)};
$('stick').onpointermove=joystick;
function tickHUD(){
  const remaining=Math.ceil((game.night?land.cycle:land.sunset)-game.elapsed);
  const clock=(game.night?'GECE':'GÜNDÜZ')+'  •  '+Math.floor(remaining/60)+':'+String(remaining%60).padStart(2,'0');
  if($('clock').textContent!==clock)$('clock').textContent=clock;
  if($('health').textContent!==String(game.hp))$('health').textContent=game.hp;
  $('hp').style.width=game.hp+'%';
  $('boss').hidden=!game.alive;$('bossFill').style.width=100*game.bossHP/land.bossMax+'%';
  $('blast').hidden=!game.alive||!game.bag.sword;
  $('blast').disabled=game.time-game.shot<1.7;
  $('note').hidden=tm>=until;
  $('mineBar').hidden=tm>=mineUntil;
  $('red').style.opacity=tm<damageTo?1:0;
}
function frame(ms){
  const dt=Math.min(.12,(ms-last)/1000);
  if(!playing&&ms-last<32){requestAnimationFrame(frame);return}
  last=ms;tm+=dt;
  if(active()){
    input.forward=move[1]+Number(keys.has('KeyW'))-Number(keys.has('KeyS'));
    input.right=move[0]+Number(keys.has('KeyD'))-Number(keys.has('KeyA'));
    const substeps=Math.max(1,Math.ceil(dt*65));
    for(let i=0;i<substeps;i++)game.tick(dt/substeps,input);
    if(game.forceSave||game.time-lastSave>8)save();
    tickHUD();
  }
  if(viewChange){scene.rebuild(game.tiles);viewChange=false}
  const ratio=innerWidth/innerHeight,portrait=ratio<=1;
  let eye=game.eye,dir=game.dir,angle=portrait?86:76,night=0,dusk=0;
  if(!playing){
    eye=land.camera.slice();
    eye[0]+=Math.sin(tm*.12)*1.5;
    const target=portrait?land.portraitLook:land.look;
    dir=unit(target.map((v,i)=>v-eye[i]));
    angle=portrait?Math.max(58,Math.min(87,41/ratio)):Math.min(65,Math.max(42,70/ratio));
  }else{
    const t=game.elapsed-land.sunset;
    dusk=Math.max(0,1-Math.abs(t)/18);
    night=Math.min(1,Math.max(0,t/8),(land.cycle-game.elapsed)/8);
  }
  const beam=playing&&game.time-game.shot<.34?[eye[0]+.43,eye[1]-.35,eye[2]]:null;
  scene.draw({eye,dir,angle,time:tm,night,dusk,focus:playing&&game.focus?.block.slice(0,3),
    foes:playing?game.foes:[],boss:playing?game.boss:null,meteors:playing?game.meteors:[],sparks:playing?game.sparks:[],beam});
  requestAnimationFrame(frame);
}
try{
  game=new Game(land,emit,buffer);
  scene=renderer($('scene'),land);
  frame(performance.now());
  $('start').disabled=false;
  $('start').querySelector('span').textContent=buffer?.version===land.version?'Devam et':'Maceraya başla';
}catch(err){
  console.error(err);
  $('start').hidden=true;$('error').hidden=false;
  $('error').textContent='3B önizleme açılamadı. WebGL 2 destekli bir tarayıcı kullan veya Roblox’ta aç.';
}

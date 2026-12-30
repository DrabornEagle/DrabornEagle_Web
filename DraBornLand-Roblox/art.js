import {letters} from './land.js';
function word(text,scale,y,fill,side,top){
  let x=0,base='',shine='';
  for(const char of text){
    const rows=letters[char];
    rows.forEach((row,j)=>[...row].forEach((value,i)=>{
      if(value!=='1')return;
      base+='M'+(x+i)+' '+j+'h1.015v1.015h-1.015Z';
      if(!j||rows[j-1][i]==='0')shine+='M'+(x+i)+' '+j+'h1v.22h-1Z';
    }));
    x+=rows[0].length+.65;
  }
  const start=(46-(x-.65)*scale)/2;
  return '<g transform="translate('+start+' '+y+') scale('+scale+')">'+
    '<path d="'+base+'" stroke="#0c1c38" fill="#0c1c38" stroke-width="1.18" transform="translate(0 1.05)"/>'+
    '<path d="'+base+'" stroke="#0c1c38" fill="#0c1c38" stroke-width="1.18"/>'+
    '<path d="'+base+'" fill="'+side+'" transform="translate(0 .88)"/>'+
    '<path d="'+base+'" fill="'+side+'" transform="translate(0 .44)"/>'+
    '<path d="'+base+'" fill="url(#'+fill+')"/><path d="'+shine+'" fill="'+top+'"/></g>';
}
export function logo(){
  return '<svg viewBox="0 0 46 23" aria-hidden="true"><defs>'+
    '<linearGradient id="stone" x2="0" y2="100%"><stop stop-color="#fff"/><stop offset="1" stop-color="#b9e8ff"/></linearGradient>'+
    '<linearGradient id="coin" x2="0" y2="100%"><stop stop-color="#fff38a"/><stop offset="1" stop-color="#ffae25"/></linearGradient></defs>'+
    word('DRABORN',1.092,.7,'stone','#5887b2','#fff')+word('LAND',1.46,10.05,'coin','#cd621b','#fff7ad')+'</svg>';
}
export function icon(name,upgraded){
  const blocks={wood:['#e8ac63','#ae6939','#884525'],stone:['#cdd5e0','#8797b0','#566788'],grass:['#b8e760','#68b33d','#359452'],lamp:['#fffbbb','#ffce46','#f99937']};
  let body='';
  if(name in blocks){
    const [a,b,c]=blocks[name];
    body='<path fill="'+a+'" d="M3 9 16 2 29 9 16 16Z"/><path fill="'+b+'" d="M3 9 16 16V31L3 24Z"/><path fill="'+c+'" d="M29 9 16 16V31L29 24Z"/>';
    if(name==='wood')body+='<path stroke="#905127" fill="none" stroke-width="1.7" d="M10 9 16 6 22 9 16 12Z M6 13v11m6-7v11m8-11v8"/>';
    if(name==='grass')body+='<path fill="#b5753a" d="M3 15 16 22v9L3 24z"/><path fill="#834428" d="M16 22 29 15v9L16 31Z"/>';
    if(name==='lamp')body+='<path stroke="#965724" stroke-width="2" fill="none" d="M3 10 16 17 29 10M16 17V30L3 23V10m13 20 13-7V10"/>';
  }else if(name==='pick'){
    body='<path fill="#4a2930" d="M13 6h6v25h-6z"/><path fill="#be6931" d="M14 6h4v23h-4z"/><path fill="#f3ac47" d="M14 7h1v18h-1z"/>'+
      '<path fill="#152d48" d="M1 14V8h3V5h4V3h16v2h4v3h3v6h-4v-3h-5V9H10v2H5v3Z"/>'+
      '<path fill="'+(upgraded?'#ffd558':'#39e0ce')+'" d="M2 12V8h3V6h4V4h14v2h4v2h3v4h-2v-2h-6V8H10v2H4v2Z"/>'+
      '<path fill="#fffda9" d="M9 4h14v1H9z"/><path fill="#ed9436" d="M13 3h6v7h-6zM13 26h6v3h-6z"/>';
  }else{
    body='<path fill="#823f25" d="M14 19h4v12h-4z"/><path fill="#244665" d="M12 5h2V2h4v3h2v16h-8z"/>'+
      '<path fill="'+(upgraded?'#31e3df':'#ccdeef')+'" d="M13 5h2V2h2v3h2v16h-6z"/><path fill="#fff" d="M13 6h2v14h-2z"/>'+
      '<path fill="#f0a135" d="M7 18h3v2h12v-2h3v5H7zM13 28h6v3h-6z"/><path fill="#4efce3" d="M14 19h4v4h-4z"/>';
  }
  return '<svg viewBox="0 0 32 32" aria-hidden="true">'+body+'</svg>';
}

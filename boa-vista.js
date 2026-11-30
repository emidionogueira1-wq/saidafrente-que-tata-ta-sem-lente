// Original, hand-drawn pixel symbols for the farm toolbar.
const farmSlots=[
 ['enxada','Enxada',null,['4,15,11,3:#643e2a','6,12,10,4:#a76635','11,7,4,10:#b77c41','14,4,8,5:#765842','16,3,5,4:#dee0bf','14,5,8,2:#a6ad91']],
 ['rega','Regador',null,['4,9,13,10:#395f67','5,8,10,8:#61a9a7','7,7,8,2:#9dd8bd','4,11,3,5:#b2dfbe','15,10,6,3:#527e80','19,7,3,5:#7bbdba','21,5,2,4:#cee4c3']],
 ['feijao','Feijão','feijao',['6,7,12,13:#905055','5,10,12,9:#ae6269','9,6,9,7:#ba7981','12,8,6,7:#633e44','7,11,3,5:#d99994']],
 ['milho','Milho','milho',['5,9,14,11:#527544','10,5,8,14:#efa54b','12,4,5,15:#f3cc65','10,8,8,2:#d5973d','12,12,5,1:#fff087','6,14,6,6:#7da347']],
 ['abobora','Abóbora','abobora',['9,5,6,4:#64854b','4,10,16,8:#a3563a','5,8,14,12:#d68039','8,9,8,10:#efab4f','10,10,2,9:#f7bd58']],
 ['cesta','Cesta',null,['6,7,12,3:#995b38','6,8,2,6:#995b38','16,8,2,6:#995b38','4,11,16,9:#b97b43','5,12,14,5:#e0a858','7,14,2,5:#965933','13,14,2,5:#965933']],
 ['lacos','Laços',null,['5,7,6,6:#c56562','13,7,6,6:#c56562','6,10,12,5:#d6776d','8,15,8,3:#c56562','10,18,4,2:#c56562','7,8,3,2:#f3aaa0']],
 ['mapa','Mapa',null,['4,6,16,13:#93623e','5,7,14,11:#e7cf8c','8,8,3,9:#a5b16c','14,10,3,7:#a5b16c','10,13,4,2:#bc7552','13,11,3,2:#bc7552']]
];
function farmIcon(parts){
 return '<svg viewBox="0 0 24 24" aria-hidden="true" shape-rendering="crispEdges">'+parts.map(item=>{const [a,c]=item.split(':');const [x,y,w,h]=a.split(',');return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'"/>'}).join('')+'</svg>';
}
function useFarmSlot(i){
 if(!isLife()||driving||show||pane||!farmSlots[i])return;
 const [key,name,seed]=farmSlots[i];
 if(seed){life.seed=seed;saveLife();news(name+' selecionado. Use a ação perto de um canteiro.');syncFarmLayout();return}
 if(key==='cesta'||key==='lacos'){openBook(key);return}
 if(key==='mapa'){mapToggle();return}
 const bed=nearbyBed(),crop=bed&&life.beds[bed.id];
 if(key==='enxada'&&bed&&!crop&&!life.tilled[bed.id]){careBed(bed);return}
 if(key==='rega'&&crop&&!ready(crop)&&!crop.wet){careBed(bed);return}
 news(key==='enxada'?'Aproxime-se de um canteiro ainda sem preparo.':'Aproxime-se de um canteiro plantado que precise de água.');
}
function cycleFarmSeed(){
 const seeds=Object.keys(crops), stocked=seeds.filter(key=>life.seeds[key]>0), choices=stocked.length?stocked:seeds;
 const next=choices[(choices.indexOf(life.seed)+1)%choices.length];useFarmSlot(farmSlots.findIndex(slot=>slot[0]===next));
}
const farmButtons=farmSlots.map(([key,name,seed,art],i)=>{
 const b=document.createElement('button');b.type='button';b.title=(i+1)+' · '+name;b.setAttribute('aria-label',name);
 b.innerHTML='<small>'+(i+1)+'</small>'+farmIcon(art)+'<span class="belt-label">'+name+'</span>';
 const amount=document.createElement('output');amount.className='seed-count';b.append(amount);
 b.onclick=()=>useFarmSlot(i);$('farm-belt').append(b);return {b,amount,seed};
});
function syncFarmLayout(){
 const minute=360+Math.min(1079,Math.floor(life.elapsed*1080/420));
 setText($('farm-hour'),String(Math.floor(minute/60)).padStart(2,'0')+':'+String(minute%60).padStart(2,'0'));
 setText($('farm-date'),['Seg','Ter','Qua','Qui','Sex','Sáb','Dom'][(life.day-1)%7]+' · Dia '+life.day);
 const sky=$('farm-sky'),weather=rainyLife()?'rain':lifePeriod()===2?'moon':'sun';
 if(sky.dataset.weather!==weather){sky.dataset.weather=weather;sky.title=rainyLife()?'Chuva':weather==='moon'?'Entardecer':'Sol'}
 $('farm-energy').querySelector('meter').value=life.energy;setText($('farm-charge'),String(life.energy));
 for(const {b,amount,seed} of farmButtons)if(seed){
  const selected=life.seed===seed?'true':'false';
  if(b.getAttribute('aria-pressed')!==selected)b.setAttribute('aria-pressed',selected);
  setText(amount,String(life.seeds[seed]||0));
 }
}

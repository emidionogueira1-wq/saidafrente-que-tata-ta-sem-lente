const lifeKey='tata.vale.vida.v1';
const crops={
  feijao:{name:'Feijão',days:1,price:5,value:9,qty:3,color:'#a96570'},
  milho:{name:'Milho',days:2,price:8,value:16,qty:3,color:'#e4bc51'},
  abobora:{name:'Abóbora',days:3,price:12,value:32,qty:2,color:'#dc833e'}
};
const goods={feijao:['Feijão',9],milho:['Milho',16],abobora:['Abóbora',32],ovo:['Ovo caipira',12],fruta:['Jabuticaba',15],mel:['Mel de florada',24],fuba:['Fubá',34]};
const projects={
  galinheiro:['Galinheiro',95,'Tatá ganha duas galinhas. Alimente-as para recolher ovos na manhã seguinte.','terreiro','galinheiro'],
  pomar:['Pomar de jabuticaba',135,'Três árvores produzem fruta a cada duas manhãs.','pomar','fruta'],
  moinho:['Roda do moinho',180,'Na moenda, duas espigas viram dois pacotes de fubá.','moinho','moinho'],
  apiario:['Jardim de abelhas',145,'Flores atraem abelhas nativas e dão mel a cada duas manhãs.','apiario','fruta'],
  rega:['Irrigação',215,'Rega automaticamente todos os canteiros plantados.','horta','casa'],
  largo:['Coreto do largo',160,'Reabre o encontro dos moradores. A feira paga 25% a mais pelas vendas.','largo','mercado']
};
const peopleLife={
  esther:{name:'Esther',role:'Namorada da Tatá',stops:[[635,5039],[652,5030],[635,5043]],item:'feijao',qty:2,pay:25,request:'Dois feijões para o nosso jantar',lines:['Bom dia, meu amor. Separei um canto da varanda pra gente tomar café.','A horta está bonita daqui. Quando acabar, senta comigo um pouco?','Vamos jantar na varanda? Daqui dá pra ouvir o açude.'],thanks:'Esther prepara o jantar. Tatá recupera 25 de energia.'},
  douglas:{name:'Douglas',role:'Melhor amigo da Tatá',stops:[[658,5047],[720,5045],[690,5044]],item:'milho',qty:2,pay:42,request:'Duas espigas para a pamonhada',lines:['Tatá! Passei pra ver se a Boa Vista já tem milho pra nossa pamonhada.','Amiga, se for ao largo, me avisa. Eu te ajudo a levar as caixas.','Melhor parte da lida é ter história pra contar depois.'],thanks:'Douglas leva o milho e deixa sementes de abóbora para Tatá.'},
  alceu:{name:'Alceu',role:'Pet da Tatá',stops:[[632,5034],[643,5037],[632,5042]],animal:true,lines:['Alceu vem atrás de Tatá e pede carinho.','Alceu fareja a horta, curioso.','Alceu procura Tatá antes de voltar para a varanda.']},
  anakin:{name:'Anakin',role:'Pet da Tatá',stops:[[633,5045],[632,5044],[635,5038]],animal:true,lines:['Anakin espreguiça na sombra e aceita carinho.','Anakin achou um canto fresco e não quer saber de pressa.','Anakin se aconchega perto da porta.']}
};
const lifePeriod=()=>life.elapsed<210?0:life.elapsed<337?1:2;
const rainyLife=()=>life.day%4===3;
let socialId='';
function socialPosition(id){
 const [x,y]=peopleLife[id].stops[lifePeriod()];
 if(id==='alceu')return {x:x+Math.sin(clock*1.1)*.6,y:y+Math.cos(clock*.8)*.35};
 return {x,y}
}
function nearestSocial(){
 let result='',d=4.3;for(const id of Object.keys(peopleLife)){const n=distance(person,socialPosition(id));if(n<d){d=n;result=id}}return result
}
function contactLife(id){
 socialId=id;const p=peopleLife[id];
 if(life.met[id]!==life.day){life.met[id]=life.day;life.bonds[id]=(life.bonds[id]||0)+1}
 if(p.animal){news(p.lines[lifePeriod()]);saveLife();return}
 openBook('conversa');saveLife()
}
function freshLife(){return {energy:100,tilled:{},met:{},bonds:{},favours:{},coins:80,day:1,elapsed:0,beds:{},seeds:{feijao:3,milho:1,abobora:0},items:{},built:{},taken:{},fed:0,order:0,seed:'feijao',goal:'horta',trail:[],journey:null}}
let life=freshLife(),lifeTime=0,pane='',lifeMessage='',lifeMessageTime=0;
function readLife(){
 try{
  const s=JSON.parse(localStorage.getItem(lifeKey));if(!s||s.version!==1||!Number.isSafeInteger(s.coins))return;
  life=Object.assign(freshLife(),s);if(!places[life.goal])life.goal='horta';if(!crops[life.seed])life.seed='feijao'
 }catch{}
}
function isLife(){return gameMode==='life'}
function saveLife(){
 if(isLife())life.journey={truck:{...truck},person:{...person},driving,heading,bodyDamage,total};
 life.version=1;try{localStorage.setItem(lifeKey,JSON.stringify(life))}catch{}
}
function news(t){lifeMessage=t;lifeMessageTime=5;$('life-feedback').textContent=t}
function money(delta,label){
 if(!Number.isSafeInteger(delta)||life.coins+delta<0||life.coins+delta>99999999)return false;
 life.coins+=delta;life.trail.unshift([life.day,label,delta]);life.trail=life.trail.slice(0,8);return true
}
function rewardLife(amount,label){if(amount>0&&money(amount,label))saveLife()}
function enterLife(){
 const f=life.journey;Object.assign(truck,f?.truck||{x:642,y:5046,a:0});person={...(f?.person||{x:637,y:5034})};
 driving=f?.driving??false;heading=f?.heading??-1.57;total=f?.total||0;bodyDamage=f?.bodyDamage||0;depot=places[life.goal];lifeMessageTime=0;
 news(f?'De volta à Boa Vista.':'Comece no canteiro ao lado: prepare a terra e plante feijão.');saveLife()
}
function newMorning(){
 life.day++;life.elapsed=0;life.energy=100;
 for(const bed of Object.values(life.beds)){
  if(bed.wet||life.built.rega)bed.age=Math.min(crops[bed.crop].days,bed.age+1);
  bed.wet=rainyLife()||!!life.built.rega
 }
 news('Bom dia! É dia '+life.day+' no Vale.');saveLife()
}
function lifeTick(dt){
 if(!isLife()||pane)return;
 lifeTime+=dt;life.elapsed+=dt;lifeMessageTime=Math.max(0,lifeMessageTime-dt);depot=places[life.goal];
 if(life.elapsed>=420)newMorning();else if(lifeTime>2){lifeTime=0;saveLife()}
}
function nearbyBed(){let result=null,d=4.25;for(const b of fieldBeds){const n=distance(person,b);if(n<d){d=n;result=b}}return result}
const ready=b=>b.age>=crops[b.crop].days;
function gardenLabel(plot){
 const b=life.beds[plot.id];return !b?(life.tilled[plot.id]?'Plantar '+crops[life.seed].name.toLowerCase():'Preparar terra'):ready(b)?'Colher '+crops[b.crop].name.toLowerCase():!b.wet?'Regar canteiro':'Examinar brotos'
}
function careBed(plot){
 const b=life.beds[plot.id],crop=life.seed;
 const till=!b&&!life.tilled[plot.id],cost=till?5:!b?3:ready(b)?2:b.wet?0:3;
 if(life.energy<cost){news('Tatá está cansada. Descanse em casa para recuperar energia.');return}
 if(till){life.energy-=cost;life.tilled[plot.id]=true;news('Terra preparada. Agora escolha uma semente e plante.');saveLife();return}
 if(!b&&!(life.seeds[crop]>0)){news('Faltam sementes de '+crops[crop].name+'.');openBook('loja');return}
 life.energy-=cost;
 if(!b){
  if(!(life.seeds[crop]>0)){news('Faltam sementes de '+crops[crop].name+'. Veja o catálogo.');openBook('loja');return}
  life.seeds[crop]--;life.beds[plot.id]={crop,age:0,wet:rainyLife()||!!life.built.rega};news('Sementes na terra. '+(rainyLife()?'A chuva faz a rega.':life.built.rega?'Irrigação ligada.':'Agora regue o canteiro.'))
 }else if(ready(b)){
  const c=crops[b.crop];life.items[b.crop]=(life.items[b.crop]||0)+c.qty;delete life.beds[plot.id];news('Colheita na cesta: '+c.qty+' de '+c.name+'. Venda no armazém ou na feira.')
 }else if(!b.wet){b.wet=true;news('Terra regada. Durma na casa de Tatá para avançar o dia.')}
 else news('Canteiro regado. Faltam '+(crops[b.crop].days-b.age)+' manhã(s) de cultivo.');
 saveLife()
}
function nearestPlace(){
 let result=null,d=8;
 for(const [id,p] of Object.entries(places)){if(['horta','baixada'].includes(id))continue;
  const n=distance(person,p);if(n<d){d=n;result=id}}
 return result
}
function localLabel(id){
 return ({casa:'Descansar em casa',armazem:'Falar com Lúcia',terreiro:'Cuidar das galinhas',pomar:'Visitar o pomar',moinho:'Usar o moinho',apiario:'Visitar as colmeias',largo:'Falar com Dito',feira:'Falar com Aurora'})[id]
}
function stock(item,n){life.items[item]=(life.items[item]||0)+n}
function workAt(id){
 if(id==='casa'){newMorning();return}
 if(['armazem','feira','largo'].includes(id)){openBook('vizinho');return}
 const project=id==='terreiro'?'galinheiro':id;
 if(!life.built[project]){news('O catálogo tem '+projects[project][0]+' para este lugar.');openBook('obras');return}
 if(id==='moinho'){
  if((life.items.milho||0)<2){news('Traga duas espigas para moer.');return}
  stock('milho',-2);stock('fuba',2);news('A roda girou. Dois pacotes de fubá na cesta.')
 }else if(id==='terreiro'){
  if(life.fed&&life.fed<life.day){stock('ovo',2);life.fed=0;news('Dois ovos frescos na cesta.')}
  else if(life.fed===life.day){news('As galinhas já comeram. Volte amanhã.');return}
  else if(money(-2,'Ração das galinhas')){life.fed=life.day;news('Galinhas alimentadas. Os ovos chegam amanhã.')}
  else{news('A ração custa 2 moedas.');return}
 }else{
  if(life.day-(life.taken[id]??life.built[project])<2){news('Volte após duas manhãs para recolher a produção.');return}
  stock(id==='pomar'?'fruta':'mel',id==='pomar'?3:1);life.taken[id]=life.day;news(id==='pomar'?'Três jabuticabas na cesta.':'Um pote de mel na cesta.')
 }saveLife()
}
function lifeMain(){
 if(show||pane)return;
 if(driving){useDoor();return}
 const bed=nearbyBed(),id=nearestPlace(),social=nearestSocial();if(social)contactLife(social);else if(bed)careBed(bed);else if(id)workAt(id);else if(distance(person,truck)<5)useDoor();else openBook('mapa');saveLife()
}
function lifeSide(){if(driving||show)return;const id=nearestPlace(),bed=nearbyBed();if(bed&&nearestSocial())careBed(bed);else if(id&&bed)workAt(id);else openBook('cesta')}
function locationName(){
 let chosen='Fazenda Boa Vista',d=38;for(const p of Object.values(places)){const n=distance(actor(),p);if(n<d){chosen=p.name;d=n}}
 if(d===38&&!nearEstate(actor()))chosen='Estradas do Vale';return chosen
}
function lifeHud(){
 syncFarmLayout();
 const bed=driving?null:nearbyBed(),id=driving?null:nearestPlace(),social=driving?'':nearestSocial(),p=peopleLife[social];
 setText(phase,'DIA '+life.day+' · '+['MANHÃ','TARDE','ENTARDECER'][lifePeriod()]+' · '+(rainyLife()?'CHUVA':'SOL'));
 setText(task,locationName());setText(hint,lifeMessageTime>0?lifeMessage:messageLife>0?message:
 driving?'Segure Drift e vire com o caminhão em movimento.':p?p.name+' · '+p.role:bed?'Prepare a terra, plante, regue e volte após dormir.':id==='casa'?'Uma noite de sono faz a lavoura crescer.':id==='armazem'?'Lúcia compra sua colheita e recebe encomendas.':id==='largo'?'Dito organiza o mutirão da praça.':'Siga o losango do minimapa ou escolha outro destino no guia.');
 setText(job,driving?(Math.abs(v)>.35?'Frear':'Descer') : p?(p.animal?'Fazer carinho em '+p.name:'Falar com '+p.name):bed?gardenLabel(bed):id?localLabel(id):distance(person,truck)<5?'Entrar no caminhão':'Escolher destino');job.hidden=false;
 other.hidden=driving;setText(other,bed&&p?gardenLabel(bed):id&&bed?localLabel(id):'Minha cesta');$('speaker').hidden=true;
 setText($('meters'),driving?(sliding?'DRIFT · ':'CABINE · ')+Math.round(Math.abs(v)*3.6)+' km/h':'Energia '+life.energy+'/100');
 setText(door,driving?(Math.abs(v)>.35?'Frear':'Descer'):'Entrar');door.disabled=show||(!driving&&distance(person,truck)>=5);
 tow.hidden=show||!driving;setText(tow,'Guincho');setText(atlas,show?'Voltar':'Mapa');setText($('wallet'),'◈ '+life.coins);
 setText(document.querySelector('[data-k=w]'),driving?'Acelerar':'Avançar');setText(document.querySelector('[data-k=s]'),driving?'Freio / ré':'Recuar');
 setText(info,show?'Estradas do Vale · 6 × 6 km':'')
}
function closeBook(){pane='';$('life-book').hidden=true;clearInputs()}
function openBook(tab){
 if(!isLife())return;pane=tab;v=0;clearInputs();$('life-book').hidden=false;$('life-feedback').textContent='';drawBook()
}
function drawBook(){
 const list=$('book-list');list.replaceChildren();
 const titles={loja:'Sementes do armazém',obras:'Obras e criações',cesta:'Minha cesta',mapa:'Guia do Vale',carteira:'Carteira local',vizinho:'Conversar',conversa:'Conversar',lacos:'Laços da Tatá'};
 setText($('book-title'),titles[pane]);setText($('book-balance'),'◈ '+life.coins);
 for(const b of document.querySelectorAll('[data-page]'))b.setAttribute('aria-pressed',b.dataset.page===pane);
 const row=(title,sub,label,fn,opt={})=>{
  const box=document.createElement('article'),txt=document.createElement('div'),t=document.createElement('b'),s=document.createElement('small');t.textContent=title;s.textContent=sub;txt.append(t,s);box.append(txt);
  if(opt.img){const im=new Image();im.src=opt.img;im.alt='';box.prepend(im)}
  if(label){const b=document.createElement('button');b.textContent=label;b.disabled=!!opt.disabled;b.onclick=()=>{fn();saveLife();if(pane)drawBook()};box.append(b)}
  list.append(box)
 };
 if(pane==='loja')for(const [id,c] of Object.entries(crops)){
  row(c.name,c.days+' manhã(s) · colhe '+c.qty+' · '+(life.seeds[id]||0)+' semente(s) na cesta','Comprar · '+c.price,()=>{
   if(money(-c.price,'Semente de '+c.name)){life.seeds[id]=(life.seeds[id]||0)+1;life.seed=id;news(c.name+' selecionado para plantar.')}
  },{disabled:life.coins<c.price})
 }
 if(pane==='obras')for(const [id,[name,price,desc,zone,skin]] of Object.entries(projects)){
  row(name,desc,life.built[id]?'Ver no mapa':'Comprar · '+price,()=>{
   if(!life.built[id]&&money(-price,name)){life.built[id]=life.day;if(id==='rega')for(const b of Object.values(life.beds))b.wet=true;news(name+' pronto. O minimapa mostra onde fica.')}
   life.goal=zone;depot=places[zone];if(life.built[id])closeBook()
  },{disabled:!life.built[id]&&life.coins<price,img:skin==='mercado'?'arte/quiosque.webp':'arte/vida-'+(skin==='fruta'?'jabuticaba':skin)+'.webp'})
 }
 if(pane==='cesta'){
  for(const [id,c] of Object.entries(crops))row(c.name,(life.seeds[id]||0)+' semente(s) · '+(life.items[id]||0)+' colhido(s)',life.seed===id?'Selecionada':'Usar semente',()=>{life.seed=id;news('Semente selecionada.');closeBook()},{disabled:life.seed===id||!life.seeds[id]});
  for(const [id,[name,val]] of Object.entries(goods))if(!crops[id]&&life.items[id])row(name,life.items[id]+' na cesta · '+val+' moedas cada');
 }
 if(pane==='lacos')for(const [id,p] of Object.entries(peopleLife))row(p.name,p.role+' · '+(life.bonds[id]||0)+' de vínculo',null,null);
 if(pane==='conversa'&&peopleLife[socialId]){
  const sid=socialId,p=peopleLife[sid],done=life.favours[sid]===life.day;
  setText($('book-title'),p.name+' · '+p.role);
  row(p.name,'“'+p.lines[lifePeriod()]+'” · Vínculo '+life.bonds[sid]);
  row(p.request,(life.items[p.item]||0)+' de '+p.qty+' na cesta',done?'Entregue hoje':'Entregar · +'+p.pay,()=>{
   if((life.items[p.item]||0)<p.qty||life.favours[sid]===life.day)return;
   if(!money(p.pay,'Pedido de '+p.name))return;
   stock(p.item,-p.qty);life.favours[sid]=life.day;life.bonds[sid]+=2;
   if(sid==='esther')life.energy=Math.min(100,life.energy+25);
   else life.seeds.abobora=(life.seeds.abobora||0)+2;
   news(p.thanks)
  },{disabled:done||(life.items[p.item]||0)<p.qty})
 }
 if(pane==='mapa')for(const [id,p] of Object.entries(places)){
  row(p.name,Math.round(distance(actor(),p))+' m · '+(p.x<700?'Fazenda Boa Vista':'Vila do Ipê'),id===life.goal?'Marcado':'Marcar rota',()=>{life.goal=id;depot=p;closeBook();news('Siga o losango até '+p.name+'.')},{disabled:id===life.goal})
 }
 if(pane==='carteira'){
  row('Saldo do Vale','Moedas de colheitas, encomendas e fretes. O crédito fica neste navegador.');
  const form=document.createElement('form'),input=document.createElement('input'),b=document.createElement('button');input.type='number';input.min='1';input.max='99999';input.value='50';input.required=true;input.setAttribute('aria-label','Moedas para adicionar');b.textContent='Adicionar moedas locais';form.append(input,b);list.append(form);
  form.onsubmit=e=>{e.preventDefault();const n=input.valueAsNumber;if(Number.isSafeInteger(n)&&n>=1&&n<=99999&&money(n,'Crédito local')){saveLife();news('Crédito local de '+n+' moedas.');drawBook()}};
  for(const [day,t,d] of life.trail)row(t,'Dia '+day+' · '+(d>0?'+':'')+d+' moedas')
 }
 if(pane==='vizinho'){
  const id=nearestPlace()||'armazem',who=id==='feira'?'Aurora':id==='largo'?'Dito':'Lúcia';
  setText($('book-title'),who+' · '+places[id].name);
  if(id==='largo'&&!life.built.largo)row('Mutirão do coreto','“Com o coreto de volta, o povo vem à feira. Vai ter música no domingo!”','Ver obra',()=>openBook('obras'));
  if(id==='feira'||id==='armazem'){
   const bonus=id==='feira'&&life.built.largo?1.25:1;const bill=Object.entries(life.items).reduce((a,[k,n])=>a+(goods[k]?Math.floor(goods[k][1]*bonus)*n:0),0);
   row('Vender a cesta',bill?'“Hoje pago '+bill+' moedas por essa produção.”':'“Traga colheita, ovos, fruta, fubá ou mel que eu compro.”','Vender · '+bill,()=>{if(bill&&money(bill,'Venda no '+places[id].short)){life.items={};news('Venda feita. Entraram '+bill+' moedas.')}},{disabled:!bill});
   row('Catálogo do armazém','Sementes e materiais de construção.','Abrir catálogo',()=>openBook('loja'))
  }
  const req=[['feijao',2,34],['milho',2,46],['ovo',2,40],['abobora',1,54],['mel',1,48]][life.order%5],name=goods[req[0]][0];
  row('Encomenda de '+who,'“Você consegue me trazer '+req[1]+' de '+name+'?”','Entregar · +'+req[2],()=>{if((life.items[req[0]]||0)>=req[1]&&money(req[2],'Encomenda de '+who)){stock(req[0],-req[1]);life.order++;news('Encomenda entregue a '+who+'.')}},{disabled:(life.items[req[0]]||0)<req[1]})
 }
}
readLife();$('life-start').onclick=()=>leaveMenu('life');$('book-open').onclick=()=>openBook('mapa');$('wallet').onclick=()=>openBook('carteira');
$('book-close').onclick=closeBook;for(const b of document.querySelectorAll('[data-page]'))b.onclick=()=>openBook(b.dataset.page);
addEventListener('pagehide',saveLife);document.addEventListener('visibilitychange',()=>{if(document.hidden)saveLife()});

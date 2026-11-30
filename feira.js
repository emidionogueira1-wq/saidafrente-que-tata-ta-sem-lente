const fairSave='tata.vale.feira.v1';
const stops={
  rita:{x:948,y:5039,short:'Rita'}, ze:{x:936,y:4954,short:'Zé'},
  dock:{x:933,y:4953,short:'Doca'}, bridge:{x:969,y:4955,short:'Pranchas'},
  aurora:{x:1014,y:4947,short:'Aurora'}
};
const rowXs=[928,923,918],rowYs=[4948,4945,4942,4939,4936,4933];
const detour=[{x:940,y:4870,short:'Rua Norte'},{x:1025,y:4870,short:'Rua da Feira'}];
function walkingScale(){if(isLife())return nearEstate(person)?7.25:5.4;return fairActive()&&(onTractor()||distance(person,stops.dock)<32||distance(person,stops.aurora)<25)?8:3.2}
const cropTotal=rowXs.length*rowYs.length;
const chapters={
  rita:[1,'Rita','rita','A chuva rompeu a correia do trator. Procure Rita na central.'],
  peca:[1,'A correia de Zé','ze','Rita · “Zé espera a peça na esquina ao norte. Estacione junto à horta.”'],
  trator:[2,'A máquina voltou','ze','Zé · “Correia no lugar! Suba no trator ocre ao lado da horta.”'],
  ceifa:[2,'Milho para a feira','ze','Baixe a ceifadeira. Avance ou recue sobre o milho; use as setas laterais para alinhar a próxima fileira.'],
  transbordo:[2,'Da roça à carroceria','ze','Leve o trator à doca, na ponta sul da horta. O caminhão precisa estar ao lado.'],
  feira:[3,'A travessia da feira','aurora','Siga a rua para leste. Repare o trecho de barro com as pranchas ou contorne pela rua paralela.'],
  final:[3,'A feira está aberta','aurora','Aurora · “Olha a fila da pamonha! Pode dizer a Rita que o Vale vai almoçar junto.”']
};
const talks={
  rita:['“A chuva encharcou a feira. Com a correia nova ainda dá para salvar o milho.”','“Já escuto o trator! É desse milho que a feira precisa.”','“O cheiro de pamonha chegou até a central!”'],
  ze:['“Viu a Rita? Ela encomendou a peça que falta aqui.”','“O implemento corta nos dois sentidos. Passe por todo o amarelo.”','“Esse trator ainda vai colher muita safra.”'],
  aurora:['“As bancas estão fechadas. Estou contando com o milho da cooperativa.”','“Vou deixar a panela no fogo. Traga a colheita!”','“Pamonha quentinha! A primeira é da Tatá.”']
};
const speakerUrls=Object.fromEntries(Object.keys(neighbors).map(id=>[id,fairPictures[id].toDataURL()]));
const freshCampaign=()=>({step:'rita',cut:[],bridge:false,rep:0,tool:false,mounted:false});
const freshTractor=()=>({x:928,y:4951,angle:-Math.PI/2});
let campaign=freshCampaign(),plotTractor=freshTractor(),gameMode='menu',freeSnapshot=null,savedSeconds=0;
let preferredRoute='bridge',notice='',noticeTime=0;
const isStep=s=>Object.hasOwn(chapters,s);
function loadCampaign(){
  try{
    const slot=JSON.parse(localStorage.getItem(fairSave));
    if(slot?.version!==1||!isStep(slot.story?.step)||!Array.isArray(slot.story.cut))return null;
    const located=o=>o&&Number.isFinite(o.x)&&o.x>0&&o.x<S&&Number.isFinite(o.y)&&o.y>0&&o.y<S;
    if(![slot.truck,slot.person,slot.tractor].every(located)||!Number.isFinite(slot.truck.a)||!Number.isFinite(slot.tractor.angle))return null;
    return slot
  }catch{return null}
}
function fairActive(){return gameMode==='campaign'}
function onTractor(){return fairActive()&&campaign.mounted}
function fairMass(){return campaign.step==='peca'?.4:campaign.step==='feira'?2.6:0}
function snapshot(){
  return {version:1,story:{...campaign,cut:[...campaign.cut]},truck:{...truck},person:driving?{x:truck.x,y:truck.y}:{...person},tractor:{...plotTractor},driving,heading,total,bodyDamage,route:preferredRoute}
}
let sessionSlot=loadCampaign();
function saveFair(){
  if(!fairActive())return;
  sessionSlot=snapshot();try{localStorage.setItem(fairSave,JSON.stringify(sessionSlot))}catch{}
}
function resetWheel(){
  v=0;steer=0;emergency=false;show=false;messageLife=0;noticeTime=0;clearInputs();document.body.classList.remove('map')
}
function openMenu(){
  if(isLife())saveLife();closeBook();
  if(fairActive())saveFair();
  if(gameMode==='free')freeSnapshot={truck:{...truck},person:{...person},depot,driving,heading,total,bodyDamage};
  resetWheel();gameMode='menu';$('start').hidden=false;document.body.classList.add('opening');
  const slot=sessionSlot;$('replay').hidden=slot?.story.step!=='final';setText($('begin'),slot?'Continuar campanha':'Começar campanha');
  setText($('save-note'),slot?'Salvo · '+chapters[slot.story.step][1]+' · '+slot.story.rep+' de reputação':'Progresso salvo neste navegador');
  syncLifeChrome();$('life-start').focus({preventScroll:true})
}
function leaveMenu(mode){
  resetWheel();gameMode=mode;$('start').hidden=true;document.body.classList.remove('opening');$('speaker').hidden=mode!=='campaign';
  syncLifeChrome();if(mode==='life'){enterLife();return}
  if(mode==='free'){
    const f=freeSnapshot||{truck:{x:943,y:5040,a:-Math.PI/2},person:{x:946,y:5040},depot:yard,driving:true,heading:-Math.PI/2,total:0,bodyDamage:0};
    Object.assign(truck,f.truck);person={...f.person};depot=f.depot;driving=f.driving;heading=f.heading;total=f.total;bodyDamage=f.bodyDamage;return
  }
  const s=sessionSlot;campaign=s?{...s.story,cut:[...s.story.cut]}:freshCampaign();
  plotTractor=s?{...s.tractor}:freshTractor();Object.assign(truck,s?.truck||{x:943,y:5040,a:-Math.PI/2});
  person={...(s?.person||{x:946,y:5039})};driving=s?s.driving:true;heading=s?.heading??truck.a;
  bodyDamage=s?.bodyDamage||0;total=s?.total||0;preferredRoute=s?.route||'bridge';updateDestination();saveFair()
}
$('menu-open').onclick=openMenu;$('begin').onclick=()=>leaveMenu('campaign');$('free-mode').onclick=()=>leaveMenu('free');
$('replay').onclick=()=>{if(sessionSlot?.story.step==='final'){sessionSlot=null;leaveMenu('campaign')}};
addEventListener('pagehide',saveFair);document.addEventListener('visibilitychange',()=>{if(document.hidden)saveFair()});
function say(s){notice=s;noticeTime=5}
function changeStep(next,points=0){
  campaign.step=next;campaign.rep+=points;if(next==='final')rewardLife(120,'Feira depois da chuva');noticeTime=0;messageLife=0;updateDestination();saveFair()
}
function closeTo(a,b,d){return distance(a,b)<=d}
function nextStalk(){
  let best=null,d=Infinity;
  for(let i=0;i<rowXs.length;i++)for(let j=0;j<rowYs.length;j++){
    const point={x:rowXs[i],y:rowYs[j],short:'Milho'};
    const n=distance(plotTractor,point);if(!campaign.cut.includes(i*rowYs.length+j)&&n<d){d=n;best=point}
  }
  return best||stops.dock
}
function updateDestination(){
  const step=campaign.step,t={...plotTractor,short:'Trator'},cab={...truck,short:'Caminhão'};
  if(step==='rita')depot=stops.rita;
  if(step==='peca')depot=!driving&&!closeTo(truck,stops.ze,20)?cab:stops.ze;
  if(step==='trator')depot=t;
  if(step==='ceifa')depot=onTractor()?nextStalk():t;
  if(step==='transbordo')depot=onTractor()||driving?stops.dock:!closeTo(truck,stops.dock,24)?cab:t;
  if(step==='feira'){
    if(!driving&&!closeTo(truck,stops.aurora,22)&&!closeTo(truck,stops.bridge,18))depot=cab;
    else if(!campaign.bridge&&preferredRoute==='fair'){
      let leg=campaign.leg||0;if(driving&&leg<detour.length&&closeTo(truck,detour[leg],15)){campaign.leg=++leg}
      depot=leg<detour.length&&!(truck.x>1000&&truck.y>4910)?detour[leg]:stops.aurora
    }else depot=!campaign.bridge&&truck.x<984?stops.bridge:stops.aurora
  }
  if(step==='final')depot=stops.aurora
}
function tickFair(dt){
  noticeTime=Math.max(0,noticeTime-dt);savedSeconds+=dt;updateDestination();
  if(savedSeconds>=1){savedSeconds=0;saveFair()}
}
function blocksTruck(x,y){return campaign.step==='feira'&&!campaign.bridge&&x>=972&&x<=983&&y>=4947&&y<=4963}
function toggleTool(){
  if(!onTractor()||show||campaign.step!=='ceifa')return;
  campaign.tool=!campaign.tool;saveFair()
}
function mountTractor(){
  driving=false;campaign.mounted=true;person={x:plotTractor.x,y:plotTractor.y};heading=plotTractor.angle;
  if(campaign.step==='trator')changeStep('ceifa');else saveFair()
}
function leaveTractor(){
  campaign.mounted=false;campaign.tool=false;person={x:plotTractor.x+2.2,y:plotTractor.y};updateDestination();saveFair()
}
function driveTractor(dt,down,lr){
  const fb=+!!down('s')-+!!down('w'),speed=campaign.tool?4.8:6.3;
  const adjust=(value,low,high)=>Math.max(low,Math.min(high,value));
  const dy=fb*dt*speed;plotTractor.y=adjust(plotTractor.y+dy,4929,4954);
  plotTractor.x=adjust(plotTractor.x+lr*dt*4.3,915,934);
  // The tractor follows the furrows facing north. Reverse keeps the implement hitched behind it.
  Object.assign(person,{x:plotTractor.x,y:plotTractor.y});heading=plotTractor.angle;
  if(!campaign.tool||!fb||campaign.step!=='ceifa')return;
  for(let i=0;i<rowXs.length;i++)for(let j=0;j<rowYs.length;j++){
    const key=i*rowYs.length+j;
    if(Math.abs(plotTractor.x-rowXs[i])<=1.85&&Math.abs(plotTractor.y-rowYs[j])<=1.6&&!campaign.cut.includes(key))campaign.cut.push(key)
  }
  if(campaign.cut.length===cropTotal){campaign.tool=false;changeStep('transbordo',1)}
}
function fairObjects(){
  if(!fairActive())return [];
  const obj=(pos,fairArt,w,h)=>({...pos,type:'feira',fairArt,w,h});
  const world=[...Object.entries(neighbors).map(([id])=>obj(stops[id],id+'-world',1.25,2.15)),
    obj(plotTractor,driving?'tractor-side':'tractor',driving?5:4.1,driving?3.05:6),obj({x:1007,y:4936},'kiosk',8,8)];
  if(campaign.step==='rita')world.push(obj({x:948,y:5041},'parts',2,1.1));
  if(campaign.step==='peca')world.push(obj({x:936,y:4952},'parts',2,1.1));
  if(['transbordo','feira','final'].includes(campaign.step)){
    const place=campaign.step==='final'?stops.aurora:campaign.step==='feira'?truck:plotTractor;
    if(!(driving&&place===truck))world.push(obj({x:place.x+1.1,y:place.y+1.4},'grain',2.5,1.3))
  }
  if(driving)for(let i=0;i<rowXs.length;i++)for(let j=0;j<rowYs.length;j++)
    if(!campaign.cut.includes(i*rowYs.length+j))world.push(obj({x:rowXs[i],y:rowYs[j]},'corn',2.5,1.8));
  if(!campaign.bridge)world.push(obj({x:974,y:4955},'barrier',6,1.4));
  else for(let i=0;i<5;i++)world.push(obj({x:973+i*2,y:4955},'plank',2, .22));
  if(campaign.step==='final'){
    for(const x of [991,1002,1013])world.push(obj({x,y:4942},'booth',5,3.5));
    world.push(obj({x:1002,y:4944},'flags',19,4.2));
    for(let i=0;i<6;i++)world.push({x:990+i*3.8+Math.sin(clock*.45+i)*1.5,y:4945+(i%2)*1.5,type:i%2?'walker':'customer',w:1.15,h:1.9})
  }
  return world
}
pixelPicture('plank',20,4,(c,r)=>{r(0,1,20,3,'#b28a5f');r(0,1,20,1,'#dbc195');r(2,2,1,1,'#6b5549');r(17,2,1,1,'#6b5549')});
function otherNpc(){
  if(driving||onTractor())return null;
  return ['rita','ze','aurora'].find(id=>closeTo(person,stops[id],8))
}
function nearbyAction(){
  const p=person,step=campaign.step;
  if(onTractor()){
    if(step==='transbordo'&&closeTo(plotTractor,stops.dock,8)&&closeTo(truck,stops.dock,24))return ['Transferir milho',()=>{leaveTractor();changeStep('feira',1)}];
    if(step==='ceifa')return [campaign.tool?'Erguer ceifadeira':'Baixar ceifadeira',toggleTool];
    return null
  }
  if(driving){
    if(closeTo(truck,depot,20)&&['rita','peca','feira','transbordo'].includes(step))return [Math.abs(v)>.35?'Frear para estacionar':'Descer do caminhão',useDoor];
    return null
  }
  if(step==='rita'&&closeTo(p,stops.rita,9)&&closeTo(truck,stops.rita,22))return ['Receber a correia',()=>changeStep('peca')];
  if(step==='peca'&&closeTo(p,stops.ze,9)&&closeTo(truck,stops.ze,20))return ['Entregar a Zé',()=>changeStep('trator',1)];
  if(['trator','ceifa','transbordo'].includes(step)&&closeTo(p,plotTractor,7))return ['Subir no trator',mountTractor];
  if(step==='feira'){
    if(!campaign.bridge&&closeTo(p,stops.bridge,8))return ['Assentar as pranchas',()=>{campaign.bridge=true;campaign.rep++;preferredRoute='fair';say('Travessia aberta. A feira fica a leste, junto ao quiosque.');updateDestination();saveFair()}];
    if(closeTo(p,stops.aurora,9)&&closeTo(truck,stops.aurora,22))return ['Entregar para Aurora',()=>changeStep('final',2)]
  }
  return null
}
function campaignInteract(keyboard=false){
  if(show)return;
  const a=nearbyAction();if(a)a[1]();else if(keyboard){if(onTractor())leaveTractor();else useDoor()}
  updateDestination();saveFair()
}
function doSideAction(){
  if(driving&&campaign.step==='feira'&&!campaign.bridge){
    preferredRoute=preferredRoute==='bridge'?'fair':'bridge';campaign.leg=0;say(preferredRoute==='fair'?'Contorne a quadra pela rua paralela e procure o quiosque a leste.':'As pranchas estão na margem oeste. Desça para assentá-las.');updateDestination();saveFair();return
  }
  const id=otherNpc();if(id)say(neighbors[id].name+' · '+talks[id][campaign.step==='final'?2:chapters[campaign.step][0]===1?0:1])
}
job.onclick=()=>isLife()?lifeMain():fairActive()?campaignInteract():action();
other.onclick=()=>isLife()?lifeSide():fairActive()?doSideAction():choose(1);
door.onclick=()=>{if(isLife()){useDoor();saveLife();return}if(fairActive()&&onTractor()){leaveTractor();return}useDoor();if(fairActive()){updateDestination();saveFair()}};
tow.onclick=()=>{
  if(isLife()){Object.assign(truck,{x:642,y:5046,a:0});driving=true;v=0;bodyDamage=0;resetWheel();news('O guincho deixou o caminhão na fazenda.');saveLife();return}
  if(!fairActive()){recover();return}
  if(onTractor())leaveTractor();
  driving=true;Object.assign(truck,{x:943,y:5040,a:-Math.PI/2});resetWheel();bodyDamage=0;updateDestination();say('Guincho na central. A missão e a carga estão guardadas.');saveFair()
};
function campaignHud(nearest){
  const step=campaign.step,[chapter,title,who,blurb]=chapters[step],a=nearbyAction();
  const near=otherNpc();let msg=blurb;
  if(!driving&&!onTractor()&&depot.short==='Caminhão')msg='Volte à cabine para levar a carga até '+(step==='peca'?'a horta de Zé.':'a feira.');
  if(step==='ceifa'&&onTractor()&&campaign.tool)msg='Corte as três fileiras. Avance ou recue; alinhe outra fileira com ◀ e ▶.';
  if(step==='transbordo'&&!closeTo(truck,stops.dock,24))msg='Estacione o caminhão junto à doca e volte ao trator para transferir o milho.';
  if(step==='feira'&&campaign.bridge&&driving)msg='Travessia aberta. Siga para leste e estacione junto ao quiosque de Aurora.';
  if(step==='feira'&&preferredRoute==='fair'&&!campaign.bridge&&driving)msg=depot===detour[0]?'Vá para o norte até o próximo cruzamento. O desvio vira à direita ali.':depot===detour[1]?'Siga para leste pela paralela. Na rua da feira, vire à direita.':'Siga para o quiosque de Aurora e estacione.';
  if(!driving&&step==='feira'&&closeTo(person,stops.aurora,9)&&!closeTo(truck,stops.aurora,22))msg='Aurora está pronta. Traga o caminhão para perto do quiosque.';
  const speaker=$('speaker');if(speaker.dataset.id!==who){speaker.src=speakerUrls[who];speaker.dataset.id=who}speaker.hidden=false;
  setText(phase,(step==='final'?'FEIRA REABERTA':'FEIRA · '+chapter+' / 3')+'   ◆ '+campaign.rep+' REP');
  setText(task,title);setText(hint,noticeTime>0?notice:messageLife>0?message:msg);
  setText(job,a?a[0]:'');job.hidden=!a;
  const alternate=driving&&step==='feira'&&!campaign.bridge;
  other.hidden=!alternate&&!near;setText(other,alternate?(preferredRoute==='bridge'?'Marcar desvio':'Marcar pranchas'):near?'Ouvir '+neighbors[near].name:'');
  const driveText=sliding?'DRIFT':v<-.1?'RÉ':Math.abs(v)<.1?'PARADO':emergency||braking?'FREANDO':'FRENTE';
  setText($('meters'),onTractor()?'TRATOR · '+(campaign.tool?'CEIFADEIRA BAIXA':'CEIFADEIRA ERGUIDA')+' · '+campaign.cut.length+'/'+cropTotal:
    (driving?driveText+' · '+Math.round(Math.abs(v)*3.6)+' km/h':'A PÉ')+(step==='peca'?' · Correia a bordo':step==='feira'?' · Milho 2,6 t':'')+(bodyDamage?' · Avaria '+bodyDamage+'%':''));
  setText(door,onTractor()?'Sair do trator':driving?(Math.abs(v)>.35?'Frear':'Descer'):'Entrar');
  door.disabled=show||(!driving&&!onTractor()&&!closeTo(person,truck,5));
  tow.hidden=show||onTractor();setText(tow,'Guincho');setText(atlas,show?'Voltar':'Mapa');
  setText(document.querySelector('[data-k=w]'),onTractor()?'Avançar':driving?'Acelerar':'Avançar');
  setText(document.querySelector('[data-k=s]'),driving?'Freio / ré':'Recuar');
  setText(info,show?'Mapa regional · 6 × 6 km':nearest[2]);
}

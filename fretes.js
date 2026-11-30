const $=id=>document.getElementById(id);
const door=$('door'),atlas=$('atlas'),job=$('job'),other=$('other'),hint=$('hint'),task=$('task'),phase=$('phase'),info=$('info'),tow=$('tow');
const yard={x:948,y:5040,name:'Central de fretes'};
const contracts=[
  {goods:'Farinha',site:'Padaria Aurora',x:951,y:4953,tonnes:1.2,pay:180},
  {goods:'Bobinas',site:'Oficina Rio Claro',x:949,y:4780,tonnes:4.8,pay:390}
];
let state='choose',freight=null,depot=yard,bodyDamage=0,cargoDamage=0,earned=0,fees=0,receipt='',message='',messageLife=0;
let heading=truck.a,steer=0,braking=false,reverseReady=false,emergency=false,clock=0,lastImpact=-10;
const held=new Set();
const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
let slip=0,sliding=false;
const mass=()=>isLife()?0:fairActive()?fairMass():state==='route'?freight.tonnes:0;
function tell(text){message=text;messageLife=3}
function choose(i){freight=contracts[i];state='load';depot=yard;fees=0;cargoDamage=0;receipt=''}
function atDock(){return distance(truck,depot)<18&&distance(person,depot)<9}
function useDoor(){
  if(show)return;
  if(driving){
    if(Math.abs(v)>.35){emergency=true;tell('Freio de estacionamento acionado');return}
    for(const angle of [1.57,-1.57,3.14,0]){
      let candidate={x:truck.x,y:truck.y},a=truck.a+angle;
      if(move(candidate,Math.cos(a)*2.8,Math.sin(a)*2.8)){person=candidate;driving=false;v=0;steer=0;heading=truck.a;return}
    }
    tell('Sem espaço para a porta. Reposicione o caminhão.')
  }else if(distance(person,truck)<5){driving=true;v=0}
}
function action(){
  if(show)return;
  if(state==='choose'||state==='done'){choose(0);return}
  if(driving){if(distance(truck,depot)<18)useDoor();return}
  if(!atDock())return;
  if(state==='load'){state='route';depot={...freight,name:freight.site};tell('Carga presa. Volte à cabine.');return}
  if(state==='route'){const paid=Math.max(0,Math.round(freight.pay*(1-cargoDamage/100))-fees);earned+=paid;rewardLife(paid,'Frete de '+freight.goods);receipt='R$ '+paid+' recebidos';state='done';depot=yard;tell('Entrega assinada')}
}
function recover(){
  if(show)return;
  fees+=state==='route'?30:0;bodyDamage=0;v=0;steer=0;emergency=false;driving=true;
  Object.assign(truck,{x:943,y:5040,a:-Math.PI/2});clearInputs();tell('Guincho concluído · caminhão na central.')
}
function mapToggle(){show=!show;v=0;clearInputs();document.body.classList.toggle('map',show)}
job.onclick=action;other.onclick=()=>choose(1);door.onclick=useDoor;tow.onclick=recover;atlas.onclick=mapToggle;$('radar').onclick=mapToggle;
function clearInputs(){resetStick();padInput.x=padInput.y=padInput.shift=padInput.brake=padInput.gas=0;analogBrake=false;held.clear();keys={};sliding=false;slip=0;braking=false;reverseReady=false;document.querySelectorAll('.held').forEach(b=>b.classList.remove('held'))}
window.addEventListener('pointerup',e=>{const b=document.querySelector('[data-pointer="'+e.pointerId+'"]');if(b){held.delete(b.dataset.k);pedal(b.dataset.k,false);b.classList.remove('held');delete b.dataset.pointer}});
onblur=clearInputs;document.addEventListener('visibilitychange',()=>{if(document.hidden){clearInputs();v=0;last=0}});
function pedal(k,on){
  if(k==='s'&&on){braking=v>.3;reverseReady=!braking}
  if(k==='s'&&!on){braking=false;reverseReady=false}
  if(k==='w'&&on)emergency=false
}
function key(e,on){
  let k=({ArrowUp:'w',ArrowDown:'s',ArrowLeft:'a',ArrowRight:'d'})[e.key]||e.key.toLowerCase();
  if(gameMode==='menu')return;
  if(pane){if(on&&k==='escape')closeBook();return}
  if(isLife()&&on&&!e.repeat&&/^[1-8]$/.test(k)&&!driving&&!show){e.preventDefault();useFarmSlot(Number(k)-1);return}
  if(isLife()&&k==='e'){e.preventDefault();if(on&&!e.repeat)lifeMain();return}
  if(fairActive()&&(k==='e'||k==='x')){e.preventDefault();if(on&&!e.repeat){if(k==='x')toggleTool();else campaignInteract(true)}return}
  if(!['w','a','s','d','e','m',' ','shift'].includes(k))return;
  e.preventDefault();keys[k]=on;if(e.repeat)return;pedal(k,on);
  if(on&&k==='m')mapToggle();
  if(on&&k==='e'){if(!driving&&atDock()&&(state==='load'||state==='route'))action();else useDoor()}
}
onkeydown=e=>key(e,true);onkeyup=e=>key(e,false);
for(const b of document.querySelectorAll('[data-k]')){
  const k=b.dataset.k;
  b.onpointerdown=e=>{e.preventDefault();if(show||gameMode==='menu')return;if(e.pointerType!=='touch')b.setPointerCapture(e.pointerId);b.dataset.pointer=e.pointerId;held.add(k);pedal(k,true);b.classList.add('held')};
  b.onpointerup=b.onpointercancel=b.onlostpointercapture=()=>{held.delete(k);pedal(k,false);b.classList.remove('held')};
}
function slow(speed,amount){return Math.sign(speed)*Math.max(0,Math.abs(speed)-amount)}
function impact(){
  const speed=Math.abs(v);v=0;steer=0;
  if(speed<2.5||clock-lastImpact<1)return;
  lastImpact=clock;let hit=Math.min(43,Math.round(speed*1.8));bodyDamage=Math.min(100,bodyDamage+hit);
  if(state==='route')cargoDamage=Math.min(100,cargoDamage+Math.max(2,Math.round(hit*.7)));
  tell('Batida · engate a ré ou chame o guincho.')
}
function update(dt){
  if(show||gameMode==='menu'||pane)return;clock+=dt;messageLife=Math.max(0,messageLife-dt);
  const digital=k=>held.has(k)||keys[k];
  const analog=padInput.x||padInput.y||padInput.gas||padInput.brake?padInput:touchStick;
  const vehicle=driving||(fairActive()&&onTractor()),lim=n=>Math.max(-1,Math.min(1,n));
  const lr=lim(+!!digital('d')-+!!digital('a')+analog.x),
    fb=lim(+!!digital('s')-+!!digital('w')+analog.y),
    brake=vehicle&&Math.max(padInput.brake,analog.y>.22?analog.y:0)>.2,
    gas=vehicle&&Math.max(padInput.gas,analog.y<-.22?-analog.y:0)>.2;
  if(brake!==analogBrake){analogBrake=brake;if(brake||!digital('s'))pedal('s',brake)}
  if(gas&&!brake)pedal('w',true);
  const down=k=>digital(k)||(k==='s'?brake:k==='w'?gas:k==='shift'?padInput.shift:false);
  lifeTick(dt);
  if(fairActive()){tickFair(dt);if(onTractor()){driveTractor(dt,down,lr);return}}
  if(!driving){let step=dt*(isLife()?6.8:4)/Math.max(1,Math.hypot(lr,fb));if(lr||fb){heading=Math.atan2(fb,lr);move(person,lr*step,0);move(person,0,fb*step)}return}
  const tonnes=mass(),accel=5.2/(1+tonnes*.23),service=11/(1+tonnes*.12),onRoad=Math.abs(truck.x-940)<10&&truck.y>4800&&truck.y<5500||[0xff5a5753,0xff98d6ea].includes(ground(truck.x,truck.y));
  if(emergency||down(' ')){v=slow(v,dt*service*1.3);if(!v)emergency=false}
  else if(down('s')){if(braking||!reverseReady)v=slow(v,service*dt);else v=Math.max(-4,v-accel*.55*dt)}
  else if(down('w')){v=v<0?slow(v,service*dt):Math.min((onRoad?32:15)*(1-bodyDamage*.004),v+accel*dt)}
  else v=slow(v,dt*(onRoad?.43:1.9));
  const wantSlide=down('shift')&&v>4.2&&Math.abs(lr)>.01&&!emergency&&!down(' ');
  slip+=((wantSlide?lr*.63:0)-slip)*Math.min(1,dt*(wantSlide?3.6:5.8));
  sliding=Math.abs(slip)>.095;if(wantSlide)v=slow(v,dt*(.75+tonnes*.09));
  steer+=(lr-steer)*Math.min(1,dt*3.8);truck.a+=steer*Math.sign(v)*Math.min(1,Math.abs(v)/4)*dt*(wantSlide?2.35:1.42)/(1+Math.abs(v)*.043+tonnes*.055);
  const dx=Math.cos(truck.a-slip)*v*dt,dy=Math.sin(truck.a-slip)*v*dt;
  if(v){const bus=ambient(last/1000)[0],blocked=distance({x:truck.x+dx,y:truck.y+dy},bus)<3.2;
    if(fairActive()&&blocksTruck(truck.x+dx,truck.y+dy)){v=0;tell('Barro fundo. Procure as pranchas na margem ou contorne a quadra.')}else if(blocked||!move(truck,dx,dy))impact();else total+=Math.abs(v)*dt}
}
function setText(el,val){if(el.textContent!==val)el.textContent=val}
function hud(nearest){
  if(gameMode==='menu')return;
  if(isLife()){lifeHud();return}
  if(fairActive()){campaignHud(nearest);return}
  let d=Math.round(distance(actor(),depot)),btn='',title='',msg='',badge='';
  const board=state==='choose'||state==='done';
  if(board){badge=state==='done'?'FRETE CONCLUÍDO':'CENTRAL DE FRETES';title=state==='done'?receipt:'Escolha a carga';msg='Padaria · 1,2 t · R$ 180   |   Oficina · 4,8 t · R$ 390';btn='Farinha'}
  else{const load=state==='load';badge=load?'COLETA':'EM ENTREGA';title=depot.name+' · '+d+' m';msg=load?'Estacione na central e carregue a pé.':'Estacione no marcador e entregue a pé.';
    if(driving&&distance(truck,depot)<18)btn=Math.abs(v)>.35?'Frear para a doca':'Descer na doca';
    if(!driving){if(atDock())btn=(load?'Carregar ':'Entregar ')+freight.goods.toLowerCase();else if(distance(truck,depot)>=18&&distance(person,depot)<9)msg='Traga o caminhão para perto da doca.';else if(distance(person,truck)<5)msg='Entre no caminhão para seguir viagem.'}
  }
  setText(phase,badge);setText(task,title);setText(hint,messageLife>0?message:msg);setText(job,btn);job.hidden=!btn;other.hidden=!board;setText(other,'Bobinas');
  const gear=sliding?'DRIFT':v<-.05?'RÉ':Math.abs(v)<.05?'PARADO':braking||emergency?'FREANDO':'FRENTE';
  setText($('meters'),(driving?gear+' · '+Math.round(Math.abs(v)*3.6)+' km/h':'A PÉ')+' · Avaria '+bodyDamage+'%'+(state==='route'?' · Carga '+(100-cargoDamage)+'%':'')+(earned?' · R$ '+earned:''));
  setText(door,driving?(Math.abs(v)>.35?'Frear':'Descer'):'Entrar');door.disabled=show||(!driving&&distance(person,truck)>=5);
  tow.hidden=show;setText(tow,state==='route'?'Guincho −R$30':'Guincho');setText(atlas,show?'Voltar':'Mapa');
  setText(document.querySelector('[data-k=w]'),driving?'Acelerar':'Avançar');setText(document.querySelector('[data-k=s]'),driving?(braking?'Freando':'Freio / ré'):'Recuar');
  setText(info,show?'Mapa regional · 6 × 6 km':nearest[2]+' · '+Math.round(total)+' m')
}
const mini=$('radar-map').getContext('2d');let radarTime=-999;
function renderRadar(t){
  if(show||t-radarTime<90)return;radarTime=t;const p=actor(),span=driving?290:145,size=144,k=size/span;
  const x0=p.x-span/2,y0=p.y-span/2;mini.fillStyle='#3a5550';mini.fillRect(0,0,size,size);
  mini.drawImage(land,x0/4,y0/4,span/4,span/4,0,0,size,size);
  const x=(depot.x-p.x)*k,y=(depot.y-p.y)*k,clip=Math.max(1,Math.abs(x)/62,Math.abs(y)/62);
  mini.save();mini.translate(72+x/clip,72+y/clip);mini.rotate(Math.PI/4);mini.fillStyle='#ffcf60';mini.strokeStyle='#332636';mini.lineWidth=2;mini.fillRect(-5,-5,10,10);mini.strokeRect(-5,-5,10,10);mini.restore();
  if(!driving){mini.fillStyle='#332d31';mini.fillRect(69+(truck.x-p.x)*k,69+(truck.y-p.y)*k,7,7)}
  mini.save();mini.translate(72,72);mini.rotate(driving?truck.a:heading);mini.beginPath();mini.moveTo(9,0);mini.lineTo(-6,5);mini.lineTo(-3,0);mini.lineTo(-6,-5);mini.closePath();mini.lineWidth=2;mini.strokeStyle='#192f38';mini.fillStyle='#f5ffff';mini.fill();mini.stroke();mini.restore();
  mini.fillStyle='#142c37';mini.fillRect(3,3,14,15);mini.fillStyle='#fff4ce';mini.font='bold 12px monospace';mini.fillText('N',6,15);
  setText($('radar-caption'),Math.round(distance(p,depot))+' m · '+(fairActive()||isLife()?depot.short:(state==='route'?'Destino':'Central')))
}

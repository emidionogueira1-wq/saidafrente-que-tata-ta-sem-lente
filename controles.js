// Pointer Events keep the virtual stick independent of simultaneous action buttons.
const touchStick={id:null,x:0,y:0},padInput={x:0,y:0,shift:0,brake:0,gas:0};
let analogBrake=false, padIndex=null, padButtons=[], nextMenuMove=0, lastMenuDirection=0;
const stickNode=document.getElementById('stick'), stickThumb=document.getElementById('stick-thumb');
function resetStick(){
 const id=touchStick.id; touchStick.id=null;touchStick.x=touchStick.y=0;
 stickThumb.style.transform='translate(0px,0px)';stickNode.classList.remove('steering');
 if(id!==null&&stickNode.hasPointerCapture?.(id))stickNode.releasePointerCapture(id);
}
function axisPair(x,y,dead=.16){
 const length=Math.hypot(x,y);
 if(!Number.isFinite(length)||length<=dead)return [0,0];
 const strength=(Math.min(length,1)-dead)/(1-dead);
 return [x/length*strength,y/length*strength];
}
function moveStick(e){
 if(e.pointerId!==touchStick.id)return;
 const box=stickNode.getBoundingClientRect(),radius=box.width*.34;
 if(!radius)return;
 const [x,y]=axisPair((e.clientX-box.left-box.width/2)/radius,(e.clientY-box.top-box.height/2)/radius,.1);
 touchStick.x=x;touchStick.y=y;stickThumb.style.transform='translate('+x*radius+'px,'+y*radius+'px)';
}
stickNode.onpointerdown=e=>{
 if(touchStick.id!==null||gameMode==='menu'||show||pane||e.button!==0)return;
 e.preventDefault();touchStick.id=e.pointerId;
 stickNode.setPointerCapture(e.pointerId);stickNode.classList.add('steering');moveStick(e);
};
stickNode.onpointermove=moveStick;
stickNode.onpointerup=stickNode.onpointercancel=stickNode.onlostpointercapture=e=>{if(e.pointerId===touchStick.id)resetStick()};
document.addEventListener('visibilitychange',()=>{
 if(document.hidden){padButtons=[];padIndex=null;lastMenuDirection=0}
});
function activePad(){
 try{
  const list=Array.from(navigator.getGamepads?.()||[]).filter(p=>p?.connected&&(p.mapping==='standard'||p.buttons.length>=16));
  return list.find(p=>p.index===padIndex)||list.find(p=>p.buttons.some(b=>b.pressed))||list[0];
 }catch{return undefined}
}
function activateControl(id){
 const el=document.getElementById(id);
 if(el&&!el.hidden&&!el.disabled)el.click();
}
function menuTargets(){
 const root=document.getElementById(pane?'life-book':'start');
 return [...root.querySelectorAll('button, a[href], input:not([type="hidden"])')].filter(e=>!e.disabled&&!e.hidden&&e.getClientRects().length);
}
function focusPad(el){if(el){el.focus({preventScroll:true});el.scrollIntoView?.({block:'nearest'})}}
function guidePad(){
 if(!isLife()||show)return;
 openBook('mapa');focusPad(menuTargets()[0]);
}
function pollPad(t){
 const p=activePad();
 if(!p){
  if(padIndex!==null){
   padIndex=null;padButtons=[];lastMenuDirection=0;clearInputs();
   if(driving)v=0;
   setText(document.getElementById('pad-status'),'Controle desconectado. Reconecte e pressione um botão.');
  }
  return;
 }
 const current=p.buttons.map(b=>b.pressed||b.value>.55);
 if(padIndex!==p.index){
  padIndex=p.index;padButtons=[];lastMenuDirection=0;
  setText(document.getElementById('pad-status'),'Controle conectado · Direcional para escolher · A/✕ para confirmar.');
 }
 const press=i=>current[i]&&!padButtons[i],[x,y]=axisPair(p.axes[0]||0,p.axes[1]||0);
 const dx=(+!!current[15])-(+!!current[14]),dy=(+!!current[13])-(+!!current[12]);
 if(gameMode==='menu'||pane){
  const menu=menuTargets();
  let i=menu.indexOf(document.activeElement);
  const step=dy||dx||(Math.abs(y)>.55?Math.sign(y):Math.abs(x)>.55?Math.sign(x):0);
  if(step&&((lastMenuDirection!==step)||t>=nextMenuMove)){
   const first=lastMenuDirection!==step;
   i=i<0?0:(i+step+menu.length)%menu.length;focusPad(menu[i]);nextMenuMove=t+(first?320:120);
  }
  lastMenuDirection=step;
  if(press(1)||press(9)){
   if(pane)closeBook();
   else if(press(9))activateControl('life-start');
  }else if(press(0)){
   const chosen=menu[i]||menu[0];
   if(chosen?.tagName==='INPUT'){
    chosen.stepUp?.();
   }else chosen?.click();
  }
 }else{
  lastMenuDirection=0;
  if(press(9)||press(1)&&!show)openMenu();
  else if(press(4)||show&&press(1))mapToggle();
  else if(press(8))guidePad();
  else if(!show){
   if(press(0))activateControl('job');
   if(press(10)&&isLife()&&!driving)cycleFarmSeed();
   if(press(2))activateControl('door');
   if(press(3))activateControl('other');
   if(press(11))activateControl('tow');
  }
 }
 if(gameMode!=='menu'&&!pane&&!show){
  const factor=Math.max(1,Math.hypot(dx,dy));
  padInput.x=dx||dy?dx/factor:x;padInput.y=dx||dy?dy/factor:y;
  padInput.shift=current[5]?1:0;
  padInput.brake=p.buttons[6]?.value||0;padInput.gas=p.buttons[7]?.value||0;
 }else padInput.x=padInput.y=padInput.shift=padInput.brake=padInput.gas=0;
 padButtons=current;
}

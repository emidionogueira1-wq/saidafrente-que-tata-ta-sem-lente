// All locations use the regional map's metre coordinates. World north stays up on foot.
const estate={x:190,y:4820,w:510,h:420};
const villageEdge={x:190,y:4820,w:575,h:420};
const places={
  casa:{x:638,y:5038,name:'Casa de Tatá',short:'Casa'},
  horta:{x:637,y:5031,name:'Horta da varanda',short:'Horta'},
  armazem:{x:662,y:5041,name:'Armazém da Lúcia',short:'Armazém'},
  terreiro:{x:615,y:5056,name:'Terreiro das galinhas',short:'Terreiro'},
  pomar:{x:504,y:4984,name:'Pomar do Córrego',short:'Pomar'},
  baixada:{x:354,y:5042,name:'Várzea do Milho',short:'Várzea'},
  moinho:{x:398,y:5151,name:'Moinho da Roda',short:'Moinho'},
  apiario:{x:566,y:5132,name:'Jardim das Abelhas',short:'Jardim'},
  largo:{x:723,y:5041,name:'Largo das Bandeiras',short:'Largo'},
  feira:{x:1015,y:4947,name:'Feira de Aurora',short:'Feira'}
};
const fieldBeds=[];
for(const [zone,cx,cy,n] of [['horta',637,5031,6],['pomar',502,4970,8],['baixada',354,5035,12],['moinho',420,5134,10],['apiario',577,5112,8]]){
 for(let i=0;i<n;i++)fieldBeds.push({id:fieldBeds.length,zone,x:cx+(i%3)*4.7,y:cy-Math.floor(i/3)*4.8})
}
const lanes=[
 [[219,5048],[352,5050],[432,5050],[505,5001],[571,5017],[634,5048],[673,5048],[705,5040],[772,5040]],
 [[352,5050],[350,5110],[397,5162],[478,5170],[567,5146],[634,5048]],
 [[505,5001],[493,4928],[425,4884],[293,4899],[236,4960],[219,5048]],
 [[478,5170],[496,5209],[604,5214],[677,5165],[673,5048]],
 [[705,5040],[703,4984],[733,4955],[772,4955]]
];
const farmscape=[];
function scenery(x,y,skin,w,h,face='sobrado'){
 farmscape.push({x,y,skin,w,h,brand:face,type:['casa','armazem','cooperativa','moinho','rancho','cafe','mercado','casa-rosa'].includes(skin)?'house':'vida'})
}
for(const e of [[626,5036,'casa',18,14],[662,5037,'armazem',12,11],[397,5147,'moinho',18,15,'oficina'],[714,5033,'cafe',13,13,'padaria'],[731,5033,'mercado',13,11,'padaria'],[746,5057,'casa-rosa',13,14],[717,4983,'rancho',14,12],[740,4966,'cooperativa',16,12,'oficina'],[680,5013,'casa-rosa',12,12],[685,5073,'rancho',15,13],[595,5161,'rancho',18,14],[311,4945,'rancho',15,11],[225,5041,'cooperativa',16,13,'oficina']])scenery(...e);
const farmArtwork={};
for(const [id,file] of Object.entries({casa:'casa',armazem:'armazem',galinheiro:'galinheiro',fruta:'jabuticaba',moinho:'moinho',caminhao:'caminhao'})){
 const im=new Image();im.src='arte/vida-'+file+'.webp';farmArtwork[id]=im
}
function seedMaker(value){return ()=>((value=Math.imul(1664525,value)+1013904223>>>0)/4294967296)}
const terrainDetail=document.createElement('canvas');
function createEstateMap(m){
 const r=seedMaker(571),b=villageEdge,k=2;terrainDetail.width=b.w*k;terrainDetail.height=b.h*k;
 const c=terrainDetail.getContext('2d');c.scale(k,k);c.translate(-b.x,-b.y);
 c.fillStyle='#8bb94e';c.fillRect(b.x,b.y,b.w,b.h);
 const ellipse=(x,y,rx,ry,color)=>{c.fillStyle=color;c.beginPath();c.ellipse(x,y,rx,ry,0,0,7);c.fill()};
 for(let i=0;i<800;i++)ellipse(b.x+r()*b.w,b.y+r()*b.h,5+r()*25,3+r()*13,['#9bc956','#8fb74d','#82ae46','#9bc050'][i%4]);
 const pond=[[267,4820],[289,4884],[317,4940],[359,4986],[388,5021],[390,5078],[382,5111],[391,5150],[369,5200],[398,5240]];
 path(c,pond,'#799151',12);path(c,pond,'#c7b273',9.5);path(c,pond,'#3e9ba7',7.5);path(c,pond,'#75c4bd',4);
 for(let i=0;i<19000;i++){
  const x=b.x+r()*b.w,y=b.y+r()*b.h;c.fillStyle=['#748f52','#aabe72','#91a45c','#bed17c','#789953'][i%5];c.fillRect(x,y,.35+r(),.4);
  if(i%9===0){c.fillStyle=i%3?'#f2c779':'#d4cc9b';c.fillRect(x,y-.5,.6,.5)}
 }
 for(const road of lanes){path(c,road,'#809650',13);path(c,road,'#bfab76',11);path(c,road,'#e1b875',8);path(c,road,'#d0b380',.6)}
 for(const p of Object.values(places)){
  if(p.x>b.x+b.w)continue;ellipse(p.x,p.y+1,10,6,'#a99d6e');ellipse(p.x,p.y+1,9.5,5.5,'#cfb583')
 }
 const shortPaths=[[[638,5038],[638,5049]],[[662,5038],[662,5048]],[[614,5056],[618,5044]],[[724,5036],[724,5044]],[[397,5147],[397,5162]],[[566,5132],[566,5146]],[[504,4984],[505,5001]],[[354,5037],[354,5051]]];
 for(const p of shortPaths){path(c,p,'#ab936b',3.7);path(c,p,'#d1b582',3)}
 // Small flowers and ground tufts tile without changing the walkable map.
 for(let i=0;i<1350;i++){
  const x=b.x+r()*b.w,y=b.y+r()*b.h;
  if(Math.abs(x-638)<21&&Math.abs(y-5035)<15)continue;
  c.fillStyle=i%4===0?'#658d3e':'#a9cb61';
  c.fillRect(x,y,.4,1.2);c.fillRect(x+.5,y+.35,.38,.75);
  if(i%9===0){c.fillStyle=i%2?'#ecc66d':'#f5e49b';c.fillRect(x-.25,y-.3,.84,.55)}
 }
 for(const plot of fieldBeds){
  const {x,y}=plot;c.fillStyle='#6f864f';c.fillRect(x-2.1,y-2.1,4.4,4.3);c.fillStyle='#ad7448';c.fillRect(x-1.9,y-1.9,4,3.9);
  for(let n=0;n<4;n++){c.fillStyle='#855238';c.fillRect(x-1.55+n*.93,y-1.65,.45,3.3)}
 }
 for(let i=0;i<37;i++){const x=616+i*1.05,y=5041.5+Math.sin(i*.4)*.45;if(x>631&&x<650)continue;ellipse(x,y,.64,.34,'#547246');c.fillStyle=i%3?'#e9bb74':'#d18d96';c.fillRect(x-.2,y-.4,.5,.4)}
 for(let i=0;i<6;i++){const x=716+i*3.5;ellipse(x,5045,.85,.66,'#617b4c');ellipse(x,5044.8,.62,.36,i%2?'#b47c93':'#e1b975')}
 m.drawImage(terrainDetail,b.x,b.y,b.w,b.h);
 for(const road of lanes)for(let i=1;i<road.length;i++){const [x,y]=road[i-1],[X,Y]=road[i];if(Math.hypot(X-x,Y-y)>50){const dx=X-x,dy=Y-y,len=Math.hypot(dx,dy);for(let d=15;d<len-8;d+=18+r()*9){const off=(r()<.5?-1:1)*(9+r()*11),px=x+d*dx/len-dy*off/len,py=y+d*dy/len+dx*off/len;
   if(Object.values(places).every(p=>Math.hypot(px-p.x,py-p.y)>20))scenery(px,py,r()<.4?'ipe':'fruta',6+r()*3,7+r()*3)
 }}} 
 for(const [x,y,t] of [[614,5038,'ipe'],[650,5021,'fruta'],[651,5057,'ipe'],[671,5032,'fruta'],[708,5044,'ipe'],[736,5042,'ipe'],[580,5131,'ipe'],[407,5151,'fruta']])scenery(x,y,t,8,9);
}
function nearEstate(p){return p.x>170&&p.x<790&&p.y>4790&&p.y<5270}
function paintEstateGround(X,Y,k){
 if(!nearEstate(person))return;
 const b=villageEdge;g.drawImage(terrainDetail,X(b.x),Y(b.y),b.w*k,b.h*k)
}
function lifeArtFor(skin){
 const legacy={'rancho':'sobrado','cooperativa':'oficina','casa-rosa':'sobrado','mercado':'quiosque','cafe':'padaria','ipe':'ipe'};
 return farmArtwork[skin]||(skin==='mercado'?fairPictures.kiosk:streetArt[legacy[skin]])
}
function paintWorldArt(c,im,x,y,w,h){
 if(!im||(!im.width)||im.complete===false)return;
 c.save();c.imageSmoothingEnabled=false;c.fillStyle='#304a404b';c.beginPath();c.ellipse(x-w*.07,y,w*.45,Math.max(.7,h*.075),0,0,7);c.fill();c.drawImage(im,x-w/2,y-h,w,h);c.restore()
}

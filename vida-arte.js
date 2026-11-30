function syncLifeChrome(){
 const live=isLife();$('farm-clock').hidden=!live;$('farm-energy').hidden=!live||show;$('farm-belt').hidden=!live||driving||show||!!pane;$('book-open').hidden=!live;
 $('drift').hidden=gameMode==='menu'||!driving||show;document.body.classList.toggle('life',live);
 $('drift').classList.toggle('sliding',sliding&&driving);$('drift').setAttribute('aria-pressed',String(sliding&&driving))
}
function lifeFigures(t){
 const obj=(x,y,skin,w,h)=>({x,y,skin,w,h,type:'vida'});
 const figs=[{...places.armazem,x:659,y:5040,fairArt:'rita-world',type:'feira',w:1.65,h:2.5},
  {...places.largo,x:722,y:5040,fairArt:'ze-world',type:'feira',w:1.65,h:2.5},
  {...places.feira,fairArt:'aurora-world',type:'feira',w:1.65,h:2.5},obj(1011,4942,'mercado',7,7)];
 if(life.built.galinheiro){
  figs.push(obj(611,5054,'galinheiro',6,5.8));
  for(let i=0;i<2;i++)figs.push(obj(614+Math.sin(t*.38+i*3)*1.9,5056+i*.8+Math.cos(t*.52+i)*1.4,'galinha',1.25,1))
 }
 if(life.built.pomar)for(let i=0;i<3;i++)figs.push(obj(498+i*4.6,4983-i%2*2.3,'fruta',5.5,6.2));
 if(life.built.apiario)for(let i=0;i<3;i++)figs.push(obj(562+i*2.8,5130,'colmeia',1.8,1.7));
 if(life.built.largo){
  figs.push(obj(725,5037,'mercado',6,5.8));
  for(let i=0;i<7;i++)figs.push({x:714+i*3.1+Math.sin(t*.4+i),y:5043+Math.cos(t*.6+i)*.8,type:i%2?'walker':'customer',w:1.25,h:2})
 }
 for(const bed of fieldBeds){
  const s=life.beds[bed.id];if(s)figs.push(obj(bed.x,bed.y,'planta-'+s.crop+'-'+(ready(s)?2:s.age>0?1:0),3.7,ready(s)?2.1:1.25))
 }
 return figs
}
pixelPicture('galinha',19,17,(c,r,p)=>{
 r(6,13,1,3,'#bc783e');r(11,13,1,3,'#bc783e');p([[1,5],[6,8],[10,7],[11,4],[15,4],[16,9],[13,13],[6,14],[3,11]],'#f4dca9');
 r(5,10,6,2,'#c5b49a');r(12,3,3,2,'#ba5148');r(15,6,1,1,'#3c4544');r(16,7,3,1,'#e4aa50')
});
pixelPicture('colmeia',23,22,(c,r,p)=>{
 r(3,7,17,13,'#a66a3e');for(let i=0;i<3;i++){r(4,8+i*4,15,3,'#d49d53');r(7,9+i*4,9,1,'#ba8147')}
 p([[1,7],[6,3],[17,3],[21,7]],'#427879');r(10,16,4,1,'#564132');r(4,20,2,2,'#67513b');r(16,20,2,2,'#67513b')
});
for(const [seed,crop] of Object.entries(crops))for(let stage=0;stage<3;stage++){
 pixelPicture('planta-'+seed+'-'+stage,34,24,(c,r,p)=>{
  for(let i=0;i<6;i++){
   const x=3+(i%3)*10+(Math.floor(i/3)%2),y=13+Math.floor(i/3)*9,h=stage===0?4:stage===1?7:11;
   r(x,y-h,2,h,'#53703e');p([[x+1,y-2],[x-3,y-h+1],[x+1,y-h+3],[x+4,y-h],[x+3,y-3]],'#73a451');
   if(stage===2&&seed==='abobora'){r(x-3,y-4,8,4,'#ad6636');r(x-2,y-5,6,4,'#e39b4c');r(x,y-5,1,4,'#f4b968')}
   else if(stage===2){r(x,y-h,2,seed==='milho'?6:4,crop.color);r(x+2,y-h+1,1,3,seed==='milho'?'#f2d985':'#c78c91')}
  }
 })
}
function paintLifeObject(c,o,x,y,w,h){const im=lifeArtFor(o.skin)||fairPictures[o.skin];paintWorldArt(c,im,x,y,w,h)}
function paintLifeDetails(X,Y,k){
 const x0=person.x,y0=person.y;
 function nearby(x,y){return Math.abs(x0-x)<85&&Math.abs(y0-y)<64}
 function fence(x,y,count,horizontal){
  if(!nearby(x,y))return;
  const a=X(x),b=Y(y),dx=horizontal?k*2.3:0,dy=horizontal?0:k*2.3;
  for(let i=0;i<count-1;i++)for(let level=0;level<2;level++)path(g,[[a+i*dx,b+i*dy-k*(.4+level*.42)],[a+(i+1)*dx,b+(i+1)*dy-k*(.4+level*.42)]],level?'#b88b58':'#957045',Math.max(1,k*.18));
  for(let i=0;i<count;i++){g.fillStyle='#775e47';g.fillRect(a+i*dx,b+i*dy-k*1.2,k*.34,k*1.2);g.fillStyle='#e2ba78';g.fillRect(a+i*dx,b+i*dy-k*1.3,k*.34,k*.23)}
 }
 fence(631,5023,9,true);fence(629,5024,5,false);fence(608,5058,5,true);fence(649,5053,4,true);fence(492,4960,7,true);fence(346,5018,8,true);fence(570,5097,8,true);
 for(const b of fieldBeds){
  if(!nearby(b.x,b.y))continue;const planted=life.beds[b.id],xx=X(b.x),yy=Y(b.y);
  if(planted?.wet){g.fillStyle='#654d3bd1';g.fillRect(xx-1.8*k,yy-1.8*k,3.7*k,3.7*k);for(let i=0;i<4;i++){g.fillStyle='#89705a';g.fillRect(xx+(-1.5+i*.85)*k,yy-k,.16*k,2*k)}}
 }
 const selected=nearbyBed();if(selected){
  const xx=X(selected.x),yy=Y(selected.y),r=k*2.2;g.strokeStyle='#fff0ac';g.lineWidth=1;
  for(const [sx,sy] of [[-1,-1],[1,-1],[-1,1],[1,1]])path(g,[[xx+sx*(r-4),yy+sy*r],[xx+sx*r,yy+sy*r],[xx+sx*r,yy+sy*(r-4)]],'#ffebad',1.5)
 }
 if(nearby(638,5039)){
  for(let i=0;i<24;i++){const xx=X(617+(i%8)*1.6),yy=Y(5038+Math.floor(i/8)*.6);g.fillStyle='#698750';g.fillRect(xx,yy-2,1,3);g.fillStyle=i%3?'#cf7892':'#efd079';g.fillRect(xx-1,yy-3,3,2)}
 }
 if(nearby(566,5130)&&life.built.apiario)for(let i=0;i<6;i++){let x=X(562+i*1.4+Math.sin(clock+i)),y=Y(5129+Math.cos(clock*.8+i)*1.4);g.fillStyle='#eac158';g.fillRect(x,y,3,2)}
}
pixelPicture('tata-corpo',20,29,(c,r,p)=>{
 p([[5,14],[9,12],[14,13],[17,16],[17,23],[13,25],[6,24],[3,21]],'#375c62');r(5,14,9,5,'#c27459');r(6,16,2,7,'#5b8c89');r(12,16,2,6,'#527d7d');r(8,19,5,5,'#43737a');
 r(3,18,3,5,'#a9674c');r(15,18,3,5,'#b37852');r(6,7,8,8,'#955e47');r(8,6,7,7,'#d99d70');r(13,9,2,1,'#494047');
 p([[4,6],[5,2],[8,0],[13,1],[15,4],[17,5],[17,7],[4,8],[1,7]],'#a56837');r(6,3,8,2,'#e2aa59');r(4,5,12,2,'#efbd69');r(4,8,3,6,'#613f38');r(3,13,3,5,'#553c36');r(10,14,5,2,'#efc365')
});
function paintTata(x,y,k){
 const sp=fairPictures['tata-corpo'],moving=held.size||touchStick.x||touchStick.y||padInput.x||padInput.y||Object.values(keys).some(Boolean),beat=moving?Math.sin(clock*13):0,w=k*2,h=k*2.95;
 g.save();g.imageSmoothingEnabled=false;g.fillStyle='#304c4b55';g.beginPath();g.ellipse(x,y,w*.38,h*.095,0,0,7);g.fill();
 for(let i=0;i<2;i++){const xx=x+w*(i*.27-.25),yy=y-h*.26+beat*(i?1:-1)*k*.13;g.fillStyle='#37505e';g.fillRect(xx,yy,w*.2,h*.2);g.fillStyle='#604938';g.fillRect(xx-.3,yy+h*.16,w*.24,h*.08)}
 g.drawImage(sp,x-w/2,y-h,w,h);g.restore()
}
for(const [skin,brand] of [['casa','casa'],['armazem','armazem'],['moinho','moinho']]){
 for(const side of ['frente','lateral']){const im=new Image();im.src='arte/vida-'+skin+'-'+side+'.webp';streetArt['vida-'+brand+'-'+side]=im}
 for(const o of farmscape)if(o.skin===skin)o.brand='vida-'+brand
}
for(const [name,shirt,hair,skin] of [['esther','#9b567d','#372e45','#dba074'],['douglas','#987342','#362f2c','#b97953']]){
 pixelPicture(name,20,29,(c,r,p)=>{
  r(6,23,3,5,'#334f58');r(11,23,3,5,'#334f58');r(5,27,4,2,'#59453b');r(11,27,4,2,'#59453b');
  p([[4,14],[8,12],[13,12],[16,15],[16,22],[13,24],[6,24],[4,21]],shirt);r(4,18,2,4,skin);r(14,18,2,4,skin);
  p([[5,6],[7,3],[12,2],[16,5],[16,12],[13,16],[7,15],[5,12]],hair);r(7,7,7,7,skin);r(8,9,1,1,'#302b34');r(12,9,1,1,'#302b34');
  if(name==='esther'){r(5,9,2,8,hair);r(14,8,2,8,hair);r(14,11,1,2,'#efd681');r(6,17,8,1,'#dda3a3')}
  else {r(7,4,7,2,'#547674');r(7,18,7,2,'#dfbc75')}
 })
}
for(const [name,base,light,collar] of [['alceu','#a66f4a','#ebc891','#4e8291'],['anakin','#3a444b','#bac5c1','#b98462']]){
 pixelPicture(name,22,16,(c,r,p)=>{
  r(5,11,2,3,base);r(13,11,2,3,base);
  p([[3,7],[7,5],[14,6],[16,8],[16,11],[11,13],[5,12],[3,10]],base);
  p([[4,8],[1,6],[0,4],[1,3],[4,7]],base);
  p([[12,5],[13,2],[16,4],[19,2],[20,5],[21,7],[20,10],[16,11],[13,9]],base);
  r(16,7,4,3,light);r(18,6,1,1,'#252b2f');r(20,8,2,1,'#252b2f');r(13,9,2,3,collar)
 })
}

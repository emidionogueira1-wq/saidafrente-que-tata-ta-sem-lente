// Original tiled farm art. All sprites share the same flat, three-quarter pixel grid.
const farmTileSet={};
function farmSprite(id,w,h,draw){farmTileSet[id]=pixelPicture('boa-'+id,w,h,draw);return farmTileSet[id]}
const farmSwatches={
 casa:['#522e29','#a75036','#c97443','#e09250','#f4cd85','#b97d55','#427b72'],
 armazem:['#543137','#9c4650','#c37461','#df9473','#efca9b','#b7735c','#68a379'],
 moinho:['#49352b','#72695f','#938674','#b6a084','#ebc488','#a47549','#587d78'],
 rancho:['#523b25','#916334','#bb8a4e','#d5ad64','#e8c783','#a88053','#60865f'],
 feira:['#49302b','#8f4953','#b86267','#db8c79','#f3cf8b','#bd806a','#567c7b']
};
for(const [name,[ink,roof,dark,light,wall,side,glass]] of Object.entries(farmSwatches)){
 farmSprite(name,55,53,(c,r,p)=>{
  // The eaves and porch are frontal, with only the right wall showing depth.
  r(6,43,43,7,'#4d653e');r(4,45,45,3,'#698449');
  r(8,22,39,23,ink);r(9,23,35,19,wall);r(40,23,6,20,side);
  r(8,39,39,5,'#986348');r(9,40,36,2,'#d3a06c');
  r(24,26,11,17,ink);r(26,27,7,15,'#885336');r(27,28,5,11,'#ac7850');r(31,35,2,2,'#f4d27d');
  for(const x of [12,37]){r(x,27,8,9,ink);r(x+1,28,6,6,glass);r(x+2,28,1,6,'#98bd89');r(x+4,28,1,6,'#f5ce8f');r(x,32,8,1,'#f5ce8f')}
  r(22,43,15,2,'#d5a06b');r(20,45,19,2,'#aa765b');r(20,47,19,1,'#e5bc7f');
  const l=[15,12,9,6,4],w=[26,32,38,44,47];
  for(let row=0;row<5;row++){
   const y=4+row*4,x=l[row];r(x,y,w[row],5,ink);r(x+1,y+1,w[row]-2,3,roof);
   for(let i=x+2;i<x+w[row]-4;i+=5){r(i+row%2,y+1,3,1,light);r(i+1,y+2,3,1,dark)}
  }
  r(4,23,47,2,ink);r(5,22,45,1,light);r(38,4,6,9,ink);r(39,5,4,6,side);r(37,3,8,2,wall);
  if(name==='armazem'||name==='feira'){
   r(21,24,18,5,'#593f36');for(let i=0;i<8;i++)r(22+i*2,24,2,4,i%2?'#efb35b':'#ffde88');
   for(const x of [9,41]){r(x,38,7,5,'#8e5937');r(x+1,39,5,2,'#c38a4b');r(x+1,37,5,2,x===9?'#bf5642':'#758f45')}
  }else{
   for(const x of [7,44]){r(x,39,5,5,'#8e503b');r(x,38,5,2,'#ce7c5c');r(x+1,35,3,4,'#628548');r(x,35,2,2,'#e38393')}
  }
  if(name==='moinho'){r(1,30,10,10,'#584030');r(3,31,6,8,'#9b663e');r(1,34,11,2,'#d3a263');r(5,29,2,13,'#b17d49')}
 });
}
for(const [name,shades] of Object.entries({verde:['#315f3d','#457b48','#649e54','#8abd66'],ipe:['#64405e','#91597d','#bf79a8','#efadc7'],pomar:['#3d5a3d','#567b47','#7e9a51','#abc867']})){
 farmSprite(name,28,34,(c,r,p)=>{
  r(6,30,16,2,'#729150');r(12,17,5,14,'#775139');r(13,20,2,11,'#ba8650');r(16,22,1,5,'#965b3e');
  p([[3,19],[2,13],[6,8],[9,8],[11,4],[18,4],[21,7],[24,9],[26,16],[22,22],[14,24],[8,22]],shades[0]);
  p([[4,14],[7,8],[12,7],[13,5],[18,5],[22,9],[24,15],[22,18],[18,17],[15,20],[8,19],[5,17]],shades[1]);
  r(7,10,11,3,shades[2]);r(11,7,8,3,shades[2]);r(5,14,8,2,shades[2]);r(19,11,4,4,shades[2]);
  r(11,8,4,1,shades[3]);r(8,11,3,1,shades[3]);r(16,10,5,1,shades[3]);r(6,15,2,1,shades[3]);
  if(name==='pomar')for(const [x,y] of [[7,14],[11,17],[17,9],[20,14],[18,17]])r(x,y,2,2,'#54415c');
 });
}
farmSprite('pickup',25,17,(c,r,p)=>{
 r(2,13,21,3,'#6c834b');r(4,11,4,4,'#363a36');r(17,11,4,4,'#363a36');
 r(3,6,19,7,'#6b432a');r(4,7,18,5,'#ca7b37');r(13,4,7,7,'#e6aa4b');
 r(14,5,5,3,'#678d88');r(4,6,8,3,'#e4bb67');r(4,7,7,1,'#ab723e');r(20,9,3,2,'#f5d68b');r(2,10,2,2,'#a84942');
});
for(const [name,color] of [['ervas','#94af5b'],['flor','#edb7a6'],['pedra','#a29880'],['folha','#e2ca68']]){
 farmSprite(name,12,10,(c,r)=>{
  r(3,7,7,2,'#6c8d49');
  if(name==='pedra'){r(2,5,8,3,'#6c6958');r(3,4,6,3,color);r(4,4,3,1,'#c4bba0')}
  else{
   r(3,5,1,3,'#517e42');r(5,3,1,5,'#517e42');r(8,4,1,4,'#517e42');
   r(2,4,2,1,color);r(5,2,2,2,color);r(8,3,2,2,color);
  }
 });
}
function drawFarmSprite(im,x,y,w,h){
 if(!im)return;g.drawImage(im,Math.round(x-w/2),Math.round(y-h),Math.max(1,Math.round(w)),Math.max(1,Math.round(h)));
}
const walkingFarmGround=document.createElement('canvas');
const farmLocal={x:185,y:4810,w:622,h:445},farmPx=3;
function bakeFarmTiles(){
 const b=farmLocal,k=farmPx;walkingFarmGround.width=b.w*k;walkingFarmGround.height=b.h*k;
 const c=walkingFarmGround.getContext('2d'),W=walkingFarmGround.width,H=walkingFarmGround.height;
 const r=seedMaker(12499);
 c.fillStyle='#8eb856';c.fillRect(0,0,W,H);
 for(let y=0;y<H;y+=18)for(let x=0;x<W;x+=18){
  const v=r();if(v<.8){c.fillStyle=v<.21?'#86b050':v<.52?'#90ba58':'#94bd59';c.fillRect(x+2,y,14,18);c.fillRect(x,y+3,18,12)}
  for(let i=0;i<3;i++)if(r()>.28){
   const xx=x+2+Math.floor(r()*14),yy=y+2+Math.floor(r()*14);
   c.fillStyle=i%2?'#719c49':'#a1c46a';c.fillRect(xx,yy,1,3);c.fillRect(xx+1,yy+1,1,1);
  }
 }
 // Water and dirt share the same logical pixel grid as the ground tiles.
 const stream=[[267,4820],[289,4884],[317,4940],[359,4986],[388,5021],[390,5078],[382,5111],[391,5150],[369,5200],[398,5240]];
 const waters=stream.map(([x,y])=>[(x-b.x)*k,(y-b.y)*k]);
 c.lineCap='round';
 path(c,waters,'#719d57',40);path(c,waters,'#bea263',32);path(c,waters,'#447d7d',27);path(c,waters,'#5e9f96',21);
 for(let i=1;i<waters.length;i++){const [x,y]=waters[i-1],[xx,yy]=waters[i],len=Math.hypot(xx-x,yy-y);for(let j=7;j<len-4;j+=13+r()*14){
   const x1=Math.round(x+(xx-x)*j/len),y1=Math.round(y+(yy-y)*j/len);
   c.fillStyle='#87bbae';c.fillRect(x1-3,y1,7,1);c.fillRect(x1+1,y1+2,5,1);
 }}
 const paths=lanes.concat([[[632,5036],[632,5047]],[[662,5037],[662,5048]],[[618,5056],[618,5043]],[[725,5034],[725,5041]],[[398,5149],[398,5162]]]);
 const mask=document.createElement('canvas');mask.width=W;mask.height=H;const d=mask.getContext('2d');
 d.strokeStyle='#fff';d.lineJoin='round';d.lineCap='round';
 for(const [i,road] of paths.entries()){
  d.lineWidth=(i<lanes.length?8.4:4)*k;
  d.beginPath();road.forEach(([x,y],j)=>{d[j?'lineTo':'moveTo']((x-b.x)*k,(y-b.y)*k)});d.stroke();
 }
 const a=d.getImageData(0,0,W,H).data;
 const filled=(x,y)=>x>=0&&x<W&&y>=0&&y<H&&a[(y*W+x)*4+3]>135;
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){
  if(!filled(x,y))continue;
  const edge=!filled(x-2,y)||!filled(x+2,y)||!filled(x,y-2)||!filled(x,y+2);
  const noise=(Math.imul(x+15,181)^Math.imul(y+7,233))&111;
  c.fillStyle=edge?(noise<36?'#ac8951':'#bf985a'):noise<6?'#dbad6d':noise>102?'#edc27f':'#e5b575';c.fillRect(x,y,1,1);
 }
}
bakeFarmTiles();
const farmDecor=[];
{
 const rand=seedMaker(7139),coords=[
  [609,5026,'verde',6.6],[650,5017,'ipe',6.2],[673,5029,'pomar',6.1],[649,5059,'ipe',6.8],[601,5058,'verde',6.4],[635,5065,'pomar',5.8],[621,5020,'ipe',6.4],[694,5046,'verde',7.2],
  [601,5032,'pomar',4.8],[608,5036,'verde',5.6],[672,5059,'verde',6.4],[666,5061,'ipe',5.2],[626,5057,'pomar',4.6]
 ];
 for(const [x,y,skin,w] of coords)farmDecor.push({x,y,skin,w,type:'plant'});
 for(let i=0;i<75;i++){
  const x=597+rand()*100,y=5017+rand()*58;
  if(fieldBeds.some(b=>Math.hypot(b.x-x,b.y-y)<3)||farmscape.some(b=>Math.hypot(b.x-x,b.y-y)<b.w*.4)||Math.abs(y-(5047+(x-638)*.14))<5)continue;
  const skin=['ervas','flor','pedra','folha'][Math.floor(rand()*4)];farmDecor.push({x,y,skin,w:1+rand()*1.1,type:'plant'});
 }
}
function farmHouse(o){
 return ({casa:'casa', armazem:'armazem',moinho:'moinho',cafe:'armazem',mercado:'feira','casa-rosa':'feira',cooperativa:'moinho'})[o.skin]||'rancho';
}
function paintFarmView(W,H,k){
 const X=x=>W/2+(x-person.x)*k,Y=y=>H*.53+(y-person.y)*k;
 const b=farmLocal;g.imageSmoothingEnabled=false;
 g.drawImage(walkingFarmGround,Math.round(X(b.x)),Math.round(Y(b.y)),Math.round(b.w*k),Math.round(b.h*k));
 const visible=(x,y)=>X(x)>-k*16&&X(x)<W+k*16&&Y(y)>-k*8&&Y(y)<H+k*18;
 const rect=(x,y,w,h,col)=>{g.fillStyle=col;g.fillRect(Math.round(x),Math.round(y),Math.max(1,Math.round(w)),Math.max(1,Math.round(h)))};
 const shadow=(x,y,w,color='#637543')=>rect(x-w/2,y-k*.28,w,k*.4,color);
 const selected=nearbyBed();
 for(const o of fieldBeds)if(visible(o.x,o.y)){
  const x=X(o.x),y=Y(o.y),tilled=life.tilled[o.id],bed=life.beds[o.id],d=k*1.93;
  rect(x-d,y-d,d*2,d*2,tilled?'#805035':'#8a633b');rect(x-d+2,y-d+2,d*2-4,d*2-4,bed?.wet?'#925936':tilled?'#bc8250':'#c7955c');
  for(let i=0;i<4;i++){
   const line=y-d+3+i*d*.46;rect(x-d+3,line,d*2-6,k*.19,tilled?'#a46b46':'#ad7e4a');
   if(i%2)rect(x-d+5,line+2,k*.9,1,'#d8aa71')
  }
  if(o===selected){g.strokeStyle='#fff0a2';g.lineWidth=1.5;g.strokeRect(Math.round(x-d-1),Math.round(y-d-1),Math.round(d*2+2),Math.round(d*2+2))}
 }
 const fence=(x,y,length)=>{const a=X(x),bb=Y(y),d=k*1.85;rect(a,bb-k*.35,length*d,k*.2,'#785438');rect(a,bb-k*.85,length*d,k*.23,'#b6854f');for(let i=0;i<=length;i++){rect(a+i*d,bb-k*1.13,k*.23,k*1.2,'#865936');rect(a+i*d,bb-k*1.14,k*.23,k*.17,'#ddb06a')}};
 for(const [x,y,n] of [[631,5023,8],[610,5058,7],[654,5053,5]])if(visible(x,y))fence(x,y,n);
 const objects=[...farmscape,...farmDecor,...lifeFigures(clock),{...truck,type:'pickup',w:5.6},
  {...person,type:'tata'},].filter(o=>visible(o.x,o.y)).sort((a,b)=>a.y-b.y);
 for(const o of objects){
  const x=X(o.x),y=Y(o.y),w=k*(o.w||3);
  if(o.type==='tata'){paintTata(x,y,k*1.25);continue}
  if(o.type==='pickup'){drawFarmSprite(farmTileSet.pickup,x,y,w,w*.68);continue}
  if(o.type==='house'){const ww=w*.93;shadow(x,y,ww*.8);drawFarmSprite(farmTileSet[farmHouse(o)],x,y,ww,ww*.84);continue}
  if(o.skin==='ipe'||o.skin==='fruta'||o.type==='plant'||o.skin==='mercado'){
   const i=farmTileSet[o.skin==='fruta'?'pomar':o.skin==='mercado'?'feira':o.skin];drawFarmSprite(i,x,y,w,w*i.height/i.width);continue;
  }
  if(o.type==='walker'||o.type==='customer'){drawFarmSprite(fairPictures[o.type==='walker'?'rita-world':'aurora-world'],x,y,w,w*1.15);continue}
  if(o.skin||o.fairArt){
   let i=fairPictures[o.skin||o.fairArt];
   if(!i&&o.skin==='galinheiro')i=farmTileSet.rancho;
   if(!i)continue;
   const sw=k*(o.social?Math.max(o.w,2.15):o.w);
   drawFarmSprite(i,x,y,sw,sw*i.height/i.width);
   if(o.social&&Math.hypot(o.x-person.x,o.y-person.y)<9){g.font='bold 8px monospace';g.textAlign='center';g.strokeStyle='#3e4934';g.lineWidth=2.5;g.strokeText(o.social,x,y-sw*i.height/i.width-3);g.fillStyle='#fff0b5';g.fillText(o.social,x,y-sw*i.height/i.width-3)}
  }
 }
 if(rainyLife()||lifePeriod()===2){
  g.fillStyle=rainyLife()?'#23436226':'#4b315120';g.fillRect(0,0,W,H);
  if(rainyLife())for(let i=0;i<42;i++){const x=(i*67+clock*23)%W,y=(i*53+clock*190)%H;path(g,[[x,y],[x-2,y+7]],'#b3d3df82',1)}
 }
 if(visible(depot.x,depot.y)&&depot!==places.horta)pin(X(depot.x),Y(depot.y)-4,8);
}

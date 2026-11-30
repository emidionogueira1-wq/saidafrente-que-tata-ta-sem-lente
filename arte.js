// Original street art is cut into six transparent sprites at build time.
const streetArt = {};
for (const name of ['padaria','cinema','sobrado','oficina','ipe','onibus']) {
  const img = new Image();
  img.src = 'arte/' + name + '.png';
  streetArt[name] = img;
}
function ambient(clock) {
  const t = clock % 64;
  return [
    {x:935,y:4760+t*7,type:'bus',h:3.6,w:3.6},
    {x:951,y:4953,type:'customer',h:1.75,w:.78},
    {x:929,y:4918+Math.abs(20-clock*.9%40),type:'walker',h:1.7,w:.75}
  ].concat(fairObjects(),isLife()?lifeFigures(clock):[]);
}
function drawSprite(ctx,o,x,y,w,h){
  if(o.skin){paintLifeObject(ctx,o,x,y,w,h);if(o.social&&!driving&&Math.abs(x-ctx.canvas.width/2)<130&&Math.abs(y-ctx.canvas.height/2)<95){ctx.save();ctx.font='bold 10px system-ui';ctx.textAlign='center';ctx.lineWidth=3;ctx.strokeStyle='#263739';ctx.fillStyle='#fff1cb';ctx.strokeText(o.social,x,y-h-4);ctx.fillText(o.social,x,y-h-4);ctx.restore()}return true}
  if(o.fairArt){drawFairSprite(ctx,o,x,y,w,h);return true}
  if(o.type==='customer'||o.type==='walker'){
    ctx.save();ctx.translate(x,y);ctx.scale(w,h);
    ctx.fillStyle='#413f43';ctx.fillRect(-.29,-.43,.22,.43);ctx.fillRect(.08,-.43,.22,.43);
    ctx.fillStyle=o.type==='walker'?'#368a92':'#e9bd72';ctx.fillRect(-.44,-.76,.88,.42);
    ctx.fillStyle='#9d624b';ctx.fillRect(-.21,-.95,.42,.24);ctx.fillStyle='#492f35';ctx.fillRect(-.26,-1,.52,.1);ctx.restore();return true
  }
  let name=o.type==='bakery'?'padaria':o.type==='bus'?'onibus':o.type==='tree'?'ipe':o.type==='tower'?(Math.round(o.x)%3?'oficina':'cinema'):'sobrado';
  const img=streetArt[name];if(!img.complete||!img.naturalWidth)return false;
  const height=o.type==='tree'?h:o.type==='tower'?Math.min(h,1.55*w):o.type==='house'?Math.max(.8*w,h):h;
  const width=o.type==='tree'?Math.max(w,height*.73):Math.max(w,height*img.width/img.height*.82);
  ctx.save();ctx.fillStyle='#35364144';ctx.beginPath();ctx.ellipse(x-width*.12,y,width*.54,Math.max(.4,height*.04),0,0,Math.PI*2);ctx.fill();
  ctx.drawImage(img,x-width/2,y-height,width,height);ctx.restore();return true
}
function pin(x,y,size){
  g.fillStyle='#f8c164';g.strokeStyle='#382f32';g.lineWidth=1;g.beginPath();g.moveTo(x,y);g.lineTo(x-size*.6,y-size*.64);g.lineTo(x,y-size*1.28);g.lineTo(x+size*.6,y-size*.64);g.closePath();g.fill();g.stroke();
  stamp(x,y-size*.4,'!', '#363238',size*.8)
}
function drawBeacon(W,H,horizon,f,cs,sn){
  if(!isLife()&&!fairActive()&&state==='done')return;let dx=depot.x-truck.x,dy=depot.y-truck.y,z=dx*cs+dy*sn;
  if(z>2&&z<250){let x=W/2+(-dx*sn+dy*cs)*f/z;let y=horizon-1.9*f/z;pin(x,y,Math.min(22,Math.max(9,150/z)))}
}
function dashboard(W,H,speed){
  const y=H*.845,base=H-y;let grad=g.createLinearGradient(0,y,0,H);grad.addColorStop(0,'#394246');grad.addColorStop(.2,'#222f36');grad.addColorStop(1,'#182225');g.fillStyle=grad;g.fillRect(W*.45,y,W*.55,base);
  g.fillStyle='#172227';g.fillRect(W*.46,y+base*.08,W*.28,base*.79);
  function dial(cx,cy,r,value,cap){
    g.fillStyle='#d7c4a0';g.beginPath();g.arc(cx,cy,r,0,7);g.fill();g.fillStyle='#242e31';g.beginPath();g.arc(cx,cy,r*.91,0,7);g.fill();
    for(let i=0;i<=10;i++){let a=2.45+i*.446;path(g,[[cx+r*.66*Math.cos(a),cy+r*.66*Math.sin(a)],[cx+r*.83*Math.cos(a),cy+r*.83*Math.sin(a)]],i>8?'#db8254':'#e3d3a4',1)}
    let a=2.45+4.46*Math.min(1,value/cap);path(g,[[cx,cy],[cx+r*.64*Math.cos(a),cy+r*.64*Math.sin(a)]],'#ffae62',1.6)
  }
  dial(W*.50,y+base*.45,base*.32,Math.abs(speed)*3.6,140);
  stamp(W*.63,y+base*.57,Math.round(Math.abs(speed)*3.6)+' km/h','#ffde9a',Math.max(10,base*.23));
  for(let i=0;i<6;i++)path(g,[[W*.79,y+base*(.17+i*.075)],[W*.92,y+base*(.17+i*.075)]],'#152426',2)
}
function streetMap(W,H){
  const scale=walkingScale();
  if(isLife()&&person.x>195&&person.x<790&&person.y>4820&&person.y<5240){paintFarmView(W,H,scale);return}
  const X=x=>W/2+(x-person.x)*scale,Y=y=>H/2+(y-person.y)*scale;
  // The regional atlas uses 4 m texels. Draw the nearby paving at walking scale.
  for(const [tx,ty] of towns){
    if(Math.abs(tx-person.x)>400||Math.abs(ty-person.y)>400)continue;
    for(let i=-2;i<2;i++)for(let j=-2;j<2;j++){
      const x=X(tx+i*85+8),y=Y(ty+j*85+8),span=69*scale;
      g.fillStyle='#b8a885';g.fillRect(x,y,span,span);g.fillStyle='#929667';g.fillRect(x+3*scale,y+3*scale,span-6*scale,span-6*scale);
      for(let n=0;n<69;n+=3){g.fillStyle='#a49a80';g.fillRect(x+n*scale,y,1,2.4*scale);g.fillRect(x,y+n*scale,2.4*scale,1)}
    }
    for(let i=-2;i<=2;i++){
      const x=X(tx+i*85),y=Y(ty+i*85);
      g.fillStyle='#55565a';g.fillRect(x-7*scale,Y(ty-226),14*scale,452*scale);g.fillRect(X(tx-226),y-7*scale,452*scale,14*scale);
    }
    for(let i=-2;i<=2;i++)for(let n=-202;n<210;n+=10){
      if(Math.abs(n-85*Math.round(n/85))<10)continue;g.fillStyle='#d9c797';
      g.fillRect(X(tx+i*85),Y(ty+n),1,3*scale);g.fillRect(X(tx+n),Y(ty+i*85),3*scale,1)
    }
  }
  paintEstateGround(X,Y,scale);if(isLife())paintLifeDetails(X,Y,scale);
  if(fairActive())paintPlot(X,Y,scale);
  let near=[...sprites,...ambient(last/1000)].filter(o=>Math.abs(X(o.x)-W/2)<W/2+50&&Math.abs(Y(o.y)-H/2)<H/2+50).sort((a,b)=>a.y-b.y);
  for(let o of near){
    let w=o.w*scale;
    if(!['house','tower','bakery'].includes(o.type)){drawSprite(g,o,X(o.x),Y(o.y),w,o.h*scale*.78);continue}
    if(o.skin||isLife()){const im=o.skin?lifeArtFor(o.skin):streetArt[buildingModel(o).name];paintWorldArt(g,im,X(o.x),Y(o.y),w*1.2,w*1.2*(im?.height||1)/(im?.width||1));continue}
    const model=buildingModel(o),corners=model.verts.map(q=>[X(q.x),Y(q.y)]),rise=Math.min(w*.6,model.h*scale*.5);
    const roof=corners.map(([x,y])=>[x+rise*.18,y-rise]);const frontWall=corners.map((q,i)=>[q,corners[(i+1)%4],roof[(i+1)%4],roof[i]]);
    for(let i=0;i<4;i++){const wall=frontWall[i],xs=wall.map(q=>q[0]),ys=wall.map(q=>q[1]);g.save();g.beginPath();for(let q of wall)g.lineTo(...q);g.closePath();g.clip();g.fillStyle='#a77b69';g.fill();let im=streetArt[model.name+(i===0?'-frente':'-lateral')];if(im.complete&&im.naturalWidth)g.drawImage(im,0,im.height*.4,im.width,im.height*.6,Math.min(...xs),Math.min(...ys),Math.max(...xs)-Math.min(...xs),Math.max(...ys)-Math.min(...ys));g.restore()}
    poly(g,roof,model.name==='oficina'?'#516469':'#af6951');
    const mid=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2],ridgeA=mid(roof[0],roof[3]),ridgeB=mid(roof[1],roof[2]);
    poly(g,[roof[0],roof[1],ridgeB,ridgeA],model.name==='oficina'?'#728488':'#c5855b');
    path(g,[ridgeA,ridgeB],'#e0aa79',1.5);
    let vent=mid(ridgeA,ridgeB);g.fillStyle='#684e48';g.fillRect(vent[0],vent[1]-3,3,4);g.fillStyle='#c4a38a';g.fillRect(vent[0]-.5,vent[1]-4,4,1.5);
    for(let k=.06;k<1;k+=.09){let point=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];path(g,[point(roof[0],roof[1],k),point(roof[3],roof[2],k)],'#d29164',1)}
  }
  let xx=X(truck.x),yy=Y(truck.y);if(isLife()){paintWorldArt(g,farmArtwork.caminhao,xx,yy+scale*.7,scale*5.6,scale*3.8)}else{g.save();g.translate(xx,yy);g.scale(scale/3.2,scale/3.2);g.rotate(truck.a+Math.PI/2);g.fillStyle='#302d31';g.fillRect(-4,-7,8,16);g.fillStyle='#e9a34b';g.fillRect(-3,-7,6,5);g.fillStyle='#43727c';g.fillRect(-2,-6,4,2);g.fillStyle='#ab7047';g.fillRect(-3,-1,6,9);
  if(fairActive()&&campaign.step==='feira'){g.fillStyle='#e5c384';for(let i=0;i<4;i++)g.fillRect(-2+i%2*2.2,Math.floor(i/2)*3,1.9,2.8)}
  g.restore()}
  if(isLife())paintTata(W/2,H/2,scale);else if(!onTractor()){g.save();g.translate(W/2,H/2);g.scale(Math.max(1,scale/4),Math.max(1,scale/4));const px=0,py=0;g.fillStyle='#263e44';g.fillRect(px-2,py,4,4);g.fillStyle='#e86d55';g.fillRect(px-3,py-4,6,5);g.fillStyle='#c48863';g.fillRect(px-2,py-7,4,4);g.fillStyle='#efb957';g.fillRect(px-3,py-8,7,2);g.restore()}
  if(isLife()&&(rainyLife()||lifePeriod()===2)){
    g.fillStyle=rainyLife()?'#27435323':'#4c2c5140';g.fillRect(0,0,W,H);
    if(rainyLife())for(let i=0;i<42;i++){const x=(i*67+clock*23)%W,y=(i*53+clock*190)%H;path(g,[[x,y],[x-2,y+7]],'#b3d3df91',1)}
  }
  if((isLife()||fairActive()||state!=='done')&&Math.abs(X(depot.x)-W/2)<W/2)pin(X(depot.x),Y(depot.y)-5,10)
}

const architecture=['padaria','cinema','sobrado','oficina'];
for(const name of architecture)for(const side of ['frente','lateral']){
 const key=name+'-'+side,im=new Image();im.src='arte/'+key+'.png';streetArt[key]=im
}
function buildingModel(o){
 if(o.model)return o.model;
 const port=o.x>3000,serra=o.y<1800;
 const name=o.brand?o.brand:o.type==='bakery'?'padaria':o.type==='tower'?((Math.round(o.x)%3===0&&!port)?'cinema':'oficina'):(port&&Math.round(o.x)%2?'oficina':serra&&Math.round(o.y)%2?'padaria':'sobrado');
 const town=towns.reduce((a,b)=>Math.hypot(o.x-a[0],o.y-a[1])<Math.hypot(o.x-b[0],o.y-b[1])?a:b);
 const dx=o.x-town[0]-85*Math.round((o.x-town[0])/85),dy=o.y-town[1]-85*Math.round((o.y-town[1])/85);
 const fx=o.type==='bakery'?-1:Math.abs(dx)<Math.abs(dy)?-Math.sign(dx||1):0,fy=fx===0?-Math.sign(dy||1):0;
 const half=o.w*.47,depth=o.w*.39,h=o.type==='tower'?Math.min(o.h,1.4*o.w):o.h;
 const corner=(u,v)=>({x:o.x+u*fy+v*fx,y:o.y-u*fx+v*fy});
 return o.model={name,h,verts:[corner(-half,depth),corner(half,depth),corner(half,-depth),corner(-half,-depth)]}
}
function drawBuilding(o,W,horizon,f,cs,sn){
 const model=buildingModel(o),hs=model.h,eye=2.5,P=model.verts.map(q=>{
   let dx=q.x-truck.x,dy=q.y-truck.y;return {z:dx*cs+dy*sn,x:-dx*sn+dy*cs}
 });
 const toScreen=(q,y)=>[W/2+f*q.x/q.z,horizon+(eye-y)*f/q.z];
 for(let i=0;i<4;i++){
  const j=(i+1)%4,a=P[i],b=P[j],va=model.verts[i],vb=model.verts[j],vx=vb.x-va.x,vy=vb.y-va.y;
  if((truck.x-(va.x+vb.x)/2)*(-(vb.y-va.y))+(truck.y-(va.y+vb.y)/2)*vx<=0)continue;
  if(Math.max(a.z,b.z)<.18)continue;
  const img=streetArt[model.name+(i===0?'-frente':'-lateral')];
  if(!img.complete||!img.naturalWidth)continue;
  let t0=0,t1=1;if(a.z<.18)t0=(.18-a.z)/(b.z-a.z);if(b.z<.18)t1=(.18-a.z)/(b.z-a.z);
  const mix=t=>({x:a.x+t*(b.x-a.x),z:a.z+t*(b.z-a.z)});
  let A=mix(t0),B=mix(t1),sx=toScreen(A,0)[0],ex=toScreen(B,0)[0];
  if(Math.abs(ex-sx)<.2)continue;
  let start=Math.max(0,Math.floor(Math.min(sx,ex))),end=Math.min(W,Math.ceil(Math.max(sx,ex)));
  for(let x=start;x<end;){const step=Math.min(2,end-x),alpha=Math.max(0,Math.min(1,(x+step/2-sx)/(ex-sx))),invZ=(1-alpha)/A.z+alpha/B.z;
   const u=((1-alpha)*t0/A.z+alpha*t1/B.z)/invZ,texX=Math.max(0,Math.min(img.width-1,Math.floor(u*img.width)));
   g.drawImage(img,texX,0,1,img.height,x,horizon+(eye-hs)*f*invZ,step,hs*f*invZ+.5);x+=step
  }
 }
}

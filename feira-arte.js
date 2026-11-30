// Original pixel characters and machinery. The tiled kiosk uses the shared Vale artwork.
const fairPictures={};
function pixelPicture(id,w,h,draw){
  const c=document.createElement('canvas');c.width=w;c.height=h;
  const ctx=c.getContext('2d'),rect=(x,y,w,h,col)=>{ctx.fillStyle=col;ctx.fillRect(x,y,w,h)};
  const shape=(pts,col)=>poly(ctx,pts,col);
  draw(ctx,rect,shape);fairPictures[id]=c;return c
}
const neighbors={
  rita:{name:'Rita',role:'Cooperativa',skin:'#ad7154',light:'#d69871',hair:'#403333',cloth:'#277877',bright:'#67afa0',scarf:'#e8ad50'},
  ze:{name:'Zé',role:'Oficina',skin:'#946345',light:'#c79569',hair:'#6d5c52',cloth:'#466474',bright:'#779397',scarf:'#d88440'},
  aurora:{name:'Aurora',role:'Feira',skin:'#a45e47',light:'#d68c66',hair:'#472e37',cloth:'#93435b',bright:'#c86e77',scarf:'#f1cd85'}
};
for(const [id,n] of Object.entries(neighbors)){
  pixelPicture(id,36,46,(ctx,r,p)=>{
    // Silhouettes differ by hair, workwear and head covering.
    p([[3,46],[5,33],[12,28],[23,27],[31,31],[35,46]],'#283c41');
    p([[4,46],[7,33],[13,30],[22,29],[29,32],[33,46]],n.cloth);
    p([[8,33],[12,31],[13,44],[7,44]],n.bright);r(15,27,7,7,n.skin);
    p([[11,11],[22,8],[28,14],[27,24],[22,29],[16,29],[11,24],[9,19]],n.skin);
    p([[13,13],[24,12],[25,20],[22,24],[17,25],[14,22]],n.light);
    r(11,15,4,2,n.hair);r(21,15,4,2,n.hair);r(14,18,2,2,'#372f33');r(22,18,2,2,'#372f33');
    r(18,21,3,2,n.skin);r(18,25,5,1,'#693f3d');
    if(id==='rita'){
      p([[6,18],[6,9],[10,4],[21,3],[27,7],[29,15],[26,16],[24,11],[13,13],[11,20]],n.hair);
      p([[6,12],[9,6],[22,5],[28,9],[27,11],[22,8],[10,10]],'#e2a548');
      r(6,17,5,7,n.hair);r(4,22,5,6,'#533b37');r(9,21,2,3,'#ffcf62');
      p([[12,30],[17,32],[23,29],[22,34],[17,35],[15,40]],n.scarf);r(23,38,6,4,'#205456');
    }else if(id==='ze'){
      p([[7,14],[8,8],[12,4],[22,4],[26,8],[25,11],[31,12],[31,14]],'#354a50');
      r(10,8,14,2,'#697b77');r(8,12,20,2,'#be914f');r(10,19,3,6,n.hair);
      r(16,23,9,2,'#594744');r(14,28,9,2,n.hair);r(11,31,3,15,n.scarf);r(24,31,3,15,n.scarf);r(13,37,12,9,'#425a60');r(16,39,7,1,n.bright);
    }else{
      p([[6,17],[5,9],[8,4],[14,3],[20,4],[25,3],[29,7],[27,13],[23,11],[13,12],[10,18]],'#f2dcb4');
      r(10,6,3,5,'#c59d88');r(22,5,2,4,'#d9b298');r(8,14,4,7,n.hair);r(25,12,3,7,n.hair);
      r(10,20,2,3,'#ffcc65');r(26,20,2,3,'#ffcc65');p([[11,31],[14,31],[16,36],[22,36],[24,31],[27,32],[26,46],[12,46]],'#edce9c');
      r(15,39,8,4,'#d6aa81')
    }
    r(5,43,2,3,n.bright)
  });
  pixelPicture(id+'-world',20,34,(c,r)=>{
    r(5,23,4,11,'#353a42');r(11,23,4,10,'#414351');r(4,31,5,3,'#453730');r(11,31,6,3,'#453730');
    c.drawImage(fairPictures[id],2,2,32,43,0,0,20,26)
  })
}
pixelPicture('tractor',46,56,(c,r,p)=>{
  const tire=(x,y,w,h)=>{r(x+1,y,w-2,h,'#252c31');r(x,y+2,w,h-4,'#393b3c');for(let j=2;j<h-2;j+=4){r(x,y+j,w-2,1,'#68635b');r(x+2,y+j+1,w-2,1,'#55524e')}};
  tire(5,6,8,13);tire(32,6,8,13);tire(2,28,12,20);tire(32,28,12,20);
  p([[13,4],[28,3],[31,8],[30,29],[13,30]],'#525a42');
  r(15,5,13,18,'#ac6a37');r(16,6,10,15,'#db9950');r(16,6,3,14,'#efbf70');
  for(let i=0;i<4;i++)r(18,8+i*2,8,1,'#97603b');
  r(11,5,4,4,'#f8d997');r(28,5,4,4,'#f8d997');r(28,10,3,12,'#34373c');r(28,9,4,2,'#aaa19a');
  r(11,21,22,16,'#345e63');r(13,23,17,9,'#6a9190');r(15,25,13,3,'#aac4b3');
  p([[8,22],[11,17],[32,17],[36,21],[35,25],[8,25]],'#255c61');r(12,18,19,3,'#4a9090');r(9,23,25,1,'#b1b7a0');
  r(9,32,6,10,'#b5783f');r(30,32,6,10,'#b5783f');r(16,33,13,8,'#865539');r(20,39,5,11,'#70665b');
  p([[6,49],[21,43],[25,43],[39,49],[37,51],[23,47],[7,52]],'#8c4337');r(4,48,37,4,'#bb6647');for(let i=5;i<41;i+=5){r(i,51,2,4,'#b8a48a');r(i+1,54,2,1,'#6d6a64')}
});
pixelPicture('barrier',48,23,(c,r,p)=>{
  r(4,1,3,20,'#735537');r(40,1,3,20,'#735537');r(1,20,9,3,'#554536');r(37,20,9,3,'#554536');
  r(2,4,44,8,'#ead199');for(let i=4;i<42;i+=10)p([[i,4],[i+6,4],[i+1,12],[i-4,12]],'#b9523e');r(3,13,42,2,'#765b43')
});
pixelPicture('booth',48,37,(c,r,p)=>{
  r(5,12,2,23,'#714c3a');r(40,12,2,23,'#674937');r(6,24,36,11,'#927050');r(8,26,31,2,'#d79b60');
  for(let i=0;i<6;i++){p([[7+i*6,2],[13+i*6,2],[12+i*7,13],[5+i*7,13]],i%2?'#ce6c5b':'#f5d38e');r(5+i*7,13,7,3,i%2?'#a7524b':'#deb17a')}
  for(let i=0;i<8;i++){r(8+i*4,22-i%3,4,3,['#dfaa46','#729346','#d27d4e'][i%3]);r(9+i*4,21-i%3,2,1,'#cbbb6f')}
  r(4,24,39,2,'#ecc285');r(6,34,36,2,'#5e4438')
});
const kioskImage=new Image();kioskImage.src='arte/quiosque.webp';fairPictures.kiosk=kioskImage;
function drawFairSprite(ctx,o,x,y,w,h){
  const img=fairPictures[o.fairArt];if(!img||img.complete===false||!img.width)return;
  ctx.save();ctx.imageSmoothingEnabled=false;
  ctx.fillStyle='#29333850';ctx.beginPath();ctx.ellipse(x,y,Math.abs(w)*.49,Math.max(.5,h*.08),0,0,7);ctx.fill();
  if(o.fairArt==='tractor'&&!driving){ctx.translate(x,y);ctx.rotate(plotTractor.angle+Math.PI/2);const lift=campaign.tool?0:h*.12;
    ctx.drawImage(img,0,0,46,44,-w/2,-h*.54,w,h*44/56);
    ctx.drawImage(img,0,44,46,12,-w/2,h*(44/56-.54)-lift,w,h*12/56)}
  else ctx.drawImage(img,x-w/2,y-h,w,h);ctx.restore()
}
function paintPlot(X,Y,k){
  if(Math.abs(person.x-935)>200||Math.abs(person.y-4952)>160)return;
  g.fillStyle='#b9a080';g.fillRect(X(986),Y(4932),32*k,17*k);
  for(let j=0;j<8;j++)for(let i=0;i<11;i++){
    g.fillStyle=(i+j)%3?'#c1ac88':'#ccb397';g.fillRect(X(986.4+i*2.8+(j%2)*.7),Y(4932.4+j*2),2.5*k,1.7*k)
  }
  for(let i=0;i<12;i++){
    const x=X(913),y=Y(4929+i*2);g.fillStyle='#736047';g.fillRect(x-2,y,2,k*1.8);
    g.fillStyle='#c5a57a';g.fillRect(x-3,y-2,2,4)
  }
  g.fillStyle='#8e6848';g.fillRect(X(913),Y(4928),20*k,24*k);
  for(const [i,x] of rowXs.entries()){
    g.fillStyle='#684835';g.fillRect(X(x-1.5),Y(4930),3*k,20*k);
    for(let j=0;j<rowYs.length;j++){
      const xx=X(x),yy=Y(rowYs[j]),cut=campaign.cut.includes(i*rowYs.length+j);
      for(let n=0;n<4;n++){let dx=(n%2?.57:-.57)*k,dy=(n-1)*.52*k;
        path(g,[[xx+dx,yy+dy],[xx+dx-1,yy+dy-(cut?.55:1.8)*k]],cut?'#c1945b':'#799147',1.8);
        if(!cut){path(g,[[xx+dx-2,yy+dy-k],[xx+dx,yy+dy-2.4*k]],'#e8be60',2);g.fillStyle='#efd987';g.fillRect(xx+dx-1,yy+dy-2.4*k,Math.max(1,k*.33),Math.max(2,k*.65))}
      }
    }
  }
  const bx=X(972),by=Y(4949);g.fillStyle='#795b48';g.fillRect(bx,by,11*k,12*k);
  for(let i=0;i<9;i++){g.fillStyle=i%2?'#afa183':'#93795c';g.fillRect(bx+(i*7%10)*k,by+(i*5%11)*k,3*k,k*.6)}
  if(campaign.bridge){for(let i=0;i<7;i++){g.fillStyle=i%2?'#b68655':'#c29763';g.fillRect(bx+i*k*1.5,by,k*1.25,12*k)}}
}
pixelPicture('corn',24,24,(c,r,p)=>{
  for(let i=0;i<4;i++){const x=3+i*5,h=i%2?4:0;r(x,5+h,2,19-h,'#536e40');
    p([[x,19],[x-3,12],[x+2,16],[x+4,9],[x+3,17]],'#858b45');
    r(x,2+h,2,7,'#e3b45d');r(x-1,4+h,1,4,'#f2d68a')}
});
pixelPicture('tractor-side',54,34,(c,r,p)=>{
  const tire=(x,y,s)=>{p([[x+2,y],[x+s-3,y],[x+s,y+3],[x+s,y+s-3],[x+s-3,y+s],[x+2,y+s],[x,y+s-3],[x,y+3]],'#2e3338');r(x+2,y+2,s-3,2,'#5a5a55');r(x+4,y+4,s-7,s-7,'#9c805d');r(x+6,y+6,3,3,'#64564c')};
  r(7,21,38,5,'#504943');p([[9,16],[25,13],[40,15],[44,18],[42,23],[9,23]],'#be8244');r(10,16,16,3,'#efbd69');
  r(9,20,14,2,'#95603a');r(12,10,3,7,'#464643');r(11,9,4,2,'#696663');
  r(26,5,2,14,'#52685f');r(38,6,2,13,'#344749');p([[27,6],[37,7],[37,15],[29,14]],'#84a5a4');
  p([[23,5],[27,2],[39,2],[45,5],[43,7],[24,7]],'#2b6569');r(26,3,12,2,'#679d94');
  r(27,19,18,3,'#d39b58');tire(5,22,10);tire(29,19,14);
  p([[43,22],[52,25],[53,28],[44,26]],'#ac6444');r(48,27,2,5,'#b5a187');r(52,28,2,4,'#968d80')
});
pixelPicture('parts',18,13,(c,r,p)=>{
  r(1,5,16,7,'#97643e');r(1,6,16,1,'#d59c5b');r(3,10,12,1,'#694c37');
  r(5,1,7,6,'#373939');r(7,2,3,3,'#cb964f');r(5,1,7,1,'#77736b')
});
pixelPicture('grain',24,15,(c,r,p)=>{
  for(let i=0;i<3;i++){let x=i*7,y=i%2;p([[x,10+y],[x+1,4+y],[x+4,2+y],[x+7,4+y],[x+8,11+y],[x+6,14],[x+1,14]],'#c79e65');r(x+2,5+y,2,6,'#e0bd7d');r(x+3,2+y,3,1,'#846744')}
});
pixelPicture('flags',124,27,(c,r,p)=>{
  r(1,2,2,25,'#755946');r(121,2,2,25,'#755946');
  const points=[];for(let i=0;i<=12;i++)points.push([2+i*10,2+Math.round(4*Math.sin(i*Math.PI/12))]);
  path(c,points,'#615a4e',1);
  for(let i=0;i<11;i++){let [x,y]=points[i];p([[x+2,y],[x+8,y+1],[x+6,y+6]],['#dfa54d','#c97670','#427d80','#ddcda1'][i%4])}
});

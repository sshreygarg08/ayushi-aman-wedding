'use strict';
window.makeLaces=(layer,bow,drop)=>{
 const ctx=layer.getContext('2d'),pi=Math.PI,{sin,cos}=Math;
 const modest=navigator.deviceMemory<=4||navigator.hardwareConcurrency<=4;
 const lerp=(a,b,x)=>a+(b-a)*x,clamp=x=>Math.max(0,Math.min(x,1));
 function ease(a,b,t){let p=clamp((t-a)/(b-a));return p*p*(3-2*p)}
 let w,h,scale,sz,ringTop,spacing,knotY,loopX,diameter;
 const sheet=(w,h=w)=>{let im=document.createElement('canvas');im.width=w;im.height=h;return im};
 const pearl=sheet(38),sh=pearl.getContext('2d'),bead=sh.createRadialGradient(13,9,1,19,18,17);
 ['#fff','#fff8f1','#edddce','#cdb19e','#aa806f','#f0d9b5'].forEach((s,i)=>bead.addColorStop(i/5,s));
 sh.fillStyle=bead;sh.beginPath();sh.arc(19,18,17,0,pi*2);sh.fill();
 const gild=sheet(144),gold=gild.getContext('2d');
 const circle=(c,x,y,r,fill)=>{c.fillStyle=fill;c.beginPath();c.arc(x,y,r,0,pi*2);c.fill()};
 function metal(angle){
  const g=gold.createLinearGradient(10,angle,126,132-angle);
  ['#713e1c','#edb75f','#fee8ad','#ad631e','#fce39a','#a75e22','#ffda82','#f9f2c6','#956d35'].forEach((s,i)=>g.addColorStop(i/8,s));
  return g;
 }
 gold.shadowOffsetY=6;gold.shadowBlur=8;gold.shadowColor='#53233399';circle(gold,72,70,54,metal(0));gold.shadowColor='transparent';
 circle(gold,72,70,48,'#a76323');
 for(let k=0;k<14;k++){
  const x=72+44*cos(k*pi/7),y=70+44*sin(k*pi/7);
  circle(gold,x,y,13,metal(42));gold.drawImage(pearl,x-11,y-11,22,22);
 }
 circle(gold,72,70,36,metal(117));circle(gold,72,70,30,metal(10));circle(gold,72,70,25,'#592333');
 circle(gold,72,71,22,'#31131e');
 // Keep a soft contact shadow with each piece of cut silk.
 function cut(x,y,W,H,path){
  const tile=sheet(W,H),a=tile.getContext('2d');
  a.scale(1,1);a.translate(-x,-y);a.clip(new Path2D(path));a.drawImage(bow,0,0,982,990);
  const im=sheet(W+88,H+88),c=im.getContext('2d');
  c.shadowColor='#60213e99';c.shadowBlur=21;c.shadowOffsetX=8;c.shadowOffsetY=20;c.drawImage(tile,36,30);
  return [im,x-491-36,y-340-30,W+88,H+88]
 }
 const core=cut(392,226,201,220,'M417 250 Q472 227 555 244 Q617 335 556 429 Q471 459 429 429 Q384 366 417 250Z');
 const pieces=[{
   side:-1,
   loop:cut(0,0,480,551,'M0 0H472L457 246Q400 351 426 393Q303 448 210 529L0 567Z'),
   tail:cut(0,333,480,657,'M0 802L165 561L215 519Q292 453 423 382L473 344L480 990H0Z')
 },{
   side:1,
   loop:cut(515,0,467,558,'M525 0H982V572L774 530Q680 461 550 397L528 242Z'),
   tail:cut(501,330,481,660,'M506 350L550 390Q695 459 782 525L982 806V990H505Z')
 }];
 const jewel=sheet(drop.naturalWidth+62,drop.naturalHeight+63);
 const jc=jewel.getContext('2d');jc.shadowColor='#71301f96';jc.shadowOffsetX=6;jc.shadowOffsetY=15;jc.shadowBlur=12;jc.drawImage(drop,26,18);
 // The colour stops are matched to the highlight and shadow across Dori's satin.
 const satin=sheet(512,120),brush=satin.getContext('2d');
 const ribbonColor=brush.createLinearGradient(0,0,0,120);
 ['#562439','#e6b089','#762e4c','#c6739a','#f0b7cc','#dd9db4','#bd688f','#ab567d','#904163','#6c2947','#cb8e74','#732e53'].forEach((v,i)=>ribbonColor.addColorStop([0,.026,.06,.133,.26,.39,.57,.73,.83,.933,.972,1][i],v));
 brush.fillStyle=ribbonColor;brush.fillRect(0,0,512,120);
 const specular=brush.createLinearGradient(0,0,512,0);
 ['#3c142f7a','#5f193431','#ffccde21','#ffefe638','#5e263013','#4c122a4f','#f79dc22e','#46173a56','#29091775'].forEach((s,n)=>specular.addColorStop(n/8,s));
 brush.fillStyle=specular;brush.fillRect(0,0,512,120);
 brush.fillStyle='#fff1c8a1';for(let x=0;x<512;x+=14){brush.fillRect(x,6,6,2.3);brush.fillRect(x,112,6,2.3)}
 function resize(){
  let host=layer.parentElement.parentElement;
  let width=host.clientWidth,height=host.clientHeight;
  const d=Math.min(modest?1.66:2.25,devicePixelRatio||1,1820/height);
  w=1000;h=height/width*1000;sz=Math.min(1,h*.000505);
  layer.width=Math.round(width*d);layer.height=Math.round(height*d);
  scale=layer.width/w;ctx.setTransform(scale,0,0,scale,0,0);
  ringTop=.379*h;spacing=.0715*h;loopX=128*sz;diameter=66*sz;knotY=.573*h
 }
 function ring(s,n,p=0){
  const u=ringTop+n*spacing;const y=u/h;
  return [500+s*(loopX+18*(1-n)*sz),u+h*.042*p*Math.pow(1-2*(loopX+18*(1-n)*sz)/1000,3)*Math.exp(-13*(y-.55)**2)*sin(y*pi)];
 }
 function rosettes(c,p=0){
  for(let d of [-1,1])for(let n=0;n<3;n++){
   const [x,y]=ring(d,n,p);
   c.drawImage(gild,x-diameter/2,y-diameter/2,diameter,diameter);
  }
 }
 function embroidered(image){
  const out=sheet(image.naturalWidth,image.naturalHeight),c=out.getContext('2d');
  c.drawImage(image,0,0);c.scale(out.width/w,out.height/h);rosettes(c);
  return out
 }
 function string(A,B,sag,r,shift){
   let x=A[0],y=A[1],dx=B[0]-x,dy=B[1]-y;
   ctx.strokeStyle='#ad7048';ctx.lineWidth=2.5;ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(x+dx*.5,y+dy*.5+2*sag,x+dx,y+dy);ctx.stroke();
   let i=0;
   for(let u=0;u<1;){
     const X=x+dx*u,Y=y+dy*u+4*u*(1-u)*sag,rad=r*(i%7===shift?1.19:1);
     ctx.drawImage(pearl,X-rad,Y-rad,2*rad,2*rad);
     u+=1.91*rad/Math.max(1,Math.hypot(dx,dy+4*sag*(1-2*u)));if(++i>85)break
   }
 }
 // Each segment has a free end, a pressed satin edge and a separate highlight at the turn.
 function ribbon(A,B,width,sag,pinch=0,twist=0){
  const [x,y]=A,dx=B[0]-x,dy=B[1]-y,length=Math.hypot(dx,dy);
  if(length<.5)return;
  const n=modest?12:17;
  const path=[[],[]];let tilt=0;
  for(let k=0;k<=n;k++){
    const p=k/n,a=sin(pi*p);
    const X=x+dx*p+twist*a,Y=y+dy*p+4*p*(1-p)*sag;
    const distX=dx+twist*pi*cos(pi*p),distY=dy+4*sag*(1-2*p);
    tilt=Math.atan2(distY,distX);
    const r=width*.5*(.58+.45*Math.pow(a,.6))*(1-pinch*(1-p));
    const vx=-sin(tilt)*r,vy=cos(tilt)*r;
    path[0].push([X+vx,Y+vy]);path[1].push([X-vx,Y-vy])
  }
  for(let s of [1,0]){
   ctx.save();if(s){ctx.translate(3,6);ctx.fillStyle='#5723404a';ctx.beginPath();
    for(let a of path[0])ctx.lineTo(...a);for(let k=n;k>=0;k--)ctx.lineTo(...path[1][k]);
    ctx.closePath();ctx.fill()
   }else for(let k=0;k<n;k++){
     const a=path[0][k],b=path[0][k+1],c=path[1][k],d=path[1][k+1];
     const xa=(a[0]+c[0])/2,ya=(a[1]+c[1])/2,xb=(b[0]+d[0])/2,yb=(b[1]+d[1])/2;
     const r=(Math.hypot(c[0]-a[0],c[1]-a[1])+Math.hypot(d[0]-b[0],d[1]-b[1]))*.5;
     const angle=Math.atan2(yb-ya,xb-xa);
     ctx.setTransform(scale*cos(angle),scale*sin(angle),-scale*sin(angle),scale*cos(angle),xa*scale,ya*scale);
     ctx.drawImage(satin,k*512/n,0,512/n,120,-1.1,-r/2,Math.hypot(xb-xa,yb-ya)+2.5,r);
   }
   ctx.restore()
  }
 }
 let lastBottom=0;
 function draw(t,ambient,dx,angle,closed){
   const tension=ease(0,.85,t)*(1-ease(1.36,2.68,t));
   const loaded=clamp(t/.85),pull=.57*loaded+.43*ease(0,.85,t);
   const free=ease(1.03,2.98,t),fall=free*free;
   const X=500+dx*1000+54*sin(free*5)*free;
   const Y=knotY+.065*h*pull+.54*h*fall+sin(ambient*2.25)*2.5*sz*(1-loaded);
   const swing=(.032*sin(ambient*1.72)+.011*sin(ambient*2.55))*(1-loaded)+angle+.09*sin(free*7);
   const top=Math.floor(ringTop-diameter);
   const bottom=Math.min(h,Y+.26*h);
   ctx.clearRect(0,top,w,Math.max(lastBottom,bottom)-top+3);lastBottom=bottom;
   if(closed)rosettes(ctx,tension);
   if(t>3.44)return;
   const cost=sz*(1-.13*pull);
   for(const s of [-1,1]){
    let letgo=ease(.86+(s>0?.18:0),2.4,t);
    if(letgo<1)for(let row=0;row<2;row++){
     const from=[500+s*518,h*(.475+.024*row+.035*letgo)];
     const to=[lerp(X,500+s*564,letgo),Y+(.019+row*.008)*h+sin(letgo*pi)*.121*h];
     string(from,to,sz*(row?95:64)*(1-.5*pull)+sin(ambient*1.29+s+row*.61)*3*sz+52*sin(pi*letgo),sz*(row?7.25:9.1),row+1)
    }
   }
   for(let i=0;i<3;i++) for(let side of [-1,1]){
    const s=(i%2?-1:1)*side;
    const a=ring(s,i,tension),b=i===2?[X,Y]:ring(-s,i+1,tension);
    const f=ease(.85+i*.55+(side===1?.135:0),1.42+i*.62+(side===1?.135:0),t);
    if(f>=1)continue;
    const dip=sin(pi*f);
    const start=[lerp(a[0],b[0],f)+s*dip*39*sz,lerp(a[1],b[1],f)+dip*91*sz];
    ribbon(start,b,44*cost*(1-.37*f),sz*(8+4*s)*(1-pull)+dip*27,.32*f,-s*dip*53)
   }
   // The little bow is tied into the bottom pair. Its loops shrink as silk feeds out.
   if(Y<h+400){
    const scaleBow=sz*(.385-.013*pull-.118*free);
    ctx.save();ctx.translate(X,Y);ctx.rotate(swing*.26);ctx.scale(scaleBow,scaleBow);
    for(const {side,tail,loop} of pieces){
      const stretch=ease(.71+(side===1?.12:0),1.97+(side===1?.21:0),t);
      ctx.save();ctx.rotate(-side*(.08*pull+.09*stretch+.14*sin(free*7))-.12*swing);
      ctx.scale(1-.42*stretch,1+.61*stretch);ctx.drawImage(...tail);ctx.restore();
      if(stretch<.998){
       ctx.save();ctx.rotate(side*(.096*pull-.29*stretch));
       ctx.scale(1-.065*pull-.934*stretch,1-.78*stretch);
       ctx.drawImage(...loop);ctx.restore()
      }
    }
    ctx.save();ctx.scale(1+.07*pull,1+.45*pull);ctx.drawImage(...core);ctx.restore();
    ctx.restore();
    ctx.save();ctx.translate(X,Y+11*sz);ctx.rotate(swing);
    const ratio=(115*sz/drop.naturalWidth)*(1-.087*fall);
    ctx.scale(ratio,ratio);
    ctx.drawImage(jewel,-26-drop.naturalWidth*.5,-18-drop.naturalHeight*.018);
    ctx.restore()
   }
   return [X,Y,sz]
 }
 return {resize,draw,embroidered}
};

// Characters, props and the floating number. Design plane: 1200 by 675.
// Head radius is 90 and the head centre is the origin of every character.
const K='#26105c'
const cast={
 you:{hair:'tuft',hairCol:'#5a2f1c',top:'#ffbe1f',topDark:'#e58a0c',topLight:'#ffe07a',legs:'#36507f',kind:'hoodie',skin:'#ffffff',shade:'#e6dbf6'},
 milo:{hair:'curls',hairCol:'#c4481d',top:'#3c4fa8',topDark:'#27357c',topLight:'#6f84e0',legs:'#5c5f78',kind:'varsity',skin:'#fffaf5',shade:'#ecd9e2'},
 gran:{hair:'bun',hairCol:'#c9c3dc',top:'#3f9a78',topDark:'#28705a',topLight:'#7bcbaa',legs:'#73466f',kind:'cardigan',skin:'#fffaf6',shade:'#eed8dc'},
 baker:{hair:'toque',hairCol:'#6b4327',top:'#ffffff',topDark:'#d5cdea',topLight:'#ffffff',legs:'#4e5876',kind:'apron',skin:'#fffaf5',shade:'#eddad8'},
 mail:{hair:'cap',hairCol:'#28407c',top:'#2f6fc0',topDark:'#1e4a8c',topLight:'#6aa8ee',legs:'#26365f',kind:'uniform',skin:'#fffdfa',shade:'#e4d9ef'},
 a:{hair:'long',hairCol:'#33233e',top:'#e8607c',topDark:'#b53b59',topLight:'#ff9aad',legs:'#403a66',kind:'plain',skin:'#fffdfb',shade:'#e8d9ec'},
 b:{hair:'short',hairCol:'#8b6a3c',top:'#58b48c',topDark:'#358263',topLight:'#93dcb9',legs:'#4c4468',kind:'plain',skin:'#fffaf4',shade:'#ead9e0'},
 d:{hair:'pony',hairCol:'#d9983a',top:'#9a77d8',topDark:'#6d4bab',topLight:'#c3a8f2',legs:'#3d4a73',kind:'plain',skin:'#fffdfa',shade:'#e6d9ee'}
}
const wob=(t,f=1,a=1)=>Math.sin(t*f*6.283)*a
const pop=u=>u<=0?0:u>.42?1:1+Math.pow(1-u/.42,2)*Math.sin(u*22-1.57)*1.0
function limb(x,y,ex,ey,hx,hy,w,col,dark,hi){
 let p=new Path2D('M'+x+' '+y+' Q'+ex+' '+ey+' '+hx+' '+hy)
 paint(p,null,K,w+9);paint(p,null,dark,w)
 c.save();c.translate(-w*.1,-w*.1);paint(p,null,col,w*.74);c.restore()
 c.save();c.translate(-w*.22,-w*.2);c.globalAlpha*=.6;paint(p,null,hi,w*.14);c.restore()
}
function hand(x,y,kind,dir=1){group(x,y,1,()=>{
 c.scale(dir,1)
 if(kind==='point'){path('M-4 -13H46Q58 -13 58 -4Q58 5 46 5H20Q26 22 6 24Q-22 24 -22 2Q-20 -14 -4 -13Z','#fff',K,4.5);path('M8 6h14M6 15h12',null,'#b9acd6',2.5)}
 else if(kind==='open'){for(let [a,l] of [[-2.3,24],[-1.85,29],[-1.4,28],[-.75,22]])group(0,0,1,()=>box(4,-6.5,l,13,7,'#fff',K,4),a);dot(0,0,18,'#fff',K,4.5);dot(0,0,15,'#fff')}
 else {dot(0,0,19,'#fff',K,4.5);path('M-11 11Q2 18 13 8',null,'#d4c8ea',4);path('M4 -8q9 1 10 9',null,'#b9acd6',2.5)}
})}
function hairBack(k,s){
 if(k==='long')path('M-92 -20C-112 60 -104 120 -78 138H78C104 120 112 60 92 -20Z',s.hairCol,K,6)
 if(k==='pony')path('M50 -60C130 -92 162 -10 124 66C118 20 100 0 66 -10Z',grad(60,-60,140,50,s.hairCol,'#9c621b'),K,6)
 if(k==='bun'){dot(4,-104,37,grad(-20,-130,30,-70,'#e8e4f3',s.hairCol,'#9088ab'),K,6);path('M-18 -112Q4 -128 26 -110M-16 -98Q6 -112 28 -96',null,'#8d84a8',3)}
}
function hairFront(k,s,turn){
 let h=s.hairCol,head=new Path2D;head.arc(0,0,90,0,7)
 if(k==='tuft'){
  path('M-30 -83C-40 -118 -16 -138 8 -132C-2 -124 0 -118 4 -114C18 -132 42 -128 52 -112C40 -112 34 -104 34 -98C46 -102 56 -94 58 -72Q14 -98 -30 -83Z',grad(-20,-130,40,-70,'#8d5432',h,'#3c1c10'),K,5.5)
  path('M-14 -96C-14 -112 -6 -120 2 -123M18 -98C22 -108 30 -113 38 -114',null,'#b77a50',3)
 }
 if(k==='curls'){
  let blobs=[[-84,-34,24],[-74,-66,27],[-48,-92,29],[-14,-108,30],[22,-108,30],[54,-92,28],[78,-64,26],[86,-32,22],[-40,-70,24],[-4,-80,25],[34,-74,24]]
  for(let [x,y,r] of blobs)dot(x,y,r+3,K)
  for(let [x,y,r] of blobs)dot(x,y,r-2.5,radial(x-r*.4,y-r*.5,r*1.5,'#f07a36',h,'#8e2c11'))
  for(let [x,y,r] of blobs)path('M'+(x-r*.45)+' '+(y+r*.1)+'q'+r*.1+' '+(-r*.7)+' '+r*.75+' '+(-r*.4),null,'#ffab6a',2.6)
 }
 if(k==='bun'){
  let p=path('M-91 -6C-96 -70 -50 -98 4 -94C58 -92 94 -58 91 -6C76 -36 54 -54 10 -62C-34 -58 -72 -40 -91 -6Z',grad(-40,-95,60,-20,'#eeeaf7',h,'#978eb2'),K,5.5)
  within(p,()=>{for(let i=-5;i<6;i++)path('M'+(i*6+4)+' -96Q'+i*15+' -72 '+i*20+' -28',null,'#8d84a877',2.6)})
 }
 if(k==='long'){let p=path('M-92 14C-98 -70 -46 -100 6 -96C62 -94 98 -58 92 14C82 -14 70 -38 40 -56C10 -30 -40 -20 -74 -26C-82 -14 -88 0 -92 14Z',grad(-50,-90,60,0,'#6b4d7e',h),K,5.5);within(p,()=>path('M-60 -62Q-20 -88 30 -80',null,'#a184b566',10))}
 if(k==='short'){path('M-90 -20C-92 -78 -40 -112 8 -106C66 -104 96 -66 90 -18L76 -34L62 -52L40 -46L20 -60L-4 -48L-26 -60L-46 -44L-66 -48L-78 -28Z',grad(-50,-100,50,-30,'#c39d63',h,'#5d431e'),K,5.5)}
 if(k==='pony'){path('M-90 -14C-94 -74 -44 -100 6 -96C62 -94 94 -60 90 -14C74 -50 40 -62 14 -64C-10 -40 -60 -36 -90 -14Z',grad(-50,-90,60,-20,'#f6c767',h),K,5.5)}
 if(k==='toque'){
  path('M-70 -70C-128 -96 -100 -168 -52 -152C-40 -190 38 -192 50 -154C100 -168 126 -98 72 -70Z',grad(-60,-170,80,-80,'#fff','#fbf8ff','#cfc5e6'),K,6)
  for(let [x,y,u,v] of [[-34,-84,-46,-132],[2,-86,2,-140],[38,-84,48,-130]])path('M'+x+' '+y+'Q'+(x+u)/2+' '+(y+v)/2+' '+u+' '+v,null,'#c6bae0',4)
  path('M-78 -78Q0 -100 78 -78V-42Q0 -64 -78 -42Z',grad(-78,0,78,0,'#fff','#fff','#d9cff0'),K,6)
 }
 if(k==='cap'){
  path('M-88 -42C-110 -120 -40 -132 4 -130C60 -130 112 -112 90 -42Q0 -78 -88 -42Z',grad(-60,-120,80,-50,'#4d74c4',h,'#182a58'),K,6)
  path('M-88 -46Q0 -80 90 -46V-24Q0 -58 -88 -24Z','#ffcf3a',K,5)
  path('M-92 -22Q-10 -72 94 -22Q76 -12 58 -20Q0 -40 -58 -16Q-80 -8 -92 -22Z','#17213f',K,5);path('M-60 -28Q-10 -48 44 -36',null,'#6b7dae',4)
  box(-19,-108,42,28,5,'#fff',K,4);path('M-19 -106L2 -90L23 -106',null,K,3.5)
 }
}
function mouth(m,t){
 let ink='#34196e'
 if(m==='smile')path('M-22 40Q2 64 28 38',null,ink,8)
 else if(m==='smirk')path('M-16 48Q12 56 30 36',null,ink,8)
 else if(m==='flat')path('M-16 48H18',null,ink,8)
 else if(m==='sad')path('M-20 54Q0 34 22 54',null,ink,8)
 else if(m==='wobble')path('M-24 50q8 -10 16 0t16 0t16 0',null,ink,7)
 else if(m==='o')oval(2,50,11,15,ink)
 else if(m==='gasp'){let p=oval(2,52,17,24,ink);within(p,()=>oval(2,74,15,14,'#f27d92'))}
 else if(m==='grin'){let p=path('M-34 32Q2 42 38 30Q34 74 2 76Q-30 74 -34 32Z',ink,ink,4);within(p,()=>{box(-36,28,76,13,0,'#fff');oval(4,76,20,13,'#f27d92')})}
 else if(m==='awk'){let p=box(-30,34,62,22,10,'#fff',ink,6);within(p,()=>{for(let x of [-10,10])line(x,34,x,56,ink,3);line(-30,45,32,45,ink,2.5)})}
 else if(m==='shout'){let h=1+.12*Math.sin(t*40);group(0,30,1,()=>{c.scale(1,h);let p=path('M-38 2Q2 -10 42 0Q46 56 4 58Q-38 56 -38 2Z',ink,ink,4);within(p,()=>{box(-40,-10,86,16,0,'#fff');oval(6,56,25,20,'#f27d92')})})}
}
function face(s,p){
 let turn=p.turn||0,o=p.open??1,[gx,gy]=p.look||[0,0],t=p.t||0
 let bl=(t+(s.hairCol.charCodeAt(2)%7)*.37)%2.9;if(bl<.12&&!p.noblink)o=.03
 let g=c.createRadialGradient(-26,-34,10,0,0,96);g.addColorStop(0,'#fff');g.addColorStop(.72,s.skin);g.addColorStop(1,s.shade)
 for(let d of [-1,1])if(s.hair!=='long')oval(d*88-turn*10,8,13,18,s.skin,K,5)
 dot(0,0,90,g,K,6)
 let head=new Path2D;head.arc(0,0,87,0,7)
 within(head,()=>{path('M95 -60Q100 80 -30 96Q60 70 74 -20Z',s.shade+'aa');if(p.tint){c.globalAlpha=p.tint[1];dot(0,20,100,p.tint[0]);c.globalAlpha=1}})
 group(turn*20,0,1,()=>{
  if(p.blush)for(let d of [-1,1]){c.globalAlpha=p.blush;oval(d*56,30,17,9,'#ff8f9c');for(let i of [-1,0,1])line(d*56+i*8-2,34,d*56+i*8+3,26,'#e85f77',2.4);c.globalAlpha=1}
  let [rl,rr,ang]=p.brow||[0,0,0]
  for(let d of [-1,1]){
   let x=36*d,w=p.wide?20:17,h=(p.wide?32:26),lidTop=-2-h+(1-Math.min(o,1))*h*1.7
   if(o<.08)path('M'+(x-19)+' 2Q'+x+' '+(p.happy?-16:10)+' '+(x+19)+' 2',null,K,7.5)
   else if(p.happy)path('M'+(x-19)+' 8Q'+x+' -22 '+(x+19)+' 8',null,K,8.5)
   else{
    if(p.wide){oval(x,-2,w+9,h+7,'#fff',K,5)}
    let sl=-ang*d*8;c.save();c.clip(new Path2D('M'+(x-36)+' '+(lidTop-sl)+'L'+(x+36)+' '+(lidTop+sl)+'V90H'+(x-36)+'Z'))
    let r=p.tiny?.42:1
    oval(x+gx*7,-2+gy*8,w*r,h*r,'#2a0b75');if(!p.tiny){oval(x+gx*7,8+gy*8,w*.62,h*.4,'#5a3cb0');dot(x+gx*9-5,-12+gy*8,7,'#fff');dot(x+gx*9+6,7+gy*8,3.4,'#e8dcff')}
    c.restore()
    if(o<.92)path('M'+(x-22)+' '+(lidTop-sl*.6)+'L'+(x+23)+' '+(lidTop+sl*.6),null,K,8)
    if(p.tears){dot(x-9*d,20,6,'#8fd4ff','#4aa0e0',2)}
   }
   let by=-46-(d<0?rl:rr),q=ang*d*(ang<0?1.5:1)
   path('M'+(x-21)+' '+(by-q*-9*1)+'Q'+x+' '+(by-9)+' '+(x+21)+' '+(by+q*-9),null,s.hair==='bun'?'#8d84a8':K,s.hair==='bun'?8:11)
  }
  if(s.hair==='bun'){for(let d of [-1,1]){dot(d*36,0,31,'#ffffff18','#a4662f',5);path('M'+(d*36-14)+' -14l12 -8',null,'#fff',4)};path('M-6 -3Q0 -8 6 -3',null,'#a4662f',5);path('M-62 22q-6 8 -4 16M62 22q6 8 4 16',null,'#d9bcc9',3)}
  mouth(p.mouth||'smile',t)
  if(s.hair==='toque')path('M2 34C-10 22 -40 26 -46 44C-30 50 -10 46 2 40C14 46 34 50 50 44C44 26 14 22 2 34Z',s.hairCol,K,4)
 })
 if(p.sweat)for(let [x,y,z] of [[78,-34,1],[-84,-20,.7]])group(x,y+((t*26)%16),z,()=>path('M0 -18Q14 4 0 9Q-14 4 0 -18Z','#a7e0ff','#3d8fd0',3))
}
function torso(s){
 let g=grad(-60,90,70,210,s.topLight,s.top,s.topDark)
 let p=path('M-44 82Q-66 90 -68 130L-64 212Q0 226 64 212L68 130Q66 90 44 82Z',g,K,6)
 within(p,()=>{
  path('M70 80L30 120Q46 170 34 226H80Z',s.topDark+'88')
  if(s.kind==='hoodie'){box(-70,200,140,30,0,s.topDark);path('M-36 206L-26 164H26L36 206Z',s.top,K,4);path('M-26 164l-6 22M26 164l6 22',null,s.topDark,5)}
  if(s.kind==='varsity'){path('M-20 78L0 226H4L22 78Z','#f4f0ff',K,4);box(-70,200,140,8,0,'#fff');box(-70,212,140,6,0,'#fff');txt('M',-52,142,26,28,'#ffcf3a')}
  if(s.kind==='cardigan'){path('M-22 78L0 150L22 78Z','#fff3e4',K,4);line(0,150,0,226,K,4);for(let y of [166,186,206])dot(9,y,4.5,'#ffd97a',K,2);for(let x=-60;x<64;x+=14)line(x,205,x,226,s.topDark,3)
   for(let i=0;i<7;i++)dot(-30+i*10,96+(3-Math.abs(i-3))*7,5.5,'#fff','#b7a7d0',2)}
  if(s.kind==='apron'){path('M-40 112H40L52 230H-52Z','#e85d52',K,4);path('M-30 112L-26 80M30 112L26 80',null,'#e85d52',9);path('M-24 172H24V198Q0 208 -24 198Z','#cf443c',K,3)}
  if(s.kind==='uniform'){path('M-18 78L0 108L18 78Z','#fff',K,4);path('M-6 92L6 92L9 142L0 154L-9 142Z','#ffcf3a',K,3);path('M-60 86L52 222',null,K,19);path('M-60 86L52 222',null,'#a0642f',12)}
  if(s.kind==='plain'){path('M-26 80Q0 104 26 80',null,s.topDark,8)}
 })
 if(s.kind==='hoodie'){path('M-52 92Q0 128 52 92Q44 72 0 78Q-44 72 -52 92Z',s.topDark,K,5);for(let d of [-1,1]){path('M'+14*d+' 104q'+3*d+' 18 0 34',null,K,8);path('M'+14*d+' 104q'+3*d+' 18 0 34',null,'#fff',4)}}
 if(s.kind==='varsity')path('M-40 84Q0 112 40 84',null,'#ffcf3a',7)
}
function legs(s,p){
 let t=p.t||0,w=p.legs||'stand'
 if(w==='none')return
 for(let d of [-1,1]){
  let sw=w==='walk'?Math.sin(t*9+(d>0?3.14:0)):0,x=26*d,fx=x+sw*34,fy=282-Math.max(0,-Math.cos(t*9+(d>0?3.14:0)))*(w==='walk'?16:0)
  if(w==='ride')fx=d*44
  if(w==='fly'){fx=x+d*60+20;fy=250-d*30}
  limb(x,205,(x+fx)/2+(w==='ride'?d*14:0),244,fx,fy,30,s.legs,s.legs,'#ffffff66')
  group(fx+4,fy+10,1,()=>{path('M-20 -10H12Q34 -6 34 12H-22Z','#fff',K,5);box(-23,8,58,8,4,'#d95a4a',K,3)},w==='fly'?-.5*d:0)
 }
}
function person(id,p){
 let s=cast[id],t=p.t||0,br=wob(t+id.length,.4,1.6),z=p.s||1
 group(p.x,p.y,z,()=>{
  c.save();if(p.flip)c.scale(-1,1)
  if(p.shadow!==0&&p.legs!=='none')oval(0,300,92,14,'#1a0f4d3a')
  group(0,0,1,()=>{
   group(0,br,1,()=>group(0,0,1,()=>hairBack(s.hair,s),p.tilt||0))
   legs(s,p)
   let L=p.lh||[-78,196],R=p.rh||[78,196],arm=(d,H)=>{
    let sx=54*d,sy=112,mx=(sx+H[0])/2,my=(sy+H[1])/2,dx=H[0]-sx,dy=H[1]-sy,l=Math.hypot(dx,dy),b=Math.max(8,70-l*.42)*d
    let ex=mx+Math.abs(dy)/l*b*1.2,ey=my+Math.abs(dx)/l*34
    limb(sx,sy,ex,ey,H[0],H[1],30,s.kind==='varsity'?'#f4f0ff':s.top,s.kind==='varsity'?'#c9bfe4':s.topDark,s.topLight)
    hand(H[0],H[1],d<0?p.lk:p.rk,d)
   }
   if(p.armsBack)arm(1,R)
   torso(s)
   if(s.kind==='uniform'&&!p.nobag)group(62,214,1,()=>{path('M-34 -20H40V34Q4 46 -34 34Z',grad(0,-20,0,40,'#c98546','#8c5325'),K,5);path('M-34 -20H40V4Q4 20 -34 4Z','#dc9a58',K,4);path('M-16 -20l4 -24h22l4 24Z','#fff',K,3);dot(4,10,5,'#ffcf3a',K,2)})
   if(p.under)p.under()
   if(!p.armsFront){arm(-1,L);if(!p.armsBack)arm(1,R)}
   group(0,br+(p.bob||0),1,()=>group(0,0,1,()=>{face(s,{...p,t});hairFront(s.hair,s,p.turn||0)},p.tilt||0))
   if(p.armsFront){arm(-1,L);arm(1,R)}
  if(p.over)p.over()
  })
  c.restore()
 })
}
// The floating number. col 'gold' before the reveal, 'pink' after it.
function number(x,y,h,from,to,k,o={}){
 let q=o.pop??1;if(q<=0)return
 let col=o.col||'gold',C={gold:['#fff6c4','#ffcf2e','#f08a0c','#ffcf2e'],grey:['#f5f3ff','#c9c5dc','#8f89ab','#cfcbe6'],pink:['#ffe3ec','#ff7fa6','#e23a72','#ff8fb2']}[col]
 let F=from.toLocaleString('en-US'),N=to.toLocaleString('en-US');while(F.length<N.length)F=' '+F
 let e=k<=0?0:k>=1?1:1-Math.pow(1-k,3)*Math.cos(k*7)
 group(x,y+(o.still?0:wob(o.t||0,.45,h*.035)),q,()=>{
  c.font='800 100px Ink,sans-serif';c.textBaseline='alphabetic'
  let z=h/72,adv=ch=>ch===','?31:ch===' '?0:62,W=[...N].reduce((a,ch)=>a+adv(ch),0)
  let heart=col==='pink'&&o.heart!==0?64:0
  c.scale(z,z)
  let r=(W+heart)*.5+70;c.save();c.scale(1,95/r*1.15);dot(0,0,r,radial(0,0,r,C[3]+'88',C[3]+'33',C[3]+'00'));c.restore()
  let X=-(W+heart)/2
  let glyph=(ch,cx,dy)=>{if(ch===' ')return;let w=c.measureText(ch).width,a=cx-w/2,b=36+dy
   c.lineJoin='round';c.lineWidth=27;c.strokeStyle=K;c.strokeText(ch,a,b+4);c.lineWidth=17;c.strokeStyle='#fff';c.strokeText(ch,a,b)
   let g=c.createLinearGradient(0,b-74,0,b);g.addColorStop(0,C[1]);g.addColorStop(1,C[2]);c.fillStyle=g;c.fillText(ch,a,b)
   c.save();c.beginPath();c.rect(a-4,b-80,w+8,36);c.clip();c.globalAlpha*=.4;c.fillStyle=C[0];c.fillText(ch,a,b);c.restore()}
  let i=0;for(let ch of N){let w=adv(ch),f=F[i++],cx=X+w/2
   if(f===ch||e===1)glyph(ch,cx,0)
   else{c.save();c.beginPath();c.rect(cx-52,-62,104,122);c.clip();glyph(f,cx,-125*e);glyph(ch,cx,125*(1-e));c.restore()}
   X+=w}
  if(heart)group(X+38,2,.95+.07*Math.max(0,Math.sin((o.t||0)*7)),()=>heartShape(C))
 })
}
function heartShape(C=['#ffe3ec','#ff7fa6','#e23a72']){let d='M0 30C-52 -4 -34 -44 -6 -32Q0 -28 0 -22Q0 -28 6 -32C34 -44 52 -4 0 30Z';path(d,null,K,16);path(d,null,'#fff',8);path(d,grad(0,-34,0,30,C[1],C[2]));oval(-16,-16,6,8,'#fff9')}
function board(x,y,s=1,r=0){group(x,y,s,()=>{for(let d of [-58,58]){box(d-10,8,20,9,2,'#9c97b8',K,3);dot(d,22,12,'#fff3d0',K,4.5);dot(d,22,4,K)}
 path('M-108 -12Q-92 4 -70 4H70Q92 4 108 -12L104 8Q92 14 70 14H-70Q-92 14 -104 8Z',grad(0,-10,0,14,'#ff6f91','#d32f62'),K,5);line(-66,3,64,3,'#ffd6e0',3)},r)}

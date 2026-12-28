// Every shot of the island demo. A shot starts at a time taken from the voice; u is seconds since it began, d its length, T the film time.
const OFF={glasses:"off"},ride=(s,x,z,T)=>s.h(x,z,T)
// Water thrown up from a point. u is seconds since the hit, k the size.
function splash(s,key,x,y,z,u,k=1,n=16){if(u<0||u>1.5)return;for(let i=0;i<n;i++){let a=i/n*6.283+rand(i),r=(1+1.4*rand(i+9))*k,v=(3+3.2*rand(i+4))*k,Y=y+v*u-6*u*u;if(Y<y-.3)continue;prop(s,key+i,'spray',{x:x+Math.cos(a)*r*u,y:Y,z:z+Math.sin(a)*r*u*.6,s:(.6+1.1*rand(i+2))*k})}
 for(let i=0;i<4;i++)halo(s,x+(i-1.5)*.4*k,y+.2*k,z+.1,(1.2+1.6*u)*k,'#eaf8ff',.7*(1-u/1.5),false)}
const foamAt=(s,x,y,z,k=1,T=0)=>{for(let i=0;i<5;i++)halo(s,x+(i-2)*.3*k,y+.05*Math.sin(T*9+i),z+.05+.01*i,(.6+.2*Math.sin(T*7+i*2))*k,'#f2fbff',.8,false)}
function rain(T,op=.5){c.save();c.globalAlpha=op;let p=new Path2D;for(let i=0;i<90;i++){let y=(rand(i)*760+T*1900*(.7+.5*rand(i+99)))%760-40,x=(rand(i+300)*1500-T*300)%1500;if(x<-60)x+=1500;p.moveTo(x,y);p.lineTo(x-13,y+58)}paint(p,null,'#dcebff',2.6);c.restore()}
const thunder=(T,t0)=>{flash(T-t0,.16,'#eaf0ff');flash(T-t0-.2,.2,'#eaf0ff')}
const shake=(u,a,f=7)=>a*Math.sin(u*53)*Math.exp(-u*f)
function someone(s,o,T){return put(s,'coat',()=>group(0,-58,1,()=>raincoat(T)),{res:2,blob:0,...o})}
const isle=(n,T,city)=>{let s=world(n);level(s);if(s.city)s.city.visible=!!city;s.lamp.intensity=0;s.patch.visible=true;s.tide(T);return s}
const glassesAt=(s,x,y,z,k,T,o={})=>{let g=o.glow??1;halo(s,x,y,z-.06,1.5*k,'#ffe45a',.75*g*(.85+.15*Math.sin(T*6)));halo(s,x,y,z-.05,.7*k,'#ffffff',.7*g);card(s,'gl',260,150,130,75,{x,y,z,s:k,res:o.res||3,rz:o.rz||0},()=>looseGlasses())}
const motes=(s,x,y,z,T,k=1,n=12,col='#ffe45a')=>{for(let i=0;i<n;i++){let q=(T*.5+rand(i))%1,a=rand(i+20)*6.28+T*.6;halo(s,x+Math.cos(a)*(.25+.4*rand(i+5))*k,y+q*1.1*k,z+Math.sin(a)*.3*k,.16*k,col,.9*Math.sin(q*3.14))}}

// ---------- The hook
const CROWD=['maya','d','e','prin','f','milo','g','h','b','a'],HIT=part('a1',.4),RUN=part('a1',.66),SLIP=at.a3,FALL=part('a3',.3),GRAB=part('a3',.68)
shot(0,(u,d,T)=>{ // the big ship and the giant wave
 let s=world('storm');level(s);s.sea(T*1.3);let q=u/d,v=Math.max(0,T-HIT),y=.25*Math.sin(T*2.2),r=-.05+.05*Math.sin(T*2)+.24*ease(v/.6);look([3.4-1.6*q+shake(v,.25,4)*(v>0),2.6+.4*q,17.5-2.5*q],[-.2,4.3+.6*q,-3],50,.05*Math.sin(T*2.4))
 prop(s,'surge','surge',{x:0,y:-2.2+2*q,z:mix(-18,-7.6,ease(q*1.15)),s:[1.25,1.02+.42*q,1]});prop(s,'liner','liner',{x:-.4,y:.5+y,z:0,rz:r,ry:.16,rx:.16*ease(v/.6)})
 CROWD.forEach((id,i)=>{let x=-8.4+i*1.72,X=-.4+x*Math.cos(r),Y=.5+y+x*Math.sin(r)+2.02;P(s,id,{key:'w'+id,x:X,y:Y+.07*Math.abs(Math.sin(T*7+i)),z:2.35-x*.16,s:.62,blob:0,res:.9,rz:r},{t:T+i,noblink:1,wide:1,mouth:'gasp',brow:[14,14,0],lh:[-112,50],rh:[112,50],lk:'open',rk:'open'})})
 CROWD.slice(0,7).forEach((id,i)=>{let x=-7.6+i*1.75,X=-.4+x*Math.cos(r)-2.95*Math.sin(r),Y=.5+y+x*Math.sin(r)+3.1;P(s,id,{key:'u'+id,x:X,y:Y+.06*Math.abs(Math.sin(T*8+i)),z:1.75-x*.16,s:.5,blob:0,res:.8,rz:r},{t:T+i*2,noblink:1,wide:1,mouth:'shout',brow:[14,14,0],lh:[-112,40],rh:[112,40],lk:'open',rk:'open'})})
 if(v>0)splash(s,'hs',-1,3.2,2.2,v,2.6,18);for(let i=0;i<12;i++)foamAt(s,-10+i*1.8,.1,2.7,1.5,T+i);shoot(s,{glow:.16});rain(T);thunder(T,.95);flash(v-.01,.16)})
shot(RUN,(u,d,T)=>{ // everybody runs
 let s=world('deck');level(s);s.sea(T*1.3);look([1.2+shake((u*2.4)%1,.04,4),3.6,6.2],[.6,3.05,-1],46,-.1-.09*u);prop(s,'surge','surge',{x:4,y:-1.6,z:-11,s:[1.1,1.15,1]})
 CROWD.forEach((id,i)=>{let x=-7.5+i*1.35+4.6*u*(.85+.3*rand(i)),z=-1.6+(i%3)*1.15;P(s,id,{x,y:2+.09*Math.abs(Math.sin(T*10+i)),z,s:id==='prin'?1.15:.95,res:1.8,ground:2,rz:-.13},{t:T*1.5+i*.4,legs:'walk',noblink:1,wide:i%2,turn:.7,look:[.7,-.2],mouth:i%3?'shout':'gasp',brow:[14,14,0],lh:[-90+20*Math.sin(T*16+i),i%2?60:30],rh:[112,i%2?30:64],lk:'open',rk:'open',sweat:i%2})})
 for(let i=0;i<3;i++)splash(s,'dk'+i,-4+i*3.4,2.6,-2.6,(u+.3*i)%1.2,1.1,8);shoot(s,{glow:.15});rain(T,.55)})
shot(at.a2-.06,(u,d,T)=>{ // hold on!
 let s=world('deck');level(s);s.sea(T*1.3);let k=1-Math.exp(-14*u);look([-.1,3.3,1.5-.4*k],[0,3.1,-1.7],38,-.26+.05*Math.sin(u*40)*Math.exp(-5*u));Z(s,{x:0,y:1.95,z:-1.7,s:1,res:4,blob:0,focus:1},{...OFF,t:T,noblink:1,wide:1,mouth:say(T,.9,'a2')>.15?'shout':'gasp',brow:[16,16,-.4],lh:[-122,146],rh:[122,146],armsFront:1});shoot(s,{blur:9});rays(600,330,T,'#ffffff',30,.5);rain(T,.45);flash(u,.12)})
shot(SLIP-.06,(u,d,T)=>{ // you slip
 let s=world('deck');level(s);s.sea(T*1.3);look([.4,3.5,5.4],[.2,2.75,-1],46,-.34-.12*u);let x=-2.6+2.4*u+3.2*u*u;Z(s,{x,y:1.75,z:-.6,s:1,res:2.6,rz:1.1,ground:2},{...OFF,t:T,noblink:1,wide:1,tiny:1,mouth:'shout',brow:[18,18,0],legs:'fly',lh:[-124,40],rh:[124,30],lk:'open',rk:'open'});for(let i=0;i<5;i++)foamAt(s,x-.9-i*.35,2.1,-.4,.7-.08*i,T+i);shoot(s,{glow:.15});rain(T,.55)})
const cliff=(s,T,dy)=>prop(s,'liner','liner',{x:-6.2,y:.4+dy,z:-3.1,rz:.16,ry:.1})
shot(FALL-.04,(u,d,T)=>{ // you fall, past the lifeboat
 let s=world('storm');level(s);s.sea(T*1.3);look([1.6,3.5-1.0*u,7.6],[.7,3.4-1.45*u,0],46,.16);cliff(s,T,.8);prop(s,'bow','bow',{x:3.8,y:.2+.15*Math.sin(T*3),z:-2.6,s:1.1});['maya','prin','e'].forEach((id,i)=>P(s,id,{key:'lb'+id,x:3.1+i*.95,y:.55+.15*Math.sin(T*3),z:-2.2,s:.8,blob:0,res:1.6},{t:T+i,legs:'none',noblink:1,wide:1,turn:-.6,look:[-.8,-.6],mouth:'gasp',brow:[14,14,0],lh:[-112,40],lk:'open'}))
 Z(s,{x:.3+.5*u,y:4.3-1.5*u-.95*u*u,z:.6,s:1.05,rz:.5+3.2*u,blob:0,res:2.8},{...OFF,t:T,noblink:1,wide:1,tiny:1,mouth:'shout',brow:[18,18,0],lh:[-124,30],rh:[124,20],lk:'open',rk:'open',legs:'fly'});shoot(s,{glow:.15});rain(T)})
shot(GRAB-.14,(u,d,T)=>{ // somebody grabs your hand
 let s=world('storm');level(s);s.sea(T*1.3);let k=ease(u/.28),j=shake(Math.max(0,u-.28),.06,5);look([.2+j,2.2,3.1-.35*ease(u/d)],[0,1.95+j,0],35,.1);cliff(s,T,-.6)
 card(s,'armA',520,150,470,75,{x:-.08,y:1.88-.35*(1-k),z:.2,res:2.4,s:1,rz:1.0},()=>{limb(-460,20,-250,-20,-20,0,44,'#f8f5ff','#cdbff0','#fff');group(0,0,1.7,()=>hand(0,0,k<1?'open':0,1))})
 card(s,'armB',520,150,50,75,{x:.06,y:2.02+.4*(1-k),z:.15,res:2.4,s:1,rz:.9},()=>{limb(460,20,250,-20,20,0,58,'#ffc21a','#d98a10','#ffee9a');group(0,0,1.7,()=>hand(0,0,k<1?'open':0,-1))})
 if(k>=1)halo(s,0,1.95,.1,1.1,'#ffffff',.7*Math.exp(-4*(u-.28)));shoot(s,{glow:.16});rain(T,.55);flash(u-.28,.12)})
shot(end('a3')-.42,(u,d,T)=>{ // and into the sea together
 let s=world('storm');level(s);s.sea(T*1.3);look([.2,1.5,6.4],[0,1.0,0],46,.1);prop(s,'surge','surge',{x:1,y:-2.4,z:-8,s:[1,.95,1]});let y=2.6-5.2*u-3*u*u;if(y>-1.3){Z(s,{x:-.5,y,z:.5,s:1,rz:.5,blob:0,res:2.6},{...OFF,t:T,noblink:1,wide:1,mouth:'shout',brow:[18,18,0],legs:'fly',lh:[-124,20],rh:[116,130],lk:'open'});someone(s,{x:.5,y:y+.15,z:.45,s:.92,rz:-.35},T)}splash(s,'sea',0,0,.7,u-.3,1.8,18);shoot(s,{glow:.15});rain(T);if(u>.45)tint('#0f2f55',ease((u-.45)/.15)*.9)})
const WK=part('a4',.36),CL=part('a4',.59)
shot(at.a4-.12,(u,d,T)=>{ // a tiny island
 let s=isle('isle',T),q=ease(u/d);glide(q,[[3,10.5,24],[-.4,1,-3],40],[[1.4,5.2,13.6],[-.2,.8,-1.4],40]);Z(s,{x:-1.0,y:-.68,z:1.6,s:1,rz:1.5,res:1.4,blob:0},{...OFF,t:0,open:0,mouth:'flat'});someone(s,{x:1.0,y:-.6,z:1.6,s:.92,rz:-1.5},T);shoot(s);if(u<.35)tint('#ffffff',1-u/.35)})
shot(WK,(u,d,T)=>{ // face first
 let s=isle('isle',T);hold(u,d,[.3,.9,4.2],[.1,.5,1.2],36,.1);Z(s,{x:0,y:-.3,z:1.2,s:1,sq:-.3*Math.exp(-6*u)*Math.cos(18*u),blob:1.2,res:3},{...OFF,t:T+.5,sit:1,weed:1,open:mix(.05,.6,ease((u-.1)/.4)),noblink:1,mouth:'wobble',brow:[6,14,0],lh:[-90,214],rh:[100,190],tilt:.12*Math.sin(T*8)*Math.exp(-u)});shoot(s)})
shot(CL,(u,d,T)=>{ // still holding on
 let s=isle('isle',T);hold(u,d,[0,.62,2.7],[0,.3,1.2],32,.16);card(s,'clasp',900,300,450,150,{x:0,y:.34,z:1.25,s:.62,res:2.4,rz:.03*Math.sin(T*3),focus:1},()=>group(0,0,1,clasp));shoot(s,{blur:8})})
shot(at.a5-.1,(u,d,T)=>{ // your crush
 let s=isle('isle',T),k=ease(u/.7);look([0,1.18,2.9-.35*k],[0,1.06,1.2],31);P(s,'ruby',{x:0,y:0,z:1.2,s:1,res:4,focus:1,blob:0},{t:T,legs:'none',mouth:u>.35?'smile':'o',brow:[10,10,0],blush:.35,look:[-.2,.1],tilt:.1*ease(u/.6),lh:[-78,196],rh:[mix(78,104,k),mix(196,30,k)],rk:'open'})
 for(let i=0;i<9;i++){let a=T*.5+i*.7;halo(s,Math.cos(a)*(.7+.35*rand(i)),1.1+Math.sin(a*1.3)*.55,1.0,.22+.14*Math.sin(T*4+i*2),'#ffd6ec',.8)}shoot(s,{blur:15,glow:.3})})
shot(end('a5')-.12,(u,d,T)=>{ // oh no
 let s=isle('isle',T);look([.1,1.12,3.1],[.05,1.05,1.2],33);let k=clamp(u/.4);Z(s,{x:0,y:0,z:1.2,s:1,res:4,focus:1,blob:0,sq:.07*Math.exp(-7*u)*Math.cos(22*u)},{...OFF,t:T,noblink:1,wide:1,tiny:1,weed:1,blush:.9*k,mouth:'awk',brow:[18,18,.2],lh:[-84,150],rh:[84,150],armsFront:1});shoot(s,{blur:15})})
shot(at.a6-.05,(u,d,T)=>{ // nobody knows
 let s=isle('isle',T),q=ease(u/d);glide(q,[[0,2.2,7.5],[0,1.3,0],38],[[7,27,58],[0,1,-8],38]);let look_=Math.sin(u*2.2);Z(s,{x:-.6,y:0,z:1.6,s:1,res:2.2},{...OFF,t:T,weed:1,turn:look_*.7,look:[look_,-.3],mouth:'o',brow:[14,14,-.3]});P(s,'ruby',{x:.6,y:0,z:1.6,s:.98,res:2.2},{t:T,turn:-look_*.7,look:[-look_,-.3],mouth:'flat',brow:[12,12,-.4],lh:[-94,64]});shoot(s)})

// ---------- Getting to know each other
const seated=(s,T,a,b,y=-.12)=>{prop(s,'logseat','logseat',{x:0,y:0,z:.35});Z(s,{x:-.72,y,z:.62,s:1,res:2.6,blob:0},{...OFF,t:T,sit:1,...a});P(s,'ruby',{x:.72,y,z:.62,s:.98,res:2.6,blob:0},{t:T,sit:1,...b})}
shot(at.d1-.45,(u,d,T)=>{ // day one
 let s=isle('isle',T);hold(u,d,[0,1.35,5.2],[0,.85,.4],35,.13,.2);let v=T-part('d1',.4);seated(s,T,{look:[v>0?.9:-.7,v>0?0:-.4],turn:v>0?.6:-.4,mouth:v>1?'o':'flat',brow:[8,8,.2],blush:.5,rh:v>.9?[54,96]:[70,200],armsFront:0,sweat:v>.2},{look:[.5,-.3],turn:.3,mouth:'smile',tilt:.03*Math.sin(T*2)});shoot(s);day('DAY 1',u-.15)})
shot(at.d2-.15,(u,d,T)=>{let s=isle('isle',T);look([.25,1.08,2.75-.12*u],[.02,.94,.62],32);Z(s,{x:0,y:-.12,z:.62,s:1,res:4,focus:1,blob:0},{...OFF,t:T,sit:1,noblink:1,look:[.7*Math.sin(u*2.2),T>part('d2',.5)?.9:-.2],turn:.3,mouth:say(T,'awk','d2'),brow:[14,6,.1],blush:.8,sweat:1,lh:[-70,200],rh:[66,130],rk:'point'});shoot(s,{blur:15})})
shot(at.d3-.4,(u,d,T)=>{let s=isle('isle',T),t=T>at.d3;look([-.25,1.08,2.75-.08*u],[0,.94,.62],32);P(s,'ruby',{x:0,y:-.12,z:.62,s:1,res:4,focus:1,blob:0},{t:T,sit:1,look:[-.6,t?0:.8],turn:-.3,mouth:say(T,t?'grin':'flat','d3'),open:t?1:.6,happy:T>end('d3')-.05,brow:[t?10:0,t?10:8,0],tilt:.07*Math.sin(T*2.4),lh:[-104,t?130:200],lk:'open',rh:[74,200]});shoot(s,{blur:15})})
const F0=part('d4',.5)-.05,F1=part('d4',.83)-.05
const fire=(s,T,x,z,k=1)=>{prop(s,'twigs','twigs',{x,y:.08,z});prop(s,'flame','flame',{x,y:.1,z,s:[k*(1+.08*Math.sin(T*13)),k*(1+.16*Math.sin(T*17+1)),k],ry:.3*Math.sin(T*9)});halo(s,x,.5,z+.2,2.4*k,'#ff9a3c',.5+.06*Math.sin(T*15));lampAt(s,x,.9,z+.5,9*k+Math.sin(T*15),'#ff9a3c')}
shot(at.d4-.3,(u,d,T)=>{ // his fire
 let s=isle('dusk',T);hold(u,d,[-.5,1.2,3.7],[-.5,.72,.4],37,.12);prop(s,'twigs','twigs',{x:.2,y:.08,z:.9});Z(s,{x:-.7,y:-.22,z:.6,s:1,res:3,blob:0},{...OFF,t:T,sit:1,turn:.6,look:[.6,.9],mouth:'grin',brow:[2,2,.8],rh:[104+16*Math.sin(T*26),176],lh:[26+16*Math.sin(T*26+3),190],armsFront:1,over:()=>line(24,196,132,176,'#8a5a3c',10)});if(u>.6)smoke(s,'sm',.2,.4+.2*u,1,.35+.15*u,T,.55,'#8d86a0');shoot(s);day('DAY 9',u-.15)})
shot(F0,(u,d,T)=>{ // hers
 let s=isle('dusk',T);hold(u,d,[.3,1.2,4.0],[.1,.8,.4],36,.14);fire(s,T,-.35,.95,spring(u*1.1)*1.15);P(s,'ruby',{x:.75,y:-.22,z:.5,s:1,res:3,blob:0},{t:T,sit:1,turn:-.4,look:[-.5,.2],mouth:'grin',happy:u>.5,brow:[10,10,0],lh:[-104,120],rh:[92,60],lk:'open',rk:'open'});for(let i=0;i<6;i++)halo(s,-.35+.3*Math.sin(i*2+T*3),.7+((T*.9+i*.17)%1)*1.2,1,.07,'#ffd36b',.9);shoot(s,{glow:.3});flash(u,.1,'#ffdf9a')})
shot(F1,(u,d,T)=>{ // his smoke
 let s=isle('dusk',T);look([0,1.05,3.0],[0,.92,.6],33);Z(s,{x:0,y:-.12,z:.6,s:1,res:4,focus:1,blob:0},{...OFF,t:T,sit:1,noblink:u<.8,wide:1,soot:1,mouth:u>.35?'o':'flat',brow:[8,8,0],lh:[-70,200],rh:[70,200],look:[0,0]});let k=1-u/d;smoke(s,'s1',0,1.05+.35*u,.95,.95*k+.25,T,.9*k+.1,'#6b6480');if(u>.35)smoke(s,'s2',.02+.05*u,.85+.4*(u-.35),1.1,.16+.25*(u-.35),T,.9,'#a39cb5');shoot(s,{blur:12})})
const J0=part('d6',.52)-.1,J1=part('d6',.74)-.05
shot(at.d6-.3,(u,d,T)=>{ // a house
 let s=isle('isle',T);hold(u,d,[1.5,1.6,6.6],[.2,1.15,-1],37,.16,-.6);prop(s,'hut','hut',{x:.4,y:0,z:-1.8,s:1.25*Math.min(1.06,spring(u*1.3+.12)),ry:-.12});Z(s,{x:-1.7,y:0,z:.2,s:1,res:2.6},{...OFF,t:T,mouth:'laugh',cross:1,turn:.3});P(s,'ruby',{x:2.3,y:0,z:.1,s:.98,res:2.6},{t:T,happy:1,mouth:'grin',lh:[-112,40],lk:'open',turn:-.3});shoot(s);day('DAY 52',u-.15)})
shot(J0,(u,d,T)=>{ // a pet crab
 let s=isle('isle',T);prop(s,'hut','hut',{x:.4,y:0,z:-1.8,s:1.25,ry:-.12});look([0,.62,2.4-.12*u],[0,.42,.9],34);card(s,'crab',300,340,150,210,{x:0,y:.34+.05*Math.abs(Math.sin(T*8)),z:1,res:4,s:1.15,focus:1},()=>crab(T*.4,{hat:1}));shoot(s,{blur:14});for(let i=0;i<3;i++)group([235,330,975][i],[150,70,120][i]-20*Math.sin(T*3+i),.7*spring(u-.12*i),()=>heartShape())})
shot(J1,(u,d,T)=>{ // the handshake: clap, clap, bump
 let s=isle('isle',T);prop(s,'hut','hut',{x:.4,y:0,z:-1.8,s:1.25,ry:-.12});hold(u,d,[0,1.25,4.1],[0,.95,.5],35,.08);let b=u/.36,i=Math.floor(b),f=Math.sin((b-i)*3.14),L=[[40,40],[150,150],[60,90],[20,20]][i%4],kind=i%4===2?0:'open',bob=.07*f
 let R=[mix(104,152,1-f),L[0]];Z(s,{x:-.56,y:bob,z:.5,s:1,res:3},{...OFF,t:T,turn:.7,look:[.8,0],mouth:'laugh',rh:R,lh:i%2?[-20,150]:[-88,180],rk:kind,armsFront:1});P(s,'ruby',{x:.56,y:bob,z:.5,s:.98,res:3},{t:T,turn:-.7,look:[-.8,0],happy:i%2,mouth:'grin',lh:[-R[0],R[1]],rh:i%2?[20,150]:[88,180],lk:kind,armsFront:1})
 for(let j=0;j<5;j++)halo(s,Math.cos(j*1.25+T)*.3,1.35-(L[0]-40)/290+Math.sin(j*1.25+T)*.3,.8,.3*(1-f),'#fff0a0',.9);shoot(s)})
shot(at.d7-.45,(u,d,T)=>{ // day eighty, under the stars
 let s=isle('night',T);glide(ease(u/d),[[0,1.2,5],[0,1.0,0],38],[[0,1.75,6.4],[0,1.75,0],40]);prop(s,'logseat','logseat',{x:0,y:0,z:.5});fire(s,T,0,-.75,.9)
 Z(s,{x:-.46,y:0,z:.25,s:1,res:2.8,blob:0},{...OFF,t:T,sit:1,back:1,tilt:.13*ease((u-1)/1.2),lh:[-86,200],rh:[70,206]});P(s,'ruby',{x:.46,y:0,z:.2,s:.98,res:2.8,blob:0},{t:T,sit:1,back:1,tilt:-.16*ease((u-.8)/1.2),lh:[-70,206],rh:[86,200]});card(s,'crab',300,340,150,210,{x:1.1,y:.58,z:.5,res:2,s:.5},()=>crab(T*.2,{hat:1}))
 shoot(s,{glow:.32});day('DAY 80',u-.2);let v=(T-part('d7',.45))/.7;if(v>0&&v<1){let x=mix(980,560,v),y=mix(70,190,v);c.globalAlpha=Math.sin(v*3.14);line(x,y,x+110,y-32,'#fff6d8',5);dot(x,y,6,'#fff');c.globalAlpha=1}})

// ---------- The glasses
const L0=part('g1',.57)
shot(at.g1-.6,(u,d,T)=>{ // something glows
 let s=isle('dusk',T);s.level(.8,.75);hold(u,d,[-.6,1.35,5.2],[.2,.7,.2],36,.16);let g=ease((T-L0)/.6),x=mix(-2.2,-.85,ease(u/2));Z(s,{x,y:u<2?walkY(T):0,z:.2,s:1,res:2.8},{...OFF,t:T,...(u<2?swing(T):{lh:[-90,170],rh:[96,150],rk:'open'}),turn:.7,look:[.8,g>0?.7:0],wide:g>.3,mouth:g>.3?'o':'smile',brow:g>.3?[14,14,0]:[0,0,0]});prop(s,'sandpile','sandpile',{x:1.15,y:0,z:1});halo(s,1.15,.28,1.25,1.9*g,'#ffe45a',.9);halo(s,1.15,.3,1.3,.7*g,'#ffffff',.8);if(g>0)motes(s,1.15,.3,1.2,T,1.1*g);lampAt(s,1.15,.8,1.5,6*g,'#ffe45a');shoot(s,{glow:.28});day('DAY 97',u-.2)})
shot(part('g1',.76),(u,d,T)=>{ // half buried
 let s=isle('dusk',T);s.level(.65,.6);hold(u,d,[.3,.85,2.3],[0,.3,.9],33,.22,-.3);let r=ease((u-.2)/1);glassesAt(s,0,.3+.1*r,.98,.9,T,{rz:.32-.2*r,res:4});prop(s,'sandpile','sandpile',{x:0,y:.0,z:.62});prop(s,'sandpile2','sandpile',{x:.1,y:-.08,z:1.35,s:.7});motes(s,0,.35,1.1,T,1,10);lampAt(s,0,.9,1.4,2.5,'#ffe45a');shoot(s,{glow:.36})})
const O0=part('g2',.62)
shot(at.g2-.2,(u,d,T)=>{ // he puts them on
 let s=isle('dusk',T);s.level(.8,.7);let k=clamp((T-at.g2-.05)/.95),on=clamp((T-at.g2-1)/.4);look([0,1.18,2.9-.45*ease(u/d)],[0,1.04,.6],33,shake(Math.max(0,T-at.g2-1),.03,2));Z(s,{x:0,y:.12*on*(1+.3*Math.sin(T*5)),z:.6,s:1,res:4,focus:1,blob:0},{t:T,noblink:1,...zippzyGlasses(1-k),mouth:on>.3?'grin':'flat',brow:[10+8*on,10+8*on,0]})
 halo(s,0,1.1,.3,2.2+1.6*on,'#ffe45a',.35+.5*on);motes(s,0,.3,.9,T,1.5,16);shoot(s,{blur:14,glow:.3});if(on>0){rays(600,300,T,'#fff0a0',22,.4*on);for(let i=0;i<2;i++)bolt([600+(i?1:-1)*150,240],[600+(i?1:-1)*(420+60*Math.sin(T*9)),90+260*rand(i+Math.floor(T*10))],T+i,'#ffd91a',.55)}flash(T-at.g2-1,.3,'#fff3b0')})
shot(at.g3-.14,(u,d,T)=>{ // up!
 let s=isle('dusk',T),y=.2+9*u*u+2.5*u,cy=mix(1.2,y+.6,clamp(u*2.2));look([.4,Math.max(.8,cy-1.6+shake(u,.12,4)),5.6],[0,cy+.3,.4],44,.06*Math.sin(u*6));Z(s,{x:.1*Math.sin(u*7),y,z:.6,s:1,res:3.4,blob:0,sq:.12*Math.exp(-3*u)},{t:T,noblink:1,mouth:say(T,.9,'g3')>.2?'laugh':'grin',brow:[16,16,0],lh:[-90,190],rh:[56,-96],armFront:1,legs:'fly'});for(let i=0;i<7;i++)halo(s,.08*Math.sin(i+T*20),y-.2-i*.34,.55,.8-.08*i,'#ffe45a',.8-.1*i);splash(s,'up',0,.05,.7,u,.9,16);shoot(s,{glow:.3});flash(u,.14,'#fff3b0');rays(600,360,T,'#fff6d8',18,.25)})
shot(end('g3')+.12,(u,d,T)=>{ // circling the island. Home is on the horizon
 let s=isle('dusk',T,1),q=u/d,L=clamp((T-part('g4',.55))/.7);glide(ease(q),[[-5,12.5,25],[1,7.5,4],38],[[-2,9.4,22],[7,7.4,-30],36]);let a=mix(-2.6,.2,ease(u/1.5));Z(s,{x:-3+4.2*ease(u/1.3),y:8.1+.25*Math.sin(T*2.2),z:12.5,s:1.35,res:3,blob:0,rz:-.35*(1-ease(u/1.4))},{t:T,noblink:1,legs:u<1.2?'fly':'stand',turn:.7,mouth:L>.3?'o':'laugh',brow:L>.3?[14,14,-.3]:[12,12,0],lh:[-116,90],rh:[118,L>.2?96:60],rk:L>.2?'point':'open',lk:'open'});for(let i=0;i<5;i++)halo(s,-3+4.2*ease(u/1.3),7.9-i*.28,12.4,.7-.1*i,'#ffe45a',.6-.1*i);shoot(s,{glow:.28})
 // what he is picturing
 let k=spring((T-part('g4',.3))*1.1);if(k>0){for(let [x,y,r] of [[505,300,11],[455,262,17]])dot(x,y,r*k,'#fffdf6',K,5);group(270,190,k,()=>{for(let [x,y,r] of [[-120,10,70],[-50,-52,84],[50,-56,84],[126,6,72],[54,54,82],[-54,54,82]])dot(x,y,r+4,K);for(let [x,y,r] of [[-120,10,70],[-50,-52,84],[50,-56,84],[126,6,72],[54,54,82],[-54,54,82],[0,0,90]])dot(x,y,r-2,'#fffdf6');let b=5*Math.sin(T*4);person('zippzy',{x:-44,y:-18+b,s:.42,t:T,legs:'none',mouth:'grin',rh:[108,120],lh:[-70,190],shadow:0});person('ruby',{x:52,y:-10+b,s:.41,t:T,legs:'none',happy:1,mouth:'grin',lh:[-112,118],rh:[80,40],rk:'open',shadow:0})})}})
shot(at.g5-.35,(u,d,T)=>{ // Ruby
 let s=isle('dusk',T);hold(u,d,[-.3,1.4,5.1],[0,.95,.3],36,.12,.3);let v=ease(u/.8),h=T>at.g5+.3;Z(s,{x:-.95,y:0,z:.4,s:1,res:2.8,sq:-.1*Math.exp(-6*u)},{...OFF,t:T,noblink:h,wide:h,tiny:h,turn:h?.7:-.2,look:[h?.8:-.4,0],mouth:h?'gasp':'smile',brow:h?[18,18,0]:[4,4,0],lh:h?[-46,190]:[-84,170],rh:h?[46,190]:[84,170]});if(!h)glassesAt(s,-.68,.52,.62,.42,T,{glow:.6,res:3})
 let x=mix(2.9,1.0,v);P(s,'ruby',{x,y:v<1?walkY(T):0,z:.45,s:.98,res:2.8},{t:T,...(v<1?{legs:'walk'}:{}),turn:-.6,look:[-.7,0],mouth:say(T,'smile','g5'),brow:[10,10,0],lh:[-92,132],rh:[104,132],armsFront:1});for(let q of [-1,1])prop(s,'cup'+q,'cococup',{x:x+q*.36,y:.66+(v<1?walkY(T):0),z:.72});card(s,'crab',300,340,150,210,{x:x-.05,y:1.52+(v<1?walkY(T):0),z:.5,res:2,s:.5},()=>crab(T*.4,{hat:1}));shoot(s,{glow:.24})})
const M0=part('g6',.21),M1=part('g6',.63)
shot(at.g6-.3,(u,d,T)=>{ // he thinks
 let s=isle('dusk',T);look([.1,1.12,2.85-.1*u],[0,1.03,.6],32);Z(s,{x:0,y:0,z:.6,s:1,res:4,focus:1,blob:0},{...OFF,t:T,turn:.4,look:[.7,.1],mouth:'flat',brow:[8,8,-.5],lh:[-50,196],rh:[50,196]});shoot(s,{blur:15})})
shot(M0,(u,d,T)=>{ // her table, and his
 let s=world('cafe');level(s,.75,.6,'#b9c4f2','#dfe4ff');s.lamp.intensity=0;s.sunAt(0,0,-1);hold(u,d,[-1.7,1.75,5.9],[-.1,.9,-1.2],43,.1,.25);Z(s,{x:-2.9,y:.12,z:1.25,s:1,res:2.8,blob:0},{...OFF,t:T,legs:'none',turn:.6,look:[.9,-.1],mouth:'sad',brow:[8,8,-.8],lh:[-60,176],rh:[60,176]});prop(s,'tray','tray',{x:-2.85,y:.83,z:1.8})
 for(let [id,x,z,t] of [['maya',2.7,-1.75,.7],['ruby',3.8,-1.75,0],['h',4.9,-1.75,-.7]])P(s,id,{x,y:.12,z,s:1,blob:0,res:2.2},{t:T+x,legs:'none',turn:t,look:[t,0],happy:1,mouth:'grin',tilt:.06*Math.sin(T*5+x),lh:[-60,150],rh:[70,120],rk:'open'});shoot(s);tint('#3b3f8a',.2);c.save();c.globalAlpha=1;box(-20,-20,1240,715,0,radial(600,337,760,'#fff0','#fff0','#ffffffcc'));c.restore();flash(u,.25)})
shot(M1,(u,d,T)=>{ // all of this
 let s=isle('dusk',T);s.level(.95,.9);hold(u,d,[-1.9,1.5,4.9],[-.2,1,0],36,.1,.6);prop(s,'hut','hut',{x:2.3,y:0,z:-2.4,s:1.15,ry:-.3});Z(s,{x:-1.05,y:0,z:.9,s:1,res:3},{...OFF,t:T,turn:.6,look:[.9,0],mouth:'sad',brow:[10,10,-.8],lh:[-48,196],rh:[48,196]});P(s,'ruby',{x:1.1,y:.09*Math.abs(Math.sin(T*6)),z:-.7,s:.98,res:2.6},{t:T,happy:1,mouth:'grin',lh:[-104,70+20*Math.sin(T*6)],rh:[104,70-20*Math.sin(T*6)],lk:'open',rk:'open',tilt:.08*Math.sin(T*6)});card(s,'crab',300,340,150,210,{x:2.1,y:.3+.1*Math.abs(Math.sin(T*6)),z:-.4,res:2,s:.8},()=>crab(T*.5,{hat:1}));shoot(s,{glow:.3})})
const N0=end('g7')-.32
shot(at.g7-.4,(u,d,T)=>{let s=isle('dusk',T);look([0,1.12,2.9],[0,1.03,.6],33);Z(s,{x:0,y:0,z:.6,s:1,res:4,focus:1,blob:0},{...OFF,t:T,noblink:1,look:[T<at.g7+.35?-.8:.3,-.2],mouth:say(T,'awk','g7'),brow:[16,8,.1],blush:.5,sweat:1,lh:[-40,200],rh:[40,200]});shoot(s,{blur:15})})
shot(N0,(u,d,T)=>{ // behind his back
 let s=isle('dusk',T);s.level(.8,.8);hold(u,d,[.1,1.15,4.1],[0,.8,.6],35,.14);Z(s,{x:0,y:0,z:.6,s:1,res:3.6,blob:0},{...OFF,t:T,back:1,armsFront:1,lh:[-20,176],rh:[22,176]});glassesAt(s,0,.42,.82,.72,T,{glow:.8,res:4,rz:.06*Math.sin(T*5)});motes(s,0,.4,.85,T,.8,9);shoot(s,{glow:.3})})

// ---------- Day 100
const BOOM=part('z1',.73)
const rocksFly=(s,T,t0,n=12)=>{for(let i=0;i<n;i++){let u=(T-t0-.13*i);if(u<0)continue;u=u%2.6;let vx=(rand(i)-.42)*6,vz=2+3.2*rand(i+7),y=6.8+(5+3*rand(i+3))*u-4.6*u*u;if(y<0)continue;let x=-3.2+vx*u,z=-13+vz*u;prop(s,'lr'+i,'lavarock',{x,y,z,s:.8+1.1*rand(i+5),rx:u*5,rz:u*4});halo(s,x,y,z+.1,1.5+rand(i),'#ff8a2a',.7);halo(s,x-vx*.05,y+.35,z-.1,.9,'#6a4a55',.5,false)}}
const plume=(s,T,k=1)=>{for(let i=0;i<14;i++){let q=((T*.35+i/14)%1);halo(s,-3.2+(rand(i)-.5)*2.4*q+1.6*q*q,7+7.5*q*k,-13.1,(2.2+4*q)*k,i%3?'#4a2f42':'#74485a',.85*(1-q*q)*k,false)}halo(s,-3.2,7.2,-12.4,(4.2+.5*Math.sin(T*9))*k,'#ff7a22',.85);halo(s,-3.2,7.4,-12.2,2.2*k,'#ffe08a',.8)}
const quake=(T,a=.03)=>[a*Math.sin(T*47),a*Math.sin(T*59+1)]
shot(at.z1-.5,(u,d,T)=>{ // the mountain wakes up
 let b=T-BOOM,s=isle(b>0?'blast':'isle',T),[jx,jy]=quake(T,b>0?.07*Math.exp(-b)+.02:.012*clamp(u-.4));glide(ease(b/.5),[[1.4,1.5,6.4],[-.3,1.7,-3],40],[[1.8,1.0,8.4],[-1.1,3.9,-6],48]);view.position.x+=jx;view.position.y+=jy;view.updateMatrixWorld()
 if(b>0){plume(s,T,Math.min(1.15,.35+1.4*b));rocksFly(s,T,BOOM,14)}let j=b>0?.35*Math.exp(-3*b)*Math.abs(Math.sin(b*7)):0
 Z(s,{x:-.1,y:j,z:.7,s:1,res:2.4},{...OFF,t:T,noblink:b>0,...(b>0?{back:1,lh:[-118,60],rh:[118,60],lk:'open',rk:'open'}:{turn:u>1?-.7:.3,look:[u>1?-.9:.3,-.4],mouth:u>1?'o':'smile',brow:u>1?[14,14,0]:[0,0,0],tilt:.03*Math.sin(T*3)})});P(s,'ruby',{x:1.35,y:j*.8,z:.6,s:.98,res:2.4},{t:T,noblink:b>0,...(b>0?{back:1,lh:[-118,70],rh:[118,70],lk:'open',rk:'open'}:{turn:-.5,look:[-.8,-.1],mouth:'smile'})})
 card(s,'crab',300,340,150,210,{x:2.5,y:.28+j,z:.7,res:2,s:.6},()=>crab(T*(b>0?2:.4),{hat:1}));shoot(s,{glow:.24});day('DAY 100',u-.15);flash(b,.3,'#ffdf9a')})
shot(at.z2-.12,(u,d,T)=>{ // trapped
 let s=isle('blast',T),[jx,jy]=quake(T,.025);look([.9+jx,1.5+jy,5.4-.4*u],[.2,1.05,0],42,.03);plume(s,T);rocksFly(s,T,BOOM,14);P(s,'ruby',{x:.55,y:0,z:.6,s:1,res:3},{t:T,noblink:1,wide:1,turn:-.4,look:[-.7,0],mouth:say(T,.8,'z2')>.15?'shout':'gasp',brow:[16,16,-.5],lh:[-112,60],rh:[112,50],lk:'open',rk:'open',sweat:1});Z(s,{x:-.75,y:0,z:.6,s:1,res:3},{...OFF,t:T,noblink:1,wide:1,turn:.4,look:[.8*Math.sin(u*5),0],mouth:'awk',brow:[16,16,-.4],lh:[-90,160],rh:[90,160],sweat:1})
 card(s,'crab',300,340,150,210,{x:.5,y:1.53,z:.62,res:2,s:.5},()=>crab(T*1.6,{hat:1}));[[-2.9,1.3,1.1],[-3.4,-.4,1.4],[-2.2,2.5,.7],[-1.6,-1.6,1.1]].forEach(([x,z,k],i)=>{prop(s,'lp'+i,'lavapool',{x:x+.25*u,y:.01+.012*i,z,s:[k*(1+.12*u),1,k*.7]});halo(s,x+.25*u,.35,z,2.2*k,'#ff7a22',.55+.1*Math.sin(T*6+i))});prop(s,'fin','fin',{x:6.4-1.2*u,y:-.15,z:-9.8,s:1.5,ry:3.0});shoot(s,{glow:.26})})
const HANDS=part('z3',.7)
shot(at.z3-.2,(u,d,T)=>{ // the glasses go back on
 let s=isle('blast',T),[jx,jy]=quake(T,.012),k=clamp((T-at.z3-.1)/.85),on=clamp((T-at.z3-.95)/.3);look([jx,1.18+jy,2.9-.4*ease(u/d)],[0,1.04,.6],33);plume(s,T);Z(s,{x:0,y:0,z:.6,s:1,res:4,focus:1,blob:0},{t:T,noblink:1,...zippzyGlasses(1-k),mouth:on>.3?'smirk':'flat',look:[.5*(1-k),0],brow:[6,6,.7]});halo(s,0,1.1,.3,2.2+1.2*on,'#ffe45a',.3+.5*on);motes(s,0,.3,.9,T,1.4,12);shoot(s,{blur:14,glow:.28});flash(T-at.z3-.95,.25,'#fff3b0')})
shot(HANDS,(u,d,T)=>{ // you take her hand
 let s=isle('blast',T),[jx,jy]=quake(T,.012);hold(u,d,[jx,.75+jy,2.7],[0,.5,1.2],32,.18);let k=ease(u/.4);plume(s,T);halo(s,0,.55,1.1,2.2*k,'#ffe45a',.7*k);card(s,'clasp',900,300,450,150,{x:0,y:.52-.12*(1-k),z:1.25,s:.62,res:2.4,rz:.02*Math.sin(T*9),focus:1},()=>group(0,0,1,clasp));motes(s,0,.3,1.3,T,1.4,12);shoot(s,{blur:8,glow:.28})})
// Both of them in the air, hand in hand, with Pinchy on her head. (x, y, z) is the point between them.
const pair=(s,T,x,y,z,k,zp={},rp={},rz=-.12,res=2.8)=>{let b=.05*Math.sin(T*3)*k;Z(s,{x:x+.52*k,y:y+b,z,s:k,rz,blob:0,res},{t:T,noblink:1,legs:'fly',lh:[-150,120],rh:[70,-90],armFront:1,mouth:'laugh',brow:[12,12,0],...zp});P(s,'ruby',{x:x-.52*k,y:y+b*.6-.04*k,z:z-.05,s:.98*k,rz,blob:0,res},{t:T,noblink:1,legs:'fly',rh:[150,132],lh:[-118,40],lk:'open',mouth:'grin',brow:[12,12,0],...rp})
 card(s,'crab',300,340,150,210,{x:x-.52*k-Math.sin(rz)*.55*k,y:y+b*.6+.98*k+.5*k*Math.cos(rz),z:z-.02,res:2,s:.5*k,rz},()=>crab(T*1.4,{hat:1}));for(let i=0;i<6;i++)halo(s,x+.5*k,y-.15-i*.32*k,z-.1,(.6-.07*i)*k,'#ffe45a',.75-.1*i)}
const SUN=part('z4',.5)
shot(at.z4-.3,(u,d,T)=>{ // up and out, as the beach goes under
 let s=isle('blast',T),v=Math.max(0,u-.16),y=.1+2.2*v+7.5*v*v,[jx,jy]=quake(T,.04);look([.6+jx,1.0+.5*y+jy,7.6+.4*y],[-.2,1.3+.86*y,-.5],48,.05*Math.sin(u*5));plume(s,T,1.2);rocksFly(s,T,BOOM,14);[[-1.6,1.3,1.4],[-3,-.4,1.6],[1.9,1.6,1.1],[.2,-1.6,1.5]].forEach(([x,z,k],i)=>{prop(s,'lp'+i,'lavapool',{x,y:.01+.012*i,z,s:[k*(1+.5*u),1,k*(.8+.4*u)]});halo(s,x,.4,z,2.4*k,'#ff7a22',.55)});pair(s,T,.2,y,.8,1,{mouth:say(T,.9,'z4')>.2?'laugh':'grin'},{mouth:'shout',wide:1},-.04);shoot(s,{glow:.28});rays(600,360,T,'#fff0c0',18,.25);flash(u-.12,.14,'#fff3b0')})
const heaven=(T,n=12,v=1)=>{let s=isle('isle',T,1);s.patch.visible=false;s.city.scale.y=3.2;for(let i=0;i<n;i++){let z=((rand(i)*70+T*9*v)%70)-62,x=(rand(i+20)-.5)*46;if(Math.abs(x)<9)x+=x<0?-9:9;prop(s,'cl'+i,'cloud',{x:x+20,y:19.5+4*rand(i+40),z:z,s:1.4+1.5*rand(i+60)})}return s}
shot(SUN,(u,d,T)=>{ // above the clouds. The city is straight ahead
 let s=heaven(T,14,1.4),q=u/d;look([18.4,25.2-.3*q,14],[20.6,24.1,-4],44,.05*Math.sin(T*1.5));pair(s,T,mix(18.2,20.6,ease(u/1.4)),mix(21.4,24.1,ease(u/1.1)),4,1.25,{},{happy:1},-.16);for(let i=0;i<7;i++)halo(s,20+4*(rand(i)-.5)*6*u,23+3*(rand(i+3)-.5)*4*u,6,2.6*(1-u),'#ffffff',.8*(1-u)*(u<1),false);shoot(s,{glow:.28});flash(u,.3)})
shot(at.z5-.3,(u,d,T)=>{ // wait
 let s=heaven(T,14,.7);look([19.7,25.05,9.0-.15*u],[19.75,24.95,4],33,.02*Math.sin(T*2));let t=T>at.z5;pair(s,T,20.25,24,4,1,{mouth:'grin'},{mouth:say(T,'flat','z5'),wide:0,turn:.5,look:[.9,-.1],brow:t?[2,16,.3]:[6,6,0],open:t?.85:.7},-.05,4);shoot(s,{glow:.2})})
shot(at.z6-.55,(u,d,T)=>{ // sand
 let s=heaven(T,14,.7);look([20.75,25.1,8.4-.12*u],[20.7,25.0,4],33,.02*Math.sin(T*2));pair(s,T,20.25,24,4,1,{glasses:'up',rh:[96,176],turn:-.2,look:[T>part('z6',.6)?.7:-.8,-.1],open:1,mouth:say(T,'awk','z6'),brow:[16,8,.1],blush:.7,sweat:1},{mouth:'flat',turn:.5,look:[.9,0],open:.65},-.05,4);shoot(s,{glow:.2})})
shot(end('z6')+.35,(u,d,T)=>{ // home
 let s=heaven(T,14,1);s.level(1.05,1);look([20,26.4,16],[27,20.2,-30],38,.03*Math.sin(T));let q=u/2.3;pair(s,T,mix(20.5,24.4,ease(q)),mix(23.4,22.6,q),mix(6,-24,ease(q)),1.2,{back:1},{back:1},-.2,2);shoot(s,{glow:.28})})

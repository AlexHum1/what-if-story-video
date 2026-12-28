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
const isle=(n,T)=>{let s=world(n);level(s);s.lamp.intensity=0;s.tide(T);return s}
const glassesAt=(s,x,y,z,k,T,o={})=>{let g=o.glow??1;halo(s,x,y,z-.06,1.5*k,'#ffe45a',.75*g*(.85+.15*Math.sin(T*6)));halo(s,x,y,z-.05,.7*k,'#ffffff',.7*g);card(s,'gl',260,150,130,75,{x,y,z,s:k,res:o.res||3,rz:o.rz||0},()=>looseGlasses())}
const motes=(s,x,y,z,T,k=1,n=12,col='#ffe45a')=>{for(let i=0;i<n;i++){let q=(T*.5+rand(i))%1,a=rand(i+20)*6.28+T*.6;halo(s,x+Math.cos(a)*(.25+.4*rand(i+5))*k,y+q*1.1*k,z+Math.sin(a)*.3*k,.16*k,col,.9*Math.sin(q*3.14))}}

// ---------- The hook
const W0=at.h1,B0=part('h1',.46),K0=part('h1',.77)
shot(0,(u,d,T)=>{ // a giant wave
 let s=world('storm');level(s);s.sea(T*1.3);let q=u/d,z=mix(-17,-6.2,q*q*.5+q*.5),y=ride(s,0,0,T*1.3)
 look([2.6-.8*q,.75+.2*q+shake((u*3)%1,.02,3),6.6],[-.2,2.5+.8*q,-3],54,.07*Math.sin(T*3))
 prop(s,'surge','surge',{x:0,y:-1.6+1.4*q,z,s:[1,.72+.34*q,1]})
 let r=.12*Math.sin(T*3.1)+.22*q,B={x:0,y:y+.35+.5*q,z:0,rz:r,ry:.35,rx:.25*q};prop(s,'stern','stern',B);prop(s,'bow','bow',B)
 Z(s,{x:1.1,y:y+.72+1.1*r+.5*q,z:.3,s:.92,rz:r*.7,blob:0,res:2.6},{...OFF,t:T,noblink:1,wide:1,look:[-.4,-1],mouth:'shout',brow:[18,18,0],lh:[-116,30],rh:[112,20],lk:'open',rk:'open',tilt:-.12,sweat:1})
 someone(s,{x:.1,y:y+.72+.1*r+.5*q,z:.25,s:.88,rz:r*.7},T);for(let i=0;i<4;i++)foamAt(s,-2+i*1.3,y+.1,1,1,T+i)
 shoot(s,{glow:.16});rain(T);thunder(T,.32)})
shot(B0-.12,(u,d,T)=>{ // the boat breaks
 let s=world('storm');level(s);s.sea(T*1.3);let q=ease(u/.8),j=shake(u,.25,4);look([.4+j,1.5+j,6.2-.6*u],[0,1.35,0],50,.12+j*.3)
 prop(s,'surge','surge',{x:2,y:-3.4,z:-7,s:[1,.9,1]});prop(s,'stern','stern',{x:-.5-1.1*q,y:.2+.4*q,z:-.2,rz:-.75*q,ry:.25});prop(s,'bow','bow',{x:.5+1.2*q,y:.2+.5*q,z:-.2,rz:.85*q,ry:.25})
 for(let i=0;i<13;i++){let v=2+3.4*rand(i),a=(rand(i+20)-.5)*5;prop(s,'pk'+i,'plank',{x:a*u*1.2,y:.7+v*u-3.4*u*u,z:.6+2.4*rand(i+3)*u,s:.35+.6*rand(i+9),rx:u*7*rand(i),rz:i+u*8,ry:i})}
 splash(s,'bb',0,0,.6,u,1.5,18)
 let y=1.3+3.0*u-2.7*u*u;Z(s,{x:.75+.9*u,y:y-.3,z:.9,s:.95,rz:-1.9*u,blob:0,res:3},{...OFF,t:T,noblink:1,wide:1,tiny:1,mouth:'shout',brow:[20,20,0],lh:[-124,40],rh:[124,30],lk:'open',rk:'open',legs:'fly'});someone(s,{x:-.95-.9*u,y:y-.1,z:.7,s:.9,rz:1.6*u},T)
 shoot(s,{glow:.16});rain(T);flash(u,.14)})
shot(K0-.1,(u,d,T)=>{ // the shark
 let s=world('storm');level(s);s.sea(T*1.3);let q=ease((u+.08)/.38),v=clamp(u/.5),j=shake(Math.max(0,u-.25),.12,4);look([j,.95+j,5],[0,1.05,0],48,-.05)
 let z=mix(-3.4,1.5,v*v),y=-1.75+1.75*q;put(s,'shark',()=>group(0,40,1,()=>shark(clamp((u-.08)/.35)*(1-.0*u))),{x:.1,y,z,s:1.5,res:2.4,blob:0,rz:.08*Math.sin(u*9)});splash(s,'sk',.1,-.05,z+.3,u,1.35,18);for(let i=0;i<7;i++)foamAt(s,-2.4+i*.8,-.05,z+.35,1.5,T+i)
 shoot(s,{glow:.14});rain(T);thunder(T,K0-.1)})
shot(at.h2-.08,(u,d,T)=>{ // SWIM!
 let s=world('storm');level(s);s.sea(T*1.3);let k=1-Math.exp(-14*u);look([0,.72,2.7-.45*k],[0,.72,0],38,.05*Math.sin(u*40)*Math.exp(-5*u))
 prop(s,'fin','fin',{x:-1.5+.5*u,y:-.05,z:-2.6,s:1.1,ry:-.5});Z(s,{x:0,y:-.52+.05*Math.sin(T*9),z:.1,s:1,res:4,blob:0,focus:1},{...OFF,t:T,noblink:1,legs:'none',wide:1,mouth:say(T,.9,'h2')>.15?'shout':'gasp',brow:[16,16,-.4],lh:[-128,90],rh:[128,80],lk:'open',rk:'open'})
 for(let i=0;i<8;i++)foamAt(s,-1.4+i*.4,.02,.5,.9,T+i);shoot(s,{blur:9});rays(600,320,T,'#ffffff',30,.5);rain(T,.4);flash(u,.12)})
const G0=at.h3,G1=part('h3',.28),G2=part('h3',.53)
shot(G0-.12,(u,d,T)=>{ // a hand, any hand
 let s=world('storm');level(s);s.sea(T*1.3);let k=ease(u/.45);look([0,.75,3.0-.3*k],[0,.55,0],34,-.04)
 let X=mix(.75,.14,k);card(s,'armA',520,150,470,75,{x:-X+.1,y:.62+.1*(1-k),z:.2,res:2,s:.95,rz:.22},()=>{limb(-460,20,-250,-20,-20,0,44,'#f8f5ff','#cdbff0','#fff');group(0,0,1.7,()=>hand(0,0,k<1?'open':0,1))})
 card(s,'armB',520,150,50,75,{x:X-.02,y:.66-.12*(1-k),z:.15,res:2,s:.95,rz:.2},()=>{limb(460,20,250,-20,20,0,58,'#ffc21a','#d98a10','#ffee9a');group(0,0,1.7,()=>hand(0,0,k<1?'open':0,-1))})
 if(k>.95){halo(s,0,.65,.1,.9,'#ffffff',.5*Math.exp(-3*(u-.45)))}for(let i=0;i<9;i++)foamAt(s,-1.6+i*.4,.05,.45,1,T+i);splash(s,'ga',0,.1,.4,u-.3,.7,12);shoot(s,{glow:.15});rain(T,.45)})
shot(G1,(u,d,T)=>{ // kicking away from the shark
 let s=world('storm');level(s);s.sea(T*1.3);let x=-1.3+2.1*u;look([x*.55+.2,1.15,5.2],[x*.55-.1,.5,0],42,.05*Math.sin(T*5))
 let y=ride(s,x,0,T*1.3);Z(s,{x:x+.55,y:y-.42,z:.2,s:.95,rz:-.95,blob:0,res:2.6},{...OFF,t:T,noblink:1,wide:1,look:[-.6,.2],mouth:'grin',brow:[14,14,.6],legs:'none',lh:[-90,170],rh:[60+70*Math.sin(T*14),70+60*Math.cos(T*14)],rk:'open',armFront:1})
 someone(s,{x:x-.45,y:y-.55,z:.05,s:.88,rz:-.95},T);for(let i=0;i<8;i++)foamAt(s,x-1.3+i*.36,y+.05,.5,1,T+i);splash(s,'kk'+Math.floor(T*4)%3,x-1.3,y,.4,(T*4%1)/2,.6,8)
 let fx=x-2.6+.35*u,j=.5+.5*Math.sin(T*11);put(s,'shark',()=>group(0,40,1,()=>shark(j)),{x:fx,y:y-.72,z:-.35,s:1.15,res:2,blob:0,rz:-.1});for(let i=0;i<4;i++)foamAt(s,fx-.6+i*.4,y+.05,.1,1.1,T+i)
 shoot(s,{glow:.15});rain(T)})
shot(G2,(u,d,T)=>{ // the wave throws them at a tiny island
 let s=isle('isle',T),q=u/d;glide(ease(q),[[4,13,27],[0,.5,-1],40],[[2.4,5.2,15],[0,.5,-.4],40]);let a=mix(0,1,q),z=mix(16,4.2,a),y=.3+5.2*Math.sin(3.14*Math.min(1,a*1.02))
 Z(s,{x:.7,y,z,s:1.15,rz:-u*9,blob:0,res:2.4},{...OFF,t:T,noblink:1,wide:1,mouth:'shout',lh:[-124,40],rh:[124,30],lk:'open',rk:'open',legs:'fly'});someone(s,{x:-.6,y:y+.4,z:z-.2,s:1.05,rz:u*8},T);for(let i=0;i<9;i++)splash(s,'wa'+i%3+'_',(i%3-1)*.8,.0,mix(14,9,i/9),u-.06*i,1.3,8)
 shoot(s)})
shot(end('h3')-.32,(u,d,T)=>{ // face first
 let s=isle('isle',T);hold(u,d,[.3,.9,4.2],[.1,.5,1.2],36,.1);let k=ease((u-.2)/.3);Z(s,{x:0,y:-.38+.12*(1-k),z:1.2,s:1,rz:.0,sq:-.35*Math.exp(-6*u)*Math.cos(18*u),blob:1.2,res:3},{...OFF,t:T,sit:1,noblink:1,weed:1,open:.6,mouth:'wobble',brow:[6,14,0],lh:[-90,214],rh:[100,190],tilt:.12*Math.sin(T*8)*Math.exp(-u)});splash(s,'lf',0,.05,1.3,u,.6,14);shoot(s)})
const C0=part('h4',.55)
shot(at.h4-.1,(u,d,T)=>{ // still holding on
 let s=isle('isle',T);hold(u,d,[0,.62,2.7],[0,.3,1.2],32,.16);card(s,'clasp',900,300,450,150,{x:0,y:.34,z:1.25,s:.62,res:2.4,rz:.03*Math.sin(T*3),focus:1},()=>group(0,0,1,clasp));shoot(s,{blur:8})})
shot(C0-.12,(u,d,T)=>{ // your crush
 let s=isle('isle',T),k=ease(u/.7);look([0,1.18,2.9-.35*k],[0,1.06,1.2],31);P(s,'ruby',{x:0,y:0,z:1.2,s:1,res:4,focus:1,blob:0},{t:T,legs:'none',mouth:u>.35?'smile':'o',brow:[10,10,0],blush:.35,look:[-.2,.1],tilt:.1*ease(u/.6),lh:[-78,196],rh:[mix(78,104,k),mix(196,30,k)],rk:'open',armsFront:0})
 for(let i=0;i<9;i++){let a=T*.5+i*.7;halo(s,Math.cos(a)*(.7+.35*rand(i)),1.1+Math.sin(a*1.3)*.55,1.0,.22+.14*Math.sin(T*4+i*2),'#ffd6ec',.8)}shoot(s,{blur:15,glow:.3})})
shot(end('h4')+.02,(u,d,T)=>{ // oh no
 let s=isle('isle',T);look([.1,1.12,3.1],[.05,1.05,1.2],33);let k=clamp(u/.4);Z(s,{x:0,y:0,z:1.2,s:1,res:4,focus:1,blob:0,sq:.07*Math.exp(-7*u)*Math.cos(22*u)},{...OFF,t:T,noblink:1,wide:1,tiny:1,weed:1,blush:.9*k,mouth:'awk',brow:[18,18,.2],lh:[-84,150],rh:[84,150],armsFront:1});shoot(s,{blur:15})})
const H0=part('h5',.58)
shot(at.h5-.12,(u,d,T)=>{ // the sign
 let s=isle('isle',T);hold(u,d,[-.2,1.35,4.9],[-.1,1.05,0],37,.2);prop(s,'post','post',{x:0,y:0,z:-.6,s:1.05,rz:-.05});Z(s,{x:-1.55,y:0,z:.1,s:1,res:2.6},{...OFF,t:T,turn:.8,look:[1,-.2],mouth:'flat',brow:[10,4,.2],weed:1});P(s,'ruby',{x:1.55,y:0,z:.1,s:.98,res:2.6},{t:T,turn:-.8,look:[-1,-.2],mouth:'o',brow:[8,8,0],rh:[94,64],rk:0});shoot(s)})
shot(H0-.06,(u,d,T)=>{ // one hundred days
 let s=isle('isle',T),q=1-Math.exp(-2.6*Math.max(0,u-.25));glide(q,[[0,1.6,6.2],[0,1.5,0],38],[[3,11.5,30],[0,1.2,-1],36]);let k=mix(1,3.1,q)
 W3.numeral(s,'n',100,{x:0,y:1.75+3.4*q,z:.3,h:1.25*k,pop:spring(u*1.2),spin:.2*Math.exp(-4*u)*Math.sin(u*9),rz:-.03});Z(s,{x:-.6,y:0,z:1.6,s:1,res:2},{...OFF,t:T,wide:1,noblink:1,look:[.2,-1],mouth:'gasp',brow:[16,16,0]});P(s,'ruby',{x:.6,y:0,z:1.6,s:.98,res:2},{t:T,wide:1,noblink:1,look:[-.2,-1],mouth:'gasp',brow:[16,16,0]});shoot(s,{glow:.24});flash(u-.04,.16,'#fff3b0')})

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
const X0=part('d5',.31)-.1,X1=part('d5',.67)
shot(at.d5-.3,(u,d,T)=>{ // dinner on a rock
 let s=isle('isle',T);hold(u,d,[.1,.8,3.3],[.1,.42,.9],36,.12);let q=ease((T-X0+.35)/.7),run=T>X0+.35?(T-X0-.35)*2.6:0;prop(s,'slab','slab',{x:.1,y:0,z:.72});let on=q>.95;if(!on)card(s,'fish',220,120,110,60,{x:.1,y:.36,z:1.0,res:3},()=>group(0,0,1,()=>{path('M-70 0Q-20 -44 46 -4L82 -30V30L46 6Q-20 42 -70 0Z','#ffc04d',K,6);dot(-38,-6,6,K)}))
 card(s,'crab',300,340,150,210,{x:mix(1.9,.12,q)+run,y:.3,z:1.15,res:3,s:.9},()=>crab(T,{fish:on}));P(s,'ruby',{x:-.55,y:0,z:-1.6,s:1,res:2},{t:T,turn:-.3,happy:1,mouth:'grin'});Z(s,{x:1.4,y:0,z:-1.7,s:1,res:2},{...OFF,t:T,turn:-.3,mouth:'laugh'});shoot(s,{glow:.2});day('DAY 30',u-.15)})
shot(X1-.55,(u,d,T)=>{ // round and round
 let s=isle('isle',T),lap=.95,n=Math.floor(u/lap),k=u/lap-n,dir=n%2?-1:1,x=dir*mix(-1.7,3.9,k),z=n%2?.2:1.1;look([0,1.35,6],[0,.8,.2],42,.02*Math.sin(T*3));s.sun.color.set(['#ffe9b8','#ffd08a','#ffa46a','#ff8a6a'][Math.min(3,n)]);s.hemi.color.set(['#e2f1ff','#ffe6cc','#ffc8b0','#d9b0e0'][Math.min(3,n)])
 card(s,'crab',300,340,150,210,{x,y:.32+.05*Math.abs(Math.sin(T*18)),z:z+.1,res:2.4,s:.9},()=>crab(T,{fish:1}));let run=(p,L)=>({...p,t:T*1.4,legs:'walk',flip:0,turn:dir*.7,look:[dir*.8,.3],lh:[-60+dir*60,110+20*Math.sin(T*16)],rh:[60+dir*60,100-20*Math.sin(T*16)],lk:'open',rk:'open',armsFront:1})
 Z(s,{x:x-dir*1.25,y:walkY(T*1.4),z,s:1,res:2.4,rz:-dir*.16},run({...OFF,mouth:'shout',brow:[6,6,.9],sweat:n>0}));P(s,'ruby',{x:x-dir*2.25,y:walkY(T*1.4+.2),z:z-.2,s:.98,res:2.4,rz:-dir*.16},run({mouth:'grin',brow:[6,6,.6],sweat:n>1}))
 for(let i=0;i<7;i++)halo(s,x-dir*(1.4+i*.35),.12+.05*i,z+.1,.4+.08*i,'#ffe9c4',.6-.07*i,false);shoot(s);s.sun.color.set('#ffe9b8');s.hemi.color.set('#e2f1ff')})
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
 let s=isle('dusk',T),q=u/d,L=clamp((T-part('g4',.55))/.7);glide(ease(q),[[-5,12.5,25],[1,7.5,4],38],[[-2,9.4,22],[7,7.4,-30],36]);let a=mix(-2.6,.2,ease(u/1.5));Z(s,{x:-3+4.2*ease(u/1.3),y:8.1+.25*Math.sin(T*2.2),z:12.5,s:1.35,res:3,blob:0,rz:-.35*(1-ease(u/1.4))},{t:T,noblink:1,legs:u<1.2?'fly':'stand',turn:.7,mouth:L>.3?'o':'laugh',brow:L>.3?[14,14,-.3]:[12,12,0],lh:[-116,90],rh:[118,L>.2?96:60],rk:L>.2?'point':'open',lk:'open'});for(let i=0;i<5;i++)halo(s,-3+4.2*ease(u/1.3),7.9-i*.28,12.4,.7-.1*i,'#ffe45a',.6-.1*i);shoot(s,{glow:.28})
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
shot(at.e1-.3,(u,d,T)=>{ // three days left
 let s=isle('dusk',T);glide(ease(u/d),[[0,1.5,6.2],[0,1.35,0],37],[[0,1.05,4.2],[0,.95,0],37]);let k=T-at.e1,q=T-part('e1',.55);prop(s,'logseat','logseat',{x:0,y:0,z:.5});Z(s,{x:-.5,y:0,z:.25,s:1,res:3,blob:0},{...OFF,t:T,sit:1,back:q<.0?1:0,turn:.0,noblink:1,look:[0,0],mouth:'flat',brow:[10,10,-.7],tilt:q<0?.06:0,lh:[-86,200],rh:[60,206]});P(s,'ruby',{x:.5,y:0,z:.2,s:.98,res:3,blob:0},{t:T,sit:1,back:1,tilt:-.13,lh:[-70,206],rh:[86,200]});card(s,'crab',300,340,150,210,{x:1.1,y:.58,z:.5,res:2,s:.5},()=>crab(T*.2,{hat:1}))
 W3.numeral(s,'n',3,{x:0,y:2.35,z:-.6,h:.9,pop:spring(k*1.2)*(1-ease((q+.1)/.4)),spin:.2*Math.exp(-4*k)*Math.sin(k*9)});let g=ease((q-.2)/.8);glassesAt(s,-.95,.22,1.25,.55,T,{glow:.5+.5*g,rz:.12,res:3});motes(s,-.95,.25,1.3,T,.7,8);shoot(s,{glow:.3})})

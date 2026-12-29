// Every shot of the Flight 305 demo. A shot starts at a time taken from the voice; u is seconds since it began, d its length, T the film time.
const ENDV=end('c3'),TITLE=ENDV+1.3,FIN=TITLE+3.8
const NAMES=[],sh=(name,t,fn)=>{NAMES.push([name,t]);shot(t,fn)}
const A=(s,id,o,pose)=>put(s,o.key||id,()=>group(0,252,1,()=>fig(id,{...pose})),{res:2.2,ground:o.y||0,rim:o.rim||['#ffe2b820','#1a204038'],...o})
const B=(s,id,o,pose)=>card(s,(o.key||id)+'B',400,430,200,520,{res:6,...o},()=>{fig(id,{...pose});if(o.shade){c.save();c.globalCompositeOperation='source-atop';c.fillStyle=o.shade;c.fillRect(-200,-520,400,430);c.restore()}})
const flat2=(s,key,w,h,o,fn)=>card(s,key,w,h,w/2,h/2,{res:2.4,...o},()=>{fn();if(o.shade){c.save();c.globalCompositeOperation='source-atop';c.fillStyle=o.shade;c.fillRect(-w/2,-h/2,w,h);c.restore()}})
const shake=(T,a)=>[a*(Math.sin(T*41)+.6*Math.sin(T*67+1)),a*(Math.sin(T*53+2)+.6*Math.sin(T*79))]
const radialE=(x,y,r,a,b)=>{let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,a);g.addColorStop(1,b);return g}
// Rain on the camera. wind and fall are in picture widths a second.
function rain(T,o={}){let n=o.n||150,wind=o.wind??.3,fall=o.fall??1.5;c.save();for(let i=0;i<n;i++){let z=rand(i+7)**2,sp=.5+1.2*z,m=(a,b)=>((a%b)+b)%b,x=m(rand(i)*1500+T*wind*1200*sp,1500)-150,y=m(rand(i+300)*900+T*fall*900*sp,900)-110,k=.026*(1+z);c.globalAlpha=(o.op??.4)*(.3+.7*z);line(x,y,x-wind*1200*sp*k,y-fall*900*sp*k,o.col||'#c4d3ea',1+2*z)}c.restore()}
// Torn cloud rushing past
const wisps=(T,op=.3,v=1,col='150,168,205')=>{for(let i=0;i<5;i++){let x=((T*(900+260*i)*v+i*610)%2600)-600,y=90+130*i+30*Math.sin(i*4+T);c.save();c.globalAlpha=op*(.5+.5*rand(i));c.translate(x,y);c.scale(1,.2);dot(0,0,560,radialE(0,0,560,`rgba(${col},.75)`,`rgba(${col},0)`));c.restore()}}
const caption=(t,u,hold_=2.7)=>{let q=Math.min(1,u/.4)*Math.min(1,Math.max(0,(hold_-u)/.45));if(q<=0)return;c.save();c.globalAlpha=q;c.font='600 25px Ink,sans-serif';c.letterSpacing='7px';c.shadowColor='#000a';c.shadowBlur=9;c.fillStyle='#fbf7f0';c.fillText(t,64,584);c.restore()}
const fromBlack=(u,d)=>u<d&&tint('#05070c',1-u/d),toBlack=(u,d,q)=>u>d-q&&tint('#05070c',Math.min(1,(u-d+q)/q))
const lampB=(s,x,y,z,i,col='#ffc35a')=>{s.lamp2.position.set(x,y,z);s.lamp2.intensity=i;s.lamp2.color.set(col)}
const sc=(n,a=1,b=1)=>{let s=world(n);level(s,a,b);s.lamp.intensity=0;s.lamp2.intensity=0;return s}
const NIGHTS='#0d173044',WARM=['#ffd9a040','#0a143066'],COLDR=['#9fb6e044','#070c1c88']
// The jet in the air with its lights. stair: how far the tail stair hangs, 0 to 1.
const HINGE=[11.5,-1.72]
function jet(s,X,Y,o={}){let T=o.t||0;s.sunAt(X,Y,0);let R=o.rz||0,m=prop(s,'jet','jet',{x:X,y:Y,z:0,rz:R,rx:o.rx||0});m.updateMatrixWorld();let W=(x,y,z)=>{let v=new THREE.Vector3(x,y,z).applyMatrix4(m.matrixWorld);return [v.x,v.y,v.z]}
 let bl=(T%1.1)<.13,sz=o.k||1;halo(s,...W(6.9,.0,16.5),1.6*sz,'#54ff9a',.7);halo(s,...W(6.9,.0,-16.5),1.6*sz,'#ff4a3c',.7);if(bl){halo(s,...W(-1,2.1,0),5*sz,'#ff3a2c',.9);halo(s,...W(-1,-2.1,0),4*sz,'#ff3a2c',.7)}halo(s,...W(20.2,.9,0),1.1*sz,'#ffffff',.5)
 if(o.stair){let h=W(...HINGE,0);prop(s,'stair','airstair',{x:h[0],y:h[1],z:h[2],rz:R-.62*o.stair});halo(s,...W(12.6,-1.3,-.6),2.6,'#ffc98a',.34*Math.min(1,o.stair*2));let l=W(12.6,-1.9,.0);lampAt(s,...l,(o.lamp??16)*Math.min(1,o.stair*2),'#ffcf93')}return W}
const steps=(X,Y,stair,q)=>[X+HINGE[0]+q*Math.cos(.62*stair),Y+HINGE[1]-q*Math.sin(.62*stair)+.09]
const JUMPER={glasses:1,pack:1,bag:1,wind:1}

// ---------- The hook
const O2=part('h1',.42),O3=part('h1',.7)
sh('jet',0,(u,d,T)=>{ // an airliner in the dark
 let s=sc('air',1,1.15),X=30-34*u,k=ease(u/d);look([X-30+9*k,4.6-1.2*k,25-3*k],[X-2,-.6,0],36,.03);jet(s,X,.25*Math.sin(T*1.3),{t:T,rz:.025,rx:.03*Math.sin(T*.9)});shoot(s,{glow:.4});wisps(T,.34,1.2);rain(T,{wind:1.5,fall:.22,n:120,op:.32});fromBlack(u,.7);caption('NOVEMBER 24, 1971',u-.5,3)})
sh('stair',O2,(u,d,T)=>{ // the stair at the back is open, and somebody is on it
 let s=sc('under',.9,1),X=20-34*u,[a,b]=shake(T,.018),k=ease(u/d);look([X+20.6-1.2*k+a,-3.3+b,5.0-.6*k],[X+13.3,-1.75,-.1],33,-.04);jet(s,X,0,{t:T,stair:.92+.03*Math.sin(T*9),lamp:26});let [x,y]=steps(X,0,.92,2.0);A(s,'cooper',{x,y,z:0,res:3,blob:0,s:.98,rim:['#ffd9a055','#05070c55']},{t:T,...JUMPER,turn:.35,lh:[-66,-60],rh:[70,-58],feet:[[-18,0],[22,8]],lean:.03*Math.sin(T*3)});shoot(s,{glow:.42});wisps(T,.36,1.8);rain(T,{wind:1.7,fall:.3,n:130,op:.36})})
sh('drop',O3,(u,d,T)=>{ // what he is looking at
 let s=sc('forest',1.5,1.7),[a,b]=shake(T,.05);s.fog.far=230;look([a,82+b,0-20*u],[0,0,-40-20*u],50,.05*Math.sin(T*2));shoot(s,{glow:.2,blur:5});wisps(T,.42,1.6,'70,88,128');wisps(T+.31,.3,2.4,'110,128,168');rain(T,{wind:.15,fall:-2.2,n:110,op:.35});let [x,y]=shake(T,2.4)
 group(600+x,420+y,1.12,()=>{for(let i=1;i<4;i++){let w=250+i*66,Y=-190+i*88;box(-w/1.0,Y,w*2,62+i*10,4,grad(0,Y,0,Y+70,'#8f97a3','#5a616d'),O,6);box(-w,Y+52+i*9,w*2,13,0,'#c99a3a',O,4);for(let j=0;j<18;j++)line(-w+30+j*w*2/18,Y+8,-w+30+j*w*2/18,Y+44+i*8,'#4a515d55',3)}
  for(let t of [-1,1]){path(`M${t*92-54} 290Q${t*92-60} 90 ${t*78-42} 60H${t*78+42}Q${t*92+60} 90 ${t*92+54} 290Z`,grad(t*92-60,0,t*92+60,0,'#33343f','#1c1d25'),O,7);path(`M${t*80-40} 78C${t*80-52} -30 ${t*84-34} -92 ${t*84} -94C${t*84+34} -92 ${t*80+52} -30 ${t*80+40} 78Z`,grad(t*80-40,-90,t*80+40,60,'#6b4531','#3a241b'),O,7);path(`M${t*84-22} -62Q${t*84} -80 ${t*84+22} -62`,null,'#a3745488',6)}})
 c.save();c.globalCompositeOperation='multiply';box(0,0,1200,675,0,'#7480a6');c.restore()})
sh('bag',at.h2-.22,(u,d,T)=>{ // the money, tied to his waist
 let s=sc('air',.8,.8),[a,b]=shake(T,.004);look([a,1.02+b,2.3-.1*u],[0,1.0,0],30);let k=ease((u-.35)/.5),pull=k*(1+.12*Math.sin(T*8)*(u<1.4));
 flat2(s,'waist',620,520,{x:0,y:1.0,z:.2,s:.62,res:5,focus:1,shade:'#0c153022'},()=>{let f=folk.cooper;path('M-190 -270L-150 -20L-180 270H180L150 -20L190 -270Z',grad(-190,0,190,0,'#34353f','#2a2b34','#17181f'),O,8);path('M-60 -270L0 -60L60 -270Z','#f1eee6',O,5);path('M-12 -270H14L22 -130L4 -96L-16 -130Z','#15141a',O,4);path('M0 -60V270',null,O,6);dot(16,-20,7,'#0f1015');dot(16,60,7,'#0f1015')
  for(let y of [-30,2])path(`M-160 ${y}Q0 ${y+34} 162 ${y}`,null,O,17),path(`M-160 ${y}Q0 ${y+34} 162 ${y}`,null,'#e3d6c4',10);group(-10,104,2.15,()=>sack(1),.03*Math.sin(T*7))
  path(`M-6 22C${-60-50*pull} 0 ${-90-40*pull} 40 ${-128-34*pull} 26M6 22C${60+50*pull} 0 ${90+40*pull} 40 ${128+34*pull} 26`,null,O,15);path(`M-6 22C${-60-50*pull} 0 ${-90-40*pull} 40 ${-128-34*pull} 26M6 22C${60+50*pull} 0 ${90+40*pull} 40 ${128+34*pull} 26`,null,'#efe5d6',8);oval(0,22,20,15,'#efe5d6',O,5);path('M-10 18Q0 28 12 20',null,'#a99d8a',4);group(-150-34*pull,40,.72,()=>hand(0,0,f,-.15));group(150+34*pull,40,.72,()=>hand(0,0,f,.15,-1))});shoot(s,{blur:14,glow:.34});wisps(T,.2,1.6);rain(T,{wind:1.6,fall:.3,n:70,op:.3})})
sh('face',at.h3-.2,(u,d,T)=>{ // and nobody knows who he is
 let s=sc('air',.75,.8),[a,b]=shake(T,.005);look([-.16+a,1.45+b,2.35-.16*u],[0,1.42,.2],26);B(s,'cooper',{x:0,y:0,z:.2,focus:1,shade:'#0a122a22'},{t:T,...JUMPER,wet:1,turn:mix(-.3,.12,ease((u-.7)/.8)),shadow:.1,glint:.5+.5*Math.sin(T*2.6),gx:mix(-1,1,(u/d)),gcol:'#ffd9a0',mouth:'flat',brow:[0,.2]});shoot(s,{blur:14,glow:.36});wisps(T,.26,1.8);rain(T,{wind:1.7,fall:.35,n:100,op:.4});if(u>d-.09)tint('#05070c',1)})
const CARD=end('h3')+.3
sh('card',CARD,(u,d,T)=>{tint('#05070c',1);let q=Math.min(1,u/.25)*Math.min(1,Math.max(0,(d-u)/.3));c.save();c.globalAlpha=q;c.textAlign='center';c.fillStyle='#f3ede2';c.font='700 50px Ink,sans-serif';c.letterSpacing='9px';c.fillText('THE MAN IN SEAT 18E',604,344);c.fillStyle='#c0453d';box(480+60*(1-ease(u/.6)),378,240-120*(1-ease(u/.6)),4,0,'#c0453d');c.restore()})

// ---------- The afternoon
const SIGN=part('a1',.6),SIT=[[-24,0],[26,0]],KN=[[-30,-122],[32,-122]]
const seated=(o={})=>({hip:[0,-146],feet:SIT,knees:KN,...o})
sh('counter',at.a1-.35,(u,d,T)=>{ // a man in a dark suit buys a ticket
 let s=sc('counter');hold(u,d,[-2.6,1.55,4.7],[.1,1.18,-.4],35,.12,.5);A(s,'clerk',{x:1.05,y:0,z:-1.15,res:2.6,blob:0},{t:T,turn:-.45,look:[-.5,.2],mouth:'smile',brow:[2,0],lh:[-46,-52],rh:[44,-44]});A(s,'cooper',{x:-.55,y:0,z:.35,res:2.8,ground:.01},{t:T,coat:1,turn:.55,look:[.6,.1],mouth:'flat',rh:[92,-34-14*ease(u/.8)],re:-.999,lh:[-58,16],over:()=>{box(-88,28,60,46,6,'#1f191e',O,4);path('M-70 28Q-58 14 -46 28',null,O,5)}});shoot(s,{glow:.3});caption('PORTLAND, OREGON',u-.35,2.9);fromBlack(u,.3)})
sh('ticket',SIGN,(u,d,T)=>{ // the name
 let s=sc('counter',.8,.8);look([.0,1.3,2.2-.1*u],[0,1.2,0],32);flat2(s,'ticket',1000,620,{x:0,y:1.2,z:.3,s:.44,res:4,focus:1},()=>group(0,-10,1,()=>{let [x,y]=ticket((u-.1)/Math.max(.9,d-.75));pen(x+2,y,folk.cooper)},-.03));shoot(s,{blur:16,glow:.28})})
const PURSE=part('a2',.58)
sh('note',at.a2-.3,(u,d,T)=>{ // the last row
 let s=sc('cabinday');hold(u,d,[.62,1.52,-2.35],[-.62,1.02,-5],37,.12);let k=ease((u-.5)/.6);A(s,'w2',{x:1.05,y:.02,z:-3.95,res:2,blob:0},seated({t:T,turn:.4,look:[.6,.4],mouth:'flat'}));A(s,'m2',{x:1.46,y:.02,z:-4.86,res:2,blob:0},seated({t:T+1,turn:.5,open:.05,tilt:.2}))
 A(s,'cooper',{x:-1.0,y:.02,z:-4.84,res:3,blob:0},seated({t:T,glasses:1,turn:.45,mouth:'flat',lh:[-40,-6],rh:[mix(56,104,k),mix(-66,-88,k)],over:()=>group(mix(62,112,k),mix(-90,-112,k),.24,()=>note(),.2)}));A(s,'anna',{x:.1,y:.0,z:-4.5,res:3,blob:0},{t:T,turn:-.6,look:[-.7,.5],mouth:'smile',brow:[2,0],lean:-.05,lh:[mix(-44,-78,k),mix(-20,-34,k)],rh:[40,-6]});shoot(s,{glow:.32});caption('FLIGHT 305 TO SEATTLE',u-.3,2.8)})
sh('purse',PURSE,(u,d,T)=>{ // she does not read it
 let s=sc('cabinday',.85,.85);look([0,1.2,-1.6],[0,1.15,-5],30);let k=ease((u-.25)/.7);flat2(s,'purse',760,620,{x:0,y:1.13,z:-3.4,s:.52,res:4.5,focus:1},()=>{path('M-120 -70Q-110 -230 0 -230Q110 -230 120 -70',null,O,20);path('M-120 -70Q-110 -230 0 -230Q110 -230 120 -70',null,'#7a3a2c',12);path('M-190 -80Q0 -50 190 -80L170 -50H-170Z','#26141a',O,6);group(0,mix(-190,-12,k),.62,()=>note(),.12*(1-k));path('M-200 -78Q0 -34 200 -78L226 190Q0 236 -226 190Z',grad(-200,-80,200,200,'#a5523c','#7f3a2c','#552520'),O,8);path('M-206 -20Q0 20 206 -20',null,'#55252088',5);dot(0,-46,13,'#e4c766',O,5);group(96,mix(-226,-104,Math.min(k,.75)),.66,()=>hand(0,0,folk.anna,0,-1,'#a93a37'))});shoot(s,{blur:15,glow:.28})})
sh('bomb',at.q1-.4,(u,d,T)=>{ // I have a bomb
 let s=sc('cabinday',.8,.7),k=ease(u/d);look([.24-.08*k,1.0,-2.72-.32*k],[0,.96,-4.7],25);B(s,'cooper',{x:0,y:-.46,z:-4.7,focus:1},{t:T,glasses:1,turn:.32,lean:.05,tilt:.04,shadow:.03,glint:.35,gx:.4*Math.sin(T),mouth:say(T,'flat','q1'),brow:[1,0]});shoot(s,{blur:14,glow:.26});tint('#0d1022',.12*k)})
sh('fear',part('q1',.93),(u,d,T)=>{ // she understands
 let s=sc('cabinday',.8,.7),k=ease((u-.1)/.25);look([-.16,1.2,-2.55-.24*u],[0,1.17,-4.6],25);B(s,'anna',{x:0,y:-.22,z:-4.6,focus:1},{t:T,noblink:1,turn:mix(.1,-.4,k),look:[mix(.2,-.7,k),mix(.4,.2,k)],open:mix(.8,1.2,k),brow:[mix(1,8,k),1.1*k],mouth:k>.5?'part':'smile'});shoot(s,{blur:14,glow:.26});tint('#0d1022',.12)})
sh('case',at.a3+.02,(u,d,T)=>{ // what she sees
 let s=sc('cabinday',.55,.5);look([0,1.17,-1.5-.03*u],[0,1.07,-5],31);let k=ease((u-.05)/.5);flat2(s,'case',1000,680,{x:0,y:1.12,z:-3.4,s:.46,res:4.5,focus:1},()=>{group(0,60,.86,()=>{briefcase(T);if(k<1){c.save();c.globalAlpha=1-k;box(-440,-340,880,570,16,'#120d12');c.restore()}});group(-400,-80,.8,()=>hand(0,0,folk.cooper,-.3))});shoot(s,{blur:16,glow:.24});tint('#0a0c1c',.1)})
const CHUTES=part('a4',.52)
sh('cash',at.a4-.25,(u,d,T)=>{ // two hundred thousand dollars
 let s=sc('seattle',.7,.6);jetOn(s,0);look([.3-.16*u,1.0,3.1+18],[0,.42,18],30);prop(s,'cash','bills',{x:0,y:.03,z:18,s:1.5,ry:.25});prop(s,'cash2','bills',{x:.9,y:.03,z:17.5,s:1.5,ry:-.3});prop(s,'cash3','bills',{x:-.95,y:.03,z:17.6,s:1.5,ry:.7});lampAt(s,-1,2.2,19.8,16,'#ffe0b0');shoot(s,{glow:.36})})
sh('chutes',CHUTES,(u,d,T)=>{ // and four parachutes
 let s=sc('seattle',.7,.6);jetOn(s,0);look([-.6+.4*u,.95,4.4+18],[0,.5,18],32);let n=[0,.2,.4,.6];for(let i=0;i<4;i++){let k=Math.min(1,Math.max(0,(u-n[i])/.16));if(k>0)prop(s,'ch'+i,'chute',{x:-1.35+i*.9,y:.02+(1-k)*.8,z:18+.1*(i%2),s:1.25,ry:.2*Math.sin(i*2)})}lampAt(s,-1,2.4,20.4,18,'#ffe0b0');shoot(s,{glow:.36})})

// ---------- Seattle, and back into the dark
function jetOn(s,x=0,y=0,rz=0,vis=1){s.jet.position.set(x,3.35+y,0);s.jet.rotation.set(0,0,rz);s.jet.visible=!!vis;s.sunAt(x,0,2)}
const wet=(s,L)=>{for(let [x,z,k,col,op] of L)for(let i=0;i<3;i++)halo(s,x,.06,z+i*1.1,k*(1-.2*i),col,op*(1-.3*i))}
const PEOPLE=part('b1',.52)
sh('seattle',at.b1-.7,(u,d,T)=>{ // on the ground
 let s=sc('seattle',1,1);jetOn(s,0);hold(u,d,[-25,2.3,17],[-8,2.7,0],38,.1,1.2);prop(s,'truck','stairtruck',{x:-14.6,y:0,z:3.15,ry:Math.PI/2});prop(s,'car','car',{x:-20.5+Math.max(0,2.2-u)*-2.6,y:0,z:7.5});let cx=-18.2-Math.max(0,2.2-u)*2.6;for(let d_ of [-.6,.6])halo(s,cx,.7,7.5+d_,1.3,'#ffe6b0',.8);lampAt(s,-14.6,4.4,4,14,'#ffdca0');lampB(s,cx+2,1,8,9,'#ffe6b0');halo(s,-14.6,3.6,2,2.6,'#ffd9a0',.35);wet(s,[[-14.6,6,2.6,'#ffd9a0',.3],[cx+1,8.5,2.2,'#ffe6b0',.34],[0,6,3,'#ffcf8a',.14]]);shoot(s,{glow:.4});rain(T,{wind:-.2,fall:1.7,n:170,op:.38});fromBlack(u,.3);caption('SEATTLE, 5:46 PM',u-.35,2.6)})
sh('free',PEOPLE,(u,d,T)=>{ // the passengers walk away
 let s=sc('seattle',1,1);jetOn(s,0);look([-12.8+.1*u,1.5,16.6],[-14.2,1.75,3],33);prop(s,'truck','stairtruck',{x:-14.6,y:0,z:3.15,ry:Math.PI/2});lampAt(s,-14.6,4.4,4.4,16,'#ffdca0');halo(s,-14.6,3.5,2,2.4,'#ffd9a0',.35);[['w1',-13.4,10.4,0],['m1',-14.9,9.4,1.4],['w2',-16.0,11.0,2.2],['m2',-12.4,8.4,.7],['agent',-15.8,7.6,3]].forEach(([id,x,z,p],i)=>{let Z=z+1.15*u,ph=T*6.5+p*2,F=[0,1].map(j=>[(j?15:-15),-Math.max(0,Math.sin(ph+j*3.14))*20]);A(s,id,{x:x+.1*u*(i%2?1:-1),y:.03*Math.abs(Math.cos(ph)),z:Z,res:2.4,rim:COLDR},{t:T+p,turn:[.2,-.7,.1,-.3,.6][i],look:[[0,-.8,.2,-.4,.7][i],0],mouth:i%2?'part':'sad',brow:[3,1.1],feet:F,lh:[-50-8*Math.sin(ph),0],rh:[50-8*Math.sin(ph),0]})});wet(s,[[-14.6,8,2.6,'#ffd9a0',.3],[-12,12,2,'#ffcf8a',.2]]);shoot(s,{glow:.4});rain(T,{wind:-.2,fall:1.7,n:170,op:.4})})
const DECK=part('b2',.5)
sh('takeoff',at.b2-.3,(u,d,T)=>{ // back into the night
 let s=sc('seattle',.85,.9),q=u/d,X=16-34*q-8*q*q,Y=.2+9*q*q+2.4*q;jetOn(s,X,Y,-.14-.05*q);let [a,b]=shake(T,.03*Math.exp(-(((q-.4)*3)**2)));look([-26+a,1.5+b,20],[X-4,3.6+Y*.8,0],40,.03);let bl=(T%1.1)<.13;halo(s,X-19,3+Y-2.6,.6,3.4,'#fff1d0',.9);halo(s,X-6,2.7+Y,2,2.4,'#fff1d0',.7);lampAt(s,X-24,2+Y*.5,4,26,'#fff1d0');if(bl)halo(s,X,5.6+Y,0,4,'#ff3a2c',.9);halo(s,X+7,3.4+Y,16.5,1.6,'#54ff9a',.7);wet(s,[[X-20,4,4,'#fff1d0',.34],[X-8,5,4,'#ffdf9e',.24]]);shoot(s,{glow:.42});rain(T,{wind:.4,fall:1.6,n:180,op:.4});caption('7:40 PM',u-.25,2.4)})
// The flight deck from behind the pilots
function deck(T,o={}){let red=o.red||0;group(o.x||0,o.y||0,1,()=>{path('M-60 -60H1260V96Q600 40 -60 96Z','#101319');for(let x of [330,600,870])path(`M${x-13} 40L${600+(x-600)*1.25-15} 400H${600+(x-600)*1.25+15}L${x+13} 40Z`,'#101319');path('M-60 -60H40L170 400H-60ZM1260 -60H1160L1030 400H1260Z','#101319')
  path('M-60 735V392Q600 336 1260 392V735Z',grad(0,360,0,675,'#262b35','#0f1218'),'#090b10',6);path('M-60 400Q600 344 1260 400V420Q600 364 -60 420Z','#343a46')
  for(let r=0;r<2;r++)for(let i=0;i<9;i++){let x=264+i*84,y=436+r*78-10*Math.cos((x-600)/420);dot(x,y,29,'#0a0c11','#4c525e',4);dot(x,y,24,radialE(x,y,30,'#ffb65a3a','#ffb65a08'));for(let j=0;j<8;j++){let a=j*.785;line(x+Math.cos(a)*18,y+Math.sin(a)*18,x+Math.cos(a)*23,y+Math.sin(a)*23,'#e8cfa0aa',2)}let a=rand(i+r*9)*6+.08*Math.sin(T*3+i)+(o.jerk||0)*Math.sin(T*30+i)*.7;line(x,y,x+Math.cos(a)*17,y+Math.sin(a)*17,'#ffe2ae',3)}
  if(red>0){dot(900,372,150,radialE(900,372,150,`rgba(255,74,60,${.55*red})`,'rgba(255,74,60,0)'))}box(872,358,56,24,4,red>.3?'#ff5a48':'#3d1715','#090b10',4)
  for(let x of [150,1050])if(!o.nopilots)group(x+(x<600?120:-120),1022+3*Math.sin(T*2+x),1.42,()=>fig('pilot',{t:T,back:1,headset:1,turn:x<600?.1:-.1,tilt:o.look?(x<600?.16:.05):.015*Math.sin(T+x),lh:[-70,-40],rh:[70,-44],noarms:1}))
  c.save();c.globalCompositeOperation='source-atop';c.restore()})
 c.save();c.globalCompositeOperation='multiply';c.globalAlpha=.55;box(0,0,1200,675,0,'#8792b8');c.restore();if(red>0)tint('#ff3a2c',.07*red)}
sh('deck',DECK,(u,d,T)=>{ // toward Mexico
 let s=sc('air',.8,.8),[a,b]=shake(T,.02);look([60-40*u+a,-2+b,0],[0-40*u,-4.5,-.4],48,.02*Math.sin(T));shoot(s,{glow:.3});wisps(T,.2,.7);rain(T,{wind:.06,fall:1.9,n:120,op:.35});let [x,y]=shake(T,1.6);deck(T,{x,y})})
const ALONE=part('b3',.66)
const curtain=(k,col='#6f3a34')=>{for(let d of [-1,1]){let w=640*k,x=d<0?0:1200-w;c.save();c.beginPath();c.rect(x,0,w,675);c.clip();box(x,0,w,675,0,grad(x,0,x+w,0,'#4a2523',col,'#5a2d2a'));for(let i=0;i<9;i++){let X=d<0?w-(i+.5)*w/8.5:1200-w+(i+.5)*w/8.5;line(X,-10,X+4*Math.sin(i),690,'#2d1517',5+7*k);line(X+10*k+4,-10,X+10*k+4+4*Math.sin(i),690,'#92524a66',4)}c.restore()}}
sh('sent',at.b3-.3,(u,d,T)=>{ // the last flight attendant
 let s=sc('cabinnight',1.1,1);hold(u,d,[-.42,1.52,.6],[.02,1.12,-4],35,.05);lampAt(s,0,1.9,-3.6,3.6,'#ffd9a0');lampB(s,.3,1.8,-1,3,'#ffd9a0');A(s,'cooper',{x:-.16,y:0,z:-4.4,res:2.8,ground:.01,rim:WARM},{t:T,glasses:1,turn:.05,shadow:.04,mouth:'flat',lh:[-52,8],rh:[mix(58,122,ease(u/.5)),mix(0,-118,ease((u-.1)/.4))]});let z=-3.6+.72*u,ph=T*6,F=[0,1].map(j=>[(j?12:-12),-Math.max(0,Math.sin(ph+j*3.14))*16]);A(s,'anna',{x:.24,y:.02*Math.abs(Math.cos(ph)),z,res:3.4,ground:.01,rim:WARM},{t:T,turn:mix(.1,-.6,ease((u-.7)/.5)),look:[mix(0,-.9,ease((u-.6)/.4)),.1],brow:[3,1.5],mouth:'sad',feet:F,lh:[-42,-4],rh:[42,-4]});shoot(s,{glow:.32})})
sh('alone',ALONE,(u,d,T)=>{ // alone in the cabin
 let s=sc('cabinnight',.8,.8);look([0,1.58,5.2-.12*u],[0,1.2,-5],32);lampAt(s,0,2.0,-4.4,6,'#ffd9a0');A(s,'cooper',{x:0,y:0,z:-4.6,res:2.4,ground:.01,rim:WARM},{t:T,glasses:1,shadow:.12,mouth:'flat',lh:[-54,8],rh:[54,8]});shoot(s,{glow:.34});curtain(mix(.1,1.02,ease((u-.35)/Math.max(.5,d-.62))));tint('#080a14',.22)})

// ---------- The jump
const LIGHT=part('b4',.27),OPEN=part('b4',.64)
sh('gear',at.b4-.45,(u,d,T)=>{ // he straps in
 let s=sc('cabinnight',.7,.7);hold(u,d,[.5,1.35,-1.5],[0,1.1,-4.6],33,.1,-.2);lampAt(s,.2,1.9,-3.9,4.6,'#ffd0a0');let k=Math.sin(T*6)*.5+.5;A(s,'cooper',{x:0,y:0,z:-4.5,res:3.4,ground:.01,rim:WARM},{t:T,glasses:1,pack:1,bag:-1,turn:-.15,nod:5,tilt:-.05,shadow:.08,mouth:'flat',lh:[-16-8*k,-94],rh:[18+8*k,-92],armsFront:1});shoot(s,{glow:.32})})
sh('light',LIGHT,(u,d,T)=>{ // the warning light
 let s=sc('air',.6,.6),on=u>.18&&((u*2.4)%1<.62)?1:.0;look([0,0,10],[0,0,0],30);shoot(s,{glow:0,blur:10});let [x,y]=shake(T,1.2),z=1+.05*u;group(600+x,337+y,z,()=>{box(-700,-420,1400,840,0,grad(0,-400,0,400,'#2b303b','#151920'));for(let i=0;i<5;i++)for(let j of [-1,1])group(-480+i*240,j*232,1,()=>{dot(0,0,74,'#0a0c11','#4c525e',8);dot(0,0,62,radialE(0,0,70,'#ffb65a33','#ffb65a06'));for(let q=0;q<10;q++){let a=q*.628;line(Math.cos(a)*48,Math.sin(a)*48,Math.cos(a)*59,Math.sin(a)*59,'#e8cfa0aa',4)}let a=rand(i+j*3)*6+.05*Math.sin(T*4+i);line(0,0,Math.cos(a)*44,Math.sin(a)*44,'#ffe2ae',6)})
  box(-300,-84,600,168,14,'#0b0d12','#4c525e',8);box(-272,-58,544,116,8,on?grad(0,-58,0,58,'#ff7a5e','#ff3d2e'):'#3a1614','#090b10',5);txt('AFT STAIR',-196,2,392,52,on?'#fff3e2':'#7d3a34',800);for(let q of [-1,1])for(let w of [-1,1])dot(q*284,w*70,5,'#6b7280')})
 if(on){c.save();c.globalCompositeOperation='screen';dot(600,337,640,radialE(600,337,640,'rgba(255,70,50,.5)','rgba(255,70,50,0)'));c.restore()}else tint('#05070c',.2)})
sh('open',OPEN,(u,d,T)=>{ // the stair swings down
 let s=sc('under',.9,1),X=30-34*u,k=ease((u-.1)/.8),st=.02+.9*k+.06*Math.exp(-u*2)*Math.sin(u*20),[a,b]=shake(T,.02+.02*k);look([X+20.5+a,-4.4+b,7.4-.5*u],[X+12.6,-1.0,0],36,.05);jet(s,X,0,{t:T,stair:st,lamp:30});shoot(s,{glow:.42});wisps(T,.34,1.8);rain(T,{wind:1.7,fall:.3,n:130,op:.36});for(let i=0;i<7;i++){let q=u*1.3-.5-i*.1;if(q>0&&q<1.2){let [x,y]=proj(X+13+q*9,-2.4-q*1.4+Math.sin(i*4)*.5,Math.cos(i*3)*.7);group(x,y,1.1-q*.4,()=>box(-13,-9,26,18,1,'#e9e3d2',O,2.5),q*9+i)}}})
sh('steps',at.b5-.95,(u,d,T)=>{ // he walks down into the wind
 let s=sc('under',.85,1),X=30-34*u,q=1.6+1.3*ease(u/d),[a,b]=shake(T,.02),st=.92+.05*q;look([X+20.6+a,-2.7+b,2.5],[X+13.2,-1.85,0],30,-.03);jet(s,X,0,{t:T,stair:st,lamp:26});let [x,y]=steps(X,0,st,q);A(s,'cooper',{x,y,z:0,res:3.6,blob:0,rim:['#ffd9a055','#05070c44']},{t:T,...JUMPER,turn:.15,shadow:.08,lean:.04*Math.sin(T*4),lh:[-70,-64],rh:[70,-62],feet:[[-18,-10*Math.max(0,Math.sin(T*6))],[20,-10*Math.max(0,-Math.sin(T*6))]]});shoot(s,{glow:.4});wisps(T,.36,2);rain(T,{wind:1.8,fall:.35,n:140,op:.38})})
const JERK=part('b5',.55)
sh('jerk',JERK,(u,d,T)=>{ // the tail jerks upward
 let s=sc('air',1,1.1),X=30-34*u,h=Math.max(0,u-.22),kick=.13*Math.exp(-h*2.2)*Math.sin(Math.min(1.57,h*9))*(h>0),[a,b]=shake(T,.02+.16*Math.exp(-h*4)*(h>0));look([X+20+a,-.2+b,18],[X+12,-1.5-1.6*Math.min(1,h),0],32,.02);jet(s,X,0,{t:T,rz:kick,stair:h>0?.9-.75*Math.min(1,h*5)*Math.exp(-h*2.4):.98,lamp:26,k:1.1});if(h>0&&h<2){let x=X+14.6+3.4*h,y=-3.4-.8*h-1.5*h*h;A(s,'cooper',{x,y,z:.6,rz:-1.5*h,res:3,blob:0,s:1.05,rim:COLDR},{t:T,...JUMPER,lh:[-100,-150],rh:[104,-140],feet:[[-54,-10],[58,-24]]})}else if(h<=0){let [x,y]=steps(X,0,.98,2.9);A(s,'cooper',{x,y,z:0,res:2.4,blob:0,rim:COLDR},{t:T,...JUMPER,lean:.12,lh:[-70,-50],rh:[70,-50]})}shoot(s,{glow:.4});wisps(T,.3,1.6);rain(T,{wind:1.6,fall:.3,n:130,op:.36});caption('8:13 PM',u-.2,2.2)})
const FALL=end('b5')+1.0,DARK=at.b6-.5
sh('fall',FALL,(u,d,T)=>{ // and he is gone
 let s=sc('forest',1.3,1.5);s.fog.far=230;look([0,96-13*u,-34],[0,0,-46],46,.1*u);let q=u/d;shoot(s,{glow:.24});wisps(T,.42*(1-q*.4),.35,'92,108,146');for(let i=0;i<5;i++){let k=((u*.9+i/5)%1);c.save();c.globalAlpha=.5*Math.sin(k*3.14);dot(600+260*Math.cos(i*2.4)*(.3+1.8*k),337+190*Math.sin(i*2.4)*(.3+1.8*k),120+430*k,radialE(600+260*Math.cos(i*2.4)*(.3+1.8*k),337+190*Math.sin(i*2.4)*(.3+1.8*k),120+430*k,'rgba(84,100,140,.6)','rgba(84,100,140,0)'));c.restore()}group(600+40*q,337+70*q,mix(.85,.10,Math.sqrt(q)),()=>{c.globalAlpha=1-.75*Math.max(0,q-.55)/.45;fig('cooper',{t:T,...JUMPER,back:1,hip:[0,0],lh:[-118,-190],rh:[118,-186],feet:[[-84,190],[88,176]]})},.5+1.1*u);rain(T,{wind:.05,fall:-1.4,n:90,op:.3});toBlack(u,d,.4)})
sh('reno',DARK,(u,d,T)=>{ // Reno
 let s=sc('reno',1,1);jetOn(s,-1.2*Math.max(0,1-u)**2);hold(u,d,[27,2.2,13],[10,1.8,0],36,.1,-.8);let gx=s.jet.position.x;prop(s,'stair','airstair',{x:gx+HINGE[0],y:3.35+HINGE[1],z:0,rz:-.39});lampAt(s,gx+13,1.5,.2,16,'#ffcf93');halo(s,gx+13,1.6,0,3,'#ffc98a',.45);[['agent',17.4,3.6,-.6],['m1',19.2,1.6,-.5]].forEach(([id,x,z,t],i)=>{let X=x-.7*u,ph=T*6+i*2;A(s,id,{key:'ag'+i,x:X,y:.02*Math.abs(Math.cos(ph)),z,res:2.8,rim:COLDR},{t:T+i,turn:t,look:[-.8,-.2],brow:[-2,.4],mouth:'flat',lh:[-84,-58],rh:[48,0],feet:[0,1].map(j=>[(j?14:-14),-Math.max(0,Math.sin(ph+j*3.14))*16]),over:()=>{box(-116,-68,34,13,4,'#22252c',O,3)}});halo(s,X-.42,.98,z+.05,.9,'#fff3cf',.9);halo(s,X-1.6,.95,z-.3,2.2,'#fff3cf',.22);halo(s,X-3,.9,z-.8,3,'#fff3cf',.14)});for(let i=0;i<2;i++)halo(s,(i?40:-34),2.5,-22,((T*3+i)%1<.5)?6:1.5,i?'#4a78ff':'#ff3a2c',.6);wet(s,[[gx+14,3,2.4,'#ffcf93',.26]]);shoot(s,{glow:.42});fromBlack(u,.3);caption('RENO, 11:02 PM',u-.3,2.4)})
const GONE=part('b6',.58)
sh('empty',GONE,(u,d,T)=>{ // the empty cabin, the open door, the tie
 let s=sc('cabinopen',.85,.85);look([.1-.1*u,1.42,-2.9-.2*u],[-.66,.72,-5.1],42,0);lampAt(s,-.6,1.9,-4.2,4.6,'#ffd9a0');flat2(s,'tie',120,400,{x:-1.0,y:.74,z:-4.9,s:.6,res:4,rz:.12},()=>group(0,-60,.85,tieOnSeat));prop(s,'left','chute',{x:-.62,y:.0,z:-3.75,s:.85,ry:.5});for(let i=0;i<4;i++)prop(s,'pp'+i,'leafpaper',{x:-.15+.2*Math.sin(i*3+T*.8),y:.03+.05*Math.abs(Math.sin(T*3+i*2)),z:-5.5+i*.7,ry:i+T*.7,rx:.2*Math.sin(T*4+i)});shoot(s,{glow:.34});toBlack(u,d,.35)})

// ---------- What was left
const BILLS=part('c1',.42)
sh('river',at.c1-.5,(u,d,T)=>{ // a boy on the beach
 let s=sc('river');hold(u,d,[-1.9,1.25,5.6],[.3,.62,.3],36,.13,.4);let y=W3.beach(.2,.7);prop(s,'wood','firewood',{x:-.75,y:W3.beach(-.75,.6)+.06,z:.6});let k=Math.sin(T*5);A(s,'boy',{x:.25,y:y-.02,z:.62,s:.84,res:3,ground:y+.03},{t:T,hip:[0,-92],feet:[[-34,0],[44,0]],knees:[[-46,-74],[44,-84]],lean:.2,turn:.25,look:[.4,1],mouth:'flat',lh:[-20,30],rh:[74+22*k,72]});for(let i=0;i<4;i++){let q=(T*1.3+i*.25)%1;prop(s,'sd'+i,'leafpaper',{x:.62+.25*q,y:y+.06+.3*q*(1-q),z:.9,s:.16,ry:i})}shoot(s,{glow:.3});fromBlack(u,.35);caption('COLUMBIA RIVER, 1980',u-.35,2.9)})
sh('money',BILLS,(u,d,T)=>{ // the ransom
 let s=sc('river',.95,.95);look([.5,1.5,2.3-.1*u],[.5,.0,.75],34);let k=ease((u-.2)/.9);flat2(s,'dig',1000,640,{x:.5,y:.33,z:1.0,s:.4,res:4.5,focus:1},()=>{path('M-440 60Q-400 -130 -180 -170Q60 -220 260 -150Q450 -90 440 70Q380 240 60 262Q-330 260 -440 60Z',grad(0,-190,0,260,'#b89f75','#a58d66','#c9b48b'),O,6);path('M-360 60Q-320 -80 -150 -110Q60 -150 230 -96Q370 -40 356 70Q290 180 40 196Q-270 190 -360 60Z','#8a7452');for(let i=0;i<60;i++)dot(-330+660*rand(i),-90+260*rand(i+9),2+4*rand(i+3),i%2?'#6f5c40':'#c9b48b');
  group(20,30,1.55,()=>{for(let i=5;i>=0;i--)bill(-10+6*Math.sin(i*3),i*9-10,-.12+.05*Math.sin(i*2),['#a5a07e','#8f8a69','#98936f'][i%3],1);path('M44 -58Q54 -10 46 62',null,O,11);path('M44 -58Q54 -10 46 62',null,'#7d5b3c',6)});group(-190,120,.95,()=>bill(0,0,.4,'#77725a',1));
  let x=mix(-40,330,k),n=1-k;c.save();c.globalAlpha=n;path(`M${-330+330*k} -20Q0 -150 330 -20Q330 130 0 170Q-300 150 ${-330+330*k} -20Z`,'#c2ab80');c.restore();group(x,mix(10,60,k),.95,()=>hand(0,0,folk.boy,.2*Math.sin(T*6)*(1-k),-1,'#83401f'))});shoot(s,{blur:13,glow:.28})})
sh('forest',at.c2-.4,(u,d,T)=>{ // the rest is out there somewhere
 let s=sc('forest',1.8,2.1);s.fog.far=200;look([-16+5*u,25+.6*u,22-3*u],[-3+3*u,9,-46],42,.02);shoot(s,{glow:.34});for(let i=0;i<6;i++){let x=((T*26+i*330)%1900)-350,y=250+i*52;c.save();c.globalAlpha=.32;c.translate(x,y);c.scale(1,.16);dot(0,0,430,radialE(0,0,430,'rgba(150,168,205,.8)','rgba(150,168,205,0)'));c.restore()}rain(T,{wind:.12,fall:1.5,n:170,op:.32});fromBlack(u,.3)})
const GONE_AT=.45+len.c3*.66
sh('seat',at.c3-.45,(u,d,T)=>{ // the man in seat 18E, and then nobody
 let s=sc('cabinnight',.9,.8),off=GONE_AT,f=u>off-.32&&u<off&&Math.sin(u*70)>0,on=u<off;look([-.6,1.24,-3.2-.07*u],[-1.0,1.0,-5],38);let q=on?(f?.25:1):.62;level(s,.9*q,.8*q);lampAt(s,-.8,1.95,-4.2,4.4*q,'#ffd9a0');if(on)A(s,'cooper',{x:-1.0,y:.02,z:-4.84,res:4.4,blob:0,rim:WARM},seated({t:T,glasses:1,shadow:.1,mouth:'flat',glint:.5,gx:-.6+.4*u,lh:[-34,-8],rh:[34,-8]}));shoot(s,{glow:.32});if(f)tint('#05070c',.45);toBlack(u,d,.7)})
sh('title',TITLE,(u,d,T)=>{tint('#05070c',1);let a=Math.min(1,u/.5)*Math.min(1,Math.max(0,(d-u)/.6)),b=Math.min(1,Math.max(0,(u-.9)/.5))*Math.min(1,Math.max(0,(d-u)/.6));c.save();c.textAlign='center';c.fillStyle='#f3ede2';c.globalAlpha=a;c.font='700 60px Ink,sans-serif';c.letterSpacing='12px';c.fillText('D.B. COOPER',606,330);c.globalAlpha=b;c.fillStyle='#b9bfcc';c.font='500 23px Ink,sans-serif';c.letterSpacing='3px';c.fillText('The FBI stopped actively investigating in 2016.',602,392);c.fillText('He has never been identified.',602,428);c.restore()})

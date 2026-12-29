// Every shot of the jungle film. A shot starts at a time taken from the voice; u is seconds since it began, d its length, T the film time.
// Clip mode: the film ends after the last recorded chapter, so parts can be shown before the rest is animated.
const FIN=end('a12')+2.4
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
const sc=(n,a=1,b=1)=>{let s=world(n);level(s,a,b);s.lamp.intensity=0;s.lamp2.intensity=0;if(s.cloud)s.cloud.visible=true;return s}
const NIGHTS='#0d173044',WARM=['#ffd9a040','#0a143066'],COLDR=['#9fb6e044','#070c1c88']
const UP={up:1,wind:1},SEAT={hip:[0,-146],feet:[[-24,0],[26,0]],knees:[[-30,-122],[32,-122]]}
// ---------- The row of three seats in the air, with Juliane strapped in by the window. (0,0) is the middle of the row.
function seatRow(back,p={}){let T=p.t||0
 for(let i=0;i<3;i++){let x=-150+i*150,col=['#8f4a3a','#7c5a3c','#5a5f55'][i];if(back){box(x-66,-190,132,250,26,grad(x-66,0,x+66,0,'#6f7178','#5b5d65','#43454d'),O,7);box(x-50,-60,100,80,8,'#53555d',O,4);box(x-50,-168,100,50,10,col,O,4)}else{box(x-66,-190,132,250,26,grad(x-66,0,x+66,0,col,col,'#3a2c2a'),O,7);box(x-46,-184,92,44,12,'#e6dfd0',O,4)}}
 if(!back&&!p.empty)group(-150,58+146*.98,.98,()=>fig('juliane',{t:T,...SEAT,hip:[0,-146],feet:[[-34+8*Math.sin(T*9),-20],[36+8*Math.sin(T*8),-34]],turn:.1,open:1.15,brow:[8,1.4],mouth:'part',lh:[-64,-28],rh:[66,-30],noblink:1,up:1,wind:1,specs:p.specs,...p.pose}))
 if(!back)for(let i=1;i<3;i++)path(`M${-150+i*150-50} 30q30 ${-60-20*Math.sin(T*11+i)} 60 ${-96-20*Math.sin(T*9+i)}`,null,O,13),path(`M${-150+i*150-50} 30q30 ${-60-20*Math.sin(T*11+i)} 60 ${-96-20*Math.sin(T*9+i)}`,null,'#c9c2b0',7)
 if(!back&&!p.empty){path('M-204 34Q-150 50 -96 34',null,O,15);path('M-204 34Q-150 50 -96 34',null,'#c9c2b0',9);box(-164,32,28,20,4,'#b9bdc6',O,4)}
 for(let i=0;i<3;i++){let x=-150+i*150;if(back||i>0||p.empty)box(x-64,46,128,46,16,back?'#4a4c54':['#8f4a3a','#7c5a3c','#5a5f55'][i],O,6)}
 box(-232,86,464,16,4,'#7d828c',O,5);for(let x of [-190,0,190]){path(`M${x-8} 100L${x-14} 168H${x+14}L${x+8} 100Z`,'#7d828c',O,5);path(`M${x-14} 168l-10 18 14 -6 10 14 8 -16Z`,'#5b6068',O,4)}}
const row=(s,o,p)=>{let bk=Math.cos(o.ry||0)<0,m=card(s,o.key||'row',760,860,380,520,{res:o.res||2,...o,ry:0,rz:0},()=>{if(bk){c.save();c.scale(-1,1);seatRow(1,p);c.restore()}else seatRow(0,p);if(o.shade){c.save();c.globalCompositeOperation='source-atop';c.fillStyle=o.shade;c.fillRect(-380,-520,760,860);c.restore()}});m.rotation.set(o.rx||0,o.ry||0,o.rz||0,'XZY');return m}
// Spin that hurries past the edge-on view, where a flat card would vanish
const turnS=a=>a-.45*Math.sin(2*a)
// Air rushing up past a falling camera
const upwind=(T,o={})=>rain(T,{wind:.04,fall:-(o.v||2.2),n:o.n||120,op:o.op??.35,col:o.col||'#dfe9f2'})
// Leaves torn loose, blowing across the picture
function leaves(T,o={}){let n=o.n||26;for(let i=0;i<n;i++){let z=.4+1.6*rand(i+7)**2,v=(o.v||1.4)*(.6+.8*rand(i+3)),m=(a,b)=>((a%b)+b)%b,x=m(rand(i)*1400+T*(o.wind||0)*900*z,1400)-100,y=m(rand(i+300)*1000-T*v*900*z,1000)-150;group(x,y,z*(o.k||1),()=>path('M-26 0Q-6 -17 28 0Q-6 17 -26 0Z',['#4f9a46','#2f7350','#8aa84a','#6b5a2c'][i%4],O,3),T*(3+5*rand(i))+i)}}
// Dark foliage that frames a picture. k pulls it in from the edges.
function frame(T,k=1,col=['#0d1f19','#12291f','#0a1713']){for(let i=0;i<26;i++){let a=i/26*6.283,R=1.22-(.2+.1*rand(i))*k,x=600+Math.cos(a)*760*R,y=337+Math.sin(a)*470*R,l=210+130*rand(i+4);group(x,y,1,()=>path(`M0 ${-l*.14}Q${l*.6} ${-l*.26} ${l} 0Q${l*.6} ${l*.26} 0 ${l*.14}Z`,col[i%3]),a+3.14+.5*Math.sin(i*2)+.03*Math.sin(T*1.4+i))}}
const lids=(u,at_,L)=>{let k=Math.min(1,Math.max(0,(u-at_)/L));return ease(k)}

// ---------- The animals, close up
function jaguarHead(T,o={}){let g=o.open||0,C='#d99a3e',C2='#a5662a',snarl=o.snarl||0
 let ear=d=>{let q=d>0?'M52 -118Q74 -186 118 -164L104 -140L128 -132Q132 -92 104 -72Z':'M-52 -118Q-74 -186 -118 -168Q-140 -120 -104 -72Z';path(q,C2,O,8);path(d>0?'M70 -116Q84 -152 106 -148L98 -112Z':'M-70 -116Q-84 -156 -110 -146Q-118 -112 -98 -92Z','#5b3520')};ear(-1);ear(1)
 let H=path('M-60 -132C-120 -120 -146 -60 -136 4C-132 52 -104 84 -70 108Q-40 146 0 148Q40 146 70 108C104 84 132 52 136 4C146 -60 120 -120 60 -132Q0 -148 -60 -132Z',grad(-120,-140,120,140,'#efb95a',C,C2),O,8)
 within(H,()=>{path('M-70 70Q-54 20 0 26Q54 20 70 70Q64 150 0 160Q-64 150 -70 70Z','#f3e3c4');for(let d of [-1,1]){path(`M${d*20} -28Q${d*60} -66 ${d*96} -34Q${d*70} 4 ${d*30} -2Z`,'#f0d6a4');for(let [x,y,r] of [[34,-104,12],[66,-92,13],[14,-84,9],[96,-60,13],[112,-22,12],[106,20,12],[92,54,10],[44,-72,8],[122,4,8],[78,-116,9]])group(d*x,y,1,()=>{path(`M${-r} 0Q${-r} ${-r} 0 ${-r*.9}M${r*.4} ${-r}Q${r*1.2} 0 ${r*.3} ${r}M${-r*.3} ${r}Q${-r} ${r*.8} ${-r} ${r*.2}`,null,'#2a1a14',6.5)},d*x*.02);for(let i=0;i<4;i++)dot(d*(34+i*11),92+((i%2)*9),2.6,'#2a1a14')}
  dot(0,-104,6,'#2a1a14');dot(0,-64,5,'#2a1a14')})
 let pw=o.pupil??.5;for(let d of [-1,1])group(d*50,-24,1,()=>{c.scale(d,1);let e=path(`M-30 ${10-snarl*3}Q-6 ${-20+snarl*5} 27 ${-13+snarl*1}Q22 14 -4 16Q-18 17 -30 ${10-snarl*3}Z`,'#f2d23c',O,7);within(e,()=>{dot(0,0,17,'#ffe65e');dot(0,0,17,null,'#a8791c',4);oval((o.lx||0)*8*d,0,5+7*pw,11,'#0c0a10');dot(-5*d,-5,3.6,'#fff')});path(`M-34 ${10}L-46 26`,null,O,7);path(`M-28 ${-16-snarl*2}Q0 ${-34+snarl*8} 32 ${-26+snarl*10}`,null,C2,9)})
 path('M-22 -30Q-16 20 -30 44M22 -30Q16 20 30 44',null,C2,6);path('M-30 44Q0 32 30 44Q26 70 0 76Q-26 70 -30 44Z','#6d3a35',O,6);oval(-12,54,5,3.4,O);oval(12,54,5,3.4,O)
 if(g>.05){let m=path(`M-54 88Q0 74 54 88Q${60} ${100+70*g} 0 ${112+74*g}Q-60 ${100+70*g} -54 88Z`,'#4a1418',O,7);within(m,()=>{path(`M-30 ${110+60*g}Q0 ${84+40*g} 30 ${110+60*g}V220H-30Z`,'#c65a5e');for(let d of [-1,1]){path(`M${d*22} 78L${d*34} 84L${d*32} ${100+26*g}Z`,'#fbf3df',O,3);path(`M${d*20} ${114+66*g}L${d*31} ${108+62*g}L${d*27} ${104+30*g}Z`,'#fbf3df',O,3)}for(let i=-2;i<3;i++)box(i*8-3,78,6,11,2,'#fbf3df',O,1.5)})}else path('M0 76V90Q-24 112 -52 96M0 90Q24 112 52 96',null,O,7)
 for(let d of [-1,1])for(let i=0;i<4;i++)path(`M${d*40} ${88+i*6}Q${d*110} ${76+i*12} ${d*172} ${92+i*18+4*Math.sin(T*2+i)}`,null,'#fbf3dfcc',2.6)}
// Jaws from the side, opening towards the left. gape 0..1
function caimanJaws(T,g){let up=.62*g,lo=.42*g,t=(n,x0,x1,y,h,s)=>{for(let i=0;i<n;i++){let x=mix(x0,x1,i/(n-1)),q=h*(.7+.6*rand(i+n));path(`M${x-9} ${y}L${x+9} ${y}L${x-2} ${y+s*q}Z`,'#f6eeda',O,3)}}
 path('M60 -130C240 -170 420 -120 560 40V260H60Z',grad(0,-150,0,240,'#4a5a3c','#2f3d2e','#1d2822'),O,9)
 group(120,30,1,()=>{path('M80 -30L-430 12Q-470 40 -430 62L80 96Z',grad(0,-20,0,96,'#b8545a','#8f8a5e','#5d6242'),O,9);t(12,-420,20,14,30,-1)},-lo)
 path('M-20 -40Q100 40 60 120Q0 80 -60 60Z','#7d2c34')
 group(120,-6,1,()=>{path('M90 60L-440 40Q-486 20 -452 -14Q-420 -34 -360 -22L-180 -56Q-110 -110 -40 -96Q40 -110 100 -70Z',grad(0,-110,0,60,'#5f7048','#3f4f36','#a3434a'),O,9);t(13,-430,30,36,32,1);for(let i=0;i<11;i++)oval(-350+i*38,-24-(i>4?(i-4)*7:0)+6*rand(i),9,5,'#2a3628');oval(-428,-22,14,8,'#2a3628',O,4);group(-34,-86,1,()=>{oval(0,0,32,25,'#4a5a3c',O,7);oval(-2,2,19,16,'#e6c23a',O,5);oval(-3,2,4,13,'#0c0a10')})},up)
 for(let i=0;i<7;i++)path(`M${200+i*48} ${-122+i*i*3.4}l20 -30 18 38Z`,'#33422f',O,6)}
// A giant snake: a thick tube whose pattern slides along it as it crawls
const snakeTex=(()=>{let m=document.createElement('canvas');m.width=256;m.height=256;let h=c;c=m.getContext('2d');box(0,0,256,256,0,grad(0,0,0,256,'#d2b25e','#6f7a3a','#5c6a34','#d2b25e'));for(let y of [118])path(`M20 ${y}Q64 ${y-58} 108 ${y}Q64 ${y+58} 20 ${y}Z`,'#241c18','#e0c46c',7);for(let y of [118])path(`M148 ${y}Q192 ${y-58} 236 ${y}Q192 ${y+58} 148 ${y}Z`,'#241c18','#e0c46c',7);for(let x of [0,128,256])for(let y of [30,206])oval(x,y,22,17,'#241c18','#e0c46c',5);c.globalAlpha=.16;for(let i=0;i<16;i++)for(let j=0;j<16;j++)path(`M${i*16+(j%2)*8} ${j*16}l8 8 -8 8 -8 -8Z`,null,'#000',2);c.globalAlpha=1;c=h;let t=new THREE.CanvasTexture(m);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=4;return t})()
function snake(s,key,P,r,slide,rep=10){let m=made[key];if(!m){let q=new THREE.CatmullRomCurve3(P.map(p=>new THREE.Vector3(...p))),g=new THREE.TubeGeometry(q,120,r,14),t=snakeTex.clone();t.needsUpdate=true;t.repeat.set(rep,1);m=made[key]=new THREE.Mesh(g,new THREE.MeshLambertMaterial({map:t}));m.castShadow=m.receiveShadow=true}m.material.map.offset.x=slide;s.add(m);W3.live(m);return m}
function snakeHead(T){let H=path('M160 -70C40 -96 -70 -80 -150 -34Q-196 -8 -176 22Q-150 56 -40 66Q60 80 160 70Q196 0 160 -70Z',grad(0,-90,0,80,'#7f9a3c','#5c7a34','#b8b452'));path('M150 -71C40 -96 -70 -80 -150 -34Q-196 -8 -176 22Q-150 56 -40 66Q60 80 150 71',null,O,8);within(H,()=>{path('M-120 -20Q0 -50 160 -20V14Q20 -4 -110 14Z','#241c18');path('M-176 24Q-60 34 160 24',null,O,5)});oval(-78,-24,17,16,'#e0a53a',O,6);oval(-79,-24,4,12,'#0c0a10');oval(-160,-8,5,4,O);let k=Math.max(0,Math.sin(T*9));if(k>.1)path(`M-178 20Q${-200-30*k} 26 ${-214-40*k} 14M${-200-30*k} 24Q${-212-30*k} 30 ${-220-36*k} 36`,null,'#b8323c',5)}

// ---------- The opening
const H2=part('h1',.56),LIVE=part('h2',.52),J1=at.h3-.1,J2=mix(at.h3,end('h3'),.42),J3=mix(at.h3,end('h3'),.78),LEAF=end('h3')+.75
const note=(u,d)=>{let q=Math.min(1,Math.max(0,(u-.6)/.4));c.save();c.globalAlpha=q;c.font='600 21px Ink,sans-serif';c.letterSpacing='1.5px';c.shadowColor='#000c';c.shadowBlur=8;c.fillStyle='#fbf7f0';c.fillText('Dramatized. Inspired by a true story.',64,586);c.restore()}
sh('fall',0,(u,d,T)=>{ // a girl in a row of seats, falling through a storm
 let s=sc('storm',1.05,1.1),k=u/d,[a,b]=shake(T,.05);look([a,-1+b+1.5*k,26-9*k],[0,.4,0],40,.05*Math.sin(T));row(s,{x:1.2*Math.sin(T*.9),y:mix(3.2,.6,ease(k*1.2)),z:0,s:3,res:2,rz:.35*Math.sin(T*1.1)+.12,ry:.55*Math.sin(T*1.5),rx:.15},{t:T});halo(s,-30+20*Math.floor(T*1.3),20,-50,50,'#cfdcff',.5*Math.max(0,Math.sin(T*7))*(Math.sin(T*2.2)>.4));shoot(s,{glow:.36});wisps(T,.34,.5);upwind(T,{n:170,op:.42});note(u,d)})
sh('fallface',H2,(u,d,T)=>{ // Juliane
 let s=sc('storm',.95,.95),[a,b]=shake(T,.012);look([.1+a,1.5+b,2.75-.12*u],[0,1.5,.2],30,.12*Math.sin(T*1.4)+.08);card(s,'julF',640,800,320,800,{x:0,y:0,z:.2,res:4,focus:1},()=>fig('juliane',{t:T,...UP,specs:1,noblink:1,turn:.16*Math.sin(T*2),look:[.1,.75],open:1.2,brow:[9,1.5],mouth:'part',lh:[-60,-30],rh:[60,-30]}));shoot(s,{blur:14,glow:.36});wisps(T,.22,.7);upwind(T,{n:110,op:.42,v:2.8});note(9,d)})
sh('green',at.h2-.25,(u,d,T)=>{ // the clouds open and the jungle comes up
 let s=sc('canopy',1,1),[a,b]=shake(T,.08+.05*u),k=u/d;s.fog.near=60;look([a+2,122-44*k,10+b],[4,0,-22+6*k],56,.14*Math.sin(T*1.1)+.25*k);shoot(s,{glow:.24});let q=1-ease(u/.7);if(q>0)tint('#a9b7c2',q);wisps(T,.5*q+.12,1.2,'226,236,240');upwind(T,{n:130,op:.4,v:2.8,col:'#ffffff'});let [x,y]=shake(T,3)
 group(600+x,590+y,1.25,()=>{for(let t of [-1,1]){path(`M${t*110-46} 160Q${t*104-52} 10 ${t*74-34} -96L${t*74+34} -96Q${t*104+52} 10 ${t*110+46} 160Z`,grad(t*110-46,0,t*110+46,0,'#4a608c','#34466c','#273655'),O,7);group(t*72+4*Math.sin(T*8+t),-118,1.9,()=>{path('M-17 14Q-22 -18 -8 -30Q4 -36 15 -26Q22 -8 16 14Z',folk.juliane.skin,O,3.6);for(let i=0;i<4;i++)path(`M${-6+i*6} -29v7`,null,folk.juliane.sk2,2);path('M-19 -2Q0 -18 19 -2',null,O,8);path('M-19 -2Q0 -18 19 -2',null,'#f3ead8',5)})}})})
sh('live',LIVE,(u,d,T)=>{ // small above an endless forest
 let s=sc('canopy',1.02,1),k=u/d,[a,b]=shake(T,.03);s.cloud.visible=false;look([-3+a,70-20*k+b,30],[0,58-24*k,0],46,-.08);row(s,{x:1.5*k,y:61-23*k,z:10,s:3,res:2,rz:.5+.7*u,ry:1.2*u,rx:.2},{t:T});shoot(s,{glow:.26});wisps(T,.16,.8,'240,246,246');upwind(T,{n:90,op:.32,col:'#ffffff'})})
sh('eyes',J1,(u,d,T)=>{ // something is hungry
 let s=sc('deepnight',.7,.6);look([0,1.5,4],[0,1.45,0],34);let k=ease(u/.5),o=lids(u,.0,.18);flat2(s,'jag',520,520,{x:0,y:1.42-.06*k,z:.7+.5*k,s:1.25,res:3,focus:1,shade:'#06141a'+(o>.9?'22':'88')},()=>jaguarHead(T,{pupil:.35,snarl:.8*k,lx:0}));shoot(s,{blur:15,glow:.4});frame(T,1.1+.9*(1-k))})
sh('snake',J2,(u,d,T)=>{ // as thick as a tree trunk
 let s=sc('deepnight',.95,1.1);look([-1.2+.4*u,1.7,7.4],[.2,2.5,0],40,.03);lampAt(s,-1.5,4.4,5.5,46,'#e6f0d8');let P=[];for(let i=0;i<28;i++){let a=i*.52;P.push([.2+Math.cos(a)*1.85,-1+i*.13,-1+Math.sin(a)*1.85])}P.push([-1.0,2.72,1.25],[-1.75,2.8,1.75],[-2.2,2.8,2.0]);W3tree(s);snake(s,'snk',P,.52,-.22*u*3,13);flat2(s,'snh',480,220,{x:-2.5,y:2.8+.03*Math.sin(T*3),z:2.15,s:1.75,res:3,rz:.05},()=>snakeHead(T));shoot(s,{glow:.36});frame(T,.8)})
sh('jaws',J3,(u,d,T)=>{ // out of the river
 let s=sc('swamp',1,1.1),k=1-Math.exp(-u*9),q=Math.max(0,1-u/1.4),[a,b]=shake(T,.05*q);look([a,1.35+b,6.2-.5*k],[0,1.3,0],40,.05);lampAt(s,-2,3.5,4.5,40,'#d8f0ea');flat2(s,'jaws',1160,760,{x:.7-.35*k,y:mix(-1.2,1.75,k),z:1.1,s:1.1,res:2,rz:-.32*k},()=>group(-40,40,.95,()=>caimanJaws(T,k*(1-.3*ease((u-.6)/.3)))));shoot(s,{glow:.34});for(let i=0;i<46;i++){let v=.5+.7*rand(i),t=u*1.25,x=600+(rand(i+4)-.5)*900*(.35+t*v),y=520-760*v*t+900*t*t,r=(3+13*rand(i+9)**2);if(y<700)oval(x,y,r,r*1.5,'#d6efecc0','#ffffff66',1.5)}for(let i=0;i<34;i++){let q=i/33,x=170+860*q,h=(60+130*rand(i))*Math.sin(Math.min(3.1,u*3.2+.25))*(1-.5*Math.abs(q-.5)),R=14+24*rand(i+5);oval(x,655-h*.8,R,R*(1+.5*rand(i)),i%3?'#cfe9e6b8':'#eefaf8d0')}flash(u,.08,'#dff5f0')})
sh('leaves',LEAF,(u,d,T)=>{ // the leaves close over her
 let s=sc('canopy',1,1),k=ease(u/Math.max(.6,end('h4')+.35-LEAF)),[a,b]=shake(T,.05+.25*k*k);look([a,86-72*k*k,16+b],[2,0,-12],58,.3+.5*k);shoot(s,{glow:.24});upwind(T,{n:120,op:.4,v:3,col:'#fff'});leaves(T,{n:Math.round(8+44*k),v:1.6,k:1+k});frame(T,.4+4.4*k**2.4,['#17382a','#205038','#10291f']);let e=u-(end('h4')+.1-LEAF);if(e>0)tint('#05070c',Math.min(1,e/.18))})
const CARD=end('h4')+.55
sh('title',CARD,(u,d,T)=>{tint('#05070c',1);let q=Math.min(1,u/.3)*Math.min(1,Math.max(0,(d-u)/.35));c.save();c.globalAlpha=q;c.textAlign='center';c.fillStyle='#f3ede2';c.font='800 62px Ink,sans-serif';c.letterSpacing='6px';c.fillText('SHE FELL FROM THE SKY',603,322);let r=Math.min(1,Math.max(0,(u-.7)/.35));c.globalAlpha=q*r;c.fillStyle='#8fcf6a';c.font='700 38px Ink,sans-serif';c.letterSpacing='5px';c.fillText('THE JUNGLE WAS WORSE',603,384);c.restore()})

// ---------- The flight
const liner=(s,o)=>{let g=prop(s,o.key||'liner',o.name||'liner',o);let m=made[o.key||'liner'];m.updateMatrixWorld();W3.PROPS_AT.forEach((p,i)=>{if(o.only&&!o.only.includes(i))return;let v=new THREE.Vector3(...p).applyMatrix4(m.matrixWorld);prop(s,(o.key||'')+'disc'+i,'disc',{x:v.x,y:v.y,z:v.z,rx:(o.rx||0),ry:o.ry||0,rz:o.rz||0});made[(o.key||'')+'disc'+i].children[1].rotation.x=o.t*(o.spin??37)+i});return (x,y,z)=>{let v=new THREE.Vector3(x,y,z).applyMatrix4(m.matrixWorld);return [v.x,v.y,v.z]}}
const RZ=-4.84,winCol=(s,c)=>s.win.color.set(c)
// Juliane at the window on the right-hand side of the plane, her mother beside her. The row ahead is missing, so the camera can see them.
const two=(s,T,j={},m={},o={})=>{A(s,'juliane',{x:-1.44,y:.02,z:RZ+.12,res:3.4,blob:0,s:.97},{t:T,...SEAT,specs:1,turn:.2,mouth:'flat',lh:[-34,-8],rh:[34,-8],...j});A(s,'maria',{x:-.98,y:.02,z:RZ+.2,res:3.4,blob:0},{t:T+2,...SEAT,turn:-.3,mouth:'smile',lh:[-34,-8],rh:[34,-8],...m})}
const others=(s,T,sc_=0)=>{[['m1',.56,-4.05],['w1',1.46,-3.12],['m2',.98,-4.95],['w1',1.0,-2.2],['m1',1.44,-4.05]].forEach(([id,x,z],i)=>A(s,id,{key:'ot'+i,x,y:.02,z,res:1.8,blob:0},{t:T+i*1.7,...SEAT,turn:[.2,-.3,.4,.1,-.2][i],look:[[.3,-.4,.5,0,-.2][i],0],mouth:sc_?'part':'flat',brow:sc_?[7,1.3]:[0,0],lh:[-34,-8],rh:[34,-8]}))}
const RIV=part('a1',.6),WIN=part('a2',.5),BIRD=part('a3',.34),LIVED=part('a3',.66),RULE=part('a4',.52)
sh('liner',at.a1-.7,(u,d,T)=>{ // Christmas Eve, 1971
 let s=sc('canopy',1.05,1.05),X=26-13*u,k=u/d;s.sunAt(X,34,20);look([X-26+10*k,39.5-2*k,46-6*k],[X-1,33.6,20],34,.02);liner(s,{x:X,y:34+.15*Math.sin(T),z:20,rx:.04*Math.sin(T*.7),t:T});shoot(s,{glow:.3});wisps(T,.1,.3,'255,255,255');fromBlack(u,.5);caption('CHRISTMAS EVE, 1971',u-.5,3)})
sh('over',RIV,(u,d,T)=>{ // nothing below but trees
 let s=sc('canopy',1.05,1.05),Z=-20-9*u,X=W3.river(Z)+7;s.cloud.visible=false;look([X+4,104-u,Z+34],[X,40,Z-8],38,.04);s.sunAt(X,40,Z);liner(s,{x:X,y:52,z:Z,ry:-Math.PI/2-.12,rx:.05,t:T});shoot(s,{glow:.28});for(let i=0;i<3;i++){let x=((T*60+i*620)%2000)-400;c.save();c.globalAlpha=.4;c.translate(x,140+i*190);c.scale(1,.3);dot(0,0,330,radialE(0,0,330,'rgba(255,255,255,.8)','rgba(255,255,255,0)'));c.restore()}})
sh('row',at.a2-.3,(u,d,T)=>{ // the window seat, near the back
 let s=sc('cabinday',1.1,1.05);winCol(s,'#cfe6f4');hold(u,d,[.35,1.6,-2.2],[-1.0,1.02,RZ],34,.16,-.12);let k=ease((u-1.6)/.6);others(s,T);two(s,T,{turn:mix(-.35,.4,k),look:[mix(-.6,.6,k),.1],mouth:k>.5?'smile':'flat'},{turn:mix(-.1,-.45,k),look:[-.6,0]});[['gift',-.95,-4.3,.3],['gift2',-1.25,-3.7,-.2],['gift3',-.92,-3.2,.2]].forEach(([n,x,z,r],i)=>prop(s,'g'+i,n,{x,y:2.0,z,ry:r,s:.95}));shoot(s,{glow:.32})})
sh('mother',WIN,(u,d,T)=>{ // Juliane and Maria
 let s=sc('cabinday',1,1);winCol(s,'#cfe6f4');look([-.72+.05*u,1.28,-2.75-.05*u],[-1.2,1.04,RZ],33);let k=ease((u-1)/.5);two(s,T,{turn:mix(.35,-.1,k),look:[mix(.7,-.3,k),.1],mouth:'smile',brow:[2,0]},{turn:-.45,look:[-.7,.1],mouth:'smile',brow:[2,0]});halo(s,-1.72,1.3,RZ+.3,1.6,'#e6f3ff',.35);shoot(s,{glow:.34})})
sh('look',at.a3-.3,(u,d,T)=>{ // two people who know this forest
 let s=sc('cabinday',1,1);winCol(s,'#cfe6f4');look([-.4,1.38,-2.95+.05*u],[-1.25,1.04,RZ],34);let k=ease((u-.8)/.5);two(s,T,{turn:-.75*k,look:[-.9*k,.3*k],mouth:'flat'},{turn:mix(-.2,-.7,k),look:[mix(0,-.9,k),.3*k],lean:-.05*k,mouth:'smile'});halo(s,-1.72,1.3,RZ+.3,1.6,'#e6f3ff',.35);shoot(s,{glow:.34})})
sh('bird',BIRD,(u,d,T)=>{ // a macaw over the canopy
 let s=sc('canopy',1.05,1.1),X=-14+13*u,Z=22-6*u,f=Math.sin(T*9);look([X-6+1.5*u,31.5,Z+11],[X+.5,27.5,Z-2],38,-.03);s.sunAt(X,26,Z);[[0,0,0],[-3.4,1.2,-2.6],[-5.2,-1,1.4]].forEach(([x,y,z],i)=>{let F=Math.sin(T*9+i*1.9);prop(s,'mc'+i,'macaw',{x:X+x,y:28+y-.25*F,z:Z+z,ry:-Math.PI/2-.35,s:1.15});made['mc'+i].w.forEach((w,j)=>w.rotation.z=(j?1:-1)*(.12+.75*F))});shoot(s,{glow:.3})})
sh('lived',LIVED,(u,d,T)=>{ // Juliane at the glass
 let s=sc('cabinday',.95,.95);winCol(s,'#d8ecf6');look([-.75,1.2,-3.2-.04*u],[-1.42,1.1,RZ],29);two(s,T,{turn:-.62,look:[-.8,.5],mouth:'smile',brow:[2,0]},{turn:-.6,look:[-.8,.2],mouth:'flat'});halo(s,-1.72,1.3,RZ+.3,1.6,'#e6f3ff',.35);shoot(s,{glow:.34})})
sh('water',at.a4-.35,(u,d,T)=>{ // moving water
 let s=sc('canopy',1.05,1.05),Z=40-7*u;look([W3.river(Z)+4,40,Z+26],[W3.river(Z-34),2,Z-34],44,.03);shoot(s,{glow:.36});wisps(T,.08,.3,'255,255,255')})
sh('rule',RULE,(u,d,T)=>{ // follow it
 let s=sc('canopy',1.05,1.05),Z=20-10*u;look([W3.river(Z)+1,17,Z+17],[W3.river(Z-30),2,Z-30],50,.12*Math.cos(Z*.03));for(let i=0;i<12;i++){let z=Z-6-i*9;halo(s,W3.river(z)+5*Math.sin(i*3),.3,z,3+2*Math.sin(T*3+i*2),'#ffffff',.35)}shoot(s,{glow:.4})})
sh('wall',at.a5-.7,(u,d,T)=>{ // the cloud wall
 let s=sc('wall',1.5,1.7),k=u/d,X=34-9*u;look([4,3,46-3*k],[0,4,-30],46,.02);liner(s,{x:X*.7-4,y:2.5,z:-2-9*k*2,ry:-.75,rz:.02,s:.5,t:T});let f=(T*2.3)%1;if(f<.3)halo(s,-20+18*Math.floor((T*2.3)%4),4,-56,46,'#dfe6ff',.7*(1-f/.3));shoot(s,{glow:.36});tint('#1a2432',.22*k*k)})
const FALLG=part('a6',.42)
sh('shake',at.a6-.35,(u,d,T)=>{ // it begins to shake
 let s=sc('cabinnight',1.3,1.1),[a,b]=shake(T,.016+.012*Math.sin(u*4)),fl=Math.sin(T*31)>.75?.55:1;winCol(s,'#3a4a60');level(s,1.3*fl,1.1*fl);look([.4+a,1.5+b,-2.0],[-.9,1.05,-4.8],40,.06*Math.sin(T*5)+a*2);others(s,T,1);two(s,T,{turn:.3,look:[.6,0],mouth:'part',brow:[8,1.2],lh:[-62,-20],rh:[58,-20]},{turn:-.1,look:[-.2,-.5],mouth:'flat',brow:[5,1.2],lh:[-60,-20],rh:[60,-20]});lampAt(s,-.7,1.9,-3.6,4*fl,'#ffd9a0');shoot(s,{glow:.3});if((T*1.9)%1<.07)tint('#dfe8ff',.35)})
sh('presents',FALLG,(u,d,T)=>{ // bags fall, and the Christmas presents
 let s=sc('cabinnight',1.2,1.05),[a,b]=shake(T,.022),fl=Math.sin(T*27)>.8?.6:1;winCol(s,'#3a4a60');level(s,1.2*fl,fl);look([a,1.35+b,-.4],[0,1.1,-5],44,.1*Math.sin(T*4));others(s,T,1);[['gift',-.9,.1],['gift2',.85,.35],['case',.95,0],['gift3',-.95,.6],['gift',.9,.85],['case',-.9,1.0],['gift2',-.85,1.3],['gift3',.9,1.5]].forEach(([n,x,t0],i)=>{let q=u-t0*.8,z=-1.9-.42*(i%5);if(q<0){prop(s,'pf'+i,n,{x,y:1.9,z});return}let Y=1.9+.5*q-4.9*q*q,h=.12,b_=Math.sqrt(1.8/4.9);if(Y<h)Y=h+.18*Math.abs(Math.sin((q-b_)*9))*Math.exp(-(q-b_)*4);let X=x*(1-Math.min(1,q/.55)*.72);prop(s,'pf'+i,n,{x:X,y:Y,z:z+.35*Math.min(1,q),rx:Math.min(q,.7)*5+i,rz:Math.min(q,.7)*4,ry:i})});for(let i=0;i<4;i++)prop(s,'mb'+i,'leafpaper',{x:-.3+.2*i,y:1.6-.7*((T*.7+i*.3)%1),z:-2.2-.4*i,rx:T*5+i,rz:T*3});shoot(s,{glow:.3});if((T*1.7)%1<.07)tint('#dfe8ff',.35)})
sh('maria',at.a7-.35,(u,d,T)=>{ // Hopefully, this goes all right
 let s=sc('cabinnight',1.15,1),[a,b]=shake(T,.006);winCol(s,'#33435a');look([-.86+a,1.24+b,-2.95-.05*u],[-1.12,1.08,RZ],30,.03*Math.sin(T*3));let k=ease((u-.3)/.5);two(s,T,{turn:.5,look:[.8,-.1],mouth:'flat',brow:[4,1.4]},{turn:mix(0,-.4,k),look:[mix(0,-.6,k),0],mouth:say(T,'flat','a7'),brow:[3,1.4]});lampAt(s,-.9,1.9,-3.7,3.6,'#ffd9a0');shoot(s,{glow:.32});if((T*1.3)%1<.05)tint('#dfe8ff',.3)})
const BOLT=part('a8',.3)
sh('bolt',at.a8-.5,(u,d,T)=>{ // lightning on the right wing
 let s=sc('storm',1,1.1),h=T-BOLT,X=14-15*u,[a,b]=shake(T,h>0?.12*Math.exp(-h*2):.03);look([X-17+a,5+b,-31],[X-1,.3,-4],38,-.04);s.sunAt(X,0,0);let W=liner(s,{x:X,y:0,z:0,rx:.06*Math.sin(T*2),t:T});let hit=W(-1.4,.0,-10.6);if(h>0){halo(s,...hit,5+3*Math.sin(T*31),'#ff8a3c',.95);halo(s,...hit,2.6,'#fff2c0',.9);for(let i=0;i<14;i++){let q=((h*1.5+i/14)%1);if(h>q*.5)halo(s,hit[0]+q*16,hit[1]+.5*Math.sin(i*2+T*3),hit[2],1.5+4*q,q<.25?'#ff7a34':'#15181f',.6*(1-q),q<.25)}lampB(s,hit[0],hit[1]+1,hit[2]-2,40,'#ff9a50')}
 if(h>0&&h<.32)lampAt(s,hit[0],hit[1]+5,hit[2]-6,200,'#cfe0ff');shoot(s,{glow:.4});wisps(T,.3,1.4);rain(T,{wind:1.3,fall:.5,n:150,op:.36});if(h>0&&h<.34){let [x,y]=proj(...hit);bolt([x+170,-30],[x,y],T,'#a9c4ff',1.25);bolt([x+70,170],[x+230,330],T+.1,'#a9c4ff',.5)}if(h>0)flash(h,.22,'#eef3ff')})
const QUIET=at.a9-.35,HANDS=part('a9',.5)
sh('quiet',QUIET,(u,d,T)=>{ // no sound at all
 let s=sc('cabinnight',1.4,1.2);winCol(s,'#ffb070');look([-.8,1.24,-3.05-.03*u],[-1.2,1.06,RZ],31);two(s,T*.3,{turn:.55,look:[.9,0],open:1.2,noblink:1,mouth:'part',brow:[8,1.5]},{turn:-.55,look:[-.9,0],open:1.1,noblink:1,mouth:'flat',brow:[4,1.5]});lampAt(s,-1.6,1.3,RZ+.9,6,'#ff9a50');shoot(s,{glow:.4});tint('#fff3e0',.1+.5*Math.max(0,1-u/.5))})
sh('hands',HANDS,(u,d,T)=>{ // on the armrest
 let s=sc('cabinnight',1.1,1);winCol(s,'#ffb070');look([-.9,1.05,-2.95],[-1.05,.95,RZ],30);let k=ease(u/.5);flat2(s,'hnds',900,520,{x:-.95,y:.95,z:-3.85,s:.34,res:4,focus:1},()=>{box(-330,40,660,90,26,grad(0,40,0,130,'#565862','#33353d'),O,8);group(80,24,1.05,()=>hand(0,0,folk.juliane,.05,-1,folk.juliane.top));group(mix(-190,-20,k),mix(-60,-2,k),1.1,()=>hand(0,0,folk.maria,.08,1,folk.maria.top))});shoot(s,{blur:13,glow:.36});tint('#fff3e0',.08);if(u>d-.08)tint('#fff',1)})
sh('apart',at.a10-.55,(u,d,T)=>{ // the plane comes apart
 let s=sc('storm',1.1,1.2),q=Math.max(0,u-.28),X=6-7*u,[a,b]=shake(T,.05+.3*Math.exp(-q*2)*(q>0));look([X-9+a,3.5+b,37-2*u],[X+1,-1.2*q,0],40,.03+.05*q);s.sunAt(X,0,0)
 let WA=liner(s,{key:'la',name:'linerA',only:[1,3],x:X-2.6*q,y:-1.3*q*q,z:0,rz:.24*q,rx:.5*q,t:T});prop(s,'lb','linerB',{x:X+3.4*q,y:.5*q-1.5*q*q,z:-.8*q,rz:-.5*q,rx:-.3*q,ry:.35*q});prop(s,'lw','linerW',{x:X+4.5*q,y:1.6*q-1.2*q*q,z:-3.5*q,rx:-1.1*q,rz:.7*q});let f=WA(0,.2,-9);
 if(q>0){for(let i=0;i<20;i++){let v=[(rand(i)-.2)*13,(rand(i+30)-.35)*10,(rand(i+60)-.4)*9];prop(s,'sc'+i,i%5===4?['gift','case'][i%2]:'scrap',{x:X+1.6+v[0]*q,y:v[1]*q-3*q*q,z:v[2]*q,rx:q*6*rand(i)+i,rz:q*5*rand(i+2),ry:i,s:.35+.7*rand(i+7)})}for(let i=0;i<16;i++){let p=(i/16+q*.6)%1;halo(s,X+3+p*13,1.2*Math.sin(i*2)+1.2*p,-5+3*rand(i),3+6*p,p<.22?'#ff8a3c':'#14171e',.7*(1-p),p<.22)}lampB(s,X+2,3,4,50*Math.exp(-q),'#ff9a50');
  let g=Math.max(0,q-.9);if(q>.5)row(s,{x:X+3+3.6*(q-.5),y:-1-1.2*(q-.5)-4.2*(q-.5)**2,z:6*(q-.5),s:1.5,rz:1.2*q,ry:turnS(q*2.4),res:1.4},{t:T})}
 shoot(s,{glow:.42});wisps(T,.34,1.2);rain(T,{wind:1.2,fall:.6,n:140,op:.34});flash(u,.14,'#fff');if(q>0)flash(q,.3,'#ffe6c4')})
const SPIN=part('a11',.36),SPIN2=part('a11',.7)
sh('alone',at.a11-.7,(u,d,T)=>{ // only her row, and two miles of air
 let s=sc('storm',1,1.05),k=u/d,[a,b]=shake(T,.04);look([a,9+b,21-3*k],[0,0,-3],44,.06*Math.sin(T));row(s,{x:.6*Math.sin(T),y:1.6-1.2*k,z:0,s:3,rz:.5*Math.sin(T*.8)-.25,ry:turnS(T*2.4),rx:-.25,res:2},{t:T});shoot(s,{glow:.36});wisps(T,.4,.45);upwind(T,{n:160,op:.42})})
sh('spin',SPIN,(u,d,T)=>{ // like the seed of a maple tree, from below
 let s=sc('stormtop',1.5,1.3),k=u/d;let rx=W3.river(20);look([rx,9,24],[rx,36-6*k,2],50,.05);row(s,{x:rx+2.5*Math.sin(T*1.7),y:36-14*k,z:4+2.5*Math.cos(T*1.7),s:5,rz:.62,ry:turnS(T*5),rx:.1,res:1.8,shade:'#1a263430'},{t:T});shoot(s,{glow:.3});rain(T,{wind:.1,fall:1.3,n:120,op:.3});leaves(T,{n:8,v:-.35,wind:.4})})
sh('above',SPIN2,(u,d,T)=>{ // and from above, with the trees coming
 let s=sc('stormtop',1.15,1.2),k=u/d,Y=96-66*k*k,[a,b]=shake(T,.05);s.fog.near=50;look([a,Y+11,9+b],[1,Y-20,-5],50,.2+.5*k);let m=row(s,{x:.6,y:Y,z:-.6,s:1.7,ry:0,res:1.8,shade:'#1a263426'},{t:T});m.rotation.set(-1.05,0,T*4.4,'XYZ');shoot(s,{glow:.28});wisps(T,.28*(1-k),.7,'150,166,180');upwind(T,{n:130,op:.36})})
const HIT=at.a12-.35
sh('branches',HIT,(u,d,T)=>{ // the trees do the rest
 let E=end('a12')+.1-HIT,k=Math.min(1,u/E),s=sc('deep',.95,.9),[a,b]=shake(T,.06+.1*Math.exp(-((u*2.6)%1)*5));look([a,31-27*k,6+b],[.6,29-29*k,-7],54,.35*Math.sin(u*3));let m=row(s,{x:.4+.8*Math.sin(u*5),y:29.2-27*k,z:-1.2,s:1.8,rz:.7*Math.sin(u*4)+.4,ry:.7*Math.sin(u*3),res:2},{t:T,pose:{open:.05,mouth:'grit',brow:[-3,1]}});shoot(s,{glow:.28});leaves(T,{n:46,v:1.9,k:1.3});for(let i=0;i<7;i++){let q=(u*1.9+i/7)%1,sd=i%2?1:-1,y=760-1000*q;group(600+sd*(420-90*rand(i)),y,1.1,()=>{path(`M${sd*380} -26L${-sd*120} -8L${-sd*150} 6L${sd*380} 34Z`,'#4a3a2a',O,6);for(let j=0;j<6;j++)group(sd*(-110+j*62),-6+(j%2?26:-22),1.5,()=>path('M-30 0Q-6 -22 40 0Q-6 22 -30 0Z',['#3a8248','#5fae4a','#2f7350'][j%3],O,4),(j%2?1:-1)*(1.1+.3*sd))},sd*.22)}upwind(T,{n:60,op:.25});if(u>E-.12)tint('#05070c',Math.min(1,(u-E+.12)/.12))})

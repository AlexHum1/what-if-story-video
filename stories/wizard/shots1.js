// Hook, chores, bedtime and the glasses.
const TRIP=part('h2',.40),FLY=part('h2',.62),STOP=at.h3+.06,SPLAT=at.h9+.02
const FOOD=[ // where each thing hangs once time stops: kind, x, y, z, size
 ['noodles',-.15,2.15,.35,1.5],['noodles',.95,1.75,-.5,1.1],['milk',.85,1.35,.75,1.25],['tray',-.75,1.75,.1,1],['plate',.35,2.45,-.1,1.1],
 ...[[-1.35,1.45,.5],[-1.05,2.2,-.3],[-.55,2.5,.5],[.1,1.7,.95],[.5,2.0,.6],[1.25,2.3,.1],[1.5,1.55,-.2],[-.35,1.45,-.9],[-1.6,1.95,-.6],[.75,2.65,-.7],[1.75,2.05,.7]].map(p=>['meatball',...p,1.15]),
 ...Array.from({length:14},(_,i)=>['drop',.95+.12*i*(rand(i)+.4)*.8,1.45+.35*Math.sin(i*1.3)+.03*i,.7+.4*(rand(i+4)-.5),.5+.7*rand(i+8)])]
// k: 0 on the tray, 1 hanging in the air. fall: seconds since everything let go
function food(s,T,k=1,fall=0,ox=0,oz=0,skip){FOOD.forEach(([n,x,y,z,q],i)=>{if(skip===i)return
 let bob=k>=1&&!fall?.025*Math.sin(T*1.8+i):0,e=1-(1-k)**2,X=mix(.05,x,e),Y=mix(1.0,y,e)+.5*Math.sin(k*3.14)*.4+bob,Z_=mix(.45,z,e),r=(k<1?k*5:5)+i
 if(fall)Y=Math.max(.05+.05*rand(i),Y-6.5*fall*fall);prop(s,n+i,n,{x:X+ox,y:Y,z:Z_+oz,s:q,rx:r*.5,ry:r*.3+(k>=1&&!fall?T*.12:0),rz:n==='tray'?.5*e:r*.2})})}
const KIDS=[['a',-3.3,-3.35,.8],['b',-4.5,-3.35,.6],['e',3.2,-3.35,-.8],['f',4.4,-3.35,-.6],['maya',2.9,-.35,-.9],['g',4.1,-.35,-.7],['d',-3.0,-.35,.9],['milo',-4.2,-.35,.7],['h',-3.4,2.65,.9]]
function eaters(s,T,mode,only){KIDS.forEach(([id,x,z,turn],i)=>{if(only&&!only.includes(id))return;let ch=mode==='eat'?Math.max(0,Math.sin(T*7+i*2)):0
 P(s,id,{x,y:.12,z,s:.98,blob:0,res:z>-1?2:1.4},{t:mode==='stare'?i:T,legs:'none',noblink:mode==='stare',wide:mode==='stare',look:[turn*.9,mode==='stare'?-.6:0],turn:turn*.8,mouth:mode==='eat'?ch*.6:mode==='stare'?'o':'smile',brow:mode==='stare'?[14,14,0]:[0,0,0],rh:[70,mode==='eat'?90+30*ch:120],lh:[-60,170],tilt:mode==='stare'?0:.04*Math.sin(T*2+i)})
 prop(s,'kp'+id,'plate',{x:x+.05,y:.83,z:z+.55,s:1.1})})}
const cafe=(T,mode='stare',only)=>{let s=world('cafe');level(s);s.lamp.intensity=0;s.sunAt(0,0,-1);eaters(s,T,mode,only);prop(s,'cpot','pot',{x:0,y:1.02,z:-7.45,s:.95});return s}

shot(0,(u,d,T)=>{ // walking through the cafeteria with his lunch
 let s=cafe(T,'eat'),q=u/d,z=-3.4+3.0*q;glide(ease(q),[[1.7,2.3,3.2],[0,1.0,-3],44],[[.35,1.35,3.0],[0,1.1,z],36])
 Z(s,{x:0,y:walkY(T),z,s:1},{t:T,legs:'walk',lh:[-46,132],rh:[46,132],lk:'open',rk:'open',armsFront:1,mouth:T>at.h2?'laugh':'smile',tilt:.05*Math.sin(T*4.5),brow:[4,4,0]})
 let Y=.42+walkY(T);prop(s,'htray','tray',{x:0,y:Y,z:z+.28});prop(s,'hn','noodles',{x:-.08,y:Y+.13,z:z+.3,s:.8});prop(s,'hm','milk',{x:.2,y:Y+.17,z:z+.28,s:.8});for(let i=0;i<4;i++)prop(s,'hb'+i,'meatball',{x:-.14+.07*i,y:Y+.24,z:z+.34+.03*(i%2),s:.55})
 prop(s,'bag','bag',{x:.12,y:0,z:.85,ry:.4});shoot(s)})
shot(TRIP-.1,(u,d,T)=>{ // the trip, and lunch leaves the tray
 let s=cafe(T,'eat'),q=io(u,0,.45),k=clamp((T-FLY+.5)/(at.h3-FLY+.45))*.93;hold(u,d,[-2.3,.75,3.4],[.1,1.25,.1],40,.1,.3,-.04)
 Z(s,{x:-.25+.25*q,y:.16*Math.sin(q*3.14),z:-.35,s:1,rz:-.42*q},{t:T,noblink:1,legs:'walk',glasses:u>.42?'off':'on',wide:1,look:[.3,-.8],mouth:'gasp',brow:[16,16,0],lh:[-110,60-20*q],rh:[116,40],lk:'open',rk:'open',sweat:u>.4})
 prop(s,'bag','bag',{x:-.45,y:0,z:.25,ry:.4,rz:-.3*q});food(s,T,k)
 if(u>.42){let g=u-.42;card(s,'gl',220,120,110,60,{x:.1+.9*g,y:Math.max(.12,1.15+1.2*g-3.4*g*g),z:.5,res:2,rz:-g*7},()=>looseGlasses())}
 shoot(s,{glow:.22})})
function looseGlasses(k=1){group(0,0,k,()=>{for(let d of [-1,1]){path(`M${d*48-40} -20H${d*48+38}L${d*48+16} 26H${d*48-22}Z`,'#241b3d',K,16);path(`M${d*48-40} -20H${d*48+38}L${d*48+16} 26H${d*48-22}Z`,null,'#ffd91a',9);poly2([[d*48+16,-42],[d*48-22,2],[d*48-2,4],[d*48-22,44],[d*48+26,-6],[d*48+6,-8]],'#ffe21c',K,5)}})}
shot(STOP-.1,(u,d,T)=>{ // STOPPO
 let s=cafe(T,'stare',['a','e','maya','d']);let k=1-Math.exp(-16*u);look([.12,1.12,2.0-.35*k],[0,1.08,0],36+6*Math.exp(-8*u),.03*Math.sin(u*50)*Math.exp(-5*u))
 Z(s,{x:0,y:0,z:0,s:1,res:4.2,focus:1,blob:0,sq:.06*Math.exp(-7*u)*Math.cos(24*u)},{t:T,noblink:1,glasses:'off',wide:1,mouth:say(T,.9,'h3')>.2?'shout':'gasp',brow:[14,14,-.5],look:[0,-.3],lh:[-128,60],rh:[128,56],lk:'open',rk:'open'})
 shoot(s,{blur:16});rays(600,330,T,'#ffffff',30,.55);flash(u-.08,.22,'#fff3b0')})
shot(end('h3')+.12,(u,d,T)=>{ // and it stops
 let s=cafe(T),q=u/d,a=mix(-.55,.35,ease(q));look([Math.sin(a)*4.6,1.5,Math.cos(a)*4.6],[.05,1.5,0],mix(40,37,q))
 Z(s,{x:0,y:0,z:-.3,s:1,res:3},{t:T,noblink:1,glasses:'off',wide:1,look:[.8*Math.sin(u*1.7),-.9],mouth:'o',brow:[16,16,0],lh:[-116,70],rh:[116,66],lk:'open',rk:'open',turn:.3*Math.sin(u*1.7)})
 food(s,T);for(let i of [0,2,5,8,10,13])halo(s,FOOD[i][1],FOOD[i][2],FOOD[i][3]-.12,.62,'#a9d8ff',.38+.15*Math.sin(T*3+i));shoot(s,{glow:.26});flash(u,.16)})
shot(at.h5-before,(u,d,T)=>{ // spaghetti, milk, eleven meatballs
 let s=cafe(T,'stare',['a','e','maya','g']),L=[part('h5',.0),part('h5',.2),part('h5',.36),part('h5',.68)],i=L.filter(x=>T>=x-.05).length,C=[[[-.5,2.1,1.9],[-.15,2.1,.3],30],[[-.5,2.1,1.9],[-.15,2.1,.3],30],[[1.2,1.45,2.2],[.95,1.4,.7],30],[[0,1.95,3.6],[.1,2.0,0],34],[[.4,1.25,4.9],[.05,1.45,0],38]],k=i<2?1:io(T,L[i-1]-.05,L[i-1]+.35);glide(k,C[Math.max(0,i-1)],C[i])
 Z(s,{x:0,y:0,z:-.3,s:1,res:2.6},{t:T,noblink:1,glasses:'off',wide:1,look:[.3,-.8],mouth:'o',brow:[16,16,0],lh:[-100,100],rh:[100,100],lk:'open',rk:'open'})
 food(s,T);for(let j of [0,2,5,8,10,13])halo(s,FOOD[j][1],FOOD[j][2],FOOD[j][3]-.12,.6,'#a9d8ff',.4);shoot(s,{glow:.26})})
shot(at.h6-before,(u,d,T)=>{ // nobody moves
 let s=cafe(T,'none',[]);hold(u,d,[-1.1,1.35,1.9],[-3.7,1.05,-.6],36,.12,-.3)
 for(let [id,x,z,e] of [['d',-3.0,-.35,.8],['milo',-4.2,-.35,.7],['a',-3.6,-3.35,.7]]){P(s,id,{x,y:.12,z,s:.98,blob:0,res:3},{t:3,legs:'none',noblink:1,wide:1,look:[e+.25*Math.sin(u*2),-.6],turn:.5,mouth:id==='milo'?'gasp':'o',brow:[15,15,0],rh:[62,84],lh:[-60,170],rk:0});prop(s,'fk'+id,'meatball',{x:x+.25,y:.98,z:z+.05,s:.7})}
 prop(s,'fm','meatball',{x:-2.2,y:1.75,z:.2,s:1.2,ry:T*.3});prop(s,'fn','noodles',{x:-2.6,y:2.0,z:-.7,s:1.2,ry:T*.2});shoot(s)})
shot(at.h7-before,(u,d,T)=>{ // poke
 let s=cafe(T,'stare',['a','e','d']),P0=part('h7',.42),v=T-P0,k=io(T,P0-.5,P0);hold(u,d,[.1,1.5,2.1],[.05,1.38,.6],30,.06)
 Z(s,{x:-.32,y:.02,z:-.15,s:1,res:3.6},{t:T,noblink:1,glasses:'off',look:[.8,-.1],turn:.5,mouth:v>.1?'smile':'o',brow:[14,8,0],tilt:.08,lh:[-78,196],rh:[mix(90,128,k)-14*io(v,.05,.35),mix(120,20,k)],rk:'point',open:1,wide:v>0})
 prop(s,'pk','meatball',{x:.4+.03*Math.max(0,1-Math.exp(-v*4))*(v>0),y:1.42,z:.35,s:1.5,ry:v>0?14*(1-Math.exp(-.9*v)):0,rx:.3});halo(s,.4,1.42,.2,.7,'#a9d8ff',.45)
 for(let i of [0,2,6,9,10])prop(s,'pf'+i,FOOD[i][0],{x:FOOD[i][1]*1.1,y:FOOD[i][2]+.03*Math.sin(T*2+i),z:-1.3,s:1.2,ry:i});shoot(s)})
shot(at.h8-before,(u,d,T)=>{ // picks the glasses up and puts them back on
 let s=cafe(T,'stare'),a=part('h8',.2),b=part('h8',.46),g=part('h8',.62),dn=io(T,at.h8,a)-io(T,a+.15,b),k=clamp((T-g)/.9);hold(u,d,[.6,1.3,3.3],[.05,1.25,0],37,.18,-.5)
 let got=T>a+.1;Z(s,{x:0,y:-.0,z:-.1,s:1,res:3.2,sq:-.2*dn,rz:-.12*dn},{t:T,noblink:1,...(got?zippzyGlasses(1-k):{glasses:'off',rh:[mix(78,110,dn),mix(196,240,dn)]}),look:[.4*dn,dn-.3*(1-dn)],mouth:k>=1?'awk':'flat',brow:[8,8,.3]})
 if(!got)card(s,'gl',220,120,110,60,{x:.5,y:.12,z:.15,res:2,rz:.1},()=>looseGlasses())
 food(s,T);shoot(s)})
shot(at.h9-.24,(u,d,T)=>{ // splat
 let s=cafe(T,'stare'),v=T-SPLAT;look([-.35,1.45,4.4+(v>0?.06*Math.sin(v*60)*Math.exp(-6*v):0)],[.35,1.35,0],37)
 let hit=v>.42;Z(s,{x:-.75,y:0,z:-.1,s:1,res:2.8,sq:hit?-.05*Math.exp(-5*(v-.42)):0},{t:T,noblink:1,mouth:hit?'wobble':'awk',brow:[14,14,.4],lh:[-60,140],rh:[60,140],armsFront:1})
 P(s,'prin',{x:.85,y:0,z:-.2,s:1.22,res:2.8,sq:hit?-.06*Math.exp(-6*(v-.42))*Math.cos(20*v):0},{t:T,noblink:1,open:hit?.02:.7,mouth:'flat',brow:[-8,-8,.7],lh:[-50,150],rh:[50,150],over:hit?mess:0})
 if(v<.6)food(s,T,1,Math.max(0,v),.6*clamp(v*2.5),0);else for(let i=0;i<9;i++)prop(s,'fl'+i,i%3?'meatball':'noodles',{x:-.2+1.9*rand(i),y:.07,z:.2+1.1*rand(i+9),ry:i,s:1})
 if(v>.38&&v<.8)for(let i=0;i<10;i++){let a=i*.63,r=(v-.38)*3;prop(s,'sp'+i,'drop',{x:.85+Math.cos(a)*r,y:1.6+Math.abs(Math.sin(a))*r-3*(v-.38)**2,z:.3,s:.9})}
 shoot(s)})
function mess(){for(let [x,y,r] of [[-40,-92,1],[20,-104,1.1],[62,-78,.8]])for(let i=0;i<5;i++)path(`M${x-40*r} ${y+i*7}q${20*r} ${-26-i*3} ${42*r} ${-4+i}t${38*r} ${8+i*4}`,null,i===2?'#e0533a':'#ffd98a',8);path('M-70 -70q-18 40 -6 74M70 -64q14 40 4 66',null,'#ffd98a',8);for(let [x,y] of [[-14,-120],[44,-108],[-62,-84]])dot(x,y,19,radial(x-6,y-8,28,'#c27443','#8f4a26'),K,4.5);path('M-50 100Q-30 130 0 112Q30 140 56 104L50 170Q20 150 0 176Q-30 150 -52 168Z','#e0533acc');path('M36 -30Q60 -34 58 8Q56 40 48 40Q40 38 42 4Z','#fff',K,3)}
shot(at.h10-before,(u,d,T)=>{ // the principal, wearing lunch
 let s=cafe(T,'stare',['a','e','maya']);hold(u,d,[.35,1.55,2.6],[0,1.42,0],34,.24);let y=1.95-io(u,.5,d*.95)*.0
 P(s,'prin',{x:0,y:0,z:0,s:1.22,res:4,focus:1,blob:0},{t:T,noblink:1,open:u>.5?mix(.02,.75,io(u,.5,.8)):.02,mouth:'flat',brow:[-10,-10,io(u,.4,1)],over:mess,lh:[-78,196],rh:[78,196],tint:['#ff5a4a',.3*io(u,.7,d)]})
 shoot(s,{blur:13})})
shot(at.h11-.12,(u,d,T)=>{
 let s=cafe(T,'stare',['a','e']);hold(u,d,[.15,1.5,2.0],[0,1.45,0],38,.1);let z=.02*Math.sin(u*55)*Math.exp(-2*u)
 P(s,'prin',{x:z,y:0,z:0,s:1.22,res:4,focus:1,blob:0},{t:T,noblink:1,open:1,mouth:say(T,'flat','h11'),brow:[-10,-10,1.1],over:mess,lh:[-120,110],rh:[112,70],rk:'point',tint:['#ff4a3a',.45]});shoot(s,{blur:14});tint('#ff3a2a',.06)})
shot(at.h12-before,(u,d,T)=>{ // you can't
 let s=cafe(T,'stare');hold(u,d,[-.3,1.2,2.5],[0,1.08,0],35,.12);let k=io(T,part('h12',.45),part('h12',.75))
 Z(s,{x:0,y:0,z:0,s:1,res:3.8,focus:1,blob:0},{t:T,mouth:k>.4?'awk':'wobble',brow:[14*k+4,14*k+4,.3],lh:[mix(-78,-122,k),mix(196,96,k)],rh:[mix(78,122,k),mix(196,96,k)],lk:k>.5?'open':0,rk:k>.5?'open':0,tilt:.09*k,sweat:1});shoot(s,{blur:12})})
const kitchen=(T,o={})=>{let s=world('kitchen');level(s);s.lamp.intensity=0;s.sunAt(0,1,-1);if(o.pot!==0){let p=prop(s,'kpot','pot',{x:o.px||0,y:.97,z:.72,s:.68});p.soup.rotation.z=o.stir||0;prop(s,'triv','trivet',{x:o.px||0,y:.95,z:.72});halo(s,o.px||0,1.45,.6,1.1,'#b45cff',.28+.08*Math.sin(T*3))}return s}
const stirPose=(a,o={})=>({lh:[-74,150],rh:[12+30*Math.cos(a),120+10*Math.sin(a)],rk:0,armsFront:1,...o})
const spoonAt=(s,a,o={})=>prop(s,'spoon','spoon',{x:.13*Math.cos(a),y:1.2,z:.72+.13*Math.sin(a),s:.8,rz:-.22*Math.cos(a),rx:.22*Math.sin(a),...o})
const soupStars=(s,T,n=3,x=.0,z=.8,y=1.4)=>{for(let i=0;i<n;i++){let q=((T*.35+i/n)%1);starCard(s,'ss'+i,x+.35*Math.sin(i*2.4+q*4),y+q*1.3,z,.36*Math.sin(Math.min(1,q*4)*1.57)*(1-q*.35),{r:Math.sin(T*2+i)*.4,wink:i%2});halo(s,x+.35*Math.sin(i*2.4+q*4),y+q*1.3,z-.05,.55,'#ffd24a',.5*(1-q))}}
shot(at.h13-before,(u,d,T)=>{ // the most normal kid in the world
 let s=world('town');s.sunAt(0,0,-3);hold(u,d,[-.7,1.15,4.4],[0,1.05,0],35,.22,.5);s.fog.near=26
 Z(s,{x:0,y:walkY(T)*0-.05,z:0,s:1,res:3.2},{t:T,mouth:u>1?'laugh':'smile',brow:[6,6,0],lh:[-78,196],rh:[112+8*Math.sin(T*9),40],rk:'open',tilt:.06*Math.sin(T*2.4)})
 for(let [id,x,z,v] of [['a',-2,-5,1],['g',2.2,-7,-1],['mail',3.6,-3,1]])P(s,id,{x,y:Math.abs(x)>2.6?.075:-.05,z:z+v*u*.6,s:1.05,res:1.6},{t:T+x,...swing(T+x)});shoot(s,{glow:.24})})
shot(at.h14-before,(u,d,T)=>{ // house, cat, mom
 let i=T>part('h14',.62)-.1?2:T>part('h14',.36)-.1?1:0
 if(i===0){let s=world('town');s.sunAt(-3,0,-4);look([-2.2,1.5,2.4-u*.3],[5.4,2.7,0],42);shoot(s)}
 if(i===1){let s=kitchen(T,{pot:0}),v=T-part('h14',.36)+.1,k=io(v,.35,.6);look([-.15,1.35,2.9],[0,1.3,.4],34);card(s,'cat',340,390,170,140,{x:0,y:.98+.82*.82,z:.5,s:.82,res:3},()=>cat({t:T,paper:k<.5,look:Math.sin(v*4)*k}));shoot(s)}
 if(i===2){let s=kitchen(T,{pot:0}),v=T-part('h14',.62)+.1;look([.2,1.6,3.4],[0,1.45,0],36);P(s,'mom',{x:0,y:0,z:-.15,s:1.2,res:3,blob:0},{t:T,mouth:'grin',happy:v>1.1,rh:[116,40+6*Math.sin(T*10)],rk:'open',brow:[8,8,0],tilt:.05});let f=v<.5?0:(v-.5);for(let j=0;j<3;j++)prop(s,'fd'+j,'dish',{x:-1.35+j*.32,y:Math.max(.97,2+.05*Math.sin(T*3+j)-7*f*f),z:-.4,rx:f>.4?0:.6,ry:T});shoot(s)}})

// ---------- soup
shot(at.s1-before,(u,d,T)=>{let a=T*3.4,s=kitchen(T,{stir:-a});glide(ease(u/d),[[2.0,2.3,4.1],[0,1.35,0],40],[[.5,1.85,3.3],[0,1.42,0],37]);spoonAt(s,a)
 Z(s,{x:0,y:.5,z:-.02,s:1,res:3,blob:0},{t:T,legs:'none',...stirPose(a),mouth:'smile',brow:[5,5,0],tilt:.05*Math.sin(a)});soupStars(s,T,1);shoot(s)})
shot(at.s2-before,(u,d,T)=>{let a=T*3.4,s=kitchen(T,{stir:-a});hold(u,d,[-.4,1.75,3.1],[-.45,1.45,0],37,.08);spoonAt(s,a)
 Z(s,{x:.1,y:.5,z:-.02,s:1,res:3,blob:0},{t:T,legs:'none',...stirPose(a),mouth:'flat',turn:-.5,brow:[6,6,0]})
 P(s,'mom',{x:-1.0,y:.05,z:-.25,s:1.2,res:3,blob:0},{t:T,legs:'none',mouth:say(T,'smile','s2'),look:[.8,.2],turn:.5,rh:[104+16*Math.cos(T*4),84+16*Math.sin(T*4)],rk:'point',tilt:.04});shoot(s)})
shot(at.s3-before,(u,d,T)=>{let s=kitchen(T);hold(u,d,[.35,1.65,2.2],[0,1.55,0],34,.08);spoonAt(s,.6);Z(s,{x:0,y:.5,z:-.05,s:1,res:4,blob:0},{t:T,legs:'none',...stirPose(.6),mouth:say(T,'smirk','s3'),turn:-.5,tilt:-.1,brow:[14,2,0]});shoot(s)})
shot(end('s3')+.12,(u,d,T)=>{let s=kitchen(T,{pot:0}),k=io(u,.1,.7);level(s,mix(1,.45,k),mix(1,.25,k));hold(u,d,[.1,1.5,2.5],[0,1.42,0],34,.3);P(s,'mom',{x:0,y:0,z:0,s:1.2,res:4.4,blob:0,focus:1},{t:T,noblink:1,open:.75,mouth:say(T,'flat','s4'),brow:[-4,-4,.5*k]});shoot(s,{blur:14,glow:.1})})
shot(at.s5-before,(u,d,T)=>{let a=T*3.2,s=kitchen(T,{stir:-a}),B=part('s5',.72),v=T-B;hold(u,d,[.3,2.3,1.75],[0,1.32,.7],34,.12);spoonAt(s,a);for(let i=0;i<6;i++){let q=(T*1.3+i*.37)%1,b=i*2.1;prop(s,'bub'+i,'bub',{x:.2*Math.cos(b),y:1.3+.03*Math.sin(q*3.14),z:.72+.2*Math.sin(b),s:1.3*Math.sin(q*3.14)})}
 if(v>0){let k=1-Math.exp(-3*v);starCard(s,'bs',-.16,1.42+.72*k,.6,.75*spring(v*.8),{r:.5*Math.sin(v*5),wink:v>.7,res:3});halo(s,-.16,1.42+.72*k,.5,1.2,'#ffd24a',.7)}shoot(s,{glow:.3})})
shot(at.s6-before,(u,d,T)=>{let a=T*3.4,s=kitchen(T,{stir:-a});hold(u,d,[0,1.75,2.9],[0,1.6,0],36,.1);let k=io(T,part('s6',.6),part('s6',.75));spoonAt(s,a);soupStars(s,T,3);Z(s,{x:0,y:.5,z:-.02,s:1,res:3.4,blob:0},{t:T,legs:'none',...stirPose(a),...(k>.02?{lh:[mix(-74,-124,k),mix(150,92,k)],lk:'open'}:{}),mouth:'smirk',brow:[4+8*k,4+8*k,0],tilt:.1*k});shoot(s)})

// ---------- sweeping
shot(at.b1-before,(u,d,T)=>{let s=kitchen(T,{pot:0});hold(u,d,[3.2,1.6,5.2],[1.9,.95,1.6],36,.08);let a=Math.sin(T*6);P(s,'b',{x:2,y:0,z:1.7,s:1,res:3},{t:T,mouth:'flat',open:.55,look:[.2,.8],lh:[-10+14*a,150],rh:[40+18*a,118],armsFront:1,brow:[-2,-2,-.2]});prop(s,'br','broom',{x:2.12+.05*a,y:.2,z:2.0,rz:-.25*a});for(let i=0;i<4;i++)halo(s,2.3+.25*i*(a>0?1:.7),.12+.1*rand(i+Math.floor(T*6)),2.05,.35,'#c9a68a',.35,false);shoot(s)})
const yard=T=>{let s=world('yard');s.sunAt(0,0,-1);s.lamp.intensity=0;for(let i=0;i<6;i++){let q=(T*.12+i*.17)%1;card(s,'yl'+i,110,70,55,35,{x:-5+i*1.9+.6*Math.sin(T+i),y:4*(1-q),z:-3-.4*i,res:1.5,s:.55,rz:Math.sin(T*2+i)*1.3},()=>leaf())}return s}
const fly=(s,key,x,y,z,k,p,r=0,o={})=>{card(s,key,700,560,350,250,{x,y,z,s:k,res:o.res||2.4,ry:Math.atan2(view.position.x-x,view.position.z-z),rz:r},()=>flyer(p));let g=o.ground;if(g!==undefined)halo(s,x,g+.03,z,.9*k,'#2a1a50',.4,false)}
shot(at.b2-before,(u,d,T)=>{let s=yard(T);hold(u,d,[-1.5,1.3,4.6],[0,1.15,0],37,.16,.4);let k=spring(u-(part('b2',.68)-at.b2));Z(s,{x:0,y:0,z:0,s:1,res:3},{t:T,mouth:'flat',helmet:1,brow:[4,4,0],lh:[-78,196],rh:[92,140],tilt:.03*k});prop(s,'yb','broom',{x:.42,y:.22,z:.12});shoot(s)})
shot(at.b3-before,(u,d,T)=>{let s=yard(T),y=.75+.14*Math.sin(T*3.1);hold(u,d,[.5,1.35,5.4],[.1,1.25,0],38,.08,-.7);fly(s,'fz',.85+.25*Math.sin(T*1.7),y+.42,0,1,{t:T,mouth:'awk',brow:[14,14,.4],tilt:.12*Math.sin(T*3),sweat:1},.14*Math.sin(T*2.3),{ground:0});P(s,'mom',{x:-1.5,y:0,z:.1,s:1.2,res:3},{t:T,mouth:say(T,'grin','b3'),turn:.6,look:[.9,0],lh:[-44,64],rh:[118,70+14*Math.sin(T*7)],rk:'point',brow:[4,4,-.2]});shoot(s)})
shot(at.b4-before,(u,d,T)=>{let s=yard(T);hold(u,d,[.2,1.25,2.4],[0,1.12,0],35,.12);Z(s,{x:0,y:0,z:0,s:1,res:4,focus:1,blob:0},{t:T,helmet:1,mouth:'flat',brow:[14,0,0],tilt:.1,lh:[-78,196],rh:[34,72],rk:'point',armsFront:1});let q=(u*.5)%1;card(s,'nl',110,70,55,35,{x:-.7+1.3*q,y:1.95-1.2*q,z:.2,res:2,s:.6,rz:u*3,focus:1},()=>leaf());shoot(s,{blur:12})})
const hall=T=>{let s=world('hall');s.sunAt(0,0,-3);return s}
shot(at.b5-before,(u,d,T)=>{let s=hall(T);hold(u,d,[-.2,1.3,3.6],[.05,1.1,-.3],36,.1,.4);Z(s,{x:-.55,y:0,z:-.3,s:1,res:3},{t:T,mouth:'smile',turn:.5,tilt:.05,rh:[100,110+8*Math.sin(T*6)],rk:'open'});P(s,'maya',{x:.6,y:0,z:-.3,s:1,res:3},{t:T,turn:-.5,look:[-.9,0],mouth:'smile',tilt:-.04});shoot(s)})
shot(at.b6-before,(u,d,T)=>{let s=hall(T);hold(u,d,[.1,1.2,2.3],[.1,1.12,-.3],35,.08);P(s,'maya',{x:-.05,y:0,z:-.3,s:1,res:4},{t:T,open:.6,mouth:say(T,'smirk','b6'),brow:[6,6,0],look:[-.5,0],lh:[-78,196],rh:[106,120],rk:'open',tilt:-.09});prop(s,'app','apple',{x:.72,y:1.3+.06*Math.sin(T*3),z:-.55,ry:T*1.5,s:1});halo(s,.72,1.3+.06*Math.sin(T*3),-.62,.5,'#a9d8ff',.5);shoot(s)}) // look behind her
shot(at.b7-before,(u,d,T)=>{let s=hall(T);hold(u,d,[-.45,1.2,2.4],[-.05,1.1,-.3],35,.1);Z(s,{x:-.05,y:0,z:-.3,s:1,res:4},{t:T,cross:io(u,.1,.5),mouth:'laugh',brow:[8,8,0],tilt:.05*Math.sin(T*3)});shoot(s)})

// ---------- the fitted sheet
const laundry=(T,open=0)=>{let s=world('laundry');level(s);s.sunAt(0,1,0);s.lamp.intensity=0;s.door.rotation.y=-open;return s}
shot(at.f1-before,(u,d,T)=>{let s=laundry(T);glide(ease(u/d),[[-2.2,2,4.6],[-.4,1.1,0],40],[[-.2,1.5,3.9],[0,1.15,0],38]);P(s,'mom',{x:-.75,y:0,z:0,s:1.2,res:3},{t:T,mouth:'smile',turn:.4,look:[.7,.2],lh:[-60,150],rh:[96,120],rk:'open'});Z(s,{x:.75,y:0,z:.1,s:.95,res:3},{t:T,mouth:'wobble',turn:-.4,brow:[8,8,.4],armsFront:1,lh:[-42,140],rh:[42,140]});prop(s,'sq0','square',{x:.75,y:.52,z:.4,s:[1,1.7,.9],rz:.08});shoot(s)})
shot(at.f2-before,(u,d,T)=>{let s=laundry(T),w=1+.5*Math.sin(T*5);hold(u,d,[.3,1.3,3.4],[0,1.1,0],37,.1);sheet(s,{x:.02,y:1.0+.05*Math.sin(T*6),z:.28,w:2.3+.3*Math.sin(T*3),h:1.3,sag:.42+.12*Math.sin(T*4.3),wave:.16,t:T*2,rz:.24*Math.sin(T*2.6),ry:.25*Math.sin(T*3.1)});Z(s,{x:.05*Math.sin(T*9),y:.42,z:-.05,s:1,res:3.2,blob:0},{t:T,mouth:'shout',brow:[-4,-4,.8],tilt:.16*Math.sin(T*7),lh:[-150,60+30*Math.sin(T*8)],rh:[150,60-30*Math.sin(T*8)],sweat:1,legs:'none'});shoot(s)})
shot(at.f3-before,(u,d,T)=>{let s=laundry(T);hold(u,d,[0,1.5,2.4],[0,1.42,0],34,.1);P(s,'mom',{x:0,y:0,z:0,s:1.2,res:4,focus:1,blob:0},{t:T,mouth:say(T,'flat','f3'),open:.7,brow:[0,0,.3],lh:[-36,150],rh:[36,144],armsFront:1});shoot(s,{blur:12})})
shot(at.f4-before,(u,d,T)=>{let s=laundry(T);hold(u,d,[.2,.9,3.1],[0,.72,0],36,.1);sheet(s,{x:0,y:.42,z:.2,w:1.5,h:.62,sag:.24,t:T*1.6});Z(s,{x:0,y:.16,z:0,s:.62,res:3,blob:0},{t:T,mouth:'o',brow:[10,10,0],lh:[-118,30+6*Math.sin(T*5)],rh:[118,30-6*Math.sin(T*5)]});shoot(s)})
const FOLD=(T,n,o={})=>{let L=[.02,.3,.56,.68,.82].map(k=>part(n,k)),k=L.map((x,i)=>io(T,x,x+(i<2?.55:.28)));return {w:2.2*(1-.5*k[0])*(1-.38*k[2]),h:1.15*(1-.48*k[1])*(1-.2*k[3]),sag:.2*(1-k[1]),k,done:k[4]}}
shot(at.f5-before,(u,d,T)=>{let s=laundry(T),F=FOLD(T,'f5');hold(u,d,[0,1.35,3.3],[0,1.08,0],36,.24);let q=F.w/2.2;if(F.done<.6)sheet(s,{x:0,y:.52+.16*F.k[1],z:.32,w:F.w,h:F.h,sag:F.sag,wave:.05*(1-F.k[3]),t:T*1.5,rx:-.8*F.k[2]*.6});else prop(s,'sq1','square',{x:0,y:.55,z:.36,s:1+.3*Math.exp(-6*(F.done-.6)),rx:.25})
 Z(s,{x:0,y:.12,z:0,s:1,res:3.4,blob:0},{t:T,mouth:F.done>.7?'grin':'smirk',brow:[-2,-2,.5],lh:[mix(-44,-140,q),mix(104,2,q)],rh:[mix(44,140,q),mix(104,2,q)],armsFront:1,sq:0});shoot(s);if(F.done>.55&&F.done<1)rays(600,400,T,'#fff6c4',20,.4*(1-F.done)*2)})
shot(at.f6-before,(u,d,T)=>{let s=laundry(T);hold(u,d,[.2,1.55,2.7],[0,1.15,.2],35,.16);let y=.6+.03*Math.sin(T*2);prop(s,'sq1','square',{x:0,y,z:.75,s:1.05,ry:.15*Math.sin(T)+.1,rx:.22});halo(s,0,y+.15,.4,2.4,'#ffd24a',.55+.1*Math.sin(T*4));Z(s,{x:0,y:.1,z:0,s:1,res:3.4,blob:0},{t:T,mouth:'laugh',brow:[12,12,0],lh:[-116,150],rh:[116,150],lk:'open',rk:'open',armsFront:1});for(let i=0;i<8;i++){let a=i*.785+T*.6;halo(s,Math.cos(a)*.75,y+.2+Math.sin(a)*.5,.5,.16,'#fff3b0',.9)}shoot(s,{glow:.3})})
shot(at.f7-before,(u,d,T)=>{let s=laundry(T);let two=T>part('f7',.45);if(!two){hold(u,d,[0,1.5,2.6],[0,1.42,0],35,.1);P(s,'mom',{x:0,y:.02*Math.sin(T*11),z:0,s:1.2,res:4,blob:0},{t:T,noblink:1,happy:1,tears:1,mouth:'gasp',brow:[8,8,-.6],lh:[-40,58],rh:[40,58],armsFront:1,tilt:.05*Math.sin(T*6)});for(let i=0;i<6;i++){let q=(T*1.1+i/6)%1,e=i%2?1:-1;prop(s,'tr'+i,'drop',{x:e*(.2+.55*q),y:1.5+.4*q-1.5*q*q,z:.12,s:.7})}}
 else{hold(u,d,[.4,1.3,3.1],[.1,1.1,0],36,.1);P(s,'mom',{x:-.6,y:.02*Math.sin(T*11),z:0,s:1.2,res:3},{t:T,happy:1,tears:1,mouth:'wobble',brow:[8,8,-.6],lh:[-40,58],rh:[40,58],armsFront:1});Z(s,{x:.65,y:0,z:.1,s:1,res:3},{t:T,mouth:'awk',brow:[13,3,0],turn:-.5,tilt:-.06,rh:[90,170],lh:[-116,120],lk:'open'})}shoot(s)})

// ---------- bedtime
const bedroom=(T,on=1)=>{let s=world('bedroom');level(s,mix(.62,1.05,on),mix(.8,1,on));s.sunAt(0,1,-1);lampAt(s,1.45,1.35,-1.4,7*on,'#ffb95a');s.shade.material.color.set(on>.5?'#ffe0a0':'#5b5a98');if(on>.5)halo(s,1.6,1.25,-1.85,1.7,'#ffb95a',.55);return s}
const inBed=(s,o,p)=>Z(s,{x:0,y:.2,z:-1.45,s:1,res:3.4,blob:0,...o},{legs:'none',lh:[-66,170],rh:[66,170],...p})
shot(at.t1-before,(u,d,T)=>{let s=bedroom(T);glide(ease(u/d),[[-1.6,2.1,4.2],[0,1.1,-1.4],42],[[-.3,1.6,2.6],[.05,1.15,-1.5],37]);inBed(s,{},{t:T,mouth:'smile',tilt:.04*Math.sin(T*2),turn:-.4});P(s,'mom',{x:-1.55,y:0,z:-1.0,s:1.2,res:3},{t:T,mouth:'smile',turn:.6,look:[.8,.3],rh:[90,140]});shoot(s)})
shot(at.t2-before,(u,d,T)=>{let s=bedroom(T),m=say(T,'smile','t2');hold(u,d,[.1,1.45,.75],[0,1.22,-1.45],36,.2);inBed(s,{res:4.2},{t:T,mouth:m,brow:[6+6*Math.sin(T*6),6-6*Math.sin(T*6),0],tilt:.1*Math.sin(T*6.2),lh:[-100,120+20*Math.sin(T*6)],rh:[100,120-20*Math.sin(T*6)],lk:'open',rk:'open'});if(typeof m==='number')for(let i=0;i<9;i++){let q=(T*.6+i/9)%1;halo(s,-.9+1.8*rand(i),1.1+1.3*q,-1.2,.2*(1-q)+.05,['#ffd24a','#a9d8ff','#d59bff'][i%3],.9*(1-q))}shoot(s,{glow:.26})})
shot(at.t3-before,(u,d,T)=>{let s=bedroom(T);hold(u,d,[-.7,1.55,1.9],[-.75,1.3,-1.2],37,.1);inBed(s,{},{t:T,mouth:'wobble',turn:-.6,brow:[12,12,-.4]});P(s,'mom',{x:-1.35,y:0,z:-.95,s:1.2,res:3.4},{t:T,mouth:'smirk',open:.7,turn:.6,look:[.9,0],rh:[86,60],rk:'point',lh:[-20,160],armsFront:1});prop(s,'bk','log',{x:-1.35,y:.62,z:-.6,rx:1.1,s:.9});shoot(s)})
shot(at.t4-before,(u,d,T)=>{let off=part('t4',.3),v=T-off,on=v>0?0:1,s=bedroom(T,on);hold(u,d,[.9,1.6,1.9],[.65,1.15,-1.6],38,.08);if(v>0&&v<.5)halo(s,1.6,1.3,-1.7,1.2*v+.3,'#fff',.9*(1-v*2));inBed(s,{rim:on?undefined:['#8f9cf040','#2a1a6050']},{t:T,mouth:v>1?'smirk':'smile',brow:[10,3,0],turn:v>.1&&v<1.4?.7:0,tilt:v>1.4?.09:0,lh:[-66,170],rh:v>1.4?[104,110]:[66,170],rk:v>1.4?'open':0});shoot(s,{glow:.24})})

// ---------- the glasses
shot(at.g1-before,(u,d,T)=>{let two=T>part('g1',.42)-.05;if(!two){let s=kitchen(T,{pot:0});hold(u,d,[.1,1.22,2.0],[0,1.12,0],33,.12);Z(s,{x:0,y:0,z:0,s:1,res:4.4,focus:1,blob:0},{t:T,mouth:'smirk',brow:[4,4,0],cross:1,tilt:.05});shoot(s,{blur:14});let k=(u*1.1)%1.6;group(mix(420,800,k),320,1,()=>{c.globalAlpha=Math.max(0,1-Math.abs(k-.5)*2.2);poly2(STAR(70,.18).slice(0),'#fff')},u*2)}
 else{let s=bedroom(T);hold(u-.9,d,[.2,1.5,1.6],[0,1.0,-1.1],36,.1);Z(s,{x:0,y:.55,z:-1.2,s:.55,res:4,blob:0},{t:T,legs:'none',mouth:'laugh',brow:[8,8,0],tilt:.14*Math.sin(T*4),lh:[-110,90+20*Math.sin(T*9)],rh:[110,90-20*Math.sin(T*9)],lk:'open',rk:'open',over:()=>group(0,0,1,()=>{path('M-14 -88Q-10 -128 12 -118Q22 -106 6 -100',null,K,7)},.14*Math.sin(T*4))});P(s,'mom',{x:-1.35,y:0,z:-1.0,s:1.2,res:3},{t:T,happy:1,mouth:'grin',turn:.6,rh:[104,120],rk:'open'});shoot(s)}})
shot(at.g2-before,(u,d,T)=>{let s=kitchen(T,{pot:0});hold(u,d,[.4,1.7,3.4],[0,1.5,0],36,.1);P(s,'mom',{x:-.65,y:.3,z:-.1,s:1.2,res:3,blob:0},{t:T,legs:'none',mouth:'smile',turn:.5,look:[.8,.3],rh:[88,20],rk:'point',brow:[2,2,.3]});Z(s,{x:.65,y:.45,z:-.05,s:1,res:3,blob:0},{t:T,legs:'none',mouth:'flat',turn:-.5,brow:[8,8,0]});shoot(s)})
shot(at.g3-before,(u,d,T)=>{let s=kitchen(T,{pot:0});hold(u,d,[-.1,1.5,2.4],[0,1.42,0],34,.16);P(s,'mom',{x:0,y:0,z:0,s:1.2,res:4.2,focus:1,blob:0},{t:T,mouth:say(T,'flat','g3'),brow:[-4,-4,.6],rh:[84+20*Math.sin(T*8)*(T<end('g3')),50],rk:'point',tilt:.03*Math.sin(T*8)});shoot(s,{blur:13})})
shot(at.g4-before,(u,d,T)=>{let s=kitchen(T,{pot:0});hold(u,d,[.3,1.15,2.2],[0,1.1,0],34,.08);Z(s,{x:0,y:0,z:0,s:1,res:4.2,focus:1,blob:0},{t:T,mouth:say(T,'smile','g4'),turn:-.4,brow:[12,12,0],rh:T<end('g4')?[86,2]:[78,196],armFront:1,tilt:-.07});shoot(s,{blur:13})})
shot(end('g4')+.12,(u,d,T)=>{let s=kitchen(T,{pot:0}),v=T-at.g5;hold(u,d,[0,1.5,2.7],[0,1.42,0],34,.18);P(s,'mom',{x:0,y:0,z:0,s:1.2,res:4.2,focus:1,blob:0},{t:T,noblink:1,mouth:say(T,v>0?'awk':'flat','g5'),look:[v<0?.9*Math.sign(Math.sin(u*5)):.2,-.2],brow:[12,12,0],rh:v>0?[106,60]:[78,196],rk:'open',sweat:1});shoot(s,{blur:13})})
shot(at.g6-before,(u,d,T)=>{let n=[.26,.38,.48,.56,.78].map(k=>part('g6',k)-.08),i=n.filter(x=>T>=x).length
 if(i===0||i===5){let s=world('town');s.sunAt(0,0,-3);look([.2,1.1,3.2],[0,1.08,0],35);Z(s,{x:0,y:-.05,z:0,s:1,res:3.6},{t:T,cross:1,mouth:i?'laugh':'smirk',brow:[8,8,0]});shoot(s)}
 if(i===1){let a=T*5,s=kitchen(T,{stir:-a});look([0,2.3,2.4],[0,1.25,.4],36);spoonAt(s,a);Z(s,{x:0,y:.5,z:-.02,s:1,res:3,blob:0},{t:T,legs:'none',...stirPose(a),mouth:'smile'});soupStars(s,T,2);shoot(s)}
 if(i===2){let s=yard(T);look([0,1.2,4],[0,1.3,0],36);fly(s,'fz',0,1.45,0,1,{t:T,mouth:'grin',brow:[8,8,0]},.12*Math.sin(T*5),{ground:0});shoot(s)}
 if(i===3){let s=laundry(T);look([0,1.4,2.9],[0,1.15,0],36);Z(s,{x:0,y:.1,z:0,s:1,res:3,blob:0},{t:T,mouth:'laugh',lh:[-100,140],rh:[100,140],armsFront:1});prop(s,'sq1','square',{x:0,y:.6,z:.4,rx:.2});shoot(s)}
 if(i===4){let s=bedroom(T);look([0,1.5,1.2],[0,1.2,-1.45],36);inBed(s,{},{t:T,mouth:.5+.5*Math.sin(T*22),tilt:.1*Math.sin(T*8)});shoot(s)}})
shot(at.g7-before,(u,d,T)=>{let s=cafe(T);glide(ease(u/d),[[.4,1.6,5],[.1,1.7,0],40],[[0,1.35,2.9],[0,1.35,0],36]);let k=T>part('g7',.45);Z(s,{x:0,y:0,z:-.3,s:1,res:3.2},{t:T,noblink:1,glasses:'off',wide:1,look:[.6*Math.sin(u*3),-.8],mouth:'o',brow:[16,16,0],lh:[-110,90],rh:[110,90],lk:'open',rk:'open'});food(s,T);shoot(s,{glow:.26})})

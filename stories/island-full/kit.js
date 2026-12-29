// Shared helpers, extra cast, props and places for the full island film. Load after ../island/worlds.js and before the parts.
const OFF={glasses:"off"},ride=(s,x,z,T)=>s.h(x,z,T)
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
const cliff=(s,T,dy)=>prop(s,'liner','liner',{x:-6.2,y:.4+dy,z:-3.1,rz:.16,ry:.1})
const fire=(s,T,x,z,k=1)=>{prop(s,'twigs','twigs',{x,y:.08,z});prop(s,'flame','flame',{x,y:.1,z,s:[k*(1+.08*Math.sin(T*13)),k*(1+.16*Math.sin(T*17+1)),k],ry:.3*Math.sin(T*9)});halo(s,x,.5,z+.2,2.4*k,'#ff9a3c',.5+.06*Math.sin(T*15));lampAt(s,x,.9,z+.5,9*k+Math.sin(T*15),'#ff9a3c')}
const rocksFly=(s,T,t0,n=12)=>{for(let i=0;i<n;i++){let u=(T-t0-.13*i);if(u<0)continue;u=u%2.6;let vx=(rand(i)-.42)*6,vz=2+3.2*rand(i+7),y=6.8+(5+3*rand(i+3))*u-4.6*u*u;if(y<0)continue;let x=-3.2+vx*u,z=-13+vz*u;prop(s,'lr'+i,'lavarock',{x,y,z,s:.8+1.1*rand(i+5),rx:u*5,rz:u*4});halo(s,x,y,z+.1,1.5+rand(i),'#ff8a2a',.7);halo(s,x-vx*.05,y+.35,z-.1,.9,'#6a4a55',.5,false)}}
const plume=(s,T,k=1)=>{for(let i=0;i<14;i++){let q=((T*.35+i/14)%1);halo(s,-3.2+(rand(i)-.5)*2.4*q+1.6*q*q,7+7.5*q*k,-13.1,(2.2+4*q)*k,i%3?'#4a2f42':'#74485a',.85*(1-q*q)*k,false)}halo(s,-3.2,7.2,-12.4,(4.2+.5*Math.sin(T*9))*k,'#ff7a22',.85);halo(s,-3.2,7.4,-12.2,2.2*k,'#ffe08a',.8)}
const quake=(T,a=.03)=>[a*Math.sin(T*47),a*Math.sin(T*59+1)]
const pair=(s,T,x,y,z,k,zp={},rp={},rz=-.12,res=2.8)=>{let b=.05*Math.sin(T*3)*k;Z(s,{x:x+.52*k,y:y+b,z,s:k,rz,blob:0,res},{t:T,noblink:1,legs:'fly',lh:[-150,120],rh:[70,-90],armFront:1,mouth:'laugh',brow:[12,12,0],...zp});P(s,'ruby',{x:x-.52*k,y:y+b*.6-.04*k,z:z-.05,s:.98*k,rz,blob:0,res},{t:T,noblink:1,legs:'fly',rh:[150,132],lh:[-118,40],lk:'open',mouth:'grin',brow:[12,12,0],...rp})
 card(s,'crab',300,340,150,210,{x:x-.52*k-Math.sin(rz)*.55*k,y:y+b*.6+.98*k+.5*k*Math.cos(rz),z:z-.02,res:2,s:.5*k,rz},()=>crab(T*1.4,{hat:1}));for(let i=0;i<6;i++)halo(s,x+.5*k,y-.15-i*.32*k,z-.1,(.6-.07*i)*k,'#ffe45a',.75-.1*i)}
const heaven=(T,n=12,v=1)=>{let s=isle('isle',T,1);s.patch.visible=false;s.city.scale.y=3.2;for(let i=0;i<n;i++){let z=((rand(i)*70+T*9*v)%70)-62,x=(rand(i+20)-.5)*46;if(Math.abs(x)<9)x+=x<0?-9:9;prop(s,'cl'+i,'cloud',{x:x+20,y:19.5+4*rand(i+40),z:z,s:1.4+1.5*rand(i+60)})}return s}
// ---------- short names used by every shot. TT is the film time of the frame being drawn.
let TT=0;const GAP={};for(let l of LINES)GAP[l[0]]=l[2]
const pre=n=>at[n]-Math.min(.5,GAP[n]*.7)
const sh=(t,fn)=>shot(typeof t==='string'?pre(t):t,(u,d,T)=>{TT=T;fn(u,d,T)})
const ISLES=['isle','dusk','night','blast','gale']
const scene=(w,T,city)=>{if(ISLES.includes(w))return isle(w,T,city);let s=world(w);level(s);if(s.lamp)s.lamp.intensity=0;s.sea?.(T);return s}
const zz=(s,x,z,p={},o={})=>Z(s,{x,z,res:2.8,...o},{...OFF,t:TT,...p})
const rr=(s,x,z,p={},o={})=>P(s,o.id||'ruby',{x,z,s:.98,res:2.8,...o},{t:TT+.7,...p})
const cr=(s,x,y,z,k=1,o={})=>card(s,o.key||'crab',300,340,150,210,{x,y,z,res:o.res||2.6,s:k,focus:o.focus,rz:o.rz||0},()=>crab(TT*(o.v??.4),{hat:o.hat??1,fish:o.fish}))
// Close-up of one face in front of a soft background. pose may be a function of (u,d,T).
const CU=(t,w,who,pose,o={})=>sh(t,(u,d,T)=>{let s=scene(w,T);o.lv&&s.level(...o.lv);let [jx,jy]=o.quake?quake(T,o.quake):[0,0],q=u/d,x=o.x||0,z=o.z??.6;look([x+(o.side||0)*(1-.5*q)+jx,(o.h||1.12)+jy,z+2.35-.2*q],[x,(o.h||1.12)-.09,z],33,o.roll||0)
 let p=typeof pose==='function'?pose(u,d,T):pose;(who==='z'?zz:rr)(s,x,z,p,{res:4,focus:1,blob:0,s:1,...(o.o?.(u,d,T)||{})});o.fn?.(s,u,d,T);shoot(s,{blur:o.blur||14,glow:o.glow??.2});o.after?.(u,d,T)})
const up2={lh:[-118,50],rh:[118,50],lk:'open',rk:'open'},hop=(T,f=9,h=.12)=>h*Math.abs(Math.sin(T*f)),run_=(T,k=1)=>({legs:'walk',lh:[-90+26*Math.sin(T*16),150],rh:[90+26*Math.sin(T*16),150],noblink:1})
const bubble=(x,y,k,fn,tail=[-150,110])=>{if(k<=0)return;for(let i=0;i<2;i++)dot(x+tail[0]*(1+.32*i)*k,y+tail[1]*(1+.32*i)*k,(17-6*i)*k,'#fffdf6',K,5);group(x,y,k,()=>{let B=[[-120,10,70],[-50,-52,84],[50,-56,84],[126,6,72],[54,54,82],[-54,54,82]];for(let [a,b,r] of B)dot(a,b,r+4,K);for(let [a,b,r] of [...B,[0,0,90]])dot(a,b,r-2,'#fffdf6');fn()})}
const rewind=u=>{if(u>.7)return;c.save();c.globalAlpha=.75*(1-u/.7);for(let i=0;i<14;i++)box(-10,(rand(i+Math.floor(u*25))*700),1220,4+22*rand(i*3+Math.floor(u*25)),0,i%2?'#ffffff66':'#1d165a66');c.restore();c.globalAlpha=1-ease((u-.4)/.3);for(let d of [0,1])path(`M${570-d*70} 280V395L${500-d*70} 337Z`,'#fff',K,8);c.globalAlpha=1}
const tag=(text,x,y,k,rz=0,w=0,col='#fffdf6')=>{if(k<=0)return;let W=w||text.length*33+70;group(x,y,k,()=>{box(-W/2,-42,W,84,18,col,K,7);txt(text,-W/2+26,3,W-52,46,K)},rz)}

// ---------- extra cast
cast.rubyc={...cast.ruby,top:'#ffc21a',topDark:'#d98a10',topLight:'#ffee9a',kind:'plain',legs:'#3a3f6b'} // Ruby in her yellow raincoat, hood down
cast.rmom={...cast.ruby,top:'#9a77d8',topDark:'#6d4bab',topLight:'#c3a8f2',legs:'#4a3a78',kind:'momtop'}
cast.bro={...cast.milo,hairCol:'#d9452f',top:'#58b48c',topDark:'#358263',topLight:'#93dcb9'}
cast.capt={...cast.mail,kind:'tie',skin:'#f3d3b4',shade:'#d79f7c'}
const megaphone=()=>group(96,70,1,()=>{path('M-20 -16L70 -56V56L-20 16Z',grad(0,-50,0,50,'#ff8a62','#e4574f','#a92f2a'),K,6);box(-38,-18,22,36,6,'#fff3df',K,5);oval(72,0,14,56,'#fff3df',K,6)},-.1)

// ---------- flat cards: tally marks, mirror, notes, bubbles
function marks(n,seed=1){for(let i=0;i<n;i++){let g=Math.floor(i/5),j=i%5,col=g%3,row=Math.floor(g/3),x=-52+col*42,y=-190+row*44;if(j<4)line(x+j*8,y+rand(i+seed)*4,x+j*8+2,y+30,'#5a3216',5);else line(x-6,y+24,x+30,y+6,'#5a3216',5)}}
const trunk=(s,x,z,n)=>{prop(s,'trunk','trunk',{x,y:0,z});card(s,'marks',160,460,80,230,{x,y:1.15,z:z+.245,res:3,s:1},()=>n===1?line(0,-20,3,36,'#5a3216',9):marks(n))}
function mirror(T,p,frame='#ffcb32',crack=0){let q=new Path2D;q.ellipse(0,0,128,170,0,0,7);paint(q,'#cfeaff',K,30);paint(q,null,frame,18);c.save();c.clip(q);box(-140,-180,280,360,0,grad(0,-170,0,170,'#dff4ff','#a9d3f2'));person('zippzy',{x:0,y:10,s:.92,t:T,shadow:0,...OFF,...p});path('M-120 -60L-40 -170M-126 0L20 -176',null,'#ffffff77',14);if(crack>0){c.globalAlpha=1;for(let [a,b,d,e] of [[20,-30,-110,-90],[20,-30,120,-110],[20,-30,100,120],[20,-30,-60,150],[20,-30,30,-170],[-45,-60,-60,10],[62,40,120,20]])line(a,b,mix(a,d,crack),mix(b,e,crack),K,5)}c.restore()}
const mirrorCard=(s,x,y,z,p,o={})=>card(s,'mirror',330,410,165,205,{x,y,z,s:o.s||1,res:3,rz:o.rz||0},()=>mirror(TT,p,o.frame,o.crack))
const note=(lines,k,rz,x=600,y=330)=>{if(k<=0)return;group(x,y,k,()=>{box(-190,-120,380,240,10,'#fff6d8',K,8);lines.forEach((t,i)=>txt(t,-180,-(lines.length-1)*32+i*64,360,50,'#c8322a'))},rz)}
const heart=(x,y,k)=>k>0&&group(x,y,k,()=>heartShape())
const escal=()=>{for(let i=0;i<5;i++)box(-80+i*32,50-i*28,40,120-i*2,3,'#9fb0c8',K,4);line(-90,20,70,-120,K,14);line(-90,20,70,-120,'#e4574f',7)}
const cloudBolt=()=>{for(let [a,b,r] of [[-50,-20,36],[0,-38,46],[50,-20,36],[0,-8,40]])dot(a,b,r+4,K);for(let [a,b,r] of [[-50,-20,36],[0,-38,46],[50,-20,36],[0,-8,40]])dot(a,b,r,'#8d9ac0');poly2([[6,16],[-26,66],[0,62],[-14,108],[34,48],[8,50],[26,16]],'#ffd91a',K,5)}

// ---------- props
const palm_=(k,h=3.7,lean=.35,r=1)=>{let n=9,px=0,py=0;for(let i=0;i<n;i++){let a=lean*(i/n)**1.3*.9,l=h/n;k.cyl((.13-.006*i)*r,(.17-.008*i)*r,l*1.08,8,i%2?'#a9713f':'#b9804a',px+Math.sin(a)*l/2,py,0,{rz:-a});px+=Math.sin(a)*l;py+=Math.cos(a)*l}
 for(let i=0;i<9;i++){let a=i/9*6.283+rand(i+4)*.5,q0=.55-.2*rand(i*3),R=0,y=py+.02,L=.46;for(let j=0;j<5;j++){let w=[.26,.4,.38,.27,.13][j],q=q0-j*.42;k.at(px,0,0,-a,()=>k.box(L*1.12,.035,w,j%2?'#4fae4a':['#5fbf52','#46a04a'][i%2],R+Math.cos(q)*L/2,y+Math.sin(q)*L/2,0,{rz:q,vary:.1}));R+=Math.cos(q)*L;y+=Math.sin(q)*L}}return [px,py]}
const LET={H:'10001 10001 11111 10001 10001',K:'10010 10100 11000 10100 10010',E:'11110 10000 11100 10000 11110',L:'10000 10000 10000 10000 11110',P:'11110 10010 11110 10000 10000'}
const letter=(k,ch,x0)=>LET[ch].split(' ').forEach((r,j)=>[...r].forEach((b,i)=>b==='1'&&k.rock(.2,['#a79db0','#8d8399','#bdb4c6'][(i+j)%3],x0+i*.38,.08,j*.44,{d:1,rough:.25,s:[1,.7,1],ao:.3})))
Object.assign(PROPS,{
 palm:k=>palm_(k),trunk:k=>{for(let i=0;i<10;i++)k.cyl(.225,.25,.4,10,i%2?'#a9713f':'#b9804a',0,i*.36,0,{ao:.1})},
 H:k=>letter(k,'H',-4.3),K:k=>letter(k,'K',-4.3),ELP:k=>{letter(k,'E',-1.9);letter(k,'L',.35);letter(k,'P',2.6)},
 hutwall:k=>{for(let x of [-1.2,1.2])for(let z of [-.9,.9])k.cyl(.07,.08,1.9,7,'#a9713f',x,0,z);k.box(2.8,.12,2.2,'#c98a5a',0,.34,0);for(let i=0;i<9;i++)k.cyl(.08,.08,1.35,6,i%2?'#d9a05c':'#c98a4a',-1.1+i*.275,.44,-.9);for(let d of [-1,1])for(let i=0;i<6;i++)k.cyl(.08,.08,1.35,6,i%2?'#d9a05c':'#c98a4a',d*1.2,.44,-.75+i*.28)},
 hutroof:k=>{for(let d of [-1,1])for(let r=0;r<4;r++)for(let i=0;i<9;i++)k.box(.4,.06,.62,['#e0b85a','#cfa045','#eac970'][(i+r)%3],-1.5+i*.375,1.62+r*.24,d*(1.32-r*.36),{rx:d*.6,rz:(rand(i+r*9)-.5)*.14});for(let i=0;i<5;i++)k.cyl(.02,.02,.2,4,'#a9713f',-.9+i*.45,1.55,1.2);for(let i=0;i<5;i++)k.rock(.07,['#ff7fb0','#ffd91a','#22b3c4','#fff','#ff8a62'][i],-.9+i*.45,1.52,1.2,{s:[1,.7,.4]})},
 lump:k=>k.rock(.16,'#c99a62',0,-.02,0,{s:[.7,.45,1.1],d:1}),
 stone:k=>k.rock(.22,'#a79db0',0,0,0,{d:1,rough:.25,ao:.3}),
 shoe:k=>k.soft(.3,.12,.16,.05,'#fff',0,0,0).box(.34,.04,.18,'#d95a4a',.01,-.03,0).soft(.15,.12,.15,.04,'#fff',-.07,.08,0),
 sock:k=>k.soft(.13,.3,.09,.04,'#f4f7ff',0,.05,0).soft(.24,.12,.09,.04,'#f4f7ff',.06,-.02,0).box(.135,.04,.1,'#e4574f',0,.28,0).box(.135,.04,.1,'#4d9fd6',0,.21,0),
 plane:k=>{let r='#e4574f',w='#fff3df';k.soft(3.4,.8,.8,.3,w,0,0,0).box(3.2,.14,.84,r,0,.3,0).box(1,.08,6,r,.35,.72,0).box(.7,.08,2,r,-1.55,.5,0).box(.6,.8,.1,r,-1.55,.6,0).soft(.8,.5,.7,.15,'#9ad9f7',.75,.6,0).cyl(.12,.2,.3,8,'#3d3a63',1.8,.25,0,{rz:-1.57}).box(.05,1.5,.14,'#5b5f7d',1.98,-.35,0)},
 raft:k=>{for(let i=0;i<7;i++)k.cyl(.17,.17,3.2,8,i%2?'#a9713f':'#b9804a',-.0,-1.6,-.99+i*.33,{rz:Math.PI/2});for(let x of [-1.1,1.1])k.box(.12,.07,2.3,'#e8c08a',x,.15,0)},
 half:k=>{for(let i=0;i<7;i++)k.cyl(.17,.17,1.3+.3*rand(i),8,i%2?'#a9713f':'#b9804a',.85,-.7,-.99+i*.33,{rz:Math.PI/2})},
 mast:k=>k.cyl(.05,.07,2.7,7,'#8a5a3c',0,.1,0).box(.05,.05,1.6,'#8a5a3c',0,.55,0),
 log:k=>k.cyl(.2,.2,2.4,9,'#a9713f',0,-1.2,0,{rz:Math.PI/2}).cyl(.17,.17,2.44,9,'#e8c08a',0,-1.22,0,{rz:Math.PI/2}),
 paddle:k=>k.cyl(.025,.025,1.1,6,'#8a5a3c',0,-.4,0).box(.2,.36,.04,'#c98a5a',0,-.7,0),
 bell:k=>k.cyl(.07,.08,.95,7,'#a9713f',0,0,0).box(.75,.06,.5,'#d99a5c',0,.95,0),
 stakes:k=>{for(let d of [-1,1])k.cyl(.05,.06,1.4,6,'#a9713f',d*.9,0,0);k.box(2,.08,.1,'#d99a5c',0,1.3,0)},
 board:k=>k.box(1,.05,.2,'#d9a05c',0,0,0),
 pin:k=>k.cyl(.06,.1,.36,8,'#f4e4c0',0,0,0).rock(.08,'#e4574f',0,.42,0,{d:1,rough:.05}),
 sline:k=>{for(let i=0;i<26;i++)k.rock(.16,'#c99a62',(rand(i)-.5)*.12,-.05,-3.4+i*.27,{s:[.7,.45,1.1],d:1})},
 leaf:k=>{for(let i=0;i<7;i++)k.box(.36,.04,1.05-.24*Math.abs(i-3),i%2?'#4fae4a':'#5fbf52',(i-3)*.33,.0-.05*(i-3)**2,0,{rz:-(i-3)*.18});k.cyl(.03,.03,1.1,6,'#8a5a3c',0,-1,0)},
 sandcake:k=>{k.cyl(.55,.58,.32,18,'#e8bd78',0,0,0).cyl(.36,.39,.28,16,'#f2cd8c',0,.32,0);for(let i=0;i<9;i++){let a=i*.698;k.rock(.07,['#ff7fb0','#ffd91a','#22b3c4'][i%3],Math.cos(a)*.47,.34,Math.sin(a)*.47,{d:0})}for(let i=0;i<3;i++)k.cyl(.02,.02,.24,5,'#8a5a3c',-.16+i*.16,.6,0)},
 cake:k=>{k.cyl(.2,.2,.02,16,'#fff',0,0,0);k.add(new THREE.CylinderGeometry(.42,.42,.26,3,1,false,0,.8),'#ff9fc0',0,.15,-.2).add(new THREE.CylinderGeometry(.43,.43,.07,3,1,false,0,.8),'#fff6ea',0,.3,-.2).rock(.06,'#e4483f',.12,.4,.05,{d:1})},
 fish:k=>k.rock(.16,'#f2913d',0,0,0,{s:[1.5,.8,.5],d:1,rough:.05}).add(new THREE.ConeGeometry(.12,.2,4),'#ffcf5a',-.28,0,0,{rz:-1.57,s:[1,1,.4]}),
 fishpile:k=>{for(let i=0;i<40;i++){let l=i<18?0:i<31?1:2,a=rand(i)*6.28,r=(1.0-.3*l)*Math.sqrt(rand(i+50));k.rock(.17,['#f2913d','#ffb84a','#5aa7e0','#ff8a62'][i%4],Math.cos(a)*r,.12+l*.24,Math.sin(a)*r*.7,{s:[1.5,.75,.55],ry:a,d:1,rough:.05}).add(new THREE.ConeGeometry(.12,.2,4),'#ffcf5a',Math.cos(a)*r-.3*Math.cos(a),.13+l*.24,Math.sin(a)*r*.7+.3*Math.sin(a),{rz:-1.57,ry:a,s:[1,1,.5]}).rock(.035,'#26105c',Math.cos(a)*r+.14*Math.cos(a),.18+l*.24,Math.sin(a)*r*.7+.1,{d:1})}},
 flare:k=>k.cyl(.05,.05,.4,9,'#e4483f',0,0,0).cyl(.052,.052,.08,9,'#fff3df',0,.08,0).cyl(.04,.055,.06,9,'#ffd91a',0,.4,0),
 birdy:k=>k.rock(.12,'#ffffff',0,0,0,{s:[1.7,.7,.7],d:1}).box(.12,.03,.5,'#eef2fa',0,.08,.24,{rx:-.4}).box(.12,.03,.5,'#eef2fa',0,.08,-.24,{rx:.4}).box(.1,.04,.05,'#ff9f1c',.22,-.02,0),
 rock2:k=>k.rock(.7,'#8d8399',0,.3,0,{d:1,rough:.3,ao:.3}),
 weedpile:k=>{for(let i=0;i<9;i++)k.rock(.2,i%2?'#3f9c5a':'#5cb877',(rand(i)-.5)*.8,.1+.1*(i%3),(rand(i+9)-.5)*.5,{d:1,rough:.4,s:[1.3,.6,1]})}
})
// sail and flag, drawn flat. bite 0 to 1 takes a mouthful out of the sail.
const sail=(s,x,y,z,o={})=>card(s,'sail',420,460,210,440,{x,y,z,res:1.8,s:1,rz:o.rz||0,ry:o.ry||0},()=>{c.save();path('M-190 -400H190L170 -90Q0 -40 -170 -90Z',grad(0,-400,0,-60,'#fffaf0','#f3dcb8'),K,8);path('M-120 -330L-60 -270M-60 -330L-120 -270',null,'#d9b98a',8);group(40,-230,1.3,()=>star(0,0,52,{face:1}));if(o.bite){c.globalCompositeOperation='destination-out';for(let i=0;i<5;i++)dot(120-10*i,-400+i*75,85,'#000');c.globalCompositeOperation='source-over'}c.restore()})
const flag=(s,x,y,z)=>card(s,'flag',220,130,20,65,{x,y,z,res:2,s:1},()=>path(`M0 -45Q60 ${-65+12*Math.sin(TT*8)} 110 -40T190 -30L190 40Q130 ${20+12*Math.sin(TT*8)} 90 45T0 45Z`,'#e4574f',K,7))
const sharkAt=(s,x,y,z,k,jaw=.3,o={})=>card(s,'shark',640,640,320,350,{x,y,z,res:1.8,s:k,rz:o.rz||0,focus:o.focus},()=>{shark(jaw);o.sad&&(path('M-134 -158L-54 -122M134 -158L54 -122',null,'#7d92b5',26),path('M-134 -134L-62 -168M134 -134L62 -168',null,K,15),dot(-120,-60,14,'#8fd4ff',K,4))})

// ---------- places
;(()=>{const {worlds,Kit,T,sky,lights}=W3
const lit=(s,o)=>{lights(s,o);s.level=(a=1,b=1)=>{s.hemi.intensity=o.amb*a;s.sun.intensity=o.sun*b};s.lamp=new T.PointLight('#ff9a3c',0,12,1.2);s.lamp.layers.enableAll();s.add(s.lamp)}
const puffs=(k,L,col='#fff')=>{for(let [x,y,z,q] of L)for(let [a,b,r] of [[0,0,1.25],[1.35,-.15,.95],[-1.4,-.2,.9],[.5,.5,.9]])k.rock(r*q,col,x+a*q,y+b*q,z,{s:[1,.62,.8],d:1,vary:.03})}
const day_={sky:'#e2f1ff',ground:'#cfd9c0',amb:2,sunCol:'#ffe9b8',sun:3,dir:[-.45,.7,.52]}
// Open sea on a sunny day, before the storm.
worlds.sunny=()=>{let s=new T.Scene,k=new Kit;s.fog=new T.Fog('#d8f1fb',50,170);s.add(sky('#3f9fec','#9fdcfb','#fff3d6'));lit(s,{...day_,span:14});puffs(k,[[-24,17,-60,3],[14,20,-70,3.6],[38,13,-64,2.4]]);s.add(k.mesh({cast:false}))
 let g=new T.PlaneGeometry(150,110,60,44).rotateX(-Math.PI/2).toNonIndexed(),p=g.attributes.position,m=new T.Mesh(g,new T.MeshPhongMaterial({color:'#35b4cf',flatShading:true,shininess:50,specular:'#5599aa'}));m.position.z=-30;m.receiveShadow=true;s.add(m)
 s.sea=t=>{for(let i=0;i<p.count;i++){let x=p.getX(i),z=p.getZ(i);p.setY(i,.13*(Math.sin(x*.5+t*1.4)+.7*Math.sin(z*.7-t*1.7+x*.2)))}p.needsUpdate=true;g.computeVertexNormals()};return s}
// The top deck of the ship on a sunny day: pool, pizza bar, railing.
worlds.party=()=>{let s=new T.Scene,k=new Kit,w='#fff7ea';s.fog=new T.Fog('#d8f1fb',30,120);s.add(sky('#3f9fec','#9fdcfb','#fff3d6'));lit(s,{...day_,ground:'#e0b48a',span:10,at:[0,0,-1]})
 k.box(120,.1,60,'#35b4cf',0,-3,-42);for(let i=0;i<34;i++)k.box(30,.1,.3,i%2?'#e0ab72':'#d39a62',0,-.1,-4.6+i*.3,{vary:.04})
 for(let i=0;i<21;i++)k.box(.07,1,.07,'#fff',-15+i*1.5,0,-4.7);for(let y of [.4,.7])k.box(30,.05,.05,'#fff',0,y,-4.7);k.box(30,.09,.12,'#c98a5a',0,1,-4.7)
 // pool
 k.soft(5,.3,2.6,.1,'#fff',-4.6,0,-2.6).box(4.5,.06,2.1,'#4fd0ea',-4.6,.27,-2.6,{vary:0});for(let [x,z,q] of [[-5.8,-2.2,'#ff7fb0'],[-3.5,-3,'#ffcb32']])k.add(new T.TorusGeometry(.3,.11,8,14),q,x,.38,z,{rx:1.57})
 // pizza bar
 k.box(3.6,1,.9,'#e4574f',4.6,0,-3,{ao:.2}).box(3.8,.1,1.1,'#fff3df',4.6,1,-3);for(let d of [-1,1])k.box(.1,2.5,.1,'#fff',4.6+d*1.75,0,-3.3);for(let j=0;j<9;j++)k.box(.43,.08,1.6,j%2?'#fff8ee':'#e4574f',4.6-1.72+j*.43,2.45,-2.9,{rx:.25,vary:0})
 for(let i=0;i<3;i++)k.cyl(.36,.36,.05,16,'#e8b05c',3.6+i*.95,1.1,-2.85).cyl(.3,.3,.03,16,'#ffd24a',3.6+i*.95,1.14,-2.85).cyl(.06,.06,.02,8,'#e4483f',3.52+i*.95,1.17,-2.8).cyl(.06,.06,.02,8,'#e4483f',3.72+i*.95,1.17,-2.9)
 for(let x of [-1.6,1.5]){k.cyl(.04,.04,2.3,6,'#fff',x,0,-3.7);for(let i=0;i<8;i++)k.at(x,2.1,-3.7,i*.785,()=>k.box(.55,.05,1.1,i%2?'#22b3c4':'#fff8ee',0,0,.5,{rx:.3,vary:0}))}
 puffs(k,[[-24,13,-60,3],[14,17,-70,3.6],[34,9,-64,2.4]]);s.add(k.mesh());let b=W3.sign('PIZZA',1.8,.5,'#e4574f');b.position.set(4.6,2.95,-2.6);s.add(b);return s}
// A plain bright room for the mirror.
worlds.wash=()=>{let s=new T.Scene,k=new Kit;s.background=new T.Color('#a9dfe0');lit(s,{sky:'#f2f8ff',ground:'#c9b6a8',amb:2,sunCol:'#fff0d0',sun:2.2,dir:[-.4,.6,.7],span:5,at:[0,1,0],soft:3})
 k.box(9,.1,7,'#f6e3c4',0,-.1,0);for(let i=0;i<18;i++)for(let j=0;j<8;j++)k.box(.47,.47,.1,(i+j)%2?'#a9dfe0':'#bdeaea',-4+i*.48,j*.48,-1.6,{vary:.03});k.soft(1.7,.18,.7,.06,'#fff',0,.72,-1.15).box(.14,.7,.14,'#fff',0,0,-1.2).box(.06,.26,.06,'#c9d4de',0,.88,-1.4)
 for(let [x,q] of [[-.65,'#ff8f9c'],[.62,'#ffcb32']])k.cyl(.07,.06,.2,8,q,x,.9,-1.2);s.add(k.mesh());return s}
// The jungle: dark trunks, big leaves, a path.
worlds.jungle=()=>{let s=new T.Scene,k=new Kit;s.background=new T.Color('#16402f');s.fog=new T.Fog('#1c4a36',5,19);lit(s,{sky:'#a5e0b8',ground:'#2f5a3c',amb:1.25,sunCol:'#fff2b0',sun:1.5,dir:[.3,.8,.35],span:8,at:[0,0,-2],soft:3})
 k.box(40,.1,40,'#3f7a45',0,-.1,-10);for(let i=0;i<12;i++)k.cyl(.8,.9,.02,9,'#8a7348',.4*Math.sin(i),0,4-i*1.2)
 for(let i=0;i<30;i++){let d=i%2?1:-1,x=d*(2.1+4.5*rand(i)),z=2-i*.45;k.cyl(.16+.12*rand(i),.28+.1*rand(i),6,7,['#5a4030','#6b4c35','#4c3a30'][i%3],x,0,z,{ao:.2,rz:.06*(rand(i+4)-.5)});for(let j=0;j<5;j++)k.at(x+d*.2,.1,z+.5,j*1.25,()=>k.box(.9,.04,.3,['#4fae4a','#2f8a45','#5fbf52'][(i+j)%3],.45,.25,0,{rz:.5}))}
 for(let i=0;i<20;i++)k.rock(1.1+.5*rand(i),['#2f7a42','#3f8f4a','#276a3c'][i%3],-7+14*rand(i+5),4.2+rand(i+9),-7+7*rand(i+17),{d:1,rough:.3});for(let i=0;i<8;i++)k.cyl(.03,.03,1.4+rand(i),5,'#5fa04a',-3+i*.9,2.9,-2.5-rand(i)*2)
 s.add(k.mesh());return s}
// The cave. The big pale wall at the back is for shadows.
worlds.cave=()=>{let s=new T.Scene,k=new Kit;s.background=new T.Color('#1d1a3a');lit(s,{sky:'#8f8fd8',ground:'#3a2f5a',amb:1.35,sunCol:'#ffe0a8',sun:1.6,dir:[-.2,.35,.9],span:7,at:[0,1,-1],soft:3})
 k.box(14,.1,10,'#6a5f86',0,-.1,0,{vary:.08}).box(12,7,.3,'#b9aad8',0,0,-3.6,{vary:.04});for(let i=0;i<40;i++){let a=i/40*3.4-.13;k.rock(1+.5*rand(i),['#574c78','#4a406a','#665a88'][i%3],Math.cos(a)*5.2,Math.sin(a)*4.4,-3+4.5*rand(i+3),{d:1,rough:.3})}
 for(let i=0;i<9;i++){let x=-4+i*1;k.add(new T.ConeGeometry(.16+.1*rand(i),.7+.8*rand(i),6),'#574c78',x,4.1,-2.6+rand(i+3),{rx:Math.PI});k.rock(.18,'#4a406a',x+.3,.05,-2.8+rand(i+8),{d:1})}
 s.add(k.mesh({cast:false}));return s}
})()

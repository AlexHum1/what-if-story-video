// Places for the wizard story, added to the shared 3D kit in ../numbers-3d/world.js.
;(()=>{const {worlds,Kit,T,rand,sky,lights,tree,house,sign}=W3
const canvas=(w,h,fn,o={})=>{let m=document.createElement('canvas');m.width=w;m.height=h;let hold=c;c=m.getContext('2d');c.lineCap=c.lineJoin='round';fn();c=hold;let t=new T.CanvasTexture(m);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return new T.Mesh(new T.PlaneGeometry(o.w,o.w*h/w),new (o.lit===false?T.MeshBasicMaterial:T.MeshLambertMaterial)({map:t,transparent:true}))}
const hang=(s,m,x,y,z,ry=0)=>{m.position.set(x,y,z);m.rotation.y=ry;m.receiveShadow=true;s.add(m);return m}
// Remember each light's daytime level so a shot can dim it and the next one gets it back.
const lit=(s,o)=>{lights(s,o);s.day=[o.amb,o.sun];s.level=(amb,sun,skyCol,sunCol)=>{s.hemi.intensity=o.amb*amb;s.sun.intensity=o.sun*sun;s.hemi.color.set(skyCol||o.sky);s.sun.color.set(sunCol||o.sunCol)};s.lamp=new T.PointLight('#ffc35a',0,9,1.3);s.lamp.layers.enableAll();s.add(s.lamp)}
const windows=(k,x,z0,n,step,h=1.7,y=1.3)=>{ // a wall along z with n openings
 let L=n*step;k.box(.2,y,L,'#fdeccb',x,0,z0-L/2).box(.2,1.2,L,'#fdeccb',x,y+h,z0-L/2);for(let i=0;i<=n;i++)k.box(.24,h,.5,'#fdeccb',x,y,z0-i*step)
 for(let i=0;i<n;i++){let z=z0-(i+.5)*step;k.box(.1,h,.07,'#fff',x,y,z).box(.1,.07,step-.4,'#fff',x,y+h*.55,z).box(.4,.08,step-.3,'#e8c79a',x+.06,y-.04,z)}}
const table=(k,x,z,w=3,col='#f29b4b')=>{k.soft(w,.1,1.05,.04,col,x,.72,z).box(w-.3,.1,.7,'#5b5f7d',x,.62,z);for(let d of [-1,1]){k.box(.1,.64,.7,'#5b5f7d',x+d*(w/2-.4),0,z).soft(w,.07,.34,.03,'#4fb7b0',x,.42,z+d*.86).box(w-.6,.4,.08,'#5b5f7d',x,.02,z+d*.86)}}

worlds.cafe=()=>{let s=new T.Scene,k=new Kit;s.background=new T.Color('#bfe6f5');lit(s,{sky:'#eef4ff',ground:'#d9a982',amb:1.85,sunCol:'#ffe2a8',sun:3.1,dir:[-.62,.6,.36],span:11,at:[0,0,-2],soft:2.5})
 for(let i=0;i<16;i++)for(let j=0;j<17;j++)k.box(.96,.1,.96,(i+j)%2?'#f6e3c4':'#8fd0c4',-7.2+i*.96,-.1,6.4-j*.96,{vary:.02})
 k.box(15,1.5,.2,'#4fb7b0',0,0,-9,{ao:.1}).box(15,3.1,.2,'#fff0d2',0,1.5,-9,{ao:.06}).box(15,.12,.26,'#ffcb32',0,1.45,-9)
 k.box(.2,1.5,16,'#4fb7b0',7.2,0,-1.2).box(.2,3.1,16,'#fff0d2',7.2,1.5,-1.2).box(.26,.12,16,'#ffcb32',7.2,1.45,-1.2);windows(k,-7.2,6.6,6,2.6,2.1,1.2)
 // serving counter
 k.box(8.4,.95,1,'#e4574f',0,0,-7.5,{ao:.2}).box(8.6,.1,1.2,'#eef3f7',0,.95,-7.5);for(let i=0;i<14;i++)k.box(.3,.62,.06,'#fff3df',-3.9+i*.6,.16,-6.98)
 for(let x of [-3.8,-1.9,1.9,3.8])k.box(.06,.8,.06,'#aab4c4',x,1.05,-7.2);k.box(7.8,.06,.7,'#cfe6f2',0,1.86,-7.3)
 for(let i=0;i<4;i++)k.box(1,.12,.6,['#e2543f','#ffd24a','#7cc75c','#f2a45a'][i],[-3.2,-2,2.1,3.3][i],1.02,-7.55,{vary:.2})
 for(let d of [-1,1])for(let z of [-4.2,-1.2,1.8])table(k,d*3.9,z,3.4,d*z>0?'#f29b4b':'#f6b45a')
 for(let x of [-3.9,3.9])for(let z of [-6,-2,2])k.cyl(.02,.02,.9,5,'#5b5f7d',x,3.7,z).cyl(.1,.46,.26,10,'#ffcb32',x,3.45,z)
 for(let i=0;i<5;i++)k.box(.05,.75,1.1,['#ff8f9c','#9a77d8','#5aa7e0','#7cc75c','#ffcb32'][i],7.07,2.1,3-i*2.3)
 s.add(k.mesh());hang(s,canvas(900,240,()=>{box(6,6,888,228,30,'#26335f','#ffcb32',10);txt('TODAY: MEATBALLS',60,120,780,96,'#fff6d8')},{w:4.6}),0,3.05,-8.86);return s}

worlds.kitchen=()=>{let s=new T.Scene,k=new Kit;s.background=new T.Color('#ffe2b0');lit(s,{sky:'#fff3e2',ground:'#e0a58a',amb:1.9,sunCol:'#ffe0a6',sun:2.8,dir:[-.5,.66,.56],span:6,at:[0,1,-1],soft:3})
 k.box(12,.1,9,'#d79a63',0,-.1,1);for(let i=0;i<13;i++)k.box(.02,.012,9,'#b97c48',-6+i,.001,1)
 k.box(12,4.4,.2,'#ffd78a',0,0,-2.6,{ao:.08}).box(12,.9,.05,'#fff6e6',0,.98,-2.48);for(let i=0;i<30;i++)k.box(.36,.4,.03,(i%2)?'#7fd0c4':'#fff6e6',-5.8+i*.4,1+(i%2)*.0,-2.45).box(.36,.4,.03,(i%2)?'#fff6e6':'#7fd0c4',-5.8+i*.4,1.42,-2.45)
 k.box(10,.92,.8,'#5aa9a0',0,0,-2.1,{ao:.2}).box(10.1,.09,.9,'#fff1d6',0,.92,-2.08);for(let i=0;i<11;i++)k.box(.78,.7,.04,'#6fc0b6',-4.5+i*.9,.12,-1.69).box(.22,.04,.05,'#ffcb32',-4.5+i*.9,.72,-1.66)
 k.box(2.2,1.5,.08,'#fff',1.1,1.62,-2.47).box(2,1.3,.06,'#9ad9f7',1.1,1.72,-2.43,{vary:0}).box(.07,1.3,.06,'#fff',1.1,1.72,-2.39).box(2,.07,.06,'#fff',1.1,2.35,-2.39);for(let d of [-1,1])for(let i=0;i<4;i++)k.box(.16,1.7,.08,i%2?'#ff9aad':'#ffd0d8',1.1+d*(1.05+i*.13),1.52,-2.36)
 for(let x of [-3.4,-2.2,-1])k.box(1.1,1.1,.5,'#5aa9a0',x,2.3,-2.3).box(.9,.9,.04,'#6fc0b6',x,2.4,-2.04);k.box(1.1,.36,.55,'#d9e4ea',1.1,.72,-2.05) // sink
 k.box(.06,.45,.06,'#c9d4de',1.1,1,-2.35).box(.06,.06,.35,'#c9d4de',1.1,1.42,-2.2)
 k.soft(1.25,2.7,.95,.1,'#ff8f6b',3.75,0,-2).box(.06,.6,.08,'#fff',3.28,1.5,-1.5).box(1.2,.03,.03,'#c8604a',3.75,1.35,-1.51);for(let [x,y,q] of [[3.6,2.1,'#ffcb32'],[3.95,1.9,'#7cc75c'],[4.05,2.35,'#5aa7e0']])k.box(.2,.2,.02,q,x,y,-1.51)
 k.box(3.3,.86,1,'#c8604a',0,0,.62,{ao:.2}).box(3.5,.09,1.15,'#fff1d6',0,.86,.62);for(let i=0;i<4;i++)k.box(.7,.6,.05,'#de7a5e',-1.2+i*.8,.14,1.13)
 
 s.add(k.mesh());return s}

worlds.yard=()=>{let s=new T.Scene,k=new Kit;s.fog=new T.Fog('#dff1ff',22,80);s.add(sky('#4aa6ee','#a5dbfa','#fff0d0'));lit(s,{sky:'#d6ebff',ground:'#a7c97a',amb:2.0,sunCol:'#ffe9b8',sun:3.0,dir:[-.45,.7,.52],span:11,at:[0,0,-2]})
 k.box(80,.1,80,'#8fca6a',0,-.1,-20);for(let i=0;i<60;i++)k.add(new T.ConeGeometry(.05,.2,4),rand(i)>.5?'#79b956':'#a5da7c',-8+16*rand(i),.08,-6.5+10*rand(i+50))
 for(let i=0;i<34;i++)k.box(.5,1.5,.07,i%2?'#fff1da':'#f3e0c2',-10+i*.6,0,-7.4).add(new T.ConeGeometry(.3,.3,4),'#fff1da',-10+i*.6,1.62,-7.4,{ry:.785,s:[1,1,.2]});for(let y of [.4,1.1])k.box(21,.1,.06,'#d9c3a0',0,y,-7.46)
 tree(k,-5,-5.4,1.5,2);tree(k,5.6,-6,1.35,5);k.at(9,0,-4,-.5,()=>house(k,6,5.4,'#ffe1a8','#8a5fb0','#fff6ea',3))
 for(let d of [-1,1])k.cyl(.05,.06,2.1,6,'#8a5a3c',3.2+d*1.4,0,-4.6);k.box(2.8,.02,.02,'#fff',3.2,2,-4.6);for(let i=0;i<4;i++)k.box(.45,.6,.02,['#ff8f9c','#5aa7e0','#ffcb32','#fff'][i],2.3+i*.6,1.4,-4.6)
 for(let [x,z,r] of [[-26,-60,18],[8,-70,24],[34,-60,17]])k.rock(r,'#a4d49b',x,-r*.4,z,{d:2,rough:.1})
 for(let [x,y,z,q] of [[-14,17,-50,2.6],[14,20,-56,3]])for(let [a,b,r] of [[0,0,1.25],[1.35,-.15,.95],[-1.4,-.2,.9],[.5,.5,.9]])k.rock(r*q,'#fff',x+a*q,y+b*q,z,{s:[1,.72,.8],d:1,vary:.03})
 s.add(k.mesh());return s}

worlds.bedroom=()=>{let s=new T.Scene,k=new Kit;s.background=new T.Color('#2c2a63');lit(s,{sky:'#8f9cf0',ground:'#5a4390',amb:1.35,sunCol:'#a9b8ff',sun:.9,dir:[-.3,.7,.65],span:6,at:[0,1,-1],soft:4})
 k.box(12,.1,8,'#8a5f8f',0,-.1,1).box(12,4.4,.2,'#4b4aa0',0,0,-2.6,{ao:.1});for(let i=0;i<34;i++){let x=-4.6+9.2*rand(i),y=1.2+2.8*rand(i+40);k.add(new T.CylinderGeometry(.05,.05,.02,5),'#ffe9a0',x,y,-2.48,{rx:1.57,vary:0})}
 k.cyl(1.7,1.7,.03,20,'#5fc1b5',.2,0,1.2).cyl(1.3,1.3,.035,20,'#ffcb32',.2,0,1.2)
 k.soft(2.1,1.5,.16,.07,'#c8804a',0,0,-2.35).box(2,.4,3.2,'#a5633a',0,.05,-.85).soft(1.95,.28,3.1,.1,'#fff',0,.4,-.85).soft(1.5,.22,.6,.1,'#e6ecff',0,.66,-1.95)
 k.box(.75,.62,.6,'#c8804a',1.6,0,-2.05).box(.8,.06,.65,'#e0a060',1.6,.6,-2.05).cyl(.05,.08,.3,8,'#ffcb32',1.6,.66,-2.05)
 k.box(1.7,1.9,.08,'#fff',-2.6,1.5,-2.47).box(1.5,1.7,.06,'#27306e',-2.6,1.6,-2.43,{vary:0}).box(.06,1.7,.06,'#fff',-2.6,1.6,-2.38).box(1.5,.06,.06,'#fff',-2.6,2.4,-2.38)
 k.box(1.3,2.1,.4,'#a5633a',3.3,0,-2.3);for(let y of [.2,.8,1.4])for(let i=0;i<8;i++)k.box(.11,.36+.1*rand(i+y),.3,['#ff8f9c','#ffcb32','#5aa7e0','#7cc75c','#9a77d8'][Math.floor(rand(i*3+y*7)*5)],2.82+i*.135,y,-2.18)
 s.add(k.mesh());let m=new T.Mesh(new T.CircleGeometry(.3,24),new T.MeshBasicMaterial({color:'#fff3c4'}));m.position.set(-2.3,2.85,-2.36);s.add(m)
 s.shade=new T.Mesh(new T.CylinderGeometry(.16,.28,.32,12),new T.MeshBasicMaterial({color:'#ffd98a'}));s.shade.position.set(1.6,1.1,-2.05);s.add(s.shade)
 let q=new Kit;q.soft(2.14,.34,2,.12,'#1fae6b',0,0,0,{ao:.1});for(let i=0;i<5;i++)for(let j=0;j<4;j++)(i+j)%2||q.box(.4,.02,.44,'#ffe36b',-.84+i*.42,.335,-.72+j*.48,{vary:0});let b=q.mesh();b.position.set(0,.5,-.3);s.add(b);return s}

worlds.klass=()=>{let s=new T.Scene,k=new Kit;s.background=new T.Color('#bfe6f5');lit(s,{sky:'#eef2ff',ground:'#d9a982',amb:1.8,sunCol:'#ffe2ae',sun:2.8,dir:[-.66,.66,.12],span:9,at:[0,0,0],soft:2.5})
 k.box(12,.1,12,'#dba872',0,-.1,0);for(let i=0;i<13;i++)k.box(.02,.012,12,'#b98450',-6+i,.001,0)
 for(let z of [-5.6,5.6])k.box(12,4,.2,'#ffe9c0',0,0,z,{ao:.08}).box(12,.9,.24,'#7fc3b4',0,0,z);k.box(.2,4,11,'#ffe9c0',6,0,0,{ao:.08});windows(k,-6,5.6,4,2.8,2,1.1)
 k.box(5.4,2,.08,'#a5633a',-.3,1.3,-5.46).box(5.2,1.8,.06,'#2f6b57',-.3,1.4,-5.42,{vary:.01}).box(5.2,.06,.16,'#c8804a',-.3,1.28,-5.36)
 k.box(2.8,.86,.9,'#a5633a',.4,0,-3.6,{ao:.2}).box(3,.08,1.05,'#c8804a',.4,.86,-3.6)
 for(let x of [-3,-1,1,3])for(let z of [-.4,1.6,3.6]){k.soft(1.15,.07,.7,.03,'#f6c777',x,.72,z);for(let d of [-1,1])k.box(.05,.72,.05,'#5b5f7d',x+d*.5,0,z+.25).box(.05,.72,.05,'#5b5f7d',x+d*.5,0,z-.25)}
 k.box(3.4,1.7,.06,'#c8804a',0,1.4,5.46);for(let i=0;i<10;i++)k.box(.5,.6,.02,['#ff8f9c','#ffcb32','#5aa7e0','#7cc75c','#fff'][i%5],-1.35+(i%5)*.66,1.5+Math.floor(i/5)*.76,5.41,{rz:(rand(i)-.5)*.2})
 s.add(k.mesh());return s}

worlds.laundry=()=>{let s=new T.Scene,k=new Kit;s.background=new T.Color('#cfe6ee');lit(s,{sky:'#f2f6ff',ground:'#c9a68a',amb:1.8,sunCol:'#ffe6bb',sun:2.5,dir:[-.45,.66,.6],span:6,at:[0,1,0],soft:3})
 for(let i=0;i<12;i++)for(let j=0;j<8;j++)k.box(.96,.1,.96,(i+j)%2?'#fff':'#a9cfe0',-5.3+i*.96,-.1,-2+j*.96,{vary:.02})
 k.box(12,4.2,.2,'#a5dcd6',0,0,-2.3,{ao:.08}).box(12,1.3,.24,'#fff6e6',0,0,-2.3);for(let i=0;i<20;i++)k.box(.02,1.3,.03,'#dcd2c6',-5.7+i*.6,0,-2.17)
 k.soft(1.3,1.35,1,.08,'#fff',-1.35,0,-1.6).box(1.2,.2,.04,'#d5dcea',-1.35,1.08,-1.09).cyl(.42,.42,.08,20,'#8a93ad',-1.35,.55,-1.08,{rx:1.57}).cyl(.33,.33,.1,20,'#5ab4e0',-1.35,.55,-1.07,{rx:1.57});for(let i=0;i<3;i++)k.cyl(.05,.05,.06,10,['#ff8f6b','#ffcb32','#7cc75c'][i],-1.75+i*.16,1.15,-1.06,{rx:1.57})
 k.box(4,.08,.45,'#c8804a',-1.6,2.1,-2);for(let i=0;i<7;i++)i%2?k.cyl(.13,.13,.4,8,['#5aa7e0','#ff8f9c','#ffcb32'][i%3],-3.2+i*.5,2.18,-2):k.soft(.34,.28,.3,.05,['#ffcb32','#9a77d8','#fff','#ff8f6b'][i/2],-3.2+i*.5,2.18,-2)
 k.cyl(.45,.36,.5,10,'#c8804a',-2.8,0,-.8);for(let i=0;i<6;i++)k.rock(.2,['#ff8f9c','#5aa7e0','#fff','#ffcb32'][i%4],-2.95+(i%3)*.17,.5+.05*i,-.85+(i%2)*.14)
 k.box(1.45,2.05,.1,'#5b2f7a',1.2,0,-2.16).box(1.5,.1,.16,'#8a5fb0',1.2,2.05,-2.14) // frame of the little door
 s.add(k.mesh());s.hole=new T.Mesh(new T.PlaneGeometry(1.24,1.92),new T.MeshBasicMaterial({color:'#ffd98a'}));s.hole.position.set(1.2,.97,-2.09);s.add(s.hole)
 let q=new Kit;q.box(1.24,1.9,.08,'#a5633a',.62,0,0);for(let i=0;i<4;i++)q.box(.02,1.9,.02,'#7d451b',.15+i*.31,0,.045);for(let y of [.3,1.5])q.box(1.2,.1,.03,'#5f5a78',.62,y,.05);q.rock(.06,'#ffcb32',1.1,.95,.1);s.door=q.mesh();s.door.position.set(.58,.02,-2.04);s.add(s.door);return s}

worlds.library=()=>{let s=new T.Scene,k=new Kit;s.background=new T.Color('#2a1748');s.fog=new T.Fog('#3a1f5c',9,26);lit(s,{sky:'#d3b2ff',ground:'#c98a5a',amb:1.5,sunCol:'#ffcf8a',sun:2.2,dir:[-.3,.8,.5],span:9,at:[0,1,-2],soft:4})
 k.cyl(8,8,.1,28,'#9a5f38',0,-.1,0).cyl(2.6,2.6,.02,28,'#7a3fa0',0,0,-.5).cyl(2.2,2.2,.03,28,'#ffcb32',0,0,-.5).cyl(2,2,.035,28,'#5b2f9a',0,0,-.5);k.add(new T.CylinderGeometry(1.5,1.5,.04,5),'#ffcb32',0,.022,-.5)
 let cols=['#c8445a','#e8a53a','#3f8f9a','#5b7fd0','#8a5fb0','#5f9f5a','#e8dcc0','#d9724a']
 for(let a=-4;a<=4;a++){let t=a*.36;k.at(Math.sin(t)*6.4,0,-Math.cos(t)*6.4,-t,()=>{k.box(2.3,11,.1,'#5a3322',0,0,-.25);for(let d of [-1,1])k.box(.1,11,.55,'#7d4a2c',d*1.13,0,0)
  for(let r=0;r<11;r++){k.box(2.2,.08,.5,'#8f5836',0,r*.98,0);if(a===0&&r>0&&r<4)continue;let x=-1.03,i=0;while(x<.98){let q=a*31+r*17+i++,w=.09+.09*rand(q),h=.5+.32*rand(q+5);if(rand(q+9)>.08)k.box(w,h,.36,cols[Math.floor(rand(q+2)*8)],x+w/2,r*.98+.08,.02,{ao:.25,rz:rand(q+3)>.9?.12:0});x+=w+.012}}})}
 k.box(2,.8,.9,'#8f5836',2.7,0,-2.4,{ao:.2}).box(2.2,.08,1.05,'#b9773f',2.7,.8,-2.4)
 for(let i=0;i<4;i++)k.box(.6-.04*i,.12,.42,cols[i*2],3.2,.88+i*.12,-2.4,{ry:i*.3})
 k.cyl(.12,.2,.12,10,'#ffcb32',2.35,.88,-2.4)
 s.add(k.mesh())
 s.chart=hang(s,canvas(1000,1300,()=>{path('M10 30Q500 0 990 30V1270Q500 1300 10 1270Z',grad(0,0,0,1300,'#fff3cf','#f3d79a'),'#8f5836',14);txt("ZIPPZY'S TRAINING",90,120,820,90,'#5b2f7a')
  ;[['SOUP','POTIONS'],['SWEEPING','FLYING'],['TONGUE TWISTER','SPELLS'],['FITTED SHEET','LEVEL 10']].forEach(([a,b],i)=>{let y=330+i*245;box(70,y-90,860,190,24,i===3?'#ffd98a':'#fffaf0',K,7);txt(a,110,y+5,370,i==2?42:50,K);line(530,y+5,590,y+5,'#e2364a',12);path(`M585 ${y-22}L625 ${y+5}L585 ${y+32}Z`,'#e2364a');txt(b,660,y+5,240,56,'#7a3fa0')})},{w:1.9}),0,2.25,-5.9)
 s.ball=new T.Mesh(new T.IcosahedronGeometry(.26,3),new T.MeshPhongMaterial({color:'#9ad9ff',emissive:'#4a7fe0',emissiveIntensity:.6,shininess:90}));s.ball.position.set(2.35,1.2,-2.4);s.add(s.ball)
 s.candles=Array.from({length:22},(_,i)=>{let q=new Kit;q.cyl(.05,.055,.3,8,'#fff3df');let m=q.mesh({cast:false}),a=rand(i)*6.28,r=1.8+3.2*rand(i+30);m.home=[Math.sin(a)*r,2.7+4*rand(i+60),-1-Math.abs(Math.cos(a))*r];let f=new T.Mesh(new T.ConeGeometry(.035,.13,6),new T.MeshBasicMaterial({color:'#ffe36b'}));f.position.y=.37;m.add(f);let g=new T.Sprite(new T.SpriteMaterial({map:W3.halo,color:'#ffb648',blending:T.AdditiveBlending,transparent:true,depthWrite:false,opacity:.55}));g.position.y=.37;g.scale.setScalar(.8);m.add(g);s.add(m);return m})
 s.live=t=>s.candles.forEach((m,i)=>m.position.set(m.home[0],m.home[1]+.1*Math.sin(t*1.2+i),m.home[2]));return s}

worlds.closet=()=>{let s=new T.Scene,k=new Kit;s.background=new T.Color('#5a4390');lit(s,{sky:'#fff0e2',ground:'#c98a7a',amb:1.5,sunCol:'#ffdca0',sun:2.2,dir:[-.3,.62,.72],span:5,at:[0,1.4,0],soft:4})
 k.box(9,.1,6,'#c98a5a',0,-.1,1).box(9,4.6,.2,'#b79ad8',0,0,-1.6,{ao:.1});for(let d of [-1,1])k.box(.14,3.9,.95,'#fff1da',d*1.75,0,-1.05)
 for(let y of [.35,1.2,2.05,2.9])k.box(3.5,.09,.95,'#fff1da',0,y,-1.05);let col=['#ff9aad','#7fd0c4','#ffcb32','#9ac4f0','#fff','#c3a8f2']
 for(let [y,xs] of [[.44,[-1.2,-.3,.6,1.2]],[1.29,[-1.2,-.4,.4,1.2]],[2.14,[-1.15,1.15]]])xs.forEach((x,i)=>{for(let j=0;j<4;j++)k.soft(.68,.13,.6,.05,col[(i+j+Math.round(y))%6],x,y+j*.135,-1)})
 k.box(1.1,1.6,.1,'#fff1da',-3.3,1.6,-1.45).box(.9,1.4,.08,'#27306e',-3.3,1.7,-1.42,{vary:0})
 s.add(k.mesh());return s}
})()

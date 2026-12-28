// The café, your bedroom, the chess set and everything on it. Needs ../numbers-3d/world.js and ../wizard/kit.js.
// Seats: you are at x -.95 with the black pieces, Magnus at x .95 with the white ones. The board lies on the table at y .78.
const SQ=.098,TOP=.785
const sqXZ=q=>[(3.5-(+q[1]-1))*SQ,(3.5-'abcdefgh'.indexOf(q[0]))*SQ]
;(()=>{const {worlds,Kit,T,rand,sky,lights}=W3
const lit=(s,o)=>{lights(s,o);s.level=(a=1,b=1)=>{s.hemi.intensity=o.amb*a;s.sun.intensity=o.sun*b};s.lamp=new T.PointLight('#ffb35c',0,9,1.3);s.lamp.layers.enableAll();s.add(s.lamp)}
worlds.cafe=()=>{let s=new T.Scene,k=new Kit;s.add(sky('#6fb6ea','#bfe2f5','#ffe9cf'));lit(s,{sky:'#fff0dc',ground:'#b08a78',amb:1.75,sunCol:'#ffe2b0',sun:2.3,dir:[-.55,.75,.6],span:6.5,at:[0,0,0],soft:4,map:2048})
 // floor
 for(let i=-9;i<9;i++)for(let j=-6;j<9;j++)k.box(.6,.1,.6,(i+j)%2?'#d98f63':'#efc597',i*.6+.3,-.1,j*.6+.3,{vary:.04})
 // back wall with two big windows onto the street
 const W='#2f8f8b',W2='#246f73',CR='#fff2dc'
 for(let [x,w] of [[-4.75,1.3],[0,1.9],[4.75,1.3]])k.box(w,3.6,.2,W,x,0,-3.3,{ao:.1});k.box(11,.9,.22,W2,0,0,-3.3).box(11,.7,.2,W,0,2.95,-3.3).box(11,.08,.34,CR,0,.9,-3.24)
 for(let x of [-2.53,2.53]){for(let d of [-1.56,-.52,.52,1.56])k.box(.09,2.05,.12,CR,x+d,.9,-3.25);k.box(3.2,.08,.12,CR,x,2.1,-3.25).box(3.2,.09,.12,CR,x,2.9,-3.25)}
 // striped awning inside the top of the windows
 for(let x of [-2.53,2.53])for(let i=0;i<8;i++)k.box(.4,.34,.05,i%2?'#e8503f':'#fff6e6',x-1.4+i*.4,2.62,-3.08,{rx:.35})
 // street
 k.box(30,.1,8,'#b7b3bd',0,-.3,-8).box(30,.12,2,'#e2d8cc',0,-.25,-4.6);for(let i=0;i<7;i++){let h=3.4+2.6*rand(i+3);k.box(3.1,h,2,['#f0a37a','#f6d08c','#d97f74','#9cc3c9','#e9b5a2'][i%5],-10+i*3.3,-.2,-12.5,{ao:.15});for(let a=0;a<3;a++)for(let b=0;b<Math.floor(h/1.2);b++)k.box(.5,.65,.06,rand(i*9+a+b*4)>.6?'#ffe6a0':'#6c9fc0',-10.95+i*3.3+a*.95,.6+b*1.15,-11.46)}
 for(let x of [-6,-1.5,2.6,6.8]){k.cyl(.08,.11,1.6,6,'#8a5a3c',x,-.2,-5.2);for(let [a,b,r] of [[0,1.9,.7],[-.4,1.6,.5],[.45,1.65,.5]])k.rock(r,'#6bb955',x+a,b,-5.2+a*.3,{ao:.3,vary:.12})}
 // left wall: the door (its own prop) and the frame
 k.box(.2,3.6,3.3,W,-5.3,0,-1.7,{ao:.1}).box(.2,1.2,1.3,W,-5.3,2.4,.55).box(.2,3.6,4,W,-5.3,0,3.2,{ao:.1}).box(.26,.9,3.3,W2,-5.28,0,-1.7).box(.26,.9,4,W2,-5.28,0,3.2);for(let z of [-.1,1.2])k.box(.3,2.42,.1,CR,-5.28,0,z);k.box(.3,.1,1.4,CR,-5.28,2.4,.55)
 // right wall: counter, shelves, coffee machine
 k.box(.2,3.6,11,W,5.3,0,.5,{ao:.1}).soft(.8,1.05,4.6,.05,'#7a4a34',4.3,0,-.6).soft(.98,.09,4.8,.03,'#f4dfc0',4.3,1.05,-.6);for(let i=0;i<9;i++)k.box(.03,.8,.4,'#8f5a40',3.89,.12,-2.6+i*.5)
 k.soft(.55,.55,.9,.06,'#c9d0da',4.4,1.14,-1.5).box(.3,.1,.7,'#5c6474',4.15,1.3,-1.5).cyl(.1,.1,.16,10,'#5c6474',4.3,1.68,-1.7);for(let y of [1.75,2.3])k.box(.36,.06,4,'#a5633a',5.05,y,-.6);for(let i=0;i<16;i++)k.cyl(.07,.06,.16,8,['#ffcb52','#e8503f','#fff6e6','#8fb7e8'][i%4],5.03,i<8?1.81:2.36,-2.3+(i%8)*.48)
 // menu board and wall clock face on the middle wall are drawn by props; a framed knight and plants here
 for(let [x,z] of [[-4.6,-2.7],[1.3,-2.9]]){k.cyl(.26,.2,.45,9,'#f4dfc0',x,0,z);for(let i=0;i<9;i++)k.add(new T.ConeGeometry(.12,.95,4),i%2?'#4f9c46':'#6bb955',x+.18*Math.cos(i*2.4),.85+.1*rand(i),z+.18*Math.sin(i*2.4),{rx:.5*Math.sin(i*2.4),rz:-.5*Math.cos(i*2.4)})}
 // other tables
 for(let [x,z] of [[-3.2,-1.9],[3.0,-2.1],[-3.4,2.9],[2.9,2.7]]){k.cyl(.5,.5,.06,16,'#b9733a',x,.7,z).cyl(.05,.05,.7,8,'#3d3550',x,0,z).cyl(.28,.32,.05,12,'#3d3550',x,0,z);for(let d of [-1,1]){k.soft(.42,.06,.42,.02,'#e8a53a',x+d*.75,.44,z).soft(.06,.5,.42,.02,'#e8a53a',x+d*.95,.48,z);for(let a of [-.16,.16])for(let b of [-.16,.16])k.box(.04,.44,.04,'#3d3550',x+d*.75+a,0,z+b)}}
 // front wall for shots that look back
 k.box(11,3.6,.2,W,0,0,5.4,{ao:.1}).box(11,.9,.24,W2,0,0,5.38).box(2.2,1.3,.06,'#a5633a',-1.6,1.4,5.27).box(2.0,1.1,.08,'#f6d08c',-1.6,1.5,5.25).box(1.5,1.7,.06,CR,2.2,1.2,5.27).box(1.3,1.5,.08,'#8fb7e8',2.2,1.3,5.25)
 // hanging lamps
 for(let [x,z] of [[0,0],[-3.2,-1.9],[3,-2.1]])k.cyl(.012,.012,1.2,5,'#3d3550',x,2.45,z).cyl(.07,.3,.24,12,'#e8503f',x,2.25,z).rock(.09,'#fff0b8',x,2.24,z,{vary:0})
 s.add(k.mesh());let m=PROPS.menu.make();m.position.set(0,1.95,-3.17);s.add(m);return s}
worlds.room=()=>{let s=new T.Scene,k=new Kit;s.background=new T.Color('#5a6ea8');lit(s,{sky:'#e8ecff',ground:'#8a7fae',amb:1.6,sunCol:'#ffdca6',sun:2.4,dir:[.7,.6,.6],span:5,at:[0,0,0],soft:4,map:2048})
 for(let i=0;i<14;i++)k.box(.6,.1,8,i%2?'#a8714f':'#b57c58',-4+i*.6,-.1,0);k.box(9,3.6,.2,'#6f7fc4',0,0,-2.2,{ao:.12}).box(.2,3.6,8,'#6474b8',-3.4,0,0,{ao:.12}).box(9,.14,.26,'#eef0ff',0,0,-2.18)
 k.box(1.7,1.5,.1,'#ffeebd',1.9,1.25,-2.1,{vary:0});for(let [w,h,x,y] of [[1.86,.1,1.9,1.18],[1.86,.1,1.9,2.72],[.1,1.6,1.02,1.2],[.1,1.6,2.78,1.2],[.06,1.5,1.9,1.25],[1.7,.06,1.9,1.95]])k.box(w,h,.16,'#fff',x,y,-2.05);for(let d of [-1,1])for(let i=0;i<4;i++)k.box(.16,1.95,.1+.05*(i%2),'#f4b52e',1.9+d*(1.05+i*.13),1.0,-1.96)
 k.soft(2.0,.3,2.5,.08,'#8a5a3c',0,.1,-.8).soft(1.9,.26,2.4,.1,'#fff',0,.36,-.8).soft(2.1,1.15,.14,.06,'#7a4a34',0,.1,-2.02).soft(.95,.24,.5,.11,'#fffaf0',0,.62,-1.65)
 k.soft(.6,.62,.5,.04,'#c98a5a',1.5,0,-1.5).box(.5,.2,.03,'#a56a42',1.5,.32,-1.24).rock(.03,'#ffcf3a',1.5,.42,-1.21)
 k.box(.9,1.2,.05,'#fff',-2.2,1.35,-2.08).box(.8,1.1,.06,'#e8503f',-2.2,1.4,-2.07);k.at(-2.2,1.55,-2.02,0,()=>k.cyl(.2,.24,.1,12,'#fff2dc',0,0,0).cyl(.09,.16,.4,12,'#fff2dc',0,.1,0).rock(.13,'#fff2dc',0,.58,0))
 s.add(k.mesh());return s}
})()
const kit=fn=>({make(){let k=new W3.Kit;fn(k);return k.mesh()}})
// Flat things with a drawing on them. draw() paints a w by h canvas once.
const poster=(w,h,pw,ph,draw,o={})=>({make(){let m=document.createElement('canvas');m.width=pw;m.height=ph;let q=c;c=m.getContext('2d');c.lineCap=c.lineJoin='round';draw(pw,ph);c=q;let t=new THREE.CanvasTexture(m);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;let e=new THREE.Mesh(new THREE.PlaneGeometry(w,h),o.basic?new THREE.MeshBasicMaterial({map:t,transparent:!!o.clear}):new THREE.MeshLambertMaterial({map:t,transparent:!!o.clear,side:THREE.DoubleSide}));e.receiveShadow=!o.basic;let g=new THREE.Group;if(o.rx)e.rotation.x=o.rx;g.add(e);return g}})
// Pieces: stacked turned shapes, radius then height
const turned=(k,col,R)=>{let y=0;for(let [a,b,h] of R){k.cyl(b,a,h,14,col,0,y,0,{vary:.02});y+=h}return y}
const PIECE={
 P:(k,c)=>{let y=turned(k,c,[[.034,.034,.014],[.03,.016,.02],[.014,.012,.03]]);k.rock(.021,c,0,y+.014,0,{d:2,rough:0})},
 R:(k,c)=>{let y=turned(k,c,[[.038,.038,.016],[.033,.022,.022],[.021,.021,.05],[.03,.031,.024]]);for(let i=0;i<5;i++)k.box(.013,.014,.013,c,.022*Math.cos(i*1.257),y,.022*Math.sin(i*1.257),{ry:-i*1.257})},
 N:(k,c)=>{let y=turned(k,c,[[.038,.038,.016],[.033,.022,.022]]),H=new THREE.Shape([[.024,0],[.03,.035],[.022,.07],[.004,.098],[-.002,.112],[-.01,.096],[-.03,.078],[-.05,.056],[-.044,.04],[-.026,.046],[-.012,.044],[-.024,.018],[-.024,0]].map(p=>new THREE.Vector2(...p)));k.add(new THREE.ExtrudeGeometry(H,{depth:.022,bevelEnabled:true,bevelThickness:.007,bevelSize:.004,bevelSegments:1}),c,0,y-.002,-.011,{vary:.03})},
 B:(k,c)=>{let y=turned(k,c,[[.038,.038,.016],[.033,.018,.024],[.016,.012,.052],[.022,.022,.008]]);k.rock(.023,c,0,y+.022,0,{d:2,rough:0,s:[1,1.45,1]}).rock(.008,c,0,y+.06,0,{d:1,rough:0})},
 Q:(k,c)=>{let y=turned(k,c,[[.042,.042,.018],[.036,.02,.026],[.018,.013,.066],[.024,.024,.008],[.016,.032,.034]]);for(let i=0;i<7;i++)k.rock(.0085,c,.029*Math.cos(i*.898),y+.004,.029*Math.sin(i*.898),{d:1,rough:0});k.rock(.014,c,0,y+.012,0,{d:2,rough:0})},
 K:(k,c)=>{let y=turned(k,c,[[.042,.042,.018],[.036,.021,.026],[.019,.014,.078],[.025,.025,.008],[.016,.029,.036],[.027,.01,.012]]);k.box(.011,.04,.011,c,0,y,0).box(.03,.011,.011,c,0,y+.018,0)}}
for(let t in PIECE)for(let [n,col] of [['w','#f8ead0'],['b','#5b4684']])PROPS[n+t]=kit(k=>PIECE[t](k,col))
Object.assign(PROPS,{
 menu:poster(1.45,1.1,1160,880,()=>{box(0,0,1160,880,24,'#2b2f3a','#a5633a',50);txt('TUESDAY SPECIAL',120,170,920,110,'#ffcb52');line(120,270,1040,270,'#fff6e6',6);txt('COFFEE',120,390,380,90,'#fff6e6');txt('3.00',820,390,210,90,'#fff6e6');txt('CHECKMATE',120,540,560,90,'#fff6e6');txt('FREE',820,540,210,90,'#ff8a7a');txt('SAME AS YESTERDAY',220,720,720,70,'#8fd0c4')}),
 table:kit(k=>k.soft(1.3,.055,1.06,.02,'#c47d45',0,.705,0).cyl(.07,.09,.68,10,'#3d3550',0,.02,0).cyl(.34,.4,.05,14,'#3d3550',0,0,0)),
 seat:kit(k=>{k.soft(.46,.07,.46,.02,'#e8a53a',0,.42,0).soft(.07,.62,.46,.02,'#e8a53a',-.24,.46,0);for(let a of [-.18,.18])for(let b of [-.18,.18])k.box(.045,.42,.045,'#3d3550',a,0,b)}),
 board8:kit(k=>{k.soft(SQ*8+.09,.03,SQ*8+.09,.008,'#6b3f2a',0,0,0);for(let f=0;f<8;f++)for(let r=0;r<8;r++)k.box(SQ,.004,SQ,(f+r)%2?'#f6dfb4':'#5f9a86',(3.5-r)*SQ,.029,(3.5-f)*SQ,{vary:.02})}),
 cup:kit(k=>k.cyl(.09,.09,.012,14,'#fff',0,0,0).cyl(.055,.04,.075,12,'#fff',0,.012,0).cyl(.048,.048,.004,12,'#6b3f2a',0,.084,0).add(new THREE.TorusGeometry(.024,.007,5,10),'#fff',.062,.05,0)),
 doorp:kit(k=>{k.at(0,0,0,0,()=>{for(let [y,h,z,d] of [[0,.7,.6,1.2],[2.2,.18,.6,1.2],[.7,1.5,.06,.12],[.7,1.5,1.14,.12]])k.box(.09,h,d,'#e8503f',0,y,z);k.box(.12,.06,.06,'#ffcf3a',.03,1.05,1.06)})}),
 lightway:{make(){let m=basic(new THREE.PlaneGeometry(1.25,2.4),'#fffbe6');m.rotation.y=Math.PI/2;let g=new THREE.Group;g.add(m);return g}},
 cover:kit(k=>{k.soft(1.98,.3,1.7,.12,'#e8503f',0,0,0);for(let i=0;i<4;i++)for(let j=0;j<4;j++)k.box(.46,.02,.4,(i+j)%2?'#fff2dc':'#e8503f',-.72+i*.48,.29,-.6+j*.4)}),
 lump:kit(k=>k.rock(.4,'#e8503f',0,0,0,{d:2,rough:.08,s:[1.2,.8,1]})),
 alarm:kit(k=>{k.soft(.56,.3,.2,.05,'#2a2440',0,0,0).soft(.3,.05,.12,.02,'#e8503f',0,.29,0);for(let d of [-1,1])k.box(.06,.03,.14,'#1a1530',d*.18,-.02,0)}),
 notebook:poster(.34,.26,680,520,()=>{box(0,0,680,520,20,'#fff8e6','#1c1430',14);for(let i=0;i<13;i++)line(30,50+i*36,650,50+i*36,'#b9cbe6',3);for(let i=0;i<13;i++)for(let j=0;j<4;j++)txt(['e4','Bc4','Nf3','Qh5','O-O','d4'][(i*3+j)%6],40+j*158,36+i*36,60+30*rand(i+j*4),24,'#26407c');for(let i=0;i<4;i++)oval(110+i*150,120+80*i,70,26,null,'#e8503f',7)},{rx:-Math.PI/2}),
 plan:poster(3.3,2.0,1980,1200,()=>{box(0,0,1980,1200,16,'#b9854f','#5b3a24',26);let N=[];for(let i=0;i<34;i++){let x=90+(i%7)*265+50*rand(i),y=60+Math.floor(i/7)*220+40*rand(i+50);N.push([x+80,y+20]);group(x,y,1,()=>{let col=['#ffe26b','#ffb3c7','#aee3ff','#c9f09a','#fff'][i%5];box(0,0,170,150,4,'#0003');box(-5,-6,170,150,4,col);if(i%3){for(let a=0;a<4;a++)for(let b=0;b<4;b++)if((a+b)%2)box(22+a*28,14+b*28,28,28,0,'#26407c');box(22,14,112,112,0,null,'#26407c',4)}else{txt(['Bc4!','Qh5?','WHY?','f7!!','7:00','e4 e5'][(i/3|0)%6],16,48,130,46,'#c22f2f');line(14,96,140,92,'#1c1430',5);line(14,118,110,116,'#1c1430',5)}},.16*(rand(i+9)-.5))}for(let i=0;i<30;i++){let a=N[i],b=N[(i*7+5)%34];line(...a,...b,'#e02c2c',6)}for(let n of N)dot(...n,11,'#e02c2c','#7a1212',4)}),
 marks:poster(1.28,1.04,2560,2080,()=>{box(0,0,2560,2080,0,'#8b5530');for(let i=0;i<90;i++){let y=rand(i)*2080;path(`M0 ${y}Q${600+600*rand(i+5)} ${y+60*(rand(i+3)-.5)} 2560 ${y+30*(rand(i+8)-.5)}`,null,rand(i+2)>.5?'#7a4826':'#9b6339',5+9*rand(i+7))}
  let n=0;for(let y=50;y<2040;y+=100)for(let x=40;x<2480;x+=118){let j=n++;if(rand(j)<.03)continue;group(x+14*rand(j+2),y+12*rand(j+4),1,()=>{for(let q=0;q<2;q++){let col=q?'#f4d3a4':'#4a2814',o=q?0:4;for(let i=0;i<4;i++)line(i*17+o,3*rand(j+i),i*17+4*rand(j*3+i)+o,62+8*rand(j+i*5),col,6);line(-10+o,52,64+o,12,col,6)}},.16*(rand(j+6)-.5))}},{rx:Math.PI/2}),
 cloud:{make(){return basic(new THREE.PlaneGeometry(1,1),'#ffd23c',{transparent:true,opacity:.75,depthWrite:false})}}
})
// ---------- setting the table
// men(scene, fen, o): o.skip squares to leave out, o.at {square:{x,y,z,rx,rz}} moved by that much, o.each(square,i) the same for every piece
let menN={}
function men(s,fen,o={}){menN={};let i=0;fen.split(' ')[0].split('/').forEach((row,a)=>{let f=0;for(let ch of row){if(+ch){f+=+ch;continue}let q='abcdefgh'[f]+(8-a);f++;if(o.skip?.includes(q)){i++;continue}man(s,ch,q,{...o.each?.(q,i),...o.at?.[q]});i++}})}
function man(s,ch,q,m={}){let w=ch===ch.toUpperCase(),t=(w?'w':'b')+ch.toUpperCase(),n=menN[t]=(menN[t]||0)+1,[x,z]=typeof q==='string'?sqXZ(q):q;return prop(s,t+n,t,{x:x+(m.x||0),y:TOP+.012+(m.y||0),z:z+(m.z||0),ry:(w?0:Math.PI)+(m.ry||0),rx:m.rx||0,rz:m.rz||0,s:m.s||1.12})}
function squareLight(s,key,q,col,op){let m=made['sq'+key]||(made['sq'+key]=basic(new THREE.PlaneGeometry(SQ,SQ),col,{transparent:true,depthWrite:false})),[x,z]=sqXZ(q);m.material.opacity=op;m.material.color.set(col);m.rotation.x=-Math.PI/2;m.position.set(x,TOP+.015,z);s.add(m);W3.live(m)}
function arrow3(s,key,a,b,k,col){if(k<=.02)return;let g=made['ar'+key];if(!g){g=made['ar'+key]=new THREE.Group;g.add(basic(new THREE.BoxGeometry(1,.012,.03),col),basic(new THREE.CylinderGeometry(.001,.05,.08,3),col))}
 let [x,z]=sqXZ(a),[u,v]=sqXZ(b),L=Math.hypot(u-x,v-z)*k,A=-Math.atan2(v-z,u-x);g.position.set(x,TOP+.05,z);g.rotation.set(0,A,0);g.children[0].scale.x=Math.max(.01,L-.07);g.children[0].position.x=(L-.07)/2;let h=g.children[1];h.position.x=L-.035;h.rotation.set(-Math.PI/2,0,-Math.PI/2,'YXZ');h.scale.set(1,1,.2);h.rotation.set(0,0,-Math.PI/2);for(let m of g.children)m.material.color.set(col);s.add(g);W3.live(g)}
for(let i=0;i<4;i++)PROPS['book'+i]=kit(k=>k.box(.26,.07,.34,['#e8503f','#2f8f8b','#8a62c9','#f4b52e'][i],0,0,0).box(.25,.05,.35,'#fff6e6',.01,.01,0))
for(let i=0;i<3;i++)PROPS['confetti'+i]=kit(k=>k.box(.05,.004,.03,['#ff5d8f','#ffe26b','#4fd6ff'][i],0,0,0,{vary:0}))

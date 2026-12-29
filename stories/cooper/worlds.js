// Flight 305: the airliner outside and inside, the airport, the forest and the river. Needs ../numbers-3d/world.js and ../wizard/kit.js.
// 1 unit is a metre. The jet lies along x with its nose towards -x; in the cabin the nose is towards +z.
;(()=>{const {worlds,Kit,T,rand,sky,lights}=W3
const lit=(s,o)=>{lights(s,o);s.level=(a=1,b=1)=>{s.hemi.intensity=o.amb*a;s.sun.intensity=o.sun*b};s.lamp=new T.PointLight('#ffd9a0',0,16,1.2);s.lamp.layers.enableAll();s.add(s.lamp);s.lamp2=new T.PointLight('#ffd9a0',0,16,1.2);s.lamp2.layers.enableAll();s.add(s.lamp2)}
const hash=(x,z)=>rand(x*57.31+z*131.7),sm=t=>t*t*(3-2*t)
const vnoise=(x,z)=>{let i=Math.floor(x),j=Math.floor(z),u=sm(x-i),v=sm(z-j),m=(a,b,k)=>a+(b-a)*k;return m(m(hash(i,j),hash(i+1,j),u),m(hash(i,j+1),hash(i+1,j+1),u),v)}
function ground(o){let g=new T.PlaneGeometry(o.w,o.d,o.nx,o.nz).rotateX(-Math.PI/2).toNonIndexed(),p=g.attributes.position,n=p.count,col=new Float32Array(n*3),A=new T.Color(o.a),B=new T.Color(o.b),q=new T.Color
 for(let i=0;i<n;i++){let x=p.getX(i)+(o.x||0),z=p.getZ(i)+(o.z||0);p.setXYZ(i,x,o.h(x,z),z)}
 for(let i=0;i<n;i+=3){q.copy(B).lerp(A,o.mix?o.mix(p.getX(i),p.getZ(i),p.getY(i)):rand(i));q.multiplyScalar(.94+.12*rand(i+5));for(let j=0;j<3;j++)col.set([q.r,q.g,q.b],(i+j)*3)}
 g.computeVertexNormals();g.setAttribute('color',new T.BufferAttribute(col,3));let m=new T.Mesh(g,new T.MeshLambertMaterial({vertexColors:true,flatShading:true}));m.receiveShadow=true;return m}

// ---------- the jet: a small three-engined airliner with a tail stair, drawn to its real size
const WHITE='#dfe3e8',RED='#b3322e',METAL='#a3abb6',BLUE='#28406b',DARK='#23272f',NA=28
const PROFILE=[[-20.2,.12,-.55],[-19.7,.6,-.5],[-18.8,1.05,-.36],[-17.6,1.45,-.2],[-16,1.75,-.07],[-14,1.88,0],[-6,1.88,0],[0,1.88,0],[6,1.88,0],[9.5,1.86,.02],[11.5,1.74,.14],[13.5,1.5,.36],[15.5,1.18,.62],[17.5,.82,.9],[19,.5,1.12],[19.8,.3,1.22]]
const at_=x=>{for(let i=1;i<PROFILE.length;i++){let [a,b]=[PROFILE[i-1],PROFILE[i]];if(x<=b[0]){let k=(x-a[0])/(b[0]-a[0]);return [a[1]+(b[1]-a[1])*k,a[2]+(b[2]-a[2])*k]}}return [.3,1.2]}
// Skin in strips of one colour. skip leaves holes.
function hull(k,o={}){let bands={};for(let i=0;i+1<PROFILE.length;i++){let [x0,x1]=[PROFILE[i][0],PROFILE[i+1][0]],n=Math.max(1,Math.round((x1-x0)/1.3));for(let u=0;u<n;u++){let a=x0+(x1-x0)*u/n,b=x0+(x1-x0)*(u+1)/n,[ra,ya]=at_(a),[rb,yb]=at_(b)
  for(let j=0;j<NA;j++){let t0=j/NA*6.2832,t1=(j+1)/NA*6.2832,mid=(t0+t1)/2,cy=Math.cos(mid);if(o.skip?.((a+b)/2,mid))continue;let col=cy>.3?WHITE:cy>-.08?BLUE:METAL
   let P=(x,r,y,t)=>[x,y+Math.cos(t)*r,Math.sin(t)*r],v=[P(a,ra,ya,t0),P(a,ra,ya,t1),P(b,rb,yb,t1),P(b,rb,yb,t0)];(bands[col]||(bands[col]=[])).push(...v[0],...v[1],...v[2],...v[0],...v[2],...v[3])}}}
 for(let col in bands){let g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(bands[col],3));k.add(g,col,0,0,0,{vary:.03})}}
// A flat slab from an outline of [x,z] points; y(x,z) bends it
function slab(k,pts,th,col,y=()=>0,o={}){let s=new T.Shape(pts.map(p=>new T.Vector2(...p))),g=new T.ExtrudeGeometry(s,{depth:th,bevelEnabled:false});g.rotateX(Math.PI/2);let p=g.attributes.position;for(let i=0;i<p.count;i++)p.setY(i,p.getY(i)+y(p.getX(i),p.getZ(i)));k.add(g,col,0,0,0,{vary:.03,...o})}
function upright(k,pts,th,col){let g=new T.ExtrudeGeometry(new T.Shape(pts.map(p=>new T.Vector2(...p))),{depth:th,bevelEnabled:false});k.add(g,col,0,0,-th/2,{vary:.03})}
const pod=(k,x,y,z)=>{k.cyl(.62,.5,3.6,14,WHITE,x,y-1.8,z,{rz:Math.PI/2}).cyl(.66,.62,.5,14,METAL,x-2,y-.25,z,{rz:Math.PI/2}).cyl(.5,.5,.06,14,DARK,x-2.26,y-.03,z,{rz:Math.PI/2,vary:0}).cyl(.38,.5,.5,12,'#5b616b',x+2,y-.25,z,{rz:Math.PI/2}).cyl(.3,.3,.06,12,'#121419',x+2.26,y-.03,z,{rz:Math.PI/2,vary:0})}
function airframe(k,o={}){
 hull(k,{skip:(x,t)=>x>11.3&&x<15.4&&Math.cos(t)<-.86})
 for(let d of [-1,1]){slab(k,[[-4.6,d*1.2],[3.2,d*1.2],[8.6,d*16.4],[6.6,d*16.4]],.26,'#c3c9d1',(x,z)=>-1.15+.05*Math.abs(z)*1.0);slab(k,[[2.2,d*1.6],[4.4,d*1.6],[6.6,d*8.6],[5.0,d*8.6]],.1,METAL,(x,z)=>-1.55+.05*Math.abs(z)-.18*Math.max(0,x-2.2-.33*Math.abs(z)));pod(k,11.6,.75,d*2.75);k.box(2.2,.3,1.4,WHITE,11.7,.5,d*1.9)}
 upright(k,[[11.2,1.6],[16.6,7.6],[19.6,7.6],[18.9,1.3]],.34,RED);k.cyl(.6,.75,2.2,12,WHITE,11.3,1.15,0,{rz:Math.PI/2+.08}).cyl(.47,.47,.06,12,DARK,10.17,2.2,0,{rz:Math.PI/2,vary:0}).cyl(.42,.42,.7,12,'#5b616b',19.9,.85,0,{rz:Math.PI/2})
 for(let d of [-1,1])slab(k,[[16.4,0],[20,0],[21.4,d*5.4],[20,d*5.4]],.16,WHITE,()=>7.66)
 // cockpit glass
 for(let d of [-1,1]){k.box(.09,.5,.78,DARK,-18.35,.42,d*.42,{rz:-.72,ry:d*.25,vary:0}).box(.8,.42,.09,DARK,-17.7,.42,d*1.08,{ry:d*.34,rx:-d*.5,vary:0})}
 k.box(.9,1.75,.06,'#c9ced5',-14.6,-.9,1.84,{rx:.02}).box(.07,1.8,.08,METAL,-15.1,-.92,1.84).box(.07,1.8,.08,METAL,-14.1,-.92,1.84)
 // the mouth of the tail stair: a dark box with lit sides
 k.box(4.1,.06,1.7,'#3a3d45',13.3,.1,0,{rz:.1}).box(4.0,1.6,.06,'#5b5a58',13.3,-1.45,.84).box(4.0,1.6,.06,'#5b5a58',13.3,-1.45,-.84).box(.06,1.7,1.7,'#6b665e',11.3,-1.55,0).box(.08,1.5,.8,'#15161b',11.36,-1.5,0,{vary:0})
 if(o.gear)for(let [x,z] of [[-14.5,0],[3.4,2.6],[3.4,-2.6]]){k.cyl(.1,.1,1.6,8,METAL,x,-2.7,z);for(let d of [-1,1])for(let q of x<0?[0]:[-.55,.55])k.cyl(.48,.48,.28,12,'#17181d',x+q,-2.85,z+d*.3,{rx:Math.PI/2})}}
const windowsAt=(g,col)=>{let P=[];for(let i=0;i<24;i++)for(let d of [-1,1])P.push([-12.6+i*.94,.45,d*1.86]);let geo=new T.InstancedMesh(new T.BoxGeometry(.34,.46,.06),new T.MeshBasicMaterial({color:col}),P.length),m=new T.Matrix4;P.forEach((p,i)=>{m.makeRotationX(-Math.sign(p[2])*.24);m.setPosition(...p);geo.setMatrixAt(i,m)});g.add(geo);return geo}
Object.assign(PROPS,{
 jet:{make(){let k=new Kit;airframe(k);let g=new T.Group;g.add(k.mesh());g.win=windowsAt(g,'#ffdf9e');return g}},
 jetgear:{make(){let k=new Kit;airframe(k,{gear:1});let g=new T.Group;g.add(k.mesh());g.win=windowsAt(g,'#ffdf9e');return g}},
 // hinge at the origin, steps run back along +x and hang down when rz is negative
 airstair:k=>{k.box(4.4,.12,1.15,'#7d8590',2.2,-.12,0);for(let i=0;i<13;i++)k.box(.3,.09,1.05,i%2?'#b9c0c9':'#a5adb8',.25+i*.33,0,0,{rz:.0}).box(.05,.12,1.05,'#e0b84a',.1+i*.33,.0,0,{vary:0});for(let d of [-1,1]){k.box(4.2,.06,.06,'#d5dae0',2.2,.85,d*.55);for(let i=0;i<5;i++)k.box(.05,.85,.05,'#d5dae0',.25+i*.98,0,d*.55)}},
 bills:k=>{for(let i=0;i<9;i++)k.soft(.32,.1,.15,.01,'#b8c3a0',-.36+(i%3)*.36,Math.floor(i/3)*.105,.05*Math.sin(i*3),{ry:.15*Math.sin(i*5)}).box(.06,.104,.156,'#e9e1c6',-.36+(i%3)*.36,Math.floor(i/3)*.105,.05*Math.sin(i*3),{ry:.15*Math.sin(i*5)})},
 chute:k=>k.soft(.5,.66,.26,.09,'#5d6a46',0,0,0).box(.06,.7,.28,'#c4b98f',-.14,-.01,0).box(.06,.7,.28,'#c4b98f',.14,-.01,0).box(.52,.06,.28,'#c4b98f',0,.3,0).box(.12,.1,.05,'#b9bdc6',0,.28,.14),
 stairtruck:k=>{for(let i=0;i<12;i++)k.box(.34,.12,1.5,'#b9c0c9',-i*.32,2.15-i*.19,0).box(.34,.1,1.55,'#7d8590',-i*.32,2.03-i*.19,0);k.box(1.2,.14,1.7,'#b9c0c9',.6,2.15,0);for(let d of [-1,1]){k.box(4.4,.07,.07,'#e0b84a',-1.75,2.05,d*.78,{rz:.535}).box(1.2,.07,.07,'#e0b84a',.6,3.2,d*.82);for(let i=0;i<5;i++)k.box(.05,.95,.05,'#e0b84a',.9-i*.95,2.2-Math.max(0,i-1)*.565,d*.8)}k.box(1.6,1.8,1.4,'#59616e',.3,.3,0);for(let x of [-2.6,.6])for(let d of [-1,1])k.cyl(.35,.35,.2,10,'#17181d',x,0,d*.7,{rx:Math.PI/2})},
 car:k=>{k.soft(4.6,.7,1.8,.12,'#2b3547',0,.35,0).soft(2.4,.6,1.6,.15,'#3d4a60',-.2,1.0,0).box(2.2,.4,1.64,'#10141c',-.2,1.08,0,{vary:0});for(let x of [-1.4,1.4])for(let d of [-1,1])k.cyl(.34,.34,.2,12,'#121318',x,.17,d*.85,{rx:Math.PI/2})},
 leafpaper:k=>k.box(.24,.004,.17,'#e9e3d2',0,0,0,{vary:0}),
 spade:k=>k.cyl(.03,.03,.5,7,'#c9503f',0,.1,0).box(.16,.2,.02,'#8f98a5',0,-.1,0),
 firewood:k=>{for(let i=0;i<7;i++)k.cyl(.045,.055,.8,6,['#6d5342','#7f6350'][i%2],Math.cos(i)*.1,.0+.03*i,Math.sin(i*2)*.12,{rz:1.35+.2*Math.sin(i),ry:i*.9})}
})

// ---------- the sky at ten thousand feet
const CL={sky:'#6d80ab',ground:'#232c45',amb:1.15,sunCol:'#a9bfe6',sun:1.25,dir:[-.45,.75,.5],soft:4}
worlds.air=()=>{let s=new T.Scene,k=new Kit;s.fog=new T.Fog('#141c30',26,150);s.add(sky('#060a16','#0e1628','#1b2742'));lit(s,{span:26,at:[0,0,0],...CL})
 s.add(ground({w:420,d:260,nx:110,nz:70,z:-50,h:(x,z)=>-26+9*vnoise(x*.05,z*.05)+4*vnoise(x*.16+3,z*.16),a:'#5d6b8c',b:'#38445f',mix:(x,z,y)=>Math.max(0,Math.min(1,(y+25)/11))}));for(let i=0;i<46;i++)k.rock(5+8*rand(i),'#46536f',-190+380*rand(i+40),-22+6*rand(i+9),-120+150*rand(i+70),{s:[1.9,.5,1.2],d:1,vary:.05,rough:.12});s.add(k.mesh({cast:false}));return s}
// Under the tail: everything lit from the open stair
worlds.under=()=>{let s=worlds.air();s.fog.near=18;s.fog.far=120;return s}

// ---------- the forest where he went down, seen from high up
const hill=W3.hill=(x,z)=>7*vnoise(x*.035+4,z*.035+2)+18*sm(Math.max(0,Math.min(1,(-z-55)/80)))*vnoise(x*.02+8,z*.02)
worlds.forest=()=>{let s=new T.Scene,k=new Kit;s.fog=new T.Fog('#33446a',40,190);s.add(sky('#0a1122','#1a2744','#3d4f76'));lit(s,{span:30,at:[0,0,-20],...CL,amb:1.7,sun:1.9})
 s.add(ground({w:300,d:220,nx:70,nz:52,z:-70,h:(x,z)=>hill(x,z),a:'#48605f',b:'#33474f'}))
 let geo=new T.ConeGeometry(1,1,6),cols=['#3f6a62','#33565a','#4f7a6a'],N=2600,I=cols.map(q=>new T.InstancedMesh(geo,new T.MeshLambertMaterial({color:q,flatShading:true}),N)),n=[0,0,0],m=new T.Matrix4
 for(let i=0;i<2500;i++){let z=26-150*rand(i+9)**1.15,x=(rand(i)-.5)*(90+Math.max(0,-z)*1.5),y=hill(x,z),h=5+5*rand(i+31);if(Math.hypot(x,z-8)<4)continue;for(let j=0;j<3;j++){let w=h*(.24-.055*j);m.makeScale(w,h*.46,w);m.setPosition(x,y+h*(.3+.25*j),z);let c=(i+j)%3;if(n[c]<N)I[c].setMatrixAt(n[c]++,m)}}
 I.forEach((q,c)=>{q.count=n[c];q.castShadow=q.receiveShadow=true;s.add(q)});return s}

// ---------- the cabin: 3 and 3, last row at z -5, the tail door behind it. Looking towards -z is looking aft.
const cabin=o=>()=>{let s=new T.Scene,k=new Kit;s.background=new T.Color('#0c0e14');s.fog=new T.Fog('#0c0e14',9,26);lit(s,{span:7,at:[0,0,-2],map:2048,...o.light})
 let wall=o.wall,R=1.8;k.box(3.6,.08,14,'#4b4650',0,-.08,0);k.box(.62,.012,14,'#6b3a3a',0,0,0)
 for(let d of [-1,1]){for(let i=0;i<14;i++){let z=-6.5+i*.98+.45;k.box(.08,1.1,.96,wall[i%2],d*1.8,0,z,{rz:0}).box(.08,.62,.96,wall[i%2],d*1.76,1.08,z,{rz:d*.16}).box(.08,.62,.96,wall[(i+1)%2],d*1.6,1.66,z,{rz:d*.62}).box(.7,.34,.94,'#d4cbb9',d*1.22,1.72,z,{vary:.02}).box(.72,.03,.96,'#8d8478',d*1.22,1.7,z)}}
 for(let i=0;i<14;i++)k.box(2.6,.07,.96,'#cfc7b7',0,2.2,-6.05+i*.98,{vary:.02});for(let d of [-1,1]){let m=new T.Mesh(new T.BoxGeometry(.1,.03,13.4),new T.MeshBasicMaterial({color:o.strip,fog:true}));m.position.set(d*.72,2.17,.1);s.add(m)}
 s.win=new T.MeshBasicMaterial({color:o.win,fog:false});for(let i=0;i<13;i++)for(let d of [-1,1]){let m=new T.Mesh(new T.PlaneGeometry(.26,.36),s.win),z=-5.05+i*.88;m.position.set(d*1.735,1.12,z);m.rotation.y=-d*Math.PI/2;s.add(m);k.box(.05,.46,.05,'#e4ddcf',d*1.74,.9,z-.16).box(.05,.46,.05,'#e4ddcf',d*1.74,.9,z+.16).box(.05,.05,.36,'#e4ddcf',d*1.74,.89,z).box(.05,.05,.36,'#e4ddcf',d*1.74,1.31,z)}
 for(let r=0;r<11;r++){let z=-5+r*.92;for(let d of [-1,1]){if(r===1&&d<0)continue;for(let j=0;j<3;j++){let x=d*(.56+.45*j),col=['#8f4a3a','#7c5a3c','#5a5f55'][(r+j)%3];k.soft(.42,.14,.44,.05,col,x,.36,z).soft(.42,.72,.12,.05,col,x,.42,z-.24,{rx:-.12}).soft(.3,.12,.04,.02,'#e6dfd0',x,1.02,z-.23,{rx:-.12});if(j<2)k.box(.05,.05,.36,'#3a3b42',x+d*.225,.58,z)}k.box(1.3,.05,.34,'#3a3b42',d*1.0,.3,z);for(let j of [.7,1.3])k.box(.05,.32,.3,'#3a3b42',d*j,0,z)}}
 // the tail bulkhead with its door
 for(let d of [-1,1])k.box(1.35,2.3,.1,wall[0],d*1.12,0,-6.3);k.box(.95,.35,.1,wall[0],0,1.95,-6.3);if(!o.open)k.box(.86,1.92,.06,'#a79e8c',0,0,-6.28).soft(.08,.2,.06,.02,'#4a4b52',.3,.9,-6.24);for(let d of [-1,1])k.box(.06,1.95,.12,'#8d8478',d*.46,0,-6.26)
 if(o.open){k.box(.05,1.9,.8,'#8d8478',-.5,0,-6.75);let b=new T.Mesh(new T.PlaneGeometry(1.0,2),new T.MeshBasicMaterial({color:'#0a1122',fog:false}));b.position.set(0,.95,-9);b.scale.setScalar(2.2);s.add(b)}
 // the curtain to first class
 for(let d of [-1,1])k.box(1.35,2.3,.08,wall[1],d*1.12,0,6.1);s.add(k.mesh());return s}
worlds.cabinday=cabin({wall:['#d9cfbb','#cfc4ae'],strip:'#fff3d4',win:'#e9f0f6',light:{sky:'#fff3dc',ground:'#8f7f78',amb:1.45,sunCol:'#ffe7c0',sun:1.15,dir:[-.25,.85,.5],soft:4}})
worlds.cabinnight=cabin({wall:['#8f8a80','#858075'],strip:'#a8936a',win:'#1a2742',light:{sky:'#c4b393',ground:'#2b2c3d',amb:.85,sunCol:'#ffdba4',sun:.55,dir:[-.15,.9,.45],soft:5}})
worlds.cabinopen=cabin({open:1,wall:['#8f8a80','#858075'],strip:'#a8936a',win:'#1a2742',light:{sky:'#a5a9b8',ground:'#22263a',amb:.8,sunCol:'#ffdba4',sun:.5,dir:[-.15,.9,.45],soft:5}})

// ---------- the airports
const field=o=>()=>{let s=new T.Scene,k=new Kit;s.fog=new T.Fog(o.fog,40,190);s.add(sky(...o.sky));lit(s,{span:26,at:[0,0,0],...CL,...o.light})
 s.add(ground({w:300,d:200,nx:46,nz:30,z:-50,h:()=>0,a:'#3a4152',b:'#2f3646'}));k.box(300,.02,.35,'#b99a3f',0,.0,7).box(300,.02,.2,'#c8ccd4',0,0,-16)
 for(let i=0;i<9;i++){let x=-80+i*20,h=4+3*rand(i);k.box(17,h,8,'#2a3040',x,0,-62)}s.add(k.mesh())
 let w=new T.InstancedMesh(new T.BoxGeometry(1.1,.8,.1),new T.MeshBasicMaterial({color:o.wins}),90),m=new T.Matrix4;for(let i=0;i<90;i++){m.identity();m.setPosition(-86+rand(i)*172,1.2+Math.floor(rand(i+3)*2)*1.6,-57.9);w.setMatrixAt(i,m)}s.add(w)
 let j=new Kit;j.at(0,0,0,0,()=>{});let g=PROPS.jetgear.make();g.position.set(0,3.35,0);s.add(g);s.jet=g;return s}
worlds.seattle=field({fog:'#1b2438',sky:['#0a1020','#1a2438','#39435a'],wins:'#ffd98f',light:{amb:1.25,sun:1.1}})
worlds.reno=field({fog:'#161c2e',sky:['#060913','#10182a','#28314a'],wins:'#d9c48f',light:{amb:.95,sun:.8}})

// ---------- the ticket counter, in the colours of 1971
worlds.counter=()=>{let s=new T.Scene,k=new Kit;s.background=new T.Color('#c9b693');s.fog=new T.Fog('#c9b693',10,40);lit(s,{span:7,at:[0,0,0],sky:'#fff0d6',ground:'#8f7560',amb:1.45,sunCol:'#ffe3b5',sun:1.4,dir:[-.4,.75,.55],soft:4})
 k.box(16,.1,12,'#8a7a6d',0,-.1,0);for(let i=0;i<13;i++)k.box(1.2,3.6,.1,i%2?'#a8683f':'#9c5f39',-7.4+i*1.24,0,-2.6,{ao:.15});k.box(16,.5,.3,'#e8dcc3',0,3.1,-2.5)
 k.box(7,1.02,.8,'#e8dcc3',.8,0,-.5,{ao:.15}).box(7.2,.08,1.0,'#5d3f2c',.8,1.02,-.5);for(let i=0;i<6;i++)k.box(.06,.9,.02,'#b3322e',-2.2+i*1.2,.06,-.09);k.box(7,.12,.03,'#b3322e',.8,.8,-.09)
 k.box(3.4,.72,.12,'#b3322e',.8,2.2,-2.42);k.soft(.5,.3,.4,.05,'#4a4f58',2.3,1.1,-.6).box(.4,.12,.05,'#cfd4da',2.3,1.28,-.38,{rx:-.3}).cyl(.04,.05,.28,8,'#c99a3f',-1.2,1.1,-.6).box(.34,.05,.24,'#f1ead8',.2,1.1,-.35)
 let t=W3.sign('TICKETS',2.6,.46,'#fff3dc');t.position.set(.8,2.57,-2.34);s.add(t);s.add(k.mesh());return s}

// ---------- the river, February 1980
worlds.river=()=>{let s=new T.Scene,k=new Kit;s.fog=new T.Fog('#bfc6c9',24,120);s.add(sky('#8a9aa8','#b4bec4','#dcdcd4'));lit(s,{span:9,at:[0,0,0],sky:'#e4ebf0',ground:'#a99c86',amb:1.55,sunCol:'#fff0d4',sun:1.7,dir:[.45,.6,.4],soft:4})
 let h=W3.beach=(x,z)=>.16*vnoise(x*.5,z*.5)+.05*vnoise(x*1.7,z*1.7)-Math.max(0,(-z-5)*.16)-.06*Math.max(0,1-Math.hypot(x-.55,(z-.9))/.42);s.add(ground({w:60,d:34,nx:120,nz:68,z:4,h,a:'#d9c6a0',b:'#c0ab84'}))
 let w=new T.Mesh(new T.PlaneGeometry(260,70),new T.MeshLambertMaterial({color:'#7f97a3'}));w.rotation.x=-Math.PI/2;w.position.set(0,-.28,-42);s.add(w);s.water=w
 for(let i=0;i<90;i++){let x=-95+190*rand(i),H=5+6*rand(i+4),z=-76-10*rand(i+8);k.cyl(0,H*.24,H,6,['#5d6f66','#546860','#6a7a6c'][i%3],x,0,z)}k.box(220,1.6,12,'#7d7c66',0,-.6,-80);for(let i=0;i<5;i++)k.rock(16+8*rand(i),'#93a2a8',-80+40*rand(i)+i*32,-6,-108,{s:[2,.8,1],d:1});for(let i=0;i<7;i++){let x=-7+rand(i)*15,z=-2.2-1.6*rand(i+3);k.cyl(.05,.09,1.6+rand(i),6,'#94836c',x,h(x,z)-.75,z,{rz:1.55,ry:rand(i)*3})}for(let i=0;i<26;i++){let x=(rand(i)-.5)*22,z=2.5-6*rand(i+7);if(Math.hypot(x-.5,z-.9)<1.3)continue;k.rock(.07+.1*rand(i+2),'#a39a8a',x,h(x,z)+.02,z,{s:[1,.6,1],d:1})}
 s.add(k.mesh());return s}
})()

// The sky over the rainforest, the four-propeller airliner, the storm and the oversized jungle floor.
// Needs ../numbers-3d/world.js, ../wizard/kit.js and ../cooper/worlds.js (for the cabin). 1 unit is a metre.
;(()=>{const {worlds,Kit,T,rand,sky,lights}=W3
const lit=(s,o)=>{lights(s,o);s.level=(a=1,b=1)=>{s.hemi.intensity=o.amb*a;s.sun.intensity=o.sun*b};for(let n of ['lamp','lamp2']){s[n]=new T.PointLight('#ffd9a0',0,n==='lamp'?16:30,1.2);s[n].layers.enableAll();s.add(s[n])}}
const hash=(x,z)=>rand(x*57.31+z*131.7),sm=t=>t*t*(3-2*t),cl=x=>Math.max(0,Math.min(1,x))
const vnoise=(x,z)=>{let i=Math.floor(x),j=Math.floor(z),u=sm(x-i),v=sm(z-j),m=(a,b,k)=>a+(b-a)*k;return m(m(hash(i,j),hash(i+1,j),u),m(hash(i,j+1),hash(i+1,j+1),u),v)}
W3.vnoise=vnoise
function ground(o){let g=new T.PlaneGeometry(o.w,o.d,o.nx,o.nz).rotateX(-Math.PI/2).toNonIndexed(),p=g.attributes.position,n=p.count,col=new Float32Array(n*3),A=new T.Color(o.a),B=new T.Color(o.b),q=new T.Color
 for(let i=0;i<n;i++){let x=p.getX(i)+(o.x||0),z=p.getZ(i)+(o.z||0);p.setXYZ(i,x,o.h(x,z),z)}
 for(let i=0;i<n;i+=3){q.copy(B).lerp(A,o.mix?o.mix(p.getX(i),p.getZ(i),p.getY(i)):rand(i));q.multiplyScalar(.9+.2*rand(i+5));for(let j=0;j<3;j++)col.set([q.r,q.g,q.b],(i+j)*3)}
 g.computeVertexNormals();g.setAttribute('color',new T.BufferAttribute(col,3));let m=new T.Mesh(g,new T.MeshLambertMaterial({vertexColors:true,flatShading:true}));m.receiveShadow=true;return m}

// ---------- the airliner: straight wings, four big propellers, nose towards -x
const WHITE='#e6e8ea',RED='#a8443a',METAL='#aab1ba',DARK='#23272f',NA=22
const PROF=[[-16.2,.1,-.42],[-15.8,.55,-.36],[-15,1.0,-.24],[-13.8,1.42,-.1],[-12.2,1.68,0],[-6,1.72,0],[0,1.72,0],[5,1.72,0],[8,1.6,.08],[10.5,1.3,.32],[13,.88,.66],[15,.45,.95],[16,.16,1.05]]
const prof=x=>{for(let i=1;i<PROF.length;i++){let a=PROF[i-1],b=PROF[i];if(x<=b[0]){let k=(x-a[0])/(b[0]-a[0]);return [a[1]+(b[1]-a[1])*k,a[2]+(b[2]-a[2])*k]}}return [.16,1.05]}
function hull(k,x0,x1){let bands={};for(let x=x0;x<x1-.01;x+=.8){let e=Math.min(x1,x+.8),[ra,ya]=prof(x),[rb,yb]=prof(e);for(let j=0;j<NA;j++){let t0=j/NA*6.2832,t1=(j+1)/NA*6.2832,cy=Math.cos((t0+t1)/2),col=cy>.42?WHITE:cy>.02?RED:cy>-.2?WHITE:METAL,P=(x,r,y,t)=>[x,y+Math.cos(t)*r,Math.sin(t)*r],v=[P(x,ra,ya,t0),P(x,ra,ya,t1),P(e,rb,yb,t1),P(e,rb,yb,t0)];(bands[col]||(bands[col]=[])).push(...v[0],...v[1],...v[2],...v[0],...v[2],...v[3])}}
 for(let c in bands){let g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(bands[c],3));k.add(g,c,0,0,0,{vary:.03})}}
function slab(k,pts,th,col,y=()=>0){let g=new T.ExtrudeGeometry(new T.Shape(pts.map(p=>new T.Vector2(...p))),{depth:th,bevelEnabled:false});g.rotateX(Math.PI/2);let p=g.attributes.position;for(let i=0;i<p.count;i++)p.setY(i,p.getY(i)+y(p.getX(i),p.getZ(i)));k.add(g,col,0,0,0,{vary:.03})}
const wing=(k,d)=>{slab(k,[[-3.4,d*1.2],[1.6,d*1.2],[.5,d*15],[-1.9,d*15]],.3,METAL,(x,z)=>-.75+.045*Math.abs(z));for(let z of [4.6,9.4]){let y=-.62+.045*z;k.cyl(.5,.62,4.4,12,WHITE,-4.6+.12*z,y-2.2,d*z,{rz:Math.PI/2}).cyl(.24,.5,.5,12,RED,-6.95+.12*z,y-.25,d*z,{rz:Math.PI/2}).box(1.6,.42,.2,DARK,-1.6,y-.72,d*z,{vary:0})}}
const front=k=>{hull(k,-16.2,1.6);for(let d of [-1,1]){k.box(.09,.5,.72,DARK,-14.75,.4,d*.4,{rz:-.72,ry:d*.25,vary:0}).box(.8,.42,.09,DARK,-14.1,.42,d*1.02,{ry:d*.34,rx:-d*.45,vary:0})}}
const back=k=>{hull(k,1.6,16);let g=new T.ExtrudeGeometry(new T.Shape([[10.2,1.4],[13.6,6.8],[16,6.8],[16.4,1.1]].map(p=>new T.Vector2(...p))),{depth:.3,bevelEnabled:false});k.add(g,RED,0,0,-.15,{vary:.03});for(let d of [-1,1])slab(k,[[12.4,d*.3],[15.8,d*.3],[15.9,d*5.6],[14.1,d*5.6]],.16,WHITE,()=>1.25)}
const wins=(a,b)=>{let P=[];for(let x=a;x<b;x+=.92)for(let d of [-1,1])P.push([x,.42,d*1.68]);let I=new T.InstancedMesh(new T.BoxGeometry(.36,.44,.06),new T.MeshBasicMaterial({color:'#2b3442'}),P.length),m=new T.Matrix4;P.forEach((p,i)=>{m.makeRotationX(-Math.sign(p[2])*.24);m.setPosition(...p);I.setMatrixAt(i,m)});return I}
W3.PROPS_AT=[4.6,9.4].flatMap(z=>[-1,1].map(d=>[-7.35+.12*z,-.62+.045*z,d*z]))
const torn=(k,x,s)=>{let [r,y]=prof(x);for(let i=0;i<20;i++){let a=i/20*6.283;k.box(.5+.7*rand(i+x),.05,.42,i%3?METAL:'#6b6f77',x+s*.25,y+Math.cos(a)*r*.98,Math.sin(a)*r*.98,{rx:a,rz:(rand(i)-.5)*.6})}k.cyl(r*.96,r*.96,.1,16,'#17181d',x-s*.35,y-.05,0,{rz:Math.PI/2,vary:0});for(let i=0;i<5;i++)k.box(.3,.5,.4,['#8f4a3a','#5a5f55'][i%2],x+s*.05,-.7,-1+i*.5)}
const grp=(...f)=>{let g=new T.Group;for(let q of f)g.add(q);return g},km=f=>{let k=new Kit;f(k);return k.mesh()}
Object.assign(PROPS,{
 liner:{make:()=>grp(km(k=>{front(k);back(k);wing(k,1);wing(k,-1)}),wins(-11.6,9))},
 linerA:{make:()=>grp(km(k=>{front(k);wing(k,1);torn(k,1.6,1)}),wins(-11.6,1))},
 linerB:{make:()=>grp(km(k=>{back(k);torn(k,1.6,-1)}),wins(2.4,9))},
 linerW:k=>wing(k,-1),
 disc:{make(){let p=basic(new T.CircleGeometry(2.0,28),'#dfe6ee',{transparent:true,opacity:.2,side:T.DoubleSide,depthWrite:false});p.rotation.y=Math.PI/2;let b=km(k=>{for(let i=0;i<2;i++)k.box(.06,3.9,.17,'#3a3f49',0,-1.95,0,{rx:i*1.571})});b.material.transparent=true;b.material.opacity=.42;b.castShadow=false;return grp(p,b)}},
 scrap:k=>k.box(1.3,.05,.8,METAL,0,0,0,{rz:.2}).box(.5,.05,.9,WHITE,.7,.1,0,{rz:-.4}),
 gift:k=>k.box(.34,.22,.26,'#b3372f',0,-.11,0).box(.06,.226,.266,'#f0dfae',0,-.113,0).box(.346,.226,.05,'#f0dfae',0,-.113,0).box(.16,.05,.1,'#f0dfae',0,.11,0),
 gift2:k=>k.box(.26,.26,.26,'#3f6d55',0,-.13,0).box(.05,.266,.266,'#e9c45a',0,-.133,0).box(.266,.266,.05,'#e9c45a',0,-.133,0).box(.14,.05,.1,'#e9c45a',0,.13,0),
 gift3:k=>k.box(.42,.12,.3,'#3c5f93',0,-.06,0).box(.05,.126,.306,'#efe6d6',.06,-.063,0),
 case:k=>k.soft(.55,.38,.2,.04,'#6b4a34',0,-.19,0).box(.14,.05,.05,'#3a2a20',0,.19,0),
 macaw:{make(){let g=grp(km(k=>k.rock(.5,'#c9342c',0,0,0,{s:[.55,.5,1.5],d:2,rough:.03}).rock(.32,'#d8433a',0,.14,-.75,{d:2,rough:.03}).rock(.13,'#2a2226',0,.06,-1.05,{s:[.8,1,1.2]}).box(.3,.05,1.9,'#c9342c',0,-.02,1.5).box(.16,.04,1.2,'#3c6fc0',0,.03,1.7)));g.w=[-1,1].map(d=>{let w=km(k=>{for(let [x,L,c] of [[.45,1.1,'#d8433a'],[.95,1.1,'#e9b93a'],[1.5,1.05,'#3c6fc0'],[2.0,.8,'#2f56a0']])k.box(.6,.05,L,c,d*x,0,.05+.09*x)});g.add(w);return w});return g}},
})

// ---------- the roof of the jungle from the air. Every crown is a faceted ball, light on top; a few giants stand far above the rest.
const river=W3.river=z=>26*Math.sin(z*.021+.6)+13*Math.sin(z*.047)+4
const canopy=o=>()=>{let s=new T.Scene;s.fog=new T.Fog(o.fog,o.near,o.far);s.add(sky(...o.sky));lit(s,{span:26,at:[0,0,0],soft:4,...o.light})
 s.add(ground({w:460,d:460,nx:40,nz:40,z:-90,h:()=>-3,a:o.cols[0],b:'#12261c'}))
 let g=new T.IcosahedronGeometry(1,1).toNonIndexed(),p=g.attributes.position,a=[];for(let i=0;i<p.count;i++){let x=p.getX(i),y=p.getY(i),z=p.getZ(i),k=1+.26*(rand(Math.round((x*13+y*17+z*19)*40))-.5);p.setXYZ(i,x*k,y*k,z*k)}
 for(let i=0;i<p.count;i+=3){let v=.88+.24*rand(i);for(let j=0;j<3;j++){let h=cl(p.getY(i+j)*.5+.55);a.push(...[0,1,2].map(()=>v*(.32+.78*h)))}}g.computeVertexNormals();g.setAttribute('color',new T.Float32BufferAttribute(a,3))
 let N=3000,I=new T.InstancedMesh(g,new T.MeshLambertMaterial({vertexColors:true,flatShading:true}),N+900),m=new T.Matrix4,n=0,C=new T.Color,put_=(x,y,z,r,h,c,v)=>{m.makeRotationY(n);m.scale(new T.Vector3(r,h,r));m.setPosition(x,y,z);I.setMatrixAt(n,m);I.setColorAt(n++,C.set(c).multiplyScalar(v))}
 for(let i=0;i<N;i++){let z=95-300*Math.sqrt(rand(i+9))*rand(i*3+1)**.35,x=(rand(i)-.5)*(170+Math.max(0,60-z)*1.1);if(Math.abs(x-river(z))<9.5)continue;let r=3.4+3.6*rand(i+31);put_(x,.5+5*vnoise(x*.05,z*.05)+2*rand(i+7),z,r,r*.8,rand(i+77)>.965?o.bloom[i%3]:o.cols[i%o.cols.length],.75+.5*rand(i+50))}
 let k=new Kit;for(let i=0;i<62;i++){let z=70-230*rand(i+400),x=(rand(i+500)-.5)*230;if(Math.abs(x-river(z))<15)continue;let h=17+16*rand(i+600),r=7+5*rand(i+700),c=o.cols[(i+1)%o.cols.length];k.cyl(.7,1.3,h,7,o.bark,x,-2,z);for(let j=0;j<8;j++){let q=j/7*6.28,R=j===7?0:r*.62;put_(x+Math.cos(q)*R,h-1.5+(j===7?1.4:rand(i+j)),z+Math.sin(q)*R,r*.56,r*.26,i%9===0?o.bloom[1]:c,.95+.3*rand(i+j*3))}}
 I.count=n;s.add(I);let km=k.mesh({cast:false});s.add(km)
 let V=[],F=[];for(let i=0;i<=120;i++){let z=130-i*3;V.push(river(z)-8,-.5,z,river(z)+8,-.5,z);if(i)F.push(i*2-2,i*2-1,i*2,i*2-1,i*2+1,i*2)}let w=new T.BufferGeometry;w.setAttribute('position',new T.Float32BufferAttribute(V,3));w.setIndex(F);let W=s.water=new T.Mesh(w,new T.MeshBasicMaterial({color:o.water,side:T.DoubleSide}));s.add(W)
 let mk=new Kit;for(let i=0;i<(o.clouds??14);i++){let x=-150+300*rand(i+40),y=o.cy+10*rand(i+9),z=-190+190*rand(i+70);for(let j=0;j<4;j++)mk.rock(6+6*rand(i+j),o.cloud,x+j*7-10,y+3*rand(j+i),z+4*rand(i*j),{s:[1.5,.6,1],d:1,vary:.03,rough:.14})}if(o.clouds!==0)s.add(s.cloud=mk.mesh({cast:false}));return s}
const GREENS=['#4f9a4a','#3b8447','#6cae4d','#2f7350','#86b84f']
worlds.canopy=canopy({fog:'#cfe0d8',near:70,far:270,sky:['#3f8fd0','#9fd0ea','#e8efdc'],cols:GREENS,bloom:['#e0b040','#d86a8a','#e8823a'],bark:'#8a7358',water:'#c9e3ea',cloud:'#ffffff',cy:42,light:{sky:'#e4f2ff',ground:'#5f8a5a',amb:1.9,sunCol:'#fff0c8',sun:2.3,dir:[-.5,.7,.45]}})
worlds.stormtop=canopy({fog:'#3c4b56',near:34,far:200,sky:['#3c4c5e','#4b5b69','#63747b'],cols:['#3f7a4c','#2f6848','#4f8a4c','#265a49','#5f9350'],bloom:['#9a7a34','#8a4a62','#96603a'],bark:'#5a4c40',water:'#8fb0b8',cloud:'#5b6874',cy:70,clouds:0,light:{sky:'#b9cbd8',ground:'#2e4a3e',amb:1.55,sunCol:'#d6e4ea',sun:1.3,dir:[-.4,.8,.4]}})

// ---------- inside the storm: walls of lumpy cloud on every side
const cloudy=o=>()=>{let s=new T.Scene,k=new Kit;s.fog=new T.Fog(o.fog,o.near,o.far);s.add(sky(...o.sky));lit(s,{span:26,at:[0,0,0],soft:4,...o.light})
 for(let i=0;i<150;i++){let a=rand(i+3),z=-34-85*rand(i+9),x=-170+340*a,y=-52+92*rand(i+21);if(o.gap&&Math.hypot(x*.5,y)<16&&z>-60)continue;k.rock(9+12*rand(i),o.cloud[i%3],x,y,z,{s:[1.5,.9,1],d:2,vary:.03,rough:.09,ao:.3})}
 if(o.front!==0)for(let i=0;i<40;i++)k.rock(10+9*rand(i),o.cloud[i%3],-150+300*rand(i+60),-34-8*rand(i),-30+60*rand(i+5),{s:[1.7,.6,1.2],d:2,vary:.03,rough:.09,ao:.3})
 s.add(k.mesh({cast:false}));for(let i=0;i<(o.puffs??95);i++){let m=new T.Sprite(new T.SpriteMaterial({map:W3.halo,color:o.cloud[i%3],transparent:true,opacity:o.po||.5,depthWrite:false}));m.position.set(-120+240*rand(i+90),-46+88*rand(i+130),(o.pz||-24)-44*rand(i+170));if(o.gap&&Math.hypot(m.position.x*.5,m.position.y)<14)continue;m.scale.set(38+30*rand(i),24+16*rand(i+2),1);s.add(m)}return s}
worlds.storm=cloudy({fog:'#2a3444',near:30,far:150,sky:['#10151e','#232c3a','#3c4756'],cloud:['#5b677a','#4a5568','#6c788a'],light:{sky:'#9fb0c8',ground:'#232c3c',amb:1.35,sunCol:'#c9d6ea',sun:1.25,dir:[-.45,.75,.5]}})
worlds.wall=cloudy({front:0,puffs:200,po:.8,pz:-16,fog:'#6d7986',near:40,far:150,sky:['#47637f','#9db0bd','#d9d2bd'],cloud:['#5a6473','#4a5462','#6a7584'],light:{sky:'#cfdbe6',ground:'#3a4350',amb:1.3,sunCol:'#ffe2b0',sun:1.7,dir:[.6,.5,.6]}})

// ---------- the jungle floor. Trunks as wide as houses, buttress roots, ferns taller than a person, vines and glowing shelves of fungus.
const leafG=(L,W,bend)=>{let g=new T.PlaneGeometry(W,L,2,5).translate(0,L/2,0),p=g.attributes.position;for(let i=0;i<p.count;i++){let v=p.getY(i)/L,x=p.getX(i);p.setXYZ(i,x*Math.sin(Math.PI*Math.min(.96,.12+.88*v))*(1.05),p.getY(i)*(1-.2*bend*v),bend*L*v*v*.75-Math.abs(x)*.35)}return g}
W3.fern=(k,x,y,z,h,col,seed,n=9)=>{for(let i=0;i<n;i++){let a=i/n*6.283+rand(seed+i),l=h*(.8+.4*rand(seed+i*3));k.add(leafG(l,l*.26,.9),new T.Color(col).multiplyScalar(.75+.5*rand(seed+i*7)),x,y,z,{ry:a,vary:.12})}}
W3.giant=(k,x,z,r,h,bark,seed)=>{let n=11;for(let i=0;i<6;i++)k.cyl(r*(.86-.05*i),r*(.9-.05*i),h/6+.1,n,new T.Color(bark).multiplyScalar(.85+.25*rand(seed+i)),x,h/6*i,z,{ry:i*.2,vary:.14})
 for(let i=0;i<7;i++){let a=i/7*6.283+rand(seed+i)*.5,L=r*(1.5+.9*rand(seed+i+3)),H=r*(1.5+.9*rand(seed+i+5)),g=new T.ExtrudeGeometry(new T.Shape([[0,0],[r*.7+L,0],[r*.8+L*.45,H*.2],[r*.85,H]].map(p=>new T.Vector2(...p))),{depth:r*.2,bevelEnabled:false});g.translate(0,0,-r*.1);k.add(g,new T.Color(bark).multiplyScalar(.95),x,-.1,z,{ry:a,vary:.12,ao:.3})}}
const vine=(k,x0,y0,z0,x1,y1,z1,sag,r,col)=>{let P=[];for(let i=0;i<=8;i++){let q=i/8;P.push(new T.Vector3(x0+(x1-x0)*q,y0+(y1-y0)*q-sag*4*q*(1-q),z0+(z1-z0)*q))}k.add(new T.TubeGeometry(new T.CatmullRomCurve3(P),14,r,5),col,0,0,0,{vary:.12})}
W3.floorH=(x,z)=>.35*vnoise(x*.35+3,z*.35)+.1*vnoise(x*1.4,z*1.4)-.2
const deep=o=>()=>{let s=new T.Scene,k=new Kit;s.fog=new T.Fog(o.fog,o.near,o.far);s.background=new T.Color(o.fog);lit(s,{span:14,at:[0,0,-2],soft:3,...o.light})
 s.add(ground({w:110,d:90,nx:90,nz:74,z:-26,h:o.brook?(x,z)=>W3.floorH(x,z)-.6*Math.exp(-(((x-W3.brookX(z))/1.5)**2)):W3.floorH,a:o.soil[0],b:o.soil[1]}))
 for(let [x,z,r,i] of [[-7.5,-7,2.3,1],[8.5,-10,2.8,2],[1.5,-19,3.2,3],[-15,-17,3,4],[17,-21,3.4,5],[-6,-30,3.4,6],[11,-34,3.8,7],[-24,-29,3.6,8],[27,-34,3.4,9],[-13,4,2.2,10],[14,2,2.4,11]]){if(o.brook&&i===3)continue;W3.giant(k,x,z,r,46,o.bark[i%3],i*13);for(let j=0;j<7;j++){let a=rand(i*7+j)*6.28,y=1+9*rand(i+j*5);k.cyl(.5+.3*rand(j),.16,.13,7,o.fungus[j%3],x+Math.cos(a)*r*.95,y,z+Math.sin(a)*r*.95,{vary:.05})}}
 for(let i=0;i<95;i++){let x=(rand(i+20)-.5)*46,z=6-38*rand(i+60);if(Math.abs(x)<2.7&&(z>-6||o.brook))continue;if(z>2.5&&Math.abs(x)<7)continue;W3.fern(k,x,W3.floorH(x,z)-.1,z,1+2.6*rand(i+5)**2,o.leaf[i%4],i*11,8)}
 for(let i=0;i<30;i++){let x=(rand(i+220)-.5)*40,z=-4-26*rand(i+260),y=9+10*rand(i+3);vine(k,x,y+3,z,x+8*(rand(i+9)-.5),y-1,z-3*rand(i),3+4*rand(i+2),.05+.07*rand(i),o.vine);if(i%3===0)vine(k,x+1,y+6,z,x+1.4,.8,z+.3,0,.05,o.vine)}
 for(let i=0;i<60;i++){let x=(rand(i+320)-.5)*56,z=2-40*rand(i+360),y=8+12*rand(i+333);W3.fern(k,x,y,z,2+2.4*rand(i),o.leaf[i%4],i*17,6)}
 for(let i=0;i<34;i++){let x=(rand(i+120)-.5)*18,z=2-12*rand(i+160);if(Math.abs(x)<1.6)continue;k.rock(.12+.35*rand(i)**2,o.soil[i%2],x,W3.floorH(x,z),z,{s:[1.2,.6,1]})}
 s.add(k.mesh());return s}
const DEEP={soil:['#5a4a34','#3f4a2c'],bark:['#6e5b48','#5c5346','#786450'],leaf:['#4f9a46','#3a8248','#74b04a','#2f7350'],fungus:['#e08a3c','#e6c76a','#d8604a'],vine:'#5f6d3a'}
worlds.deep=deep({...DEEP,fog:'#8fb596',near:9,far:52,light:{sky:'#e2f4dc',ground:'#5a6b40',amb:1.5,sunCol:'#fff2c0',sun:2.0,dir:[-.35,.85,.35]}})
worlds.deepnight=deep({...DEEP,fungus:['#5fe0d0','#62b8ff','#8cf0a0'],fog:'#0f2226',near:6,far:36,light:{sky:'#7fa8c0',ground:'#1a2c28',amb:.8,sunCol:'#a9c8e6',sun:.8,dir:[-.4,.8,.4]}})
worlds.swamp=()=>{let s=worlds.deepnight(),w=new T.Mesh(new T.PlaneGeometry(120,90),new T.MeshLambertMaterial({color:'#24484a',transparent:true,opacity:.93}));w.rotation.x=-Math.PI/2;w.position.set(0,.42,-20);s.add(w);s.fog.color.set('#1a3438');s.background.set('#1a3438');s.fog.far=44;return s}
// ---------- the same jungle floor with a stream running through it
W3.brookX=z=>.9*Math.sin(z*.22)
worlds.brook=()=>{let s=deep({...DEEP,brook:1,fog:'#9dc3a4',near:9,far:46,light:{sky:'#e2f4dc',ground:'#5a6b40',amb:1.5,sunCol:'#fff2c0',sun:2.1,dir:[-.35,.85,.35]}})()
 let V=[],F=[];for(let i=0;i<=60;i++){let z=8-i*.75,x=W3.brookX(z),w=1.45+.25*Math.sin(z*1.3);V.push(x-w,.02,z,x+w,.02,z);if(i)F.push(i*2-2,i*2-1,i*2,i*2-1,i*2+1,i*2)}let g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(V,3));g.setIndex(F);g.computeVertexNormals();s.add(new T.Mesh(g,new T.MeshLambertMaterial({color:'#7fc0bd',transparent:true,opacity:.86,side:T.DoubleSide})));return s}
// Falling or running water: a scrolling streaked texture
W3.flow=(w,h,o={})=>{let m=document.createElement('canvas');m.width=256;m.height=256;let g=m.getContext('2d');g.fillStyle=o.base||'#a9d3e4';g.fillRect(0,0,256,256);for(let i=0;i<150;i++){let x=256*rand(i+2),y=256*rand(i+40),l=30+110*rand(i+80);g.fillStyle=['#ffffff','#dff2f8','#7fb6cf'][i%3];g.globalAlpha=.25+.5*rand(i+5);for(let k of [0,-256])g.fillRect(x,y+k,2+6*rand(i+9),l)}let t=new T.CanvasTexture(m);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(o.rx||w/8,o.ry||h/16);let q=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:t,transparent:!!o.op,opacity:o.op||1,side:T.DoubleSide,color:o.col||'#ffffff'}));q.tex=t;return q}
// ---------- under water
worlds.under=()=>{let s=new T.Scene,k=new Kit;s.fog=new T.Fog('#17595a',3,22);s.background=new T.Color('#17595a');lit(s,{span:10,at:[0,1,-1],soft:4,sky:'#a8e8dc',ground:'#12383a',amb:1.35,sunCol:'#d8fff0',sun:1.5,dir:[-.2,.95,.25]})
 s.add(ground({w:60,d:50,nx:44,nz:36,z:-12,h:(x,z)=>.7*vnoise(x*.4,z*.4)-2.2,a:'#4a5a3c',b:'#2c4136'}));for(let i=0;i<13;i++){let x=(rand(i+3)-.5)*26,z=-4-12*rand(i+13);if(Math.abs(x)<2.4)x+=5;k.cyl(.3+.5*rand(i),.5+.6*rand(i),14,8,'#4a4438',x,-3,z,{rz:.25*(rand(i+5)-.5),vary:.15})}
 for(let i=0;i<46;i++){let x=(rand(i+53)-.5)*24,z=1.5-14*rand(i+63);if(Math.abs(x)<1.6&&z>-3)continue;W3.fern(k,x,-2,z,.8+1.8*rand(i),['#2f7a5a','#3f8a52','#246a58'][i%3],i*7,6)}
 for(let i=0;i<20;i++)k.rock(.2+.5*rand(i),'#46524a',(rand(i+83)-.5)*16,-1.9,-9*rand(i+93),{s:[1.3,.7,1]});s.add(k.mesh());return s}
// ---------- things that stand on the canopy: the tallest tree, the nest, the great waterfall
const falls=()=>{let g=new T.Group,k=new Kit,C=['#6d6a5e','#7b7666','#5c5c54'];for(let i=0;i<190;i++){let x=-120+240*rand(i+7),y=2+50*rand(i+17);if(Math.abs(x)<8&&y>0)continue;k.rock(6+5*rand(i+27),C[i%3],x,y,-4+3*rand(i+3),{s:[1,1.4,.8],d:1,vary:.12,rough:.25})}
 k.box(240,54,30,'#605f56',0,-3,-22,{vary:.1});for(let d of [-1,1])k.box(110,3,40,'#5f6a48',d*64,51,-24);for(let i=0;i<120;i++){let x=-115+230*rand(i+207);if(Math.abs(x)<13)continue;k.rock(4+3.5*rand(i),GREENS[i%5],x,54+2*rand(i+2),-3-36*rand(i+217),{s:[1,.8,1],vary:.12,ao:.3})}
 for(let i=0;i<70;i++){let x=-110+220*rand(i+307);if(Math.abs(x)<11)continue;k.rock(1.5+2*rand(i),GREENS[i%5],x,6+44*rand(i+317),2.5,{s:[1,1.6,.6],vary:.1})}g.add(k.mesh({cast:false}))
 let w=W3.flow(16,56,{rx:2,ry:1.4});w.position.set(0,25,2.2);g.add(w);let top=W3.flow(18,44,{rx:2,ry:1.6,base:'#6fb0c0'});top.rotation.x=-Math.PI/2;top.position.set(0,53.2,-19.8);g.add(top);g.w=[w.tex,top.tex];return g}
Object.assign(PROPS,{falls:{make:falls},
 crown:k=>{k.cyl(.8,1.6,44,9,'#7a6550',0,-44,0,{vary:.12});for(let i=0;i<60;i++){let a=i*2.4,r=1.2+6.5*Math.sqrt(i/60);k.rock(1.3+1.1*rand(i),GREENS[i%5],Math.cos(a)*r,-1.35+.6*rand(i+9)-r*.16,Math.sin(a)*r,{s:[1.2,.55,1.2],d:2,vary:.12,rough:.16,ao:.35})}for(let i=0;i<26;i++){let a=i*2.4+1,r=2+5*rand(i+53);W3.fern(k,Math.cos(a)*r,-1.3-r*.1,Math.sin(a)*r,.7+.7*rand(i),GREENS[i%5],i*5,5)}},
 bough:k=>{k.cyl(.17,.34,9,8,'#7a6550',-3,-4.5,0,{rz:Math.PI/2,vary:.14});for(let i=0;i<9;i++)W3.fern(k,-7+i*.95,.05,-.2,.7+.5*rand(i),GREENS[i%5],i*3,5)},
 vinel:k=>{for(let i=0;i<10;i++)k.cyl(.045,.045,.92,6,i%2?'#5f6d3a':'#6f7d44',.05*Math.sin(i*1.7),-.9*(i+1),.0,{vary:.1});for(let i=0;i<7;i++)W3.fern(k,0,-1-i*1.1,0,.4,GREENS[i%5],i,4)},
 nest:k=>{for(let i=0;i<150;i++){let a=i*2.4,r=1.35+.35*rand(i+3),y=-.4+.95*rand(i+7);k.cyl(.04,.05,1.5,5,['#6b543c','#8a7050','#54432f'][i%3],Math.cos(a)*r,y-.75,Math.sin(a)*r,{rz:1.45+.3*rand(i),ry:-a+1.57+.6*(rand(i+4)-.5)})}k.cyl(1.3,1.0,.3,12,'#54432f',0,-.35,0);for(let i=0;i<8;i++)k.box(.5,.03,.12,'#d9d4c8',Math.cos(i*2)*.7,0,Math.sin(i*2)*.7,{ry:i})},
 fallen:k=>{k.cyl(.95,1.1,13,11,'#6a5642',0,-6.5,0,{rz:Math.PI/2,vary:.16});for(let i=0;i<14;i++)k.box(.9+rand(i),.07,.12,'#55442f',-5+i*.78,.2+.6*rand(i+3),.9,{rz:.1,rx:.4});for(let i=0;i<12;i++)W3.fern(k,-5.5+i,.8,-.2,.6+.6*rand(i),GREENS[i%5],i*9,5)},
 shroom:k=>{k.cyl(.22,.34,2.6,9,'#e8dcc0',0,0,0,{ao:.3});k.rock(1.35,'#d8604a',0,2.55,0,{s:[1,.5,1],d:2,rough:.06});for(let i=0;i<9;i++)k.rock(.17,'#f6ecd2',Math.cos(i*2.4)*(.4+.07*i),2.98-.03*i,Math.sin(i*2.4)*(.4+.07*i),{s:[1,.5,1]});k.cyl(1.2,.3,.25,14,'#efe2c4',0,2.3,0)},
 raft:k=>{for(let i=-1;i<2;i++)k.cyl(.23,.25,4.2,9,['#8a6c4a','#7a5f42','#95774f'][i+1],i*.5,-2.1,0,{rx:Math.PI/2,vary:.12});for(let z of [-1.3,1.2])for(let j=0;j<3;j++)k.box(1.62,.07,.09,'#6f7d3c',0,.2,z+j*.12,{rz:.02})},
 raftA:k=>{k.cyl(.23,.25,2.4,9,'#8a6c4a',-.25,-1.2,0,{rx:Math.PI/2}).cyl(.23,.25,2.9,9,'#95774f',.25,-1.4,0,{rx:Math.PI/2}).box(1.1,.07,.09,'#6f7d3c',0,.2,.4)},
 logbit:k=>k.cyl(.22,.24,1.7,9,'#7a5f42',0,-.85,0,{vary:.14}).cyl(.18,.18,1.74,9,'#c9a87a',0,-.87,0),
 dolphin:k=>k.rock(.5,'#e59aa6',0,0,0,{s:[.62,.66,1.9],d:2,rough:.05,ao:.2}).rock(.16,'#efb0b8',0,-.05,-1.1,{s:[.55,.5,2.1],d:1,rough:.04}).rock(.2,'#d8848f',0,.35,.2,{s:[.3,.7,1.3]}).box(.9,.05,.3,'#d8848f',0,0,1.05).box(.95,.05,.3,'#d8848f',0,-.12,-.25),
 caimanlog:{make(){let k=new Kit;k.rock(1,'#2f3a2a',0,-.1,2.6,{s:[.75,.32,3.1],d:2,rough:.12,vary:.2});k.rock(.6,'#36432f',0,-.06,-.9,{s:[.85,.34,1.9],d:2,rough:.1,vary:.2});for(let i=0;i<9;i++)for(let d of [-1,1])k.box(.1,.16,.26,'#28321f',d*.25,.12,.6+i*.5,{rx:-.4});for(let d of [-1,1])k.rock(.2,'#36432f',d*.33,.16,-.45,{d:1,rough:.1});let g=grp(k.mesh());g.e=[-1,1].map(d=>{let m=new T.Mesh(new T.SphereGeometry(.12,12,8),new T.MeshBasicMaterial({color:'#ffd23c'}));m.position.set(d*.33,.22,-.57);g.add(m);let q=new T.Mesh(new T.SphereGeometry(.05,8,8),new T.MeshBasicMaterial({color:'#0c0a10'}));q.scale.set(.5,1.6,.6);q.position.set(d*.33,.22,-.67);g.add(q);return [m,q]}).flat();return g}},
 boat:k=>{let pl=(d)=>{for(let i=0;i<4;i++)k.box(4.6-.25*Math.abs(i-2),.17,.07,['#4f7f8a','#46727d','#5a8d96','#e6d9b8'][i],0,.08+i*.16,d*(.48+.07*i),{rx:d*.3})};pl(1);pl(-1);k.box(4.3,.08,1.0,'#7a5f42',0,.05,0);for(let e of [-1,1])k.box(.1,.7,1.2-.4*(e>0),'#3f6872',e*2.25,.06,0,{rz:-e*.25});for(let x of [-1.1,.3,1.5])k.box(.3,.06,1.15,'#a58a62',x,.5,0)},
 paddle:k=>k.cyl(.03,.03,1.3,7,'#a58a62',0,0,0).box(.22,.5,.04,'#a58a62',0,-.45,0),
 hut:k=>{let W='#8b6b48',W2='#73573a';for(let x of [-2.1,2.1])for(let z of [-1.7,1.7])k.cyl(.13,.16,4.4,7,W2,x,0,z);k.box(5,.16,4.2,W2,0,1.2,0);for(let i=0;i<11;i++){let x=-2.2+i*.44;k.box(.42,2.0,.09,i%2?W:'#957450',x,1.35,-1.75);if(Math.abs(x)>.6)k.box(.42,2.0,.09,i%2?W:'#957450',x,1.35,1.45)}for(let i=0;i<8;i++)for(let d of [-1,1])k.box(.09,2.0,.42,i%2?W:'#957450',d*2.25,1.35,-1.6+i*.43);k.box(1.2,.16,.1,W2,0,3.2,1.46);k.box(1.1,1.9,.05,'#1a1614',0,1.35,1.3,{vary:0});for(let i=0;i<5;i++)k.box(1.2,.08,.34,W2,0,.2+.24*i,3.1-.3*i);
  for(let d of [-1,1])for(let r=0;r<6;r++)for(let i=0;i<13;i++)k.box(.52,.1,.85,['#b79a58','#a4874a','#c7ac6a'][(i+r)%3],-3+i*.5,3.25+.3*r,d*(2.45-.45*r)+.05*rand(i+r),{rx:d*.62,vary:.12});k.box(6.3,.2,.4,'#94783f',0,5.1,0)},
 door:k=>{for(let i=0;i<4;i++)k.box(.27,1.95,.07,i%2?'#8b6b48':'#957450',-.42+i*.28,0,0);k.box(1.1,.14,.05,'#5f472e',0,.35,.05).box(1.1,.14,.05,'#5f472e',0,1.45,.05)},
 plank:k=>k.box(.24,.95,.06,'#957450',0,-.47,0),
})
// ---------- in the cave behind the falls
worlds.cave=()=>{let s=new T.Scene,k=new Kit;s.fog=new T.Fog('#0c2230',5,26);s.background=new T.Color('#0c2230');lit(s,{span:9,at:[0,1,-1],soft:4,sky:'#8fd0ee',ground:'#2f5a70',amb:2.3,sunCol:'#a8e0ff',sun:1.1,dir:[.1,.6,-.8]})
 s.add(ground({w:40,d:36,nx:44,nz:36,z:-6,h:(x,z)=>.3*vnoise(x*.7,z*.7)-.15,a:'#4c5a66',b:'#38444f'}));let C=['#4a5866','#3c4854','#566574'];for(let i=0;i<230;i++){let a=rand(i+3)*Math.PI*1.0,R=8.0+1.3*rand(i+13),z=6-20*rand(i+23),x=Math.cos(a)*R,y=Math.sin(a)*R*.85;if(z<-12.5)continue;k.rock(1.5+1.2*rand(i+33),C[i%3],x,y,z,{d:1,vary:.14,rough:.3})}
 for(let i=0;i<22;i++)k.cyl(.02,.18+.16*rand(i),.7+1.3*rand(i+3),6,C[i%3],(rand(i+43)-.5)*8,4.2+.5*rand(i),-9*rand(i+53),{rx:Math.PI});s.add(k.mesh())
 s.glow=[];let q=new Kit;for(let i=0;i<150;i++){let a=.05+rand(i+103)*(Math.PI-.1),R=5.1+.5*rand(i+113),z=3-14*rand(i+123),x=Math.cos(a)*R,y=Math.max(.15,Math.sin(a)*R*.82),r=.05+.13*rand(i)**2;q.rock(r,['#5ff0dc','#62c8ff','#a0f8b0'][i%3],x,y,z,{s:[1,.6,1],d:1,vary:0});if(i%4===0)s.glow.push([x,y,z,r,i%3])}
 let m=new T.Mesh(T.mergeGeometries(q.g),new T.MeshBasicMaterial({vertexColors:true}));s.add(m);let w=s.w=W3.flow(18,14,{rx:2.4,ry:.8,base:'#8fd0ee',col:'#c8ecff'});w.position.set(0,3,-12);s.add(w);return s}
// ---------- the wide river, with banks of trees
const wide=o=>()=>{let s=new T.Scene,k=new Kit,W=o.w||11;s.fog=new T.Fog(o.fog,o.near,o.far);s.add(sky(...o.sky));lit(s,{span:16,at:[0,0,-4],soft:3,...o.light});let B=W3.bankX=z=>1.8*Math.sin(z*.08)
 s.add(ground({w:150,d:190,nx:100,nz:100,z:-70,h:(x,z)=>{let q=Math.abs(x-B(z))-W;return q<0?Math.max(-1.6,q*.6):Math.min(1.6,q*.42)+.3*vnoise(x*.7,z*.7)},a:o.soil[0],b:o.soil[1],mix:(x,z)=>Math.abs(x-B(z))<W+1.6?1:0}))
 let w=s.water=new T.Mesh(new T.PlaneGeometry(90,190,40,80),new T.MeshLambertMaterial({color:o.water,transparent:true,opacity:.9,flatShading:true})),p=w.geometry.attributes.position;for(let i=0;i<p.count;i++)p.setZ(i,(o.chop||.07)*(rand(i)-.5));w.geometry.computeVertexNormals();w.rotation.x=-Math.PI/2;w.position.set(0,-.05,-70);s.add(w)
 for(let i=0;i<150;i++){let d=i%2?1:-1,z=16-125*rand(i+3),q=W+1.5+20*rand(i+13)**1.4,x=B(z)+d*q,h=6+10*rand(i+23),c=o.cols[i%o.cols.length];if(o.open&&x>0&&z>-13&&q<W+12)continue;if(!o.open&&d<0&&z>-1&&q<6)continue;k.cyl(.22+.2*rand(i),.5+.3*rand(i),h,7,o.bark,x,.6,z);for(let j=0;j<4;j++)k.rock(2.1+1.4*rand(i+j),i%19===0?'#e0a03a':c,x+(rand(i+j*3)-.5)*4,h+1+(rand(i+j*5)-.5)*2.6,z+(rand(i+j*7)-.5)*4,{s:[1.15,.8,1.15],d:1,vary:.12,ao:.35})}
 for(let i=0;i<110;i++){let d=i%2?1:-1,z=12-90*rand(i+53),x=B(z)+d*(W+.7+3*rand(i+63));if(o.open&&x>0&&z>-12)continue;if(!o.open&&d<0&&z>-1&&z<12)continue;i%3?k.rock(.9+.9*rand(i),o.cols[i%o.cols.length],x,.7,z,{s:[1.2,.9,1.2],d:1,ao:.35,vary:.14}):W3.fern(k,x,.4,z,1.5+1.6*rand(i),o.cols[i%o.cols.length],i*7,7)}
 if(o.rocks)for(let i=0;i<34;i++)k.rock(.7+1.1*rand(i),['#6b6a62','#58584f','#7c7a70'][i%3],(rand(i+73)-.5)*2*W,.1,2-50*rand(i+83),{s:[1.1,.8,1],d:1,vary:.12});s.add(k.mesh());return s}
const JG={cols:['#4f9a4a','#3b8447','#6cae4d','#2f7350','#86b84f'],bark:'#7a6550',soil:['#4f6b35','#8a6f4a']}
worlds.wide=wide({...JG,water:'#8a7a52',fog:'#cfe2d4',near:26,far:120,sky:['#3f8fd0','#a8d6ec','#f0efd8'],light:{sky:'#e4f2ff',ground:'#7a8a5a',amb:1.8,sunCol:'#fff0c8',sun:2.3,dir:[-.5,.75,.4]}})
worlds.mist=wide({...JG,water:'#6d7a68',fog:'#b9c6bf',near:6,far:52,sky:['#93a8ad','#b4c3c0','#c6d0c8'],light:{sky:'#dfeaea',ground:'#5f6f5a',amb:1.6,sunCol:'#fff4dc',sun:1.0,dir:[-.4,.8,.3]}})
worlds.rapids=wide({...JG,w:8,chop:.55,rocks:1,water:'#7f9a94',fog:'#b4c6c2',near:16,far:80,sky:['#6d8fa6','#a6c0c8','#d4ddd0'],light:{sky:'#e0ecf2',ground:'#5f7060',amb:1.6,sunCol:'#fff2d4',sun:1.9,dir:[-.5,.7,.4]}})
worlds.dusk=wide({...JG,open:1,water:'#6a6a70',fog:'#4a5468',near:14,far:70,sky:['#2b3550','#5d5a72','#c98a6a'],light:{sky:'#a8b4d4',ground:'#3f4a3c',amb:1.15,sunCol:'#ffb888',sun:1.3,dir:[-.6,.5,.4]}})
worlds.stormriver=wide({...JG,open:1,water:'#2e3c48',fog:'#1a2632',near:9,far:48,sky:['#0f161f','#1c2835','#2b3a46'],light:{sky:'#8fa8c8',ground:'#1a2620',amb:.95,sunCol:'#a9c0e0',sun:.9,dir:[-.4,.8,.5]}})
worlds.dawn=wide({...JG,open:1,water:'#a99a78',fog:'#f0dcb4',near:16,far:80,sky:['#6fb0dc','#f0d8b0','#ffe6b0'],light:{sky:'#fff0dc',ground:'#7a7a4a',amb:1.6,sunCol:'#ffd890',sun:2.5,dir:[-.6,.5,.45]}})
// ---------- inside the hut, looking at the door in the wall at z -3
worlds.hutin=()=>{let s=new T.Scene,k=new Kit;s.background=new T.Color('#131d28');s.fog=new T.Fog('#131d28',7,30);lit(s,{span:7,at:[0,1,-1],soft:3,sky:'#93a8c8',ground:'#4a3a2c',amb:.85,sunCol:'#a8c4ee',sun:.9,dir:[.25,.55,-.8]})
 let W=['#8b6b48','#957450','#7d6040'];for(let i=0;i<22;i++)k.box(.3,.08,9,W[i%3],-3.15+i*.3,-.08,0);for(let i=0;i<22;i++){let x=-3.15+i*.3;if(Math.abs(x)>.6)k.box(.29,3,.09,W[(i+1)%3],x,0,-3);else k.box(.29,1.0,.09,W[(i+1)%3],x,2.02,-3);}for(let i=0;i<30;i++)for(let d of [-1,1])k.box(.09,3,.29,W[i%3],d*3.2,0,-3+i*.3);for(let i=0;i<22;i++)k.box(.29,3,.09,W[i%3],-3.15+i*.3,0,3.4)
 for(let d of [-1,1])k.box(.12,2.05,.16,'#5f472e',d*.62,0,-2.96);k.box(1.4,.12,.16,'#5f472e',0,2.0,-2.96);for(let i=0;i<8;i++)k.box(6.6,.14,.14,'#5f472e',0,3.0,-3+i*.9);for(let i=0;i<16;i++)k.box(.42,.08,7,['#a4874a','#b79a58'][i%2],-3.15+i*.42,3.14,0)
 k.box(1.5,.08,.6,'#6b5236',-2.2,.75,-2.2);for(let x of [-2.8,-1.6])k.box(.08,.75,.5,'#6b5236',x,0,-2.2);k.cyl(.12,.1,.24,9,'#8f8a80',-2.5,.83,-2.2).cyl(.09,.09,.16,9,'#a8443a',-2.0,.83,-2.1);for(let i=0;i<3;i++)k.add(new T.TorusGeometry(.2+.02*i,.025,5,14),'#c9b88a',2.3,1.6,-2.9,{});k.soft(1.9,.14,.8,.05,'#8a8468',2.1,0,-.9)
 s.add(k.mesh());return s}
})()
// The trunk the great snake climbs
let trunk_;function W3tree(s){if(!trunk_){let k=new W3.Kit;W3.giant(k,.2,-1,1.45,16,'#6e5b48',5);trunk_=k.mesh()}s.add(trunk_);W3.live(trunk_)}

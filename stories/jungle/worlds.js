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
 s.add(ground({w:110,d:90,nx:90,nz:74,z:-26,h:W3.floorH,a:o.soil[0],b:o.soil[1]}))
 for(let [x,z,r,i] of [[-7.5,-7,2.3,1],[8.5,-10,2.8,2],[1.5,-19,3.2,3],[-15,-17,3,4],[17,-21,3.4,5],[-6,-30,3.4,6],[11,-34,3.8,7],[-24,-29,3.6,8],[27,-34,3.4,9],[-13,4,2.2,10],[14,2,2.4,11]]){W3.giant(k,x,z,r,46,o.bark[i%3],i*13);for(let j=0;j<7;j++){let a=rand(i*7+j)*6.28,y=1+9*rand(i+j*5);k.cyl(.5+.3*rand(j),.16,.13,7,o.fungus[j%3],x+Math.cos(a)*r*.95,y,z+Math.sin(a)*r*.95,{vary:.05})}}
 for(let i=0;i<95;i++){let x=(rand(i+20)-.5)*46,z=6-38*rand(i+60);if(Math.abs(x)<2.7&&z>-6)continue;if(z>2.5&&Math.abs(x)<7)continue;W3.fern(k,x,W3.floorH(x,z)-.1,z,1+2.6*rand(i+5)**2,o.leaf[i%4],i*11,8)}
 for(let i=0;i<30;i++){let x=(rand(i+220)-.5)*40,z=-4-26*rand(i+260),y=9+10*rand(i+3);vine(k,x,y+3,z,x+8*(rand(i+9)-.5),y-1,z-3*rand(i),3+4*rand(i+2),.05+.07*rand(i),o.vine);if(i%3===0)vine(k,x+1,y+6,z,x+1.4,.8,z+.3,0,.05,o.vine)}
 for(let i=0;i<60;i++){let x=(rand(i+320)-.5)*56,z=2-40*rand(i+360),y=8+12*rand(i+333);W3.fern(k,x,y,z,2+2.4*rand(i),o.leaf[i%4],i*17,6)}
 for(let i=0;i<34;i++){let x=(rand(i+120)-.5)*18,z=2-12*rand(i+160);if(Math.abs(x)<1.6)continue;k.rock(.12+.35*rand(i)**2,o.soil[i%2],x,W3.floorH(x,z),z,{s:[1.2,.6,1]})}
 s.add(k.mesh());return s}
const DEEP={soil:['#5a4a34','#3f4a2c'],bark:['#6e5b48','#5c5346','#786450'],leaf:['#4f9a46','#3a8248','#74b04a','#2f7350'],fungus:['#e08a3c','#e6c76a','#d8604a'],vine:'#5f6d3a'}
worlds.deep=deep({...DEEP,fog:'#8fb596',near:9,far:52,light:{sky:'#e2f4dc',ground:'#5a6b40',amb:1.5,sunCol:'#fff2c0',sun:2.0,dir:[-.35,.85,.35]}})
worlds.deepnight=deep({...DEEP,fungus:['#5fe0d0','#62b8ff','#8cf0a0'],fog:'#0f2226',near:6,far:36,light:{sky:'#7fa8c0',ground:'#1a2c28',amb:.8,sunCol:'#a9c8e6',sun:.8,dir:[-.4,.8,.4]}})
worlds.swamp=()=>{let s=worlds.deepnight(),w=new T.Mesh(new T.PlaneGeometry(120,90),new T.MeshLambertMaterial({color:'#24484a',transparent:true,opacity:.93}));w.rotation.x=-Math.PI/2;w.position.set(0,.42,-20);s.add(w);s.fog.color.set('#1a3438');s.background.set('#1a3438');s.fog.far=44;return s}
})()
// The trunk the great snake climbs
let trunk_;function W3tree(s){if(!trunk_){let k=new W3.Kit;W3.giant(k,.2,-1,1.45,16,'#6e5b48',5);trunk_=k.mesh()}s.add(trunk_);W3.live(trunk_)}

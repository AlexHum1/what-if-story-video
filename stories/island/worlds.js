// The sea and the island, at three times of day. Needs ../numbers-3d/world.js.
;(()=>{const {worlds,Kit,T,rand,sky,lights}=W3
const lit=(s,o)=>{lights(s,o);s.level=(a=1,b=1)=>{s.hemi.intensity=o.amb*a;s.sun.intensity=o.sun*b};s.lamp=new T.PointLight('#ff9a3c',0,12,1.2);s.lamp.layers.enableAll();s.add(s.lamp)}
// Faceted water. s.sea(t) moves it and s.h(x,z,t) is its height, so boats and swimmers can ride it.
function water(s,o){let g=new T.PlaneGeometry(o.w,o.d,o.nx,o.nz).rotateX(-Math.PI/2).toNonIndexed(),p=g.attributes.position,n=p.count,col=new Float32Array(n*3),A=new T.Color(o.lo),B=new T.Color(o.hi),q=new T.Color
 g.setAttribute('color',new T.BufferAttribute(col,3));let m=new T.Mesh(g,new T.MeshPhongMaterial({vertexColors:true,flatShading:true,shininess:o.shine??40,specular:o.spec||'#335566'}));m.position.set(o.x||0,o.y||0,o.z||0);m.receiveShadow=true;s.add(m);s.patch=m
 s.h=(x,z,t)=>(o.y||0)+o.amp*(Math.sin(x*.55+t*1.5)+.7*Math.sin(z*.75-t*1.9+x*.25)+.4*Math.sin(x*1.4-z*1.1+t*2.6))
 s.sea=t=>{for(let i=0;i<n;i++)p.setY(i,s.h(p.getX(i)+(o.x||0),p.getZ(i)+(o.z||0),t)-(o.y||0));for(let i=0;i<n;i+=3){let h=(p.getY(i)+p.getY(i+1)+p.getY(i+2))/3/(o.amp*2);q.copy(A).lerp(B,Math.max(0,Math.min(1,.45+.55*h+.12*(rand(i)-.5))));for(let j=0;j<3;j++)col.set([q.r,q.g,q.b],(i+j)*3)}p.needsUpdate=g.attributes.color.needsUpdate=true;g.computeVertexNormals()}}
function palm(k,x,z,h=3.4,lean=.5,seed=1,y0=0){let n=9,px=x,py=y0;for(let i=0;i<n;i++){let a=lean*(i/n)**1.3*.9,l=h/n;k.cyl(.105-.005*i,.135-.006*i,l*1.08,7,i%2?'#a9713f':'#b9804a',px+Math.sin(a)*l/2,py,z,{rz:-a});px+=Math.sin(a)*l;py+=Math.cos(a)*l}
 for(let i=0;i<9;i++){let a=i/9*6.283+rand(seed+i)*.5,r=0,y=py+.02,t=.55-.2*rand(seed+i*3),L=.42;for(let j=0;j<5;j++){let w=[.24,.36,.34,.25,.12][j],q=t-j*.42;k.at(px,0,z,-a,()=>k.box(L*1.12,.035,w,j%2?'#4fae4a':['#5fbf52','#46a04a'][i%2],r+Math.cos(q)*L/2,y+Math.sin(q)*L/2,0,{rz:q,vary:.1}));r+=Math.cos(q)*L;y+=Math.sin(q)*L}}
 for(let i=0;i<4;i++)k.rock(.12,'#7a4a28',px+.17*Math.cos(i*1.7),py-.12,z+.17*Math.sin(i*1.7),{d:1,rough:.05})}
// The big green mountain that turns out to be a volcano. Set window.MOUNT before loading to have it on the island.
const MX=-3.2,MZ=-13
function mountain(k,o){let G=o.lava?['#4a5a3c','#5a4a48']:['#5fae4e','#8a7f86'];k.add(new T.CylinderGeometry(1.15,5.4,7.2,15,4),G[1],MX,3.2,MZ,{vary:.14,ao:.2}).add(new T.CylinderGeometry(2.9,5.9,3.9,15,3),G[0],MX,1.6,MZ,{vary:.16,ry:.2,ao:.2})
 for(let i=0;i<11;i++){let a=i*.571+.2;k.rock(.7+.6*rand(i),o.lava?'#3f4f36':['#6fbd55','#4f9c46'][i%2],MX+Math.cos(a)*5.2,.1,MZ+Math.sin(a)*4.6,{d:1,rough:.25,ao:.3})}}
function lava(s){let m=(g,c,x,y,z,o={})=>{let q=new T.Mesh(g,new T.MeshBasicMaterial({color:c}));q.position.set(x,y,z);q.rotation.set(o.rx||0,o.ry||0,o.rz||0);s.add(q);return q}
 m(new T.CircleGeometry(1.12,18),'#ffd24a',MX,6.83,MZ,{rx:-Math.PI/2});for(let [a,w,c,n] of [[1.45,.62,'#ff6a1a',10],[1.45,.26,'#ffe05a',10],[2.0,.4,'#ff7a22',8],[.85,.46,'#ff6a1a',9],[.85,.18,'#ffd24a',9],[2.5,.34,'#ff5a1a',7]])for(let i=0;i<n;i++){let t=(i+.5)/10,h=6.8-t*7.2,q=h<3.5?Math.max(1.15+t*4.25,2.9+(3.55-h)/3.9*3):1.15+t*4.25,b=a+.09*Math.sin(i*1.7+a*5),g=new T.BoxGeometry(w*(1+t*.9),.86,.12);let k=m(g,c,MX+Math.cos(b)*(q+(w<.3?.1:.05)),h,MZ+Math.sin(b)*(q+(w<.3?.1:.05)));k.rotation.order='YXZ';k.rotation.set(-.55,Math.PI/2-b,0)}}
function island(o){return ()=>{let s=new T.Scene,k=new Kit;s.fog=new T.Fog(o.fog,40,170);s.add(sky(...o.sky));lit(s,{span:o.span||10,at:[0,0,-1],...o.light})
 k.cyl(8.6,10.4,.5,30,o.sand,0,-.5,-1.5,{vary:.03}).cyl(10.2,11.2,.2,30,o.wet,0,-.36,-1.5,{vary:.03})
 for(let i=0;i<26;i++){let a=rand(i)*6.28,r=2+6*rand(i+30);k.rock(.05+.07*rand(i+60),['#fff3df','#ffb9a0','#e9c98a'][i%3],Math.cos(a)*r,.02,-1.5+Math.sin(a)*r,{s:[1,.5,1]})}
 // the green hill and its rocks, behind and to the left
 for(let [x,y,z,r,q] of [[-5.6,-.3,-6.2,2.3,'#5fae4e'],[-3.4,-.5,-7.4,1.9,'#74c05a'],[-7,-.4,-4.2,1.5,'#4f9c46'],[-5.2,1.3,-7,1.3,'#83cb62']])k.rock(r,q,x,y,z,{d:2,rough:.16,vary:.1,ao:.25})
 for(let [x,z,r] of [[-3.6,-4.7,.55],[-4.4,-4.1,.4],[6.6,-3.6,.7],[7.2,-2.7,.45],[5.9,-4.4,.4]])k.rock(r,'#a79db0',x,r*.3,z,{d:1,rough:.3,ao:.3})
 for(let i=0;i<34;i++){let a=rand(i+7),b=rand(i+77);k.add(new T.ConeGeometry(.07,.36,4),a>.5?'#5fae4e':'#83cb62',-5.9+3.4*a,.16,-5.1+1.5*b,{rz:(a-.5)*.6})}
 palm(k,-3.3,-3.6,3.6,.75,3);palm(k,-6.3,-2.7,3.1,-.6,8);palm(k,5.7,-4.2,3.9,-.7,12);palm(k,-5.4,-6.2,3,.3,5,1.2)
 if(window.MOUNT)mountain(k,o)
 for(let [x,z,r] of [[-50,-120,16],[60,-130,20]])k.rock(r,o.far,x,-r*.55,z,{d:2,rough:.12})
 if(!o.stars)for(let [x,y,z,q] of [[-34,22,-90,3.6],[26,27,-100,4.2],[52,17,-90,2.6],[-66,16,-100,3]])for(let [a,b,r] of [[0,0,1.25],[1.35,-.15,.95],[-1.4,-.2,.9],[.5,.5,.9]])k.rock(r*q,o.cloud,x+a*q,y+b*q,z,{s:[1,.62,.8],d:1,vary:.03})
 s.add(k.mesh())
 let far=new T.Mesh(new T.PlaneGeometry(600,600).rotateX(-Math.PI/2),new T.MeshLambertMaterial({color:o.water[0]}));far.position.y=-.42;s.add(far);water(s,{w:90,d:90,nx:54,nz:54,z:-14,y:-.24,amp:.045,lo:o.water[0],hi:o.water[1],spec:o.spec})
 let foam=new T.Mesh(new T.RingGeometry(10.35,10.75,48).rotateX(-Math.PI/2),new T.MeshBasicMaterial({color:o.foam,transparent:true,opacity:.75}));foam.position.set(0,-.13,-1.5);s.add(foam);s.foam=foam
 // home: a line of lights on the horizon
 if(o.home){let q=new Kit;for(let i=0;i<34;i++)q.box(1.2,1+3.4*rand(i+2)*(1-Math.abs(i-17)/20),1,o.home,14+i*1.35,-.5,-118,{vary:0});let m=q.mesh({cast:false});m.material=new T.MeshBasicMaterial({color:o.home,fog:false});s.city=new T.Group;s.add(s.city);s.city.add(m)
  for(let i=0;i<70;i++){let w=new T.Mesh(new T.PlaneGeometry(.34,.34),new T.MeshBasicMaterial({color:i%4?'#ffe08a':'#ffb06a',fog:false}));w.position.set(14+46*rand(i),.1+2.4*rand(i+90)*(1-Math.abs(rand(i)-.5)*1.4),-117.3);s.city.add(w)}}
 if(o.stars){let g=new T.BufferGeometry,a=[];for(let i=0;i<420;i++){let t=rand(i)*6.283,h=.04+.95*rand(i+500);a.push(Math.cos(t)*Math.sqrt(1-h*h)*130,h*130,Math.sin(t)*Math.sqrt(1-h*h)*130)}g.setAttribute('position',new T.Float32BufferAttribute(a,3));s.add(new T.Points(g,new T.PointsMaterial({color:'#fff6d8',size:2.6,sizeAttenuation:false,fog:false})))
  let m=new T.Mesh(new T.CircleGeometry(6,30),new T.MeshBasicMaterial({color:'#fff3c4',fog:false}));m.position.set(-34,38,-112);m.lookAt(0,0,0);s.add(m)}
 if(o.sunDisc){let m=new T.Mesh(new T.CircleGeometry(9,36),new T.MeshBasicMaterial({color:'#fff0b0',fog:false}));m.position.set(window.MOUNT?30:-6,window.MOUNT?9:7,-128);s.add(m)}
 if(o.lava)lava(s)
 s.tide=t=>{s.sea(t);foam.scale.setScalar(1+.018*Math.sin(t*1.3))};return s}}
worlds.isle=island({sky:['#3f9fec','#9fdcfb','#fff3d6'],fog:'#d8f1fb',sand:'#ffe2a4',wet:'#e6bd7c',far:'#8fc7c0',cloud:'#ffffff',water:['#1fa3c4','#6fe0e0'],foam:'#ffffff',home:window.MOUNT?'#7f9cc0':0,light:{sky:'#e2f1ff',ground:'#f0d09a',amb:2,sunCol:'#ffe9b8',sun:3,dir:[-.45,.7,.52]}})
worlds.dusk=island({sky:['#5b56b8','#ff9a78','#ffd98a'],fog:'#ffc09a',sand:'#ffd39a',wet:'#d99a72',far:'#a06a92',cloud:'#ffc3a8',water:['#5a6fb8','#ff9f8a'],foam:'#fff0dc',spec:'#884433',home:'#6a4f8f',sunDisc:1,light:{sky:'#ffd9d0',ground:'#d98f7a',amb:1.8,sunCol:'#ffb870',sun:2.6,dir:[-.6,.42,.42]}})
worlds.night=island({sky:['#141a4f','#2b3a86','#5a62b8'],fog:'#3a4796',sand:'#b9a6b8',wet:'#7f76a8',far:'#2c3470',cloud:'#5a62a8',water:['#1f2f7a','#4a6fc0'],foam:'#c9d6ff',home:'#1c2258',stars:1,light:{sky:'#a9b6ff',ground:'#5f5a94',amb:1.35,sunCol:'#b9c8ff',sun:.9,dir:[-.4,.75,.5],soft:4}})
worlds.blast=island({sky:['#3a1f3f','#a03a3a','#ff9a4a'],fog:'#c05a48',sand:'#e0a27a',wet:'#a8705a',far:'#6a3448',cloud:'#5a3a50',water:['#4a3a6a','#d8604a'],foam:'#ffd9b0',spec:'#aa4422',lava:1,light:{sky:'#ffc0a0',ground:'#a0505a',amb:1.7,sunCol:'#ff9a5a',sun:2.6,dir:[-.3,.5,.6]}})
worlds.gale=island({sky:['#1d2447','#34406b','#66759a'],fog:'#4d5b80',sand:'#b5a48f',wet:'#83789a',far:'#39456b',cloud:'#4a5578',water:['#1d3a66','#5488a8'],foam:'#dbe8ff',spec:'#334466',light:{sky:'#b9c8f0',ground:'#6f6a90',amb:1.45,sunCol:'#cdd9ff',sun:1.1,dir:[-.4,.7,.5],soft:4}})
// The deck of the big ship, along x, with the storm beyond the railing.
worlds.deck=()=>{let s=worlds.storm(),k=new Kit,w='#fff3df';s.fog.near=20
 for(let i=0;i<22;i++)k.box(30,.1,.3,i%2?'#d9a066':'#c98a5a',0,1.9,-2.4+i*.3,{vary:.04});k.box(30,3.2,.2,w,0,-1.2,-2.6)
 for(let i=0;i<21;i++)k.box(.07,1,.07,'#fff',-15+i*1.5,2,-2.5);for(let y of [.4,.7])k.box(30,.05,.05,'#fff',0,2+y,-2.5);k.box(30,.09,.12,'#c98a5a',0,3,-2.5)
 k.box(7,4.6,3,w,-9.6,2,-1.2,{ao:.1}).box(7.1,.4,3.1,'#2f8f9a',-9.6,3.7,-1.2).box(.1,2,1,'#e4574f',-6.08,2,-.6);for(let y of [4.6])for(let i=0;i<3;i++)k.cyl(.3,.3,.1,14,'#9ad9f7',-11.6+i*1.8,y,.33,{rx:1.57});k.cyl(.28,.28,.1,14,'#9ad9f7',-6.07,3.2,-.6,{rx:0,rz:1.57})
 for(let x of [2.6,6.4])k.cyl(.07,.07,3.2,7,'#fff',x,2,-2.9).box(.1,.1,1,'#fff',x,5.1,-3.2);k.soft(3.6,.75,1.2,.3,'#ff8a3c',4.5,3.5,-3.5).box(3.3,.12,1.1,w,4.5,4.2,-3.5)
 for(let x of [-3.4,.4]){k.add(new T.TorusGeometry(.32,.1,8,16),'#ff6a3c',x,2.55,-2.4)}
 s.add(k.mesh());return s}
worlds.storm=()=>{let s=new T.Scene,k=new Kit;s.fog=new T.Fog('#54698f',14,70);s.add(sky('#232c55','#475a86','#7f95b4'));lit(s,{sky:'#c3d2f2',ground:'#2f5f7f',amb:1.9,sunCol:'#dfe9ff',sun:2.1,dir:[-.4,.7,.6],span:9,at:[0,0,0],soft:3})
 for(let i=0;i<26;i++){let x=-60+120*rand(i),z=-30-34*rand(i+40),q=4+5*rand(i+70);k.rock(q,i%2?'#3c4a75':'#50608c',x,17+9*rand(i+20),z,{s:[1.5,.6,1],d:1,vary:.05})}
 s.add(k.mesh({cast:false}));water(s,{w:70,d:60,nx:58,nz:50,z:-10,amp:.3,lo:'#17486f',hi:'#5fb4c8',shine:60});return s}
// ---------- props
Object.assign(PROPS,{
 // The boat along x. part -1 is the back half, 1 the front half.
 ...Object.fromEntries([['stern',-1],['bow',1]].map(([n,d])=>[n,k=>{let red='#e4574f',w='#fff3df';for(let i=0;i<6;i++){let x=d*(.2+i*.4),t=d>0?i/6:0,W=1.7*(1-t*t*.8);k.box(.42,.75,W,red,x,-.35+t*.12,0,{ao:.25}).box(.42,.14,W+.1,w,x,.38+t*.12,0).box(.4,.05,Math.max(.1,W-.25),'#c98a5a',x,.5+t*.02,0);if(i%2===0)for(let q of [-1,1])k.box(.05,.42,.05,w,x,.5+t*.12,q*W/2)}
  if(d>0)k.box(.5,.7,.16,red,2.7,-.1,0,{rz:-.35});else k.soft(1.3,1.15,1.25,.08,w,-1.7,.5,0).box(1.5,.1,1.45,'#2f8f9a',-1.7,1.65,0).box(.75,.42,1.3,'#9ad9f7',-1.7,1,0,{vary:0}).cyl(.13,.13,.7,8,red,-2,1.7,0)
  for(let i=0;i<4;i++)k.box(.3,.09,.12,'#c98a5a',d*-.1,-.2+i*.18,-.5+i*.34,{rz:.3*(rand(i)-.5)})}])),
 // The big ship, about 22 long, bow to the right. Deck at y 2.
 liner:k=>{let w='#fff7ea',red='#e4574f',navy='#2b3f7a';for(let i=0;i<22;i++){let x=-10.5+i,t=Math.max(0,(i-16)/6),W=4.4*(1-t*t*.92),y=t*t*.7;k.box(1.02,1.7,W,navy,x,-.9+y*.3,0,{ao:.2}).box(1.02,1.1,W+.06,w,x,.8+y*.6,0).box(1.02,.16,W+.1,red,x,.72+y*.5,0).box(1,.05,Math.max(.1,W-.3),'#c98a5a',x,1.9+y*.6,0);if(i<19)k.cyl(.17,.17,.06,10,'#9ad9f7',x,1.32+y*.6,W/2+.04,{rx:1.57});k.box(.05,.5,.05,w,x,1.9+y*.6,W/2-.05).box(1,.05,.05,w,x,2.38+y*.6,W/2-.05)}
  for(let [L,D,x,y] of [[13,3.2,-2.6,1.9],[11,2.8,-3,3],[8.4,2.4,-3.6,4.1]]){k.soft(L,1.05,D,.08,w,x,y,0).box(L+.3,.1,D+.3,'#2f8f9a',x,y+1.03,0);for(let i=0;i<L/.75-1;i++)k.box(.42,.42,.05,rand(i+y*7)>.4?'#ffe08a':'#9ad9f7',x-L/2+.7+i*.75,y+.34,D/2+.01,{vary:0})}
  k.soft(2,1,3.4,.1,w,1.4,5.1,0).box(1.8,.4,3.45,'#9ad9f7',1.5,5.5,0,{vary:0});for(let x of [-6,-3.2])k.cyl(.62,.7,2,12,red,x,5.1,0,{rz:.08}).cyl(.65,.65,.4,12,navy,x-.1,6.9,0);for(let i=0;i<3;i++)k.soft(1.7,.42,.5,.18,'#ff8a3c',-6.4+i*2.6,2.75,1.95)},
 lavarock:{make(){let k=new W3.Kit;k.rock(.3,'#4a3038',0,0,0,{d:1,rough:.3});let g=new THREE.Group;g.add(k.mesh());let q=basic(new THREE.IcosahedronGeometry(.27,1),'#ff7a1a');q.position.set(.05,-.05,.06);g.add(q);return g}},
 lavapool:{make(){let g=new THREE.Group;for(let [r,q,y] of [[1,'#ff5a14',.03],[.8,'#ff8a22',.045],[.5,'#ffd24a',.06]]){let m=basic(new THREE.CylinderGeometry(r,r*1.04,.05,11),q);m.position.y=y;g.add(m)}return g}},
 cloud:k=>{for(let [a,b,r] of [[0,0,1.25],[1.35,-.15,.95],[-1.4,-.2,.9],[.5,.5,.9],[-.6,.35,.8]])k.rock(r,'#ffffff',a,b,0,{s:[1,.62,.8],d:1,vary:.03})},
 plank:k=>k.box(1,.07,.2,'#c98a5a',0,0,0),
 spray:{make(){return basic(new THREE.IcosahedronGeometry(.06,1),'#eaf8ff')}},
 slab:k=>k.rock(.42,'#a79db0',0,.02,0,{d:1,rough:.2,s:[1.3,.55,.8],ao:.3}).soft(.62,.03,.34,.01,'#6cc24e',0,.21,.05),
 fin:k=>{let g=new THREE.BufferGeometry;let v=[[-.55,0,0],[.45,0,0],[.5,.85,0],[-.05,.1,.1],[-.05,.1,-.1]],f=[[0,3,2],[3,1,2],[2,4,0],[2,1,4],[0,1,3],[0,4,1]];g.setAttribute('position',new THREE.Float32BufferAttribute(f.flat().flatMap(i=>v[i]),3));k.add(g,'#61779f',0,0,0)},
 surge:{make(){ // the giant wave: a curling profile swept along x
  let P=[[7,-1],[4.6,.4],[3,2],[1.8,4],[1.1,6],[1,7.6],[1.6,8.9],[2.8,9.5],[4,9.1],[4.7,8.1],[4.4,9.8],[2.6,10.6],[.4,9.9],[-1.6,7.6],[-3.6,4.4],[-7,-1]],nx=34,W=54,v=[],col=[],lo=new THREE.Color('#0f3f6b'),hi=new THREE.Color('#4fb3cf'),wh=new THREE.Color('#f4fcff')
  let at_=(i,j)=>{let x=-W/2+i/nx*W,q=1-.34*(2*i/nx-1)**2+.05*Math.sin(i*1.7),[z,y]=P[j];return [x,y*q,z+.3*Math.sin(i*1.1+j)+1.6*(2*i/nx-1)**2]}
  for(let i=0;i<nx;i++)for(let j=0;j<P.length-1;j++){let a=at_(i,j),b=at_(i+1,j),d=at_(i,j+1),e=at_(i+1,j+1);for(let [t,s] of [[[a,b,d],0],[[b,e,d],1]]){let q=(j>=7&&j<=11)?wh.clone():lo.clone().lerp(hi,Math.min(1,j/8+.25*W3.rand(i*7+j*3+s)));if(j<7&&W3.rand(i*3+j*11+s*5)>.9)q.lerp(wh,.18);for(let p of t){v.push(...p);col.push(q.r,q.g,q.b)}}}
  let g=new THREE.BufferGeometry;g.setAttribute('position',new THREE.Float32BufferAttribute(v,3));g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.computeVertexNormals();let m=new THREE.Mesh(g,new THREE.MeshLambertMaterial({vertexColors:true,flatShading:true,side:THREE.DoubleSide}));return m}},
 hut:k=>{for(let x of [-1.2,1.2])for(let z of [-.9,.9])k.cyl(.07,.08,1.9,7,'#a9713f',x,0,z);k.box(2.8,.12,2.2,'#c98a5a',0,.34,0);for(let i=0;i<9;i++)k.cyl(.08,.08,1.35,6,i%2?'#d9a05c':'#c98a4a',-1.1+i*.275,.44,-.9);for(let d of [-1,1])for(let i=0;i<6;i++)k.cyl(.08,.08,1.35,6,i%2?'#d9a05c':'#c98a4a',d*1.2,.44,-.75+i*.28)
  for(let d of [-1,1])for(let r=0;r<4;r++)for(let i=0;i<9;i++)k.box(.4,.06,.62,['#e0b85a','#cfa045','#eac970'][(i+r)%3],-1.5+i*.375,1.62+r*.24,d*(1.32-r*.36),{rx:d*.6,rz:(rand(i+r*9)-.5)*.14});for(let i=0;i<5;i++)k.cyl(.02,.02,.2,4,'#a9713f',-.9+i*.45,1.55,1.2);for(let i=0;i<5;i++)k.rock(.07,['#ff7fb0','#ffd91a','#22b3c4','#fff','#ff8a62'][i],-.9+i*.45,1.52,1.2,{s:[1,.7,.4]})},
 logseat:k=>k.cyl(.24,.24,2.5,9,'#a9713f',0,-1.25+.24,0,{rz:Math.PI/2}).cyl(.2,.2,2.54,9,'#e8c08a',0,-1.27+.24,0,{rz:Math.PI/2}),
 twigs:k=>{for(let i=0;i<7;i++)k.cyl(.045,.05,.75,6,i%2?'#8a5a3c':'#a9713f',Math.cos(i*.9)*.12,-.12,Math.sin(i*.9)*.12,{rx:1.1*Math.sin(i*.9),rz:-1.1*Math.cos(i*.9)});for(let i=0;i<9;i++)k.rock(.12,'#9c93a8',.48*Math.cos(i*.7),.04,.48*Math.sin(i*.7))},
 flame:{make(){let g=new THREE.Group;for(let [r,h,q] of [[.24,.8,'#ff6a2a'],[.17,.58,'#ffb02e'],[.09,.36,'#fff0a0']]){let m=basic(new THREE.ConeGeometry(r,h,6),q);m.position.y=h/2;m.position.z=r===.24?0:.1;g.add(m)}return g}},
 coco:k=>k.rock(.15,'#7a4a28',0,0,0,{d:1,rough:.05}),
 cococup:k=>k.cyl(.15,.08,.14,10,'#7a4a28',0,0,0).cyl(.13,.13,.02,10,'#fff',0,.135,0).cyl(.012,.012,.3,5,'#ff7fb0',.05,.1,0,{rz:-.3}),
 post:{make(){let k=new W3.Kit;k.cyl(.07,.08,1.5,7,'#a9713f',0,0,0).box(2,.95,.1,'#d99a5c',0,.85,.06).box(2.06,.08,.14,'#a9713f',0,1.32,.05);let g=new THREE.Group;g.add(k.mesh());let m=W3.sign('NEXT BOAT:',1.7,.3,'#4a2412');m.position.set(0,1.58,.125);let n=W3.sign('100 DAYS',1.8,.42,'#c8322a');n.position.set(0,1.13,.125);g.add(m,n);return g}},
 sandpile:k=>k.rock(.55,'#ffd9a0',0,-.2,0,{d:2,rough:.08,s:[1.4,.5,.9]})})
})()

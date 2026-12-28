// Low-poly 3D worlds for the flat cartoon cast. Needs vendor/three.min.js, draw.js, cast.js and digits.js.
// 1 unit is about a metre. Characters stay 2D drawings on upright cards that cast real shadows.
const W3=(()=>{
const T=THREE,PX=290 // drawing pixels per unit; a child is about 1.5 units tall
const gl=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});gl.setPixelRatio(1)
gl.shadowMap.enabled=true;gl.shadowMap.type=T.PCFShadowMap;gl.setClearColor(0,0)
const rand=s=>{let x=Math.sin(s*127.1+311.7)*43758.5453;return x-Math.floor(x)}

// ---------- mesh kit: everything still is merged into one vertex-coloured mesh per world
class Kit{
 constructor(){this.g=[];this.m=new T.Matrix4}
 at(x,y,z,ry=0,fn){let k=this.m.clone();this.m.multiply(new T.Matrix4().makeRotationY(ry).setPosition(x,y,z));fn();this.m.copy(k)}
 add(geo,col,x=0,y=0,z=0,o={}){
  let g=geo.index?geo.toNonIndexed():geo.clone();for(let k of Object.keys(g.attributes))if(k!=='position')g.deleteAttribute(k)
  let e=new T.Euler(o.rx||0,o.ry||0,o.rz||0),s=o.s||[1,1,1];if(typeof s==='number')s=[s,s,s]
  g.applyMatrix4(new T.Matrix4().compose(new T.Vector3(x,y,z),new T.Quaternion().setFromEuler(e),new T.Vector3(...s)));g.computeBoundingBox()
  let b=g.boundingBox,p=g.attributes.position,n=p.count,a=new Float32Array(n*3),q=new T.Color,base=new T.Color(col)
  for(let i=0;i<n;i+=3){let v=1+(rand(i+x*7+z*3)-.5)*(o.vary??.05) // facets differ slightly, bottoms are darker
   for(let j=i;j<i+3;j++){let h=(p.getY(j)-b.min.y)/Math.max(.001,b.max.y-b.min.y),d=1-(o.ao??0)*(1-h)**2;q.copy(base).multiplyScalar(v*d);a.set([q.r,q.g,q.b],j*3)}}
  g.setAttribute('color',new T.BufferAttribute(a,3));g.applyMatrix4(this.m);g.computeVertexNormals();this.g.push(g);return this}
 box(w,h,d,col,x=0,y=0,z=0,o){return this.add(new T.BoxGeometry(w,h,d),col,x,y+h/2,z,o)}
 soft(w,h,d,r,col,x=0,y=0,z=0,o){return this.add(new T.RoundedBoxGeometry(w,h,d,2,r),col,x,y+h/2,z,o)}
 cyl(a,b,h,n,col,x=0,y=0,z=0,o){return this.add(new T.CylinderGeometry(a,b,h,n),col,x,y+h/2,z,o)}
 rock(r,col,x,y,z,o={}){let g=new T.IcosahedronGeometry(r,o.d??1),p=g.attributes.position,seed=o.seed??x*3+z*5+y
  for(let i=0;i<p.count;i++){let a=p.getX(i),b=p.getY(i),d=p.getZ(i),k=1+(rand(Math.round((a*13+b*17+d*19)*40/r)+seed)-.5)*(o.rough??.22);p.setXYZ(i,a*k,b*k,d*k)}return this.add(g,col,x,y,z,o)}
 mesh(o={}){let m=new T.Mesh(T.mergeGeometries(this.g),new T.MeshLambertMaterial({vertexColors:true,flatShading:true}));m.castShadow=o.cast??true;m.receiveShadow=true;return m}
}

// ---------- pieces of the town
function tree(k,x,z,s=1,seed=1){
 k.cyl(.09*s,.14*s,1.3*s,6,'#8a5a3c',x,0,z);for(let [a,b,c,r,col] of [[0,2.0,0,.78,'#5fae4e'],[-.5,1.6,.15,.55,'#4f9c46'],[.52,1.65,-.1,.58,'#57a54a'],[.1,2.55,.05,.5,'#7cc75c'],[.05,1.55,.5,.45,'#6bb955']])k.rock(r*s,col,x+a*s,b*s,z+c*s,{seed:seed+a,ao:.32,vary:.12})
 k.cyl(.42*s,.36*s,.28*s,8,'#c98a5a',x,0,z)}
function lamp(k,x,z){k.cyl(.12,.16,.3,6,'#3d3a63',x,0,z).cyl(.045,.055,2.7,6,'#3d3a63',x,.2,z).cyl(.2,.13,.36,6,'#ffe9a8',x,2.9,z,{vary:0}).cyl(.03,.29,.2,6,'#3d3a63',x,3.26,z)}
function house(k,w,h,wall,roof,trim,seed,shop){
 const D=5;k.box(w,h,D,wall,0,0,-D/2,{ao:.22,vary:.025});k.box(w+.08,.35,D+.08,'#b9a79f',0,0,-D/2)
 let r=1.5+.5*rand(seed),t=new T.BufferGeometry,a=w/2+.18,b=D/2+.3,v=[[-a,0,b],[a,0,b],[-a,0,-b],[a,0,-b],[-a+.25,r,0],[a-.25,r,0]],f=[[0,1,5],[0,5,4],[3,2,4],[3,4,5],[2,0,4],[1,3,5]]
 t.setAttribute('position',new T.Float32BufferAttribute(f.flat().flatMap(i=>v[i]),3));k.add(t,roof,0,h,-D/2,{vary:.1});k.box(w+.36,.13,D+.5,trim,0,h-.1,-D/2)
 for(let i=1;i<5;i++)k.box(w+.3-i*.09,.05,.06,new T.Color(roof).multiplyScalar(.8),0,h+r*i/5,b-D/2-b*i/5+.03,{rx:-.5})
 let cx=(rand(seed+3)-.5)*w*.6;k.box(.5,1.5,.5,'#b96f58',cx,h+.5,-1.7).box(.62,.14,.62,'#8f4e40',cx,h+2,-1.7)
 let win=(x,y,open)=>{k.box(.92,1.16,.08,'#fff6e6',x,y,.02).box(.74,.98,.06,rand(x*9+y+seed)>.72?'#ffd98a':'#86bfe2',x,y+.09,.05,{vary:0}).box(.05,.98,.04,'#fff6e6',x,y+.09,.09).box(.74,.05,.04,'#fff6e6',x,y+.6,.09)
  for(let d of [-1,1])k.box(.34,1.12,.06,trim,x+d*.66,y+.02,.05,{ry:-d*.22})
  if(open){k.box(1,.2,.26,'#a4623c',x,y-.14,.18);for(let j=0;j<5;j++)k.rock(.12,['#ff6f8d','#ffd24a','#ff9f5a','#fff'][Math.floor(rand(seed+j+x)*4)],x-.4+j*.2,y+.13,.2,{d:0})}else k.box(1.02,.08,.2,'#fff1da',x,y-.08,.1)}
 let n=Math.max(2,Math.floor(w/1.9));for(let i=0;i<n;i++)win(w/n*(i+.5)-w/2,h-1.75,(i+seed)%2===0)
 if(!shop){let dx=(seed%2?-1:1)*w*.24;k.box(1.15,2.15,.1,'#fff1da',dx,0,.03).box(.92,2.02,.1,roof,dx,0,.07).box(.5,.5,.05,'#ffe3a0',dx,1.3,.13).box(1.5,.14,.6,trim,dx,2.2,.28).box(1.4,.16,.6,'#d9cdc6',dx,0,.3).rock(.045,'#ffcf3a',dx+.33,1,.16,{d:0});win(-dx*1.05,1.05,1)}
 else{k.box(w-.3,2.75,.14,'#7b2f38',0,0,.05).box(2.7,1.45,.1,'#ffd98d',-.75,.8,.1,{vary:0});for(let y of [.85,1.4])for(let j=0;j<7;j++)k.rock(.15,j%2?'#c9803a':'#e0a050',-1.85+j*.37,y+.12,.22,{s:[1.15,.7,.8],d:1,rough:.08})
  k.box(2.8,.09,.28,'#b9733a',-.75,.76,.2).box(2.8,.06,.2,'#b9733a',-.75,1.36,.18).box(1,2.15,.1,'#a34a4c',1.35,0,.12).box(.7,1.1,.06,'#ffe4a6',1.35,.8,.17,{vary:0})
  let m=Math.round((w-.2)/.42);for(let j=0;j<m;j++){let x=(j+.5)*(w-.2)/m-(w-.2)/2,col=j%2?'#fff8ee':'#e4574f';k.box((w-.2)/m,.07,1.15,col,x,2.42,.62,{rx:.42,vary:0}).box((w-.2)/m,.24,.05,col,x,2.0,1.12,{vary:0})}
  k.box(w-.5,.66,.18,'#7b2f38',0,2.8,.12)}
}
function sign(text,w,h,col='#ffe7b0'){let m=document.createElement('canvas');m.width=w*220;m.height=h*220;let g=m.getContext('2d');g.fillStyle=col;g.font='800 '+h*170+'px Ink,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(text,m.width/2,m.height*.54);let t=new T.CanvasTexture(m);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshLambertMaterial({map:t,transparent:true}))}
function sky(top,mid,low){let g=new T.SphereGeometry(140,24,18),p=g.attributes.position,a=[],A=new T.Color(top),B=new T.Color(mid),C=new T.Color(low),q=new T.Color;for(let i=0;i<p.count;i++){let h=p.getY(i)/140;h>.25?q.copy(B).lerp(A,Math.min(1,(h-.25)/.45)):q.copy(C).lerp(B,Math.max(0,h)/.25);a.push(q.r,q.g,q.b)}g.setAttribute('color',new T.Float32BufferAttribute(a,3));return new T.Mesh(g,new T.MeshBasicMaterial({vertexColors:true,side:T.BackSide,fog:false}))}
function lights(s,o){
 let h=new T.HemisphereLight(o.sky,o.ground,o.amb),d=new T.DirectionalLight(o.sunCol,o.sun);d.castShadow=true;d.shadow.mapSize.set(o.map||3072,o.map||3072);d.shadow.radius=o.soft??2.5;d.shadow.bias=-.0006;d.shadow.normalBias=.03
 let c=d.shadow.camera,b=o.span;c.left=-b;c.right=b;c.top=b;c.bottom=-b;c.near=1;c.far=90;s.add(h,d,d.target);for(let l of [h,d])l.layers.enableAll()
 s.sun=d;s.hemi=h;s.sunAt=(x,y,z)=>{d.target.position.set(x,y,z);d.position.set(x+o.dir[0]*40,y+o.dir[1]*40,z+o.dir[2]*40)};s.sunAt(...(o.at||[0,0,0]))}

// ---------- worlds
const worlds={
 town(){
  let s=new T.Scene,k=new Kit;s.fog=new T.Fog('#ffe6cf',26,95);s.add(sky('#4aa6ee','#a5dbfa','#ffe3c4'))
  lights(s,{sky:'#cfe6ff',ground:'#e0b48f',amb:2.15,sunCol:'#ffe6bb',sun:3.0,dir:[-.42,.7,.58],span:17,at:[0,0,-8]})
  k.box(90,.1,150,'#9ccb74',0,-.25,-45).box(5.2,.1,120,'#77738f',0,-.13,-42,{vary:0})
  for(let d of [-1,1]){k.box(2.9,.14,120,'#ded3cf',d*4.05,-.08,-42,{vary:0}).box(.16,.18,120,'#fbf3ea',d*2.62,-.1,-42,{vary:0})
   for(let i=0;i<46;i++)k.box(2.8,.012,.035,'#b9abb4',d*4.1,.056,14-i*1.15);k.box(.035,.012,60,'#b9abb4',d*4.1,.056,-14)}
  for(let i=0;i<20;i++)k.box(.16,.02,1.3,'#fff1c4',0,-.04,8-i*3,{vary:0});for(let i=0;i<7;i++)k.box(.42,.02,1.9,'#fff8ee',-2.1+i*.7,-.035,-10.5,{vary:0})
  let L=[[5.4,5.2,'#f8cf97','#b9584a','#6f9fbd'],[6.4,5.7,'#fff0d4','#c8604a','#8f3d3a',1],[4.8,6.3,'#f6b7a2','#7d6fa8','#fff0d6'],[5.6,5.2,'#cfe0c4','#a85a50','#5f8f76'],[5.2,6.4,'#fbe0ad','#4f7a94','#d97a5c'],[6,5.4,'#d9c6ea','#79558c','#fff6ea'],[5.4,6,'#ffd2a2','#b9584a','#5b86b0'],[6,5.4,'#f6e3c6','#7d6fa8','#5f8f76']]
  let R=[[5,6,'#f3b9ae','#5f7fa6','#fff0d6'],[5.8,5.3,'#fde4b4','#b9584a','#5f9a7b'],[5,6.5,'#c9d9ee','#7a5a94','#fff6ea'],[5.6,5.5,'#ffd9a6','#c8604a','#5b86b0'],[5.2,6.2,'#e2cdec','#4f7a94','#d97a5c'],[6,5.3,'#fbe9c8','#a85a50','#6f9fbd'],[5.4,6.2,'#f5bfa4','#79558c','#fff0d6'],[6,5.4,'#d5e4c9','#b9584a','#5b86b0']]
  for(let [row,d] of [[L,-1],[R,1]]){let z=8;row.forEach((h,i)=>{z-=h[0]/2;k.at(d*5.5,0,z,-d*Math.PI/2,()=>house(k,h[0],h[1],h[2],h[3],h[4],i+(d>0?11:2),h[5]));if(h[5]){let b=sign('BAKERY',3.4,.62);b.position.set(-5.28,3.13,z);b.rotation.y=Math.PI/2;s.add(b)}z-=h[0]/2+.12})}
  for(let [x,z,q] of [[-3.1,4,1],[3.15,-4.5,1.05],[-3.1,-9.2,1.1],[3.1,-14,1],[-3.1,-18,1.1],[3.15,-22,1.1],[-3.1,-26,1],[3.1,-31,1.1],[-3.1,-35,1]])tree(k,x,z,q,x+z)
  for(let [x,z] of [[3.05,.6],[-3.05,-4.6],[3.05,-9.4],[-3.05,-13.6],[3.05,-18],[-3.05,-22],[3.05,-27]])lamp(k,x,z)
  // a bench and a parked van
  k.at(4.75,0,-7.4,-Math.PI/2,()=>{for(let i=0;i<3;i++)k.box(1.7,.06,.14,'#c98a5a',0,.46,i*.17);k.box(1.7,.14,.06,'#c98a5a',0,.7,-.1).box(1.7,.14,.06,'#c98a5a',0,.92,-.13);for(let d of [-.7,.7])k.box(.07,.95,.5,'#3d3a63',d,0,.1)})
  k.at(1.75,0,-17,0,()=>{k.soft(1.5,.95,3.2,.16,'#4fb7b0',0,.28,0).soft(1.4,.72,2.3,.18,'#fff3df',0,1.12,-.3).box(1.2,.42,.05,'#4d6fa0',0,1.24,.87);for(let a of [-.72,.72])for(let b of [-1,1])k.cyl(.3,.3,.2,10,'#34304f',a,.2,b,{rz:Math.PI/2});for(let a of [-.5,.5])k.box(.22,.16,.05,'#fff2b0',a,.62,1.61)})
  // hills, church and clouds close the end of the street
  for(let [x,z,r,col] of [[-34,-88,26,'#8fc98c'],[4,-100,30,'#a4d49b'],[38,-90,27,'#86c08a'],[-12,-80,15,'#7dbb7c'],[22,-78,14,'#94cd8b']])k.rock(r,col,x,-r*.45,z,{d:2,rough:.1,vary:.07})
  k.box(3.4,9,3.4,'#fbe9cf',0,0,-54,{ao:.1}).cyl(0,2.7,4.6,4,'#7d6fa8',0,9,-54,{ry:Math.PI/4}).cyl(.75,.75,.1,16,'#fff',0,6.8,-52.25,{rx:Math.PI/2})
  for(let [x,y,z,q] of [[-20,24,-70,3],[16,29,-80,3.6],[34,20,-70,2.4],[-40,17,-84,3.2]])for(let [a,b,r] of [[0,0,1.25],[1.35,-.15,.95],[-1.4,-.2,.9],[2.35,-.4,.55],[.5,.5,.9]])k.rock(r*q,'#ffffff',x+a*q,y+b*q,z,{s:[1,.72,.8],d:1,rough:.14,vary:.03})
  s.add(k.mesh());return s},
 mailbox(){ // the town again, with a letter box on the pavement
  let s=worlds.town(),k=new Kit;s.fog.near=16;s.fog.far=70
  k.at(3.35,0,-2,0,()=>{k.cyl(.33,.36,.18,10,'#26325f',0,0,0).cyl(.29,.29,1.12,10,'#e4483f',0,.14,0,{ao:.2,vary:.03}).cyl(.35,.35,.1,10,'#b93530',0,1.24,0).cyl(.12,.35,.17,10,'#e4483f',0,1.34,0);k.box(.4,.13,.06,'#b93530',0,1.0,.27).box(.32,.055,.04,'#231544',0,1.035,.292,{vary:0}).box(.34,.2,.03,'#fff3df',0,.72,.3,{vary:0})})
  let t=sign('MAIL',.3,.15,'#b93530');t.position.set(3.35,.82,-1.68);s.add(t);let m=k.mesh();s.add(m);return s},
 bakery(){
  let s=new T.Scene,k=new Kit;s.background=new T.Color('#8ccfc4');lights(s,{sky:'#fff3e2',ground:'#d9a27a',amb:1.95,sunCol:'#ffe6b8',sun:2.7,dir:[-.62,.62,.5],span:6,at:[0,1,-1],soft:3})
  k.box(12,.1,9,'#c98552',0,-.1,0);for(let i=0;i<14;i++)k.box(.86,4.6,.1,i%2?'#8ccfc4':'#7fc4ba',-5.6+i*.86,0,-2.2,{ao:.12})
  for(let y of [1.0,1.72,2.44]){k.box(8.4,.09,.62,'#9a5a30',0,y,-1.86);for(let x of [-3,-1,1,3])k.box(.08,.2,.5,'#7d451b',x,y-.2,-1.9)
   for(let i=0;i<21;i++){let x=-3.95+i*.395,q=Math.floor(rand(i*3+y*11)*4)
    if(q===0)for(let j=0;j<2;j++)k.add(new T.CapsuleGeometry(.075,.4,2,7),j?'#d08a3e':'#e2a24e',x+j*.15-.07,y+.35,-1.95,{rz:(j-.5)*.2,rx:-.16,ao:.12})
    else if(q===1)k.rock(.19,'#d9923f',x,y+.2,-1.82,{s:[1.05,.75,1],rough:.09,ao:.35})
    else if(q===2){k.rock(.17,'#e8b05c',x,y+.19,-1.78,{s:[1,.8,1],rough:.09,ao:.35});k.box(.2,.02,.04,'#fff0c8',x,y+.31,-1.7,{rx:.5})}
    else k.rock(.2,'#b9702e',x,y+.17,-1.84,{s:[1,.6,.9],rough:.1,ao:.35})}}
  k.box(9,.9,.75,'#a8602f',0,0,.78,{ao:.25}).box(9.2,.09,.95,'#f0bd78',0,.9,.78);for(let i=0;i<11;i++)k.box(.7,.62,.05,'#c47a3f',-3.9+i*.78,.14,1.17)
  // basket of croissants, a till and paper bags
  k.at(1.32,.99,.75,0,()=>{k.cyl(.5,.4,.22,10,'#b9793f',0,0,0).cyl(.53,.53,.06,10,'#d99a55',0,.2,0);for(let i=0;i<9;i++){let a=i*2.4,r=.1+.1*(i%3);k.add(new T.TorusGeometry(.13,.065,5,8,3.6),i%2?'#e2a04a':'#cf8636',Math.cos(a)*r*1.4,.3+(i%3)*.06,Math.sin(a)*r,{rx:1.2,rz:a})}})
  k.at(-1.55,.99,.72,.25,()=>{k.soft(.62,.42,.5,.06,'#4bb5ab',0,0,0).box(.44,.2,.06,'#fff3df',0,.42,-.05,{rx:-.3});for(let i=0;i<6;i++)k.box(.1,.05,.08,'#fff',-.17+(i%3)*.17,.25+Math.floor(i/3)*-.1,.26,{vary:0})})
  s.add(k.mesh())
  for(let x of [-1.7,1.9]){let q=new Kit;q.cyl(.02,.02,1.2,5,'#5f3a2a',0,.25,0).cyl(.08,.34,.28,10,'#e4574f',0,0,0);let m=q.mesh({cast:false});m.position.set(x,2.75,.1);s.add(m);let b=new T.Mesh(new T.IcosahedronGeometry(.12,1),new T.MeshBasicMaterial({color:'#fff6cf'}));b.position.set(x,2.74,.1);s.add(b)}
  // window light
  s.rays=[-.9,.35,1.6].map((x,i)=>{let g=new T.PlaneGeometry(.75,7),a=new T.Mesh(g,new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{k:{value:.2}},vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 u;uniform float k;void main(){float a=smoothstep(0.,.3,u.x)*smoothstep(1.,.7,u.x)*smoothstep(0.,.75,u.y);gl_FragColor=vec4(1.,.82,.48,a*k);}'}));a.position.set(x-.8,2.3,-1.0+i*.05);a.rotation.z=-.72;s.add(a);return a})
  return s},
 hall(){
  let s=new T.Scene,k=new Kit;s.background=new T.Color('#fff0d2');s.fog=new T.Fog('#ffeccb',9,30);lights(s,{sky:'#e6f1ff',ground:'#d9a982',amb:1.75,sunCol:'#ffdc9c',sun:3.4,dir:[.62,.62,.28],span:11,at:[0,0,-5],soft:2})
  k.box(5,.1,26,'#e3bd92',0,-.1,-7,{vary:0});for(let i=0;i<9;i++)k.box(.02,.012,26,'#c4966a',-2.2+i*.55,.001,-7);for(let d of [-1,1])k.box(.3,.02,26,'#7fc3b4',d*1.75,.002,-7,{vary:0})
  k.box(.2,3.6,26,'#fdeccb',-2.62,0,-7,{ao:.1}) // left wall
  k.box(.2,2.0,26,'#fdeccb',2.62,0,-7).box(.2,.35,26,'#fdeccb',2.62,3.25,-7);for(let i=0;i<14;i++)k.box(.24,1.4,.42,'#fdeccb',2.62,1.95,5.5-i*1.9)
  for(let i=0;i<13;i++)k.box(.08,1.3,.07,'#fff',2.62,2,4.55-i*1.9).box(.08,.07,1.5,'#fff',2.62,2.6,4.55-i*1.9)
  for(let d of [-1,1])for(let i=0;i<30;i++){let z=5.4-i*.64,x=d*2.32,col=(i+(d>0))%2?'#46b0a7':'#3a9d97';k.box(.44,1.86,.62,col,x,.06,z,{ao:.22,vary:.03});for(let j=0;j<3;j++)k.box(.03,.03,.34,'#1f6b70',x-d*.225,1.5+j*.08,z);k.box(.05,.16,.05,'#eef6f5',x-d*.23,.95,z+.2).box(.03,.12,.24,'#fff6de',x-d*.225,1.28,z);if(i%6===2)k.add(new T.CylinderGeometry(.13,.13,.03,5),'#ffcf3a',x-d*.235,.6,z,{rz:Math.PI/2})}
  for(let d of [-1,1])k.box(.5,.07,26,'#2b7f82',d*2.32,1.92,-7)
  k.box(5.4,3.8,.2,'#fbdcae',0,0,-13,{ao:.15}).box(2.5,2.5,.1,'#9a5f38',0,0,-12.86);for(let d of [-1,1])k.box(1.1,2.3,.1,'#c8674f',d*.58,0,-12.8).box(.6,.9,.05,'#bfe4f5',d*.58,1.2,-12.73)
  k.cyl(.42,.42,.08,16,'#fff',0,2.95,-12.8,{rx:Math.PI/2});k.box(.04,.28,.03,'#26105c',0,3,-12.72).box(.2,.04,.03,'#26105c',.09,2.98,-12.72)
  for(let i=0;i<5;i++)k.box(1.5,.08,.4,'#fff9e6',0,3.5,3-i*3.4)
  k.at(1.72,0,-4.7,0,()=>{k.cyl(.2,.17,.6,8,'#5b86b0',0,0,0).cyl(.22,.22,.06,8,'#3f648c',0,.58,0)})
  s.add(k.mesh());return s}
}
const made={},world=n=>made[n]||(made[n]=Object.assign(worlds[n](),{actors:[]}))

// ---------- cast on cards
class Card{
 constructor(w,h,ox,oy,res){this.m=document.createElement('canvas');this.w=w;this.h=h;this.ox=ox;this.oy=oy;this.res=0
  this.mat=new T.MeshBasicMaterial({transparent:true,alphaTest:.02,side:T.DoubleSide,premultipliedAlpha:true,fog:true})
  this.mesh=new T.Mesh(new T.PlaneGeometry(w/PX,h/PX).translate((w/2-ox)/PX,(oy-h/2)/PX,0),this.mat);this.mesh.castShadow=true;this.size(res||1.5)}
 size(r){if(r===this.res)return;this.res=r;this.m.width=Math.round(this.w*r);this.m.height=Math.round(this.h*r);this.tex?.dispose();this.tex=new T.CanvasTexture(this.m);this.tex.colorSpace=T.SRGBColorSpace;this.tex.anisotropy=4;this.tex.premultiplyAlpha=true;this.mat.map=this.tex;this.mat.needsUpdate=true}
 draw(fn){let hold=c;c=this.m.getContext('2d');c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,this.m.width,this.m.height);c.setTransform(this.res,0,0,this.res,this.ox*this.res,this.oy*this.res);c.lineCap='round';c.lineJoin='round';c.globalAlpha=1;fn();c=hold;this.tex.needsUpdate=true}
}
const blob=(()=>{let m=document.createElement('canvas');m.width=m.height=128;let g=m.getContext('2d'),q=g.createRadialGradient(64,64,4,64,64,62);q.addColorStop(0,'rgba(38,16,80,.62)');q.addColorStop(.55,'rgba(38,16,80,.3)');q.addColorStop(1,'rgba(38,16,80,0)');g.fillStyle=q;g.fillRect(0,0,128,128);let t=new T.CanvasTexture(m);t.colorSpace=T.SRGBColorSpace;return t})()
const cards={}
// put(scene, key, id, {x,y,z,s,res,sq}, pose): draws the pose and stands the card in the scene, facing the camera.
// sq squashes (<0) or stretches (>0) from the feet. rim is [sun side tint, shade side tint].
function put(s,key,id,o,pose){
 let a=cards[key]||(cards[key]=new Card(620,640,310,250));a.size(o.res||1.5)
 a.draw(()=>{typeof id==='function'?id():person(id,{x:0,y:-58,s:1,...pose,shadow:0})
  let [l,r]=o.rim||['#ffd98a40','#4a2f8a30'];c.save();c.globalCompositeOperation='source-atop';c.fillStyle=grad(-190,-150,190,120,l,l.slice(0,7)+'00',r.slice(0,7)+'00',r);c.fillRect(-310,-250,620,640);c.restore()})
 let k=o.s||1,q=o.sq||0,m=a.mesh;m.position.set(o.x,(o.y||0)+252/PX*k*(1+q),o.z);m.scale.set(k*(1-q*.7),k*(1+q),1);m.rotation.set(0,Math.atan2(view.position.x-o.x,view.position.z-o.z),o.rz||0,'YXZ');s.add(m);live.push(m);m.layers.set(o.focus?1:0);if(o.focus)focus.push(m)
 if(o.blob!==0){let b=a.blob||(a.blob=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:blob,transparent:true,depthWrite:false})));b.rotation.x=-Math.PI/2;b.position.set(o.x,(o.ground??.075)+.004,o.z+.02);b.scale.set(1.05*k,.5*k,1);s.add(b);live.push(b)}
 return m}
function card(s,key,w,h,ox,oy,o,fn){let a=cards[key]||(cards[key]=new Card(w,h,ox,oy));a.size(o.res||1.5);a.draw(fn);let m=a.mesh;m.position.set(o.x,o.y,o.z);m.scale.setScalar(o.s||1);m.rotation.set(0,o.ry||0,o.rz||0);m.layers.set(o.focus?1:0);if(o.focus)focus.push(m);s.add(m);live.push(m);return m}

// ---------- numbers you could pick up: solid digits with a white edge and an ink base
const solid={},metal={}
function digits(n){if(solid[n])return solid[n]
 let u=1/DIGITS.cap,X=0,shapes=[],pen=[]
 for(let ch of String(n)){let g=DIGITS.glyphs[ch],p=new T.ShapePath;for(let [o,...v] of g.d){v=v.map((a,i)=>(a+(i%2?0:X))*u);if(o==='M')p.moveTo(...v);if(o==='L')p.lineTo(...v);if(o==='Q')p.quadraticCurveTo(...v);if(o==='C')p.bezierCurveTo(...v)}shapes.push(...p.toShapes());X+=g.w*1.06}
 let ex=(depth,off,z,b=.022)=>{let g=new T.ExtrudeGeometry(shapes,{depth,bevelEnabled:true,bevelThickness:b,bevelSize:b,bevelOffset:off,bevelSegments:3,curveSegments:10});g.translate(-X*u/2,-.5,z);let p=g.attributes.position,a=[];for(let i=0;i<p.count;i++){let v=.72+.4*Math.max(0,Math.min(1,p.getY(i)+.5));a.push(v*1.05,v*v*1.02,v*v)}g.setAttribute('color',new T.Float32BufferAttribute(a,3));return g}
 return solid[n]={gold:ex(.16,-.012,.02),edge:ex(.13,.06,-.05),base:ex(.12,.115,-.15),w:X*u}}
function numeral(s,key,n,o){ // o: x,y,z,h,pop 0..1+,col,spin,focus
 if(o.pop<=0)return
 let id=key+n,g=metal[id];if(!g){let d=digits(n),C=o.col==='grey'?['#c4c0da','#ffffff']:['#ffcb1c','#ffffff'];g=metal[id]=new T.Group
  let front=new T.MeshPhongMaterial({vertexColors:true,color:C[0],shininess:70,specular:o.col==='grey'?'#99a':'#ffe9a0',emissive:o.col==='grey'?'#47435f':'#c46a00',emissiveIntensity:.5,fog:false})
  g.add(new T.Mesh(d.base,new T.MeshLambertMaterial({color:'#2b1266',emissive:'#1c0b4a',fog:false})),new T.Mesh(d.edge,new T.MeshLambertMaterial({color:C[1],emissive:'#8f88a8',fog:false})),new T.Mesh(d.gold,front));for(let m of g.children)m.castShadow=o.cast??true}
 g.position.set(o.x,o.y,o.z);g.scale.setScalar(o.h*o.pop);g.rotation.set(o.tilt||0,Math.atan2(view.position.x-o.x,view.position.z-o.z)+(o.spin||0),o.rz||0,'YXZ');for(let m of g.children)m.layers.set(o.focus?1:0);s.add(g);live.push(g);if(o.focus)focus.push(...g.children);return g}
// Spring for pops: 0 to 1 with overshoot, and the matching spin.
const spring=u=>u<=0?0:1-Math.exp(-7.5*u)*Math.cos(15*u),twirl=u=>u<=0?0:-1.45*Math.exp(-6*u)

// ---------- camera and picture
const view=new T.PerspectiveCamera(35,16/9,.05,300);let live=[],focus=[]
const V=(a,b,k)=>a.map((v,i)=>v+(b[i]-v)*k)
function look(p,t,fov,roll=0){view.position.set(...p);view.up.set(Math.sin(roll),Math.cos(roll),0);view.lookAt(...t);view.fov=fov;view.updateProjectionMatrix();view.updateMatrixWorld()}
const tmp=document.createElement('canvas'),soft=document.createElement('canvas')
function begin(){for(let m of live)m.parent?.remove(m);live=[];focus=[]}
// Draws the scene. blur softens everything except objects marked focus. glow lifts the highlights.
function shoot(s,o={}){
 let w=can.width,h=can.height,q=c;if(gl.domElement.width!==w||gl.domElement.height!==h)gl.setSize(w,h,false)
 q.save();q.setTransform(1,0,0,1,0,0)
 if(o.blur){
  for(let m of focus){m.material.colorWrite=false;m.material.depthWrite=false}view.layers.enable(1);gl.render(s,view) // out of sight but still casting shadows
  for(let m of focus){m.material.colorWrite=true;m.material.depthWrite=true}
  tmp.width=w/4;tmp.height=h/4;let t=tmp.getContext('2d');t.imageSmoothingQuality='high';t.drawImage(gl.domElement,0,0,w/4,h/4);soft.width=w/4+32;soft.height=h/4+32;let f=soft.getContext('2d');f.filter='blur('+o.blur*w/7680+'px)';f.drawImage(tmp,-4,-4,w/4+40,h/4+40);f.filter='none';f.filter='blur('+o.blur*w/7680+'px)';f.drawImage(tmp,16,16);q.imageSmoothingQuality='high';q.drawImage(soft,-64,-64,w+128,h+128)
  let bg=s.background,sk=s.children.filter(m=>m.isMesh&&m.material.side===T.BackSide);s.background=null;view.layers.set(1);gl.shadowMap.autoUpdate=false;gl.render(s,view);gl.shadowMap.autoUpdate=true;s.background=bg;view.layers.set(0);q.drawImage(gl.domElement,0,0)
 }else{view.layers.set(0);gl.render(s,view);q.drawImage(gl.domElement,0,0)}
 let g=o.glow??.2;if(g){tmp.width=w/8;tmp.height=h/8;let t=tmp.getContext('2d');t.filter='blur('+w/240+'px) brightness(.92) contrast(1.35)';t.drawImage(can,0,0,w/8,h/8);q.globalCompositeOperation='soft-light';q.globalAlpha=g*1.6;q.drawImage(tmp,0,0,w,h);q.globalCompositeOperation='screen';q.globalAlpha=g*.55;q.drawImage(tmp,0,0,w,h);q.globalAlpha=1;q.globalCompositeOperation='source-over'}
 q.restore()}
return {worlds,tree,lamp,house,sign,sky,lights,T,PX,gl,Kit,world,put,card,numeral,spring,twirl,look,view,begin,shoot,V,rand,live:m=>live.push(m)}
})()

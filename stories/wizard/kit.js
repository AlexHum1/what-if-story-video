// Timeline, props and effects shared by the wizard story's shots. Times are in seconds and come from the voice.
const {world,put,card,look,begin,shoot,rand,view,spring,T:THREE_}=W3
const at={},len={},loud={};let tEnd=0;for(let [n,w,g,L,e] of LINES){tEnd+=g;at[n]=tEnd;len[n]=L;loud[n]=e;tEnd+=L}
const END=tEnd+(window.TAIL||2.6),end=n=>at[n]+len[n],part=(n,k)=>at[n]+len[n]*k // part: a share of the way through a line
const S=[],shot=(t,fn)=>S.push([t,fn]),before=.18
// Mouth: follows the loudness while one of the lines is spoken, otherwise rests.
const say=(T,rest,...ids)=>{for(let n of ids)if(T>=at[n]&&T<end(n)){let a=loud[n],f=(T-at[n])*25,i=Math.floor(f);return Math.min(1,.05+.95*mix(a[i]||0,a[i+1]||0,f-i))}return rest}
const settle=(u,d)=>u<=0?0:1-Math.exp(-5*u/d)*Math.cos(6.5*u/d),io=(u,a,b)=>ease((u-a)/(b-a))
// Camera that drifts from a towards the target by push, and sideways by side, over the shot.
const hold=(u,d,p,t,fov=35,push=.07,side=0,roll=0)=>{let q=ease(.08+.84*u/d)*.9+.05*u/d;look([p[0]+(t[0]-p[0])*push*q+side*q,p[1]+(t[1]-p[1])*push*q,p[2]+(t[2]-p[2])*push*q],t,fov,roll)}
const V3=(a,b,k)=>a.map((v,i)=>v+(b[i]-v)*k),glide=(q,a,b)=>look(V3(a[0],b[0],q),V3(a[1],b[1],q),mix(a[2],b[2],q))
const Z=(s,o,pose)=>put(s,o.key||'zip','zippzy',{res:2.6,ground:o.y||0,...o},pose),P=(s,id,o,pose)=>put(s,o.key||id,id,{res:2,ground:o.y||0,...o},pose)
const walkY=T=>Math.abs(Math.sin(T*9))*.03,swing=(T,w=78)=>({legs:'walk',lh:[-w+14*Math.sin(T*9),190],rh:[w+14*Math.sin(T*9),190]})
// Additive light spots
W3.halo=(()=>{let m=document.createElement('canvas');m.width=m.height=128;let g=m.getContext('2d'),q=g.createRadialGradient(64,64,0,64,64,64);q.addColorStop(0,'#fff');q.addColorStop(.25,'rgba(255,255,255,.55)');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.fillRect(0,0,128,128);return new THREE_.CanvasTexture(m)})()
const halos=[];let nHalo=0
function halo(s,x,y,z,size,col='#ffd24a',op=.8,add=true){let m=halos[nHalo];if(!m){m=halos[nHalo]=new THREE_.Sprite(new THREE_.SpriteMaterial({map:W3.halo,transparent:true,depthWrite:false}))}nHalo++
 m.material.blending=add?THREE_.AdditiveBlending:THREE_.NormalBlending;m.material.color.set(col);m.material.opacity=op;m.scale.setScalar(size);m.position.set(x,y,z);m.layers.set(0);s.add(m);W3.live(m);return m}
// Solid props, built once per key
const made={}
function prop(s,key,name,o){let m=made[key];if(!m){let r=PROPS[name];m=made[key]=r.make?r.make():(()=>{let k=new W3.Kit;r(k);return k.mesh()})()}
 m.position.set(o.x||0,o.y||0,o.z||0);m.rotation.set(o.rx||0,o.ry||0,o.rz||0,'YXZ');typeof o.s==='object'?m.scale.set(...o.s):m.scale.setScalar(o.s||1);m.traverse(q=>q.layers.set(0));s.add(m);W3.live(m);return m}
const basic=(geo,col,o={})=>new THREE_.Mesh(geo,new THREE_.MeshBasicMaterial({color:col,...o}))
const PROPS={
 meatball:k=>k.rock(.095,'#8f4a26',0,0,0,{d:2,rough:.16,ao:.3,vary:.12}),
 noodles:k=>{for(let i=0;i<16;i++)k.add(new THREE.TorusGeometry(.1+.07*rand(i),.014,5,14,3+3*rand(i+3)),i%4===1?'#e0533a':'#ffd98a',(rand(i+7)-.5)*.16,(rand(i+11)-.5)*.13,(rand(i+13)-.5)*.16,{rx:rand(i+20)*6,ry:rand(i+30)*6,vary:.03})},
 milk:k=>{k.box(.15,.22,.15,'#fff',0,-.14,0,{vary:.01}).box(.155,.08,.155,'#5aa7e0',0,-.08,0).add(new THREE.CylinderGeometry(.02,.11,.09,4),'#5aa7e0',0,.125,0,{ry:.785}).box(.15,.05,.02,'#fff',0,.16,0)},
 drop:k=>k.rock(.05,'#fff',0,0,0,{d:1,rough:.1}),
 tray:k=>k.soft(.62,.04,.44,.02,'#ff8f6b',0,0,0).box(.52,.012,.34,'#ffb08a',0,.04,0),
 plate:k=>k.cyl(.17,.1,.035,16,'#fff',0,0,0),
 bag:k=>k.soft(.42,.4,.26,.1,'#9a77d8',0,0,0).soft(.3,.2,.08,.03,'#7a57b8',0,.05,.15),
 pot:{make(){let k=new W3.Kit;k.cyl(.44,.38,.46,18,'#454a68',0,0,0,{ao:.2}).cyl(.47,.47,.05,18,'#686e92',0,.44,0);for(let d of [-1,1])k.box(.16,.06,.16,'#686e92',d*.5,.32,0);let g=new THREE.Group;g.add(k.mesh())
  let m=document.createElement('canvas');m.width=m.height=512;let h=c;c=m.getContext('2d');c.lineCap='round';dot(256,256,256,radial(256,256,256,'#d98bff','#a24be0','#6f2bb0'));for(let j=0;j<3;j++){let d='';for(let i=0;i<60;i++){let a=j*2.09+i*.1,r=12+i*3.9;d+=(i?'L':'M')+(256+Math.cos(a)*r)+' '+(256+Math.sin(a)*r)}path(d,null,'#f0c4ff',20);path(d,null,'#fff',6)}c=h
  let t=new THREE.CanvasTexture(m);t.colorSpace=THREE.SRGBColorSpace;let q=basic(new THREE.CircleGeometry(.42,28),'#fff',{map:t});q.rotation.x=-Math.PI/2;q.position.y=.496;g.add(q);g.soup=q;return g}},
 trivet:k=>k.cyl(.36,.36,.03,14,'#c8935a',0,0,0),
 spoon:k=>k.cyl(.022,.022,.8,7,'#b9793f',0,0,0).rock(.075,'#b9793f',0,0,0,{s:[1,1.2,.5]}),
 jar:{make(){let g=new THREE.Group,a=new THREE.Mesh(new THREE.CylinderGeometry(.13,.13,.3,14),new THREE.MeshPhongMaterial({color:'#cfeaff',transparent:true,opacity:.36,shininess:120,depthWrite:false}));a.position.y=.15;let k=new W3.Kit;k.cyl(.1,.09,.08,10,'#a5633a',0,.29,0).cyl(.135,.135,.02,14,'#9fb4c8',0,0,0);g.add(a,k.mesh());return g}},
 bub:{make(){return basic(new THREE.IcosahedronGeometry(.045,2),'#d98bff')}},
 spark:{make(){return basic(new THREE.IcosahedronGeometry(.045,1),'#fffbe0')}},
 broom:k=>k.cyl(.022,.022,1.25,7,'#b9793f',0,.3,0).cyl(.05,.05,.06,8,'#e4574f',0,.28,0).cyl(.05,.2,.34,9,'#e8a53a',0,-.05,0,{ao:.3,vary:.12}),
 chair:k=>{k.soft(.44,.05,.44,.02,'#4fb7b0',0,.42,0).soft(.44,.42,.05,.02,'#4fb7b0',0,.5,-.2);for(let a of [-.18,.18])for(let b of [-.18,.18])k.box(.04,.42,.04,'#5b5f7d',a,0,b)},
 square:k=>{for(let i=0;i<4;i++)k.soft(.62-.02*i,.075,.52-.02*i,.035,i%2?'#ffe08a':'#fff3cf',0,i*.072,0)},
 greysquare:k=>{for(let i=0;i<4;i++)k.soft(.62-.02*i,.075,.52-.02*i,.035,i%2?'#5d6178':'#8a8fa3',0,i*.072,0);for(let i=0;i<2;i++)k.cyl(.03,.03,.015,8,'#26283a',-.1+i*.2,.29,.1);k.soft(.3,.05,.22,.02,'#4a4d5e',0,.29,-.06)},
 apple:k=>k.rock(.1,'#e4483f',0,0,0,{d:2,rough:.06}).box(.015,.08,.015,'#8a5a3c',0,.08,0),
 lettuce:k=>k.rock(.15,'#7cc75c',0,0,0,{d:1,rough:.4}),
 dish:k=>k.cyl(.19,.11,.03,16,'#fff',0,0,0).cyl(.13,.13,.034,16,'#9ac4f0',0,0,0),
 log:k=>k.box(.5,.09,.66,'#7a3fa0',0,0,0).box(.46,.07,.64,'#fff6e0',.02,.01,0).add(new THREE.CylinderGeometry(.09,.09,.02,5),'#ffcb32',0,.095,0),
 mug:k=>k.cyl(.07,.06,.15,10,'#ffcb32',0,0,0).add(new THREE.TorusGeometry(.045,.012,5,10),'#ffcb32',.08,.08,0),
 fort:k=>{k.box(.06,1.7,.06,'#b9793f',-1.3,0,-.4).box(.06,1.7,.06,'#b9793f',1.3,0,-.4).box(.06,2,.06,'#b9793f',0,0,-.5)
  let g=new THREE.PlaneGeometry(3.2,1.9,14,8),p=g.attributes.position;for(let i=0;i<p.count;i++){let x=p.getX(i),y=p.getY(i)+.95,h=1.95-Math.abs(x)*.28,q=1-y/1.9;p.setXYZ(i,x*(1+.12*q),y/1.9*h,-.5+q*1.0+.06*Math.sin(x*6)*q)}g.computeVertexNormals();k.add(g,'#ffcb32',0,0,-.1,{vary:.05});for(let i=0;i<5;i++)k.soft(.5,.3,.3,.1,['#ff8f9c','#5aa7e0','#7cc75c','#fff','#9a77d8'][i],-1.2+i*.6,0,1.05)}
}
// A bed sheet: fold 0 is full size, 1 is a quarter. sag and flap keep it alive.
let sheetMesh
function sheet(s,o){let m=sheetMesh;if(!m){m=sheetMesh=new THREE.Mesh(new THREE.PlaneGeometry(1,1,18,12),new THREE.MeshLambertMaterial({color:'#fff3cf',side:THREE.DoubleSide,flatShading:true}));m.castShadow=m.receiveShadow=true;let k=document.createElement('canvas');k.width=k.height=256;let h=c;c=k.getContext('2d');box(0,0,256,256,0,'#fff3cf');for(let i=0;i<5;i++)for(let j=0;j<4;j++)star(30+i*50,36+j*62,13,{r:i});c=h;let t=new THREE.CanvasTexture(k);t.colorSpace=THREE.SRGBColorSpace;m.material.map=t}
 let p=m.geometry.attributes.position,i=0,w=o.w,h=o.h;for(let b=0;b<=12;b++)for(let a=0;a<=18;a++){let u=a/18-.5,v=.5-b/12,sag=(o.sag??.18)*(1-4*u*u);p.setXYZ(i++,u*w,v*h-sag*(.4+.6*(.5+v)),(o.wave??.07)*Math.sin(u*9+o.t*4+v*4)*(1.1-v))}
 p.needsUpdate=true;m.geometry.computeVertexNormals();m.position.set(o.x||0,o.y,o.z||0);m.rotation.set(o.rx||0,o.ry||0,o.rz||0);m.material.color.set(o.col||'#fff');s.add(m);W3.live(m);return m}
// Where a point of the world falls on the 1200 by 675 picture, for drawing on top
const proj=(x,y,z)=>{let v=new THREE.Vector3(x,y,z).project(view);return [600+v.x*600,337.5-v.y*337.5]}
const starCard=(s,key,x,y,z,k=1,o={})=>card(s,key,150,150,75,75,{x,y,z,s:k,res:o.res||2,rz:o.r||0},()=>star(0,0,58,{face:1,...o}))
function bolt(a,b,T,col='#aab0c8',w=1){let n=9,P=[];for(let i=0;i<=n;i++){let k=i/n,j=i&&i<n?1:0,q=Math.floor(T*14);P.push([mix(a[0],b[0],k)+j*(rand(i+q)-.5)*70,mix(a[1],b[1],k)+j*(rand(i*3+q)-.5)*70])}c.lineJoin='miter';let d='M'+P.map(p=>p.join(' ')).join('L');path(d,null,col+'55',46*w);path(d,null,K,24*w);path(d,null,col,14*w);path(d,null,'#fff',5*w);c.lineJoin='round'}
function rays(x,y,T,col='#ffffff',n=26,op=.5){c.save();c.globalAlpha=op;for(let i=0;i<n;i++){let a=i/n*6.283+rand(i+Math.floor(T*12))*.2,r=330+120*rand(i*7+Math.floor(T*12)),w=.018+.02*rand(i);path(`M${x+Math.cos(a)*r} ${y+Math.sin(a)*r}L${x+Math.cos(a-w)*1300} ${y+Math.sin(a-w)*1300}L${x+Math.cos(a+w)*1300} ${y+Math.sin(a+w)*1300}Z`,col)}c.restore()}
const tint=(col,op)=>{c.save();c.globalAlpha=op;box(0,0,1200,675,0,col);c.restore()}
const flash=(u,d=.25,col='#fff')=>u>=0&&u<d&&tint(col,(1-u/d)*.85)
const level=(s,a=1,b=1,sky,sun)=>s.level?.(a,b,sky,sun),lampAt=(s,x,y,z,i,col='#ffc35a')=>{s.lamp.position.set(x,y,z);s.lamp.intensity=i;s.lamp.color.set(col)}
const smoke=(s,key,x,y,z,k,T,op=.8,col='#8f93ab')=>{for(let i=0;i<7;i++){let a=i*.9+T*.6;halo(s,x+Math.cos(a)*k*.35,y+Math.sin(a*1.3)*k*.3,z+.02*i,k*(.7+.3*rand(i)),col,op*.5,false)}}

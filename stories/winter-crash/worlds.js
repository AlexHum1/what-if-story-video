// The winter mountains, the plane, the wreck and its cabin. Needs ../numbers-3d/world.js and ../wizard/kit.js.
;(()=>{const {worlds,Kit,T,rand,sky,lights}=W3
const lit=(s,o)=>{lights(s,o);s.level=(a=1,b=1)=>{s.hemi.intensity=o.amb*a;s.sun.intensity=o.sun*b};s.lamp=new T.PointLight('#ff9a3c',0,12,1.2);s.lamp.layers.enableAll();s.add(s.lamp)}
const hash=(x,z)=>rand(x*57.31+z*131.7),sm=t=>t*t*(3-2*t)
const vnoise=(x,z)=>{let i=Math.floor(x),j=Math.floor(z),u=sm(x-i),v=sm(z-j),m=(a,b,k)=>a+(b-a)*k;return m(m(hash(i,j),hash(i+1,j),u),m(hash(i,j+1),hash(i+1,j+1),u),v)}
const ridge=(x,z)=>{let a=1,f=1,h=0,w=1;for(let i=0;i<5;i++){let r=(1-Math.abs(2*vnoise(x*f+i*17,z*f+i*31)-1))**2;h+=r*a*w;w=Math.min(1,r*1.6);a*=.5;f*=2.07}return h}
// Facets are rock where the ground is steep and snow where it is not.
function ground(o){let g=new T.PlaneGeometry(o.w,o.d,o.nx,o.nz).rotateX(-Math.PI/2).toNonIndexed(),p=g.attributes.position,n=p.count,col=new Float32Array(n*3),A=new T.Color(o.snow),B=new T.Color(o.shade),R=new T.Color(o.rock),q=new T.Color
 for(let i=0;i<n;i++){let x=p.getX(i)+(o.x||0),z=p.getZ(i)+(o.z||0);p.setXYZ(i,x,o.h(x,z),z)}g.computeVertexNormals();let N=g.attributes.normal
 for(let i=0;i<n;i+=3){let y=N.getY(i),k=rand(i);y<(o.steep??.62)+.1*(k-.5)?q.copy(R).multiplyScalar(.8+.4*k):q.copy(B).lerp(A,Math.min(1,.35+.65*y*k**.3));for(let j=0;j<3;j++)col.set([q.r,q.g,q.b],(i+j)*3)}
 g.setAttribute('color',new T.BufferAttribute(col,3));let m=new T.Mesh(g,new T.MeshLambertMaterial({vertexColors:true,flatShading:true}));m.receiveShadow=true;m.castShadow=!!o.cast;return m}
const step=(a,b,x)=>sm(Math.max(0,Math.min(1,(x-a)/(b-a))))
// Height of the snow where the plane came down
const siteH=W3.siteH=(x,z)=>{let near=.5*vnoise(x*.16+9,z*.16+4)-.28+.1*vnoise(x*.7,z*.7),far=Math.max(step(13,70,-z),step(30,90,Math.abs(x))*.8);return near*(1-step(9,3,Math.hypot(x*.7,z))*.8)+far*(ridge(x*.021+3.3,z*.021+1.7)*34-5)}
const PAL={dayz:{sky:['#7f96ad','#b3c1cd','#d9dfe3'],fog:'#c3ced7',near:22,end:150,snow:'#f4f8fc',shade:'#b9cadb',rock:'#59606e',light:{sky:'#dbe6f2',ground:'#a9b8ca',amb:1.7,sunCol:'#fff1dc',sun:2.0,dir:[-.5,.55,.5],soft:4}},
 storm:{sky:['#5d6c7e','#8c9aa9','#a9b4be'],fog:'#9aa7b4',near:9,end:78,snow:'#e3ebf3',shade:'#a3b3c5',rock:'#4c5361',light:{sky:'#c6d3e2',ground:'#8c9cb0',amb:1.65,sunCol:'#dfe8f2',sun:1.1,dir:[-.4,.7,.4],soft:5}},
 night:{sky:['#070c18','#101a2e','#1e2c45'],fog:'#16233a',near:12,end:95,snow:'#93a9c9',shade:'#54698d',rock:'#222b3d',light:{sky:'#7187b3',ground:'#26344f',amb:.95,sunCol:'#a9bfe6',sun:.8,dir:[-.4,.75,.5],soft:4}},
 dawn:{sky:['#4a5f80','#b08f94','#f0bd92'],fog:'#c9a79c',near:26,end:170,snow:'#fbeee6',shade:'#a9adc9',rock:'#5a5566',light:{sky:'#c3cde4',ground:'#a89aa8',amb:1.4,sunCol:'#ffc594',sun:2.6,dir:[.75,.3,.3],soft:3}}}
const site=o=>()=>{let s=new T.Scene,k=new Kit;s.fog=new T.Fog(o.fog,o.near,o.end);s.add(sky(...o.sky));lit(s,{span:11,at:[0,0,0],...o.light})
 s.add(ground({w:300,d:200,nx:130,nz:88,z:-70,h:(x,z)=>siteH(x,z)-(Math.abs(x)<22&&z>-15?1:0),...o}));s.add(ground({w:46,d:44,nx:74,nz:70,z:6,h:siteH,steep:.3,...o,rock:o.shade}))
 for(let [x,z,r] of [[-9,-7,1.4],[-7.4,-8.2,.9],[8.5,-9,1.7],[10.4,-7.4,.9],[-13,-3,.8],[6.6,-10,.8]]){k.rock(r,o.rock,x,siteH(x,z)+r*.15,z,{d:1,rough:.35,vary:.2});k.rock(r*.82,o.snow,x,siteH(x,z)+r*.62,z,{s:[1.05,.5,1.05],d:2,rough:.1})}
 s.add(k.mesh());return s}
for(let n in PAL)worlds[n]=site(PAL[n])
// In the air, above the peaks
worlds.flight=()=>{let o=PAL.storm,s=new T.Scene,k=new Kit;s.fog=new T.Fog('#8795a5',14,150);s.add(sky('#46536a','#75849a','#97a4b2'));lit(s,{span:9,at:[0,0,0],...o.light,sun:1.9,amb:1.5});s.add(ground({w:460,d:260,nx:150,nz:90,z:-90,h:(x,z)=>ridge(x*.017+5,z*.017+8)*46-62,...o}))
 for(let i=0;i<26;i++)k.rock(5+7*rand(i),'#8f9cad',-170+340*rand(i+40),-22+9*rand(i+9),-30-90*rand(i+70),{s:[2,.4,1.2],d:1,vary:.04});s.add(k.mesh({cast:false}));return s}

// ---------- the plane: a tube of flat panels along x, nose towards -x. ang 0 is the top, a quarter turn is the camera side.
const NA=12
function tube(k,o){let L=o.len;for(let i=0;i<o.n;i++)for(let j=0;j<NA;j++){let a=j/NA*Math.PI*2;if(o.skip?.(i,j))continue;let R=typeof o.R==='function'?o.R(i):o.R,x=o.x+(i+.5)*L,b=o.bend?.(i,j)||0;k.box(L*1.01,.05,2*Math.PI*R/NA*1.06,o.col(i,j),x,o.y+Math.cos(a)*(R+b),(o.z||0)+Math.sin(a)*(R+b),{rx:a,rz:b*1.6,vary:.04})}}
const WHITE='#e4e8ec',RED='#a63b36',GLASS='#22303f'
const paintjob=(i,j)=>j===3||j===9?RED:WHITE
function nose(k){k.cyl(.5,.8,1.25,12,WHITE,-4.05,-.625,0,{rz:Math.PI/2}).cyl(.28,.5,.35,12,RED,-4.8,-.17,0,{rz:Math.PI/2});for(let d of [-1,1])k.box(.7,.12,.1,'#2a2f38',-4.1,-.35,d*.72);k.box(.08,.62,1.15,GLASS,-3.28,.34,0,{rz:-.5,vary:0});for(let d of [-1,1])k.box(.62,.42,.05,GLASS,-2.9,.26,d*.75,{rx:-d*.3,vary:0})}
const windows=(k,skip)=>{for(let i=0;i<5;i++)for(let d of [-1,1])if(!skip?.(i,d))k.soft(.36,.36,.05,.02,GLASS,-1.95+i*.78,.14,d*.79,{rx:-d*.35,vary:0})}
function tail(k){tube(k,{n:4,len:.62,x:1.9,y:.08,R:i=>.74-i*.15,col:paintjob});k.box(.95,1.5,.09,RED,4,.3,0,{rz:.32}).box(.8,.07,2.9,WHITE,4,.3,0)}
const wing=(k,z0,z1,x=-1.1,y=.84)=>{k.box(1.45,.14,Math.abs(z1-z0),WHITE,x,y,(z0+z1)/2).box(1.46,.15,.5,RED,x,y,z1-Math.sign(z1)*.25).box(.35,.16,Math.abs(z1-z0)*.9,'#c3c9d0',x+.62,y-.01,(z0+z1)/2)}
Object.assign(PROPS,{
 plane:k=>{tube(k,{n:7,len:.78,x:-3.45,y:0,R:.8,col:paintjob});nose(k);windows(k);tail(k);wing(k,.2,5.4);wing(k,-.2,-5.4);for(let d of [-1,1])k.cyl(.05,.05,2.5,6,'#9aa2ad',-1.1,-.95,d*1.75,{rx:d*1.02}).box(1.5,.12,.3,'#5d6470',-1.6,-1.5,d*1.0).box(.08,.8,.08,'#9aa2ad',-1.6,-1.4,d*.85)},
 blades:k=>{for(let i=0;i<3;i++)k.at(0,0,0,0,()=>k.add(new T.BoxGeometry(.07,1.25,.17),'#2a2f38',0,.62*Math.cos(i*2.094),.62*Math.sin(i*2.094),{rx:i*2.094}));k.cyl(.0,.2,.4,10,RED,-.15,-.2,0,{rz:Math.PI/2})},
 disk:{make(){let p=basic(new THREE.CircleGeometry(1.28,28),'#e9eef4',{transparent:true,opacity:.2,side:THREE.DoubleSide,depthWrite:false});p.rotation.y=Math.PI/2;let g=new THREE.Group;g.add(p);return g}},
 // Nose down in the snow, roof torn open towards the camera, tail and one wing gone
 wreck:k=>{tube(k,{n:7,len:.78,x:-3.45,y:0,R:.8,skip:(i,j)=>(i>=3&&i<=5&&(j<=2||j===11))||(i===4&&j===3)||(i===6&&(j%3===1)),bend:(i,j)=>(i===2||i===6)&&j<4?.09:0,col:(i,j)=>j>=4&&j<=8&&i>2?'#c4cad1':paintjob(i,j)});nose(k);windows(k,(i,d)=>d>0&&i>1&&i<4);k.box(3.6,.06,1.3,'#4a505c',-.2,-.45,0);wing(k,-.2,-4.6);k.at(-1.1,0,0,0,()=>k.box(1.3,.14,.9,'#b7bec7',0,.72,.7,{rx:.5}))
  for(let i=0;i<3;i++)k.soft(.5,.12,.5,.04,'#4d5f75',-1.6+i*1.1,-.36,-.2).soft(.12,.7,.5,.04,'#4d5f75',-1.32+i*1.1,-.36,-.2);for(let i=0;i<9;i++)k.box(.03,.35+.3*rand(i),.02,'#2a2f38',.1+.25*i,.4-.3*rand(i+3),.62-.1*rand(i),{rz:rand(i)*2-1})
  for(let i=0;i<13;i++)k.rock(.45+.35*rand(i),'#f0f5fa',-4.3+i*.5,-.98+.12*rand(i+4),.55+.35*rand(i+9)*(i<3?-1:1),{s:[1.4,.55,1],d:2,rough:.08});k.rock(1.1,'#f0f5fa',-4.7,-.75,0,{s:[1.1,.7,1.1],d:2,rough:.08}).rock(.7,'#f0f5fa',-2.4,.78,-.1,{s:[1.6,.22,.8],d:2,rough:.08})},
 tailpiece:k=>{tail(k);k.rock(1,'#f0f5fa',2.2,-.8,.2,{s:[1.4,.5,1],d:2,rough:.08})},
 wingpiece:k=>{k.box(1.45,.14,4.6,WHITE,0,0,0).box(1.46,.15,.5,RED,0,0,2.05).box(.35,.16,4.2,'#c3c9d0',.62,0,0);for(let i=0;i<5;i++)k.box(.3,.1,.5*rand(i),'#8c939e',-.55+i*.28,.02,-2.4)},
 trench:k=>{for(let i=0;i<26;i++)for(let d of [-1,1])k.rock(.3+.25*rand(i+d*9),'#e3ebf4',i*.62,-.1+.05*rand(i),d*(1.05+.25*rand(i+3))+.5*Math.sin(i*.2),{s:[1.3,.6,.8],d:1,rough:.2})},
 clod:k=>k.rock(.16,'#f3f7fb',0,0,0,{d:1,rough:.3}),
 heli:k=>{k.rock(.85,'#c9502f',0,0,0,{s:[1.45,.95,.9],d:2,rough:.02}).rock(.7,GLASS,-.62,.05,0,{s:[1.05,.85,.98],d:2,rough:.02}).cyl(.1,.3,3,8,'#c9502f',2.3,-1.4,0,{rz:-Math.PI/2,}).box(.45,1,.08,'#e4e8ec',3.75,-.05,0,{rz:-.35}).box(.5,.35,.5,'#5d6470',.1,.75,0).cyl(.05,.05,.35,6,'#2a2f38',.1,1.05,0);for(let d of [-1,1])k.box(2.4,.07,.08,'#2a2f38',0,-1.15,d*.6).box(.06,.45,.06,'#2a2f38',-.6,-1.1,d*.55).box(.06,.45,.06,'#2a2f38',.6,-1.1,d*.55)},
 rotor:k=>{for(let i=0;i<2;i++)k.box(7.4,.04,.22,'#2a2f38',0,0,0,{ry:i*1.571})},
 pyre:k=>{for(let i=0;i<4;i++)k.soft(.55,.13,.5,.04,['#4d5f75','#3e4d60'][i%2],-.4+.27*i,.05+.1*(i%2),.1*Math.sin(i*3),{rz:.5*Math.sin(i*2.3),ry:i});for(let i=0;i<5;i++)k.box(.45,.02,.34,'#d9d2be',-.6+.3*i,.12+.05*i,.32*Math.cos(i*2),{rx:.4*Math.sin(i),rz:.4*Math.cos(i*3),ry:i});k.add(new T.TorusGeometry(.3,.1,7,14),'#22252c',.35,.18,.3,{rx:1.3})},
 flame:{make(){let g=new THREE.Group;for(let [r,h,q] of [[.24,.8,'#ff6a2a'],[.17,.58,'#ffb02e'],[.09,.36,'#fff0a0']]){let m=basic(new THREE.ConeGeometry(r,h,6),q);m.position.y=h/2;m.position.z=r===.24?0:.1;g.add(m)}return g}},
 seat:k=>k.soft(.62,.16,.6,.05,'#4d5f75',0,.34,0).soft(.62,.85,.14,.05,'#4d5f75',0,.42,-.28,{rx:-.12}).soft(.4,.22,.12,.05,'#5d7189',0,1.22,-.37).box(.5,.34,.4,'#2a2f38',0,0,0),
 pack:k=>k.soft(.42,.5,.26,.08,'#4f6b4c',0,0,0).soft(.3,.2,.1,.04,'#3b5239',0,.06,.15).box(.05,.5,.02,'#22252c',-.12,0,.14).box(.05,.5,.02,'#22252c',.12,0,.14),
 torch:k=>k.cyl(.035,.035,.2,8,'#22252c',0,-.1,0,{rz:Math.PI/2}).cyl(.055,.035,.07,8,'#c9ccd4',.13,-.035,0,{rz:-Math.PI/2}),
 headset:k=>k.add(new T.TorusGeometry(.13,.018,5,14,Math.PI),'#22252c',0,0,0).rock(.06,'#2f343e',-.13,-.02,0,{s:[.6,1,1]}).rock(.06,'#2f343e',.13,-.02,0,{s:[.6,1,1]}).box(.15,.012,.012,'#22252c',-.07,-.09,.05),
})
// ---------- the cabin from inside: the near side is cut away. Floor at y 0, cockpit at the left end.
const cabin=o=>()=>{let p=PAL[o.pal],s=new T.Scene,k=new Kit;s.fog=new T.Fog(p.fog,o.broken?7:20,o.broken?40:80);s.add(sky(...p.sky));lit(s,{span:5,at:[0,.8,0],...p.light,amb:p.light.amb*o.amb,sun:p.light.sun*o.sun,dir:o.dir||[.12,.95,.28]})
 let wall=['#b9b3a8','#a8a298','#9b968e'],hole=(i,j)=>o.broken&&i>=5&&i<=8&&(j===0||j===11||j===1||(j===10&&i>5&&i<8))
 tube(k,{n:13,len:.62,x:-4,y:.82,R:1.3,skip:(i,j)=>(j>=1&&j<=5)||hole(i,j),bend:(i,j)=>o.broken&&(i===4||i===9)&&(j>9||j<1)?-.12:0,col:(i,j)=>j===6||j===7?'#4a505c':j===8?'#8d8b88':wall[(i+j)%3]})
 k.box(8.1,.08,2.3,'#565b66',0,-.08,.1);for(let i=0;i<14;i++)k.cyl(.028,.028,8,5,'#7a7f88',4,-0+.82+1.24*Math.cos(-1.2+.0*i),-1.17,{rz:Math.PI/2})
 for(let i=0;i<14;i++){let x=-4+i*.62;for(let j of [8,9,10,11]){if(hole(i,j)||hole(i-1,j))continue;let a=j/NA*6.283;k.box(.06,.07,.68,'#7f7c78',x,.82+Math.cos(a)*1.24,Math.sin(a)*1.24,{rx:a})}}
 s.glass=new T.MeshBasicMaterial({color:o.win,fog:false});for(let i=0;i<5;i++){let m=new T.Mesh(new T.PlaneGeometry(.36,.42),s.glass),x=-2.45+i*1.24;m.position.set(x,1.08,-1.17);m.rotation.x=.1;s.add(m);for(let d of [-1,1])k.box(.05,.52,.06,'#d5d0c6',x+d*.2,.82,-1.16).box(.45,.05,.06,'#d5d0c6',x,1.06+d*.23,-1.16)}
 // cockpit end
 k.box(.5,.95,2,'#2f343e',-3.9,0,-.1).box(.32,.3,1.9,'#3d434f',-3.72,.95,-.1,{rz:.2});for(let i=0;i<4;i++)k.cyl(.09,.09,.04,12,'#0f1216',-3.53,1.05,-.8+i*.4,{rz:1.37}).cyl(.075,.075,.05,12,'#6d7682',-3.53,1.05,-.8+i*.4,{rz:1.37});k.cyl(.03,.03,.5,6,'#22252c',-3.35,.62,-.35,{rz:-1}).box(.05,.24,.34,'#22252c',-3.12,.8,-.35)
 let w=new T.Mesh(new T.PlaneGeometry(2.2,1),new T.MeshBasicMaterial({color:o.win,fog:false}));w.rotation.y=Math.PI/2;w.position.set(-4.02,1.6,-.1);s.add(w);for(let z of [-.8,-.1,.6])k.box(.07,.9,.07,'#3d434f',-3.95,1.2,z)
 k.box(.06,2,2.3,'#8d8b88',4.02,0,-.1)
 if(o.broken){for(let i=0;i<34;i++){let x=-3.6+7.2*rand(i),n=Math.exp(-(((x-.1)/1.5)**2));k.rock(.16+.3*n*rand(i+4)+.1,'#e9f0f8',x,-.06,-.95+1.0*rand(i+30)*(.4+n*.5),{s:[1.5,.5+.5*n,1],d:2,rough:.07})}for(let i=0;i<9;i++)k.rock(.24,'#e9f0f8',-3.75,.98+.1*rand(i),-.95+i*.22,{s:[1.1,.6,1],d:2,rough:.07})
  for(let i=0;i<8;i++)k.cyl(.012,.012,.3+.35*rand(i),4,['#22252c','#a63b36','#c9a03f'][i%3],-1.0+rand(i)*2.8,1.45+.25*rand(i+5),-.75+.3*rand(i+8),{rz:(rand(i+2)-.5)*1.2});s.add(ground({w:120,d:70,nx:40,nz:26,z:-45,h:(x,z)=>ridge(x*.02+3,z*.02+1)*22-7,...p}))}
 s.add(k.mesh());return s}
worlds.cabinfly=cabin({pal:'storm',amb:.75,sun:.35,win:'#aab7c5',dir:[-.4,.5,.75]})
worlds.cabinday=cabin({pal:'dayz',amb:.72,sun:.95,win:'#dfe9f3',broken:1})
worlds.cabinnight=cabin({pal:'night',amb:.62,sun:.7,win:'#2c3f60',broken:1})
worlds.cabindawn=cabin({pal:'dawn',amb:.7,sun:.8,win:'#f3c79f',broken:1})
})()

// The first 10 seconds of "The Number" in 3D worlds. Times come from the voice (../numbers/story.js), so new narration moves the picture.
const demo3d=(()=>{
const {world,put,card,numeral,spring,twirl,look,begin,shoot,V,rand,view}=W3
const END=10.0
Object.assign(cast,{ // more passers-by for deep crowds
 e:{...cast.b,hair:'curls',hairCol:'#3a2430',top:'#f2913d',topDark:'#c0641d',topLight:'#ffc182'},f:{...cast.a,hairCol:'#a5522d',top:'#4d9fd6',topDark:'#2f6f9f',topLight:'#93cdf0'},
 g:{...cast.d,hair:'short',hairCol:'#2f2a44',top:'#f0c23b',topDark:'#bd8d17',topLight:'#ffe38a'},h:{...cast.a,hairCol:'#d9a441',top:'#7fbf6a',topDark:'#548f42',topLight:'#b4e3a2'}})
const walk=(T,f=1.43)=>Math.abs(Math.sin(T*9)) // feet move at 9 rad/s, so the body rises twice a cycle
// Settles with a little overshoot. Used for every hand, head and camera stop.
const settle=(u,d)=>u<=0?0:1-Math.exp(-5*u/d)*Math.cos(6.5*u/d)
function back(o={}){ // the hero from behind
 group(0,-58,1,()=>{torso(cast.you);path('M-58 92Q0 150 58 92Q48 66 0 70Q-48 66 -58 92Z',cast.you.topDark,K,6)
  limb(-54,112,-92,150,-80,206,32,cast.you.top,cast.you.topDark,cast.you.topLight);limb(54,112,92,150,80,206,32,cast.you.top,cast.you.topDark,cast.you.topLight)
  group(0,o.bob||0,1,()=>{for(let d of [-1,1])oval(d*90,8,13,18,'#fff',K,5);dot(0,0,90,radial(-26,-34,96,'#fff','#fdf9ff','#e6dbf6'),K,6);c.save();c.scale(-1,1);hairFront('tuft',cast.you,0);c.restore();},o.tilt||0)})}
const S=[
[0,(u,d,T)=>{ // down over the roofs to a boy on a skateboard
 let s=world('town'),q=ease(u/(d*.92)),z=-7.6+u*3.7,sway=Math.sin(T*3.1);s.sunAt(0,0,z-4)
 look([mix(2.9,.95,q),mix(6.6,1.12,q),mix(4.6,3.15,q)+z*.12],[mix(-.6,.1,q),mix(.6,.98,q),mix(-13,z,q)],mix(44,37,q),-.03*sway*q)
 put(s,'you','you',{x:sway*.1,y:.075,z,s:1,res:2.4,ground:-.05,rz:-.05*sway,sq:.02*Math.sin(T*8)},{t:T,legs:'ride',lh:[-112,118+12*sway],rh:[112,112-14*sway],lk:'open',rk:'open',tilt:-.06*sway,mouth:'smile',turn:.25*sway,look:[.3*sway,0]})
 card(s,'board',260,80,130,40,{x:sway*.1,y:.075,z:z+.03,res:2,rz:-.03*sway},()=>board(0,0,1))
 let P=[['a',-3.7,-5.4,1.1,1],['g',3.6,-10,1.12,-1],['e',-3.9,-13.5,1.08,1],['f',3.9,-15.5,1.1,1],['h',-3.6,-19,1.1,1],['b',4.1,-20,1.15,1]]
 for(let [id,x,z0,k,v] of P)put(s,'c'+id,id,{x,y:.075+walk(T+z0)*.03,z:z0+v*u*.8,s:k,res:1.1},{t:T+z0,legs:'walk',turn:-x*.12,lh:[-78+14*Math.sin(T*9+z0),190],rh:[78+14*Math.sin(T*9+z0),190]})
 shoot(s)}],
[T_NUMBERS-.73,(u,d,T)=>{ // rub the eyes, then look again
 let s=world('town'),r=u<.46,g=settle(u-.46,.2);s.sunAt(0,0,-3)
 look([.35-.1*u,1.22,2.15-.22*ease(u/d)],[.02,1.02,0],34)
 put(s,'you','you',{x:0,y:-.05,z:0,s:1,res:4.2,focus:1,blob:0,sq:r?-.02+.012*Math.sin(u*38):.05*(1-g)},{t:T,noblink:1,open:r?.02:1,wide:!r,look:[-.2,-.7*g],mouth:r?'flat':'o',brow:r?[-8,-8,.5]:[16*g,16*g,0],armsFront:r,lh:r?[-37+wob(u,6,8),6+wob(u,9,4)]:[mix(-44,-88,g),mix(20,182,g)],rh:r?[37+wob(u,6,8),6-wob(u,9,4)]:[mix(44,88,g),mix(20,182,g)],tilt:r?wob(u,5,.03):-.03*g})
 shoot(s,{blur:15})}],
[T_NUMBERS-.12,(u,d,T)=>{ // the whole street has numbers
 let s=world('town'),q=ease(u/(d*.95));s.sunAt(0,0,-7)
 look([mix(.35,1.05,q),mix(1.35,2.55,q),mix(3.1,5.0,q)],[mix(.05,.12,q),mix(1.1,1.12,q),mix(-1,-4.2,q)],mix(37,41,q))
 let look_=Math.sin(u*4.4+.6);put(s,'you','you',{x:-.15,y:0,z:.6,s:1,res:3,ground:-.05,sq:.05*Math.exp(-7*u)*Math.cos(22*u)},{t:T,noblink:1,wide:1,open:1,mouth:'gasp',brow:[14,14,0],look:[look_,-.7],turn:look_*.75,tilt:look_*.05,sweat:1,lh:[-96,150+4*wob(T,1)],rh:[98,140],lk:'open',rk:'open'})
 card(s,'board',260,80,130,40,{x:.95,y:.06,z:.35,res:2,rz:.02},()=>board(0,0,1))
 let P=[['d',-2.15,-2.0,1.0,7,.1],['a',2.0,-2.7,1.02,3,.22],['b',-2.25,-4.9,1.1,15,.34],['mail',3.0,-1.3,1.12,0,.5],['e',-1.35,-6.6,1.08,21,.62],['f',1.5,-8.2,1.08,9,.72],['g',-3.4,-10.2,1.12,34,.82],['h',.25,-11.8,1.1,5,.9],['c3',-1.7,-14.5,1.1,8,1.03]]
 for(let [id,x,z0,k,n,o] of P){let who=id==='c3'?'f':id,z=z0+u*.55,y=.0+(Math.abs(x)>2.6?.075:-.05);put(s,'c'+id,who,{x,y:y+walk(T+x)*.03,z,s:k,res:z0>-6?1.8:1.1,ground:y},{t:T+x,legs:'walk',mouth:id==='mail'?'flat':'smile',open:id==='mail'?.55:.9,turn:-x*.1,lh:[-78+14*Math.sin(T*9+x),190],rh:[78+14*Math.sin(T*9+x),190]})
  numeral(s,id,n,{x,y:y+1.5*k+.42+.05*Math.sin(T*2.6+x),z,h:.5+Math.max(0,-z0-7)*.022,pop:spring(u-o),spin:twirl(u-o),col:n?'gold':'grey'})}
 shoot(s)}],
[at.baker-.2,(u,d,T)=>{ // the baker juggles a loaf and catches it on "Two"
 let s=world('bakery'),v=T-T_2,q=ease(u/d);s.sunAt(0,1,-1);s.rays.forEach((r,i)=>r.material.uniforms.k.value=.34+.07*Math.sin(T*1.7+i*2))
 look([mix(1.05,.4,q),mix(1.95,1.75,q),mix(3.7,3.1,q)],[.3,1.72,-.2],36)
 let a=clamp((u+.1)/(T_2-at.baker+.3)),fly=Math.sin(a*3.1416),hit=v>0?Math.exp(-7*v)*Math.cos(20*v):0,hop=v>.12?Math.abs(Math.sin((v-.12)*8))*.05*Math.exp(-2*v):0
 put(s,'baker','baker',{x:-.42,y:.36+hop,z:0,s:1.2,res:3.2,blob:0,sq:-.05*hit,rim:['#ffd98a55','#a14a2a33']},{t:T,legs:'none',noblink:1,happy:v>.02,open:1,look:[.55,-1.2*fly],turn:.35,mouth:'smile',tilt:v>0?.07*Math.sin(v*7)*Math.exp(-v):.04,lh:[-100,150],rh:[150,84-20*fly+16*hit],rk:'open',blush:.7,brow:[6*fly,6*fly,0]})
 if(!cards.loaf){let k=new W3.Kit;k.rock(.15,'#d58f3e',0,0,0,{s:[1.5,.8,.95],d:2,rough:.05,ao:.35});for(let i=-1;i<2;i++)k.box(.03,.02,.17,'#ffe3a8',i*.09,.1-Math.abs(i)*.012,0,{ry:.35});cards.loaf=k.mesh()}
 let L=cards.loaf;L.position.set(.2,1.55+hop+.62*fly-.03*hit,.2);L.rotation.set(0,.3,a<1?-a*6.283:-.05*hit);s.add(L);W3.live(L)
 numeral(s,'big',2,{x:.98,y:1.98+.03*Math.sin(T*3),z:.15,h:.78,pop:spring(v),spin:twirl(v)-.12,rz:.05*Math.sin(T*2)})
 if(!s.flash){s.flash=new THREE.PointLight('#ffc23d',0,5,1.4);s.flash.position.set(.95,2.1,.9);s.flash.layers.enableAll();s.add(s.flash)}s.flash.intensity=v>0?.5+4*Math.exp(-5*v):0
 shoot(s,{glow:.24})}],
[at.mail-.2,(u,d,T)=>{ // a glove posts one letter
 let s=world('mailbox'),k=.3+.7*ease((u+.02)/.5);s.sunAt(3,0,-3);s.sun.intensity=2.9;s.hemi.intensity=1.75
 look([3.2,1.32,-.62],[3.4+.02*u,1.09,-1.75],35)
 let x=3.42+(1-k)*.5,y=1.085+(1-k)*.16,z=mix(-1.34,-1.62,k)
 card(s,'letter',260,170,130,85,{x,y,z,s:.42,res:5,ry:.1,rz:.06*(1-k)},()=>{let tip=clamp((u-.5)/.17);c.save();if(tip>=1){c.restore();return}c.translate(0,-10*tip);c.scale(1,1-.93*tip);box(-92,-60,184,122,8,'#fffaf0',K,6);path('M-90 -57L0 14L90 -57',null,K,5);c.restore()})
 let push=clamp((u-.52)/.16),out=ease((u-.7)/.2)
 card(s,'glove',640,420,170,150,{x:x+.15+.16*out,y:y-.1+.05*push-.08*out,z:z+.05+.1*out,s:.4,res:4,blob:0},()=>{limb(470,210,300,160,120,62,132,cast.mail.top,cast.mail.topDark,cast.mail.topLight);path('M146 -6L74 104',null,K,34);path('M146 -6L74 104',null,'#ffcf3a',22)
  box(-34,-46,130,124,52,'#fff',K,7);for(let i of [0,1,2])box(-78-(i===1?10:0),-34+i*36,92,34,17,'#fff',K,6);path('M6 -46Q-10 -92 -48 -84Q-66 -70 -40 -54Q-20 -40 0 -22',"#fff",K,6)})
 shoot(s,{glow:.18})}],
[at.mail+.62,(u,d,T)=>{ // mailman: nobody, zero
 let s=world('mailbox'),v=T-T_0,dim=ease((v+.15)/.4);s.sunAt(2,0,-3);s.sun.intensity=mix(2.9,.55,dim);s.hemi.intensity=mix(1.75,1.5,dim)
 look([1.35+.12*u,1.42,2.35-.12*u],[1.95,1.34,-1.6],34)
 let blink=v>.42&&v<.62,sigh=v>0?.02*Math.sin(Math.min(v*4,3.14)):0,p={sun:mix(.25,0,dim)}
 put(s,'mail','mail',{x:1.75,y:.075,z:-1.55,s:1.13,res:3.4,focus:1,blob:0,sq:-sigh,rim:[dim>.5?'#8fa0c840':'#ffd98a40','#3a2f7a48']},{t:T,legs:'stand',noblink:1,open:blink?.02:mix(.7,.5,dim),mouth:'flat',brow:[-6,-6,mix(0,-.35,dim)],look:[mix(.7,-.1,dim),mix(.1,.5,dim)],turn:mix(.6,.1,dim),tilt:.05*dim,lh:[-78,192],rh:[mix(118,82,ease(u/.3)),mix(118,190,ease(u/.3))]})
 let dr=v<=0?0:Math.min(1,v/.2),bounce=v>.2?Math.abs(Math.sin((v-.2)*13))*.12*Math.exp(-6*(v-.2)):0
 numeral(s,'zero',0,{x:2.72,y:mix(2.6,1.52,dr*dr)+bounce,z:-1.5,h:.74,pop:v>0?1:0,spin:-.18,rz:v>.2?.1*Math.exp(-4*(v-.2))*Math.sin(v*16):.12,col:'grey',focus:1})
 for(let i=0;i<4;i++){let q=((T*.55+i*.29)%1),X=.2+i*.75+.5*q+.12*Math.sin(T*5+i),Y=2.5-q*2.3;card(s,'leaf'+i,60,40,30,20,{x:X,y:Y,z:-.9+i*.16,res:2,s:.8,rz:Math.sin(T*4+i*2)*1.2,focus:1},()=>path('M-24 0Q-6 -18 24 0Q-6 18 -24 0Z',['#e58a3c','#d9b04a'][i%2],K,4))}
 shoot(s,{blur:13,glow:.16+.04*(1-dim)})
 if(dim>0){c.globalCompositeOperation='saturation';c.globalAlpha=.45*dim;c.fillStyle='#8088a0';c.fillRect(0,0,1200,675);c.globalAlpha=1;c.globalCompositeOperation='source-over'}}],
[at.milo-.3,(u,d,T)=>{ // down the corridor to Milo
 let s=world('hall'),L=END-(at.milo-.3),q=ease(u/(L*1.02)),n=T-(at.milo+.82);s.sunAt(0,0,-5)
 look([mix(.95,.42,q),mix(1.75,1.28,q),mix(4.3,-1.05,q)],[mix(-.1,.03,q),mix(1.0,1.17,q),-5.2],mix(40,29,q),mix(.03,0,q))
 put(s,'you',()=>back({bob:wob(T,1.4,2),tilt:-.05+.04*Math.sin(T*2)}),{x:-.55,y:0,z:1.75,s:1,res:2.6,ground:0,rim:['#6a4fa230','#ffd98a45']})
 put(s,'ca','a',{x:-1.35,y:0,z:-.9,s:1,res:2.6,ground:0},{t:T,turn:.8,look:[.9,0],rh:[70,120+8*wob(T,1.3)],rk:'open'});put(s,'cd','d',{x:1.35,y:0,z:-1.7,s:1,res:2.6,ground:0},{t:T+1,turn:-.7,look:[-.9,0],mouth:'smile',tilt:.05*Math.sin(T*3)})
 numeral(s,'ca',3,{x:-1.35,y:1.88+.04*Math.sin(T*2.6),z:-.9,h:.42,pop:1});numeral(s,'cd',7,{x:1.35,y:1.88+.04*Math.sin(T*2.6+2),z:-1.7,h:.42,pop:1})
 let g=settle(n,.28) // on "Milo" his eyes come up
 put(s,'milo','milo',{x:.05,y:0,z:-5.2,s:1.08,res:3.6,ground:0,sq:.02*g*(1-g)},{t:T,noblink:1,open:mix(.3,.62,g),turn:mix(.5,-.05,g),look:[mix(.5,0,g),mix(1,-.05,g)],brow:[mix(0,-8,g),mix(0,-8,g),mix(.1,.95,g)],mouth:n>.28?'smirk':'flat',tilt:mix(.1,-.07,g),lh:[42,150],rh:[-36,160]})
 for(let i=0;i<14;i++){let a=(rand(i)+T*.03*(1+rand(i+9)))%1;card(s,'mote'+i,24,24,12,12,{x:-1.7+3.4*rand(i+3),y:.4+2.2*a,z:-3.9+3*rand(i+5),res:1,s:.45},()=>dot(0,0,8,radial(0,0,9,'#fff6cfdd','#ffeaa800')))}
 shoot(s,{glow:.22})}]]
const cards={}
function render3d(f){
 let T=f/25,i=S.length-1;while(S[i][0]>T+.001)i--
 let a=S[i][0],b=i+1<S.length?S[i+1][0]:END;begin()
 c.save();c.setTransform(can.width/1200,0,0,can.height/675,0,0);c.globalAlpha=1;c.lineCap='round';c.lineJoin='round'
 S[i][1](T-a,b-a,T);box(0,0,1200,675,0,radial(600,337,790,'#2a104a00','#2a104a00','#2a104a00','#2a104a42'));c.restore()}
return {render:render3d,total:Math.round(END*25),END,cuts:S.map(s=>s[0])}
})()

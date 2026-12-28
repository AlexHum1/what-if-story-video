// Every shot of the winter crash demo. A shot starts at a time taken from the voice; u is seconds since it began, d its length, T the film time.
const LAST=end('c2'),WALK=LAST+1.35,TITLE=WALK+4.1,FIN=TITLE+2.3
const A=(s,id,o,pose)=>put(s,o.key||id,()=>group(0,252,1,()=>fig(id,{...pose})),{res:2.2,ground:o.y||0,rim:o.rim||['#ffe2b820','#1a204038'],...o})
const B=(s,id,o,pose)=>card(s,(o.key||id)+'B',400,430,200,520,{res:6,...o},()=>{fig(id,{...pose});if(o.shade){c.save();c.globalCompositeOperation='source-atop';c.fillStyle=o.shade;c.fillRect(-200,-520,400,430);c.restore()}})
const flat2=(s,key,w,h,o,fn)=>card(s,key,w,h,w/2,h/2,{res:2.4,...o},()=>{fn();if(o.shade){c.save();c.globalCompositeOperation='source-atop';c.fillStyle=o.shade;c.fillRect(-w/2,-h/2,w,h);c.restore()}})
const jolt=(u,a,f=6)=>a*Math.sin(u*47)*Math.exp(-u*f),shake=(T,a)=>[a*(Math.sin(T*41)+.6*Math.sin(T*67+1)),a*(Math.sin(T*53+2)+.6*Math.sin(T*79))]
// Snow on the glass of the camera: near flakes are large and quick. wind is in picture widths a second.
function snow(T,o={}){let n=o.n||170,wind=o.wind??.25,fall=o.fall??.22;c.save();for(let i=0;i<n;i++){let z=rand(i+7)**2.2,sp=.45+1.5*z,x=(rand(i)*1400+T*wind*1200*sp+18*Math.sin(T*1.3+i))%1400,y=(rand(i+300)*780+T*fall*675*sp+10*Math.sin(T+i*2))%780;if(x<0)x+=1400;x-=100;y-=50
  if(o.win&&!(x>o.win[0]&&x<o.win[1]))continue;let r=(1+4.2*z)*(o.k||1),L=Math.min(90,wind*1200*sp*.03);c.globalAlpha=(o.op??.75)*(.45+.55*rand(i+90))*(o.win?Math.min(1,(x-o.win[0])/80,(o.win[1]-x)/80):1);if(Math.abs(L)>5)line(x,y,x-L,y-L*fall/Math.max(.05,Math.abs(wind))*.56*Math.sign(wind),'#f2f7fd',r*1.3);else dot(x,y,r,'#f2f7fd')}c.restore()}
const gust=(T,op=.3)=>{for(let i=0;i<4;i++){let x=((T*(420+90*i)+i*510)%2000)-400,y=170+130*i;c.save();c.globalAlpha=op;oval(x,y,520,90,radialE(x,y,520,'rgba(235,243,251,.8)','rgba(235,243,251,0)'));c.restore()}}
const radialE=(x,y,r,a,b)=>{let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,a);g.addColorStop(1,b);return g}
const NIGHT='#0f1d3d66',COLD='#5b7ba01c'
const caption=(t,u,d)=>{let q=Math.min(1,u/.5)*Math.min(1,Math.max(0,(2.6-u)/.5));if(q<=0)return;c.save();c.globalAlpha=q;c.font='600 26px Ink,sans-serif';c.letterSpacing='9px';c.shadowColor='#0008';c.shadowBlur=9;c.fillStyle='#fbf7f0';c.fillText(t,64,582);c.restore()}
const fromBlack=(u,d)=>u<d&&tint('#05070c',1-u/d),toBlack=(u,d,q)=>u>d-q&&tint('#05070c',Math.min(1,(u-d+q)/q))
const flyer=(s,o,spin,T)=>{prop(s,'plane','plane',o);let m=made.plane;m.updateMatrixWorld();let v=new THREE.Vector3(-5,.0,0).applyMatrix4(m.matrixWorld),q={x:v.x,y:v.y,z:v.z,rx:o.rx,ry:o.ry,rz:o.rz};prop(s,'blades','blades',q);made.blades.rotateX(spin);if(spin>40)prop(s,'disk','disk',q)}
const puff=(s,x,y,z,k,col,op)=>halo(s,x,y,z,k,col,op,false)
const spray=(s,key,x,y,z,u,k=1,n=12)=>{if(u<0||u>1.3)return;for(let i=0;i<n;i++){let a=i/n*6.283+rand(i),r=(1+1.6*rand(i+9))*k,v=(3+4*rand(i+4))*k;prop(s,key+i,'clod',{x:x+Math.cos(a)*r*u,y:y+v*u-6*u*u,z:z+Math.sin(a)*r*u*.7,s:(.5+1.2*rand(i+2))*k,rx:u*5+i})}}
const fire=(s,T,x,y,z,k)=>{for(let i=0;i<3;i++)prop(s,'flame'+i,'flame',{x:x+(i-1)*.26*k,y,z:z+.08*(i%2),s:[k*(.9+.1*Math.sin(T*13+i)),k*(1.1+.25*Math.sin(T*17+i*2)-.25*Math.abs(i-1)),k],ry:.3*Math.sin(T*9+i)});halo(s,x,y+.5,z+.2,2.8*k,'#ff8a3c',.5+.06*Math.sin(T*15));lampAt(s,x,y+.9,z+.8,(9+Math.sin(T*15)+.6*Math.sin(T*23))*k,'#ff9348')}
const smokeUp=(s,T,x,y,z,k,lean=.5,h=9)=>{for(let i=0;i<16;i++){let q=((T*.28+i/16)%1);puff(s,x+lean*h*q*q+.25*Math.sin(i*2+T),y+h*q,z-.3-.02*i,k*(.8+3.4*q),'#20242c',.62*(1-q)*Math.min(1,q*7))}}
const wreckAt=(s,x=0,z=0,k=1.25)=>{let y=W3.siteH(x,z);prop(s,'wreck','wreck',{x,y:y+.78*k,z,s:k,rz:.07,ry:-.16,rx:.05});prop(s,'trench','trench',{x:x+5,y:y,z:z-.5,ry:.12});prop(s,'tailp','tailpiece',{x:x+8.6,y:y+.75,z:z-4.2,s:k,ry:.8,rx:-.3,rz:.1});prop(s,'wingp','wingpiece',{x:x+3.6,y:y+.45,z:z+3.6,s:1.1,ry:1.1,rx:.22,rz:-.12})}
const out=(n)=>{let s=world(n);level(s);s.lamp.intensity=0;return s}
const inC=(n,a,b)=>{let s=world(n);level(s,a,b);s.lamp.intensity=0;return s}

// ---------- The fall
const E1=part('a1',.12),E2=part('a1',.42),E3=part('a1',.72),HIT=end('a1')+.12
shot(0,(u,d,T)=>{ // the engine goes
 let s=out('flight'),X=-40+20*u,k=ease((u-1.05)/.5),[a,b]=shake(T,.02+.05*k),fall=1.6*Math.max(0,u-1.1)**2;look([X-9.4+1.1*u+a,1.2+b-.5*fall,8.2-.7*u],[X-1.4,.2-fall,0],36,-.05-.07*k)
 flyer(s,{x:X,y:.12*Math.sin(T*3)-fall,z:0,rx:.1*Math.sin(T*1.6)+.2*k,rz:.03+.12*k,ry:.1},u<1.1?41+T*30:41-42+(4*(1-Math.exp(-(u-1.1)*3))),T);let y=-fall
 if(u>1.0)for(let i=0;i<14;i++){let q=((u-1)*1.5-i*.07);if(q>0&&i/14<(u-1)*1.6+.1)puff(s,X-4.3+(i*.55),y+.25+i*.06,.5+.1*Math.sin(i),.8+i*.16,'#1b1e25',.72*(1-i/15))}
 if(u>1&&u<1.5)halo(s,X-4.7,y+.1,.7,3.4,'#ff8a3c',(1-(u-1)/.5));shoot(s,{glow:.26});gust(T*2.2,.2);snow(T,{wind:1.5,fall:.12,n:120,op:.55});flash(u-1,.14,'#ffd9a8')})
shot(E1+.5,(u,d,T)=>{ // you and your crush, strapped in
 let s=inC('cabinfly',1,1),[a,b]=shake(T,.012+.012*Math.sin(u*3)**2);look([.0+a,1.18+b,3.25-.25*u],[0,.98+b,0],36,.13+.1*Math.sin(T*2.3));let k=ease((u-.55)/.3)
 for(let [i,x] of [[0,-.62],[1,.62]])prop(s,'seat'+i,'seat',{x,y:0,z:-.15,s:1.02});prop(s,'hs','headset',{x:.05+.05*Math.sin(T*9),y:1.75,z:.3,rz:.7*Math.sin(T*7)})
 A(s,'you',{x:-.62,y:0,z:.18,res:3,blob:0},{t:T,noblink:1,hip:[0,-128],feet:[[-24,0],[26,0]],knees:[[-30,-104],[32,-104]],turn:mix(-.6,.55,k),look:[mix(-.8,.8,k),-.1],brow:[8,1],mouth:'part',lh:[-60,-2],rh:[62,-2],open:1.1});A(s,'her',{x:.62,y:0,z:.18,res:3,blob:0},{t:T,noblink:1,wind:.8,hip:[0,-128],feet:[[-22,0],[24,0]],knees:[[-28,-104],[30,-104]],turn:mix(.4,-.55,k),look:[mix(.4,-.8,k),0],brow:[8,1.2],mouth:'part',lh:[-54,-2],rh:[56,-4],open:1.1})
 shoot(s,{glow:.24});if(Math.sin(T*16)>0)tint('#c8322a',.1)})
shot(E2+.1,(u,d,T)=>{ // the mountain fills the windscreen
 let s=out('flight'),q=(u/d)**1.7,[a,b]=shake(T,.05+.16*q);look([-62+a,2-9*q+b,66-62*q],[-60+a,-1-13*q+b,-30],52,.16*Math.sin(T*1.8)+.1);shoot(s,{glow:.2});snow(T,{wind:.05,fall:.7,n:80,op:.5});let [x,y]=shake(T,5+5*q)
 group(x,y,1,()=>{path('M-60 -60H1260V120Q600 70 -60 120Z','#14171d');path('M572 60L590 470H612L630 60Z','#14171d');path('M-60 -60H60L170 470H-60ZM1260 -60H1140L1030 470H1260Z','#14171d');path('M-60 735V478Q600 404 1260 478V735Z',grad(0,420,0,675,'#2b303a','#12151b'),'#0b0d11',6);for(let i=0;i<5;i++){let X=300+i*150;dot(X,528,46,'#0c0f14','#4c525e',6);group(X,528,1,()=>{line(0,8,0,-34,'#f3ede2',5);dot(0,0,5,'#f3ede2')},[2.3,-1.9,T*3,-2.4,.9][i]+.12*Math.sin(T*23+i))}
  let on=Math.sin(T*16)>0;for(let X of [70,1010]){box(X,470,120,40,6,on?'#ff4a3c':'#5a1a17','#0b0d11',4);if(on)dot(X+60,490,150,radialE(X+60,490,150,'#ff4a3c66','#ff4a3c00'))}});if(Math.sin(T*16)>0)tint('#c8322a',.07)})
shot(E3+.1,(u,d,T)=>{ // it hits
 let s=out('storm'),imp=HIT-E3-.55,q=u<imp?0:1-Math.exp(-(u-imp)*1.5),h=Math.max(0,imp-u),x=9-13*q+h*22,y=.8+h*6.5,[a,b]=shake(T,u<imp?.02:.15*Math.exp(-(u-imp)*2));look([-5.6+a,1.5+b,9.8],[mix(3,-.6,q)+h*3,1.2+h*2.2,0],46,.03+.4*a);flyer(s,{x,y:y+.18*Math.sin(u*22)*Math.exp(-(u-imp)*2)*(u>imp),z:0,s:1,rz:u<imp?.2:.2-.12*q,rx:u<imp?-.12:-.2*q,ry:.05+.2*q},0,T)
 if(u>imp){let w=u-imp;for(let j=0;j<5;j++)spray(s,'sp'+j,x-4.6+j*1.3,-.1,1.3,(w+j*.13)%.7,.62,16);for(let i=0;i<20;i++)puff(s,x-5.4+i*.55,.1+.8*rand(i)+w*.8,1.2+rand(i+4),1.4+3.2*w*(.5+rand(i)),'#eef4fa',.6)}
 shoot(s,{glow:.24});snow(T,{wind:-.7,n:150});if(u>imp)flash(u-imp,.12,'#fff')})
const BLACK=at.a2-.8
shot(BLACK,(u,d,T)=>tint('#05070c',1))
// ---------- Two people
const lidOpen=(u,d)=>{let k=ease((u-.1)/1.0)*(1-.75*Math.max(0,Math.sin(Math.min(3.14,Math.max(0,(u-1.1)*7))))),h=350*k;box(-10,-10,1220,Math.max(0,348-h),0,'#05070c');box(-10,338+h,1220,360,0,'#05070c')}
shot(at.a2-.35,(u,d,T)=>{ // it is snowing inside
 let s=inC('cabinday',.95,.9),q=ease(u/d);look([-.5+.25*q,.42+.06*Math.sin(T),2.7],[.15,1.35,-.5],50,.16-.13*q);s.lamp.intensity=0;prop(s,'seat0','seat',{x:-1.75,y:0,z:-.2,rz:.5,ry:.6});prop(s,'seat1','seat',{x:1.75,y:.05,z:-.4,rx:-.2,ry:-.5});prop(s,'hs','headset',{x:-.75,y:1.55,z:.1,rz:.3*Math.sin(T*1.7)});shoot(s,{glow:.34});snow(T,{wind:.02,fall:.13,n:230,k:1.15,win:[260,980]});lidOpen(u,d)})
const HER1=part('a3',.36)
shot(at.a3-.3,(u,d,T)=>{ // the pilot is gone
 let s=inC('cabinday',.8,.7);hold(u,d,[-1.5,1.35,2.1],[-3.35,.95,-.35],38,.12);prop(s,'seatp','seat',{x:-2.6,y:0,z:-.35,ry:-1.57,s:1.05});for(let i=0;i<5;i++)prop(s,'cl'+i,'clod',{x:-2.65+.12*i,y:.53,z:-.5+.13*i,s:[1.2,.6,1.1]});prop(s,'hs','headset',{x:-2.55,y:1.02+.01*Math.sin(T*2),z:.12,rz:.25*Math.sin(T*2.2),rx:.2,s:1.4});shoot(s,{glow:.3});snow(T,{wind:.12,fall:.12,n:110,win:[-100,620]})})
shot(HER1,(u,d,T)=>{ // your crush
 let s=inC('cabinday',.95,.8),k=ease((u-.9)/.55),q=ease((u-1.5)/.4);look([.34-.06*u,.96,2.35-.09*u],[.02,.93,.2],29);B(s,'her',{x:0,y:-.5,z:.2,focus:1,rz:.1-.08*k},{t:T,noblink:u<2,wind:.15,cold:1,cut:1,breath:1,frost:.5,turn:mix(.55,-.12,q),tilt:mix(.3,.04,k),open:mix(.02,.95,k),look:[mix(.3,-.15,q),0],brow:[mix(0,4,k),.9],mouth:'part'});shoot(s,{blur:14,glow:.34});snow(T,{wind:.03,fall:.12,n:90,k:1.5})})

// ---------- The days
const RADIO=part('b1',.62)
shot(at.b1-.7,(u,d,T)=>{ // first night
 let s=out('night');hold(u,d,[-3.4,2.3,12.2],[.6,1.0,0],36,.14,.5);wreckAt(s);let y=W3.siteH(0,0);halo(s,.9,y+1.25,.7,1.7,'#ffc98a',.6);lampAt(s,.9,y+1.3,.9,5,'#ffc98a');shoot(s,{glow:.34});gust(T*1.5,.2);snow(T,{wind:.95,fall:.2,n:240,op:.7});fromBlack(u,.35);caption('DAY 1',u-.3,d)})
shot(RADIO,(u,d,T)=>{ // the radio is dead
 let s=inC('cabinnight',1,.8);look([.04*Math.sin(T),1.06,2.05-.05*u],[0,1.0,0],33);flat2(s,'radio',760,520,{x:0,y:1.0,z:.3,s:.42,res:4,focus:1,shade:'#12204466'},()=>radioSet(T));halo(s,-.45,1.35,.45,1.5,'#ffd9a0',.2);shoot(s,{blur:14,glow:.24});snow(T,{wind:.04,fall:.1,n:50})})
const HOLDN=part('b2',.5),MORN=part('b2',.86)
shot(at.b2-.3,(u,d,T)=>{ // her leg
 let s=inC('cabinnight',1.05,.8);lampAt(s,-.6,.75,1.3,5.5+.2*Math.sin(T*9),'#ffd7a0');hold(u,d,[.5,1.05,3.5],[.12,.55,.1],36,.18,-.2)
 let F=[[128,-8],[168,-12]];A(s,'her',{x:.1,y:.05,z:.15,res:3.2,blob:0,rim:['#ffcf9a40','#0a143066']},{t:T,hip:[0,-26],feet:F,knees:[[66,-14],[84,-24]],cold:1,cut:1,frost:.5,breath:1,wind:.1,turn:.3+.05*Math.sin(T*31),look:[.4,.7],open:.6,brow:[0,1.6],mouth:'grit',lh:[-52,0],rh:[66,-10],lean:-.07,tilt:.05*Math.sin(T*2)+.012*Math.sin(T*37),over:()=>splint([30,-20],[162,-16])})
 A(s,'you',{x:1.12,y:.05,z:.0,res:3.2,blob:0,rim:['#ffcf9a40','#0a143066']},{t:T,hip:[0,-62],feet:[[-34,0],[40,0]],knees:[[-42,-62],[38,-60]],cold:1,frost:.4,breath:.8,turn:-.6,look:[-.7,.6],brow:[0,1.4],mouth:'flat',lean:-.16,lh:[-92,10],rh:[-64,18]});shoot(s,{glow:.3});snow(T,{wind:.04,fall:.1,n:60})})
shot(HOLDN,(u,d,T)=>{ // hold on
 let s=inC('cabinnight',1.05,.7);lampAt(s,-1.0,.9,1.5,4.6+.2*Math.sin(T*9),'#ffd0a0');look([-.12+.05*u,.95,2.5-.09*u],[0,.72,.1],31);let sh=.8*Math.sin(T*38)*(1-.6*u/d);flat2(s,'hug',440,420,{x:sh*.002,y:.62,z:.15,s:1.0,res:5,focus:1,shade:'#101c3a48'},()=>group(0,180,1,()=>huddle({t:T,cold:1,frost:.7,breath:1,turn:.5,tilt:.2,look:[.6,.5],open:.62,brow:[0,1.4],mouth:'flat'},{t:T,cold:1,cut:1,frost:.8,breath:1,wind:.05,turn:-.35,tilt:-.36,open:.04,brow:[-1,1.3],mouth:'sad'},{snow:1})));shoot(s,{blur:12,glow:.32});snow(T,{wind:.04,fall:.1,n:80,k:1.3})})
shot(MORN,(u,d,T)=>{ // until morning
 let s=inC('cabindawn',1,1);look([.0,1.0,3.7-.1*u],[0,.72,.1],35);for(let i=0;i<5;i++)halo(s,-2.45+i*1.24,1.1,-.9,1.5,'#ffcf9a',.4);flat2(s,'hug',440,420,{x:0,y:.62,z:.15,s:1.0,res:4},()=>group(0,180,1,()=>huddle({t:T,cold:1,frost:1,breath:1,turn:.5,tilt:.3,open:.04,brow:[0,.6],mouth:'flat'},{t:T,cold:1,cut:1,frost:1,breath:1,wind:.05,turn:-.35,tilt:-.36,open:.04,brow:[0,.5],mouth:'flat'},{snow:1})));shoot(s,{glow:.36});snow(T,{wind:.02,fall:.07,n:60});if(u<.5)tint('#1a2a4a',.6*(1-u/.5))})
const HUNGRY=part('b3',.66)
shot(at.b3-.5,(u,d,T)=>{ // the last chocolate bar
 let s=inC('cabinday',.95,.8),k=ease((u-1.7)/.35);look([0,1.02,2.3-.05*u],[0,.98,0],33);flat2(s,'choc',900,460,{x:0,y:.96,z:.3,s:.56,res:5,focus:1,shade:COLD},()=>chocolate(k));shoot(s,{blur:14,glow:.3});snow(T,{wind:.03,fall:.1,n:50});fromBlack(u,.3);caption('DAY 3',u-.3,d)})
shot(part('b3',.42),(u,d,T)=>{ // the bigger half
 let s=inC('cabinday',.95,.85),k=ease((u-.1)/.6);hold(u,d,[0,1.0,3.3],[0,.62,.1],34,.1);let P=(x,hip)=>({t:T,hip:[0,-26],cold:1,frost:.8,breath:.9,tired:1})
 A(s,'her',{x:-.62,y:.03,z:.12,res:3.2,blob:0},{...P(),feet:[[-120,-8],[-160,-8]],knees:[[-62,-14],[-80,-20]],cut:1,wind:.1,turn:.5,look:[.7,.2],mouth:'smile',brow:[3,.7],lh:[-30,-6],re:.999,rh:[mix(60,128,k),mix(-40,-66,k)],over:()=>{splint([-30,-18],[-154,-12]);group(mix(66,138,k),mix(-50,-76,k),.32,()=>{for(let i=0;i<3;i++)for(let j=0;j<2;j++)box(i*30-45,j*30-30,30,30,4,'#6b3f2a',O,5)})}})
 A(s,'you',{x:.55,y:.03,z:.1,res:3.2,blob:0},{...P(),feet:[[70,0],[112,0]],knees:[[40,-70],[74,-58]],turn:-.55,look:[-.7,.3],mouth:'part',brow:[2,1],lh:[mix(-54,-98,k),mix(-4,-46,k)],lo:1,le:-.999,rh:[62,-4]});shoot(s,{glow:.28});snow(T,{wind:.03,fall:.1,n:70,win:[300,900]})})
shot(HUNGRY,(u,d,T)=>{ // she isn't hungry
 let s=inC('cabinday',.9,.75),k=ease((u-.9)/.5);look([-.3,.98,2.2-.1*u],[0,.93,.2],28);B(s,'her',{x:0,y:-.5,z:.2,focus:1},{t:T,noblink:1,wind:.12,cold:1,cut:1,frost:1,breath:.9,tired:1,turn:mix(.35,-.5,k),look:[mix(.5,-.5,k),mix(0,.85,k)],open:mix(.9,.6,k),brow:[2,mix(.6,1.5,k)],mouth:k<.4?'smile':'sad'});shoot(s,{blur:14,glow:.28});snow(T,{wind:.03,fall:.1,n:50,k:1.4})})
// ---------- Day five
const SKY=part('b4',.5)
shot(at.b4-1.0,(u,d,T)=>{ // a sound
 let s=inC('cabinday',.95,.8),k=ease((u-.55)/.25);look([.1,.98,2.7-.12*u],[0,.93,.2],32);B(s,'you',{x:0,y:-.45,z:.2,focus:1},{t:T,noblink:u>.4,cold:1,frost:1,breath:1,tired:1,turn:mix(-.35,.3,k),look:[mix(-.4,.5,k),mix(.7,-1,k)],open:mix(.55,1.1,k),brow:[9*k,.6],tilt:-.08*k,mouth:k>.5?'part':'flat'});shoot(s,{blur:13,glow:.3});snow(T,{wind:.05,fall:.1,n:50,k:1.4});fromBlack(u,.3);caption('DAY 5',u-.25,d)})
const heliAt=(s,x,y,z,k,T,ry=0,rz=.1)=>{prop(s,'heli','heli',{x,y,z,s:k,ry,rz});prop(s,'rotor','rotor',{x:x+.1*k,y:y+1.35*k,z,s:k,ry:T*31,rz})}
shot(SKY,(u,d,T)=>{let s=out('dayz');look([1,1.6,8],[1.2,6.2,-20],36);heliAt(s,9-2.2*u,8.8,-24,.95,T,.25);shoot(s,{glow:.3});snow(T,{wind:.2,n:90})})
const MATCH=part('b5',.6),FIRE=end('b5')-.15
shot(at.b5-.12,(u,d,T)=>{ // everything that burns
 let s=out('dayz'),y=W3.siteH(-2.6,3.4),a=[shake(T,.012)[0],shake(T,.012)[1]];look([-1.9+a[0],1.15+y+a[1],8.6-.3*u],[-2.3,.9+y,2.6],40,.02);wreckAt(s,1.6,-1.2);prop(s,'pyre','pyre',{x:-2.2,y:y+.02,z:3.6,s:1.35});let n=u*1.6%1,X=mix(.35,0,ease(n)),up=Math.sin(n*3.14);prop(s,'fly','seat',{x:-1.5-.75*n,y:y+.9+.7*up-.45*n,z:3.7,s:.7,rz:n*3,rx:.4});for(let i=0;i<4;i++){let q=(u*.9+i*.25)%1;prop(s,'pg'+i,'square',{x:-1.6-1.0*q,y:y+1.2+.5*Math.sin(q*3.1)-.8*q,z:3.9,s:[.45,.05,.45],rx:q*7+i,rz:q*5});made['pg'+i].material.color?.set('#e8e2d2')}
 A(s,'you',{x:-.95,y:y-.02,z:3.3,res:3},{t:T,noblink:1,cold:1,frost:.7,breath:1,turn:-.75,look:[-.7,.4],lean:-.18-.12*up,brow:[-3,1],mouth:'grit',lh:[-88-10*up,-40-90*up*(1-n)],rh:[-60,-20-90*up*(1-n)],feet:[[-44,0],[36,0]],wind:1});shoot(s,{glow:.26});snow(T,{wind:.35,n:120})})
shot(MATCH,(u,d,T)=>{ // the last match
 let s=out('dayz');s.level(.55,.3);let k=ease((u-.35)/.22);look([-3.2,1.2,8],[-3.2,1.15,5],32);flat2(s,'match',560,560,{x:-3.2+.004*Math.sin(T*33),y:1.08,z:5.9,s:.62,res:5,focus:1},()=>group(-20,30,1,()=>matchHand(T,k*(1+.2*Math.sin(T*27)*(u<.8)))));halo(s,-3.17,1.32,5.6,1.7,'#ff9a4a',.55*k);tint('#16243c',.0);shoot(s,{blur:16,glow:.32});snow(T,{wind:.3,n:60});flash(u-.35,.12,'#ffcf90')})
shot(FIRE,(u,d,T)=>{ // it catches
 let s=out('dayz'),y=W3.siteH(-2.6,3.4),k=.3+.95*ease(u/.7),w=T*7;look([-3.6,.8+y,9.2-.3*u],[-1.8,2.0+y,1],44,.02);wreckAt(s,1.6,-1.2);prop(s,'pyre','pyre',{x:-2.4,y:y+.02,z:3.4,s:1.35});fire(s,T,-2.4,y+.2,3.5,1.3*k);smokeUp(s,T,-2.4,y+1.2,3.2,k,.35,8)
 A(s,'you',{x:-.9,y:y-.02,z:3.2,res:3,rim:['#ff9a4a60','#1a204030']},{t:T,noblink:1,cold:1,frost:.6,turn:-.2,look:[-.4,-1],tilt:-.1,brow:[7,.8],mouth:.8,open:1.1,lh:[-74-24*Math.sin(w),-276],rh:[74+24*Math.sin(w),-276],feet:[[-34,0],[36,0]]});shoot(s,{glow:.32});snow(T,{wind:.35,n:120})})
const GONE=part('b6',.6)
shot(at.b6-.35,(u,d,T)=>{ // right over you
 let s=out('dayz'),y=W3.siteH(-2.4,3.4),q=u/d,[a,b]=shake(T,.03*Math.exp(-(((q-.45)*4)**2)));look([-3.0+a,.5+y+b,10.5],[-1.6,3.6+y,0],54,.03);wreckAt(s,1.6,-1.2);prop(s,'pyre','pyre',{x:-2.4,y:y+.02,z:3.4,s:1.35});fire(s,T,-2.4,y+.2,3.5,1.1);smokeUp(s,T,-2.4,y+1.2,3.2,1,1.1,5);A(s,'you',{x:-.9,y:y-.02,z:3.2,res:3},{t:T,back:1,feet:[[-34,0],[36,0]],lh:[-76-22*Math.sin(T*8),-276],rh:[76+22*Math.sin(T*8),-276]});heliAt(s,8.5-17*q,8.2+y,-.5-9*q,1.15,T,-.45,.12);shoot(s,{glow:.28});snow(T,{wind:.5,n:150})})
shot(GONE,(u,d,T)=>{ // and keeps going
 let s=out('dayz');s.level(.85,.6);let k=ease((u-.3)/1.2);look([-.2,1.42,3.1-.13*u],[0,1.4,.4],29);B(s,'you',{x:0,y:0,z:.4,focus:1},{t:T,noblink:1,cold:1,frost:.8,breath:1,tired:1,wind:1,turn:mix(-.4,-.15,k),look:[mix(-.6,-.2,k),mix(-1,.3,k)],open:mix(1.05,.7,k),brow:[mix(7,1,k),mix(.8,1.7,k)],mouth:k<.6?'part':'sad'});heliAt(s,-5-1.6*u,5.6+.2*u,-26-4*u,.5,T,-.3);shoot(s,{blur:11,glow:.28});snow(T,{wind:.3,n:90,k:1.3})})
// ---------- The choice
const GO=part('c1',.42),ALONE=part('c1',.74)
shot(at.c1-.8,(u,d,T)=>{ // you both freeze
 let s=inC('cabinnight',1.1,.9);hold(u,d,[0,1.2,4.3],[0,.72,.1],34,.14);flat2(s,'hug',440,420,{x:0,y:.62,z:.15,s:1.0,res:4,shade:'#101c3a55'},()=>group(0,180,1,()=>huddle({t:T,cold:1,frost:1,breath:.8,tired:1,turn:.1,look:[-.2,.1],open:.7,brow:[0,1.4],mouth:'flat'},{t:T,cold:1,cut:1,frost:1,breath:.6,wind:.05,tired:1,turn:-.35,tilt:-.36,open:.04,brow:[-1,1.2],mouth:'flat'},{snow:1})));shoot(s,{glow:.26});snow(T,{wind:.05,fall:.13,n:190,win:[280,960]});fromBlack(u,.4)})
shot(GO,(u,d,T)=>{ // go for help
 let s=out('dawn');hold(u,d,[2.6,2.0,9.5],[.2,1.6,-20],46,.06);A(s,'you',{x:.7,y:W3.siteH(.7,1.6)-.03,z:1.6,res:2.6},{t:T,back:1,feet:[[-24,0],[26,0]],lh:[-56,2],rh:[56,2]});shoot(s,{glow:.36});gust(T,.12);snow(T,{wind:.4,n:110})})
shot(ALONE,(u,d,T)=>{ // alone
 let s=inC('cabindawn',.8,.7);hold(u,d,[.3,1.3,4.1],[.1,.55,.1],35,.13);let F=[[128,-8],[168,-12]];A(s,'her',{x:-.2,y:.04,z:.12,res:3,blob:0},{t:T,hip:[0,-26],feet:F,knees:[[66,-14],[84,-24]],cold:1,cut:1,frost:1,breath:1,tired:1,turn:.35,look:[.6,.1],open:.8,brow:[2,1.4],mouth:'flat',lh:[26,-84],rh:[-24,-66],armsFront:1,over:()=>splint([30,-20],[162,-16])});shoot(s,{glow:.32});snow(T,{wind:.03,fall:.1,n:90,win:[280,960]})})
shot(at.c2-.55,(u,d,T)=>{ // promise me
 let s=inC('cabindawn',.85,.7);look([.22,.96,2.05-.07*u],[0,.95,.2],27);B(s,'her',{x:0,y:-.5,z:.2,focus:1},{t:T,noblink:u<d-1.2,wind:.12,cold:1,cut:1,frost:1,breath:1,tired:1,turn:.12,look:[.12,-.05],open:.85,brow:[3,1.7],tears:u>.3,mouth:say(T,'flat','c2')});shoot(s,{blur:14,glow:.36});snow(T,{wind:.03,fall:.1,n:50,k:1.4})})
shot(LAST+.45,(u,d,T)=>{ // you
 let s=out('dawn');look([-.2,1.42,2.75-.08*u],[0,1.41,.4],28);B(s,'you',{x:0,y:0,z:.4,focus:1},{t:T,noblink:1,cold:1,frost:1,breath:1,tired:1,wind:.8,turn:mix(-.35,.2,ease((u-.4)/.5)),look:[mix(-.7,.3,ease((u-.4)/.5)),.1],open:.85,brow:[0,1.6],mouth:'flat'});shoot(s,{blur:13,glow:.34});snow(T,{wind:.35,n:70,k:1.3})})
shot(WALK+.2,(u,d,T)=>{ // a very small person in a very big place
 let s=out('dawn'),q=u/d,z=-1.5-1.9*u,x=-3.5+.12*u,ph=T*5,F=i=>{let a=ph+i*3.1416;return [(i?17:-17),-Math.max(0,Math.cos(a))*26]};look([3.2+.8*q,3.1+2.2*q,11.5+1.8*q],[-.4,2.4+.9*q,-14],46);wreckAt(s,4.3,1.0,1.1);for(let i=0;i<40;i++){let Z=2.6-i*.33;if(Z<z+.1)break;prop(s,'ft'+i,'clod',{x:-3.7+.12*(2.6-Z)/1.9+(i%2?.12:-.12),y:W3.siteH(-3.6,Z)+.005,z:Z,s:[.55,.05,.8]});made['ft'+i].material=ftm}
 A(s,'you',{x,y:W3.siteH(x,z)-.05+.02*Math.abs(Math.sin(ph)),z,res:2.6},{t:T,back:1,feet:[F(0),F(1)],lh:[-54+6*Math.sin(ph),4],rh:[54+6*Math.sin(ph),4],lean:.03*Math.sin(ph)});shoot(s,{glow:.38});gust(T*1.4,.16);snow(T,{wind:.6,n:180});toBlack(u,d,.8)})
const ftm=new THREE.MeshLambertMaterial({color:'#8c93b8'})
shot(TITLE,(u,d,T)=>{tint('#05070c',1);let q=Math.min(1,u/.5)*Math.min(1,Math.max(0,(d-u)/.45));c.save();c.globalAlpha=q;c.fillStyle='#f3ede2';c.textAlign='center';c.font='700 54px Ink,sans-serif';c.letterSpacing='10px';c.fillText('WOULD YOU GO?',605,352);c.restore()})

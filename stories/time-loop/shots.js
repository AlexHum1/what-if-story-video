// Every shot of the time loop demo. A shot starts at a time taken from the voice; u is seconds since it began, d its length, T the film time.
const LAST=end('c4'),TITLE=LAST+.75,FIN=TITLE+2.9
const rewind=(t,fn)=>{fn.rw=1;shot(t,fn)}
const MATE4='r1bqkb1r/pppp1Qpp/2n2n2/4p3/2B1P3/8/PPPP1PPP/RNB1K1NR',START='rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR',ITAL='r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR',MID='r1bq1rk1/ppp2ppp/2np1n2/2b1p3/2B1P3/2NP1N2/PPP2PPP/R1BQ1RK1',WIN1='r4rk1/ppp2ppp/3p4/2b1n3/4P3/2NP1pPq/PPP1BP1P/R1BQ1RK1'
const yaw=(x,z)=>Math.atan2(view.position.x-x,view.position.z-z),shake=(T,a)=>[a*(Math.sin(T*41)+.6*Math.sin(T*67+1)),a*(Math.sin(T*53+2)+.6*Math.sin(T*79))],bump=(u,a,f=8)=>u<0?0:a*Math.sin(u*55)*Math.exp(-u*f)
// act draws a player on a card that faces the camera. bust:1 keeps only head and shoulders so close-ups stay sharp.
function act(s,id,o,p){let hip=p.hip||[0,-228],w=o.bust?460:700,h=o.bust?430:760,oy=o.bust?-hip[1]+372:690;return card(s,(o.key||id)+(o.bust?'B':''),w,h,w/2,oy,{x:o.x,y:o.y||0,z:o.z??(o.bust?0:.1),s:o.s||1,rz:o.rz||0,ry:o.ry??yaw(o.x,o.z||0),focus:o.focus,res:o.res||(o.bust?4.6:2.6)},()=>{who(id,{nolegs:o.bust,...p});c.save();c.globalCompositeOperation='source-atop';let [l,r]=o.rim||['#ffe2a030','#3a2f8a30'];c.fillStyle=grad(-150,-400,150,-100,l,l.slice(0,7)+'00',r.slice(0,7)+'00',r);c.fillRect(-w/2,-oy,w,h);if(o.shade){c.fillStyle=o.shade;c.fillRect(-w/2,-oy,w,h)}c.restore()})}
const SIT={hip:[0,-142],feet:[[40,0],[72,0]],knees:[[50,-146],[66,-138]]},SITM={hip:[0,-142],feet:[[-72,0],[-40,0]],knees:[[-66,-138],[-50,-146]],toe:[-1,-1]},FACE={hip:[0,-142],feet:[[-26,0],[26,0]],knees:[[-30,-110],[30,-110]]}
const set=(s,o={})=>{prop(s,'table','table',{});if(o.board!==0)prop(s,'board8','board8',{y:TOP-.022});if(o.seats!==0){prop(s,'sa','seat',{x:-.98,z:-.14});prop(s,'sb','seat',{x:.98,z:-.14,ry:3.1416})}if(o.cup!==0)prop(s,'cup','cup',{x:.5,y:TOP-.02,z:.44,ry:.6})}
const cafe=(a=1,b=1,lampI=0)=>{let s=world('cafe');level(s,a,b);lampAt(s,0,2.0,.2,lampI,'#ffbe70');return s}
const night=()=>cafe(.42,.16,7)
const NIGHT={shade:'#1d174a40',rim:['#ffc87a55','#1a124a66']}
const bed=(a=1,b=1)=>{let s=world('room');level(s,a,b);s.lamp.intensity=0;return s}
// An arm that reaches into a close-up; the pinch is at (0,0)
function reach(s,id,x,y,z,o={}){let q=folk[id],t=OUTFITS[o.out]||q,f=o.flip?-1:1;return card(s,'arm'+id+f,420,380,f<0?360:60,330,{x,y,z,s:o.s||.42,ry:yaw(x,z),rz:o.rz||0,res:4,focus:o.focus},()=>{c.save();if(f<0){c.scale(-1,1)}bone([[330,-330],[78,-92]],84,t.top,t.top2);if(id==='magnus')bone([[92,-106],[70,-84]],62,q.in,q.in);path('M66 -112Q18 -92 2 -44Q-6 -22 4 -4Q14 4 20 -8Q24 -30 40 -40Q60 -30 78 -48Q104 -72 96 -92Q84 -112 66 -112Z',q.skin,O,6);path('M58 -52Q34 -42 24 -14Q20 4 8 6Q-2 0 2 -14Q10 -46 34 -72Z',q.skin,O,6);path('M74 -58Q58 -30 38 -26M88 -70Q76 -44 58 -36',null,q.sk2,5);c.restore()})}
const big=(s,x,y,h,col='#fff',u=1,al='left',face='800')=>{let k=u<=0?0:spring(u*1.4);if(k<=0)return;group(x,y,Math.max(.01,k),()=>{c.font=face+' '+h+'px Ink,sans-serif';c.textAlign=al;c.lineWidth=h*.24;c.lineJoin='round';c.strokeStyle=O;c.strokeText(s,0,0);c.fillStyle=col;c.fillText(s,0,0);c.textAlign='left'})}
const spd=(T,y0=60,y1=620,op=.6)=>{c.save();c.globalAlpha=op;for(let i=0;i<16;i++){let q=(T*2.6+rand(i))%1,y=mix(y0,y1,rand(i+9)),L=180+260*rand(i+4);line(1500-2000*q,y,1500-2000*q+L,y,'#fff',2+4*rand(i+2))}c.restore()}
const vig=k=>{c.save();c.globalAlpha=k;box(0,0,1200,675,0,radial(600,337,700,'#0d082000','#0d082000','#0d082099','#0d0820'));c.restore()}
// ---------- loop counter in the corner
const LOOPS=[[0,1,at.a2-.15],[at.b1-.1,2,at.b2-.25],[at.b2-.1,40,at.b4-.35],[at.b4-.1,300,at.b6-.3]]
const MONT=[[.0,412],[.2,977],[.4,1504],[.6,2288],[.8,3101]]
const tag=(n,u,k=1)=>{if(u<=0)return;let v=n.toLocaleString('en-US');group(54,92,1,()=>{big('LOOP',0,-8,30,'#fff',u);big(v,0,52,68,'#ffcb32',u-.06)})}
// Seconds into each line where the picture changes, on a word of the recorded take. Check these again after a new take.
const CUT={a1:[1.1,2.35],a2:[1.2],a3:[.86,1.98,3.05],b1:[.9,2.42],b2:[1.0,2.0],b3:[1.9],b4:[1.28],b5:[1.8],b6:[2.35,4.3],c1:[1.22],c2:[1.95,3.1,4.4],c4:[2.75,4.12]}
const cutAt=(n,i)=>at[n]+CUT[n][i]
function TAGS(T){for(let [a,n,b] of LOOPS)if(T>=a&&T<b)tag(n,a?T-a-.12:T-.15)
 let a=at.b6-.15,b=cutAt('b6',0);if(T>=a&&T<b){let q=(T-a)/(b-a),i=MONT.length-1;while(i&&MONT[i][0]>q)i--;let lo=MONT[i][1],hi=MONT[i+1]?.[1]||3650;tag(Math.floor(mix(lo,hi,.5*(q-MONT[i][0])/.2)),1)}
 if(T>=b&&T<at.c1-.25)tag(3650,T-b+.15)}

// ---------- The hook
const SLAM=.34
shot(0,(u,d,T)=>{ // checkmate lands
 let s=cafe(),q=u-SLAM,h=q<0?ease(-q/SLAM)*.34:0,[a,b]=[bump(q,.022),bump(q+.02,.03)];look([.02+.04*u+a,1.33+b-.05*u,-.86+.05*u],[-.24+a,.83+b,-.10],38,-.05);set(s)
 let hop=(sq,i)=>q>0&&sq!=='f7'?{y:.055*Math.max(0,Math.sin(Math.min(3.14,q*13)))*(.4+rand(i)),rz:.22*Math.sin(q*24+i)*Math.exp(-q*6)*(rand(i+5)-.3)}:{};men(s,MATE4,{each:hop,at:{f7:{y:h,x:h*.6}}});if(q<=0)man(s,'p',[-.245,-.147]);if(q>0){let e=sqXZ('e8');halo(s,e[0],TOP+.1,e[1],.55,'#ff2a20',.34+.1*Math.sin(q*16))}
 if(q>0){squareLight(s,'k','e8','#ff3b30',.85*Math.min(1,q*8)*(.75+.25*Math.sin(q*16)));let w=q*1.5;man(s,'p',[-.245-w*.5,-.147+w*.35],{y:.25*Math.sin(Math.min(3.14,w*3))+.02,rx:w*9,rz:w*6})}
 let [x,z]=sqXZ('f7');if(u<SLAM+.55)reach(s,'magnus',x+h*.6+.0+Math.max(0,q-.18)*1.4,TOP+.2+h+Math.max(0,q-.18)*1.2,z+.02,{s:.62,flip:1});shoot(s,{glow:.26});if(q>0)rays(690,330,T,'#fff',22,.5*Math.max(0,1-q*3));flash(q,.16)})
shot(cutAt('a1',0),(u,d,T)=>{ // him
 let s=cafe();hold(u,d,[-.62,1.34,.30],[.95,1.18,0],36,.16);set(s,{seats:0,cup:0});prop(s,'sb','seat',{x:.98,ry:3.1416});men(s,MATE4);let k=ease((u-.35)/.3);act(s,'magnus',{x:.95,bust:1,focus:1,res:5},{...FACE,t:T,front:1,tilt:.05*k,look:[-.1,.25-.25*k],browR:12*k,brow:[1,0],mouth:'smirk',lh:[-58,-74],rh:[56,-78]});shoot(s,{blur:9,glow:.24})})
shot(cutAt('a1',1),(u,d,T)=>{ // you
 let s=cafe(),k=1-Math.exp(-u*7),g=ease((u-1.35)/.45);look([mix(.9,.42,k)-.1*g,1.3,.16],[-.95,1.21,0],34+bump(u,1.6),.05*Math.sin(T*3));set(s,{seats:0,cup:0});prop(s,'sa','seat',{x:-.98});men(s,MATE4);act(s,'you',{x:-.95,bust:1,focus:1,res:5},{...FACE,t:T,noblink:1,front:1,open:1.25-.55*g,pin:g<.5,look:[.05,.15+.6*g],brow:[13-13*g,.6+.9*g],mouth:g<.5?.9+.1*Math.sin(T*9):'wob',sweat:1,nod:5*g,lh:[-62,-196+22*g],rh:[62,-196+22*g],lo:1,ro:1,le:-1,re:1});shoot(s,{blur:9,glow:.24});big('4 MOVES',600,628,92,'#ff5a4a',u-.1,'center')})
const clock=(s,T,o,text='7:00')=>{prop(s,'alarm','alarm',o);card(s,'alarmface',300,150,150,75,{x:o.x,y:o.y+.155*(o.s||1),z:o.z+.103*(o.s||1),s:.5*(o.s||1),rz:o.rz||0,ry:0,res:3},()=>{box(-142,-66,284,132,12,'#160f2b','#0c0718',6);txt(text,-112,-12,150,74,'#ff4f42');txt('TUE',62,-28,62,30,'#ffb03a');dot(76,24,8,Math.sin(T*16)>0?'#ff4f42':'#4a1a26')})}
rewind(at.a2-.2,(u,d,T)=>{ // 7:00
 let s=bed(.9,.9),r=u>.25?1:0,k=r*Math.sin(T*70);look([1.35-.05*u,1.02,.25-.16*u],[1.5,.80,-1.4],30,.03*k);clock(s,T,{x:1.5,y:.62+.012*Math.abs(k),z:-1.36,rz:.05*k,s:1});shoot(s,{glow:.34});if(r)for(let d_ of [-1,1])for(let i=0;i<3;i++){let q=(T*3+i/3)%1;c.save();c.globalAlpha=1-q;path(`M${600+d_*(330+80*q)} ${200+30*i}q${d_*36} 40 0 ${80}`,null,'#fff',9);c.restore()}})
shot(cutAt('a2',0),(u,d,T)=>{ // this morning again
 let s=bed(),k=spring((u-.12)*1.1),q=ease((u-.75)/.18)-2*ease((u-1.25)/.18);look([.05,1.42,2.45-.2*u],[.12,1.1,-1],36);prop(s,'cover','cover',{y:.6,z:.0});act(s,'you',{x:0,y:mix(-.62,.02,k),z:-.95,res:3.6},{t:T,out:'pj',nolegs:1,noblink:1,hip:[0,-218],open:1.2,look:[.8*q,0],turn:.55*q,brow:[9,.8],mouth:u<1.2?'o':'wob',lh:[-80,-10],rh:[80,-10]});prop(s,'lump','lump',{z:-.35,y:.72,s:[1.2,.6,.7]});clock(s,T,{x:1.5,y:.62,z:-1.36});shoot(s,{glow:.32})})
const day0=at.a3-.12
shot(day0,(u,d,T)=>{ // same day
 let s=bed(.95,1);look([1.44,.95,-.42-.12*u],[1.5,.79,-1.36],30);clock(s,T,{x:1.5,y:.62,z:-1.36});shoot(s,{glow:.34})})
shot(cutAt('a3',0),(u,d,T)=>{ // same cafe
 let s=cafe(),k=1-Math.exp(-u*5);look([mix(-1.5,-.4,k),1.8,4.95-.25*u],[mix(-1.4,0,k),1.15,0],40);set(s);men(s,START);act(s,'magnus',{x:.95,res:2.4},{...SITM,t:T,turn:-.5,look:[-.6,.3],mouth:'flat',lh:[-120,-92],rh:[-60,-92]});prop(s,'doorp','doorp',{x:-5.2,z:-.05,ry:.9});shoot(s,{glow:.28})})
shot(cutAt('a3',1),(u,d,T)=>{ // same Magnus
 let s=cafe(),k=1-Math.exp(-u*9);look([mix(-.9,-.32,k),1.3,.2],[.95,1.2,0],mix(50,31,k));set(s,{seats:0,cup:0});men(s,START);act(s,'magnus',{x:.95,bust:1,focus:1,res:5},{...FACE,t:T,front:1,mouth:'smirk',look:[0,0],browL:10*ease((u-.3)/.2),lh:[-58,-74],rh:[mix(56,90,k),mix(-78,-200,ease((u-.15)/.2))+6*Math.sin(T*14)],ro:1,re:1});shoot(s,{blur:10,glow:.24})})
shot(cutAt('a3',2)-.1,(u,d,T)=>{ // the way out
 let s=cafe(.9,.95),q=ease(u/d),A=mix(.62,.18,q),R=mix(3.6,2.75,q);look([R*Math.sin(A)*-1,mix(1.75,1.3,q),R*Math.cos(A)],[0,.98,0],37);set(s);men(s,START,{at:{e1:{y:.10*io(u,d*.52,d*.7)+.008*Math.sin(T*5)}}});let [x,z]=sqXZ('e1'),g=io(u,d*.5,d*.7);halo(s,x,TOP+.2,z,.75*g,'#ffd24a',.75);act(s,'you',{x:-.95,res:3},{...SIT,t:T,turn:.5,look:[.6,.2],brow:[0,.9],mouth:'grit',lean:.07,lh:[40,-92],rh:[96,-96]});act(s,'magnus',{x:.95,res:3},{...SITM,t:T,turn:-.5,look:[-.6,.2],mouth:'smirk',lh:[-96,-96],rh:[-40,-92]});shoot(s,{glow:.28})})
// ---------- Loop 2: run
const legsRun=ph=>{let F=i=>{let a=ph+i*3.1416;return [58*Math.sin(a),-30*Math.max(0,Math.cos(a))]};return [F(0),F(1)]}
rewind(at.b1-.15,(u,d,T)=>{ // run for it
 let s=cafe(),x=-1.3-3.5*u/d*1.05,ph=T*15;look([x+.9,1.25,4.3],[x-.1,1.0,0],40,.03*Math.sin(T*15));set(s);men(s,START);prop(s,'doorp','doorp',{x:-5.2,z:-.05,ry:-.1});act(s,'magnus',{x:.95,res:2.2},{...SITM,t:T,turn:-.6,look:[-.8,0],mouth:'flat',brow:[4,0],lh:[-90,-96],rh:[-40,-92]});act(s,'you',{x,z:.75,y:.05*Math.abs(Math.sin(ph)),res:3},{t:T,noblink:1,turn:-.75,look:[-.8,0],lean:-.2,brow:[5,1],mouth:.8,sweat:1,feet:legsRun(ph),toe:[-1,-1],lh:[-50+50*Math.sin(ph),-90],rh:[50-50*Math.sin(ph),-90]});shoot(s,{glow:.26});spd(-T,60,620,.45)})
shot(cutAt('b1',1),(u,d,T)=>{ // straight back in
 let s=cafe(),k=Math.min(1,u/.42),r=u<.42,ph=T*15;hold(u,d,[2.75,1.68,.95],[-3.2,.95,-.25],36,.08);set(s);men(s,START);let W=made.lightway;prop(s,'lightway','lightway',{x:-5.17,y:1.2,z:.55});prop(s,'doorp','doorp',{x:-5.12,z:-.05,ry:2.0*Math.min(1,u*8)});halo(s,-4.9,1.3,.55,3.2,'#fff3c0',.6*Math.max(.25,1-u));act(s,'you',{x:mix(-4.9,-2.7,1-(1-k)**2),z:.5,y:r?.05*Math.abs(Math.sin(ph)):0,res:4},r?{t:T,noblink:1,brow:[5,1],mouth:.8,feet:legsRun(ph).map((f,i)=>[i?24:-24,f[1]*1.6]),lh:[-60,-90-40*Math.sin(ph)],rh:[60,-90+40*Math.sin(ph)],lean:.05*Math.sin(ph)}:{t:T,noblink:1,open:1.2,pin:u>.7,brow:[11,1],mouth:u<1.1?'o':'wob',look:[.1,.1],lh:[-70,-8],rh:[70,-8],lo:1,ro:1,nod:bump(u-.42,6)});act(s,'magnus',{x:.95,res:3},{...SITM,t:T,back:1,lh:[-52,-86],rh:[80,-196-8*Math.sin(T*12)*(u>.75)],ro:1,re:1});shoot(s,{glow:.3})})
// ---------- Loop 40: the plan
rewind(at.b2-.15,(u,d,T)=>{ // the wall
 let s=bed(.95,.95);hold(u,d,[-.1,1.7,4.2],[-.25,1.68,-1.5],36,.17,.25);prop(s,'plan','plan',{x:-.35,y:1.95,z:-1.72,rz:-.02});act(s,'you',{x:.95,z:.7,y:-.1,res:3.2},{t:T,out:'grey',turn:-.35,look:[-.5,-.4],open:.95,browL:9,mouth:'grin',lh:[-104,-178+6*Math.sin(T*7)],le:-1,rh:[40,-30],re:-1});shoot(s,{glow:.28})})
shot(cutAt('b2',0),(u,d,T)=>{ // ready for him
 let s=cafe();hold(u,d,[.62,1.32,.5],[-.95,1.18,0],36,.13);set(s,{seats:0,cup:0});prop(s,'sa','seat',{x:-.98});prop(s,'notebook','notebook',{x:-.52,y:TOP+.012,z:.42,ry:-1.3});men(s,ITAL);act(s,'you',{x:-.95,bust:1,focus:1,res:5},{...FACE,t:T,out:'grey',front:1,lid:.32,look:[0,.05],brow:[2,-.4],browR:10,mouth:'smirk',tilt:-.08+.03*Math.sin(T*4),lh:[34,-70],rh:[-34,-62],le:1,re:-1});shoot(s,{blur:9,glow:.24})})
shot(cutAt('b2',1),(u,d,T)=>{ // Qh5 is coming
 let s=cafe();look([-.95+.05*u,1.42,.36],[.12,.8,-.06],36);set(s,{seats:0});men(s,ITAL);let k=ease((u-.05)/.3);arrow3(s,'x','d1','h5',k,'#ff4438');squareLight(s,'t','h5','#ff4438',.65*k*(.7+.3*Math.sin(T*10)));shoot(s,{glow:.24})})
shot(at.b3-.2,(u,d,T)=>{ // he plays the knight instead
 let s=cafe(.95,.95);look([-.80+.04*u,1.36,.34],[.10,.8,-.08],33);set(s,{seats:0});let k=ease((u-.35)/.4),[x,z]=sqXZ('g1'),[X,Z_]=sqXZ('f3'),dx=(X-x)*k,dz=(Z_-z)*k,h=.13*Math.sin(3.1416*k),dn=u-.75;men(s,ITAL,{at:{g1:{x:dx,z:dz,y:h}}});let fade=1-ease((u-.75)/.25);if(fade>0)arrow3(s,'x','d1','h5',fade,'#ff4438');if(dn>0)squareLight(s,'t','f3','#4fd6ff',.8);let a=u<.35?1-ease(u/.35):Math.max(0,ease((u-.95)/.35));reach(s,'magnus',x+dx+a*.5+.01,TOP+.17+h+a*.32,z+dz,{s:.56});shoot(s,{glow:.24});big('?!',870,250,120,'#4fd6ff',dn-.05,'center')})
shot(cutAt('b3',0),(u,d,T)=>{ // because he remembers
 let q=ease(u/d),s=cafe(mix(.85,.5,q),mix(.8,.25,q),4*q);look([mix(-.32,.02,q),1.26,.1],[.95,1.235,0],33);set(s,{seats:0,cup:0});men(s,ITAL,{skip:['g1']});act(s,'magnus',{x:.95,bust:1,focus:1,res:5.4,shade:'#1d174a'+Math.round(56*q).toString(16).padStart(2,'0'),rim:NIGHT.rim},{...FACE,t:T,noblink:1,front:1,nod:-2*q,look:[0,mix(.6,0,ease((u-.25)/.2))],lid:mix(.55,.22,ease((u-.25)/.2)),browR:15*ease((u-.9)/.25),mouth:'smirk',lh:[-30,-72],rh:[30,-72]});shoot(s,{blur:12,glow:.26});vig(.75*q)})
shot(end('b3')-.55,(u,d,T)=>{ // oh no
 let s=cafe(.6,.35,3);look([mix(.35,-.05,ease(u/d)),1.25,.1],[-.95,1.21,0],31);set(s,{seats:0,cup:0});men(s,ITAL,{skip:['g1']});act(s,'you',{x:-.95,bust:1,focus:1,res:5,...NIGHT},{...FACE,t:T,out:'grey',noblink:1,open:1.25,pin:1,pale:1,look:[.02,0],brow:[9,1.3],mouth:'wob',sweat:1});shoot(s,{blur:10,glow:.24});vig(.55)})
// ---------- Loop 300: the table
const FLIP=cutAt('b4',0)
rewind(at.b4-.15,(u,d,T)=>{ // furious
 let s=cafe(),k=u/d,[a,b]=shake(T,.006*k);look([.55-.2*k+a,1.28+b,.35],[-.95,1.2,0],35);set(s,{seats:0,cup:0});men(s,MID,{each:(q,i)=>({y:.012*k*Math.abs(Math.sin(T*40+i))})});act(s,'you',{x:-.95,bust:1,focus:1,res:5},{...FACE,t:T,out:'red',noblink:1,front:1,brow:[-6,-1.6],open:.9,look:[0,.1],mouth:'grit',lh:[-70,-84],rh:[70,-84],hx:2*Math.sin(T*50)*k});box(0,0,1200,675,0,'rgba(255,50,30,'+(.18*k).toFixed(3)+')');shoot(s,{blur:9,glow:.24});tint('#ff3a28',.16*k)})
shot(FLIP,(u,d,T)=>{ // over it goes
 let s=cafe(),v=Math.min(u,.35)+Math.max(0,u-.35)*.42,q=1-Math.exp(-v*3.2),[a,b]=shake(T,.02*Math.exp(-u*3));look([-.25+a+.12*u,1.3+b,4.0-.15*u],[.1,1.12,0],37);prop(s,'sa','seat',{x:-1.25,ry:.3});prop(s,'sb','seat',{x:1.35,z:.5,ry:3.1416})
 let R=1.35*q,px=.12*q,py=.5*q;prop(s,'table','table',{x:px,y:py,rz:-R});let C=Math.cos(R),Sn=Math.sin(R),P=(x,y)=>[px+x*C+y*Sn,py-x*Sn+y*C],[bx,by]=P(0,TOP);prop(s,'board8','board8',{x:bx+.25*v,y:by+.5*v,z:.1*v,rz:-R-1.6*v,rx:.8*v})
 men(s,MID,{each:(k,i)=>{let [x,z]=sqXZ(k),vx=.55+1.1*(rand(i)-.35),vy=2.1+1.5*rand(i+7),vz=1.5*(rand(i+3)-.4);return {x:vx*v,y:vy*v-2.6*v*v,z:vz*v,rx:v*9*(rand(i+1)-.5),rz:v*11*(rand(i+2)-.5)}}})
 act(s,'you',{x:-1.0,res:3},{t:T,out:'red',noblink:1,turn:.45,look:[.5,-.3],brow:[-4,-1.5],mouth:1,lean:.12,lh:[60,-150-40*q],rh:[96,-170-40*q],lo:1,ro:1,feet:[[-44,0],[30,0]]})
 act(s,'magnus',{x:1.32,z:.74,res:3},{...SITM,t:T,turn:-.4,look:[-.5,-.5],lid:.35,mouth:'flat',brow:[3,0],lh:[-34,-84],rh:[34,-176],re:-1,hold:k=>{if(k>0){box(-17,-34,34,30,7,'#fff',O,4);path('M17 -28q14 6 0 16',null,O,4)}}});shoot(s,{glow:.26});if(u<.3)spd(T,60,620,.4);flash(u,.12)})
shot(at.b5-.3,(u,d,T)=>{ // every piece, back where it was
 let s=cafe();hold(u,d,[-.62,2.05,1.15],[.05,.78,-.02],36,.12);set(s,{});let n=0,L=(d-.35)/32;men(s,MID,{each:(k,i)=>{let q=(u-.12-i*L*.92)/.3;if(q>=1)return bumpy(q,i);if(q<=0)return {y:9};q=ease(q);return {y:(1-q)*.75,x:(1-q)*.6,z:(1-q)*.4*(rand(i)-.5),rx:(1-q)*3,rz:(1-q)*2}}});shoot(s,{glow:.26})})
const bumpy=(q,i)=>q<1.8?{y:.012*Math.sin((q-1)*3.9)}:{}
shot(cutAt('b5',0),(u,d,T)=>{ // from memory
 let s=cafe();look([-.1+.06*u,1.4,3.2-.1*u],[0,1.0,0],36);set(s);men(s,MID,{});let k=ease((u-.1)/.3);act(s,'you',{x:-.95,res:3.2},{...SIT,t:T,out:'red',turn:.35,front:1,tilt:.12,open:.55,look:[.5,.2],brow:[0,1.5],mouth:'sad',lh:[40,-92],rh:[26,mix(-96,-176,ease((u-.35)/.3))],re:1});act(s,'magnus',{x:.95,res:3.2},{...SITM,t:T,turn:-.4,look:[-.5,.1],mouth:u>.35?'grin':'smirk',brow:[4*k,0],lh:[-96,-96],rh:[20,-170+3*Math.sin(T*16)],re:1,ro:1});shoot(s,{glow:.26})})
// ---------- Ten years
const ga=at.b6-.15,gb=cutAt('b6',0),G=i=>ga+(gb-ga)*MONT[i][0]
const gag=(i,fn)=>(i?shot:rewind)(G(i),(u,d,T)=>{let s=cafe();look([-.12+.1*u,1.36,3.0],[-.16,1.08,0],36);set(s);fn(s,u,T);shoot(s,{glow:.26});flash(u,.09)})
gag(0,(s,u,T)=>{men(s,MID,{skip:['c7','b7','c6','d6']});act(s,'you',{x:-.86,z:.12,res:3},{...SIT,t:T,out:'green',open:0,lean:.62,tilt:.45,mouth:'o',zzz:1,lh:[60,-84],rh:[110,-90],brow:[0,.4]});act(s,'magnus',{x:.95,res:2.6},{...SITM,t:T,turn:-.5,look:[-.6,.4],mouth:'flat',lh:[-96,-96],rh:[-40,-92]})})
gag(1,(s,u,T)=>{men(s,MID);act(s,'you',{x:-.95,res:3},{...SIT,t:T,out:'purple',hat:'viking',noblink:1,turn:.3,look:[.6,0],brow:[-6,-1.5],mouth:1,lh:[-66,-216],rh:[80,-206],le:-1,re:1});act(s,'magnus',{x:.95,res:2.6},{...SITM,t:T,turn:-.5,look:[-.6,-.4],mouth:'flat',browL:12,lh:[-96,-96],rh:[-40,-92]})})
gag(2,(s,u,T)=>{men(s,MID);for(let i=0;i<9;i++){prop(s,'bk'+i,'book'+i%4,{x:-.46+.02*Math.sin(i*2),y:TOP+i*.075,z:.36,ry:.3*Math.sin(i*3.1)})}act(s,'you',{x:-.95,res:3},{...SIT,t:T,out:'teal',noblink:1,turn:.4,look:[.7*Math.sin(T*18),.4],open:1.2,brow:[6,.8],mouth:'wob',sweat:1,front:1,lh:[-46,-214],rh:[56,-214],le:-1,re:1});act(s,'magnus',{x:.95,res:2.6},{...SITM,t:T,turn:-.5,look:[-.6,.1],mouth:'smirk',lh:[-96,-96],rh:[-40,-92]})})
gag(3,(s,u,T)=>{men(s,MID);act(s,'you',{x:-.95,res:3},{...SIT,t:T,out:'green',hat:'party',turn:.4,look:[.6,.1],mouth:'grin',open:.9,lh:[40,-92],rh:[92,-196+14*Math.sin(T*16)],ro:1,re:1});act(s,'magnus',{x:.95,res:2.6},{...SITM,t:T,hat:'party',turn:-.5,look:[-.6,.1],mouth:'flat',lh:[-96,-96],rh:[-40,-92]});for(let i=0;i<26;i++){let q=(u*1.2+rand(i))%1;prop(s,'cf'+i,'confetti'+i%3,{x:-1.5+3*rand(i+5),y:2.3-1.6*q,z:-.4+rand(i+9),rx:T*6+i,rz:T*4+i})}})
gag(4,(s,u,T)=>{men(s,MID);act(s,'you',{x:-.95,res:3},{...SIT,t:T,out:'grey',turn:.35,look:[.5,.4],open:.7,brow:[-2,-.6],mouth:'flat',front:1,lh:[40,-92],rh:[34,-158],re:1});act(s,'magnus',{x:.95,res:2.6},{...SITM,t:T,turn:-.5,look:[-.6,.4],mouth:'flat',front:1,brow:[0,.3],lh:[-34,-158],le:-1,rh:[-40,-92]})})
shot(gb,(u,d,T)=>{ // ten years of Tuesdays
 let s=bed(.85,.85);look([.0,1.38,2.5-.15*u],[0,1.12,-1],34);prop(s,'cover','cover',{y:.6});act(s,'you',{x:0,y:.02,z:-.95,res:4},{t:T,out:'pj',nolegs:1,hip:[0,-218],lid:.42,open:.8,look:[0,.1],brow:[-1,.5],mouth:'flat',lh:[-80,-10],rh:[80,-10]});prop(s,'lump','lump',{z:-.35,y:.72,s:[1.2,.6,.7]});clock(s,T,{x:1.5,y:.62,z:-1.36});shoot(s,{glow:.3})})
shot(cutAt('b6',1),(u,d,T)=>{ // good now
 let s=cafe(),q=ease(u/d);look([mix(-1.0,1.0,q)*.5,1.34,mix(2.9,2.5,q)],[0,1.05,0],36);set(s);let k=ease((u-.25)/.22),[x,z]=sqXZ('h4'),[X,Z_]=sqXZ('h3');men(s,WIN1,{at:{h3:{x:(x-X)*(1-k),z:(z-Z_)*(1-k),y:.1*Math.sin(3.14*k)}}});act(s,'you',{x:-.9,res:3.4},{...SIT,t:T,turn:.5,look:[.6,.15],open:.9,brow:[-3,-.9],mouth:'smirk',lean:.1,lh:[30,-92],rh:[mix(110,132,k),-104-26*Math.sin(3.14*k)]});let w=ease((u-.6)/.25);act(s,'magnus',{x:.95,res:3.4},{...SITM,t:T,noblink:u>.6,turn:-.5,look:[-.6,.3],lid:.28*(1-w),brow:[12*w,0],mouth:w>.5?'o':'flat',lean:-.12*w,lh:[-96,-96],rh:[-40,-92]});shoot(s,{glow:.26});if(u>.47)flash(u-.47,.1)})
// ---------- Checkmate in one
shot(at.c1-.4,(u,d,T)=>{ // you see it
 let q=ease(u/d),s=night();look([mix(.1,-.28,q),1.27,.06],[-.95,1.235,0],mix(27,22,q));act(s,'you',{x:-.95,bust:1,focus:1,res:6.5,...NIGHT},{...FACE,t:T,noblink:1,open:mix(.75,1.22,ease((u-.45)/.2)),look:[.35*Math.sin(Math.min(1,u*1.6)*6),.3],brow:[mix(-2,8,ease((u-.45)/.2)),0],mouth:'flat'});shoot(s,{blur:13,glow:.26});vig(.7)})
shot(cutAt('c1',0),(u,d,T)=>{ // Qg2 mate
 let s=night();hold(u,d,[-.78,1.30,.12],[.16,.79,-.2],32,.14);set(s,{seats:0,cup:0});men(s,WIN1);let k=ease((u-.1)/.35);arrow3(s,'g','h3','g2',k,'#ffd24a');squareLight(s,'q','h3','#ffd24a',.7);squareLight(s,'t','g2','#ffd24a',.8*k);squareLight(s,'k','g1','#ff3b30',.85*k*(.7+.3*Math.sin(T*9)));let [x,z]=sqXZ('h3');halo(s,x,TOP+.12,z,.5,'#ffd24a',.5);let e=sqXZ('g1');halo(s,e[0],TOP+.12,e[1],.5,'#ff2a20',.75*k);shoot(s,{glow:.32});vig(.55)})
shot(at.c2-.25,(u,d,T)=>{ // reach for the queen
 let s=night(),[x,z]=sqXZ('h3'),dr=d-.42,k=ease(u/.8),up=ease((u-.75)/.5),tr=.006*Math.sin(T*47)*up;look([-.35+.05*u,1.16,-1.4+.05*u],[.0,.98,-.2],36);set(s,{seats:0,cup:0});let f=Math.max(0,u-dr),h=.13*up;men(s,WIN1,{at:{h3:{y:h+tr,z:tr}}});squareLight(s,'t','g2','#ffd24a',.7);reach(s,'you',x-(1-k)*.55,TOP+.2+h+(1-k)*.25,z-.03,{s:.6,flip:0,rz:tr*4});shoot(s,{glow:.3});vig(.55)})
shot(cutAt('c2',0),(u,d,T)=>{ // it slips
 let s=night(),f=u*1.0,hit=.32,y,z;set(s,{seats:0,cup:0});if(f<hit){y=.16*(1-(f/hit)**2);z=-.35-.1*f}else{let g=f-hit;z=-.38-1.0*g;z=Math.max(z,-.74);y=z>-.56?.02+.09*Math.abs(Math.sin(g*14))*(1-g*2):.02-4*(g-.18)**2}look([-.5,.98,-1.55],[-.05,.74+Math.max(-.62,Math.min(0,y*.85)),Math.min(-.42,z)],36);men(s,WIN1,{skip:['h3']});prop(s,'bQ1','bQ',{x:-.1+.05*Math.sin(f*9),y:TOP+Math.max(-.76,y),z,rx:-Math.min(f,.79)*9,rz:Math.min(f,.79)*5,s:1.12});shoot(s,{glow:.3});vig(.5)})
const peek=(s,T,o={})=>act(s,'you',{x:-1.02,y:-.72,z:o.z??-.1,bust:1,focus:o.focus,res:5,rz:-.18,...NIGHT,...o.o},{t:T,hip:[0,-142],noblink:1,turn:.4,open:1.15,pin:1,...o})
shot(cutAt('c2',1),(u,d,T)=>{ // under the table
 let s=night();lampAt(s,-.7,.35,.9,4.5,'#ffc98a');hold(u,d,[1.15,.24,1.15],[-.35,.44,-.1],46,.12);set(s,{seats:0});prop(s,'marks','marks',{y:.704});prop(s,'bQ1','bQ',{x:.25-.08*Math.exp(-u*4),y:.045,z:.35,rx:1.5,rz:.9+3*Math.exp(-u*4),s:1.2});let k=ease((u-.1)/.4);act(s,'you',{x:-.95,y:mix(-.2,-.62,k),z:.16,res:3.4,...NIGHT},{t:T,nolegs:1,hip:[0,-142],tilt:.35*k,turn:.45,noblink:1,open:1.1,look:[mix(.7,.4,ease((u-.6)/.2)),mix(.5,-.9,ease((u-.6)/.2))],brow:[8,.5],mouth:u>.7?'o':'flat',lh:[-40,10],rh:[86,30]});shoot(s,{glow:.3});vig(.5)})
shot(cutAt('c2',2),(u,d,T)=>{ // thousands
 let q=ease(u/d),s=night();level(s,.8,0);lampAt(s,mix(-.5,.35,q),.42,mix(.25,-.1,q),2.6,'#ffcf96');look([mix(-.36,0,q),mix(.40,.14,q),mix(.12,.24,q)],[mix(-.34,.02,q),.704,mix(.10,.235,q)],mix(40,42,q),.04);prop(s,'table','table',{});prop(s,'marks','marks',{y:.703});shoot(s,{glow:.34});vig(.6)})
shot(at.c3-.2,(u,d,T)=>{ // not yours
 let s=night(),k=ease((u-.45)/.25);lampAt(s,.1,.3,.6,3.5,'#ffc98a');look([.62-.05*u,.24,.75],[-.88,.54,0],36);prop(s,'table','table',{});prop(s,'marks','marks',{y:.703});act(s,'you',{x:-.95,y:-.69,bust:1,focus:1,res:5.4,...NIGHT},{t:T,hip:[0,-142],noblink:1,pale:.7*k,open:1.2,pin:k>.5,look:[mix(0,.7,k),mix(-.9,0,k)],turn:.35*k,brow:[9,1.1],mouth:'wob'});shoot(s,{blur:8,glow:.28});vig(.6)})
shot(at.c4-.45,(u,d,T)=>{ // way longer than you
 let q=ease(u/d),s=night();look([mix(-.25,.02,q),1.24,.08],[.95,1.225,0],33);set(s,{seats:0,cup:0});men(s,WIN1,{skip:['h3']});let k=ease((u-1.0)/.8);act(s,'magnus',{x:.95,bust:1,focus:1,res:5.4,...NIGHT},{...FACE,t:T,front:1,look:[mix(0,-.5,k)*(1-ease((u-2.1)/.4)),mix(0,.7,k)*(1-ease((u-2.1)/.4))],lid:.34,brow:[1,.9*k],mouth:k>.4?'sad':'flat',lh:[-30,-72],rh:[30,-72]});shoot(s,{blur:12,glow:.28});vig(.7)})
shot(cutAt('c4',0),(u,d,T)=>{ // if you win
 let s=night(),[x,z]=sqXZ('g2'),tr=.005*Math.sin(T*43);look([-.72+.05*u,1.16,.02],[.2,.95,-.27],35);set(s,{seats:0,cup:0});men(s,WIN1,{skip:['h3']});prop(s,'bQ1','bQ',{x,y:TOP+.10-.02*u/d+tr,z,s:1.12});squareLight(s,'t','g2','#ffd24a',.85);squareLight(s,'k','g1','#ff3b30',.6);reach(s,'you',x,TOP+.29-.02*u/d+tr,z-.02,{s:.6});shoot(s,{glow:.32});vig(.6)})
shot(cutAt('c4',1),(u,d,T)=>{ // what happens to him
 let s=night(),q=ease(u/d);look([mix(-.15,.12,q),1.3,mix(2.95,2.5,q)],[0,1.05,0],36);set(s);men(s,WIN1,{skip:['h3']});prop(s,'bQ1','bQ',{x:-.33,y:TOP+.18+.004*Math.sin(T*43),z:.04,s:1.12});act(s,'you',{x:-.95,res:3.6,...NIGHT},{...SIT,t:T,noblink:1,turn:.5,look:[.65,0],brow:[2,1.4],mouth:'wob',lh:[30,-92],rh:[140,-150],lean:.06});act(s,'magnus',{x:.95,res:3.6,...NIGHT},{...SITM,t:T,turn:-.5,look:[-.6,0],lid:.3,brow:[1,.7],mouth:u>.7?'smile':'flat',lh:[-96,-96],rh:[-40,-92]});shoot(s,{glow:.3});vig(.6)})
shot(TITLE,(u,d,T)=>{box(0,0,1200,675,0,'#0d0820');for(let i=0;i<8;i++)for(let j=0;j<5;j++)if((i+j)%2)box(i*150,j*150-37,150,150,0,'#150e30');big('WOULD YOU MAKE THE MOVE?',600,352,66,'#ffcb32',u+.05,'center');c.save();c.globalAlpha=ease((u-.5)/.4);c.font='600 21px Ink,sans-serif';c.textAlign='center';c.fillStyle='#b9afd8';c.fillText('Fictional parody. Magnus Carlsen is not involved and has not endorsed this video.',600,612);c.restore();if(u>d-.4)tint('#000',(u-d+.4)/.4)})

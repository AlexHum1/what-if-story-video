// The island story's cast and flat props. Load after ../wizard/cast.js.
cast.ruby={hair:'wave',hairCol:'#d9452f',top:'#22b3c4',topDark:'#127f92',topLight:'#7fe3ea',legs:'#fff0d2',kind:'sun',skin:'#fff0e2',shade:'#f0c9b4'}
function flower(x,y,r=1){group(x,y,r,()=>{for(let i=0;i<5;i++)group(0,0,1,()=>oval(0,-19,14,17,'#ff7fb0',K,4.5),i*1.2566);dot(0,0,10,'#ffd91a',K,4)})}
;{const back0=hairBack,front0=hairFront,torso0=torso,person0=person
hairBack=(k,s)=>{if(k!=='wave')return back0(k,s)
 path('M-90 -30C-128 10 -96 50 -118 92C-130 128 -92 152 -62 138Q0 156 62 138C92 152 130 128 118 92C96 50 128 10 90 -30Z',grad(-90,-40,90,140,'#ff7a55',s.hairCol,'#9c2a22'),K,6)
 path('M-98 20Q-86 60 -100 104M98 20Q86 60 100 104',null,'#9c2a22',4)}
hairFront=(k,s,turn)=>{if(k!=='wave')return front0(k,s,turn)
 let p=path('M-93 12C-104 -70 -50 -106 6 -100C66 -98 102 -58 93 12C86 -18 74 -36 52 -50C34 -34 14 -34 -6 -52C-22 -28 -54 -22 -76 -26C-86 -14 -90 0 -93 12Z',grad(-50,-100,60,10,'#ff8a62',s.hairCol),K,5.5);within(p,()=>path('M-58 -66Q-18 -92 34 -84',null,'#ffb59a88',10));flower(72,-62,1)}
torso=s=>{torso0(s);if(s.kind==='sun'){path('M-26 80Q0 104 26 80',null,'#fff',7);for(let i=0;i<8;i++)group(0,156,1,()=>line(0,-22,0,-32,'#ffd91a',7),i*.785);dot(0,156,17,'#ffd91a',K,4)}}
// back: 1 shows Ruby from behind. sit: 1 folds the legs for sitting on the ground. weed: seaweed on the head. soot: 0 to 1.
person=(id,p)=>{
 if(id==='ruby')cast.ruby.kind=p.back?'none':'sun'
 if(p.soot){let o=p.over;p={...p,over:()=>{o?.();group(0,0,1,()=>{for(let [x,y,a,b,r] of [[-56,26,20,12,.4],[60,20,17,11,-.5],[-8,-68,26,10,.1],[34,-62,11,7,.3],[-70,-14,8,11,0],[4,72,15,7,0]])group(x,y,1,()=>oval(0,0,a,b,'#6b6480aa'),r)},p.tilt||0)}}}
 if(p.sit){let o=p.over,k=id==='zippzy'?cast.zippzy.legs:cast[id].legs;p={...p,legs:'none',over:()=>{if(!p.back)for(let d of [-1,1]){limb(28*d,206,84*d,196,30*d,232,30,k,k,'#ffffff55');group(20*d,236,1,()=>{path('M-20 -10H12Q34 -6 34 12H-22Z','#fff',K,5);box(-23,8,58,8,4,'#d95a4a',K,3)},0)}o?.()}}}
 if(p.weed){let o=p.over;p={...p,over:()=>{o?.();group(0,0,1,()=>{path('M-70 -62Q-40 -112 10 -104Q60 -100 78 -52Q60 -74 40 -66Q34 -30 22 -70Q0 -84 -14 -66Q-22 -14 -36 -64Q-56 -74 -70 -62Z','#3f9c5a',K,5);path('M-50 -76Q0 -104 56 -76',null,'#7fd08a',5)},p.tilt||0)}}}
 if(id==='ruby'&&p.back){let o=p.over;p={...p,over:()=>{group(0,0,1,()=>{path('M-93 10C-104 -72 -50 -108 6 -102C66 -100 104 -58 93 10C112 60 96 90 104 118Q50 146 0 140Q-50 146 -104 118C-96 90 -112 60 -93 10Z',grad(-60,-100,80,140,'#ff8a62',cast.ruby.hairCol,'#a83026'),K,6);path('M-46 -60Q-60 40 -44 120M0 -80Q-8 30 2 124M46 -60Q58 40 46 120',null,'#a8302688',5);flower(76,-52,1)},p.tilt||0);o?.()}}}
 person0(id,p)}
}
// A hooded raincoat seen from behind, so nobody can tell yet who is wearing it.
function raincoat(t=0){let b=wob(t,.8,2);for(let d of [-1,1]){limb(24*d,205,26*d,244,28*d,282,30,'#3a3f6b','#3a3f6b','#ffffff44');path(`M${28*d-22} 280h44v18h-44Z`,'#e4574f',K,5)}
 path('M-52 80Q-92 150 -88 236Q0 256 88 236Q92 150 52 80Z',grad(-70,80,80,230,'#ffe36b','#ffc21a','#d98a10'),K,6);path('M0 100V246',null,'#d98a10',4)
 path(`M-92 ${20+b}C-104 -80 -48 -118 0 -118C48 -118 104 -80 92 ${20+b}Q80 100 0 104Q-80 100 -92 ${20+b}Z`,grad(-70,-110,80,90,'#ffee9a','#ffc21a','#d98a10'),K,6);path('M0 -116Q-8 0 0 102',null,'#d98a10',4)}
// The shark, head on. jaw: 0 shut, 1 wide open.
function shark(jaw=1){
 path('M-26 -236Q10 -300 46 -330Q44 -270 60 -226Z',grad(0,-330,0,-220,'#7f93b5','#51658c'),K,8)
 for(let d of [-1,1])path(`M${d*150} 40Q${d*250} 70 ${d*290} 170Q${d*210} 130 ${d*140} 130Z`,'#5f749c',K,8)
 let p=path('M0 -262C110 -262 190 -150 196 0C200 130 130 226 0 226C-130 226 -200 130 -196 0C-190 -150 -110 -262 0 -262Z',grad(0,-260,0,220,'#8fa5c8','#61779f','#e8eef8'),K,9)
 within(p,()=>{path('M-210 60Q0 -40 210 60V260H-210Z','#edf2fb');for(let d of [-1,1])for(let i=0;i<3;i++)path(`M${d*(168-i*14)} ${76+i*4}q${d*-12} 26 ${d*-4} 52`,null,'#8395b6',6)})
 for(let d of [-1,1]){oval(d*92,-110,30,32,'#fff',K,7);dot(d*84,-102,12,K);path(`M${d*132} -158L${d*56} -124`,null,K,16);dot(d*22,-190,6,'#33466b')}
 let h=26+116*jaw,m=path(`M-138 ${38}Q0 ${-46-20*jaw} 138 38Q120 ${40+h} 0 ${44+h}Q-120 ${40+h} -138 38Z`,'#6b1230',K,9)
 within(m,()=>{oval(0,60+h,86,56*jaw+12,'#f2627c');for(let i=-4;i<5;i++){let y=38-(1-(i/4.6)**2)*(43+8*jaw);path(`M${i*29-16} ${y-14}L${i*29} ${y+36}L${i*29+16} ${y-14}Z`,'#fff',K,4);let v=42+h*(1-(i/4.9)**2*.55);path(`M${i*25-14} ${v+16}L${i*25} ${v-26*jaw-6}L${i*25+14} ${v+16}Z`,'#fff',K,4)}})}
// Pinchy the crab. fish: he is carrying dinner. hat: a tiny leaf hat.
function crab(t,o={}){let w=Math.sin(t*22);for(let d of [-1,1]){for(let i=0;i<3;i++)path(`M${d*54} ${14+i*8}Q${d*(94+i*6)} ${-4+i*14+w*6*(i%2?1:-1)} ${d*(104-i*8)} ${46+w*7*(i%2?-1:1)}`,null,K,13),path(`M${d*54} ${14+i*8}Q${d*(94+i*6)} ${-4+i*14+w*6*(i%2?1:-1)} ${d*(104-i*8)} ${46+w*7*(i%2?-1:1)}`,null,'#e4483f',6)
  let a=o.fish?-62:-34+6*Math.sin(t*5+d);path(`M${d*58} -4Q${d*100} -8 ${d*96} ${a}`,null,K,18);path(`M${d*58} -4Q${d*100} -8 ${d*96} ${a}`,null,'#ff6a4f',9);group(d*96,a-16,1,()=>{c.scale(d,1);path('M-22 14C-38 -18 -16 -46 4 -42L2 -14L22 -36C38 -14 24 18 2 22Z','#ff6a4f',K,6)})}
 oval(0,8,74,44,radial(-20,-14,90,'#ff9a78','#f2553f','#b92f2a'),K,7);for(let d of [-1,1]){line(d*24,-28,d*26,-52,K,11);line(d*24,-28,d*26,-52,'#ff6a4f',5);dot(d*26,-60,16,'#fff',K,5);dot(d*26+4,-59,7,K)}
 path(o.fish?'M-22 14Q0 36 24 12':'M-18 16Q0 30 20 14',null,K,6)
 if(o.fish)group(0,-104,1,()=>{path('M-70 0Q-20 -44 46 -4L82 -30V30L46 6Q-20 42 -70 0Z',grad(0,-30,0,30,'#ffcf5a','#f2913d'),K,6);dot(-38,-6,6,K);path('M-14 -20Q-2 0 -14 18',null,'#c86a1c',5)},.1*Math.sin(t*9))
 if(o.hat)path('M-30 -74Q0 -112 34 -72Q0 -84 -30 -74Z','#6cc24e',K,5)}
function looseGlasses(k=1){group(0,0,k,()=>{path('M-14 -16Q0 -24 14 -16',null,K,15);path('M-14 -16Q0 -24 14 -16',null,'#ffd91a',7)
 for(let d of [-1,1]){let q=`M${d*50-42} -22H${d*50+40}L${d*50+18} 28H${d*50-24}Z`;path(q,'#241b3d',K,17);path(q,null,'#ffd91a',9);poly2([[d*50+16,-44],[d*50-24,2],[d*50-3,4],[d*50-24,46],[d*50+27,-7],[d*50+6,-9]],'#ffe94a',K,5)}})}
// Two hands holding on, close up.
function clasp(){path('M-420 60Q-240 -10 -70 20L-60 96Q-240 90 -420 170Z','#f8f5ff',K,10);path('M420 -40Q240 -40 80 10L70 100Q250 60 420 80Z','#fff0e2',K,10);path('M430 -60L340 -48L346 92L430 100Z','#22b3c4',K,10);path('M-430 40L-340 12L-330 128L-430 180Z','#1fae2b',K,10)
 path('M-110 0Q-70 -60 0 -52Q70 -66 104 -6Q130 60 74 104Q0 134 -70 112Q-130 70 -110 0Z','#fff',K,10);for(let i=0;i<4;i++)path(`M${-62+i*36} -44Q${-40+i*36} -6 ${-58+i*36} 34`,null,K,8);path('M-84 40Q-20 10 40 44Q70 64 52 84Q0 60 -60 88',"#fff",K,8)}
const LABELS={}
function day(text,u,x=150,y=92){let q=W3.spring(u);if(q<=0)return;group(x,y,q,()=>{box(-118,-46,236,92,16,grad(0,-46,0,46,'#d99a5c','#b06a34'),K,7);path('M-100 -18H60M-70 22H102',null,'#8f5024',4);for(let d of [-1,1])dot(d*98,-28,6,'#ffe9b8',K,3);let w=text.length>5?178:154;txt(text,-w/2,2,w,48,'#fff6d8')},-.05+.05*Math.sin(u*9)*Math.exp(-3*u))}

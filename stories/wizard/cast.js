// The wizard story's cast and flat props. Load after ../numbers/cast.js and ../../characters/zippzy.js.
Object.assign(cast,{
 mom:{hair:'mom',hairCol:'#8a3fa8',top:'#e2557f',topDark:'#a92f58',topLight:'#ff93b0',legs:'#4a3a78',kind:'momtop',skin:'#f8f5ff',shade:'#cdbff0'},
 dad:{hair:'dad',hairCol:'#6b4327',top:'#5aa7e0',topDark:'#33719f',topLight:'#a5d6f7',legs:'#6b5a48',kind:'tie',skin:'#f8f5ff',shade:'#cdbff0'},
 maya:{hair:'puffs',hairCol:'#2c1a3a',top:'#ffb52e',topDark:'#cf7d0c',topLight:'#ffe08a',legs:'#5b3f8f',kind:'star',skin:'#f3d3b4',shade:'#d79f7c'},
 grim:{hair:'fedora',hairCol:'#4a4d5e',top:'#8a8fa3',topDark:'#5d6178',topLight:'#b9bed0',legs:'#474a5c',kind:'coat',skin:'#e9ebf2',shade:'#a9aec4'},
 prin:{hair:'comb',hairCol:'#7a7f95',top:'#7a4a3a',topDark:'#50291d',topLight:'#b27a63',legs:'#3d2c3a',kind:'tie',skin:'#fff6f0',shade:'#ecc9c4'},
 e:{...cast.b,hair:'curls',hairCol:'#3a2430',top:'#f2913d',topDark:'#c0641d',topLight:'#ffc182',skin:'#e9c09c',shade:'#c48d68'},
 f:{...cast.a,hairCol:'#a5522d',top:'#4d9fd6',topDark:'#2f6f9f',topLight:'#93cdf0'},
 g:{...cast.d,hair:'short',hairCol:'#2f2a44',top:'#f0c23b',topDark:'#bd8d17',topLight:'#ffe38a'},
 h:{...cast.a,hairCol:'#d9a441',top:'#7fbf6a',topDark:'#548f42',topLight:'#b4e3a2'}
})
;{const back0=hairBack,front0=hairFront,torso0=torso,mouth0=mouth,person0=person
hairBack=(k,s)=>{
 if(k==='mom'){path('M-94 -10C-116 60 -96 96 -70 104H70C96 96 116 60 94 -10Z',grad(-80,-20,80,100,'#a95fc6',s.hairCol,'#5c2478'),K,6)
  dot(10,-112,40,radial(-4,-128,56,'#c98be0',s.hairCol,'#5c2478'),K,6);path('M-14 -118Q10 -146 36 -122M-10 -100Q12 -122 38 -104',null,'#d9a9ec',4)
  path('M-46 -158L58 -80',null,K,14);path('M-46 -158L58 -80',null,'#b9793f',7);dot(-48,-160,9,'#ffd91a',K,4)} // a wand through the bun
 else if(k==='puffs')for(let d of [-1,1]){for(let [a,b,r] of [[0,0,40],[-22,-16,24],[20,-20,25],[24,14,24],[-20,20,24]])dot(d*84+a,-62+b,r+3,K);for(let [a,b,r] of [[0,0,40],[-22,-16,24],[20,-20,25],[24,14,24],[-20,20,24]])dot(d*84+a,-62+b,r-2,radial(d*84+a-10,-62+b-12,r*1.6,'#6a4a80',s.hairCol));}
 else back0(k,s)}
hairFront=(k,s,turn)=>{
 if(k==='mom')path('M-92 10C-100 -72 -46 -102 8 -98C66 -96 98 -58 92 10C84 -20 66 -44 30 -58C0 -34 -44 -26 -72 -30C-82 -18 -88 -4 -92 10Z',grad(-50,-95,60,0,'#b76fd3',s.hairCol,'#5c2478'),K,5.5)
 else if(k==='dad'){for(let d of [-1,1])path(`M${d*92} 6C${d*100} -34 ${d*84} -58 ${d*66} -62C${d*72} -40 ${d*74} -16 ${d*78} 8Z`,s.hairCol,K,5);path('M-8 -90Q-14 -112 4 -116M6 -90Q6 -108 22 -110',null,K,5)
  group(turn*20,0,1,()=>{for(let d of [-1,1])dot(d*36,0,30,'#ffffff20',K,5);path('M-6 -2Q0 -8 6 -2',null,K,5);path('M2 32C-10 20 -40 24 -46 42C-30 48 -10 44 2 38C14 44 34 48 50 42C44 24 14 20 2 32Z',s.hairCol,K,4)})}
 else if(k==='puffs')path('M-90 -8C-98 -74 -46 -100 6 -98C62 -96 96 -62 90 -8C80 -40 48 -62 4 -64C-44 -62 -78 -40 -90 -8Z',grad(-50,-95,60,-20,'#5f4274',s.hairCol),K,5.5)
 else if(k==='fedora'){path('M-72 -58C-78 -130 -50 -152 -20 -140Q0 -130 20 -140C52 -152 80 -130 74 -58Z',grad(-70,-140,80,-60,'#767b92',s.hairCol,'#2f3142'),K,6);path('M-73 -74Q0 -92 75 -74V-54Q0 -72 -74 -54Z','#26283a',K,4);path('M-130 -48Q0 -88 132 -48Q112 -26 60 -36Q0 -48 -60 -36Q-112 -26 -130 -48Z',grad(-120,-60,120,-30,'#7b8098',s.hairCol),K,6)
  group(turn*20,0,1,()=>{path('M-4 34Q-26 24 -44 36M8 34Q30 24 48 36',null,K,6)})}
 else if(k==='comb'){for(let d of [-1,1])path(`M${d*92} 6C${d*100} -34 ${d*84} -58 ${d*66} -62C${d*72} -40 ${d*74} -16 ${d*78} 8Z`,s.hairCol,K,5);path('M-68 -60C-40 -112 40 -116 72 -58C40 -92 -20 -90 -68 -60Z',s.hairCol,K,5)}
 else front0(k,s,turn)}
torso=s=>{torso0(s)
 if(s.kind==='momtop'){path('M-26 80Q0 106 26 80',null,'#ffd91a',7);path('M-46 124H46L56 218Q0 230 -56 218Z','#fff3df',K,4);path('M-40 126L-30 84M40 126L30 84',null,'#fff3df',9);poly2([[0,140],[7,156],[24,158],[11,169],[15,186],[0,177],[-15,186],[-11,169],[-24,158],[-7,156]],'#ffcb32',K,3)}
 if(s.kind==='tie'){path('M-24 80L0 104L24 80Z','#fff',K,4);path('M-8 98L8 98L13 160L0 176L-13 160Z',s===cast.dad?'#ffcb32':'#c83a4a',K,3.5)}
 if(s.kind==='star')poly2([[0,118],[9,138],[31,140],[14,154],[19,176],[0,164],[-19,176],[-14,154],[-31,140],[-9,138]],'#fff',K,4)
 if(s.kind==='coat'){path('M-22 80L0 128L22 80Z','#f4f4fa',K,4);path('M-7 98H7L10 132L0 142L-10 132Z','#2d2f40',K,3);path('M-40 84L-4 140L-10 224M40 84L4 140L10 224',null,K,5);path('M-40 86L-4 140L-30 128ZM40 86L4 140L30 128Z',s.topDark,K,4);dot(14,168,5,'#2d2f40');dot(15,192,5,'#2d2f40')}}
// A number instead of a mouth name is how open a speaking mouth is, 0 to 1.
mouth=(m,t)=>{if(typeof m!=='number')return mouth0(m,t)
 if(m<.12)return path('M-18 46Q2 54 24 44',null,'#34196e',8)
 let w=30-6*m,h=6+20*m,p=oval(2,48,w*.85,h,'#34196e');within(p,()=>{oval(2,48+h*.75,w*.55,h*.5,'#f27d92');if(m>.4)box(-40,48-h-4,84,9,0,'#fff')})}
person=(id,p)=>{if(p.helmet){let o=p.over;p={...p,over:()=>{o?.();group(0,0,1,helmet,p.tilt||0)}}}
 if(id==='grim'&&p.open===undefined)p={...p,open:.62}
 person0(id,p)}
}
function poly2(p,...a){return path('M'+p.map(q=>q.join(' ')).join('L')+'Z',...a)}
function helmet(){path('M-98 -18C-104 -86 -58 -124 0 -124C58 -124 104 -86 98 -18Q0 -52 -98 -18Z',grad(-80,-120,80,-20,'#ff8a5c','#f0503c','#b52d2a'),K,6);path('M-10 -122Q-16 -80 -12 -40H14Q18 -80 12 -122Z','#fff3df',K,4);path('M-92 -14Q-88 60 -40 84M92 -14Q88 60 40 84',null,K,7);path('M-70 -84Q-50 -106 -30 -110',null,'#ffc2a4',7)}
const STAR=(r,q=.45)=>Array.from({length:10},(_,i)=>{let a=-1.5708+i*.62832,R=i%2?r*q:r;return [Math.cos(a)*R,Math.sin(a)*R]})
function star(x,y,r,o={}){group(x,y,1,()=>{c.lineJoin='round';poly2(STAR(r,.52),null,K,r*.42);poly2(STAR(r,.52),grad(0,-r,0,r,'#fff6a8','#ffd91a','#ff9f1c'),'#fff',r*.1);if(o.face){for(let d of [-1,1])d>0&&o.wink?path(`M${r*.1} ${-r*.02}h${r*.24}`,null,K,r*.08):oval(d*r*.2,-r*.05,r*.07,r*.12,K);path(`M${-r*.16} ${r*.16}Q0 ${r*.34} ${r*.16} ${r*.16}`,null,K,r*.07)}},o.r||0)}
// Gerald the cat, sitting up. paper shows the newspaper, talk opens his mouth 0 to 1.
function cat(p={}){let t=p.t||0,f='#6f7390',fd='#4b4e6b',fl='#a3a8c4';c.lineJoin='round'
 path('M58 190C130 200 150 130 118 '+(104+10*Math.sin(t*2))+'',null,K,30);path('M58 190C130 200 150 130 118 '+(104+10*Math.sin(t*2))+'',null,f,20)
 path('M-58 60C-86 120 -84 200 -70 224H70C84 200 86 120 58 60Z',grad(-60,60,70,220,fl,f,fd),K,6);oval(0,170,36,52,'#e9ebf5')
 for(let d of [-1,1])oval(d*34,222,28,15,'#e9ebf5',K,5)
 group(0,0,1,()=>{for(let d of [-1,1])path(`M${d*80} -20L${d*78} -104L${d*24} -66Z`,f,K,6),path(`M${d*68} -44L${d*68} -82L${d*42} -62Z`,'#f2a6b8')
  oval(0,0,90,76,radial(-24,-30,110,'#c0c5dc',fl,f,fd),K,6);oval(0,34,42,28,'#eef0f8')
  for(let i of [-1,0,1])path(`M${i*16} -70L${i*13} -46`,null,fd,7)
  for(let d of [-1,1]){oval(d*36,-4,15,18,'#ffe36b',K,4);oval(d*36+(p.look||0)*5,-2,5,13,K);path(`M${d*36-20} ${-14-(p.bored??1)*0}H${d*36+20}`,null,K,7);if(p.bored!==0)c.save(),c.beginPath(),c.rect(d*36-20,-26,40,12),c.clip(),oval(d*36,-4,17,20,f),c.restore()
   dot(d*36,-2,27,null,'#d9a035',5)}
  path('M-9 -2H9',null,'#d9a035',5);path('M-8 20H8L0 29Z','#f08ba0',K,3)
  if(p.talk>.12)oval(0,40,10,5+13*p.talk,'#34196e',K,3);else path('M0 29Q-4 42 -18 39M0 29Q4 42 18 39',null,K,4)
  for(let d of [-1,1])for(let i of [-1,0,1])line(d*48,26+i*7,d*98,20+i*14,K,2.5)},p.tilt||0)
 if(p.paper){path('M-126 92L0 106L126 92V212L0 226L-126 212Z','#fbf7ea',K,5);line(0,106,0,226,'#b8b0a0',4);txt('THE DAILY',-112,122,98,15,K);txt('BROOMSTICK',12,122,102,15,K);for(let d of [0,1])for(let i=0;i<5;i++)box(d?14:-112,142+i*14,i===4?60:98,5,1,'#b9b2c8');box(60,142,52,44,2,'#8fc3e8',K,2)
  for(let d of [-1,1])oval(d*126,154,17,14,'#e9ebf5',K,5)}}
function leaf(k=1){path('M-34 0Q-8 -26 34 0Q-8 26 -34 0Z',grad(-30,-10,30,10,'#ffb04d','#e8762c'),K,5);line(-46,0,16,0,'#8f4218',3)}
function broomFlat(){ // lies along x, bristles to the left
 path('M-60 0H190',null,K,20);path('M-60 0H190',null,'#b9793f',12);path('M-56 -14L-150 -42Q-176 0 -150 42L-56 14Z',grad(-150,-40,-150,40,'#ffd36b','#e8a53a','#b9762a'),K,6);for(let i=-2;i<3;i++)line(-66,i*4,-152,i*15,'#9a5f22',3);box(-66,-17,16,34,4,'#e4574f',K,4)}
function flyer(p){group(0,40,1,()=>{person('zippzy',{x:0,y:-90,s:.86,legs:'none',lh:[44,170],rh:[96,166],helmet:1,shadow:0,...p,under:()=>{}});group(0,122,1.1,broomFlat);limb(-14,96,46,112,40,170,30,'#3a3f6b','#3a3f6b','#ffffff66');group(46,178,1,()=>{path('M-20 -10H12Q34 -6 34 12H-22Z','#fff',K,5);box(-23,8,58,8,4,'#d95a4a',K,3)});hand(92,56+66,0,1)})}
function sheetSquare(col='#fff',dark='#cfd6ee',r=70){for(let i=2;i>=0;i--)box(-r+i*2,-r*.18+i*13,r*2-i*4,16,7,i?dark:col,K,4)}
function page(day,title,why,k=1){ // training log page. k 0 to 1 stamps CANCELLED
 box(-300,-200,600,400,12,'#fff8e6',K,6);for(let i=0;i<8;i++)line(-280,-110+i*42,280,-110+i*42,'#bcd3ea',2);line(-235,-198,-235,198,'#f2a6b0',3)
 txt(day,-215,-158,200,34,'#7a3fa0');txt(title,-215,-88,330,46,K);if(why)txt(why,-215,120,430,30,'#3f6fb5',600)
 if(k>0)group(40,10,mix(1.9,1,ease(k)),()=>{c.globalAlpha=clamp(k*1.6);box(-190,-42,380,84,12,null,'#e2364a',9);txt('CANCELLED',-168,0,336,48,'#e2364a')},-.12);c.globalAlpha=1}

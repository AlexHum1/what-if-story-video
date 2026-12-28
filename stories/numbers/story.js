// "The Number": timing, shots and sound cues. All times are in seconds.
const lead={hook:.35,baker:.4,mail:.4,milo:.5,what:.35,lies:.35,stand:.55,liar:.3,change:.75,right:.5,except:1.0,home:1.15,twelve:.6,gran:.45,photo:.8,up:.6,not:1.25,thought:.35,wait:1.7,envelope:1.0,invite:.45,still:1.9,skate:.4,forget:2.5}
const at={},line_={};{let t=0;for(let k in lead){t+=lead[k];at[k]=t;line_[k]=t;t+=voiceLength[k]}at.end=t+1.9}
// Key words inside a line. Other voices supply their own times as voiceMarks.
const mark=(k,d)=>at[k]+((typeof voiceMarks==='undefined'?{}:voiceMarks)[k]??d)
const total=Math.round(at.end*25)
const T_NUMBERS=mark('hook',1.75),T_2=mark('baker',.42),T_0=mark('mail',.46),T_47=mark('milo',2.2),T_48=mark('change',1.95),T_GRAN=mark('home',1.25),T_UP=mark('up',.55),T_PINK=mark('thought',.9),T_MEMORY=mark('wait',.72),T_PAPER=mark('envelope',1.55),T_49=mark('invite',2.35),T_SLIP=at.skate+voiceLength.skate+.12,T_CRASH=T_SLIP+1.35
const io=(u,a,b)=>ease((u-a)/(b-a))
// Shots: [start, draw(seconds into the shot, shot length, story time)]
const shots=[
[0,(u,d,T)=>{ // rolling to school
 let x=400+u*150
 cam(x+150,360,1.12,()=>{show2('street')
  person('b',{x:980,y:352,s:.62,t:T,legs:'walk',flip:1,mouth:'flat',open:.7})
  person('a',{x:760,y:350,s:.62,t:T+1,legs:'walk',flip:1})
  board(x,600,.86,wob(u,1.4,.02));person('you',{x,y:348+wob(u,1.4,3),s:.78,t:T,legs:'ride',lh:[-104,128],rh:[104,120],lk:'open',rk:'open',tilt:.05,mouth:'smile',turn:.6})
  for(let i=0;i<4;i++)line(x-120-i*30,500+i*24,x-190-i*42,500+i*24,'#ffffffaa',5)
 })}],
[T_NUMBERS-.73,(u,d,T)=>{ // rub the eyes
 show('street',800,390,1.3,5);let r=u<.5
 person('you',{x:600,y:330,s:2.05,t:T,noblink:1,open:r?.02:1,wide:!r,look:[0,-1],mouth:r?'flat':'o',brow:r?[-6,-6,.4]:[14,14,0],armsFront:r,lh:r?[-37+wob(u,6,6),8+wob(u,9,3)]:[-90,190],rh:r?[37+wob(u,6,6),8-wob(u,9,3)]:[90,190],tilt:r?wob(u,5,.02):0})
 }],
[T_NUMBERS-.12,(u,d,T)=>{ // numbers appear
 let s=1.02+.1*ease(u/d);cam(930,350,s,()=>{show2('street')
  let P=[['d',560,.62,7,.1],['b',740,.6,15,.22],['a',1130,.62,3,.34],['mail',1300,.66,0,.5]]
  for(let [id,x,z,n,o] of P){person(id,{x,y:352,s:z,t:T,legs:'walk',flip:x>900,mouth:id==='mail'?'flat':'smile',open:.8});number(x,352-z*(id==='mail'?178:148),50,n,n,1,{pop:pop(u-o),t:T+x})}
  board(1010,602,.8);person('you',{x:920,y:366,s:.76,t:T,look:[Math.sin(u*5),-.8],wide:1,mouth:'gasp',brow:[12,12,0],turn:Math.sin(u*5)*.6,sweat:1,rh:[92,170],rk:'open'})
 })}],
[at.baker-.2,(u,d,T)=>{ // baker
 show('bakery',740,330,1.02+.03*u,2)
 person('baker',{x:560,y:372,s:1.42,t:T,legs:'none',happy:u>.5,mouth:'smile',tilt:wob(u,.6,.04),lh:[-96,140],rh:[110,112],rk:'open',blush:.6,over:()=>{}})
 box(-20,612,1240,80,0,grad(0,612,0,675,'#c98546','#8a4e25'),K,5);box(-20,600,1240,16,0,'#e6ab66',K,4)
 for(let i=0;i<5;i++)group(860+i*48,596-(i%2)*8,1.05,()=>{path('M-40 6Q-34 -42 0 -44Q34 -42 40 6Q20 -14 0 -12Q-20 -14 -40 6Z',grad(0,-44,0,6,'#ffd58a','#c1762b'),K,4);path('M-16 -38l-6 24M14 -38l8 24',null,'#8a4e25',3)})
 number(900,215,150,2,2,1,{pop:pop(T-T_2),t:T})}],
[at.mail-.2,(u,d,T)=>{ // mailman
 show('street',1330-u*20,400,1.35,4)
 person('mail',{x:480,y:300,s:1.28,t:T,legs:'stand',open:.48,mouth:'flat',brow:[-6,-6,.1],look:[.6,.3],lh:[-70,186],rh:[104,142],turn:.4,over:()=>group(112,120,1,()=>{for(let i of [2,1,0])group(i*5,-i*6,1,()=>{box(-40,-28,80,52,3,'#fffaf0',K,4);path('M-40 -26L0 6L40 -26',null,K,3)},.12+i*.05)})})
 number(870,250,170,0,0,1,{pop:pop(T-T_0),t:T,col:'grey'})}],
[at.milo-.3,(u,d,T)=>{ // hall
 let s=1+.12*ease(u/d);cam(620+40*ease(u/d),350,s,()=>{show2('hall')
  person('a',{x:470,y:352,s:.72,t:T,look:[1,0],turn:.6});number(470,240,46,3,3,1,{t:T})
  person('d',{x:1060,y:352,s:.72,t:T,flip:1,look:[1,0]});number(1060,240,46,7,7,1,{t:T})
  person('milo',{x:690,y:330,s:.86,t:T,turn:-.5,look:[-.9,0],open:.62,mouth:'flat',brow:[-7,-7,.7],lh:[34,150],rh:[-32,158]})
 })
 person('you',{x:185,y:480,s:1.7,t:T,legs:'none',turn:.9,look:[1,-.3],open:.55,brow:[-10,-8,.9],mouth:'flat'})}],
[T_47-.42,(u,d,T)=>{ // Milo close
 show('hall',830,360,1.45+.05*u,6)
 person('milo',{x:520,y:400,s:1.95+.06*ease(u/d),t:T,legs:'none',noblink:1,turn:-.4,look:[-.8,.1],open:.58,brow:[-8,-8,.9],mouth:'smirk',tilt:-.06,lh:[42,150],rh:[-36,160]})
 number(930,230,190,47,47,1,{pop:pop(u-.42),t:T})}],
[at.what-.15,(u,d,T)=>{ // squint
 show('hall',400,360,1.5,6)
 person('you',{x:600,y:380,s:2.35+.1*u,t:T,legs:'none',noblink:1,open:u>.45?.42:.8,look:[.7,-.4],brow:[u>.45?-12:2,u>.45?14:4,.5],mouth:'flat',tilt:.1*ease(u/.7),turn:.4,rh:[52,92]})
 }],
[at.lies-.2,(u,d,T)=>{ // notebook
 let s=1.02+.05*u
 box(0,0,1200,675,0,grad(0,0,1200,675,'#f3b065','#d98442','#b9622f'));for(let i=0;i<9;i++)path('M-10 '+(40+i*84)+'Q500 '+(10+i*84+30*Math.sin(i*4))+' 1220 '+(50+i*82),null,'#8f441f33',5)
 cam(600,337,s,()=>group(560,350,1,()=>{
  box(-352,-262,730,560,16,'#4a205033');box(-370,-280,730,560,16,'#4a63b8',K,6);box(-340,-268,690,536,8,grad(-340,0,350,0,'#efe6d8','#fffdf5','#fffaf0'),K,4)
  for(let i=0;i<9;i++)line(-330,-190+i*54,340,-190+i*54,'#8fb4dc88',3);line(-250,-266,-250,266,'#f08a9a',3)
  for(let i=0;i<9;i++){dot(-318,-220+i*54,9,'#c9b9a8',K,3);path('M-318 '+(-220+i*54)+'q-46 -22 -52 6',null,'#8d88a8',7)}
  let w=(k,fn)=>{if(k<=0)return;c.save();c.beginPath();c.rect(-240,-200,600*clamp(k),420);c.clip();fn();c.restore()}
  w((u-.05)/.5,()=>txt('47 =',-210,-60,240,110,'#34207c'))
  w(.45+(u-.6)/.9,()=>txt('LIES',70,-60,250,118,'#e0322f'))
  let k=clamp((u-1.15)/.28);if(k>0){path('M62 38L'+(62+266*k)+' '+(38-12*k),null,'#e0322f',12);let m=clamp((u-1.4)/.25);if(m>0)path('M'+(326)+' 62L'+(326-250*m)+' '+(62+8*m),null,'#e0322f',12)}
  let px=u<.6?-210+240*clamp((u-.05)/.5):u<1.12?70+250*clamp((u-.6)/.5):u<1.4?62+266*k:326-250*clamp((u-1.4)/.25),py=u<1.12?-20+26*Math.sin(u*34):u<1.4?36:66
  group(px+6,py,1,()=>{limb(330,330,250,250,120,150,96,cast.you.top,cast.you.topDark,cast.you.topLight);path('M0 0L16 -26L120 78L98 100Z','#ffcf3a',K,5);path('M0 0L16 -26L26 -16L10 10Z','#ffe9c9',K,4);box(74,66,120,96,46,'#fff',K,6);for(let j of [0,1,2])box(52+j*8,60+j*28,70,30,15,'#fff',K,5)})
 }))}],
[mark('lies',1.55),(u,d,T)=>{
 show('hall',400,360,1.5,6)
 person('you',{x:600,y:380,s:2.2+.12*u,t:T,legs:'none',noblink:1,open:.55,look:[.2,.1],brow:[10,-8,.3],mouth:'smirk',tilt:-.08,rh:[44,104],rk:'point'})}],
[at.stand-.25,(u,d,T)=>{ // class
 let up=ease((u-.35)/.45),s=1+.1*ease(u/d)
 cam(620,350-10*up,s,()=>{show2('classroom')
  person('you',{x:560,y:400-130*up,s:.86,t:T,legs:'none',open:.8,brow:[-6,-6,.9],mouth:'flat',lh:[-60,176],rh:u>1.5?[150,86]:[60,176],rk:u>1.5?'point':0,turn:up*.7,look:[.8,0]})
  person('milo',{x:900,y:366,s:.8,t:T,legs:'none',turn:-.7,look:[-1,-.3],open:.9,mouth:'flat',brow:[4,4,0]});number(900,220,62,47,47,1,{t:T})
  for(let x of [560,900])box(x-120,506,240,26,6,grad(0,506,0,532,'#f0b878','#c07a40'),K,5),box(x-96,532,14,140,2,'#6d6a88',K,3),box(x+82,532,14,140,2,'#6d6a88',K,3)
  group(520,500,.6,()=>box(-40,-18,80,20,3,'#4a63b8',K,4))
  for(let [id,x,l] of [['b',240,1],['d',1220,-1]]){person(id,{x,y:400,s:.78,t:T,legs:'none',turn:l*.7*up,look:[l,-.3*up],mouth:up>.6?'o':'flat'});number(x,268,48,id==='b'?15:7,id==='b'?15:7,1,{t:T});box(x-110,520,220,26,6,'#dfa065',K,5)}
 })
 // Two heads from behind frame the row.
 for(let [x,h,r] of [[120,'#33233e',120],[1130,'#8b6a3c',128]]){group(x,680,1,()=>{path('M-170 80Q-150 -20 0 -26Q150 -20 170 80Z',x<500?'#c4506a':'#3d9b74',K,7);dot(0,-70+wob(T+x,.5,2),r*.86,radial(-30,-120,r*1.6,h,h,'#1d1230'),K,7);for(let j=-3;j<4;j++)path('M'+j*9+' '+(-70-r*.8)+'Q'+j*30+' '+(-70-r*.3)+' '+j*27+' '+(-70+r*.45),null,'#ffffff1c',5)})}
 }],
[at.liar-.12,(u,d,T)=>{ // shout
 box(0,0,1200,675,0,radial(560,330,760,'#ffe27a','#ff9d3c','#e8503a'))
 for(let i=0;i<34;i++){let a=i/34*6.283+Math.floor(T*12)*.09,r=390+60*Math.sin(i*9+Math.floor(T*12));path('M'+(560+Math.cos(a)*r)+' '+(330+Math.sin(a)*r)+'L'+(560+Math.cos(a-.035)*1100)+' '+(330+Math.sin(a-.035)*1100)+'L'+(560+Math.cos(a+.035)*1100)+' '+(330+Math.sin(a+.035)*1100)+'Z','#fff6')}
 let j=u<.25?wob(u,14,6*(1-u*4)):0
 person('you',{x:440+j,y:320,s:2.3+.2*ease(u/.25),t:T,legs:'none',noblink:1,open:.9,brow:[-14,-14,1.3],mouth:'shout',turn:.6,look:[.8,0],tilt:.05})
 group(900+wob(u,9,3),440,3.2+.5*ease(u/.2),()=>{path('M-90 60L-10 -14L18 22L-50 110Z',cast.you.top,K,3);hand(0,0,'point')},-.06)}],
[at.change-.62,(u,d,T)=>{ // Milo stunned, class staring
 show('classroom',900,330,1.4,5)
 person('milo',{x:600,y:410,s:1.7,t:T,legs:'none',noblink:u<1.2,wide:1,tiny:1,mouth:'flat',brow:[10,10,-.5],look:[-.4,0],sweat:1,lh:[-60,180],rh:[60,180]})
 number(600,100,96,47,47,1,{t:T})}],
[T_48-.75,(u,d,T)=>{ // counter
 box(0,0,1200,675,0,radial(600,337,760,'#5b3da8','#35207a','#1a0f4d'));for(let i=0;i<26;i++){let a=(i*137.5)%360/57.3,r=(i*53+T*60)%620;dot(600+Math.cos(a)*r,337+Math.sin(a)*r*.7,3+i%4,'#ffd97a66')}
 let k=clamp((u-.72)/.38),h=k>0&&k<1?wob(u,18,5):0
 group(600+h,337,1+.12*ease(u/d)+.06*(k>.6?Math.max(0,1-(u-1)/.4):0),()=>number(0,0,330,47,48,k,{t:T}))
 if(u>1){let q=(u-1)/.5;if(q<1){c.globalAlpha=1-q;dot(600,337,240+q*420,null,'#ffe893',14*(1-q)+2);c.globalAlpha=1}}}],
[at.right-.14,(u,d,T)=>{ // triumph
 show('classroom',560,330,1.35,5)
 let b=Math.abs(Math.sin(u*7))*26
 person('you',{x:600,y:390-b,s:1.55,t:T,legs:'none',happy:1,mouth:'grin',brow:[8,8,0],lh:[-118,20],rh:[118,20],tilt:wob(u,1.1,.07)})
 for(let i=0;i<46;i++){let x=(i*741.7)%1200,y=((i*437.3)%700+u*(200+i*7))%720-20;group(x,y,1,()=>box(-7,-4,14,8,1,['#ff6f8d','#ffcf3a','#4bb5ab','#8d74c9'][i%4]),i+u*6)}}],
[at.except-.35,(u,d,T)=>{ // silence: Milo hurt
 show('classroom',900,330,1.5+.04*u,6);box(0,0,1200,675,0,'#1c265f55')
 person('milo',{x:600,y:372,s:2.25+.05*u,t:T,legs:'none',noblink:1,open:.72,look:[-.1,.9],brow:[4,4,-1.1],mouth:u>1.1?'sad':'flat',tilt:.05*ease(u/1.4),blush:0,tears:u>1.5})}],
[at.except+voiceLength.except+.05,(u,d,T)=>{ // smile falls
 show('classroom',560,330,1.35,5);let f=ease((u-.15)/.4)
 person('you',{x:600,y:380+20*f,s:1.8,t:T,legs:'none',noblink:1,open:1,look:[.8,.1],brow:[f*8,f*8,-.7*f],mouth:f<.4?'grin':'wobble',lh:[mix(-118,-76,f),mix(20,190,f)],rh:[mix(118,76,f),mix(20,190,f)],turn:.5*f,sweat:f>.8})
 for(let i=0;i<9;i++)group((i*741.7)%1200,Math.min(690,300+(i*137.3)%300+u*180),1,()=>box(-7,-4,14,8,1,['#ff6f8d','#ffcf3a','#4bb5ab','#8d74c9'][i%4]),i+u*2)}],
[at.home-.4,(u,d,T)=>{ // living room
 let e=ease(u/d);cam(640+60*e,360,1.02+.08*e,()=>{show2('living')
  granChair(960,360,.86,T,{open:.7,look:[0,.7],mouth:'smile'},false)
  let x=150+Math.min(u,1.1)*170;person('you',{x,y:330,s:.86,t:T,legs:u<1.1?'walk':'stand',turn:.6,look:[.8,u>1.2?-.9:0],mouth:'sad',brow:[2,2,-.8],open:.85})
 })}],
[T_GRAN+.55,(u,d,T)=>{ // pan up to her number
 let e=io(u,.15,1.25),y=430-300*e
 cam(610,y,1.12,()=>{c.save();c.translate(-560,-190);c.scale(1.26,1.26);show2('living');c.restore()
  granChair(600,410,1.5,T,{open:.7,look:[0,.8],mouth:'smile'},true)
  number(610,95,150,12604,12604,1,{pop:pop(u-.45),t:T})})
 }],
[at.gran-.15,(u,d,T)=>{ // shock
 show('living',450,330,1.5,6)
 let z=2+.35*pop(u);person('you',{x:600+(u<.4?wob(u,15,5):0),y:370,s:z,t:T,legs:'none',noblink:1,wide:1,tiny:u>.05,mouth:'gasp',brow:[18,18,0],look:[0,-.5],sweat:1})}],
[at.photo-.4,(u,d,T)=>{ // photo in her hands
 show('living',1000,420,1.7,7);box(0,0,1200,675,0,radial(600,300,800,'#ffcf7a44','#ffcf7a00','#2a103a55'))
 let s=1+.06*u/d;group(600,330,s,()=>{
  for(let d of [-1,1])limb(d*560,520,d*430,330,d*286,170,120,cast.gran.top,cast.gran.topDark,cast.gran.topLight)
  group(0,0,1,()=>{box(-236,-232,488,470,10,'#1c0a3344');box(-250,-250,500,480,10,grad(-250,-250,250,230,'#e9b45c','#b87430'),K,7);box(-216,-216,432,412,4,'#fff7e6',K,4)
   let p=box(-196,-196,392,372,2,grad(0,-196,0,176,'#8ed0ff','#dff4ff'),K,4)
   within(p,()=>{oval(-60,190,300,110,'#7cc06c');dot(130,-130,40,'#fff0a8');person('you',{x:-46,y:-30,s:.86,t:.8,noblink:1,happy:1,mouth:'grin',blush:.7,legs:'none',tilt:.08,rh:[108,60],rk:'open'});person('gran',{x:128,y:20,s:.66,t:.8,noblink:1,happy:1,mouth:'smile',legs:'none',tilt:-.1})})
   path('M-196 -196H-20L-140 176H-196Z','#ffffff2b')})
  for(let d of [-1,1])group(d*262,150,1,()=>{c.scale(d,1);box(-50,-46,120,120,50,'#fff',K,6);let q=u>.9?ease((u-.9)/.5)*Math.sin((u-.9)*3)*10:0;for(let i of [0,1,2])box(-70+(d>0?q:0),-40+i*32,74,30,15,'#fff',K,5)})
 },-.025)}],
[at.up-.3,(u,d,T)=>{ // number ticks
 show('living',1000,350,1.45,6);let k=clamp((T-T_UP)/.45)
 person('gran',{x:600,y:480,s:1.6,t:T,legs:'none',noblink:u<1,happy:T>T_UP+.1,open:.7,look:[0,.9],mouth:'smile',blush:.7*k+.2,tilt:-.05})
 number(600,112,130,12604,12605,k,{t:T})
 if(k>=1){let q=(T-T_UP-.45)/.6;if(q<1){c.globalAlpha=1-q;group(600,120,1,()=>{c.scale(1,.42);dot(0,0,300+q*300,null,'#ffe893',10)});c.globalAlpha=1}}}],
[at.not-.75,(u,d,T)=>{ // understands
 show('living',450,330,1.4+.06*u,6);let k=io(u,.5,1.1)
 person('you',{x:600,y:375,s:2.2+.1*u,t:T,legs:'none',noblink:1,open:1,wide:u<.9,look:[.5,-.5],brow:[12,12,-.9*k],mouth:u<1?'o':'flat',tears:u>1.3})}],
[at.thought-.12,(u,d,T)=>{ // the meaning changes
 let e=ease(u/d);cam(660+30*e,340-10*e,1.08+.1*e,()=>{show2('living');let k=clamp((T-T_PINK)/.3)
  let hug=ease((T-at.thought-voiceLength.thought-.1)/.45),x=mix(480,775,hug)
  granChair(900,350,.98,T,{happy:hug>.3,open:.9,look:[-.8,0],turn:-.5,mouth:'smile',blush:.5,rh:[70,180],lh:hug>.2?[-130,120]:[-60,180],tilt:-.05-.05*hug},false)
  person('you',{x,y:342+16*hug,s:.95,t:T,legs:hug>0&&hug<1?'walk':'stand',happy:hug>.4,open:1,turn:.7,look:[.8,-.5],mouth:hug>.4?'smile':'o',brow:[8,8,-.5],blush:hug,tilt:.12*hug,rh:hug>.3?[110,120]:[78,196]})
  let n=12605+Math.max(0,Math.floor((T-T_PINK-.9)/.35));n=Math.min(n,12609)
  if(k<1)number(900,130,96,12605,12605,1,{t:T,pop:1-k*.6});if(k>0)number(835,130,90,n,n,1,{t:T,col:'pink',pop:pop(T-T_PINK)})
  if(k>0)for(let i=0;i<12;i++){let q=((T-T_PINK)*.45+i*.21)%1.6;if(q<1&&T-T_PINK>i*.1){c.globalAlpha=(1-q)*.9;group(700+(i*97)%420+wob(q+i,1,16),330-q*280,.35+(i%3)*.12,()=>heartShape());c.globalAlpha=1}}
 });box(0,0,1200,675,0,radial(660,330,800,'#ffcf7a22','#ffcf7a08','#3a103a44'))}],
[at.wait-.7,(u,d,T)=>{ // realise
 show('living',450,330,1.45,6);let k=u>.75
 person('you',{x:600,y:380,s:2.25,t:T,legs:'none',noblink:1,open:1,wide:k,look:k?[0,0]:[.7,-.3],brow:k?[16,16,-.4]:[6,6,0],mouth:k?'o':'smile',tilt:k?0:.08})}],
[T_MEMORY,(u,d,T)=>{ // memory of Milo
 show('classroom',900,330,1.5,6)
 person('milo',{x:600,y:470,s:1.8+.05*u,t:T,legs:'none',noblink:1,open:.72,look:[0,.9],brow:[4,4,-1.1],mouth:'sad'})
 number(600,105,115,48,48,1,{t:T,col:'pink'})
 box(0,0,1200,675,0,radial(600,337,760,'#fff3d600','#fff3d622','#fff8e8f0'))}],
[at.envelope-.4,(u,d,T)=>{ // yard
 let k=io(u,.7,1.25);cam(600,372,1.04+.05*u/d,()=>{show2('yard')
  person('you',{x:400,y:320,s:.92,t:T,turn:.6,look:[.8,.2],open:1,mouth:'flat',brow:[8,8,0]})
  person('milo',{x:810,y:320,s:.92,t:T,turn:-.4,look:[-.2,.9],open:.7,mouth:'wobble',brow:[2,2,-1],blush:.8,sweat:1,rh:[70,190],lh:[mix(-74,-168,k),mix(190,140,k)],over:()=>group(mix(-74,-168,k)-22,mix(190,140,k)-12,.62,()=>envelope())})
  number(810,166,72,48,48,1,{t:T,col:'pink'})
 })}],
[T_PAPER,(u,d,T)=>{ // envelope
 show('yard',700,400,1.6,7);limb(1260,600,1080,520,880,430,130,'#f4f0ff','#c9bfe4','#fff')
 group(560,340,2.5+.12*u,()=>envelope(),-.05);group(850,425,1,()=>{box(-60,-60,170,130,56,'#fff',K,7);for(let i of [0,1,2])box(-96,-52+i*38,96,36,18,'#fff',K,6)})}],
[at.invite-.2,(u,d,T)=>{ // invitation
 show('yard',700,400,1.6,7);let s=1+.04*u;group(600,350,s,()=>{
  box(-388,-262,800,560,14,'#1c0a3340');box(-400,-280,800,560,14,'#fffaf0',K,7);box(-378,-258,756,516,8,null,'#ffb347',6)
  for(let i=0;i<9;i++){let x=-330+i*82;path('M'+(x-20)+' -254L'+(x+20)+' -254L'+x+' -214Z',['#ff6f8d','#ffcf3a','#4bb5ab','#8d74c9'][i%4],K,3)}
  txt('MY BIRTHDAY!',-250,-150,500,62,'#e23a72');txt('You\'re invited',-150,-76,300,40,K,700)
  // Crossed-out attempts behind the final answer.
  let W=['Come if you want','Wanna come?','You can say no','Please come'];for(let [i,w] of W.entries()){let y=-14+i*56,k=clamp((u-.35-i*.3)/.22);if(u<.1+i*.3)continue;c.globalAlpha=i<3?.75:1;txt(w,-300,y,i<3?270:300,i<3?28:40,i<3?'#6d648c':'#34207c',650);c.globalAlpha=1;if(i<3&&k>0)path('M-310 '+(y+6)+'L'+(-310+300*k)+' '+(y-8*k),null,'#e0322f',7)}
  group(210,90,1,()=>{path('M-96 30H96V104H-96Z',grad(0,30,0,104,'#ffb3c8','#f07a9c'),K,5);path('M-96 30H96V48Q80 72 64 50Q48 74 32 50Q16 74 0 50Q-16 74 -32 50Q-48 74 -64 50Q-80 72 -96 48Z','#fff',K,4);for(let x of [-50,0,50]){box(x-5,-14,10,44,2,'#4bb5ab',K,3);group(x,-24,.9+.12*Math.sin(T*13+x),()=>path('M0 -22Q14 0 0 8Q-14 0 0 -22Z','#ffcf3a','#f08a0c',4))}})
 },.02)}],
[T_49-.4,(u,d,T)=>{ // Milo looks up
 show('yard',850,370,1.5,6);let k=clamp((T-T_49)/.4)
 person('milo',{x:600,y:475,s:1.7,t:T,legs:'none',noblink:u<1,open:k>.5?1:.75,look:k>.5?[-.4,-.1]:[0,.8],brow:[6,6,-1+.5*k],mouth:u>1.35?'smile':'wobble',blush:1,tilt:.05})
 number(600,112,130,48,49,k,{t:T,col:'pink'})}],
[at.invite+voiceLength.invite+.35,(u,d,T)=>{ // friends
 cam(600,372,1.12+.04*u,()=>{show2('yard')
  person('milo',{x:765,y:330,s:.98,t:T,flip:1,happy:1,mouth:'grin',blush:1,tilt:.06,lh:[-80,190],rh:[150,40],rk:'open',bob:-Math.abs(wob(u,1.6,8))})
  person('you',{x:450,y:330,s:.98,t:T,happy:1,mouth:'grin',blush:.5,tilt:.06,rh:[150,40],rk:'open',bob:-Math.abs(wob(u,1.6,8))})
  if(u>.05&&u<.4)for(let i=0;i<8;i++){let a=i*.785;line(606+Math.cos(a)*34,350+Math.sin(a)*34,606+Math.cos(a)*(50+u*60),350+Math.sin(a)*(50+u*60),'#ffcf3a',7)}
 })}],
[at.still-.3,(u,d,T)=>{ // mailman walks
 let x=420+u*110;cam(x+130,360,1.12,()=>{show2('street')
  person('mail',{x,y:345,s:.8,t:T,legs:'walk',open:.5,mouth:'flat',turn:.6,look:[.6,-.4],brow:[-5,-5,.1],rh:[60,130],over:()=>box(30,92,66,44,3,'#fffaf0',K,4)})
  number(x,186,84,0,0,1,{t:T,col:'grey',pop:1})
 })}],
[at.skate-.1,(u,d,T)=>{ // the board waits
 show('street',1050,500,2.3);let k=ease((T-T_SLIP+.55)/.5)
 oval(700,520,300,24,'#1a0f4d33');board(700,452,2.5)
 group(mix(80,640,k),mix(190,360,k)-90*Math.sin(k*3.14),2.3,()=>{path('M-18 -160L-14 0H24L30 -160Z',cast.mail.legs,K,4);path('M-24 -8H20Q46 0 46 28H-26Z','#2a2540',K,5);box(-28,24,78,10,4,'#6d4a35',K,3)},-.16*(1-k))}],
[T_SLIP,(u,d,T)=>{ // slip
 let q=u/1.35,x=560+q*260,y=330-330*q+420*q*q;cam(640,340,1.06,()=>{show2('street',760)
  board(420-u*900,606,.9,-.2*u)
  for(let i=0;i<13;i++){let a=i*1.7,r=u*(210+i*22);group(560+q*160+Math.cos(a)*r,330+Math.sin(a)*r*.7+u*u*170,.62,()=>{box(-38,-26,76,52,3,'#fffaf0',K,4);path('M-38 -24L0 6L38 -24',null,K,3)},a+u*7)}
  group(x,y+90,1,()=>person('mail',{x:0,y:-90,s:.85,t:T,noblink:1,wide:1,tiny:1,mouth:'shout',brow:[18,18,-.6],legs:'fly',lh:[-120,40],rh:[126,30],lk:'open',rk:'open',shadow:0}),-1.5*ease(q*1.05))
  for(let i=0;i<10;i++){let a=i*.63+.2;line(640+Math.cos(a)*430,330+Math.sin(a)*300,640+Math.cos(a)*600,330+Math.sin(a)*420,'#ffffffbb',7)}
 })
 let n=u<.15?0:Math.floor(Math.pow(u*1.02,3)*62)+1;group(600+wob(u,13,3+u*3),105,1,()=>number(0,0,130+u*40,n,n,1,{t:T,col:n?'pink':'grey',still:1}))}],
[T_CRASH,(u,d,T)=>{ // aftermath
 let j=u<.3?wob(u,16,14*(1-u/.3)):0,s=1.06+.05*Math.min(1,u/3);cam(640+j,360+j*.6,s,()=>{show2('street',760)
  if(u<.6){c.globalAlpha=1-u/.6;for(let i=0;i<9;i++)dot(440+i*62,600-u*50*(1+i%3),36+u*50,'#efe6f2');c.globalAlpha=1}
  group(690,540,1,()=>person('mail',{x:0,y:0,s:.95,t:T,noblink:1,open:.45+.1*Math.sin(u*3),mouth:'wobble',brow:[2,8,-.8],look:[Math.sin(u*5)*.8,Math.cos(u*5)*.8],shadow:0,lh:[-108,96],rh:[90,160],lk:'open',legs:'stand'}),-1.42)
  for(let i=0;i<6;i++){let a=i*1.047+u*3.4;group(690+Math.cos(a)*112,470+Math.sin(a)*26,.62,()=>path('M0 -24L7 -8L24 -7L11 4L15 21L0 12L-15 21L-11 4L-24 -7L-7 -8Z','#ffcf3a',K,4),a)}
  for(let i=0;i<8;i++)group(440+(i*131)%560,628+(i%3)*14,.6,()=>{box(-38,-26,76,52,3,'#fffaf0',K,4);path('M-38 -24L0 6L38 -24',null,K,3)},i*1.3)
  if(u>.55&&u<1.6)group(690+wob(u,1.4,90),150+(u-.55)*300,.6,()=>{box(-38,-26,76,52,3,'#fffaf0',K,4);path('M-38 -24L0 6L38 -24',null,K,3)},wob(u,1.4,.6))
  let e=ease((u-.9)/.5);person('you',{x:mix(60,290,e),y:352,s:.84,t:T,turn:.6,look:[.8,.5],mouth:'awk',brow:[8,8,-.8],sweat:1,legs:e>0&&e<1?'walk':'stand',rh:u>2.2?[70+wob(u,3,16),40]:[74,190],rk:'open'})
 })
 let n=Math.min(9999,Math.floor(170+Math.pow(Math.max(0,u-.2),2.1)*820));number(720,170,118,n,n,1,{t:T,col:'pink'})
 let f=clamp((T-(total/25-.5))/.45);if(f>0)box(0,0,1200,675,0,'rgba(20,10,50,'+f+')')}]
].sort((a,b)=>a[0]-b[0])
function show2(name,shift=0){let [fn,W]=sets[name],b=place(name,fn,0,W);c.drawImage(b.m,-shift,0,b.W,750)}
function envelope(){path('M-100 -62L-40 -66L20 -60L98 -65L101 -6L97 62L30 60L-34 66L-101 60L-97 4Z',grad(-100,-60,100,60,'#fff3da','#ffe3b0','#f2c987'),K,4);path('M-98 -60L-4 14L97 -63',null,K,3.5);path('M-60 -20L-34 6L-50 40M52 -30L38 4L66 30M-10 26L8 44L-6 60',null,'#c99a5e',2.5);txt('For you',-42,38,84,20,'#34207c',750)}
function granChair(x,y,s,t,p,big){group(x,y,s,()=>{
 path('M-150 250V-20Q-150 -110 -60 -112H60Q150 -110 150 -20V250Z',grad(-150,-100,150,250,'#e58a5a','#c2603f','#8f3f34'),K,7);path('M-112 200V-6Q-110 -76 -50 -78H50Q110 -76 112 -6V200Z',null,'#8f3f3488',5)
 for(let [u,v] of [[-60,-30],[60,-30],[0,-56]])dot(u,v,6,'#8f3f34')
 person('gran',{x:0,y:10,s:1,t,legs:'none',shadow:0,lh:[-34,176],rh:[36,176],...p,x:0,y:10,s:1,under:()=>{path('M-70 196Q0 176 70 196L92 262H-92Z',cast.gran.legs,K,6)},over:()=>{if(!p.lh)group(0,168,.36,()=>{box(-80,-76,160,150,8,'#d99a45',K,10);box(-60,-56,120,110,3,'#a9dcff',K,6);dot(0,-6,32,'#fff',K,8)})}})
 box(-150,226,300,60,16,grad(0,226,0,286,'#d0714a','#8f3f34'),K,7)
 for(let d of [-1,1]){box(d*150-38,116,76,170,34,grad(0,116,0,286,'#ee9a68','#b8573d'),K,7);box(d*128-12,284,24,24,3,'#5f3a2a',K,5)}
})}
const story={voice:line_,total,cues:{numbers:T_NUMBERS,baker:T_2,mail:T_0,n47:T_47,n48:T_48,shout:at.liar,right:at.right,silence:at.except-.35,resume:at.home-.4,gran:T_GRAN+1,shock:at.gran-.15,up:T_UP,pink:T_PINK,memory:T_MEMORY,envelope:at.envelope-.4,paper:T_PAPER,card:at.invite-.2,n49:T_49,five:at.invite+voiceLength.invite+.4,still:at.still-.3,slip:T_SLIP,crash:T_CRASH,write:at.lies-.15,cuts:shots.map(s=>s[0]),end:total/25}}
function render(f){
 let T=f/25,i=shots.length-1;while(shots[i][0]>T+.001)i--
 let a=shots[i][0],b=i+1<shots.length?shots[i+1][0]:total/25
 c.save();c.setTransform(can.width/1200,0,0,can.height/675,0,0);c.globalAlpha=1;c.fillStyle='#1a0f4d';c.fillRect(0,0,1200,675);c.lineCap='round';c.lineJoin='round'
 shots[i][1](T-a,b-a,T)
 box(0,0,1200,675,0,radial(600,337,780,'#1a0f4d00','#1a0f4d00','#1a0f4d00','#1a0f4d3a'));c.restore()
}

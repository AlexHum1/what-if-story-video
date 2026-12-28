// Two grown-ups in winter clothes, drawn from the ground up: (0,0) is between the feet and y goes up as minus.
// fig(id, pose) draws a figure. Pose:
//   turn -1..1, look [x,y], tilt, open 0..1, brow [raise, worry], mouth 'flat|sad|part|smile|grit' or 0..1 while speaking
//   lh, rh hands [x,y] from the hip; hip [x,y]; feet [[x,y],[x,y]]; knees [[x,y],[x,y]] for sitting; bend -1|1 which way knees go; lean; back 1
//   cold, frost, breath 0..1; cut; tired; tears; bare (no gloves); over() draws on top
const O='#1a1a2c'
const folk={
 you:{skin:'#e3b48f',sk2:'#b9805f',hair:'#33241f',hair2:'#6b4d3b',top:'#a8453a',top2:'#6f2a28',leg:'#3b4055',leg2:'#282c3e',glove:'#3b3f4a',glove2:'#23262f',sh:49,hipw:36,jaw:1.06},
 her:{skin:'#edc3a4',sk2:'#c28c6f',hair:'#5d2a20',hair2:'#96503a',top:'#d0a040',top2:'#8f6824',leg:'#46505e',leg2:'#2f3642',glove:'#e9e0d0',glove2:'#b3a58f',hat:'#e9e0d0',hat2:'#b3a58f',sh:42,hipw:36,jaw:.94}}
function bone(P,w,col,dark){let d='M'+P.map(p=>p.map(v=>v.toFixed(1)).join(' ')).join('L'),p=new Path2D(d);paint(p,null,O,w+6);paint(p,null,dark,w);c.save();c.translate(-w*.12,-w*.08);paint(p,null,col,w*.7);c.restore()}
function knee(a,b,l1,l2,dir){let dx=b[0]-a[0],dy=b[1]-a[1],d=Math.min(l1+l2-.5,Math.hypot(dx,dy)||1),q=(l1*l1-l2*l2+d*d)/(2*d),h=Math.sqrt(Math.max(0,l1*l1-q*q)),L=Math.hypot(dx,dy)||1;return [a[0]+dx/L*q-dy/L*h*dir,a[1]+dy/L*q+dx/L*h*dir]}
function palm_(x,y,s,a=0,open=0){group(x,y,1,()=>{if(open)for(let i=0;i<4;i++)bone([[0,4],[(i-1.5)*6,22-Math.abs(i-1.5)*2]],5,s.skin,s.sk2);path('M-9 -6Q-11 12 -5 18Q4 22 9 14Q12 2 9 -6Z',s.skin,O,3);bone([[7,2],[12,10]],4.5,s.skin,s.sk2)},a)}
// The head: chin at y 100, crown at -108. Used at every size.
function head(id,p){let s=folk[id],T=p.t||0,tn=p.turn||0,w=p.wear||0,her=id==='her',sw=(p.wind??.25)*(8*Math.sin(T*1.7)+4*Math.sin(T*3.1)),f=tn*21
 let hairG=(a=-100,b=130)=>grad(-60,a,60,b,s.hair2,s.hair,s.hair)
 if(p.back){if(her)path(`M-78 -20C-92 -128 92 -128 78 -20C96 40 ${84+sw} 110 ${70+sw} 168Q${40+sw} 186 ${20+sw} 172Q${sw} 192 ${-24+sw} 174Q${-50+sw} 184 ${-72+sw} 160C${-92+sw} 100 -94 40 -78 -20Z`,hairG(),O,6);else path('M-76 0C-92 -124 92 -124 76 0Q74 50 48 78Q0 92 -48 78Q-74 50 -76 0Z',hairG(-110,80),O,6)
  let n=her?5:4;for(let i=0;i<n;i++){let x=-46+i*92/(n-1);path(`M${x*.6} -92Q${x*1.3} -10 ${x+(her?sw*.7:0)} ${her?150:62}`,null,s.hair2+'99',4)}if(s.hat){path('M-82 -36C-92 -136 92 -136 82 -36Q0 -10 -82 -36Z',s.hat,O,6);path('M-86 -40Q0 -12 86 -40L85 -64Q0 -36 -85 -64Z',s.hat,O,5)}return}
 if(her)path(`M-70 -40C-104 40 ${-96+sw} 110 ${-84+sw*1.4} ${156+sw}Q${-54+sw} 176 ${-34+sw} 150L-20 60H20L${34+sw} 150Q${58+sw} 176 ${84+sw*1.4} ${152-sw}C${98+sw} 100 104 40 70 -40Z`,hairG(),O,6)
 let j=s.jaw,ear=d=>{if(tn*d<.55)oval(d*(73*Math.min(j,1))-tn*8,8,11,19,s.skin,O,5)};if(!her){ear(-1);ear(1)}
 let fp=`M-72 -30C-77 28 ${-62*j} 72 ${-27*j} 96Q0 ${108} ${27*j} 96C${62*j} 72 77 28 72 -30C70 -98 -70 -98 -72 -30Z`,sk=grad(-70,-60,70,70,s.skin,s.skin,s.sk2),H=path(fp,sk,O,6)
 within(H,()=>{let lit=p.lit??1;path(`M${26*lit+f*.5} -100Q${72*lit} 0 ${14*lit} 112H${90*lit}V-100Z`,s.sk2+'70')
  if(p.cold){for(let d of [-1,1])oval(f+d*42,36,20,12,'#d2543c38');oval(f*1.5,34,11,9,'#d2543c55')}
  if(p.cut){path('M-52 -44l13 17 -5 11',null,'#8e2f2a',5);path('M-40 -18q-3 12 1 22',null,'#8e2f2a99',3.5)}
  if(p.fever){for(let d of [-1,1])oval(f+d*40,34,24,16,'#d2543c40')}
  if(w&&!her){c.globalAlpha=.34*w;path(`M-80 26Q${f-34} 44 ${f-26} 58Q${f} 44 ${f+26} 58Q${f+34} 44 80 26V112H-80Z`,'#3a2b30');c.globalAlpha=1}
  if(w){c.globalAlpha=.3*w;oval(-46,44,17,8,'#6a4a35');oval(50,-52,14,7,'#6a4a35');oval(14,82,10,5,'#6a4a35');c.globalAlpha=1}
  path(`M-80 -44Q0 -78 80 -44V-110H-80Z`,s.sk2+'66')})
 // eyes
 let o=p.open??1,b=(T+(her?.9:0))%3.7;if(b<.13&&!p.noblink)o=Math.min(o,Math.abs(b-.065)/.065);let [lx,ly]=p.look||[0,0],[up,wo]=p.brow||[0,0]
 for(let d of [-1,1]){let k=1-.22*Math.max(0,tn*d),x=f+d*31*(1-.1*Math.abs(tn)),y=2
  group(x,y,1,()=>{c.scale(k*d,1);let h=13*Math.max(.02,o)
   if(o<.12)path('M-18 3Q0 11 19 1',null,O,her?6:5.5)
   else{let e=new Path2D(`M-17 5Q-8 ${3-h*1.25} 6 ${3-h*1.12}Q16 ${4-h*.6} 20 0Q8 12 -5 11Q-13 10 -17 5Z`);paint(e,'#f4efe8');c.save();c.clip(e);let ix=(lx*8*d)+1,iy=ly*5;dot(ix,iy,10.5,her?'#5d7f6b':'#5a4231');dot(ix,iy,10.5,null,O,2.4);dot(ix,iy,5,'#14121f');dot(ix-3.5*d,iy-4.5,2.8,'#fff');path('M-20 -14H24V-4Q0 -10 -20 -2Z','#2a203055');c.restore();path(`M-18 6Q-8 ${3-h*1.25} 6 ${3-h*1.12}Q16 ${4-h*.6} 21 -1`,null,O,her?6.5:5);if(her)path('M19 -1L26 -6',null,O,4);path('M-6 13Q6 14 14 7',null,s.sk2,2.5);path(`M-12 ${-7-h*.7}Q4 ${-13-h*.75} 19 ${-6-h*.45}`,null,s.sk2,2.8)}
   if(w>.4||p.tired)path('M-13 19Q2 25 15 16',null,s.sk2,3)
   if(p.tears&&o>.12){path('M-15 8Q0 15 18 5',null,'#dff2ff',3.5);let q=(T*.45+(d>0?.35:0))%1;path(`M4 14Q7 ${20+30*q} 5 ${24+62*q}`,null,'#d5efffaa',4);dot(5,26+62*q,4,'#e8f7ff')}
   path(`M-19 ${-23-up-wo*9}Q0 ${-33-up} 22 ${-23-up+wo*5}`,null,her?'#4a231c':s.hair,her?6.5:9.5)})}
 path(`M${f*1.35+(tn>=0?-3:3)} 4Q${f*1.5+(tn>=0?9:-9)} 30 ${f*1.55+(tn>=0?9:-9)} 36Q${f*1.4} 44 ${f*1.3+(tn>=0?-7:7)} 39`,null,s.sk2,4.5)
 let m=p.mouth??'flat',mx=f*1.15,lip=her?'#a8514b':'#8c5548'
 group(mx,66,1,()=>{if(typeof m==='number'&&m<.12)m='flat';if(typeof m==='number'){let h=4+13*m,W=20-4*m,q=oval(0,1,W,h,'#3a1622',O,3.5);within(q,()=>{box(-30,-h-1,60,5+3*m,0,'#f6efe6');oval(0,h+2,13,7*m+2,'#b75a5c')});path(`M-10 ${h+7}Q0 ${h+10} 10 ${h+7}`,null,s.sk2,3)}
  else if(m==='flat'){path('M-19 0Q-6 -3 0 0Q6 -3 19 0',null,O,4.5);path('M-10 9Q0 13 10 9',null,her?lip:s.sk2,her?4.5:3)}
  else if(m==='sad'){path('M-19 5Q-6 -3 0 -1Q6 -3 19 5',null,O,4.5);path('M-9 11Q0 14 9 11',null,her?lip:s.sk2,4)}
  else if(m==='smile'){path('M-20 -3Q0 8 21 -4',null,O,4.5);path('M-9 11Q0 14 9 11',null,her?lip:s.sk2,4)}
  else if(m==='part'){path('M-17 0Q0 -7 17 0Q8 9 0 9Q-8 9 -17 0Z','#3a1622',O,3.5);path('M-10 13Q0 17 10 13',null,her?lip:s.sk2,4)}
  else if(m==='grit'){let q=box(-22,-8,44,17,7,'#f3ece2',O,4);within(q,()=>{line(-24,0,24,0,O,2);for(let i=-2;i<3;i++)line(i*9,-9,i*9,10,O,1.6)})}
  if(p.dry){path('M-8 -2l3 5M6 -1l-2 6',null,'#fff6ee',2.4)}})
 // hair in front
 if(her){path(`M-76 34C-90 -76 -48 -118 6 -114C70 -112 90 -62 76 36C74 0 62 -36 ${26+f*.4} -66C${8+f*.3} -34 -34 -26 -58 -18C-68 -4 -72 16 -76 34Z`,grad(-60,-110,60,10,s.hair2,s.hair),O,5.5)
  path(`M-75 20C-84 60 ${-88+sw*.6} 96 ${-70+sw} 128C${-62+sw*.5} 92 -60 50 -64 0Z`,s.hair,O,5);path(`M75 20C84 60 ${88+sw*.6} 96 ${72+sw} 124C${62+sw*.5} 92 60 50 64 0Z`,s.hair,O,5)
  path('M-50 -76Q-14 -104 34 -92M40 -80Q62 -54 66 -14',null,s.hair2,5);if(p.wet||w>.3)path(`M${10+f*.4} -62Q${2+f} -30 ${10+f} 8M${24+f*.3} -66Q${34+f} -40 ${40+f} -14`,null,s.hair,5)}
 else{let g=w*16;path(`M-77 ${4+g}C-94 -84 -56 -122 -2 -118C64 -120 92 -80 77 ${4+g}L68 -24L58 ${-46+g*.6}L38 -44L22 ${-58+g}L2 -46L-18 ${-60+g}L-38 -44L-56 ${-48+g*.6}L-68 -22Z`,grad(-60,-110,60,0,s.hair2,s.hair),O,5.5);path('M-46 -84Q-10 -106 32 -94M-60 -60Q-62 -72 -52 -82',null,s.hair2,5);if(p.wet)path(`M${-14+f} -56L${-8+f} -18M${16+f} -56L${14+f} -26`,null,s.hair,6)}
 if(s.hat&&!p.nohat){path('M-82 -36C-92 -136 92 -136 82 -36Q0 -66 -82 -36Z',grad(-70,-110,70,0,s.hat,s.hat,s.hat2),O,5.5);path('M-87 -26Q0 -58 87 -26L85 -58Q0 -92 -85 -58Z',s.hat,O,5);for(let i=-3;i<4;i++)line(i*22,-47-14*(1-(i/3.6)**2),i*22.5,-70-14*(1-(i/3.6)**2),s.hat2,4)}
 if(p.frost){c.globalAlpha=p.frost;for(let i=0;i<30;i++)dot(-72+144*rand(i+3),(her?-62:-88)+(her?26:40)*rand(i+50)-(her?0:10),2+2.4*rand(i+9),'#f3f8ff');for(let d of [-1,1])for(let i=0;i<5;i++)dot(f+d*31-16+i*8,-26+3*rand(i),2.2,'#f3f8ff');if(her)for(let i=0;i<14;i++)dot((i%2?1:-1)*(74+8*rand(i)),20+90*rand(i+20),2.5,'#f3f8ff');c.globalAlpha=1}
 if(p.breath){let q=((T+(her?.8:0))*.42)%1;for(let i=0;i<4;i++){let r=(14+46*q)*(.7+.3*rand(i)),x=f*1.4+(tn*50+(tn>=0?16:-16))*q+(i-1.5)*13*q,y=76+18*q-10*rand(i)*q;dot(x,y,r,radial(x,y,r,'rgba(240,246,255,'+(.34*p.breath*Math.sin(q*3.14)).toFixed(3)+')','rgba(240,246,255,0)'))}}
 if(p.sweat||p.wet)for(let [x,y,q] of [[-52,-26,.2],[46,30,.6],[-34,60,.85]]){let v=(T*.5+q)%1;path(`M${x} ${y+v*14-7}q5 8 0 11q-5 -3 0 -11Z`,'#dff3ffcc')}
}
function fig(id,p){let s=folk[id],w=p.wear||0,T=p.t||0,[hx,hy]=p.hip||[0,-238],br=1.6*Math.sin(T*2.1+(id==='her'?1:0)),lean=p.lean||0,bk=p.back
 let F=p.feet||[[-20,0],[22,0]],cut=w>.3
 // legs
 for(let i of p.bend<0?[0,1]:[1,0]){let a=[hx+(i?17:-17),hy+8],b=[F[i][0],F[i][1]-10],k=p.knees?p.knees[i]:knee(a,b,118,116,p.bend??(i?-1:1)*.35)
  if(!p.knees&&!p.bend)k=[(a[0]+b[0])/2+(i?4:-4),(a[1]+b[1])/2]
  bone([a,k,b],cut?22:26,cut?s.skin:s.leg,cut?s.sk2:s.leg2);if(cut){let q=[mix(k[0],b[0],.32),mix(k[1],b[1],.32)];bone([a,k,q],29,s.leg,s.leg2);path(`M${q[0]-14} ${q[1]+4}l5 9 5 -8 5 10 5 -9 6 7`,null,s.leg2,4)}
  group(b[0],b[1],1,()=>path('M-11 -4Q-12 14 0 14H18Q26 13 22 5Q14 -2 9 -6Z',w>.1?s.skin:'#3a3340',O,3.5),p.footA?p.footA[i]:0)}
 group(hx,hy,1,()=>{let S=s.sh,sy=-158+br,arm=d=>{let a=[d*(S-7),sy+14],h=(d<0?p.lh:p.rh)||[d*(S+10),6],e=knee(a,h,74,72,(d<0?p.le:p.re)??(d<0?1:-1)*(h[1]>a[1]?1:-1)*.999);let dist=Math.hypot(h[0]-a[0],h[1]-a[1]);if(dist>144)h=[a[0]+(h[0]-a[0])*144/dist,a[1]+(h[1]-a[1])*144/dist]
   bone([a,e,[mix(e[0],h[0],.86),mix(e[1],h[1],.86)]],31,s.top,s.top2);palm_(h[0],h[1],p.bare?s:{skin:s.glove,sk2:s.glove2},Math.atan2(h[1]-e[1],h[0]-e[0])-1.57,d<0?p.lo:p.ro)}
  if(p.behind)for(let d of p.behind)arm(d)
  if(!bk){bone([[0,sy-26],[0,sy+8]],id==='her'?22:27,s.sk2,s.sk2)}
  if(id==='her'&&bk===undefined&&0);let W=id==='her'?28:37,H=s.hipw,q=path(`M${-S+8} ${sy}Q${-S-4} ${sy+4} ${-S} ${sy+30}L${-W} -62L${-H-3} 14Q0 22 ${H+3} 14L${W} -62L${S} ${sy+30}Q${S+4} ${sy+4} ${S-8} ${sy}Q${16} ${sy-8} 0 ${sy-8}Q-16 ${sy-8} ${-S+8} ${sy}Z`,grad(-S,sy,S,0,s.top,s.top,s.top2),O,4)
  within(q,()=>{path(`M${S*.35} ${sy-10}Q${W+4} -70 ${H*.3} 30H90V${sy}Z`,s.top2+'99');for(let y of [-122,-88,-54,-20])path(`M-70 ${y}Q0 ${y+13} 70 ${y}`,null,s.top2,3.5);line(0,sy,0,20,s.top2,4);if(w>.3){c.globalAlpha=.4*w;oval(-18,-90,18,12,'#5a4433');oval(20,-24,16,9,'#5a4433');c.globalAlpha=1;path('M-34 -34l14 10 -6 8 12 6',s.skin,O,2.5)}})
  if(id==='her')path(`M-31 ${sy-14}Q0 ${sy+6} 31 ${sy-14}Q36 ${sy+8} 24 ${sy+16}Q0 ${sy+26} -24 ${sy+16}Q-36 ${sy+8} -31 ${sy-14}Z`,'#8d3b4a',O,4);else path(`M-34 ${sy-20}Q0 ${sy-4} 34 ${sy-20}L30 ${sy+12}Q0 ${sy+24} -30 ${sy+12}Z`,s.top,O,4)
  if(!p.armsFront&&!p.noarms)for(let d of [-1,1])if(!p.behind?.includes(d))arm(d)
  group((p.turn||0)*3,sy-46+(p.nod||0),.44,()=>head(id,p),(p.tilt||0)-lean*.6)
  if(p.armsFront&&!p.noarms)for(let d of [-1,1])if(!p.behind?.includes(d))arm(d)
  p.over?.()},lean)
}

// Splint on a leg that runs from a to b
function splint(a,b){let A=Math.atan2(b[1]-a[1],b[0]-a[0]),L=Math.hypot(b[0]-a[0],b[1]-a[1]);group(a[0],a[1],1,()=>{bone([[-6,0],[L*.92,0]],25,folk.her.leg,folk.her.leg2);path(`M${L*.86} -12Q${L*.86} -34 ${L+4} -34Q${L+17} -30 ${L+13} 13Q${L} 17 ${L*.86} 13Z`,'#3a3340',O,3.5);for(let y of [-17,8])box(4,y,L*.84,8,2,'#a9835a',O,3);for(let i=0;i<3;i++)box(L*(.1+.27*i),-20,12,40,4,'#d9d2c4',O,3)},A)}
// The two of them on the floor against the wall, one blanket round both. (0,0) is on the floor between them.
function huddle(you,her,q={}){let br=1.5*Math.sin((you.t||0)*2)
 group(-37,0,1,()=>fig('you',{noarms:1,hip:[0,-26],feet:[[60,0],[96,0]],knees:[[34,-70],[62,-62]],lh:[-20,-60],rh:[40,-70],...you}))
 group(40,4,1,()=>fig('her',{noarms:1,hip:[0,-26],feet:[[70,0],[104,0]],knees:[[34,-40],[52,-30]],lh:[-20,-50],rh:[10,-60],...her}))
 let p=path(`M-104 6Q-118 -90 -92 ${-150+br}Q-74 ${-184+br} -46 ${-176+br}Q-24 ${-140+br} 2 ${-146+br}Q26 ${-140+br} 46 ${-166+br}Q84 ${-172+br} 92 ${-134+br}Q116 -60 150 -22Q156 4 140 10Q20 20 -104 6Z`,grad(-90,-170,110,10,'#7d8794','#606a78','#434b59'),O,4.5)
 within(p,()=>{for(let y of [-26,-18])path(`M-130 ${y}Q20 ${y+22} 170 ${y}`,null,'#c9b48a',4);path('M-46 -176Q-60 -90 -40 10M46 -166Q38 -80 60 10M2 -146Q-6 -70 8 12M92 -134Q80 -60 104 6',null,'#363d4a',4);if(q.snow)for(let i=0;i<40;i++)dot(-100+220*rand(i+2),-172+80*rand(i+60),2+2*rand(i),'#eef4fbcc')})}
// Close-ups of things held in the hand
function mitt(x,y,s,a,f=1){group(x,y,1,()=>{c.scale(f,1);bone([[-150,120],[-60,46]],84,s.top,s.top2);path('M-74 30Q-60 -34 -14 -44Q44 -54 62 -22Q70 6 44 22Q18 62 -34 70Q-70 66 -74 30Z',s.glove,O,6);for(let i=0;i<3;i++)path(`M${26-i*20} ${-44+i*2}Q${40-i*20} -20 ${28-i*20} 2`,null,s.glove2,4)},a)}
function chocolate(k){let half=(d,n)=>group(d*(k*46),k*14,1,()=>{let w=n*46;for(let i=0;i<n;i++)for(let j=0;j<2;j++){let x=d>0?i*46:-(i+1)*46;box(x,-46+j*46,46,46,5,'#6b3f2a',O,4);box(x+8,-38+j*46,30,30,3,'#7f4e35')}
  let x=d>0?w-50:-w-10;path(`M${x} -54h60v108h-60l8 -14 -8 -14 8 -13 -8 -13 8 -14 -8 -13 8 -13Z`,'#b8bfca',O,4)},d*k*.16)
 half(-1,2);half(1,3);mitt(-138-46*k,34+14*k,folk.her,-.1);mitt(176+46*k,34+14*k,folk.her,.1,-1)}
function radioSet(T){box(-330,-190,660,380,16,grad(-330,-190,330,190,'#3a3f49','#23262e'),O,7);box(-262,-140,330,120,10,'#101319',O,6);box(-250,-128,306,96,6,'#1b222a');path('M-160 -140L-120 -88 -146 -62 -96 -20M-120 -88L-60 -110',null,'#8c97a5',3)
 for(let i=0;i<4;i++)box(-258+i*86,14,62,40,7,'#4c525e',O,4.5);for(let [x,y] of [[160,-84],[160,34]]){dot(x,y,48,'#4c525e',O,6);dot(x,y,32,'#5d6471');line(x,y,x+20,y-24,O,6)}dot(262,-120,11,'#3a1512',O,4)
 for(let i=0;i<26;i++)dot(-320+640*rand(i),-188+30*rand(i+8)**2,5+7*rand(i+20),'#eef4fb');path('M-330 190Q-200 150 -90 176Q40 150 170 172Q270 160 330 190Z','#e6eef7')
 group(-60+3*Math.sin(T*22)*(T%1.2<.5),118,1,()=>mitt(0,0,folk.you,-.35))}
function matchHand(T,k){group(0,0,1,()=>{bone([[0,60],[34,-86]],13,'#d9b98a','#a9835a');if(k>0){let h=1+.13*Math.sin(T*19)+.08*Math.sin(T*31),x=36,y=-92,_=0;path(`M${x-20*k} ${y+6}Q${x-26*k} ${y-34*h*k} ${x+5*Math.sin(T*13)} ${y-92*h*k}Q${x+28*k} ${y-34*h*k} ${x+20*k} ${y+6}Q${x} ${y+20} ${x-20*k} ${y+6}Z`,'#ff9a35');path(`M${x-10*k} ${y+4}Q${x-12*k} ${y-24*k} ${x} ${y-54*h*k}Q${x+14*k} ${y-24*k} ${x+10*k} ${y+4}Z`,'#fff0b0')}else dot(35,-90,10,'#8e2f2a')})
 mitt(10,104,folk.you,.25)}

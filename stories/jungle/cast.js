// The people of the jungle film, on the figure from ../cooper: (0,0) is between the feet and y goes up as minus.
// They are plain figures, not portraits of the real people.
// Extra poses here: specs (clear glasses), up 0..1 (hair and clothes blown upward in a fall), sandal (which foot still has one), sling, dirt 0..1
// fig(id, pose): turn -1..1, look [x,y], tilt, open 0..1, brow [raise, worry], mouth 'flat|sad|part|grit' or 0..1 while speaking,
//   lh, rh hands [x,y] from the hip; hip [x,y]; feet; knees for sitting; lean; back 1; glasses, coat, pack, bag, wind 0..1; over() draws on top
const O='#1a1a2c'
const folk={
 juliane:{fem:1,skin:'#efc6a6',sk2:'#bf8c6c',hair:'#9a6a3a',hair2:'#cf9d60',top:'#e0a53a',top2:'#a06f22',leg:'#3b4f78',leg2:'#273655',sh:39,hipw:32,jaw:.92,style:'long',wear:'blouse',short:1},
 maria:{fem:1,skin:'#ecc2a2',sk2:'#b98a6d',hair:'#5d4028',hair2:'#8f6a45',top:'#5f8f86',top2:'#3c615b',leg:'#6a5a50',leg2:'#463b36',sh:41,hipw:35,jaw:.95,style:'bob',wear:'blouse'},
 m1:{skin:'#c98f66',sk2:'#94603f',hair:'#2a2020',hair2:'#54413c',top:'#8a7a55',top2:'#5c5038',leg:'#4b4540',leg2:'#322e2b',sh:49,hipw:37,jaw:1.05,style:'short',wear:'coat'},
 m2:{skin:'#a8714e',sk2:'#74492f',hair:'#1f1a1b',hair2:'#453a38',top:'#46677a',top2:'#2c4350',leg:'#38363f',leg2:'#26242b',sh:49,hipw:36,jaw:1.02,style:'short',wear:'shirt'},
 w1:{fem:1,skin:'#c98d68',sk2:'#935f41',hair:'#251a18',hair2:'#54403a',top:'#b5504a',top2:'#7a322f',leg:'#5a4c54',leg2:'#3e343b',sh:41,hipw:35,jaw:.94,style:'bob',wear:'coat'}}
for(let [n,b,t,u] of [['f1','m1','#6f7f5a','#48543a'],['f2','m2','#a8583e','#733a28'],['f3','m1','#4f6f86','#334a5a']])folk[n]={...folk[b],top:t,top2:u,wear:'work',hair:n==='f3'?'#3a2e2a':folk[b].hair}
folk.grown={...folk.juliane,top:'#6d8458',top2:'#48593a',leg:'#8a7a5a',leg2:'#5f543c',short:0,wear:'work'}
function bone(P,w,col,dark,edge=O){let p=new Path2D('M'+P.map(p=>p.map(v=>v.toFixed(1)).join(' ')).join('L'));paint(p,null,edge,w+6);paint(p,null,dark,w);c.save();c.translate(-w*.12,-w*.08);paint(p,null,col,w*.7);c.restore()}
function knee(a,b,l1,l2,dir){let dx=b[0]-a[0],dy=b[1]-a[1],d=Math.min(l1+l2-.5,Math.hypot(dx,dy)||1),q=(l1*l1-l2*l2+d*d)/(2*d),h=Math.sqrt(Math.max(0,l1*l1-q*q)),L=Math.hypot(dx,dy)||1;return [a[0]+dx/L*q-dy/L*h*dir,a[1]+dy/L*q+dx/L*h*dir]}
function palm_(x,y,s,a=0,open=0){group(x,y,1,()=>{if(open)for(let i=0;i<4;i++)bone([[0,4],[(i-1.5)*6,22-Math.abs(i-1.5)*2]],5,s.skin,s.sk2);path('M-9 -6Q-11 12 -5 18Q4 22 9 14Q12 2 9 -6Z',s.skin,O,3);bone([[7,2],[12,10]],4.5,s.skin,s.sk2)},a)}
// Clear glasses in a light frame
function specs(f,tn,p){path(`M${-73+f*.3} -8L${f-52} -5M${73+f*.3} -8L${f+52} -5`,null,O,5)
 for(let d of [-1,1]){let k=1-.22*Math.max(0,tn*d),x=f+d*31*(1-.1*Math.abs(tn));group(x,3,1,()=>{c.scale(k*d,1);let q=path('M-24 -16Q2 -23 25 -17Q30 4 17 18Q-4 24 -20 15Q-28 0 -24 -16Z','#dff0ff20',O,8);path('M-24 -16Q2 -23 25 -17Q30 4 17 18Q-4 24 -20 15Q-28 0 -24 -16Z',null,'#8a5a3c',4);within(q,()=>path('M-16 -26L-2 -26L-18 22L-32 22Z','#ffffff'+(p.gl?'70':'2c')))})}
 path(`M${f-9} -4Q${f} -9 ${f+9} -4`,null,O,5)}
// The head: chin at y 100, crown at -108. Used at every size.
function head(id,p){let s=folk[id],T=p.t||0,tn=p.turn||0,her=s.fem,sw=(p.wind??.05)*(8*Math.sin(T*6)+5*Math.sin(T*9.1)),f=tn*21,st=s.style==='long'?'bob':s.style,Lg=s.style==='long'?46:0,UP=p.up||0
 let hairG=(a=-100,b=130)=>grad(-60,a,60,b,s.hair2,s.hair,s.hair)
 if(p.back){if(her)path(`M-78 -20C-92 -128 92 -128 78 -20C92 30 ${88+sw} 70 ${66+sw} 92Q0 112 ${-66+sw} 92C${-88+sw} 70 -92 30 -78 -20Z`,hairG(),O,6);else{path('M-76 0C-92 -124 92 -124 76 0Q74 50 48 78Q0 92 -48 78Q-74 50 -76 0Z',hairG(-110,80),O,6);path('M-46 70Q0 88 46 70L38 100H-38Z',s.skin,O,4)}
  for(let i=0;i<4;i++){let x=-46+i*30;path(`M${x*.6} -92Q${x*1.3} -10 ${x} ${her?80:56}`,null,s.hair2+'99',4)}
  if(p.headset){path('M-78 0C-84 -128 84 -128 78 0',null,'#20232b',11);for(let d of [-1,1])box(d*80-13,-14,26,48,11,'#20232b',O,4)}return}
 if(st==='bob'){if(UP>.05){let P=[0,6,1,5,2,4,3];for(let i of P){let q=i/6,dx=(q-.5)*2,x=dx*58,l=UP*(96+34*rand(i+3)-26*dx*dx),t1=Math.sin(T*8+i*.9),t2=Math.sin(T*8+i*.9-1),sd=i%2?1:-1,ex=x*1.45+26*t1+10*sd,ey=-104-l,mx_=x*1.35+14*t2-8*sd,my=-90-l*.5,W=29;path(`M${x-W} 0C${x*1.15-W-4} -70 ${mx_-W*.95} ${my+24} ${mx_-W*.5} ${my-14}Q${ex-12} ${ey+16} ${ex} ${ey}Q${ex+13} ${ey+26} ${mx_+W*.75} ${my+6}C${x*1.15+W+6} -56 ${x+W} -30 ${x+W} 0Z`,grad(x-W,0,x+W,0,s.hair2,s.hair,s.hair),O,4.5);path(`M${x-4} -70Q${mx_-4} ${my} ${ex-2} ${ey+24}`,null,s.hair2,3)}}
  if(UP<.6)path(`M-72 -40C-100 30 ${-98+sw} ${70+Lg} ${-82+sw} ${98+Lg}Q-50 ${112+Lg} -30 ${90+Lg*.7}L-20 50H20L30 ${90+Lg*.7}Q50 ${112+Lg} ${82+sw} ${98+Lg}C${98+sw} ${70+Lg} 100 30 72 -40Z`,hairG(),O,6)}
 let j=s.jaw,ear=d=>{if(tn*d<.55)oval(d*(73*Math.min(j,1))-tn*8,8,11,19,s.skin,O,5)};if(!her){ear(-1);ear(1)}
 let H=path(`M-72 -30C-77 28 ${-62*j} 72 ${-27*j} 96Q0 108 ${27*j} 96C${62*j} 72 77 28 72 -30C70 -98 -70 -98 -72 -30Z`,grad(-70,-60,70,70,s.skin,s.skin,s.sk2),O,6)
 within(H,()=>{path(`M${26+f*.5} -100Q72 0 14 112H90V-100Z`,s.sk2+'70')
  if(0){path(`M${f*1.2-40} 34Q${f*1.2-34} 58 ${f*1.2-26} 68M${f*1.2+40} 34Q${f*1.2+34} 58 ${f*1.2+26} 68`,null,s.sk2,3.5);path('M-80 40Q0 80 80 40V112H-80Z','#2a1d1d1c')}
  if(her)for(let d of [-1,1])oval(f+d*42,36,18,11,'#d2543c26');path(`M-80 -44Q0 -78 80 -44V-110H-80Z`,s.sk2+'66')
  if(p.shadow)path('M-90 -120H90V120H-90Z','#070a16'+Math.round(p.shadow*255).toString(16).padStart(2,'0'))})
 let o=p.open??1,b=(T+(her?.9:0))%3.7;if(b<.13&&!p.noblink)o=Math.min(o,Math.abs(b-.065)/.065);let [lx,ly]=p.look||[0,0],[up,wo]=p.brow||[0,0]
 for(let d of [-1,1]){let k=1-.22*Math.max(0,tn*d),x=f+d*31*(1-.1*Math.abs(tn))
  group(x,2,1,()=>{c.scale(k*d,1);let h=13*Math.max(.02,o)
   {if(o<.12)path('M-18 3Q0 11 19 1',null,O,her?6:5.5)
   else{let e=new Path2D(`M-17 5Q-8 ${3-h*1.25} 6 ${3-h*1.12}Q16 ${4-h*.6} 20 0Q8 12 -5 11Q-13 10 -17 5Z`);paint(e,'#f4efe8');c.save();c.clip(e);let ix=(lx*8*d)+1,iy=ly*5;dot(ix,iy,10.5,her?'#6a6f4b':'#4a3427');dot(ix,iy,10.5,null,O,2.4);dot(ix,iy,5,'#14121f');dot(ix-3.5*d,iy-4.5,2.8,'#fff');path('M-20 -14H24V-4Q0 -10 -20 -2Z','#2a203055');c.restore();path(`M-18 6Q-8 ${3-h*1.25} 6 ${3-h*1.12}Q16 ${4-h*.6} 21 -1`,null,O,her?6.5:5);if(her)path('M19 -1L27 -7',null,O,4.5);path('M-6 13Q6 14 14 7',null,s.sk2,2.5);path(`M-12 ${-7-h*.7}Q4 ${-13-h*.75} 19 ${-6-h*.45}`,null,s.sk2,2.8)}}
   path(`M-19 ${-23-up-wo*9}Q0 ${-33-up} 22 ${-23-up+wo*5}`,null,s.hair,her?6.5:9.5)})}
 path(`M${f*1.35+(tn>=0?-3:3)} 4Q${f*1.5+(tn>=0?9:-9)} 30 ${f*1.55+(tn>=0?9:-9)} 36Q${f*1.4} 44 ${f*1.3+(tn>=0?-7:7)} 39`,null,s.sk2,4.5)
 if(p.dirt)within(H,()=>{c.globalAlpha=.55*p.dirt;for(let [x,y,a,b] of [[-44,40,16,9],[38,58,20,8],[-10,-46,22,8],[50,2,9,13]])oval(x+f*.6,y,a,b,'#6b4a2c');c.globalAlpha=1;path(`M${28+f} -48L${52+f} -36M${-52+f} 22L${-34+f} 30`,null,'#a8443f',4)})
 if(p.specs)specs(f,tn,p)
 let m=p.mouth??'flat',mx=f*1.15,lip=her?'#a8443f':s.sk2
 group(mx,66,1,()=>{if(typeof m==='number'&&m<.12)m='flat';if(typeof m==='number'){let h=3+10*m,W=19-4*m,q=oval(0,1,W,h,'#3a1622',O,3.5);within(q,()=>{box(-30,-h-1,60,4+3*m,0,'#f6efe6');oval(0,h+2,13,7*m+2,'#b75a5c')});path(`M-10 ${h+7}Q0 ${h+10} 10 ${h+7}`,null,s.sk2,3)}
  else if(m==='flat'){path('M-19 0Q-6 -3 0 0Q6 -3 19 0',null,O,4.5);path('M-10 9Q0 13 10 9',null,lip,her?4.5:3)}
  else if(m==='sad'){path('M-19 5Q-6 -3 0 -1Q6 -3 19 5',null,O,4.5);path('M-9 11Q0 14 9 11',null,lip,4)}
  else if(m==='smile'){path('M-20 -3Q0 8 21 -4',null,O,4.5);path('M-9 11Q0 14 9 11',null,lip,4)}
  else if(m==='part'){path('M-17 0Q0 -7 17 0Q8 9 0 9Q-8 9 -17 0Z','#3a1622',O,3.5);path('M-10 13Q0 17 10 13',null,lip,4)}
  else if(m==='grit'){let q=box(-22,-8,44,17,7,'#f3ece2',O,4);within(q,()=>{line(-24,0,24,0,O,2);for(let i=-2;i<3;i++)line(i*9,-9,i*9,10,O,1.6)})}})
 if(st==='bob'){path(`M-78 40C-92 -76 -50 -120 6 -116C72 -114 92 -62 78 40C74 4 64 -30 ${40+f*.4} -58C${8+f*.3} -34 -34 -28 -58 -18C-70 -4 -74 16 -78 40Z`,grad(-60,-110,60,10,s.hair2,s.hair),O,5.5);path('M-50 -78Q-14 -106 34 -94',null,s.hair2,5)
  if(s.wear==='uniform'){path('M-58 -84C-54 -142 54 -146 62 -88Q0 -112 -58 -84Z',s.top,O,5);path('M-60 -82Q0 -112 64 -86L62 -98Q0 -124 -58 -96Z',s.top2,O,3.5);dot(4+f*.5,-118,7,'#e4c766',O,3)}}
 else if(st==='slick'){let v=6*Math.sin(T*11)*(p.wind||0);path(`M-77 6C-92 -80 -58 -121 -4 -119C62 -120 92 -78 77 6L69 -22Q66 -48 ${50+f*.3} -66Q${20+f*.4} -84 ${-6+f*.4} -82Q${-40+f*.3} -78 -58 -54Q-68 -40 -69 -22Z`,grad(-60,-110,60,0,s.hair2,s.hair,s.hair),O,5.5);for(let i=0;i<4;i++)path(`M${-44+i*24+f*.3} ${-74-5*(i%3)}Q${-36+i*22+v} -104 ${-10+i*17+v*2} ${-114+3*i}`,null,s.hair2,3.5);if(p.wind>.4)path(`M${10+f*.4} -82Q${26+v} -112 ${54+v*3} ${-128-v}M${-16+f*.4} -82Q${-2+v} -118 ${22+v*3} ${-134+v}`,null,s.hair,6)}
 else{let g=st==='mop'?10:0;path(`M-77 ${4+g}C-94 -84 -56 -122 -2 -118C64 -120 92 -80 77 ${4+g}L68 -24L58 ${-46+g*.6}L38 -48L22 ${-58+g}L2 -52L-18 ${-60+g}L-38 -50L-56 ${-48+g*.6}L-68 -22Z`,grad(-60,-110,60,0,s.hair2,s.hair),O,5.5);path('M-46 -84Q-10 -106 32 -94',null,s.hair2,5)}
 if(p.headset){path('M-78 0C-90 -136 90 -136 78 0',null,'#20232b',11);for(let d of [-1,1])box(d*82-13,-14,26,48,11,'#20232b',O,4);path('M-82 26Q-74 74 -34 74',null,'#20232b',5);oval(-30,74,9,6,'#20232b')}
 if(p.wet)for(let [x,y,q] of [[-52,20,.2],[46,30,.6],[-34,60,.85],[16,-50,.4]]){let v=(T*.6+q)%1;path(`M${x} ${y+v*24-7}q5 8 0 11q-5 -3 0 -11Z`,'#dff3ffaa')}
}
// A canvas money bag, tied shut
function sack(k=1){group(0,0,k,()=>{path('M-40 -34Q-58 20 -46 42Q0 60 46 42Q58 20 40 -34Q22 -46 14 -40L22 -62Q0 -56 -22 -62L-14 -40Q-24 -46 -40 -34Z',grad(-50,-40,50,50,'#d8cdb2','#b9ab8b','#83775d'),O,4.5);path('M-18 -42Q0 -34 18 -42',null,'#6b5f48',6);path('M-30 -10Q-34 14 -26 34M26 -14Q34 10 26 30',null,'#83775d',3)})}
function fig(id,p){let s=folk[id],T=p.t||0,[hx,hy]=p.hip||[0,-238],br=1.4*Math.sin(T*2.1+(s.fem?1:0)),lean=p.lean||0,bk=p.back,w=p.wind||0,flap=w*(10*Math.sin(T*17)+7*Math.sin(T*23+1)),W=s.wear
 let F=p.feet||[[-20,0],[22,0]],sit=!!p.knees
 if(p.coat){path(`M${hx-46} ${hy-150}L${hx-54+flap*.4} ${hy+118}Q${hx} ${hy+132} ${hx+54+flap} ${hy+116+flap*.4}L${hx+46} ${hy-150}Z`,grad(hx-50,0,hx+50,0,'#23242c','#15161c'),O,5)}
 for(let i of [1,0]){let a=[hx+(i?16:-16),hy+8],b=[F[i][0],F[i][1]-10],k=p.knees?p.knees[i]:p.bend?knee(a,b,118,116,p.bend):[(a[0]+b[0])/2+(i?4:-4),(a[1]+b[1])/2]
  bone([a,k,b],W==='uniform'?19:26,s.leg,s.leg2)
  group(b[0],b[1],1,()=>id==='juliane'?(path('M-9 -4Q-11 13 -2 13H15Q23 12 17 4L8 -6Z',s.skin,O,3.5),(p.sandal===undefined||p.sandal===i)&&path('M-11 13H20M-6 3Q4 -3 13 6',null,'#f3ead8',5)):s.fem?path('M-9 -4Q-10 12 -2 13H14Q22 12 17 4L8 -6Z','#2b2026',O,3.5):path('M-11 -4Q-12 14 0 14H18Q26 13 22 5Q14 -2 9 -6Z','#2a2630',O,3.5),p.footA?p.footA[i]:0)}
 if(W==='uniform'){if(sit){for(let i of [1,0])bone([[hx+(i?14:-14),hy+4],[mix(hx,p.knees[i][0],.8),mix(hy,p.knees[i][1],.8)]],34,s.top,s.top2)}else path(`M${hx-36} ${hy-10}L${hx-42} ${hy+96}Q${hx} ${hy+106} ${hx+42} ${hy+96}L${hx+36} ${hy-10}Z`,grad(hx-40,0,hx+40,0,s.top,s.top,s.top2),O,4)}
 group(hx,hy,1,()=>{let S=s.sh,sy=-158+br,arm=d=>{let a=[d*(S-7),sy+14],h=(d<0?p.lh:p.rh)||[d*(S+8),8],dist=Math.hypot(h[0]-a[0],h[1]-a[1]);if(dist>144)h=[a[0]+(h[0]-a[0])*144/dist,a[1]+(h[1]-a[1])*144/dist]
   let e=knee(a,h,74,72,(d<0?p.le:p.re)??(d<0?1:-1)*(h[1]>a[1]?1:-1)*.999)
   if(s.short){bone([a,e,[mix(e[0],h[0],.9),mix(e[1],h[1],.9)]],19,s.skin,s.sk2);bone([a,[mix(a[0],e[0],.62),mix(a[1],e[1],.62)]],27,s.top,s.top2)}else bone([a,e,[mix(e[0],h[0],.86),mix(e[1],h[1],.86)]],W==='shirt'||s.fem?26:29,s.top,s.top2);if(W==='suit')bone([[mix(e[0],h[0],.84),mix(e[1],h[1],.84)],[mix(e[0],h[0],.88),mix(e[1],h[1],.88)]],20,'#f1eee6','#c9c6c4');palm_(h[0],h[1],s,Math.atan2(h[1]-e[1],h[0]-e[0])-1.57,d<0?p.lo:p.ro)}
  if(p.pack&&!bk)box(-S-10,sy+6,2*S+20,124,20,'#4f5a3c',O,4)
  if(p.behind)for(let d of p.behind)arm(d)
  if(!bk)bone([[0,sy-26],[0,sy+8]],s.fem?21:27,s.sk2,s.sk2)
  let ws=s.fem?27:37,H=s.hipw,q=path(`M${-S+8} ${sy}Q${-S-4} ${sy+4} ${-S} ${sy+30}L${-ws} -62L${-H-3} 14Q0 22 ${H+3} 14L${ws} -62L${S} ${sy+30}Q${S+4} ${sy+4} ${S-8} ${sy}Q16 ${sy-8} 0 ${sy-8}Q-16 ${sy-8} ${-S+8} ${sy}Z`,grad(-S,sy,S,0,s.top,s.top,s.top2),O,4)
  within(q,()=>{path(`M${S*.35} ${sy-10}Q${ws+4} -70 ${H*.3} 30H90V${sy}Z`,s.top2+'99')
   if(bk){line(0,sy+20,0,20,s.top2,4);return}
   if(W==='suit'){let tx=(p.turn||0)*5;path(`M-24 ${sy-12}L${tx} -78L24 ${sy-12}Z`,'#f1eee6',O,3);if(p.tie!==0){path(`M-6 ${sy-6}H8L5 ${sy+8}H-4Z`,'#15141a');path(`M-4 ${sy+8}L5 ${sy+8}L${9+tx+flap*.5} -86L${2+tx+flap*.6} -76L${-6+tx+flap*.5} -86Z`,'#15141a',O,2);line(-3+tx*.5,-118,7+tx*.5,-117,'#d9b558',3.5)}
    path(`M-26 ${sy-12}L${tx} -72L-14 ${sy+52}L-34 ${sy+40}L-28 ${sy+30}L-40 ${sy+18}Z`,s.top,O,3);path(`M26 ${sy-12}L${tx} -72L14 ${sy+52}L34 ${sy+40}L28 ${sy+30}L40 ${sy+18}Z`,s.top,O,3);path(`M${tx} -72L${tx+2} 24`,null,O,3.5);dot(tx+7,-56,3.4,'#0f1015');dot(tx+7,-30,3.4,'#0f1015');line(20,sy+54,34,sy+52,'#f1eee6',4)}
   else if(W==='shirt'){line(0,sy,0,20,s.top2,3);path(`M-6 ${sy-6}H7L9 -50L1 -38L-7 -50Z`,'#1d2130',O,2.5);path(`M-20 ${sy-10}L-2 ${sy+10}L-16 ${sy+20}ZM20 ${sy-10}L3 ${sy+10}L16 ${sy+20}Z`,s.top,O,3);if(id==='pilot')for(let d of [-1,1])box(d*36-11,sy-1,22,11,3,'#1d2130','#d9b558',2.5)}
   else if(W==='uniform'){line(0,sy+10,0,20,s.top2,3.5);for(let y of [-110,-80,-50])dot(6,y,4,'#e4c766',O,2);path('M-60 -34H60V-24H-60Z',s.top2);path(`M14 ${sy+40}l10 -3 10 3 -10 5Z`,'#e4c766',O,2)}
   else{line(0,sy,0,20,s.top2,4);for(let y of [-120,-84,-48])dot(8,y,4,s.top2);path(`M-26 ${sy-10}L0 ${sy+44}L-18 ${sy+42}L-36 ${sy+18}ZM26 ${sy-10}L0 ${sy+44}L18 ${sy+42}L36 ${sy+18}Z`,s.top,O,3)}})
  if(W==='uniform'&&!bk)path(`M-24 ${sy-12}Q0 ${sy+4} 24 ${sy-12}L18 ${sy+10}L6 ${sy+26}L-4 ${sy+12}Q-18 ${sy+12} -24 ${sy-12}Z`,'#f0e3c4',O,3)
  if(p.pack){let st='#c4b98f';if(bk){let q=box(-S+2,sy+10,2*S-4,130,16,'#5d6a46',O,5);within(q,()=>{box(-S,sy+58,2*S,8,0,'#414b31');path(`M-12 ${sy+10}V20M12 ${sy+10}V20`,null,'#414b31',4);box(-20,sy+78,40,30,4,'#4d583a','#414b31',3)})}else{for(let d of [-1,1]){path(`M${d*31} ${sy-2}Q${d*34} -90 ${d*20} 8`,null,O,13);path(`M${d*31} ${sy-2}Q${d*34} -90 ${d*20} 8`,null,st,8)}path(`M-34 -96H34`,null,O,13);path(`M-34 -96H34`,null,st,8);box(-10,-105,20,18,3,'#b9bdc6',O,3)}}
  if(p.bag){path(`M${-H-2} -20Q0 -8 ${H+2} -20M${-H-2} -10Q0 2 ${H+2} -10`,null,O,8);path(`M${-H-2} -20Q0 -8 ${H+2} -20M${-H-2} -10Q0 2 ${H+2} -10`,null,'#e9dcd0',4);group(p.bag*(H-2),12,.86,()=>{path('M-10 -46Q0 -60 10 -46',null,'#e9dcd0',5);sack(.9)},.08*Math.sin(T*9)*w+p.bag*.1)}
  if(!p.armsFront&&!p.noarms)for(let d of [-1,1])if(!p.behind?.includes(d))arm(d)
  if(!p.nohead)group((p.turn||0)*3,sy-46+(p.nod||0),.44,()=>head(id,p),(p.tilt||0)-lean*.6)
  if(p.armsFront&&!p.noarms)for(let d of [-1,1])if(!p.behind?.includes(d))arm(d)
  p.over?.()},lean)
}
// A hand and bare forearm, reaching in from the left (f 1) or the right (f -1)
function hand(x,y,s,a,f=1,cuff){group(x,y,1,()=>{c.scale(f,1);if(s.short)bone([[-250,196],[-74,54]],66,s.skin,s.sk2);else{bone([[-250,196],[-94,70]],86,s.top,s.top2);bone([[-92,68],[-74,54]],62,s.skin,s.sk2)}path('M-78 34Q-64 -26 -18 -40Q36 -52 58 -26Q70 -8 58 6Q40 60 -20 72Q-70 72 -78 34Z',s.skin,O,6);for(let i=0;i<4;i++)path(`M${50-i*4} ${-24+i*17}Q${20-i*6} ${-22+i*17} ${6-i*7} ${-12+i*17}`,null,s.sk2,4.5);path('M-26 -30Q10 -62 34 -46Q44 -34 26 -26Q4 -22 -10 -6',s.skin,O,5)},a)}

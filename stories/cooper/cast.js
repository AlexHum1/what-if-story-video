// The people of Flight 305, drawn from the ground up: (0,0) is between the feet and y goes up as minus.
// They are plain period figures, not portraits of the real crew. Nobody knows Cooper's face, so it stays behind dark glasses.
// fig(id, pose): turn -1..1, look [x,y], tilt, open 0..1, brow [raise, worry], mouth 'flat|sad|part|grit' or 0..1 while speaking,
//   lh, rh hands [x,y] from the hip; hip [x,y]; feet; knees for sitting; lean; back 1; glasses, coat, pack, bag, wind 0..1; over() draws on top
const O='#1a1a2c'
const folk={
 cooper:{skin:'#e2b793',sk2:'#b08263',hair:'#1d1a1f',hair2:'#4a4248',top:'#2c2d36',top2:'#191a21',leg:'#2a2b34',leg2:'#181920',sh:50,hipw:35,jaw:1.08,style:'slick',wear:'suit'},
 anna:{fem:1,skin:'#edc3a4',sk2:'#c28c6f',hair:'#3a2119',hair2:'#74462f',top:'#a93a37',top2:'#6f2226',leg:'#c99a7c',leg2:'#9a6c52',sh:40,hipw:34,jaw:.92,style:'bob',wear:'uniform'},
 clerk:{skin:'#e3b48f',sk2:'#b9805f',hair:'#7a5636',hair2:'#a98154',top:'#e8e6df',top2:'#b4b3b6',leg:'#2b3346',leg2:'#1c2231',sh:46,hipw:35,jaw:1,style:'short',wear:'shirt'},
 pilot:{skin:'#dfb08c',sk2:'#ab7757',hair:'#4d4038',hair2:'#85776a',top:'#e8e6df',top2:'#aeb0b8',leg:'#232a3a',leg2:'#171c29',sh:51,hipw:37,jaw:1.06,style:'short',wear:'shirt'},
 agent:{skin:'#d9a987',sk2:'#a06f52',hair:'#3c2c24',hair2:'#6b5141',top:'#6b6252',top2:'#433d35',leg:'#33343d',leg2:'#22232a',sh:51,hipw:37,jaw:1.06,style:'short',wear:'coat'},
 m1:{skin:'#e6ba98',sk2:'#b98766',hair:'#8d7b6c',hair2:'#b9aa9a',top:'#7b6a4c',top2:'#4f4431',leg:'#4b4540',leg2:'#322e2b',sh:49,hipw:37,jaw:1.05,style:'short',wear:'coat'},
 m2:{skin:'#8f5f45',sk2:'#623d2c',hair:'#1f1a1b',hair2:'#453a38',top:'#3f5a6b',top2:'#293c49',leg:'#38363f',leg2:'#26242b',sh:49,hipw:36,jaw:1.02,style:'short',wear:'coat'},
 w1:{fem:1,skin:'#efc9ad',sk2:'#c4937a',hair:'#b98a4b',hair2:'#dcb878',top:'#c98f3d',top2:'#8b5f28',leg:'#5a4c54',leg2:'#3e343b',sh:41,hipw:35,jaw:.94,style:'bob',wear:'coat'},
 w2:{fem:1,skin:'#d9a583',sk2:'#a5745a',hair:'#2b201f',hair2:'#574340',top:'#5d7a55',top2:'#3d533a',leg:'#4a4650',leg2:'#322f38',sh:41,hipw:35,jaw:.94,style:'bob',wear:'coat'},
 boy:{skin:'#efc4a2',sk2:'#c18e6c',hair:'#8a5a32',hair2:'#bd8a55',top:'#c2632f',top2:'#83401f',leg:'#3d5273',leg2:'#29384f',sh:38,hipw:30,jaw:.9,style:'mop',wear:'coat'}}
function bone(P,w,col,dark,edge=O){let p=new Path2D('M'+P.map(p=>p.map(v=>v.toFixed(1)).join(' ')).join('L'));paint(p,null,edge,w+6);paint(p,null,dark,w);c.save();c.translate(-w*.12,-w*.08);paint(p,null,col,w*.7);c.restore()}
function knee(a,b,l1,l2,dir){let dx=b[0]-a[0],dy=b[1]-a[1],d=Math.min(l1+l2-.5,Math.hypot(dx,dy)||1),q=(l1*l1-l2*l2+d*d)/(2*d),h=Math.sqrt(Math.max(0,l1*l1-q*q)),L=Math.hypot(dx,dy)||1;return [a[0]+dx/L*q-dy/L*h*dir,a[1]+dy/L*q+dx/L*h*dir]}
function palm_(x,y,s,a=0,open=0){group(x,y,1,()=>{if(open)for(let i=0;i<4;i++)bone([[0,4],[(i-1.5)*6,22-Math.abs(i-1.5)*2]],5,s.skin,s.sk2);path('M-9 -6Q-11 12 -5 18Q4 22 9 14Q12 2 9 -6Z',s.skin,O,3);bone([[7,2],[12,10]],4.5,s.skin,s.sk2)},a)}
// Dark wraparound glasses; glint 0..1 slides a light across them
function shades(f,tn,p){let g=p.glint??.3;path(`M${-74+f*.3} -8L${f-50} -12M${74+f*.3} -8L${f+50} -12`,null,O,7)
 for(let d of [-1,1]){let k=1-.22*Math.max(0,tn*d),x=f+d*31*(1-.1*Math.abs(tn));group(x,1,1,()=>{c.scale(k*d,1);let q=path('M-25 -17Q2 -23 27 -17Q31 4 18 17Q-4 24 -20 14Q-29 2 -25 -17Z',grad(0,-20,0,22,'#0c0c13','#1b1a24','#3a3340'),O,5);within(q,()=>{c.globalAlpha=.2+.5*g;let s=(p.gx??0)*60*d;path(`M${-14+s} -24L${2+s} -24L${-12+s} 24L${-28+s} 24Z`,p.gcol||'#dfe6f2');c.globalAlpha=1})})}
 path(`M${f-8} -8Q${f} -13 ${f+8} -8`,null,O,7)}
// The head: chin at y 100, crown at -108. Used at every size.
function head(id,p){let s=folk[id],T=p.t||0,tn=p.turn||0,her=s.fem,sw=(p.wind??.05)*(8*Math.sin(T*6)+5*Math.sin(T*9.1)),f=tn*21,st=s.style
 let hairG=(a=-100,b=130)=>grad(-60,a,60,b,s.hair2,s.hair,s.hair)
 if(p.back){if(her)path(`M-78 -20C-92 -128 92 -128 78 -20C92 30 ${88+sw} 70 ${66+sw} 92Q0 112 ${-66+sw} 92C${-88+sw} 70 -92 30 -78 -20Z`,hairG(),O,6);else{path('M-76 0C-92 -124 92 -124 76 0Q74 50 48 78Q0 92 -48 78Q-74 50 -76 0Z',hairG(-110,80),O,6);path('M-46 70Q0 88 46 70L38 100H-38Z',s.skin,O,4)}
  for(let i=0;i<4;i++){let x=-46+i*30;path(`M${x*.6} -92Q${x*1.3} -10 ${x} ${her?80:56}`,null,s.hair2+'99',4)}
  if(p.headset){path('M-78 0C-84 -128 84 -128 78 0',null,'#20232b',11);for(let d of [-1,1])box(d*80-13,-14,26,48,11,'#20232b',O,4)}return}
 if(st==='bob')path(`M-72 -40C-100 30 ${-98+sw} 70 ${-82+sw} 98Q-50 112 -30 90L-20 50H20L30 90Q50 112 ${82+sw} 98C${98+sw} 70 100 30 72 -40Z`,hairG(),O,6)
 let j=s.jaw,ear=d=>{if(tn*d<.55)oval(d*(73*Math.min(j,1))-tn*8,8,11,19,s.skin,O,5)};if(!her){ear(-1);ear(1)}
 let H=path(`M-72 -30C-77 28 ${-62*j} 72 ${-27*j} 96Q0 108 ${27*j} 96C${62*j} 72 77 28 72 -30C70 -98 -70 -98 -72 -30Z`,grad(-70,-60,70,70,s.skin,s.skin,s.sk2),O,6)
 within(H,()=>{path(`M${26+f*.5} -100Q72 0 14 112H90V-100Z`,s.sk2+'70')
  if(id==='cooper'){path(`M${f*1.2-40} 34Q${f*1.2-34} 58 ${f*1.2-26} 68M${f*1.2+40} 34Q${f*1.2+34} 58 ${f*1.2+26} 68`,null,s.sk2,3.5);path('M-80 40Q0 80 80 40V112H-80Z','#2a1d1d1c')}
  if(her)for(let d of [-1,1])oval(f+d*42,36,18,11,'#d2543c26');path(`M-80 -44Q0 -78 80 -44V-110H-80Z`,s.sk2+'66')
  if(p.shadow)path('M-90 -120H90V120H-90Z','#070a16'+Math.round(p.shadow*255).toString(16).padStart(2,'0'))})
 let o=p.open??1,b=(T+(her?.9:0))%3.7;if(b<.13&&!p.noblink)o=Math.min(o,Math.abs(b-.065)/.065);let [lx,ly]=p.look||[0,0],[up,wo]=p.brow||[0,0]
 for(let d of [-1,1]){let k=1-.22*Math.max(0,tn*d),x=f+d*31*(1-.1*Math.abs(tn))
  group(x,2,1,()=>{c.scale(k*d,1);let h=13*Math.max(.02,o)
   if(!p.glasses){if(o<.12)path('M-18 3Q0 11 19 1',null,O,her?6:5.5)
   else{let e=new Path2D(`M-17 5Q-8 ${3-h*1.25} 6 ${3-h*1.12}Q16 ${4-h*.6} 20 0Q8 12 -5 11Q-13 10 -17 5Z`);paint(e,'#f4efe8');c.save();c.clip(e);let ix=(lx*8*d)+1,iy=ly*5;dot(ix,iy,10.5,her?'#6a6f4b':'#4a3427');dot(ix,iy,10.5,null,O,2.4);dot(ix,iy,5,'#14121f');dot(ix-3.5*d,iy-4.5,2.8,'#fff');path('M-20 -14H24V-4Q0 -10 -20 -2Z','#2a203055');c.restore();path(`M-18 6Q-8 ${3-h*1.25} 6 ${3-h*1.12}Q16 ${4-h*.6} 21 -1`,null,O,her?6.5:5);if(her)path('M19 -1L27 -7',null,O,4.5);path('M-6 13Q6 14 14 7',null,s.sk2,2.5);path(`M-12 ${-7-h*.7}Q4 ${-13-h*.75} 19 ${-6-h*.45}`,null,s.sk2,2.8)}}
   path(`M-19 ${-23-up-wo*9}Q0 ${-33-up} 22 ${-23-up+wo*5}`,null,s.hair,her?6.5:9.5)})}
 path(`M${f*1.35+(tn>=0?-3:3)} 4Q${f*1.5+(tn>=0?9:-9)} 30 ${f*1.55+(tn>=0?9:-9)} 36Q${f*1.4} 44 ${f*1.3+(tn>=0?-7:7)} 39`,null,s.sk2,4.5)
 if(p.glasses)shades(f,tn,p)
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
  group(b[0],b[1],1,()=>s.fem?path('M-9 -4Q-10 12 -2 13H14Q22 12 17 4L8 -6Z','#2b2026',O,3.5):path('M-11 -4Q-12 14 0 14H18Q26 13 22 5Q14 -2 9 -6Z',id==='cooper'?'#4a2f22':'#2a2630',O,3.5),p.footA?p.footA[i]:0)}
 if(W==='uniform'){if(sit){for(let i of [1,0])bone([[hx+(i?14:-14),hy+4],[mix(hx,p.knees[i][0],.8),mix(hy,p.knees[i][1],.8)]],34,s.top,s.top2)}else path(`M${hx-36} ${hy-10}L${hx-42} ${hy+96}Q${hx} ${hy+106} ${hx+42} ${hy+96}L${hx+36} ${hy-10}Z`,grad(hx-40,0,hx+40,0,s.top,s.top,s.top2),O,4)}
 group(hx,hy,1,()=>{let S=s.sh,sy=-158+br,arm=d=>{let a=[d*(S-7),sy+14],h=(d<0?p.lh:p.rh)||[d*(S+8),8],dist=Math.hypot(h[0]-a[0],h[1]-a[1]);if(dist>144)h=[a[0]+(h[0]-a[0])*144/dist,a[1]+(h[1]-a[1])*144/dist]
   let e=knee(a,h,74,72,(d<0?p.le:p.re)??(d<0?1:-1)*(h[1]>a[1]?1:-1)*.999)
   bone([a,e,[mix(e[0],h[0],.86),mix(e[1],h[1],.86)]],W==='shirt'||s.fem?26:29,s.top,s.top2);if(W==='suit')bone([[mix(e[0],h[0],.84),mix(e[1],h[1],.84)],[mix(e[0],h[0],.88),mix(e[1],h[1],.88)]],20,'#f1eee6','#c9c6c4');palm_(h[0],h[1],s,Math.atan2(h[1]-e[1],h[0]-e[0])-1.57,d<0?p.lo:p.ro)}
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
// ---------- Close-ups
// A bare hand and forearm in a sleeve, reaching in from the lower left (f 1) or lower right (f -1)
function hand(x,y,s,a,f=1,cuff='#f1eee6'){group(x,y,1,()=>{c.scale(f,1);bone([[-210,170],[-74,54]],86,s.top,s.top2);bone([[-92,68],[-74,54]],68,cuff,'#b9b6b4');path('M-78 34Q-64 -26 -18 -40Q36 -52 58 -26Q70 -8 58 6Q40 60 -20 72Q-70 72 -78 34Z',s.skin,O,6);for(let i=0;i<4;i++)path(`M${50-i*4} ${-24+i*17}Q${20-i*6} ${-22+i*17} ${6-i*7} ${-12+i*17}`,null,s.sk2,4.5);path('M-26 -30Q10 -62 34 -46Q44 -34 26 -26Q4 -22 -10 -6',s.skin,O,5)},a)}
function note(k=1){group(0,0,k,()=>{box(-150,-95,300,190,4,'#f1ead8',O,6);path('M-150 -95L0 20L150 -95',null,'#b9ae95',5);path('M-150 95L-30 -4M150 95L30 -4',null,'#cfc4aa',4)})}
function ticket(k){box(-420,-190,840,380,12,'#f3ecd9',O,7);box(-420,-190,840,70,12,'#a63b36',O,6);box(-417,-140,834,22,0,'#a63b36');txt('PASSENGER TICKET',-385,-156,430,34,'#f3ecd9',750);txt('ONE WAY',235,-156,150,28,'#f3ecd9',700)
 let L='#8f8672',f=(t,x,y,w)=>{txt(t,x,y,w,13,L,700)};f('NAME OF PASSENGER',-385,-92,170);line(-385,2,385,2,L,3);f('FROM',-385,30,46);f('TO',-120,30,24);f('FLIGHT',150,30,60);txt('PORTLAND',-385,68,190,30,'#33303a',650);txt('SEATTLE',-120,68,165,30,'#33303a',650);txt('305',150,68,80,30,'#33303a',650);for(let x of [-145,125])line(x,16,x,100,L,3);line(-385,102,385,102,L,3);f('NOV 24 1971',-385,132,130);f('CASH',150,132,50);for(let i=0;i<34;i++)box(230+i*4.6,120,1+3*rand(i),44,0,'#5d584d')
 // the name is written stroke by stroke
 let G={D:['M0 0V-60Q44 -58 42 -28Q38 2 0 0'],A:['M0 0L22 -62L42 0','M8 -22H36'],N:['M0 0V-60L36 0V-62'],C:['M40 -50Q18 -72 4 -40Q-6 0 22 1Q36 0 42 -12'],O:['M22 -61Q-4 -58 0 -28Q4 4 24 0Q46 -6 42 -34Q38 -62 20 -61'],P:['M0 0V-60Q42 -64 38 -40Q32 -24 2 -26'],E:['M36 -60H0V0H38','M0 -31H28'],R:['M0 0V-60Q42 -64 36 -40Q30 -26 2 -28L40 0']},ink='#b3262b',X=-360,n=0,all=[...'DAN COOPER'],tip=null
 for(let ch of all){if(ch===' '){X+=44;continue}for(let d of G[ch]){let q=Math.max(0,Math.min(1,k*14-n));n++;if(q>0){c.save();c.translate(X,-10);let el=document.createElementNS('http://www.w3.org/2000/svg','path');el.setAttribute('d',d);let len=el.getTotalLength();c.setLineDash([len*q,999]);path(d,null,ink,7.5);let pt=el.getPointAtLength(len*q);tip=[X+pt.x,-10+pt.y];c.restore()}}X+=62}
 return tip||[-360,-10]}
function pen(x,y,s){group(x,y,1,()=>{path('M0 0L16 -30L92 -150L116 -136L46 -14Z','#23252e',O,5);path('M0 0L16 -30L38 -17Z','#d9b558',O,4);group(120,-24,1,()=>hand(0,0,s,0,-1))})}
// The open case: what the flight attendant said she saw, and no more than that
function briefcase(T,k=1){path('M-420 -40L-370 -330H370L420 -40Z','#2a2126',O,8);path('M-390 -60L-346 -304H346L390 -60Z','#4b3a3a',null);path('M-346 -304L-390 -60M0 -304V-60',null,'#3b2d2e',5);box(-440,-44,880,270,16,'#1f191e',O,8);box(-412,-20,824,222,8,'#3a2d30',O,5)
 for(let r=0;r<2;r++)for(let i=0;i<4;i++){let x=-370+i*62,y=0+r*96;box(x,y,54,90,10,grad(x,0,x+54,0,'#c8433a','#a32d2a','#6e1c1f'),O,5);oval(x+27,y+8,20,6,'#d8655a')}
 box(-378,30,254,15,3,'#cfc9b8',O,3);box(-378,130,254,15,3,'#cfc9b8',O,3)
 box(30,24,210,140,40,grad(0,24,0,164,'#8c9199','#5a5f68','#33363d'),O,6);box(30,24,34,140,14,'#c9a03f',O,5);oval(246,94,14,34,'#c9a03f',O,5)
 path('M-140 16Q-60 -46 30 60M-140 118Q-70 190 20 130Q40 124 46 120M252 94Q330 40 350 110Q360 190 280 184Q120 200 60 186',null,O,11);path('M-140 16Q-60 -46 30 60',null,'#c9433a',6);path('M-140 118Q-70 190 20 130Q40 124 46 120',null,'#3f6d8f',6);path('M252 94Q330 40 350 110Q360 190 280 184Q120 200 60 186',null,'#c9433a',6)}
function bill(x,y,a,col='#c9d2b2',old=0){group(x,y,1,()=>{let q=old?path(`M-92 -36L-60 -42L-20 -37L34 -43L88 -35L94 -8L86 14L92 33L50 41L8 36L-40 42L-88 34L-96 8L-87 -12Z`,col,O,4.5):box(-95,-40,190,80,3,col,O,4.5);within(q,()=>{let k=old?'#4f4c3c':'#5d7152';box(-84,-30,168,60,3,null,k,3);oval(0,0,22,26,old?'#8d8669':'#a9b793',k,3);txt('20',-78,-14,26,20,k,800);txt('20',52,16,26,20,k,800);if(old)for(let i=0;i<7;i++)oval(-80+160*rand(i+x),-34+68*rand(i+7),10+18*rand(i+3),6+9*rand(i),'#2f2a22'+(i%2?'55':'88'))})},a)}
function tieOnSeat(){path('M-24 -120L24 -120L16 -84H-14Z','#17161d',O,5);path('M-14 -84L16 -84Q30 20 10 110L34 210L6 246L-24 214L-8 110Q-26 20 -14 -84Z',grad(-20,0,30,0,'#26252f','#101016'),O,5);box(-22,20,52,12,3,'#d9b558',O,4);dot(6,26,7,'#f3eee6',O,3);path('M-20 -122Q-40 -132 -44 -112M20 -122Q42 -132 44 -112',null,'#8c9199',5)}

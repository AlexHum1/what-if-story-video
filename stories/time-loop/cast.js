// The two players. Both are plain cartoons: big hair, big eyes, thick ink lines. MAGNUS is a good-natured caricature and never speaks.
// who(id, pose) draws a figure with (0,0) between the feet and y going up as minus. Pose:
//   turn -1..1, look [x,y], tilt, nod, open 0..1.3, brow [raise, worry] or browL/browR, mouth name or 0..1, sweat, tears, zzz
//   hip [x,y], feet [[x,y],[x,y]], knees, lh/rh hands [x,y] from the hip, front:1 arms over the body, lo/ro open palms, lean, hold(side) draws a held thing
//   out: name of an outfit from OUTFITS, hat: 'viking'|'crown'|'beanie'
const O='#1c1430'
const folk={
 you:{skin:'#c98b62',sk2:'#96593c',hair:'#2b1a24',hair2:'#5b3a48',top:'#f4b52e',top2:'#c17c17',in:'#f7f2e8',leg:'#46557f',leg2:'#303a5c',shoe:'#e8503f',sh:50,hipw:36},
 magnus:{skin:'#f2c7a6',sk2:'#cf9470',hair:'#b98545',hair2:'#e6bd78',top:'#2f4272',top2:'#1e2b50',in:'#fbfaf6',leg:'#3a3d4c',leg2:'#262835',shoe:'#5a3b2b',sh:58,hipw:38}}
const OUTFITS={pj:{top:'#8fb7e8',top2:'#5c84bd',leg:'#8fb7e8',leg2:'#5c84bd'},red:{top:'#e2554a',top2:'#a23333'},green:{top:'#4fa06a',top2:'#2f6d4a'},purple:{top:'#8a62c9',top2:'#5d3d97'},grey:{top:'#aeb4c4',top2:'#7a8198'},teal:{top:'#1fa39a',top2:'#12706e'}}
function bone(P,w,col,dark){let p=new Path2D('M'+P.map(p=>p.map(v=>v.toFixed(1)).join(' ')).join('L'));paint(p,null,O,w+7);paint(p,null,dark,w);c.save();c.translate(-w*.12,-w*.1);paint(p,null,col,w*.7);c.restore()}
function knee(a,b,l1,l2,dir){let dx=b[0]-a[0],dy=b[1]-a[1],d=Math.min(l1+l2-.5,Math.hypot(dx,dy)||1),q=(l1*l1-l2*l2+d*d)/(2*d),h=Math.sqrt(Math.max(0,l1*l1-q*q)),L=Math.hypot(dx,dy)||1;return [a[0]+dx/L*q-dy/L*h*dir,a[1]+dy/L*q+dx/L*h*dir]}
function palm(x,y,s,a=0,open=0){group(x,y,1.15,()=>{if(open)for(let i=0;i<4;i++)bone([[(i-1.5)*3,6],[(i-1.5)*9,25-Math.abs(i-1.5)*3]],5.5,s.skin,s.sk2);path('M-10 -6Q-12 12 -6 18Q4 23 10 14Q13 2 10 -6Z',s.skin,O,3.2);bone([[8,2],[open?19:13,open?8:11]],5,s.skin,s.sk2)},a)}
const HAIR={
 you:{back:'M-84 -6C-112 -40 -98 -96 -62 -104C-46 -140 6 -146 28 -124C70 -134 100 -96 88 -62C108 -34 98 16 78 34L-74 36C-92 26 -96 8 -84 -6Z',
  front:f=>`M-80 8C-104 -14 -92 -44 -84 -52C-94 -92 -58 -112 -44 -108C-28 -140 18 -138 28 -120C62 -132 92 -98 82 -68C98 -46 92 -8 78 6C74 -16 70 -26 60 -36C52 -26 40 -28 ${34+f*.3} -42C${22+f*.3} -24 ${6+f*.3} -28 ${2+f*.3} -42C${-10+f*.3} -24 -28 -26 -32 -40C-42 -26 -54 -28 -60 -34C-72 -22 -76 -8 -80 8Z`,
  shine:'M-58 -78Q-50 -96 -34 -98M-12 -104Q6 -118 22 -108M44 -98Q62 -100 68 -84M-70 -44Q-74 -56 -66 -64'},
 magnus:{back:'M-76 6C-90 -80 -60 -112 0 -112C62 -112 90 -80 76 6Q0 40 -76 6Z',
  front:f=>`M-76 2C-88 -30 -86 -66 -70 -82C-62 -122 -14 -150 34 -146C62 -146 84 -132 96 -140C94 -118 98 -108 90 -92C96 -60 88 -24 76 2C74 -18 72 -34 62 -48C44 -40 24 -46 ${8+f*.2} -58C${-14+f*.2} -44 -40 -40 -58 -50C-70 -34 -74 -16 -76 2Z`,
  shine:'M-58 -72Q-34 -116 22 -122M-34 -72Q-8 -100 40 -104M18 -78Q48 -80 72 -104'}}
function head(id,p){let s={...folk[id],...p.col},T=p.t||0,M=id==='magnus',tn=p.turn||0,f=tn*24
 let hg=grad(-60,-130,50,30,s.hair2,s.hair,s.hair)
 if(p.back){path(HAIR[id].back,hg,O,6.5);path(M?'M-40 -92Q-50 -20 -34 26M0 -104V34M40 -92Q50 -20 34 26':'M-50 -80Q-20 -96 0 -70M10 -100Q50 -90 52 -60M-60 -30Q-30 -44 -14 -14M20 -30Q54 -34 62 -4',null,s.hair2,5);return}
 path(HAIR[id].back,s.hair,O,6.5)
 for(let d of [-1,1])if(tn*d<.6){oval(d*76-tn*9,14,13,20,s.skin,O,5.5);path(`M${d*76-tn*9-d*3} 6q${d*6} 8 0 16`,null,s.sk2,3)}
 let face=M?'M-73 -34C-77 22 -72 60 -48 84Q-28 104 0 104Q28 104 48 84C72 60 77 22 73 -34C70 -98 -70 -98 -73 -34Z':'M-74 -34C-80 30 -62 66 -34 88Q0 108 34 88C62 66 80 30 74 -34C70 -98 -70 -98 -74 -34Z'
 let H=path(face,grad(-70,-60,70,80,s.skin,s.skin,s.sk2),O,6.5)
 within(H,()=>{path(`M${32+f*.5} -100Q78 0 ${20+f*.3} 112H96V-100Z`,s.sk2+'66');path('M-84 -40Q0 -72 84 -40V-110H-84Z',s.sk2+'77')
  if(M){path(`M-80 34Q-58 62 ${-30+f} 56Q${f} 46 ${30+f} 56Q58 62 80 34V112H-80Z`,s.hair+'38');path(`M${-9+f*1.1} 96Q${f*1.1} 88 ${9+f*1.1} 96`,null,s.sk2,3.5)}
  else{for(let d of [-1,1])oval(f+d*44,38,17,10,'#d9604a55');for(let [x,y] of [[-50,28],[-40,34],[-46,42],[42,28],[52,34],[44,42]])dot(x+f,y,2.3,s.sk2)}
  if(p.pale){c.globalAlpha=.35*p.pale;box(-90,-110,180,230,0,'#a9c4e8');c.globalAlpha=1}})
 let o=p.open??1,b=(T+(M?1.3:0))%3.9;if(b<.14&&!p.noblink)o=Math.min(o,Math.abs(b-.07)/.07);let [lx,ly]=p.look||[0,0],[up,wo]=p.brow||[0,0]
 for(let d of [-1,1]){let x=f+d*33*(1-.1*Math.abs(tn)),k=1-.24*Math.max(0,tn*d),ub=up+((d<0?p.browL:p.browR)||0)
  group(x,0,1,()=>{c.scale(k,1)
   if(o<.1){path('M-19 4Q0 13 19 4',null,O,6)}
   else{let W=M?20:22,h=(M?17:23)*o,e=new Path2D;e.ellipse(0,2,W,h,0,0,7);paint(e,'#fffdf8');c.save();c.clip(e);let ix=lx*10,iy=2+ly*9,r=(M?10.5:11.5)*(p.pin?.55:1);dot(ix,iy,r,M?'#6b87a8':'#5a3420',O,3);dot(ix,iy,r*.55,O);dot(ix-r*.35,iy-r*.4,r*.32,'#fff')
    if(p.lid??(M?.28:0)){let q=p.lid??.28;box(-30,2-h-6,60,2*h*q+6,0,s.skin);line(-30,2-h+2*h*q,30,2-h+2*h*q,O,5.5)}c.restore();paint(e,null,O,5);path(`M-13 ${h+9}Q0 ${h+14} 13 ${h+9}`,null,s.sk2,3)}
   path(`M${-d*20} ${-31-ub-wo*10}Q0 ${-40-ub-wo*1} ${d*23} ${-30-ub+wo*5}`,null,M?'#8a5c2c':s.hair,M?11.5:11)})}
 path(M?`M${f*1.4-3} 4Q${f*1.6+(tn>=0?15:-15)} 32 ${f*1.6+(tn>=0?12:-12)} 40Q${f*1.4} 48 ${f*1.3+(tn>=0?-8:8)} 42`:`M${f*1.5-8} 30Q${f*1.5+2} 42 ${f*1.5+11} 30`,null,s.sk2,5.5)
 let m=p.mouth??'flat',mx=f*1.15,dk='#3f1424'
 group(mx,68,1,()=>{let gape=(h,W)=>{let q=oval(0,3,W,h,dk,O,5);within(q,()=>{oval(0,h+3,W*.8,h*.6,'#e0626a');box(-W,-h,2*W,h*.42+2,0,'#fff')})}
  if(typeof m==='number')m<.1?path('M-18 0Q0 5 18 0',null,O,5.5):gape(3+17*m,21-3*m)
  else if(m==='flat')path('M-20 2Q0 -1 20 2',null,O,5.5)
  else if(m==='smirk'){path('M-22 4Q2 10 25 -8',null,O,5.5);path('M20 -15Q30 -9 28 0',null,s.sk2,4)}
  else if(m==='smile'){path('M-27 -6Q0 20 27 -6',null,O,5.5)}
  else if(m==='grin'){let q=path('M-30 -8Q0 -2 30 -8Q26 24 0 24Q-26 24 -30 -8Z',dk,O,5);within(q,()=>{box(-34,-12,68,16,0,'#fff');oval(0,24,18,9,'#e0626a')})}
  else if(m==='sad')path('M-22 8Q0 -8 22 8',null,O,5.5)
  else if(m==='wob')path('M-24 4Q-16 -6 -8 2T8 2T24 0',null,O,5.5)
  else if(m==='grit'){let q=box(-27,-10,54,22,9,'#fff',O,5);within(q,()=>{line(-30,1,30,1,O,2.5);for(let i=-2;i<3;i++)line(i*10,-12,i*10,14,O,2)})}
  else if(m==='o')gape(12,11)})
 path(HAIR[id].front(f),hg,O,6.5);path(HAIR[id].shine,null,s.hair2,6)
 if(p.hat==='viking'){for(let d of [-1,1])path(`M${d*70} -78Q${d*122} -84 ${d*112} -150Q${d*92} -118 ${d*62} -112Z`,'#f6ecd2',O,6);path('M-84 -50C-84 -150 84 -150 84 -50Q0 -76 -84 -50Z','#9aa4bb',O,6.5);path('M-88 -44Q0 -72 88 -44L86 -68Q0 -96 -86 -68Z','#d59a35',O,6);for(let i=-2;i<3;i++)dot(i*32,-66-(4-i*i)*2.6,4.5,'#fff3cf')}
 if(p.hat==='party')group(8,-112,1,()=>{path('M-42 14L6 -92L48 10Q4 24 -42 14Z','#ff5d8f',O,6);path('M-28 -18L34 -28M-12 -54L22 -58',null,'#ffe08a',9);dot(6,-94,14,'#ffe08a',O,5)},.1)
 if(p.sweat)for(let [x,y,q] of [[-60,-30,.1],[56,-20,.55],[-50,50,.8]]){let v=(T*.8+q)%1;path(`M${x} ${y+v*26-10}q9 14 0 19q-9 -5 0 -19Z`,'#a9e2ff',O,2.6)}
 if(p.zzz)for(let i=0;i<3;i++){let q=(T*.5+i/3)%1;c.save();c.globalAlpha=Math.sin(q*3.14);txt('Z',70+60*q+10*Math.sin(q*6),-80-100*q,30+30*q,30+30*q,'#fff');c.restore()}}
function who(id,p){let s={...folk[id],...(OUTFITS[p.out]||{})},M=id==='magnus',T=p.t||0,[hx,hy]=p.hip||[0,-228],lean=p.lean||0,bk=p.back,br=1.6*Math.sin(T*2.2+(M?1:0)),F=p.feet||[[-24,0],[26,0]]
 if(!p.nolegs)for(let i of [0,1]){let a=[hx+(i?17:-17),hy+8],b=[F[i][0],F[i][1]-12],k=p.knees?p.knees[i]:knee(a,b,112,110,p.bend??(i?-1:1)*.4);bone([a,k,b],30,s.leg,s.leg2)
  group(b[0],b[1],1,()=>{let d=p.toe?.[i]??(i?1:-1);c.scale(d,1);path('M-13 -5Q-14 15 0 15H24Q33 14 28 3Q16 -4 11 -8Z',id==='you'&&p.out==='pj'?s.skin:s.shoe,O,4);if(!M&&p.out!=='pj')path('M-12 11H29',null,'#fff',4)},p.footA?.[i]||0)}
 group(hx,hy,1,()=>{let S=s.sh,sy=-152+br,arm=d=>{let a=[d*(S-8),sy+18],h=[...((d<0?p.lh:p.rh)||[d*(S+14),4])],e,dist=Math.hypot(h[0]-a[0],h[1]-a[1]),L=150;if(dist>L)h=[a[0]+(h[0]-a[0])*L/dist,a[1]+(h[1]-a[1])*L/dist];e=knee(a,h,78,76,(d<0?p.le:p.re)??(d<0?1:-1))
   bone([a,e,[mix(e[0],h[0],.84),mix(e[1],h[1],.84)]],33,s.top,s.top2);if(M)bone([[mix(e[0],h[0],.82),mix(e[1],h[1],.82)],[mix(e[0],h[0],.88),mix(e[1],h[1],.88)]],26,s.in,s.in);let A=Math.atan2(h[1]-e[1],h[0]-e[0])-1.57;group(h[0],h[1],1,()=>p.hold?.(d),0);palm(h[0],h[1],s,A,d<0?p.lo:p.ro)}
  if(!p.front)for(let d of [-1,1])arm(d)
  if(!bk)bone([[0,sy-30],[0,sy+10]],M?31:26,s.sk2,s.sk2)
  let W=M?42:40,H=s.hipw,q=path(`M${-S+8} ${sy}Q${-S-5} ${sy+4} ${-S} ${sy+32}L${-W} -56L${-H-4} 16Q0 24 ${H+4} 16L${W} -56L${S} ${sy+32}Q${S+5} ${sy+4} ${S-8} ${sy}Q16 ${sy-9} 0 ${sy-9}Q-16 ${sy-9} ${-S+8} ${sy}Z`,grad(-S,sy,S,0,s.top,s.top,s.top2),O,5)
  within(q,()=>{path(`M${S*.4} ${sy-12}Q${W} -70 ${H*.4} 30H96V${sy}Z`,s.top2+'aa')
   if(bk){if(!M)path(`M-34 ${sy-6}Q0 ${sy+56} 34 ${sy-6}Z`,s.top2,O,4.5);else line(0,sy,0,30,s.top2,4)}
   else if(M){path(`M-19 ${sy-12}L0 ${sy+92}L19 ${sy-12}Z`,s.in,O,4);path(`M-19 ${sy-12}L-34 ${sy+34}L0 ${sy+96}L34 ${sy+34}L19 ${sy-12}`,null,O,4.5);path(`M-20 ${sy-10}L-38 ${sy+34}L-22 ${sy+42}L-1 ${sy+92}ZM20 ${sy-10}L38 ${sy+34}L22 ${sy+42}L1 ${sy+92}Z`,s.top2,O,3.5);line(0,sy+94,0,30,O,4);for(let y of [112,130])dot(8,sy+y,3.5,'#d9b25a')}
   else if(p.out==='pj'){line(0,sy,0,30,s.top2,4);for(let y of [30,64,98])dot(0,sy+y,5,'#fff',O,2);for(let i=0;i<12;i++)dot(-44+88*rand(i+2),sy+16+140*rand(i+30),4.5,'#ffffff77')}
   else{path(`M-30 -46H30L40 6H-40Z`,s.top2+'88',O,4);path(`M-13 ${sy+14}V${sy+58}M13 ${sy+14}V${sy+54}`,null,'#fff8ea',5)}})
  if(!bk&&!M&&p.out!=='pj'){path(`M-40 ${sy-20}Q-44 ${sy+16} 0 ${sy+22}Q44 ${sy+16} 40 ${sy-20}Q24 ${sy+2} 0 ${sy+2}Q-24 ${sy+2} -40 ${sy-20}Z`,s.top,O,5)}
  if(!bk&&M)path(`M-24 ${sy-22}L-30 ${sy+4}L-8 ${sy+16}L0 ${sy-2}L8 ${sy+16}L30 ${sy+4}L24 ${sy-22}Q0 ${sy-6} -24 ${sy-22}Z`,s.in,O,4)
  group((p.turn||0)*4+(p.hx||0),sy-52+(p.nod||0),.6,()=>head(id,p),(p.tilt||0)-lean*.6)
  if(p.front)for(let d of [-1,1])arm(d)
  p.over?.()},lean)}

// Zippzy, the main character: round lavender head, green T-shirt, lightning glasses that come off.
// Load after cast.js and before shots. Then person('zippzy',{...}) and W3.put(scene,key,'zippzy',...) work as for the rest of the cast.
// Extra pose options:
//   glasses 'on' (default), 'hand' (held by the right hand), 'up' (pushed onto the forehead), 'off'
//   ga      with 'hand': how far the glasses have swung open from the face, 0 to 1
//   mouth   also takes 'laugh'      cross  0 to 1 folds the arms      back  1 shows him from behind
// zippzyGlasses(u) gives the pose for taking them off (u from 0 to 1). Run u from 1 to 0 to put them on.
cast.zippzy={hair:'none',hairCol:'#zz7',top:'#1fae2b',topDark:'#0d7a24',topLight:'#5fdc58',legs:'#3a3f6b',kind:'tee',skin:'#f8f5ff',shade:'#cdbff0'}
const zippzyGlasses=u=>{ // reach for the hinge, pull away, swing down beside the shoulder
 let a=ease(u/.3),b=ease((u-.3)/.7),h=u<.3?[mix(78,92,a),mix(196,-2,a)]:[mix(92,132,b)+34*Math.sin(b*3.14),mix(-2,104,b)]
 return {rh:h,armFront:1,glasses:u<.3?'on':'hand',ga:b}}
;(()=>{
const S=cast.zippzy,Y='#ffd91a',YD='#e8981c',ref=fn=>group(0,0,.31,()=>{c.rotate(-.155);c.translate(-552,-385);fn()}) // points below are in the pixels of the reference picture
const poly=(p,...a)=>path('M'+p.map(q=>q.join(' ')).join('L')+'Z',...a)
const BOLT=[[515,318],[410,378],[388,428],[428,437],[362,524],[492,440],[500,408],[458,400]],BOLT2=[[783,360],[680,420],[655,468],[697,474],[638,556],[768,476],[770,444],[728,436]]
function glasses(){c.save();c.lineJoin='round'
 poly([[250,344],[318,336],[306,374],[254,376]],YD,K,14)
 path('M540 398Q574 396 612 414',null,K,42);path('M536 398Q574 396 616 414',null,Y,17)
 for(let [f,l,b,g] of [[[[303,335],[549,373],[554,397],[536,429],[432,482],[384,480],[316,382]],[[332,358],[533,389],[520,413],[420,455],[396,450]],BOLT,[[372,362],[398,366],[372,424],[360,408]]],[[[600,377],[851,411],[843,453],[704,522],[655,506],[603,434],[596,408]],[[620,400],[830,429],[823,444],[690,500],[664,476]],BOLT2,[[655,404],[684,408],[656,466],[642,446]]]]){
  poly(f,grad(f[0][0],340,f[1][0],480,'#ffe94a',Y,'#f3b51b'),K,15);let q=poly(l,'#241b3d',K,9);within(q,()=>{poly(g,'#7d6fa8');poly(g.map(([x,y])=>[x+118,y+20]),'#5b4f86')})
  poly(b,grad(b[0][0],b[0][1],b[4][0],b[4][1],'#fff04d','#ffdc1c','#f7c40f'),K,14);path('M'+(b[0][0]-22)+' '+(b[0][1]+24)+'L'+(b[1][0]+12)+' '+(b[1][1]+8)+'L'+(b[2][0]+14)+' '+(b[2][1]-8),null,'#fffbd0',7)}
 c.restore()}
const laugh=()=>ref(()=>{let p=path('M440 494Q528 540 630 532Q616 622 542 618Q452 602 440 494Z',K,K,14);within(p,()=>{path('M440 484Q528 530 640 526L622 562Q520 568 446 516Z','#fff');oval(520,612,54,38,'#f4676c');path('M516 578q8 12 4 26',null,'#c93f50',7)});path('M428 506Q434 490 450 490',null,K,10);path('M490 630Q516 644 542 630',null,'#cdbff0',8)})
function head(p){
 let t=p.t||0,turn=p.turn||0,o=p.open??1,[gx,gy]=p.look||[0,0],g=p.glasses||'on';if((t+.9)%3.1<.12&&!p.noblink)o=.03
 let G=radial(18,-30,118,'#ffffff','#f8f5ff','#efe8fd','#cdbff0');dot(0,0,90,G,K,6)
 let disc=new Path2D;disc.arc(0,0,87,0,7);within(disc,()=>{path('M-60 -90Q-108 10 -30 96L-120 90V-90Z','#c9b8ee77');if(p.tint){c.globalAlpha=p.tint[1];dot(0,20,100,p.tint[0]);c.globalAlpha=1}})
 if(p.back)return
 group(52+turn*8,-52,1,()=>oval(0,0,13,9,'#fff'),.7);dot(66+turn*6,-34,3.4,'#fff')
 group(turn*20,0,1,()=>{
  if(p.blush)for(let d of [-1,1]){c.globalAlpha=p.blush;oval(d*54,30,16,8,'#ff9fb4');c.globalAlpha=1}
  let [rl,rr,ang]=p.brow||[0,0,0]
  if(g!=='on')for(let d of [-1,1]){
   let x=36*d,w=p.wide?20:17,h=p.wide?32:26,lid=-2-h+(1-Math.min(o,1))*h*1.7
   if(o<.08&&!p.happy)path('M'+(x-19)+' 2Q'+x+' 10 '+(x+19)+' 2',null,K,7.5)
   else if(p.happy)path('M'+(x-19)+' 8Q'+x+' -22 '+(x+19)+' 8',null,K,8.5)
   else{if(p.wide)oval(x,-2,w+9,h+7,'#fff',K,5)
    let sl=-ang*d*8,r=p.tiny?.42:1;c.save();c.clip(new Path2D('M'+(x-36)+' '+(lid-sl)+'L'+(x+36)+' '+(lid+sl)+'V90H'+(x-36)+'Z'))
    oval(x+gx*7,-2+gy*8,w*r,h*r,'#2a0b75');if(!p.tiny){oval(x+gx*7,8+gy*8,w*.62,h*.4,'#5a3cb0');dot(x+gx*9-5,-12+gy*8,7,'#fff');dot(x+gx*9+6,7+gy*8,3.4,'#e8dcff')}c.restore()
    if(o<.92)path('M'+(x-22)+' '+(lid-sl*.6)+'L'+(x+23)+' '+(lid+sl*.6),null,K,8)}
   if(p.tears)dot(x-9*d,20,6,'#8fd4ff','#4aa0e0',2)}
  // Brows are his main expression while the glasses are on: tall round arcs.
  if(g!=='up')for(let d of [-1,1]){let x=41*d,y=-40-(d<0?rl:rr)-(g==='on'?3:1),q=ang*d*9*(ang<0?1.4:1),b=15*(1-.6*Math.min(1,Math.abs(ang)));path('M'+(x-22)+' '+(y+q)+'Q'+x+' '+(y-b)+' '+(x+22)+' '+(y-q),null,K,9.5)}
  p.mouth==='laugh'?laugh():mouth(p.mouth||'smile',t)
  if(g==='on')ref(glasses)
  if(g==='up')group(0,-50,.97,()=>ref(glasses))
 })
 if(p.sweat)for(let [x,y,z] of [[80,-34,1],[-86,-20,.7]])group(x,y+((t*26)%16),z,()=>path('M0 -18Q14 4 0 9Q-14 4 0 -18Z','#a7e0ff','#3d8fd0',3))
}
function shirt(p){
 path('M-17 74H17V104H-17Z',S.shade,K,6)
 let q=path('M-30 92Q-62 94 -70 132L-62 214Q0 228 62 214L70 132Q62 94 30 92Q0 112 -30 92Z',grad(-60,90,70,210,S.topLight,S.top,S.topDark),K,6)
 within(q,()=>{path('M72 84L36 126Q48 172 36 228H82Z',S.topDark+'77');path('M-46 150Q-30 172 -44 214M40 160Q30 184 40 214',null,S.topDark,4)})
 path('M-32 94Q0 118 32 94',null,S.topDark,5)
 if(!p.back)group(30,144,1,()=>{dot(0,0,17,'#fff','#0d7a24',2);poly([[5,-13],[-9,1],[-2,2],[-6,13],[9,-2],[2,-3]],Y,'#c98a10',2.2)})}
function arm(d,H,kind,sleeveOnly){
 let sx=56*d,sy=114,mx=(sx+H[0])/2,my=(sy+H[1])/2,dx=H[0]-sx,dy=H[1]-sy,l=Math.hypot(dx,dy)||1,b=Math.max(8,70-l*.42)*d,ex=mx+Math.abs(dy)/l*b*1.2,ey=my+Math.abs(dx)/l*34
 limb(sx,sy,ex,ey,H[0],H[1],25,'#f8f5ff','#cdbff0','#ffffff')
 let k=.36,ax=mix(sx,ex,k),ay=mix(sy,ey,k),bx=mix(ax,mix(ex,H[0],k),k),by=mix(ay,mix(ey,H[1],k),k),tx=bx-ax,ty=by-ay,tl=Math.hypot(tx,ty)||1
 c.save();c.lineCap='butt';let s=new Path2D('M'+sx+' '+sy+'Q'+ax+' '+ay+' '+bx+' '+by),e=new Path2D('M'+sx+' '+sy+'Q'+ax+' '+ay+' '+(bx+tx/tl*4)+' '+(by+ty/tl*4));paint(e,null,K,45);paint(s,null,S.topDark,36);c.translate(-2,-2);paint(s,null,S.top,29);c.restore();dot(sx-d*3,sy+1,15,S.top)
 hand(H[0],H[1],kind,d)}
// Folded arms, as in his portrait. k blends from hanging to folded.
function folded(k){for(let d of [-1,1]){
 let s=[56*d,114],e=[mix(84,d<0?78:78,k)*d,mix(158,186,k)],h=d<0?[mix(-78,38,k),mix(196,182,k)]:[mix(78,-40,k),mix(196,160,k)],q=new Path2D('M'+s+'L'+e+'L'+h);c.lineJoin='round'
 paint(q,null,K,34);paint(q,null,'#cdbff0',25);c.save();c.translate(-2,-2.5);paint(q,null,'#f8f5ff',19);c.restore()
 let v=[mix(s[0],e[0],.62),mix(s[1],e[1],.62)],w=[mix(s[0],e[0],.7),mix(s[1],e[1],.7)];c.save();c.lineCap='butt';paint(new Path2D('M'+s+'L'+w),null,K,45);paint(new Path2D('M'+s+'L'+v),null,S.topDark,36);c.translate(-2,-2);paint(new Path2D('M'+s+'L'+v),null,S.top,29);c.restore();dot(s[0]-d*3,115,15,S.top)
 if(d<0)hand(h[0],h[1],0,1);else group(h[0],h[1],1,()=>{for(let i of [2,1,0])box(-32+i*3,-19+i*12,34,14,7,'#fff',K,4);dot(2,0,16,'#fff');path('M-2 -17Q18 -18 20 -8',null,K,4)},-.12)}}
const others=person
person=function(id,p){
 if(id!=='zippzy')return others(id,p)
 let t=p.t||0,br=wob(t+6,.4,1.6)
 group(p.x,p.y,p.s||1,()=>{c.save();if(p.flip)c.scale(-1,1)
  if(p.shadow!==0&&p.legs!=='none')oval(0,300,92,14,'#1a0f4d3a')
  legs(S,p);let L=p.lh||[-78,196],R=p.rh||[78,196]
  shirt(p);if(p.under)p.under()
  if(p.cross)folded(p.cross);else if(!p.armsFront){arm(-1,L,p.lk);if(!p.armFront)arm(1,R,p.rk)}
  group(0,br+(p.bob||0),1,()=>group(0,0,1,()=>head(p),p.tilt||0))
  if(p.armsFront)arm(-1,L,p.lk)
  if(p.glasses==='hand'){let k=p.ga??1,s=mix(1,.8,k);group(R[0],R[1]-8*k,s,()=>{c.translate(-84,mix(-4,-2,k));ref(glasses)},mix(0,-1.5,k)+(p.tilt||0)*(1-k))}
  if(p.armsFront||p.armFront)arm(1,R,p.rk)
  if(p.over)p.over()
  c.restore()})}
})()

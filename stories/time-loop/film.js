// Puts the shots in order and draws any frame. A shot marked with rewind() opens with a tape-rewind tear.
const film=(()=>{S.sort((a,b)=>a[0]-b[0]);const total=Math.round(FIN*25),copy=document.createElement('canvas')
function tear(u,d){let k=1-u/d,w=can.width,h=can.height,n=15,f=Math.floor(u*25);copy.width=w;copy.height=h;copy.getContext('2d').drawImage(can,0,0);c.save();c.setTransform(1,0,0,1,0,0);for(let i=0;i<n;i++){let y=i*h/n,o=(rand(i*7+f*13)-.5)*w*.34*k;c.drawImage(copy,0,y,w,h/n+1,o,y,w,h/n+1);if(o>0)c.drawImage(copy,0,y,w,h/n+1,o-w,y,w,h/n+1);else c.drawImage(copy,0,y,w,h/n+1,o+w,y,w,h/n+1)}c.restore()
 c.save();c.globalCompositeOperation='screen';for(let i=0;i<9;i++)box(-10,675*rand(i+f*3),1220,3+16*rand(i+f),0,['#ff5ea855','#4fe3ff55','#ffffff44'][i%3]);c.restore();c.globalAlpha=.35+.65*k;for(let i=0;i<2;i++)path(`M${600-i*74} 270L${520-i*74} 337L${600-i*74} 404Z`,'#fff',O,8);c.globalAlpha=1;tint('#fff',.5*k**3)}
function render(f){let T=f/25,i=S.length-1;while(i&&S[i][0]>T+.001)i--
 let a=S[i][0],b=i+1<S.length?S[i+1][0]:FIN;begin();nHalo=0
 c.save();c.setTransform(can.width/1200,0,0,can.height/675,0,0);c.globalAlpha=1;c.lineCap=c.lineJoin='round'
 S[i][1](T-a,b-a,T)
 c.save();c.globalCompositeOperation='multiply';c.fillStyle=radial(600,337,780,'#fff','#fff','#ece4ee','#a99bb8');c.fillRect(0,0,1200,675);c.restore()
 if(S[i][1].rw&&T-a<.3)tear(T-a,.3);TAGS(T);c.restore()}
return {render,total,cuts:S.map(s=>s[0])}})()

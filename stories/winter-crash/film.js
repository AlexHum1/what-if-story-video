// Puts the shots in order and draws any frame: picture, muted grade, grain, wide-screen bars.
const film=(()=>{S.forEach((s,i)=>{if(i&&s[0]<S[i-1][0]+.2)throw Error('Shot '+i+' starts before the one ahead of it has been seen')});const total=Math.round(FIN*25)
const grain=[0,1,2,3].map(n=>{let m=document.createElement('canvas');m.width=m.height=256;let g=m.getContext('2d'),d=g.createImageData(256,256);for(let i=0;i<65536;i++){let v=255*W3.rand(i+n*70001);d.data.set([v,v,v,255],i*4)}g.putImageData(d,0,0);return m})
function render(f){let T=f/25,i=S.length-1;while(i&&S[i][0]>T+.001)i--
 let a=S[i][0],b=i+1<S.length?S[i+1][0]:FIN;begin();nHalo=0
 c.save();c.setTransform(can.width/1200,0,0,can.height/675,0,0);c.globalAlpha=1;c.lineCap=c.lineJoin='round'
 S[i][1](T-a,b-a,T)
 c.save();c.globalCompositeOperation='saturation';c.globalAlpha=.16;c.fillStyle='#808080';c.fillRect(0,0,1200,675);c.globalCompositeOperation='multiply';c.globalAlpha=1;c.fillStyle=radial(600,337,760,'#fff','#fff','#c9ccdd','#6f7592');c.fillRect(0,0,1200,675);c.restore()
 c.save();c.globalCompositeOperation='overlay';c.globalAlpha=.055;let g=grain[f%4];for(let x=0;x<1200;x+=256)for(let y=0;y<675;y+=256)c.drawImage(g,x,y);c.restore()
 box(-2,-2,1204,60,0,'#000');box(-2,617,1204,60,0,'#000')
 if(T<.5)tint('#000',1-T/.5);c.restore()}
return {render,total,cuts:S.map(s=>s[0])}})()

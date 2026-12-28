// Puts the shots in order and draws any frame of the film.
const film=(()=>{S.sort((a,b)=>a[0]-b[0]);const total=Math.round(END*25)
function render(f){let T=f/25,i=S.length-1;while(i&&S[i][0]>T+.001)i--
 let a=S[i][0],b=i+1<S.length?S[i+1][0]:END;begin();nHalo=0
 c.save();c.setTransform(can.width/1200,0,0,can.height/675,0,0);c.globalAlpha=1;c.lineCap=c.lineJoin='round'
 S[i][1](T-a,b-a,T);box(0,0,1200,675,0,radial(600,337,790,'#2a104a00','#2a104a00','#2a104a00','#2a104a42'))
 if(T>END-.7)tint('#160a30',ease((T-END+.7)/.6));c.restore()}
return {render,total,cuts:S.map(s=>s[0])}})()

// Backgrounds, drawn once and kept. Blurred copies are used behind close-ups.
const kept={}
function place(name,fn,blur=0,W=1500){
 let id=name+blur;if(kept[id])return kept[id]
 let base,z=blur?.8:2
 let m=document.createElement('canvas');m.width=W*z;m.height=750*z
 let hold=c;c=m.getContext('2d');c.lineCap='round';c.lineJoin='round'
 if(blur){base=place(name,fn,0,W);c.filter='blur('+blur*z+'px)';c.drawImage(base.m,-8,-8,W*z+16,750*z+16)}else{c.scale(z,z);fn()}
 c=hold;return kept[id]={m,W}
}
// Camera: x,y is the plane point at the frame centre, s the zoom.
function show(name,x=600,y=337,s=1,blur=0){let [fn,W]=sets[name],b=place(name,fn,blur,W);c.drawImage(b.m,600-x*s,337-y*s,b.W*s,750*s)}
function cam(x,y,s,fn){c.save();c.translate(600,337.5);c.scale(s,s);c.translate(-x,-y);fn();c.restore()}
function cloud(x,y,s){group(x,y,s,()=>{for(let [a,b,r] of [[-60,6,30],[-24,-12,42],[26,-6,38],[62,8,26]])dot(a,b,r,'#ffffffd8');box(-88,6,176,28,14,'#ffffffd8')})}
function facade(x,w,h,wall,roof,trim,seed){
 let y=470-h;box(x,y,w,h,0,wall);box(x,y,w,h,0,grad(x,0,x+w,0,'#ffffff30','#ffffff00','#5b2a4a24'))
 path('M'+(x-8)+' '+(y+4)+'L'+(x+18)+' '+(y-52)+'H'+(x+w-18)+'L'+(x+w+8)+' '+(y+4)+'Z',roof,K,3.5)
 for(let i=1;i<5;i++)line(x+18-5*i,y-52+i*11,x+w-18+5*i,y-52+i*11,'#00000022',2)
 box(x+w*.7,y-84,22,42,2,'#a5604c',K,3);box(x+w*.7-4,y-90,30,9,2,'#7d4436',K,3);box(x-3,y+2,w+6,9,0,trim,K,2.5)
 let n=Math.floor(w/62)
 for(let r=0;r<Math.floor((h-110)/78);r++)for(let i=0;i<n;i++){
  let a=x+w/n*(i+.5)-15,b=y+28+r*78
  for(let d of [-1,1])box(a+15+d*23-7,b,14,48,1,trim,K,2.2)
  box(a,b,30,48,2,grad(a,b,a+30,b+48,'#4d6fa0','#a9d6ee','#6d93bd'),'#fff8ea',4);line(a+15,b,a+15,b+48,'#fff8ea',3);line(a,b+20,a+30,b+20,'#fff8ea',3)
  box(a-5,b+49,40,6,1,'#fff2dc',K,2)
  if((i+r+seed)%3===0){box(a-4,b+42,38,11,2,'#9a5334',K,2);for(let j=0;j<5;j++)dot(a+j*8,b+40,5.5,['#ff6f8d','#ffd24a','#6fbb52'][j%3])}
 }
}
function bush(x,y,s,sd){tree(x,y,s,sd)}
function street(){
 box(0,0,2000,750,0,grad(0,0,0,430,'#5fb2f5','#a9dcff','#ffeccb'))
 dot(1500,90,190,radial(1500,90,190,'#fffbe0','#fff3bb77','#fff3bb00'))
 for(let [x,y,s] of [[180,80,1],[560,50,.8],[930,110,1.1],[1300,60,.75],[1800,120,1]])cloud(x,y,s)
 for(let i=0;i<14;i++)box(i*150-20,250+22*Math.sin(i*4),158,220,0,['#c9d5ec','#d9dcef','#c3cfe8'][i%3])
 facade(-20,270,300,'#f7cf9d','#b9584a','#6f9fbd',0);facade(256,230,250,'#ffe9c4','#7d6fa8','#d97a5c',1);facade(980,250,310,'#f6b7a2','#8a4f56','#fff0d6',2);facade(1236,240,260,'#fbe3b0','#4f7a94','#5f9a7b',0);facade(1482,270,320,'#d9c6ea','#79558c','#fff',1);facade(1760,260,270,'#ffd9a6','#b9584a','#5b86b0',2)
 facade(500,470,280,'#fff1d6','#c2634a','#8f3d3a',1)
 // Bakery front
 box(512,312,446,158,2,'#7b2f38',K,4);box(530,346,250,112,3,grad(530,346,780,458,'#ffe7a8','#ffc766','#f7a94a'),K,4)
 for(let y of [392,430]){box(532,y,246,7,0,'#a5622e');for(let i=0;i<8;i++)oval(550+i*30,y-8,14,9,grad(0,y-17,0,y,'#f0b45f','#b56a26'),'#7a4017',2)}
 box(530,346,250,112,3,null,K,4);path('M548 350L600 350L560 456H536V400Z','#ffffff2a')
 box(800,338,76,132,3,'#93434a',K,4);box(810,350,56,66,3,grad(810,350,866,416,'#fff0bd','#f8c064'),K,3);dot(864,432,4,'#ffcf3a',K,2);box(890,346,56,112,3,'#ffd98d',K,4)
 for(let i=0;i<12;i++)path('M'+(504+i*38.6)+' 300H'+(542.6+i*38.6)+'V338Q'+(523+i*38.6)+' 356 '+(504+i*38.6)+' 338Z',i%2?'#fff':'#e4574f',K,3)
 box(500,284,468,20,3,'#8f3d3a',K,4);box(610,240,248,44,8,'#8f3d3a',K,4);txt('BAKERY',640,262,188,24,'#ffe7b0')
 box(-10,466,2020,300,0,grad(0,466,0,750,'#e8dccf','#cabdc8','#a99fbd'))
 for(let i=0;i<40;i++)line(1000+(i-20)*70,470,1000+(i-20)*190,620,'#8d80a344',2.2);for(let y of [470,490,520,566,620])line(0,y,2000,y,'#8d80a355',2.2)
 box(-10,620,2020,16,0,'#f3ece8',K,2.5);box(-10,636,2020,120,0,grad(0,636,0,750,'#6d6a88','#55526f'));for(let i=0;i<10;i++)box(i*220,690,120,9,2,'#fff4cf88')
 for(let [x,s] of [[90,2.1],[455,1.7],[1235,1.9],[1720,2.2]]){oval(x,492,46,9,'#36205c44');tree(x,492,s,x*.013+4);box(x-24,484,48,14,3,'#8a7ea5',K,3)}
 for(let x of [300,1010,1560]){oval(x,498,20,5,'#36205c44');box(x-4,250,8,245,3,'#3a3566',K,2.5);box(x-10,470,20,26,3,'#3a3566',K,2.5);path('M'+(x-17)+' 250L'+(x-23)+' 206H'+(x+23)+'L'+(x+17)+' 250Z','#fff2bd',K,4);path('M'+(x-30)+' 206L'+x+' 184L'+(x+30)+' 206Z','#3a3566',K,3)}
}
function bakery(){
 box(0,0,1500,750,0,grad(0,0,0,700,'#ffdf9e','#f8b765','#d9853f'))
 for(let x=0;x<1500;x+=44)line(x,0,x,560,'#d98d4430',3)
 for(let y of [170,300,430]){box(60,y,1380,16,2,grad(0,y,0,y+16,'#b87236','#7d451b'),K,4)
  for(let i=0;i<19;i++){let x=100+i*70,k=(i*7+y)%5;if(k<2)group(x,y-4,1,()=>{path('M-13 0L-9 -84Q0 -102 9 -84L13 0Z',grad(-12,0,12,0,'#f6c273','#d98f3c','#a5601f'),'#7a4017',3);for(let j=0;j<4;j++)line(-7,-20-j*17,7,-26-j*17,'#ffe3a8',4)},(k-.5)*.12);else if(k<4){oval(x,y-23,32,23,radial(x-10,y-34,42,'#ffd993','#d98f3c','#a5601f'),'#7a4017',3);for(let j of [-12,0,12])line(x+j-4,y-36,x+j+3,y-26,'#ffe9bb',4)}else {path('M'+(x-30)+' '+y+'Q'+x+' '+(y-66)+' '+(x+30)+' '+y+'Q'+x+' '+(y-24)+' '+(x-30)+' '+y+'Z',grad(x-20,y-40,x+20,y,'#f9cb80','#c1762b'),'#7a4017',3)}}}
 for(let x of [380,1120])dot(x,60,240,radial(x,60,240,'#fff6cfcc','#fff0b844','#fff0b800'))
}
function hall(){
 box(0,0,1500,750,0,grad(0,0,0,560,'#fdf0d8','#ffe3bb'))
 box(0,70,1500,14,0,'#f2b75f')
 for(let i=0;i<18;i++){let x=-10+i*86,col=i%2?['#3fa6a0','#2b7f82']:['#4bb5ab','#328b8a'];box(x,150,84,370,4,grad(x,0,x+84,0,col[0],col[0],col[1]),K,4);for(let j=0;j<4;j++)line(x+22,178+j*13,x+62,178+j*13,'#1c5b63',4);box(x+62,322,9,34,3,'#e9f3f2',K,2.5);box(x+22,238,40,20,3,'#fff6de',K,2.5)
  if(i%5===2)group(x+42,410,1,()=>{path('M0 -24L7 -8L24 -7L11 4L15 21L0 12L-15 21L-11 4L-24 -7L-7 -8Z','#ffcf3a',K,3)},.2)}
 box(0,136,1500,16,0,'#1f6b70',K,4)
 box(0,520,1500,240,0,grad(0,520,0,750,'#e7c9a4','#c99c78'));box(0,514,1500,12,0,'#a26b4c',K,3)
 for(let i=0;i<30;i++)line(750+(i-15)*80,526,750+(i-15)*200,750,'#9c6a4a44',3)
 for(let i=0;i<9;i++)path('M'+(i*180+20)+' 530h50l-20 200h-90Z','#ffffff26')
}
function classroom(){
 box(0,0,1500,750,0,grad(0,0,0,560,'#fbe9c9','#f7d6a3'))
 box(330,70,640,250,6,'#9a5f38',K,5);box(346,86,608,218,3,grad(346,86,954,304,'#2f7a62','#24604f','#1d4e43'),K,3)
 path('M380 130q30 -26 60 0t60 0M380 170h150M380 200h110',null,'#e9fff2aa',5);path('M640 130h90M640 160h60M790 120a40 40 0 1 0 1 0M790 160L822 184',null,'#e9fff2aa',5);path('M350 280Q600 220 940 270',null,'#ffffff12',30)
 box(380,300,540,12,2,'#c58752',K,3);box(420,294,40,7,2,'#fff');box(480,294,26,7,2,'#ffd76a')
 for(let x of [50,1040,1260]){box(x,80,180,230,6,grad(x,80,x+180,310,'#8fd0ff','#dff4ff'),'#fff',12);box(x-6,74,192,242,6,null,K,3);line(x+90,80,x+90,310,'#fff',9);line(x,195,x+180,195,'#fff',9);path('M'+x+' 310V270Q'+(x+60)+' 230 '+(x+180)+' 280V310Z','#7cc06c')}
 dot(300,64,36,'#fff',K,6);line(300,64,300,42,K,5);line(300,64,316,70,K,4)
 box(0,470,1500,290,0,grad(0,470,0,750,'#d9a873','#b27c50'));box(0,460,1500,14,0,'#8f5836',K,3)
 for(let y of [500,545,610])line(0,y,1500,y,'#8f583655',3)
}
function living(){
 box(0,0,1500,750,0,grad(0,0,0,560,'#5a3f78','#7c4d78'))
 for(let x=20;x<1500;x+=62)for(let y=30;y<470;y+=62)group(x+(y%124?31:0),y,.5,()=>path('M0 -14Q12 0 0 14Q-12 0 0 -14Z','#ffffff16'))
 box(120,70,250,280,8,'#f3dcc2',K,5);box(136,86,218,248,4,grad(0,86,0,334,'#101a4d','#2b3f86','#54549c'));dot(290,140,26,'#fff6cf');dot(290,140,60,radial(290,140,60,'#fff6cf55','#fff6cf00'));for(let i=0;i<14;i++)dot(150+(i*61)%190,100+(i*37)%150,1.6+i%2,'#fff');path('M136 334V290L170 262L204 290V270H240V300L290 268L354 300V334Z','#161c45');for(let [x,y] of [[164,296],[218,286],[296,300]])box(x,y,10,13,1,'#ffd25e');line(245,86,245,334,'#f3dcc2',10);line(136,205,354,205,'#f3dcc2',10)
 path('M96 56H400V70H96Z','#a4662f',K,4);for(let d of [0,1])path(d?'M400 66Q390 220 420 380H346Q372 220 340 66Z':'M94 66Q110 220 78 380H148Q124 220 156 66Z',grad(d?340:78,0,d?420:156,0,'#d9566a','#f0808a','#a93a55'),K,4)
 box(1010,90,330,18,3,'#a4662f',K,4);for(let i=0;i<13;i++){let h=54+(i*17)%28;box(1022+i*21,90-h,18,h,2,['#e4574f','#ffcf3a','#4bb5ab','#8d74c9','#f59b57'][i%5],K,3)}
 for(let [x,y,w,h] of [[480,90,110,86],[610,70,76,96],[1080,170,100,120],[1200,190,90,70]]){box(x,y,w,h,3,'#e0a34f',K,4);box(x+9,y+9,w-18,h-18,1,'#ffeccd',K,2);dot(x+w/2,y+h/2-2,Math.min(w,h)*.2,'#fff',K,3);path('M'+(x+w/2-20)+' '+(y+h-10)+'q20 -26 40 0Z','#ff9b6b',K,2)}
 box(0,500,1500,260,0,grad(0,500,0,750,'#8a4f3c','#5f3130'));box(0,488,1500,14,0,'#c98a5a',K,3);for(let y of [530,575,640])line(0,y,1500,y,'#3b1b2255',3)
 oval(740,650,520,84,'#b8435c',K,4);oval(740,650,470,68,null,'#ffcf9a',5)
 box(1236,250,12,300,2,'#5f3a2a',K,3);oval(1242,556,50,12,'#5f3a2a',K,3);dot(1242,240,430,radial(1242,240,430,'#ffd98a99','#ffbf6a40','#ffbf6a00'));path('M1190 270L1212 176H1272L1294 270Z',grad(0,176,0,270,'#fff3c4','#ffcf74'),K,5)
}
function yard(){
 box(0,0,1500,750,0,grad(0,0,0,430,'#5fb2f5','#b4e2ff','#fff0d2'));for(let [x,y,s] of [[200,90,1],[760,50,.8],[1220,110,1.1]])cloud(x,y,s)
 for(let i=0;i<9;i++)oval(i*190,400,170,90+20*Math.sin(i*3),'#8fc98a')
 box(260,130,860,320,3,grad(0,130,0,450,'#f8d8a6','#eebf86'),K,4);box(240,112,900,26,3,'#b9584a',K,4);path('M600 112L690 50L780 112Z','#f8d8a6',K,4);dot(690,90,16,'#fff',K,4)
 for(let r=0;r<2;r++)for(let i=0;i<9;i++){if(r&&(i===4))continue;let x=290+i*92,y=165+r*130;box(x,y,62,76,2,grad(x,y,x+62,y+76,'#5b83b5','#b9e0f2'),'#fff',5);line(x+31,y,x+31,y+76,'#fff',4);line(x,y+30,x+62,y+30,'#fff',4)}
 box(642,300,96,150,3,'#8f3d3a',K,5);line(690,304,690,450,K,4);box(610,268,160,28,4,'#8f3d3a',K,4);txt('SCHOOL',636,282,108,15,'#ffe7b0')
 box(0,446,1500,310,0,grad(0,446,0,750,'#d8d0dc','#aca3c0'));for(let i=0;i<24;i++)line(750+(i-12)*90,450,750+(i-12)*230,750,'#7d739a44',3);path('M100 750L420 470H1080L1400 750',null,'#ffffffaa',7)
 tree(130,462,2.7,7);tree(1290,462,2.9,5);tree(1450,456,2,8)
}
const sets={street:[street,2000],bakery:[bakery,1500],hall:[hall,1500],classroom:[classroom,1500],living:[living,1500],yard:[yard,1500]}

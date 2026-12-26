/* ================= HÌNH ẢNH: mọi thứ vẽ bằng code ================= */
const MW=704,MH=480,PC=[352,270],PW=[150,88],PIER=[196,261,72,15];
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
function spr(w,h,fn,line='#2b1a1c'){ // vẽ rồi tự viền 1px
 const a=mk(w,h),x=a.getContext('2d');fn((c,X,Y,W=1,H=1)=>{x.fillStyle=c;x.fillRect(Math.round(X),Math.round(Y),W,H)},x);
 if(!line)return a;const b=mk(w,h),y=b.getContext('2d');for(const[i,j]of[[1,0],[-1,0],[0,1],[0,-1]])y.drawImage(a,i,j);
 y.globalCompositeOperation='source-in';y.fillStyle=line;y.fillRect(0,0,w,h);y.globalCompositeOperation='source-over';y.drawImage(a,0,0);return b}
let sd=7;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
const grid=Array.from({length:4096},rnd),hsh=(x,y)=>grid[((x&63)<<6)|(y&63)];
const noise=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),u=x-i,v=y-j,s=t=>t*t*(3-2*t),a=hsh(i,j),b=hsh(i+1,j),c=hsh(i,j+1),d=hsh(i+1,j+1);return a+(b-a)*s(u)+(c-a)*s(v)+(a-b-c+d)*s(u)*s(v)};
const pondD=(x,y)=>{const r=34,a=Math.abs(x-PC[0])-PW[0]+r,b=Math.abs(y-PC[1])-PW[1]+r;return Math.hypot(Math.max(a,0),Math.max(b,0))+Math.min(Math.max(a,b),0)-r};
const canalX=y=>624+9*Math.sin(y/46);
const seg=(x,y,a,b,c,d)=>{const t=cl(((x-a)*(c-a)+(y-b)*(d-b))/((c-a)**2+(d-b)**2),0,1);return Math.hypot(x-a-t*(c-a),y-b-t*(d-b))};
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const ground=mk(MW,MH),mask=mk(MW,MH),depth=mk(MW,MH);
{
 const G=['#5d9c3e','#69aa44','#76b84a','#86c553'].map(hex),D=['#b98650','#c99860','#d8ab70'].map(hex),M=['#7d5a3c','#93693f'].map(hex),C=['#2f8089','#378f95','#43a0a2'].map(hex),RD=['#77736c','#858179'].map(hex),SO=['#6b4630','#7d5539'].map(hex);
 const g=ground.getContext('2d'),im=g.createImageData(MW,MH),mm=mask.getContext('2d'),mi=mm.createImageData(MW,MH),dd=depth.getContext('2d'),di=dd.createImageData(MW,MH);
 for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){
  const k=(y*MW+x)*4,n=noise(x/19,y/19)*.7+noise(x/6,y/6)*.3,j=hsh(x*7+y*3,y*5+x),e=(noise(x/5,y/5)-.5)*6,q=n+(j-.5)*.16;
  let c=G[q<.33?0:q<.52?1:q<.76?2:3];
  const pa=Math.min(seg(x,y,108,130,108,410),seg(x,y,108,158,488,152),seg(x,y,488,124,488,160),seg(x,y,108,268,200,268),seg(x,y,520,262,585,262),seg(x,y,176,122,176,156))-7+e;
  const p=pondD(x,y)+e*.35;
  if(pa<0)c=D[q<.4?0:q<.68?1:2];else if(pa<1.6)c=hex('#4c8436');
  if(p<22+e&&p>=0){c=D[q<.4?0:q<.68?1:2];if(p>19+e)c=hex('#a8794a');if(p<5)c=M[q<.5?0:1]}
  if(y>404&&y<446){c=RD[q<.5?0:1];if(y<407||y>443)c=hex('#a59a86');if(y==424&&x%28<15)c=hex('#e8d9a6')}
  if(x>26&&x<86&&y>176&&y<246)c=SO[(y%12)<6?1:0];
  const w=x-canalX(y)+e*.4;if(w>-9)c=M[q<.5?0:1];if(w>0)c=C[q<.38?0:q<.7?1:2];if(w>0&&w<2)c=hex('#bfe3d6');
  im.data.set([...c,255],k);
  if(p<0){mi.data[k+3]=255;const a=p>-3?-1:p>-11?0:p>-24?26:p>-44?44:58;if(a<0)di.data.set([235,255,240,120],k);else di.data.set([6,30,50,a+(hsh(x>>1,y>>1)>.7?6:0)],k)}
 }
 g.putImageData(im,0,0);mm.putImageData(mi,0,0);dd.putImageData(di,0,0);
 const P=(c,x,y,w=1,h=1)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
 for(let i=0;i<900;i++){const x=rnd()*MW|0,y=rnd()*MH|0,k=(y*MW+x)*4,a=im.data;if(a[k+1]<150||a[k]>150)continue;
  const r=rnd();if(r<.78){P('#4f8d38',x,y,1,3);P('#4f8d38',x+2,y+1,1,2);P('#9bd364',x+1,y,1,2)}else if(r<.94){const c=['#fff3d6','#f7d14c','#e8736a','#b58be0'][rnd()*4|0];P(c,x,y-1);P(c,x-1,y);P(c,x+1,y);P(c,x,y+1);P('#f2a13a',x,y)}else{P('#8a8f8d',x,y,4,2);P('#c3c7bf',x,y-1,3,1)}}
 for(let y=181;y<244;y+=12)for(let x=32;x<84;x+=10){P('#2f7a35',x-2,y,6,3);P('#5fbf4c',x-1,y-2,4,3);P('#a7e06a',x,y-2,1,1);if((x+y)%3==0){P('#d93d33',x+2,y,2,2)}}
}
function person(o,dir,f){return spr(18,27,p=>{
 const s=f==1?1:f==3?-1:0,b=f%2;
 p(o.pants,6,19,3,4-(s>0));p(o.pants,10,19,3,4-(s<0));p('#3b3a4a',6,23-(s>0),3,2);p('#3b3a4a',10,23-(s<0),3,2);
 p(o.shirt,5,13+b*0,9,7);p(o.sh2,5,18,9,1);p(o.shirt,4,13,1,1);p(o.shirt,14,13,1,1);
 p(o.tay||o.shirt,3,14-s*(dir!=3),2,4);p(o.tay||o.shirt,14,14+s,2,4);p(o.skin,3,18-s,2,2);p(o.skin,14,18+s,2,2);
 p(o.skin,6,6,7,7);
 if(dir==0){p('#2b1a1c',7,9,1,2);p('#2b1a1c',11,9,1,2);p('#e08a72',6,11);p('#e08a72',12,11);if(o.rau)p(o.hair,8,11,3,1);p(o.scarf,6,13,7,1);p(o.scarf,8,14,1,2)}
 if(dir==1||dir==2){const m=dir==1;p('#2b1a1c',m?7:11,9,1,2);p(o.hair,m?11:6,6,2,6);p(o.scarf,6,13,7,1)}
 if(dir==3){p(o.hair,6,6,7,6);p(o.scarf,6,13,7,1)}
 if(o.hat){p('#f6e3a8',8,1,3,1);p('#f0d48a',7,2,5,1);p('#f6e3a8',6,3,7,1);p('#e9c876',4,4,11,1);p('#f0d48a',3,5,13,1);p('#c79c52',2,6,15,1);p('#fff3c9',8,2,1,3)}
 else if(o.mu){p(o.hair,5,6,1,2);p(o.hair,13,6,1,2);p(o.mu,6,2,7,2);p(o.mu,5,3,9,3);p('#ffffff55',7,2,3,1);p('#fff0cc',8,3,3,2);p(o.mu2,dir==1?2:dir==2?10:5,6,dir==3?0:dir?7:9,1)} // mũ lưỡi trai
 else{p(o.hair,5,3,9,4);p(o.hair,6,2,7,1);p(o.hair,5,6,1,o.long?7:2);p(o.hair,13,6,1,o.long?7:2)}
})}
const ME={hat:1,hair:'#2b1a1c',skin:'#eab48a',shirt:'#8a4f9e',sh2:'#6c3b80',pants:'#3a4a78',scarf:'#f4f0e6'},BA={hair:'#30201f',long:1,skin:'#f0c09a',shirt:'#e0637a',sh2:'#b8455d',pants:'#4a3558',scarf:'#ffe08a'},SAU={hair:'#7c7f86',skin:'#c98d62',shirt:'#3e8e5a',sh2:'#2d6d43',pants:'#57504a',scarf:'#d8402f'},TU={mu:'#2f6fb0',mu2:'#1f4f8a',rau:1,hair:'#2b1a1c',skin:'#b97a4e',shirt:'#f4f0e6',sh2:'#cfc6b0',tay:'#b97a4e',pants:'#6b7a3c',scarf:'#b97a4e'};
const meS=[0,1,2,3].map(d=>[0,1,2,3].map(f=>person(ME,d,f))),baS=person(BA,0,0),sauS=person(SAU,0,0),tuS=person(TU,0,0);
const nguoiS=new Set([baS,sauS,tuS]); // người đứng một chỗ, nhún nhẹ
const house=spr(108,96,p=>{
 p('#f3dfae',8,46,92,44);p('#dcc186',8,84,92,6);p('#5fa8a6',8,72,92,12);p('#4b8f8f',8,72,92,1);
 for(let i=0;i<9;i++){const y=6+i*5,w=60+i*6;for(let x=0;x<w;x+=6){p((x/6+i)%2?'#c9553b':'#d9674a',54-w/2+x,y,6,5);p('#a03c2a',54-w/2+x,y+4,6,1);p('#eb8a68',54-w/2+x+1,y,2,1)}}
 p('#5b7079',79,9,6,13);p('#8fa3ac',80,9,2,13);p('#3b4a52',77,7,10,3);p('#7e95a0',78,7,8,1);
 p('#8a3324',0,50,108,2);p('#00000022',8,52,92,4);
 p('#7a4a2b',45,60,18,30);p('#9a6238',47,62,6,28);p('#9a6238',55,62,6,28);p('#f0b02e',53,76,2,2);
 for(const x of[16,74]){p('#7a4a2b',x,58,20,16);p('#9fe0e6',x+2,60,16,12);p('#d8f6f2',x+3,61,5,3);p('#7a4a2b',x+9,60,2,12);p('#2f7a35',x,74,20,3);p('#e8736a',x+3,73,2,2);p('#f7d14c',x+12,73,2,2)}
 p('#b0653a',90,78,14,12);p('#cf8450',92,78,4,11);p('#8f4d2a',90,77,14,2);
});
const shop=spr(108,92,p=>{
 p('#9ccad0',8,36,92,50);for(let x=8;x<100;x+=6)p('#86b8c0',x,36,1,50);p('#5e7f88',8,80,92,6);
 p('#7e95a0',2,12,104,18);for(let x=2;x<106;x+=4)p('#a3b9c1',x,12,2,18);p('#5b7079',2,29,104,2);
 p('#c93a2b',24,2,60,15);p('#fff0cc',26,4,56,11);
 p('#e88a6a',44,7,12,4);p('#e88a6a',55,8,5,5);p('#c9553b',46,8,1,3);p('#c9553b',50,8,1,3);p('#2b1a1c',43,7,1,1);p('#c9553b',36,5,8,1);p('#e88a6a',58,12,5,1);
 for(let x=6;x<102;x+=8)for(let i=0;i<9;i++)p((x-6)/8%2?'#fff0cc':'#1f7a8c',x,34+i,8,1);for(let x=6;x<102;x+=8)p((x-6)/8%2?'#fff0cc':'#1f7a8c',x+1,43,6,2);
 p('#33424c',46,50,20,36);p('#1f2a33',48,52,16,34);p('#7a4a2b',12,62,28,24);p('#9a6238',12,62,28,3);
 for(const[x,y]of[[14,50],[25,50],[19,41]]){p('#f3e6c4',x,y,10,12);p('#c93a2b',x+2,y+4,6,3);p('#d6c296',x,y+10,10,2)}
 for(const[x,c]of[[72,'#f0b02e'],[80,'#3f9b4f'],[88,'#c93a2b']]){p(c,x,74,7,12);p('#ffffff66',x+1,75,1,9)}
});
// chòi canh ao của anh Tư: mái lá, sàn trên cọc, võng, đèn bão
const choi=spr(62,64,p=>{
 for(const x of[8,29,50]){p('#6e4a30',x,24,4,38);p('#a3754a',x,24,1,38)}p('#4a2f22',9,58,44,2);
 p('#7a5636',8,28,46,16);for(let x=8;x<54;x+=4)p('#8b6540',x,28,1,16);p('#5a3d26',8,28,46,3);
 p('#c08a55',4,44,54,5);p('#d9a76e',4,44,54,1);p('#8b5a38',4,48,54,2);for(let x=9;x<58;x+=8)p('#8b5a38',x,45,1,3);
 for(let i=0;i<14;i++)p('#d8402f',18+i,36+Math.round(Math.sin(i/13*Math.PI)*4),1,3);p('#e9e0c4',11,33,1,1);for(let i=0;i<7;i++){p('#e9e0c4',12+i,33+(i>>1));p('#e9e0c4',38-i,33+(i>>1))} // võng
 for(let i=0;i<9;i++){const y=6+i*2.4,w=26+i*4;p(i%2?'#b58f4e':'#c9a45e',31-w/2,y,w,3);for(let x=0;x<w;x+=5)p('#94713a',31-w/2+x+(i%2)*2,y+1,1,2)}for(let x=2;x<60;x+=3)p('#a07c40',x,27,2,2+x%2*2);p('#7a5a2c',18,5,26,2);
 p('#3b3a4a',46,30,4,1);p('#f7d14c',47,32,2,3);p('#5b7079',46,31,4,5);p('#ffe08a',47,32,2,3);
 for(let y=48;y<62;y+=4)p('#a3754a',22,y,8,2);p('#8b5a38',21,48,1,14);p('#8b5a38',30,48,1,14)}); // thang
const truck=spr(92,54,p=>{
 p('#a9714a',4,14,54,26);p('#8b5a38',4,14,54,3);for(let y=20;y<38;y+=6)p('#8b5a38',4,y,54,1);for(let x=4;x<58;x+=13)p('#6f452a',x,12,2,28);
 for(const x of[8,24,40]){p('#e9f2f0',x,5,14,10);p('#5fb1c4',x,5,14,3)}
 p('#1f7a8c',58,10,26,30);p('#2f95a5',58,10,26,4);p('#c9f0f0',68,15,14,11);p('#ffffff',70,16,3,8);p('#c93a2b',58,32,30,8);p('#ffe08a',85,33,3,4);
 p('#3b3a4a',4,40,84,3);for(const x of[12,64]){p('#23232d',x,38,14,14);p('#8d929c',x+4,42,6,6)}
});
const palm=(h,k)=>spr(64,h+34,(p,x)=>{
 const cx=t=>32+k*8*t*t;for(let i=0;i<=h;i++){const t=i/h,X=cx(t),Y=h+31-i;p(i%5<1?'#6e4a30':'#a3754a',X-2,Y,5,1);p('#c4935e',X-1,Y,1,1)}
 const X=cx(1),Y=31;for(const[a,l]of[[-2.9,27],[-2.3,25],[-1.75,20],[-1.2,22],[-.7,26],[-.1,26],[.35,18],[2.8,19]])for(let i=0;i<l;i++){const t=i/l,px=X+Math.cos(a)*i,py=Y+Math.sin(a)*i*.75+t*t*17,L=Math.round(6*Math.sin(Math.PI*(t*.85+.1)));p('#2f7a35',px,py,2,L+1);p(a<-1?'#64b54a':'#4a9a40',px,py-1,2,2+(L>>1))}
 for(const[a,b]of[[-4,1],[2,2],[-1,4]]){p('#8a5a2e',X+a,Y+b,4,4);p('#b98650',X+a+1,Y+b,1,1)}
},'#1f4a2a');
const palms=[palm(40,1),palm(48,-1),palm(34,-1)];
const nipa=spr(44,40,p=>{for(const[a,l]of[[-2.6,20],[-2.2,26],[-1.8,30],[-1.35,30],[-.95,26],[-.55,20]])for(let i=0;i<l;i++){const t=i/l,x=22+Math.cos(a)*i*.9,y=38+Math.sin(a)*i+t*t*8;p('#2c6e3a',x-2,y,5,2);p(a>-1.6?'#6cbd50':'#4a9a45',x-1,y-1,3,1)}},'#1c4430');
const banana=spr(36,46,p=>{p('#8fae58',16,18,5,27);p('#6d8c40',19,18,2,27);for(const[a,l]of[[-2.9,15],[-2.2,17],[-1.57,16],[-.9,17],[-.2,15]])for(let i=0;i<l;i++){const t=i/l,x=18+Math.cos(a)*i,y=20+Math.sin(a)*i+t*t*9;p('#3c8f3a',x-2,y-2,5,5);p('#8ad15a',x,y-1,2,1)}p('#f0c93a',22,22,3,6)},'#1f4a2a');
const boat=spr(26,74,p=>{for(let y=2;y<72;y++){const w=y<16?4+y*.9:y>62?22-(y-62)*.8:20;p('#1f7a8c',13-w/2,y,w|0,1);if(w>10)p('#c99860',13-w/2+3,y,(w-6)|0,1)}for(let y=22;y<62;y+=10)p('#8b5a38',5,y,16,3);p('#c93a2b',10,3,6,7);p('#fff',11,7,2,2);p('#fff',14,7,1,2)});
const cab=spr(20,30,p=>{p('#6b4630',8,18,4,11);p('#8fa3ac',2,3,16,17);p('#b7c8cd',3,4,14,2);p('#5b7079',2,18,16,2);p('#f0b02e',8,8,4,6);p('#2b1a1c',9,9,2,2);p('#2b1a1c',9,11,1,2);p('#c93a2b',14,8,2,2)});
const pump=spr(34,24,p=>{p('#5b7079',4,18,26,4);p('#c93a2b',6,7,14,11);p('#e4604c',7,8,12,3);p('#3b3a4a',20,9,8,9);p('#8fa3ac',22,11,4,5);p('#1f7a8c',0,13,6,4);p('#1f7a8c',28,12,6,4)});
const board=spr(28,30,p=>{p('#6b4630',4,14,3,15);p('#6b4630',21,14,3,15);p('#9a6238',1,2,26,17);p('#fff0cc',4,5,9,11);p('#cfe8ea',15,5,8,6);p('#c93a2b',6,7,5,1);p('#7a6a55',6,10,5,1);p('#7a6a55',6,12,4,1);p('#f7d14c',18,7,3,3)});
const fanS=[0,1].map(f=>spr(38,20,p=>{p('#1b5fa8',2,7,34,3);p('#2f7fd0',2,7,34,1);p('#1b5fa8',2,14,34,3);p('#c7ced2',4,10,30,2);p('#3b3a4a',16,5,7,7);p('#6c7684',17,6,3,3);for(const x of[7,28])for(let i=0;i<3;i++)p(i%2==f?'#fff':'#e8c23a',x-1,3+i*5,6,4)}));
const chick=[0,1].map(f=>spr(12,12,p=>{p('#fff',3,4,6,4);p('#fff',8,2,2,4);p('#d93d33',8,1,2,1);p('#f0b02e',10,3,1,1);p('#e8d9c0',2,3,2,3);p('#f0b02e',f?4:5,8,1,2);p('#f0b02e',f?7:6,8,1,2)}));
const heron=[0,1].map(f=>spr(24,20,p=>{if(f){p('#fff',9,9,8,3);p('#fff',4,5,7,3);p('#e6eef0',13,4,7,3);p('#fff',17,8,4,2);p('#f0b02e',21,8,3,1);p('#3b3a4a',5,11,5,1)}else{p('#fff',8,8,7,5);p('#e6eef0',6,9,3,3);p('#fff',14,3,2,7);p('#fff',14,2,3,2);p('#f0b02e',17,3,4,1);p('#3b3a4a',10,13,1,6);p('#3b3a4a',12,13,1,6)}}));
const icons={an:spr(18,18,p=>{p('#f3e6c4',3,4,12,12);p('#d6c296',3,13,12,3);p('#c93a2b',5,7,8,4);p('#a9835a',5,2,8,3)}),voi:spr(18,18,p=>{p('#cfd8da',3,5,12,11);p('#fff',4,6,10,4);p('#9fb0b5',3,13,12,3);p('#fff',6,3,6,3)}),vs:spr(18,18,p=>{p('#fff',6,1,6,3);p('#3f9b4f',4,4,10,12);p('#7fd070',5,5,2,9);p('#fff0cc',7,8,6,4)}),oxy:spr(18,18,p=>{for(const[x,y]of[[2,9],[9,10],[6,3]]){p('#58b6d8',x,y,7,6);p('#d8f6ff',x+1,y+1,3,2)}}),chai:spr(18,18,p=>{for(let i=0;i<13;i+=3){p('#e9e0c4',9-i/2,3+i,i+1,1)}for(let i=0;i<13;i++){p('#e9e0c4',9-i/2,3+i);p('#e9e0c4',9+i/2,3+i);p('#e9e0c4',9,3+i)}p('#8a5a2e',8,1,3,3)})};
const TOOLS=[['an','Thức ăn'],['voi','Vôi'],['vs','Vi sinh'],['oxy','Oxy viên'],['chai','Chài kiểm tra']];
const HELP={an:'cho tôm ăn',voi:'nâng pH, dùng sau mưa',vs:'giảm khí độc, đáy dơ, trị phân trắng',oxy:'cấp cứu khi tôm nổi đầu',chai:'xem size và ước số tôm còn lại'};
const FANP=[[290,222],[420,222],[290,322],[420,322],[355,205],[355,338]];
const props=[ // [ảnh, x giữa, y chân, bán kính va chạm x, sâu]
 [house,108,130,46,34],[shop,488,126,46,34],[cab,182,176,8,6],[pump,592,262,15,8],[board,206,124,12,5],[truck,92,440,42,16],
 [palms[0],22,118,3,3],[palms[1],192,84,3,3],[palms[2],250,120,3,3],[palms[1],330,96,3,3],[palms[0],400,112,3,3],[palms[2],586,140,3,3],[palms[1],572,390,3,3],[palms[0],24,330,3,3],[palms[2],250,396,3,3],[palms[1],420,474,3,3],[palms[0],300,470,3,3],[palms[2],540,472,3,3],[palms[1],40,470,3,3],
 [banana,30,160,3,3],[banana,54,158,3,3],[banana,574,196,3,3],[banana,62,300,3,3],
 [nipa,622,70,12,4],[nipa,616,180,12,4],[nipa,624,330,12,4],[nipa,612,420,12,4],[nipa,690,120,0,0],[nipa,688,250,0,0],[nipa,694,380,0,0],[nipa,686,460,0,0],
 [baS,522,136,5,4],[sauS,158,412,5,4],
 [choi,574,334,27,14],[tuS,536,338,5,4]];
const box=props.filter(p=>p[3]).map(p=>[p[1]-p[3],p[2]-p[4],p[3]*2,p[4]]);
const solid=(x,y)=>{if(x<8||y<76||x>canalX(y)-10||y>MH-6)return 1;const inP=x>PIER[0]-4&&x<PIER[0]+PIER[2]-3&&y>PIER[1]+2&&y<PIER[1]+PIER[3];if(pondD(x,y)<4&&!inP)return 1;return box.some(b=>x>b[0]-4&&x<b[0]+b[2]+4&&y>b[1]&&y<b[1]+b[3]+3)};

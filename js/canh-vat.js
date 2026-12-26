/* ================= CẢNH VẬT TRANG TRÍ: không có va chạm, không đụng tới props (chỉ để nhìn) ================= */
// bụi cỏ, 3 kiểu
const buiCo=[[[-1.05,7],[-.55,9],[-.1,11],[.4,9],[.95,7]],[[-.8,6],[-.2,8],[.35,7],[.9,5]],[[-1.2,8],[-.75,10],[-.35,12],[.05,13],[.45,11],[.85,10],[1.25,7]]].map((B,k)=>spr(24,17,p=>{for(const[a,l]of B)for(let i=0;i<l;i++){const t=i/l,x=11+a*2+Math.sin(a)*i+a*t*t*2,y=15-Math.cos(a*.8)*i;p(t<.35?'#3f7d35':t<.75?'#57a040':'#9bd364',x,y,t<.55?2:1,1)}if(k==2){p('#f7d14c',7,4,2,2);p('#fff3d6',15,6,2,2)}},'#2f6a34'));
// lau sậy
const lau=[0,1].map(k=>spr(30,46,p=>{for(const[a,l]of k?[[-.32,26],[-.12,36],[.1,31],[.3,24]]:[[-.4,22],[-.2,33],[.02,39],[.22,30],[.42,21]])for(let i=0;i<l;i++){const t=i/l,x=14+a*8+Math.sin(a)*i*.9+a*t*t*4,y=44-i;p(t<.5?'#4f8d38':'#86a84a',x,y);if(i%8==4&&t<.75){const s=i%16==4?1:-1;for(let j=1;j<6;j++)p(j>3?'#9bd364':'#5da040',x+s*j,y-j*.6+(j>3?j-3:0))}if(t>.74){p('#e3cf9c',x-1,y,3,1);if(i%2)p('#c2a56c',x+1,y)}}},'#2b5a34'));
const rao=w=>spr(w,20,p=>{for(const y of[6,12]){p('#a3754a',1,y,w-2,2);p('#c4935e',1,y,w-2,1)}for(let x=2;x<w-3;x+=14){p('#8b5a38',x,3,4,16);p('#c08a55',x,3,2,16);p('#d9a76e',x,2,4,1)}});
const baoCam=spr(32,24,p=>{for(const[x,y]of[[2,13],[16,13],[9,4]]){p('#f3e6c4',x,y,13,9);p('#d6c296',x,y+7,13,2);p('#fff6dc',x+1,y,10,1);p('#c93a2b',x+4,y+2,6,4);p('#fff0cc',x+5,y+3,4,1);p('#b89a62',x,y+3,1,3)}});
const phuy=c=>spr(16,22,p=>{p(c[0],2,4,12,16);p(c[1],3,4,3,16);p(c[2],11,4,3,16);p(c[2],2,9,12,1);p(c[2],2,14,12,1);p(c[1],3,2,10,3);p('#2b3a44',5,3,4,1)});
const phuyXanh=phuy(['#2f7fd0','#6fb0ea','#1b5fa8']),phuyDo=phuy(['#c93a2b','#ea7a5e','#8f2a20']);
const xeMay=spr(38,27,p=>{
 for(const x of[3,25]){p('#23232d',x+2,15,6,1);p('#23232d',x+1,16,8,8);p('#23232d',x,17,10,6);p('#23232d',x+2,24,6,1);p('#9aa2ab',x+3,18,4,4);p('#5a616b',x+4,19,2,2)}
 p('#8d929c',12,20,11,2);p('#5a616b',14,17,8,4);p('#aeb5bd',4,21,9,1); // máy, pô
 p('#c93a2b',7,12,9,5);p('#e4604c',8,12,7,1);p('#c93a2b',20,11,4,8);p('#e4604c',21,11,1,8);p('#c93a2b',15,16,6,2);p('#c93a2b',24,14,8,2);
 p('#2b2b36',6,9,13,3);p('#4a4a58',7,9,11,1);p('#8d929c',26,8,2,9);p('#fff0cc',23,6,5,6);p('#ffe08a',27,8,2,3);p('#3b3a4a',20,4,7,2);p('#9aa2ab',22,1,1,4);p('#9aa2ab',21,1,3,2);p('#d93d33',4,12,3,2)});
// dây phơi: áo bà ba, khăn rằn, quần
const dayPhoi=[0,1].map(f=>spr(58,38,p=>{for(const x of[2,53]){p('#a3754a',x,4,3,33);p('#c4935e',x,4,1,33)}for(let i=5;i<53;i++)p('#efe6cc',i,6+Math.round(Math.sin((i-5)/48*Math.PI)*2));
 const s=f;p('#8a4f9e',9,9,10,12);p('#a66bb8',10,9,3,11);p('#8a4f9e',6,9,3,6);p('#8a4f9e',19,9,3,6);p('#6c3b80',9+s,20,10,2);p('#f4f0e6',14,10,1,8);
 for(let i=0;i<7;i++)for(let j=0;j<15;j++)p((i+j)%4<2?'#f4f0e6':(i-j+32)%4<2?'#d8402f':'#3b3a4a',26+i+(j>10?s:0),9+j);
 p('#3a4a78',38,9,11,4);p('#3a4a78',38,13,5,13);p('#3a4a78',44,13,5,13);p('#566aa0',39,9,1,15);p('#3a4a78',38+s,25,5,2);p('#3a4a78',44+s,25,5,2)}));
const lucBinh=[0,1,2].map(k=>spr([24,18,30][k],[18,15,20][k],p=>{const w=[24,18,30][k],h=[18,15,20][k];for(let i=0;i<[13,8,20][k];i++){const a=i*2.4,r=Math.sqrt((i+.5)/[13,8,20][k]),x=w/2+Math.cos(a)*r*(w/2-5)-2,y=h*.6+Math.sin(a)*r*(h/2-5)-2;p('#2f7a35',x,y,5,4);p('#5fae48',x+1,y,3,2);p('#a7e06a',x+1,y,1,1)}
 for(const[x,y]of[[[8,3],[15,6]],[[8,3]],[[7,4],[15,2],[22,6]]][k]){p('#8f6cc9',x,y,3,4);p('#c5a6f0',x,y,2,2);p('#f7d14c',x+1,y+1)}},'#1c4430'));

/* --- chỗ đặt --- */
// [ảnh hoặc mảng khung, x giữa, y chân]; chỉ đặt sát tường, ngoài mép đi được, hoặc vật mảnh
const vatThem=[[phuyXanh,62,132],[baoCam,83,132],[xeMay,453,133],[phuyDo,539,127],[dayPhoi,361,104]];
for(const[y,k]of[[18,0],[42,1],[100,0],[116,1],[148,0],[206,0],[226,1],[302,1],[356,0],[374,1],[456,1],[472,0]])vatThem.push([lau[k],canalX(y)+(k?3:-5),y]);
// hàng rào in luôn vào nền: nằm sau vạch y = 76 nên không ai đi tới được
{const c=ground.getContext('2d');for(const[x,w]of[[2,46],[166,270],[540,74]]){const r=rao(w);c.drawImage(r,x,55);bongVat.push([r,x+w/2,74,1,0])}}
for(const[s,x,y]of vatThem)bongVat.push([Array.isArray(s)?s[0]:s,x,y,1,0]);
// bụi cỏ rải trên nền cỏ, tránh lối đi, ao, đường, luống rau
const CO=[];{const d=ground.getContext('2d').getImageData(0,0,MW,MH).data,xanh=(x,y)=>{if(x<0||y<0||x>=MW||y>=MH)return 0;const k=(y*MW+x)*4;return d[k+1]>140&&d[k]<150&&d[k+2]<100};
 for(let i=0;i<1500&&CO.length<150;i++){const x=6+rnd()*(MW-12)|0,y=14+rnd()*(MH-16)|0;if(![[-8,0],[8,0],[0,-6],[0,4],[-5,3],[5,3],[0,0]].every(([a,b])=>xanh(x+a,y+b)))continue;if(pondD(x,y)<26||x>18&&x<94&&y>168&&y<256)continue;if(noise(x/40,y/40)<.42&&y>76)continue;if(CO.some(c=>Math.hypot(c[1]-x,(c[2]-y)*1.6)<13))continue;const r=rnd();CO.push([r<.45?1:r<.8||y>76?0:2,x,y])}
 CO.sort((a,b)=>a[2]-b[2])}
function veCo(cx,cy,wx){for(const[k,x,y]of CO)if(x>cx-14&&x<cx+VW+14&&y>cy&&y<cy+VH+18){const s=anhGio(buiCo[k],x,y,wx);g.drawImage(s,x-(s.width>>1),y-15)}}
// lục bình: mấy dề trôi theo nước ở nửa kênh ngoài, vài dề tấp bờ
function veLucBinh(){const t=tr();for(let i=0;i<7;i++){const y=(hsh(i,91)*60+i*75+t*5)%(MH+40)-20,x=canalX(y)+54+hsh(i,95)*18+Math.sin(t*.5+i)*1.5,s=lucBinh[i%3];g.fillStyle='rgba(8,34,52,.28)';g.fillRect((x-s.width/2|0)+2,(y|0)+s.height/2-2|0,s.width-3,4);g.drawImage(s,x-s.width/2|0,y-s.height/2|0)}
 for(const[y,k]of[[128,1],[318,2],[338,0],[182,0]]){const s=lucBinh[k];g.drawImage(s,canalX(y)+12-s.width/2+6|0,y-s.height/2+Math.sin(t*.9+y)*.8|0)}}

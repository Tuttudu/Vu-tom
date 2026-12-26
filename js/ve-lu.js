/* ================= HÌNH LÚ, CỌC, ĐỘNG TÁC KÉO LÚ (chỉ để nhìn) ================= */
// sáu cọc dọc mép kênh. [x, y] là chân cọc dưới nước
const COC=[112,158,212,296,366,456].map(y=>[Math.round(canalX(y))+7,y]);
const VAI_COC=['#d8402f','#f0b02e','#5fb1c4','#7fc05a','#e88ac0','#fff0cc'];
const SO_NHO=['010110010010111','110001010100111','110001010001110','101101111001001','111100110001110','011100111101111']; // số 1 tới 6, mỗi số 3x5
const coc=VAI_COC.map((m,k)=>spr(17,36,p=>{
 p('#6e4a30',7,4,3,31);p('#a3754a',7,4,2,31);p('#c4935e',7,4,1,31);p('#4f7f6a',7,31,3,4); // thân cọc, rong bám ở chân
 p('#9a6238',2,9,13,9);p('#fff0cc',3,10,11,7);[...SO_NHO[k]].forEach((c,i)=>{if(c=='1')p('#3a2217',7+i%3,11+(i/3|0))});
 p(m,10,1,6,4);p(m,14,5,2,1);p('#ffffff66',10,1,5,1);p('#d8ceb0',6,20,5,2)})); // mảnh vải, dây cột
const luHinh=spr(34,14,p=>{for(let x=3;x<31;x++)for(let y=3;y<11;y++)if((x+y)%3)p('#7fa08a',x,y);p('#cfe0c8',3,3,28,1);for(let x=3;x<32;x+=7){p('#e9d9a6',x,2,2,10);p('#b08b50',x+1,3,1,9)}});
// món hiếm, 28 x 22, dùng ở màn khoe và bộ sưu tập
const tronP=(p,c,x,y,a,b)=>{for(let j=-b;j<=b;j++){const w=Math.round(a*Math.sqrt(1-(j/(b+.5))**2));if(w>0)p(c,x-w,y+j,w*2+1,1)}};
const hinhHiem=Object.fromEntries(Object.entries({
 gach:p=>{for(const s of[-1,1]){for(let i=0;i<3;i++)p('#b8431f',14+s*(9+i)-(s<0?3:0),13+i*2,4,1);p('#d4562a',s<0?4:20,7,4,3);tronP(p,'#e4683a',s<0?5:22,5,3,2);p('#ffd9a0',s<0?4:21,3,2,1);p('#2b1a1c',s<0?5:22,2,1,2)}tronP(p,'#d4562a',14,13,8,5);tronP(p,'#e98048',14,11,6,2);for(const x of[10,14,18])p('#ffb347',x-1,14,2,2);p('#2b1a1c',11,7,1,2);p('#2b1a1c',17,7,1,2)},
 tomx:p=>{for(const[x,y,w,h]of[[9,9,4,6],[13,9,3,6],[16,10,3,5],[19,12,3,4],[21,14,3,3]]){p('#4a8fc4',x,y,w,h);p('#8fc8ea',x,y,w-1,1);p('#2f6296',x+w-1,y,1,h)}for(const[x,y,w,h]of[[22,17,2,2],[20,18,2,3],[24,17,3,2],[23,19,3,2]])p('#e07a4a',x,y,w,h); // mình khoanh, đuôi quạt
  p('#4a8fc4',4,9,5,5);p('#8fc8ea',4,9,5,1);p('#2f6296',1,8,4,1);p('#2b1a1c',5,10,1,2);for(let k=0;k<5;k++)p('#e07a4a',7+k*3,16+(k>3?1:0),1,2);
  for(const[a,b]of[[[7,14],[4,16]],[[4,16],[2,19]],[[7,8],[10,5]],[[10,5],[15,3]]])for(let k=0;k<=8;k++)p('#1f4f8a',a[0]+(b[0]-a[0])*k/8,a[1]+(b[1]-a[1])*k/8,1,2);p('#2f6fb0',15,1,7,2);p('#2f6fb0',15,4,6,1);p('#2f6fb0',1,19,7,1);p('#2f6fb0',1,17,2,3)},
 chem:p=>{tronP(p,'#8fa8b0',12,11,10,5);tronP(p,'#c3d3d6',12,13,9,3);p('#dfeaea',6,15,12,1);for(let i=0;i<5;i++)p('#7e959e',22+i,11-i-1,1,3+i*2);p('#5b7480',8,4,9,3);p('#7e959e',10,17,4,2);p('#fff',5,9,3,3);p('#2b1a1c',6,10,1,1);p('#5b7480',3,13,3,1);p('#f0b02e',14,17,3,1);for(let i=0;i<4;i++)p('#a9bcc2',10+i*3,10,1,3)},
 xu:p=>{tronP(p,'#5f8f6a',14,11,8,8);tronP(p,'#8aa85a',14,11,7,7);tronP(p,'#6f9a5e',14,11,5,5);p('#2b1a1c',12,9,5,5);for(const[x,y]of[[13,4],[13,16],[7,10],[19,10]]){p('#c9b45a',x,y,3,1);p('#c9b45a',x+1,y-1,1,3)}p('#d6e0a0',9,5,3,1)},
 chai:p=>{p('#4a8f6a',3,8,16,9);p('#6fb58a',3,8,16,2);p('#4a8f6a',19,10,5,5);p('#a5542a',24,10,3,5);p('#fff0cc',6,10,10,5);p('#d6c296',6,14,10,1);p('#c93a2b',10,10,2,5);p('#d8f6e4',5,8,5,1)},
 tuong:p=>{p('#8a5a2e',6,9,16,7);p('#a9713c',6,9,16,2);for(const x of[7,11,17,20])p('#6e4522',x,15,2,5);p('#8a5a2e',1,9,6,5);p('#a9713c',1,9,6,1);p('#d9b27a',1,5,2,3);p('#d9b27a',2,7,3,1);p('#d9b27a',7,4,2,3);p('#d9b27a',5,7,3,1);p('#2b1a1c',2,11,1,1);p('#6e4522',22,10,1,6);p('#4a2f18',13,12,1,3);p('#4a2f18',15,12,1,3)},
 lac:p=>{p('#c93a2b',11,1,6,2);p('#c93a2b',10,2,2,3);p('#c93a2b',16,2,2,3);p('#b8862a',11,4,6,2);for(let i=0;i<10;i++)p(i>7?'#a87420':'#e0ac3a',10-i*.45,6+i,8+Math.round(i*.9),1);p('#ffe08a',11,8,2,6);p('#6e4a1a',12,17,4,3);p('#a87420',7,12,14,1)},
 rua:p=>{for(const[x,y]of[[5,15],[18,15]]){p('#7d9a4a',x,y,4,4)}p('#8fae58',21,10,6,5);p('#8fae58',22,9,4,1);p('#2b1a1c',24,11,1,2);p('#7d9a4a',1,14,3,2);tronP(p,'#6b5a2c',12,11,9,5);tronP(p,'#8f7a3a',12,10,7,3);for(const x of[7,12,17])p('#5a4a22',x,6,1,9);p('#5a4a22',4,11,17,1);p('#c9b878',4,16,16,1)}
}).map(([k,f])=>[k,spr(28,22,f)]));
// người cúi kéo dây, mặt quay ra kênh: 3 tư thế, tay từ thấp lên cao
const meKeo=[[17,20],[15,17],[13,13]].map(([a,b],k)=>spr(30,27,p=>{const o=ME,n=2-k;
 p(o.pants,5,18,4,5);p(o.pants,11,18,3,5);p('#3b3a4a',5,23,4,2);p('#3b3a4a',11,23,4,2);
 p(o.shirt,6+n,12+n,9,7);p(o.sh2,6+n,18,8,1);for(let i=0;i<8;i++){const y=14+n+(b-14-n)*i/7;p(o.shirt,14+n+i,y,2,3)}p(o.skin,22+n,b,2,3);p(o.skin,20+n,b+1,2,2);
 p(o.skin,8+n,6+n,7,6);p('#2b1a1c',13+n,8+n,1,2);p(o.hair,8+n,6+n,2,5);p(o.scarf,8+n,12+n,7,1);
 p('#f6e3a8',10+n,1+n,3,1);p('#f0d48a',9+n,2+n,5,1);p('#f6e3a8',8+n,3+n,7,1);p('#e9c876',6+n,4+n,11,1);p('#c79c52',4+n,5+n,15,1)}));
// lú đang ngâm: chìm mờ dưới nước, phao nổi nhấp nhô
function veLuNgam(){if(!S)return;const t=tr();S.lu.dat.forEach((l,i)=>{if(!l||lam?.i==i&&lam.k=='keo')return;const[x,y]=COC[i],d=Math.round(Math.sin(t*1.7+i*2));
 g.globalAlpha=.5;g.drawImage(luHinh,x+5,y-3);g.globalAlpha=1;g.fillStyle='rgba(255,255,255,.4)';g.fillRect(x+6,y+10+d,30,1);
 g.fillStyle='#e9e0c4';for(let k=0;k<12;k++)g.fillRect(x+2+k,y-13+Math.round(k*.95),1,1);
 g.fillStyle='#2b1a1c';g.fillRect(x+34,y-3+d,6,6);g.fillStyle='#d8402f';g.fillRect(x+35,y-2+d,4,2);g.fillStyle='#fff';g.fillRect(x+35,y+d,4,2)})}
// cọc xếp chung với vật thể theo chiều sâu; cộng 20 để bụi sậy bên cạnh khỏi che số
const vatCoc=()=>COC.map(([x,y],i)=>[y+20,()=>{g.fillStyle='rgba(8,34,52,.3)';g.fillRect(x-5,y,12,2);g.drawImage(coc[i],x-8,y-34);const l=S?.lu.dat[i];if(l)vePhao(x,y-37,l.dem)}]);
// phao treo trên đầu cọc: mỗi đêm ngâm một trái. Xanh 1 đêm, vàng 2, đỏ 3; quá 3 đêm thì đỏ và nhấp nháy; mới đặt là một trái trắng
const phao=['#e8ecec','#4fae54','#f0b02e','#e0402f'].map(m=>spr(10,9,p=>{p(m,2,1,6,7);p(m,1,2,8,5);p('#ffffffaa',3,2,2,2);p('#00000022',2,6,6,2)}));
function vePhao(x,y,dem){const n=cl(dem,1,3),s=phao[Math.min(dem,3)];if(dem>3&&!calm&&Math.sin(T*7)<-.3)return;g.fillStyle='#2b1a1c';g.fillRect(x,y-n*8,1,n*8+4);for(let k=0;k<n;k++)g.drawImage(s,x-5,y-8-k*8)}
// cái lú và sợi dây lúc đang làm: đặt thì từ bờ thả ra, kéo thì từ nước lên bờ
function veLam(){if(!lam)return;const[x,y]=COC[lam.i],f=cl(lam.t/LAM_GIAY,0,1),u=lam.k=='keo'?f:1-f,k=u*u*(3-2*u),tx=Math.round(me.x)+13,X=x+22+(tx+8-x-22)*k,Y=y+4+(me.y-14-y-4)*k-Math.sin(k*Math.PI)*12;
 g.strokeStyle='#e9e0c4';g.lineWidth=1;g.beginPath();g.moveTo(tx-3,me.y-12);g.lineTo(X,Y);g.stroke();g.globalAlpha=k<.12?.5:1;g.drawImage(luHinh,Math.round(X)-17,Math.round(Y)-7);g.globalAlpha=1}
const hinhKeo=()=>meKeo[calm?1:[0,1,2,1][(lam.t*5|0)%4]];

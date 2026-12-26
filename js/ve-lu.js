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

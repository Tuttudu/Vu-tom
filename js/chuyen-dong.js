/* ================= CHUYỂN ĐỘNG: gió, khói bếp, chuồn chuồn (chỉ để nhìn) ================= */
// mỗi cây vẽ sẵn 6 khung nghiêng từ -1 tới 4: ngọn lệch nhiều, gốc đứng yên, tán vỗ theo cột
const GIO=[-1,0,1,2,3,4];
function khungGio(s,k,tan){const H=s.height,W=s.width+12;return GIO.map(b=>{
 const a=mk(W,H),x=a.getContext('2d');for(let j=0;j<H;j++)x.drawImage(s,0,j,s.width,1,6+Math.round(b*k*Math.pow((H-j)/H,1.7)),j,s.width,1);
 if(!tan||!b)return a;
 const c=mk(W,H),y=c.getContext('2d'),m=W/2;for(let i=0;i<W;i++){const d=Math.abs(i-m)/m,o=d<.3?0:Math.round((i<m?-1:1)*b*.75*d);y.drawImage(a,i,0,1,tan,i,o,1,tan);y.drawImage(a,i,tan,1,H-tan,i,tan,1,H-tan)}return c})}
const gioCay=new Map();for(const p of palms)gioCay.set(p,khungGio(p,1.5,50));gioCay.set(nipa,khungGio(nipa,.9,0));gioCay.set(banana,khungGio(banana,.8,26));for(const l of lau)gioCay.set(l,khungGio(l,1.5,0));for(const b of buiCo)gioCay.set(b,khungGio(b,.8,0));
// độ nghiêng của gió tại một chỗ; gió chạy từ trái qua nên cỏ rạp thành làn
function gioTai(x,y,wx){if(calm)return 0;const f=x*.021+y*.012;
 return wx=='bao'?2.2+Math.sin(T*4.6-f*2)*1.3+Math.sin(T*1.3-f)*.7:wx=='mua'?1+Math.sin(T*2.6-f*1.5)*1.2:.25+Math.sin(T*1.15-f*2)*.75+Math.sin(T*.43-f)*.45}
function anhGio(s,x,y,wx){const F=gioCay.get(s);return F?F[cl(Math.round(gioTai(x,y,wx))+1,0,5)]:s}

/* --- khói bếp: đỏ lửa sáng, trưa, chiều --- */
const khoi=[3,4,5,6,8,9].map((r,i)=>anh(r*2+2,r*2+2,(x,y)=>{const d=Math.hypot(x-r-.5,y-r-.5)/r;return d<1?[...(y-x*.4<r*.5?[250,249,240]:[206,208,206]),bac((1-d*.55)*(1-i*.09),x,y,2)]:0}));
const nauBep=h=>Math.max(1-Math.abs(h-6.9)/1.7,1-Math.abs(h-11.4)/1.6,1-Math.abs(h-17.6)/1.9,0);
function veKhoi(h,wx){const m=cl(nauBep(h)*2.2,0,1);if(!m)return;const t=tr(),gio=wx=='bao'?64:wx=='mua'?40:20,n=calm?4:9;
 for(let i=0;i<n;i++){const a=(t*.13+i/n)%1,s=khoi[Math.min(5,a*6|0)],x=136+a*a*gio+a*8+Math.sin(t*.9+i*2)*a*4,y=43-a*(wx=='bao'?30:46);g.globalAlpha=m*(1-a)*.8;g.drawImage(s,Math.round(x-s.width/2),Math.round(y-s.height/2))}g.globalAlpha=1}

/* --- chuồn chuồn: ban ngày, không mưa; đứng cánh một chỗ rồi vụt đi --- */
const CC=[['#d8402f','#f08a6a'],['#2f7fd0','#8fd0f0'],['#e0a020','#f7e08a']].map(([a,b])=>[0,1].map(f=>spr(13,11,p=>{p(a,2,5,6,1);p(b,3,5,1,1);p(a,8,4,2,3);p('#2b1a1c',10,4,1,1);p('#2b1a1c',10,6,1,1);const c='#eaf8ff';if(f){p(c,6,1,1,4);p(c,8,1,1,3);p(c,6,6,1,4);p(c,8,7,1,3)}else{p(c,4,2,2,1);p(c,6,3,1,2);p(c,8,2,2,1);p(c,8,3,1,1);p(c,4,8,2,1);p(c,6,6,1,2);p(c,8,8,2,1);p(c,8,7,1,1)}},'')));
const TO=[[238,196],[330,214],[462,206],[480,300],[250,330],[612,206],[604,318]];
function veChuonChuon(h,wx){if(h<6.6||h>17.9||wx=='mua'||wx=='bao')return;const t=tr();
 TO.forEach(([x,y],i)=>{const u=t*.55+hsh(i,101)*9,k=Math.floor(u),f=muot(0,.22,u-k),P=n=>[x+(hsh(i*5+n,103)-.5)*64,y+(hsh(n,i*7+105)-.5)*34],a=P(k),b=P(k+1),X=Math.round(a[0]+(b[0]-a[0])*f+Math.sin(t*3+i)*1.2),Y=Math.round(a[1]+(b[1]-a[1])*f+Math.sin(t*2.3+i*2)*1.4);
  g.fillStyle='rgba(10,32,40,.22)';g.fillRect(X-3,Y+13,7,1);const s=CC[i%3][calm?1:(T*22+i|0)%2];if(b[0]<a[0]){g.save();g.translate(X,Y);g.scale(-1,1);g.drawImage(s,-6,-5);g.restore()}else g.drawImage(s,X-6,Y-5)})}

/* ================= TÔM: hình con tôm, búng nước khi cho ăn, nổi đầu khi thiếu oxy (chỉ để nhìn) ================= */
const SO_TOM=115,tomMem=new Map(),nhay=[],gon=[];let rai=null; // tôm đang búng, vòng nước, chỗ vừa rải thức ăn
// thân, sẫm, khoang, đuôi, râu, vệt sáng lưng | dưới nước (vẽ hơi trong nên luôn sẫm hơn màu nước), nổi mặt, đang búng
const TOMAU=[['#1d3b46','#132c38','#0d222e','#4d4038','rgba(24,52,62,.45)','#d4f0e8'],['#ffc4a4','#f79a78','#dd6f56','#ff8a5c','rgba(255,236,220,.75)','#fff4ea'],['#d6e4d6','#a9c0b2','#86a498','#e0a07c','rgba(232,240,226,.6)','#ffffff']];
// L: dài thân, d: hướng 0..15, f: khung quẫy 0..2, m: bộ màu
function hinhTom(L,d,f,m){
 const key=L*1000+d*20+f*4+m;let c=tomMem.get(key);if(c)return c;if(tomMem.size>700)tomMem.clear();
 const A=d/16*TAU,[than,sam,khoang,duoi,rau,lung]=TOMAU[m],D=L*2+16,o=D/2,ben=d%2?1:-1,cong=(m==2?1.9:.75)*ben+(f-1)*.42;
 c=spr(D,D,p=>{
  const q=(k,x,y,w=1)=>p(k,o+x,o+y*.82,w,w);let a=A+Math.PI-cong*.45,x=Math.cos(A)*L*.45,y=Math.sin(A)*L*.45;const hx=x,hy=y;
  if(L<5){for(let i=0;i<L;i++){q(L>3&&i==1?lung:i<L*.6?sam:than,x,y);x+=Math.cos(a);y+=Math.sin(a);a+=cong/L}return}
  // râu: hai sợi dài vuốt ngược ra sau, chỉ thấy rõ khi tôm lớn
  if(L>5)for(const s of[1,-1]){let b=A+s*.35,u=hx,v=hy;const n=L*.62;for(let i=0;i<n;i++){q(rau,u,v);u+=Math.cos(b);v+=Math.sin(b);b+=s*1.5/n}}
  const sang=[],N=L*2,W=L*.12+.3;for(let i=0;i<=N;i++){const t=i/N,w=t<.1?.55:t<.4?1:1-(t-.4)*1.05,h=W*w,nx=-Math.sin(a),ny=Math.cos(a);
   for(let k=-h;k<=h;k+=.5)q(t>.38&&t<.92&&(i>>1)%3==0&&L>6?khoang:Math.abs(k)>h-.7||k*ben>h*.35?sam:than,x+nx*k,y+ny*k);
   if(L>10&&t>.3&&t<.8&&i%4==0)for(const s of[1,-1])q(sam,x+nx*(h+1)*s,y+ny*(h+1)*s);
   if(t>.16&&t<.66)sang.push([x,y]);
   x+=Math.cos(a)*.5;y+=Math.sin(a)*.5;a+=cong/N}
  for(const[u,v]of sang)q(lung,u,v); // vệt sáng dọc lưng
  const n=Math.max(2,Math.round(L*.22));for(const s of[-.6,0,.6])for(let i=0;i<n;i++)q(duoi,x+Math.cos(a+s)*i,y+Math.sin(a+s)*i); // quạt đuôi
  if(L>7&&m){const e=A+Math.PI;for(const s of[.55,-.55])q('#5a3a3c',hx+Math.cos(e+s)*L*.13,hy+Math.sin(e+s)*L*.13)}
 },'');
 tomMem.set(key,c);return c}
const daiTom=(s,i)=>Math.round(cl(1.6+Math.sqrt(s.w)*1.41,2.5,10)*(.88+hsh(i,71)*.24));
const soTom=s=>Math.min(SO_TOM,Math.round(12+s.n/3000)); // số con vẽ ra theo số tôm thật
// bầy 3 tới 6 con xen với mấy con đi lẻ: nhom[i] là con đầu bầy, -1 là đi lẻ hoặc chính con đầu bầy
const nhom=[];for(let k=0;nhom.length<SO_TOM;k++){const n=[5,1,4,1,1,6,1,3,1,4,1][k%11],d=nhom.length;for(let i=0;i<n;i++)nhom.push(i?d:-1)}
// tôm đói: một nửa quẩn quanh cầu, một nửa men sát bờ
const choDoi=Array.from({length:SO_TOM},(_,i)=>{if(i%2){const y=hsh(i,133)<.5?250-hsh(i,135)*10:285+hsh(i,135)*12;return[208+hsh(i,131)*84,y]}
 const a=hsh(i,131)*TAU,d=-13-hsh(i,133)*7;let x=PC[0],y=PC[1];while(pondD(x,y)<d){x+=Math.cos(a);y+=Math.sin(a)}return[x,y]});
function boiBay(s,dt){
 if(S&&s.bo&&!rai){for(let i=0;i<shr.length;i++){const f=shr[i],x=choDoi[i][0]-f.x,y=choDoi[i][1]-f.y,r=Math.hypot(x,y);f.so=0;if(r<9)continue;
   const u=f.x+x/r*17*dt,v=f.y+y/r*17*dt;f.a+=Math.sin(Math.atan2(y,x)-f.a)*Math.min(1,dt*4);if(pondD(u,v)<-11){f.x=u;f.y=v}}return}
 const sat=S&&!rai&&s.o>=3.3&&pondD(me.x,me.y)<18,di=(f,x,y)=>{if(pondD(x,y)<-11){f.x=x;f.y=y}};
 for(let i=0;i<shr.length;i++){const f=shr[i];
  if(sat&&Math.hypot(f.x-me.x,(f.y-me.y)*1.2)<64){f.so=1.3;f.huong=Math.atan2(f.y-me.y,f.x-me.x)+(hsh(i,121)-.5)*1.7} // thấy bóng người trên bờ thì tản ra
  if(f.so>0){f.so-=dt;const v=(calm?14:52)*f.so;f.a=f.huong;di(f,f.x+Math.cos(f.a)*v*dt,f.y+Math.sin(f.a)*v*.8*dt);continue}
  const d=nhom[i];if(d<0||rai)continue;const l=shr[d];if(l.so>0)continue;
  const b=hsh(i,123)*TAU,x=l.x+Math.cos(b)*(8+hsh(i,125)*8)-f.x,y=l.y+Math.sin(b)*(6+hsh(i,127)*6)-f.y,r=Math.hypot(x,y);
  if(r>4){const v=Math.min(26,4+r*.7);di(f,f.x+x/r*v*dt,f.y+y/r*v*dt)}
  const g0=r>22?Math.atan2(y,x):l.a+(hsh(i,129)-.5)*.7;f.a+=Math.sin(g0-f.a)*Math.min(1,dt*3)}}
function veTom(s,noi){
 const cnt=soTom(s),t=calm?0:T;
 for(let i=0;i<cnt;i++){const f=shr[i],L=daiTom(s,i),d=((Math.round(f.a/TAU*16)%16)+16)%16,c=hinhTom(L,d,[0,1,2,1][(t*(noi?2.2:4)*f.s+i|0)%4],noi),x=Math.round(f.x),y=Math.round(f.y),o=c.width/2;
  if(noi){const v=calm?.5:(T*.7+i*.37)%1;veVong(wg,x+Math.cos(f.a)*L*.4,y+Math.sin(f.a)*L*.33,2+v*6,(1-v)*.9);wg.drawImage(c,x-o,y-o);if((t*3+i)%5<1.4){wg.fillStyle='#fff';const u=x+Math.cos(f.a)*(L*.5+1),w=y+Math.sin(f.a)*(L*.42+1);wg.fillRect(u|0,(w|0)-1,2,2);wg.fillRect((u|0)+2,(w|0)-3,1,1)}}
  else{wg.globalAlpha=hsh(i,77)<.3?.5:.78;wg.drawImage(c,x-o,y-o)}}
 wg.globalAlpha=1}
// viên thức ăn nổi rồi vơi dần, kèm các vòng nước
function veRai(){
 if(rai){const con=Math.ceil(cl(rai.t/5,0,1)*34);for(let i=0;i<con;i++){const a=hsh(i,81)*TAU,r=Math.sqrt(hsh(i,83));wg.fillStyle=i%3?'#a9683a':'#d39a5c';wg.fillRect(rai.x+Math.cos(a)*r*28|0,rai.y+Math.sin(a)*r*15|0,i%4?1:2,1)}}
 for(const k of gon)veVong(wg,k.x,k.y,2+k.t*k.r,(1-k.t)*.85)}
const gonNuoc=(x,y,r=8)=>{if(gon.length<40)gon.push({x,y,r,t:0})};
function bung(x,y,L){if(nhay.length>14||pondD(x,y)>-8)return;const v=(R()-.5)*34;nhay.push({x,y,v,vy:(R()-.5)*10,z:0,vz:46+R()*30,L,d:R()*16|0,f:0});gonNuoc(x,y,6)}
function raiThucAn(x,y){rai={x,y,t:5.5};gonNuoc(x,y,24);gonNuoc(x,y,14)}
function veNhay(){for(const k of nhay){g.fillStyle='rgba(8,34,48,.3)';g.fillRect((k.x|0)-3,k.y|0,6,2);const c=hinhTom(Math.max(4,k.L),(k.d+(k.f|0))%16,1,2);g.drawImage(c,Math.round(k.x-c.width/2),Math.round(k.y-k.z-c.height/2))}}
function tickTom(s,dt){
 for(let i=gon.length;i--;)if((gon[i].t+=dt*1.3)>=1)gon.splice(i,1);
 for(let i=nhay.length;i--;){const k=nhay[i];k.x+=k.v*dt;k.y+=k.vy*dt;k.z+=k.vz*dt;k.vz-=210*dt;k.f+=dt*14;if(k.z<0){nhay.splice(i,1);gonNuoc(k.x,k.y,9);burst(k.x,k.y,'#fff',4,26)}}
 boiBay(s,dt);
 if(!rai)return;
 rai.t-=dt;if(rai.t<=0){rai=null;return}
 for(let i=0;i<shr.length;i++){const f=shr[i],b=hsh(i,87)*TAU,q=14+hsh(i,93)*44,x=rai.x+Math.cos(b)*q-f.x,y=rai.y+Math.sin(b)*q*.6-f.y,d=Math.hypot(x,y);if(d>125||s.o<3.3)continue;if(d>9&&pondD(f.x+x/d*4,f.y+y/d*4)<-10){f.a=Math.atan2(y,x)+(hsh(i,89)-.5)*.5;f.x+=x/d*30*f.s*dt;f.y+=y/d*22*f.s*dt}}
 if(rai.t>1.2&&R()<dt*11){const a=R()*TAU,r=R()*26,x=rai.x+Math.cos(a)*r,y=rai.y+Math.sin(a)*r*.55;if(calm)gonNuoc(x,y,6);else bung(x,y,daiTom(s,R()*60|0))}}

/* ================= TRẠNG THÁI & VÒNG LẶP ================= */
// Nhịp thời gian: 1 giờ trong game dài bao nhiêu giây thật. Muốn chỉnh nhịp thì sửa ở đây.
const GIAY_MOI_GIO={cham:9,vua:6,nhanh:3},TEN_NHIP={cham:'Chậm',vua:'Vừa',nhanh:'Nhanh'},KEY_NHIP='vutom1_nhip';
let nhip='vua';try{const k=localStorage.getItem(KEY_NHIP);if(Object.hasOwn(GIAY_MOI_GIO,k))nhip=k}catch{}
// Làm cùng một việc thì tốn số giờ game như nhau ở Vừa và Nhanh: đồng hồ chạy mau gấp mấy thì người cũng làm mau gấp mấy. Ở Chậm thì đi như Vừa.
const DI=96,mauGap=()=>Math.max(1,GIAY_MOI_GIO.vua/GIAY_MOI_GIO[nhip]); // DI: đi bộ, điểm ảnh mỗi giây thật ở Vừa
const giayGio=()=>giu?Math.max(GIAY_MOI_GIO[nhip],GIAY_MOI_GIO.vua):GIAY_MOI_GIO[nhip]; // lúc giữ nút cho ăn nhanh thì đồng hồ không chạy mau hơn Vừa, để vẫn giữ đủ nửa giây
function datNhip(k){nhip=k;try{localStorage.setItem(KEY_NHIP,k)}catch{}}
const choCuDau=()=>S.day==1&&cuAn(S.h)==0&&!S.fed[0]&&duTien(S,FEED); // ngày đầu: đồng hồ đợi rải xong cữ sáng (trừ khi hết tiền mua cám)
const $=i=>document.getElementById(i);
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const cv=$('cv'),g=cv.getContext('2d'),water=mk(312,190),wg=water.getContext('2d'),dark=mk(8,8),dg=dark.getContext('2d');
let S=null,me={x:130,y:172,d:0,f:0},sel=0,VW=0,VH=0,SC=3,cam=[0,0],busy=0,T=0,last=0,open=0,near=null;
const demo=newGame(120);demo.h=16;demo.w=14;demo.on=2;demo.algae=45;
const keys={},joy=[0,0],parts=[],birds=[],nets=[];
const shr=Array.from({length:SO_TOM},()=>({a:R()*TAU,x:PC[0]+(R()-.5)*230,y:PC[1]+(R()-.5)*120,s:.6+R()*.6}));
const hens=[[120,215],[140,230],[90,275],[70,350]].map(([x,y])=>({x,y,hx:x,hy:y,tx:x,ty:y,f:0}));
function size(){const w=innerWidth,h=innerHeight;SC=Math.max(2,Math.ceil(w/MW),Math.ceil(h/MH),Math.round(Math.min(w,h*1.7)/410));VW=Math.ceil(w/SC);VH=Math.ceil(h/SC);cv.width=dark.width=VW;cv.height=dark.height=VH;cv.style.width=VW*SC+'px';cv.style.height=VH*SC+'px'}
addEventListener('resize',size);size();

function draw(){
 const s=S||demo,h=s.h,wx=s.wx[s.day-1],rain=wx=='mua'?1:wx=='bao'?2:0;
 const fx=S?me.x:352+Math.sin(T/9)*60,fy=S?me.y-8:262;
 cam=[Math.round(cl(fx-VW/2,0,MW-VW)),Math.round(cl(fy-VH/2,0,MH-VH))];
 const[cx,cy]=cam;g.setTransform(1,0,0,1,0,0);g.drawImage(ground,-cx,-cy);g.translate(-cx,-cy);
 veAo(s,h,wx);veKenh(wx);veLucBinh();veLuNgam();veCo(cx,cy,wx);
 // ống nước, cầu ao, sàng ăn
 g.fillStyle='#17616f';g.fillRect(494,254,84,4);g.fillStyle='#3a93a3';g.fillRect(494,254,84,1);
 {const[x,y,w,H]=PIER;g.fillStyle='#4a2f22';for(let i=8;i<w;i+=20){g.fillRect(x+i,y+H,3,6)}g.fillStyle='#8b5a38';g.fillRect(x,y,w,H+2);for(let i=0;i<w;i+=6){g.fillStyle=i%12?'#c08a55':'#b07c49';g.fillRect(x+i,y,5,H)}g.fillStyle='#d9a76e';g.fillRect(x,y,w,1)}
 g.fillStyle='#4a2f22';g.fillRect(266,250,2,20);g.fillRect(266,250,14,2);g.strokeStyle='#eee6cc';g.strokeRect(273.5,264.5,13,8);g.fillStyle='#d8ceb0aa';g.fillRect(274,265,12,7);g.fillStyle='#eee6cc';g.fillRect(280,252,1,12);denCau(h);
 const song=hens.map(k=>[chick[(k.f|0)%2],k.x|0,k.y|0]);for(const b of birds)if(!b.fly)song.push([heron[0],b.x|0,b.y|0]);if(S)song.push([meS[me.d][me.f|0],Math.round(me.x),Math.round(me.y)]);veBong(h,wx,cx,cy,song);
 veNhay();
 // vật thể xếp theo chiều sâu
 const L2=props.map(p=>[p[2],()=>{const a=anhGio(p[0],p[1],p[2],wx);shadow(p[1],p[2]-p[0].height+1+chan(p[0]),p[0]==house||p[0]==shop?0:p[3]||8);g.drawImage(a,Math.round(p[1]-a.width/2),p[2]-a.height+1+((p[0]==baS||p[0]==sauS)&&Math.sin(tr()*2)<=0?1:0));sangCua(p[0],h)}]);
 for(const[s,x,y]of vatThem)if(x>cx-40&&x<cx+VW+40&&y>cy&&y<cy+VH+50)L2.push([y,()=>{const a=Array.isArray(s)?s[Math.abs(Math.round(gioTai(x,y,wx)))%2]:anhGio(s,x,y,wx);g.drawImage(a,Math.round(x-a.width/2),Math.round(y)-a.height+1)}]);
 L2.push(...vatCoc());
 if(S)L2.push([me.y,()=>{shadow(me.x,me.y,6);if(lam){g.drawImage(hinhKeo(),Math.round(me.x)-10,Math.round(me.y)-26);veLam()}else g.drawImage(meS[me.d][me.f|0],Math.round(me.x)-9,Math.round(me.y)-26)}]);
 for(const k of hens)L2.push([k.y,()=>{const m=k.tx<k.x;g.save();g.translate(k.x|0,k.y|0);if(m)g.scale(-1,1);g.drawImage(chick[(k.f|0)%2],-6,-11);g.restore()}]);
 for(const b of birds)L2.push([b.fly?999:b.y,()=>g.drawImage(heron[b.fly?1:0],b.x-12|0,(b.y-19+(b.fly?Math.sin(T*14)*2:0))|0)]);
 L2.sort((a,b)=>a[0]-b[0]).forEach(e=>e[1]());
 veKhoi(h,wx);veChuonChuon(h,wx);
 for(const n of nets){const r=n.t<.5?n.t*2:1-(n.t-.5)*.6;g.strokeStyle='rgba(255,250,225,.9)';for(const k of[1,.66,.33]){g.beginPath();g.ellipse(n.x,n.y,30*r*k,17*r*k,0,0,TAU);g.stroke()}}
 for(const p of parts){g.fillStyle=p.c;g.fillRect(p.x|0,p.y|0,p.s,p.s)}
 // chỉ dấu trên vật có việc
 if(S&&!open){const mark=(x,y)=>{const k=Math.sin(T*5)*2|0;g.fillStyle='#2b1a1c';g.fillRect(x-3,y-1+k,6,12);g.fillStyle='#f0b02e';g.fillRect(x-2,y+k,4,6);g.fillRect(x-2,y+8+k,4,2)};if(S.tray&&!S.tray.seen&&S.h>=S.tray.at)mark(280,236);if(S.sick=='dom')mark(158,374);S.lu.dat.forEach((l,i)=>{if(l?.bat&&lam?.i!=i)mark(COC[i][0],COC[i][1]-50)});if(S.o<3.5&&S.on<S.trai.fans)mark(182,134);if(trangCu(S,1)=='cho'){const[x,y]=mepAo(me.x,me.y);mark(x|0,(y|0)-9)}}
 g.setTransform(1,0,0,1,0,0);
 if(rain){g.fillStyle='rgba(215,240,255,.6)';for(let i=0;i<rain*(calm?25:90);i++){const x=(hsh(i,1)*VW*1.3-T*60-cx+VW*9)%VW,y=(hsh(i,2)*VH+T*330)%VH;g.fillRect(x|0,y|0,1,5)}g.fillStyle=`rgba(40,60,90,${rain*.11})`;g.fillRect(0,0,VW,VH)}
 if(wx=='nong'&&h<17){g.fillStyle='rgba(255,200,80,.09)';g.fillRect(0,0,VW,VH)}
 // tông màu theo giờ, đèn, đom đóm
 veSang(h,wx,cx,cy);g.translate(-cx,-cy);veAm(h);veAnhNuoc(h,wx);veDom(h,wx);if(S&&giu)veVongGiu();g.setTransform(1,0,0,1,0,0);
}
// vòng tròn chạy dần khi đang giữ nút cho ăn nhanh, vẽ sau cùng để ban đêm vẫn sáng
function veVongGiu(){const n=24,k=giu/GIU*n,x=Math.round(me.x),y=Math.round(me.y)-42;for(const[w,mau]of[[5,'#2b1a1c'],[3,0]])for(let i=0;i<n;i++){const a=i/n*TAU-TAU/4;g.fillStyle=mau||(i<k?'#f0b02e':'#fff0cc55');g.fillRect(Math.round(x+Math.cos(a)*10-w/2),Math.round(y+Math.sin(a)*10-w/2),w,w)}g.drawImage(icons.an,x-7,y-7,14,14)}
// điểm trên mép ao gần (x,y) nhất, lấn xuống nước một chút
function mepAo(x,y){for(let i=0;i<3;i++){const d=pondD(x,y)+7,a=pondD(x+1,y)-pondD(x-1,y),b=pondD(x,y+1)-pondD(x,y-1),m=Math.hypot(a,b)||1;x-=a/m*d;y-=b/m*d}return[x,y]}
const shadow=(x,y,r)=>{if(!r)return;g.fillStyle='rgba(20,30,20,.2)';g.fillRect(x-r|0,y-2,r*2,4);g.fillRect((x-r|0)-2,y-1,r*2+4,2)};
function burst(x,y,c,n=16,up=40){for(let i=0;i<n;i++)parts.push({x:x+(R()-.5)*30,y:y+(R()-.5)*16,vx:(R()-.5)*30,vy:-R()*up,c,s:R()<.5?1:2,t:.6+R()*.5})}

function tick(dt){
 T+=dt;const s=S||demo;
 for(const f of shr){f.a+=(R()-.5)*dt*3;const v=(s.o<3.3?5:9)*f.s;f.x+=Math.cos(f.a)*v*dt;f.y+=Math.sin(f.a)*v*.7*dt;if(pondD(f.x,f.y)>-12)f.a=Math.atan2(PC[1]-f.y,PC[0]-f.x)+(R()-.5)}
 if(!calm&&s.w>4&&s.o>=3.3&&R()<dt*.5){const i=R()*30|0,f=shr[i];bung(f.x,f.y,daiTom(s,i))}
 tickTom(s,dt);
 for(const k of hens){const d=Math.hypot(k.tx-k.x,k.ty-k.y);if(d<2){if(R()<dt*.6){k.tx=k.hx+(R()-.5)*44;k.ty=k.hy+(R()-.5)*26}}else{k.x+=(k.tx-k.x)/d*14*dt;k.y+=(k.ty-k.y)/d*14*dt;k.f+=dt*7}}
 for(const a of[parts,nets])for(let i=a.length;i--;){const p=a[i];if(a==parts){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=90*dt;p.t-=dt;if(p.t<0)a.splice(i,1)}else{p.t+=dt;if(p.t>1.3)a.splice(i,1)}}
 if(!S||open||busy)return;
 // đi lại
 let x=(keys.ArrowRight||keys.KeyD?1:0)-(keys.ArrowLeft||keys.KeyA?1:0)+joy[0],y=(keys.ArrowDown||keys.KeyS?1:0)-(keys.ArrowUp||keys.KeyW?1:0)+joy[1];const m=Math.hypot(x,y);
 if(m>.2&&!lam){x/=Math.max(1,m);y/=Math.max(1,m);const k=mauGap(),b=Math.ceil(k),v=DI*k*dt/b;for(let i=0;i<b;i++){if(!solid(me.x+x*v,me.y))me.x+=x*v;if(!solid(me.x,me.y+y*v))me.y+=y*v} /* chia bước nhỏ cho khỏi xuyên vật cản */me.d=Math.abs(x)>Math.abs(y)?(x<0?1:2):(y<0?3:0);me.f=(me.f+dt*8*k)%4}else me.f=0;
 // đồng hồ: gio là số giờ trong game vừa trôi qua ở khung hình này
 const gio=lam?GIO_LU*Math.min(dt,LAM_GIAY-lam.t)/LAM_GIAY:choCuDau()?0:dt/giayGio(),h0=Math.floor(S.h);S.h+=gio;if(Math.floor(S.h)>h0&&S.h<24)hour(S,Math.floor(S.h));
 if(S.h>=24){S.h=23.9;say('Khuya quá rồi','Mắt díp lại, bạn lết về nhà ngủ.',[['Ngủ',doSleep]]);nhacBoCu();return}
 if(S.n<S.n0*.03){finish(1);return}
 // báo một lần khi còn 1 giờ là hết cữ mà chưa cho ăn
 const c=cuAn(S.h);if(c>=0&&!S.fed[c]&&S.h>=HET_CU[c]-1&&!S.did['bao'+c]){S.did['bao'+c]=1;fl(me.x,me.y-30,c?'Sắp hết cữ chiều!':'Sắp hết cữ sáng!');snd('bad')}
 // vô cữ chiều mà chưa cho ăn: rung chuông, một lần mỗi ngày
 if(c==1&&!S.fed[1]&&!S.did.chuong){S.did.chuong=1;fl(me.x,me.y-30,'Tới cữ chiều rồi!');snd('chuong')}
 // cò
 if(S.w>2.5&&S.h<17&&S.h>7&&birds.length<2&&!S.trai.net&&R()<gio*CO_XUONG){const t=R()<.5;birds.push({x:215+R()*270,y:t?186:356,fly:0,t:0});if(!S.tips.co){S.tips.co=1;fl(me.x,me.y-30,'Có cò xuống ăn tôm, chạy lại đuổi!')}}
 for(let i=birds.length;i--;){const b=birds[i];if(b.fly){b.x+=70*dt;b.y-=55*dt;if(b.y<-20)birds.splice(i,1)}else{const e=S.n*CO_AN*gio;S.n-=e;S.dead+=e;S.chet.co=(S.chet.co||0)+e;if(Math.hypot(b.x-me.x,b.y-me.y)<44||S.h>18){b.fly=1;fl(b.x,b.y-14,'Quác!');snd('blip')}}}
 tickLam(dt);near=lam||open?null:target();demGiu(dt);
}

/* ================= ĐẶT LÚ: điều khiển và các bảng ================= */
const LAM_GIAY=1.5; // động tác đặt hoặc kéo dài mấy giây thật
let lam=null; // việc đang làm: {k:'dat'|'keo', i, t, xong}. Lúc này không đi được
function lamLu(k,i,xong){lam={k,i,t:0,xong,S};me.d=2;me.f=0;near=null;if(k=='dat')snd('blip');else{snd('splash');burst(COC[i][0]+20,COC[i][1]+4,'#dff4f4',14)}hud()}
// gọi mỗi khung hình khi đồng hồ đang chạy
function tickLam(dt){if(!lam)return;if(lam.S!=S||S.over){lam=null;return}lam.t+=dt;if(lam.t<LAM_GIAY)return;const l=lam;lam=null;if(l.k=='dat'){snd('splash');burst(COC[l.i][0]+20,COC[l.i][1]+4,'#dff4f4',20)}l.xong();hud()}
const gia=v=>v>=1?mon(v):num(v*1000)+'k'; // tiền lẻ: 90k, 1,2 triệu
const tenViecCoc=i=>{const l=S.lu.dat[i];return l?l.bat?'Kéo lú ở cọc '+(i+1):'Lú đang ngâm':'Đặt lú ở cọc '+(i+1)};
function cocUI(i){const l=S.lu.dat[i],bao=t=>fl(me.x,me.y-28,t);
 if(l&&!l.bat)return bao('Lú đang ngâm, sáng mai ra thăm');
 if(l)return S.h>23.4?bao('Khuya rồi, về ngủ thôi'):lamLu('keo',i,()=>xemLu(i));
 const con=luRanh(S),som=S.h<DAT_LU[0],ly=som?`Từ ${DAT_LU[0]} giờ mới đặt`:!gioDatLu(S.h)?`Quá ${DAT_LU[1]} giờ rồi`:con<1?'Hết lú trống':'';
 say('Cọc số '+(i+1),`Còn ${con} lú trống trong ${S.trai.lu.so} cái. Đặt chiều nay, sáng mai thăm trước ${LU_TRE} giờ, trễ là hao bớt.`,
 [...Object.entries(MOI).map(([m,{ten,gia:v}])=>[`Mồi ${ten.toLowerCase()} · ${gia(v)}`,()=>{lamLu('dat',i,()=>{datLu(S,i,m);fl(me.x,me.y-30,'Đã đặt lú, còn '+luRanh(S)+' cái')})},ly||(m=='cam'?'Rẻ, con gì cũng ăn chút đỉnh':duMoi(S,m)?'Mùi tanh, cua ưa lắm':'Hết hạn mức nợ'),!!ly||!duMoi(S,m)]),['Thôi']])}
function xemLu(i){keoLu(S,i);say('Kéo lú, cọc số '+(i+1),'Lú trống trơn.',[['Biết rồi']])}
COC.forEach(([x,y],i)=>SPOTS.push({x:x-17,y,r:19,get n(){return tenViecCoc(i)},f:()=>cocUI(i)}));

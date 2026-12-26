/* ================= CHẾ ĐỘ THỬ (chỉ bật khi chạy trên localhost) ================= */
const THU=['localhost','127.0.0.1','[::1]'].includes(location.hostname),NGAY_THU=28;
// máy nuôi từ ngày 1 tới sáng ngày thử bằng đúng các hàm mô phỏng. tot: chăm đủ; không thì ngày một cữ, bỏ mặc nước
function nuoiThu(s,tot){
 const mua=(c,k)=>duTien(s,c)&&(ghiMua(s,c,k),1),toi=h=>{while(s.h<h){s.h=Math.floor(s.h)+1;hour(s,s.h)}};let bot=1;
 const an=()=>{feed(s,Math.max(1,advise(s)*bot));if(tot)bot*=theoSang(s.tray)};
 while(s.day<NGAY_THU&&s.n>s.n0*.03){toi(7);an();toi(14);
  if(tot){an();if(s.day%4==0){s.estN=s.n;s.estW=s.w}
   if((s.gas>1.6||s.sick=='phan')&&mua(1.2,'xuly')){s.gas*=.6;s.sludge*=.76;s.algae=Math.max(12,s.algae-9);if(s.sick=='phan'&&++s.cure>1)s.sick=null}
   if(s.sludge>30&&mua(1.8,'xuly')){s.sludge*=.52;s.gas*=.82}if(s.phb<7.5&&mua(.4,'xuly'))s.phb+=.35;
   toi(18);s.on=1;while(s.on<s.trai.fans&&forecast(s)<4.2)s.on++;while(forecast(s)<3.7&&s.trai.fans<6&&mua(12,'dauTu')){s.trai.fans++;s.on++}}
  else s.on=Math.min(2,s.trai.fans);
  night(s)}
 s.estN=s.n*1.03;s.estW=s.w;s.sampled=s.day-1;return s}
// nuôi lại vụ đang chơi từ ngày 1: hoàn tiền của vụ rồi thử tới khi ra ao đúng ý; thiết bị và lịch sử trại giữ nguyên
function nhayThu(tot){
 S=S||load();if(S?.trai.nghi)return tiepTuc();
 const goc=S||newGame(120),d=goc.d,dem=s=>profit(s)+bio(s)*.97*price(s.w)*s.market*(s.sick?.72:1)/1000;let hay=null,diem=-1/0;
 for(let i=0;i<150;i++){const t=JSON.parse(JSON.stringify(goc.trai));t.money-=profit(goc);t.fans+=goc.viec.muon;
  const m=newGame(d,t,goc.caiTao);m.w0=m.w;m.dauTu=goc.dauTu;m.dau=goc.dau;const s=nuoiThu(m,tot),v=dem(s),song=!s.sick&&!s.outage&&s.n>s.n0*(tot?.6:.25);
  const x=(tot?v:-v)-(song?0:1e4);if(x>diem){diem=x;hay=s}if(song&&(tot?v>d*.4:v<-d*.2))break}
 S=hay;$('title').hidden=true;me={x:140,y:176,d:0,f:0};birds.length=0;save();hud();fl(me.x,me.y-30,`Thử: ngày ${S.day}, ao nuôi ${tot?'tốt':'lỗ'}`)}
// tới sáng mai với đủ lú đã ngâm: chưa đặt cái nào thì máy đặt giùm, ngâm sẵn 1, 2 và 3 đêm; thử lại vài lần cho có cả con lớn lẫn con nhỏ
function nhaySangLu(){S=S||load()||newGame(120);if(S.trai.nghi||S.day>=LAST)return fl(me.x,me.y-30,'Đang nghỉ vụ hoặc hết ngày, không nhảy được');
 const goc=JSON.stringify(S);for(let k=0;k<40;k++){S=JSON.parse(goc);S.w0??=S.w;S.trai.lu.so=LU_TOI_DA;if(!S.lu.dat.some(Boolean))for(let i=0;i<LU_TOI_DA;i++){datLu(S,i,i%2?'cam':'tap');for(let n=0;n<i;n++)ngamDem(S,i,S.day)}night(S);const b=S.lu.dat.flatMap(l=>l?.bat||[]);if(S.day<=LAST&&b.some(c=>c.nho)&&b.some(c=>!c.nho))break}
 lam=null;$('title').hidden=true;me={x:COC[0][0]-30,y:COC[0][1],d:2,f:0};birds.length=0;save();hud();fl(me.x,me.y-30,`Thử: sáng ngày ${S.day}, có ${luCho(S)} lú chờ kéo`)}
// tạo liền việc nhờ kế tiếp theo thứ tự trong VIEC, không đợi lịch; hết mẫu thì quay lại từ đầu. Đồng hồ nhảy tới giờ người ta nhờ
function thuViec(){S=S||load()||newGame(120);if(S.trai.nghi||S.day>=LAST-1)return fl(me.x,me.y-30,'Đang nghỉ vụ hoặc hết ngày, không tạo được');const q=S.viec,ks=Object.keys(VIEC).filter(k=>!tuBenh(S,k));S.w0??=S.w;
 if(q.moi.length>=VIEC_MOI)q.moi.shift();if(ks.every(k=>q.da.includes(k)))q.da=[];const k=ks.find(k=>!q.da.includes(k)&&!q.nhan.some(v=>v.k==k)),v=nhoViec(S,k);if(v.han<S.day)v.han=S.day+2;
 while(S.h<VIEC[k].gio){S.h=Math.floor(S.h)+1;hour(S,S.h)}$('title').hidden=true;save();hud();fl(me.x,me.y-30,`Thử: ${TEN_NGUOI[VIEC[k].nguoi]} nhờ việc "${VIEC[k].ten}"`)}
const nutThu=()=>THU?[[`Thử: ngày ${NGAY_THU}, ao nuôi tốt`,()=>nhayThu(1)],[`Thử: ngày ${NGAY_THU}, ao nuôi lỗ`,()=>nhayThu(0)],['Thử: tới sáng thăm lú',nhaySangLu],['Thử: tạo việc nhờ',thuViec]]:[];
// ngoài màn hình tựa; trong game thì nằm ở bảng Tạm dừng
for(const[n,f]of nutThu()){const b=document.createElement('button');b.className='thu';b.textContent=n;b.onclick=()=>{wake();f()};document.querySelector('#title div').append(b)}

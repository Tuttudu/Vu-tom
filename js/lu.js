/* ================= ĐẶT LÚ (phần tính toán, không dính gì tới hình ảnh) ================= */
// Lú là việc làm thêm quanh kênh, không đụng gì tới con tôm trong ao. Mọi con số ở file này là ƯỚC LƯỢNG để chơi.
const LU_DAU=2,LU_TOI_DA=3,GIA_LU=.5; // số lú có sẵn, số lú nhiều nhất, giá một cái (triệu đồng)
const SO_COC=6;
const GIO_LU=.5; // đặt hoặc kéo một cái lú mất chừng này giờ trong game
const DAT_LU=[14,21],LU_TRE=11; // đặt lú từ mấy giờ tới mấy giờ; sáng thăm sau giờ này thì hao dần
// mồi cho một cái lú: giá triệu đồng, hop là hệ số dễ dính của từng loài
const MOI={cam:{ten:'Cám tôm',gia:.01,hop:{cua:.7,ca:1,tom:1.1,oc:1.2}},tap:{ten:'Cá tạp',gia:.03,hop:{cua:2,ca:1.3,tom:1,oc:.8}}};
const LOAI={cua:'cua',ca:'cá lóc',tom:'tôm càng',oc:'ốc'}; // ốc tính theo mớ
const DE_DINH={cua:.08,ca:.1,tom:.09,oc:.12},SO_CON=3; // khả năng dính từng loài ở một chỗ trung bình; mỗi lú có mấy lượt con vô
// sáu tính chất, mỗi trại xáo một kiểu rồi giữ suốt đời trại. Người chơi không được cho biết, phải tự dò bằng sổ tay
const TINH_CHO=[
 {ten:'hang cua',hop:{cua:2.2,ca:.6,tom:.7,oc:.8},lon:1.2,kem:.8},
 {ten:'lung bèo',hop:{cua:.5,ca:2.1,tom:.8,oc:1.1},mua:1.4},
 {ten:'nước chảy',hop:{cua:.7,ca:.8,tom:2.3,oc:.4},lon:1.35,kem:.6},
 {ten:'bãi bùn',hop:{cua:1,ca:.7,tom:.5,oc:2},lon:.8,kem:1.25},
 {ten:'gần cống',hop:{cua:.8,ca:1.3,tom:1.3,oc:.9},lon:.7,kem:1.4},
 {ten:'bờ cạn',hop:{cua:.8,ca:.8,tom:.8,oc:.8},lon:1.4,kem:.5,mua:1.5}];
const TROI_LU={nang:{},nong:{ca:.8,tom:.9},may:{ca:1.1,tom:1.1},mua:{ca:1.4,oc:1.3},bao:{cua:.6,ca:.7,tom:.6,oc:.8}}; // thời tiết đêm đặt lú
// Con nước: ngoài đời nước rong, nước kém đổi chừng 15 ngày một vòng, tức 5 ngày trong game. Đi liền qua các vụ.
const VONG_NUOC=5,NGAY_LON=3,NUOC_LU={lon:{cua:1.25,tom:1.2},kem:{cua:.8,ca:1.15,oc:1.2}},TEN_NUOC={lon:'nước lớn',kem:'nước kém'};
const conNuoc=(S,d=S.day)=>((S.trai.soVu-1)*LAST+d-1)%VONG_NUOC<NGAY_LON?'lon':'kem';
// Con nhỏ: ốc không tính nhỏ lớn. tru[i] là độ sung của cọc i, 1 là bình thường. Giữ thì cạn dần, thả thì mấy hôm sau sung hơn, để yên thì từ từ về lại 1
const PHAN_NHO=.35,TRU_GIU=.045,TRU_LON=.01,TRU_THA=.045,TRU_HOI=.08,TRU_MIN=.4,TRU_MAX=1.5,LON_LEN=.35; // LON_LEN: mỗi đêm mấy phần con đã thả kịp lớn
const CAN=.85,SUNG=1.1; // dưới, trên mức này thì người chơi nhìn ra được
// phần theo trại: so là số lú đang có; cho[i] là số thứ tự trong TINH_CHO của cọc i (0 là chưa xáo, xáo lúc đặt lú lần đầu)
// sotay[i]: lan là số lần kéo, trong là số lần trống, số con từng loài, cuoi là lần kéo gần nhất; uom[i] là phần sung sắp có nhờ mấy con vừa thả
const moiLuTrai=()=>({so:LU_DAU,cho:0,tru:Array(SO_COC).fill(1),uom:Array(SO_COC).fill(0),sotay:Array.from({length:SO_COC},()=>({lan:0,trong:0,cua:0,ca:0,tom:0,oc:0,cuoi:0}))});
function choDat(t){if(!t.cho){t.cho=[0,1,2,3,4,5];for(let i=5;i;i--){const j=R()*(i+1)|0;[t.cho[i],t.cho[j]]=[t.cho[j],t.cho[i]]}}return t.cho}
// cô Ba mua một con, triệu đồng, gộp luôn 3 đêm thật trong một đêm game (ốc tính một mớ); con nhỏ chỉ được mấy phần. Để quá GIU_DO ngày thì hư
const GIA_DO={cua:.18,ca:.14,tom:.16,oc:.06},GIA_NHO=.3,GIU_DO=3;
const giaDo=c=>GIA_DO[c.k]*(c.nho?GIA_NHO:1),giaGio=(S,k)=>S.lu.gio.reduce((a,c)=>a+(!k||c.k==k?giaDo(c):0),0); // cả giỏ, hoặc riêng một loài
function banGio(S,k){const v=giaGio(S,k);S.lu.gio=S.lu.gio.filter(c=>k&&c.k!=k);if(v)tienLu(S,v);return v}
const sapHu=S=>S.lu.gio.filter(c=>S.day-c.ngay>=GIU_DO); // qua đêm nay là hư
// hết vụ: gom lú về, đồ trong giỏ bán hết cho cô Ba
function donLu(S){S.lu.dat.fill(0);return banGio(S)}
// phần theo vụ: dat[i] là lú ở cọc i, 0 là cọc trống: {moi, ngay, bat}, bat là null lúc đang ngâm, sáng ra là danh sách con dính lú {k: loài, nho: con nhỏ, ra: giờ nó sổng ra nếu chưa ai kéo}; gio: giỏ đồ bắt được {k, nho, ngay}; tien: thu trừ mồi của vụ này
const moiLu=()=>({dat:Array(SO_COC).fill(0),gio:[],tien:0});
const luRanh=S=>S.trai.lu.so-S.lu.dat.filter(Boolean).length;
const gioDatLu=h=>h>=DAT_LU[0]&&h<DAT_LU[1];
const luCho=S=>S.lu.dat.filter(l=>l?.bat).length; // số lú đang chờ kéo
// tiền làm thêm ghi sổ riêng, không vào lời lỗ của vụ
function tienLu(S,v){S.trai.money+=v;S.trai.chi.lu+=v;S.lu.tien+=v}
// cám vét đáy bao lúc nào cũng có, hết hạn mức nợ vẫn đặt được; cá tạp thì phải mua
const duMoi=(S,m)=>m=='cam'||duTien(S,MOI[m].gia);
function datLu(S,i,m){if(S.lu.dat[i]||luRanh(S)<1||!duMoi(S,m))return 0;choDat(S.trai.lu);tienLu(S,-MOI[m].gia);S.lu.dat[i]={moi:m,ngay:S.day,bat:null};return 1}
// chạy mỗi đêm, sau khi đã sang ngày mới
// khả năng dính từng loài trong một lượt, theo chỗ, mồi, thời tiết và con nước của ngày d
function deDinh(S,i,m,d=S.day){const c=TINH_CHO[choDat(S.trai.lu)[i]],w=S.wx[d-1],n=conNuoc(S,d),chung=(c[n]||1)*(w=='mua'||w=='bao'?c.mua||1:1),o={};
 for(const k in LOAI)o[k]=DE_DINH[k]*c.hop[k]*MOI[m].hop[k]*(TROI_LU[w][k]||1)*(NUOC_LU[n][k]||1)*chung*S.trai.lu.tru[i];return o}
const LU_HET=23; // trễ tới giờ này thì sổng sạch
function batDem(S,i,m,d){const o=deDinh(S,i,m,d),tong=Math.max(1,Object.values(o).reduce((a,b)=>a+b,0)/.9),bat=[];
 for(let n=0;n<SO_CON;n++){let r=R()*tong;for(const k in o){r-=o[k];if(r<0){bat.push({k,nho:k!='oc'&&R()<PHAN_NHO?1:0,ra:LU_TRE+R()*(LU_HET-LU_TRE)});break}}}return bat}
function demLu(S,log=[]){const t=S.trai.lu;for(let i=0;i<SO_COC;i++){const v=t.uom[i]*LON_LEN;t.uom[i]-=v;t.tru[i]=cl(t.tru[i]+(1-t.tru[i])*TRU_HOI+v,TRU_MIN,TRU_MAX)}
 S.lu.dat.forEach((l,i)=>{if(l)l.bat=l.bat?[]:batDem(S,i,l.moi,S.day-1)});
 const hu=S.lu.gio.filter(c=>S.day-c.ngay>GIU_DO);if(hu.length){S.lu.gio=S.lu.gio.filter(c=>S.day-c.ngay<=GIU_DO);log.push(`Đồ trong giỏ để quá ${GIU_DO} ngày, hư ${hu.length} con phải bỏ.`)}
 const n=luCho(S);if(n)log.push(`Có ${n} cái lú chờ kéo ngoài kênh, thăm trước ${LU_TRE} giờ.`)} // lú để qua ngày không kéo thì đồ bên trong mất hết, mồi cũng hết
// thời gian trôi trong lúc làm, cho máy chơi; người chơi thì đồng hồ chạy trong tick
function quaGio(S,g){const h=Math.floor(S.h);S.h+=g;for(let k=h+1;k<=S.h&&k<24;k++)hour(S,k)}
// kéo lú lên: con lớn chưa sổng thì vô giỏ, con nhỏ trả ra để chọn giữ hay thả bằng conNho; sổ tay tự ghi. mat là số con đã sổng vì thăm trễ
function keoLu(S,i){const l=S.lu.dat[i];if(!l?.bat)return null;S.lu.dat[i]=0;const bat=l.bat.filter(c=>c.ra>S.h),s=S.trai.lu.sotay[i];
 s.lan++;if(!l.bat.length)s.trong++;for(const c of bat){s[c.k]++;if(!c.nho){voGio(S,c);haoCho(S,i,TRU_LON)}}
 s.cuoi={nuoc:conNuoc(S,l.ngay),wx:S.wx[l.ngay-1],moi:l.moi,bat:demCon(bat)};return{bat,nho:bat.filter(c=>c.nho),mat:l.bat.length-bat.length}}
const voGio=(S,c)=>S.lu.gio.push({k:c.k,nho:c.nho,ngay:S.day}),haoCho=(S,i,v)=>{const t=S.trai.lu.tru;t[i]=Math.max(TRU_MIN,t[i]-v)};
function conNho(S,i,nho,giu){for(const c of nho)if(giu){voGio(S,c);haoCho(S,i,TRU_GIU)}else S.trai.lu.uom[i]+=TRU_THA}
const demCon=a=>{const o={};for(const c of a)o[c.k]=(o[c.k]||0)+1;return o};
// bản lưu trước v6 chưa có lú
function themLu(s){s.lu=moiLu();for(const t of[s.trai,s.dau])if(t){t.lu=moiLuTrai();t.chi.lu=0}}
// bản v6 cho mua tới 5 lú: phần dư cô Ba lấy lại đúng giá mua. Lú dư đang nằm dưới nước thì đồ lớn bên trong vô giỏ rồi thu lú về
function botLu(s){for(const t of[s.trai,s.dau]){const du=t?Math.max(0,t.lu.so-LU_TOI_DA):0;if(!du)continue;t.lu.so-=du;t.money+=du*GIA_LU;t.dauTu-=du*GIA_LU;if(t==s.trai)s.tips.hoanLu=du}
 for(let i=SO_COC;i--&&s.lu.dat.filter(Boolean).length>s.trai.lu.so;)if(s.lu.dat[i]){for(const c of s.lu.dat[i].bat||[])if(!c.nho)s.lu.gio.push({k:c.k,nho:0,ngay:s.day});s.lu.dat[i]=0}}

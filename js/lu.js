/* ================= ĐẶT LÚ (phần tính toán, không dính gì tới hình ảnh) ================= */
// Lú là việc làm thêm quanh kênh, không đụng gì tới con tôm trong ao. Mọi con số ở file này là ƯỚC LƯỢNG để chơi.
const LU_DAU=2,LU_TOI_DA=5,GIA_LU=.5; // số lú có sẵn, số lú nhiều nhất, giá một cái (triệu đồng)
const SO_COC=6;
const GIO_LU=.5; // đặt hoặc kéo một cái lú mất chừng này giờ trong game
const DAT_LU=[14,21],LU_TRE=11; // đặt lú từ mấy giờ tới mấy giờ; sáng thăm sau giờ này thì hao dần
// mồi cho một cái lú, triệu đồng
const MOI={cam:{ten:'Cám tôm',gia:.01},tap:{ten:'Cá tạp',gia:.03}};
// phần theo trại: so là số lú đang có
const moiLuTrai=()=>({so:LU_DAU});
// phần theo vụ: dat[i] là lú ở cọc i, 0 là cọc trống: {moi, ngay, bat}, bat là null lúc đang ngâm, sáng ra là danh sách con dính lú; tien: thu trừ mồi của vụ này
const moiLu=()=>({dat:Array(SO_COC).fill(0),tien:0});
const luRanh=S=>S.trai.lu.so-S.lu.dat.filter(Boolean).length;
const gioDatLu=h=>h>=DAT_LU[0]&&h<DAT_LU[1];
const luCho=S=>S.lu.dat.filter(l=>l?.bat).length; // số lú đang chờ kéo
// tiền làm thêm ghi sổ riêng, không vào lời lỗ của vụ
function tienLu(S,v){S.trai.money+=v;S.trai.chi.lu+=v;S.lu.tien+=v}
// cám vét đáy bao lúc nào cũng có, hết hạn mức nợ vẫn đặt được; cá tạp thì phải mua
const duMoi=(S,m)=>m=='cam'||duTien(S,MOI[m].gia);
function datLu(S,i,m){if(S.lu.dat[i]||luRanh(S)<1||!duMoi(S,m))return 0;tienLu(S,-MOI[m].gia);S.lu.dat[i]={moi:m,ngay:S.day,bat:null};return 1}
// chạy mỗi đêm, sau khi đã sang ngày mới
function demLu(S){for(const l of S.lu.dat)if(l)l.bat=[]} // lú để qua ngày không kéo thì đồ bên trong mất hết, mồi cũng hết
// thời gian trôi trong lúc làm, cho máy chơi; người chơi thì đồng hồ chạy trong tick
function quaGio(S,g){const h=Math.floor(S.h);S.h+=g;for(let k=h+1;k<=S.h&&k<24;k++)hour(S,k)}
// kéo lú lên
function keoLu(S,i){const l=S.lu.dat[i];if(!l?.bat)return null;S.lu.dat[i]=0;return{bat:l.bat}}
// bản lưu trước v6 chưa có lú
function themLu(s){s.lu=moiLu();for(const t of[s.trai,s.dau])if(t){t.lu=moiLuTrai();t.chi.lu=0}}

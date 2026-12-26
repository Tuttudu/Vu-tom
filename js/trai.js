/* ================= TRẠI (phần giữ lại qua từng vụ, không dính gì tới hình ảnh) ================= */
// S là vụ đang nuôi, S.trai là trại. Hết vụ thì tạo S mới, S.trai đi theo. Cả hai là JSON thuần, lưu chung một khóa.
const VON=80; // vốn lúc mở trại, triệu đồng
// Chi phí giữa hai vụ và hậu quả của cải tạo sơ sài. Tất cả là ƯỚC LƯỢNG để chơi, chưa đối chiếu với trại thật.
const GIA_DINH=18; // chi tiêu gia đình mỗi vụ (30 ngày game ~ 3 tháng thật)
// gia: triệu đồng; day: đáy dơ lúc thả vụ sau (5 là mức của ao mới); mam: nguy cơ đốm trắng cộng thêm mỗi đêm
const CAI_TAO={ky:{ten:'kỹ',gia:10,day:5,mam:0},so:{ten:'sơ sài',gia:3,day:18,mam:.006}};
// money: tiền mặt, âm là đang nợ cô Ba; item: vật tư còn dư; soVu: số thứ tự vụ đang nuôi; su: lịch sử các vụ đã xong
// dauTu: tổng tiền đã mua thiết bị từ lúc mở trại; S.dauTu là phần mua cho riêng vụ đó, không tính vào lời lỗ của vụ
// nghi: null lúc đang nuôi; lúc nghỉ vụ là {buoc,...}, xem moNghi
const moiTrai=()=>({money:VON,fans:2,gen:0,net:0,dauTu:0,item:{voi:2,vs:2,oxy:2},soVu:1,su:[],nghi:null});
// bản lưu v1, v2 để tiền và thiết bị chung với vụ: gom lại thành trại đang nuôi vụ 1
function tachTrai(s){const t=moiTrai();for(const k of['money','fans','gen','net','item']){t[k]=s[k];delete s[k]}s.trai=t;s.caiTao='ky';t.dauTu=s.dauTu=s.cost.maymoc;delete s.cost.maymoc}
/* Nghỉ vụ đi qua các bước: can (lên cân) > ketqua > caitao > so (sổ nghỉ vụ) <> coba (mua sắm), so <> matdo > vụ mới.
   Mỗi hàm dưới đây vừa đổi tiền vừa đổi bước trong một lần, giao diện lưu ngay sau đó: mở lại bản lưu không bao giờ trừ tiền lần hai. */
const moNghi=buoc=>({buoc,xuly:0,dauTu:0}); // xuly, dauTu: tiền mua vật tư, thiết bị lúc nghỉ, tính cho vụ sắp thả
function lenCan(S){const uoc=S.estN*S.w/1000*.97;S.trai.nghi={...moNghi('can'),can:{uoc,...sell(S,1)}}}
function chotVu(S,lost){if(S.over)return;const t=S.trai;S.over=1;
 t.su.push({vu:t.soVu,d:S.d,ngay:S.day,size:Math.round(1000/S.w),kg:Math.round(S.sold),loi:profit(S),dauTu:S.dauTu,sap:lost?1:0});t.nghi=moNghi('ketqua')}
function traChiPhi(S,k){const t=S.trai,g=t.nghi;if(g?.buoc!='caitao')return;
 Object.assign(g,{buoc:'so',dau:t.money,giaDinh:GIA_DINH,caiTao:k,tienCaiTao:CAI_TAO[k].gia});t.money-=g.giaDinh+g.tienCaiTao}
function thaVu(S,d){const t=S.trai,g=t.nghi;t.soVu++;t.nghi=null;const N=newGame(d,t,g.caiTao);N.w0=N.w;N.cost.xuly+=g.xuly;N.dauTu=g.dauTu;return N}
const duTien=(S,c)=>S.trai.money-c>=-DEBT; // mua thêm c triệu thì còn trong hạn mức nợ
// k: 'xuly' là vật tư, tính vào chi phí vụ; 'dauTu' là thiết bị, tính là đầu tư của trại
function ghiMua(S,c,k){const t=S.trai;t.money-=c;if(k=='dauTu')t.dauTu+=c;(t.nghi||(k=='dauTu'?S:S.cost))[k]+=c}

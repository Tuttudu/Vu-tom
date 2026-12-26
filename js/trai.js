/* ================= TRẠI (phần giữ lại qua từng vụ, không dính gì tới hình ảnh) ================= */
// S là vụ đang nuôi, S.trai là trại. Hết vụ thì tạo S mới, S.trai đi theo. Cả hai là JSON thuần, lưu chung một khóa.
const VON=80; // vốn lúc mở trại, triệu đồng
// Chi phí giữa hai vụ và hậu quả của cải tạo sơ sài. Tất cả là ƯỚC LƯỢNG để chơi, chưa đối chiếu với trại thật.
const GIA_DINH=18; // chi tiêu gia đình mỗi vụ (30 ngày game ~ 3 tháng thật)
// gia: triệu đồng; day: đáy dơ lúc thả vụ sau (5 là mức của ao mới); mam: nguy cơ đốm trắng cộng thêm mỗi đêm
const CAI_TAO={ky:{ten:'kỹ',gia:10,day:5,mam:0},so:{ten:'sơ sài',gia:3,day:18,mam:.006}};
const LAI_NGHI=.05; // lãi tính một lần trên số nợ lúc nghỉ vụ
const GIA_TB={fans:12,gen:14,net:5},TEN_TB={fans:'dàn quạt nước',gen:'máy phát điện',net:'lưới chắn cò'},FANS_GOC=2; // hai dàn quạt có sẵn của ao thì không bán
const BAN_LAI=.5; // bán lại thiết bị được mấy phần giá mua
// Nuôi trọn một vụ 60 con/m²: giống, cám, điện, xử lý nước. Đo bằng máy chơi chăm kỹ: trung vị 98, cao 104. Phần vay còn lại phải đủ chừng này mới cho thả.
const VON_VU=100;
// Chú Sáu ứng vốn, mỗi trại một lần: số tiền ứng, và giá bán cả vụ đó thấp hơn thị trường mấy phần. Chỉnh hai số này theo phần vụ gỡ của tools/chuoi_vu.py.
const UNG=100,GIAM_UNG=.1;
// money: tiền mặt, âm là đang nợ cô Ba; item: vật tư còn dư; soVu: số thứ tự vụ đang nuôi; su: lịch sử các vụ đã xong
// dauTu: tổng tiền đã mua thiết bị từ lúc mở trại; S.dauTu là phần mua cho riêng vụ đó, không tính vào lời lỗ của vụ
// chi: cộng dồn từ lúc mở trại tiền gia đình, cải tạo, lãi lúc nghỉ, tiền bán lại thiết bị tiền lời từ đặt lú (lu) và tiền công việc nhờ (viec)
// daUng: chú Sáu đã ứng vốn cho trại này chưa; S.ung: {tien,con} vụ này chú ứng bao nhiêu, còn chưa trừ bao nhiêu, thieu là phần bán tôm không đủ trả
// nghi: null lúc đang nuôi; lúc nghỉ vụ là {buoc,...}, xem moNghi
const moiTrai=()=>({money:VON,fans:2,gen:0,net:0,dauTu:0,item:{voi:2,vs:2,oxy:2},lu:moiLuTrai(),soVu:1,su:[],chi:{giaDinh:0,caiTao:0,lai:0,ban:0,lu:0,viec:0},daUng:0,nghi:null});
// bản lưu v1, v2 để tiền và thiết bị chung với vụ: gom lại thành trại đang nuôi vụ 1
function tachTrai(s){const t=moiTrai();for(const k of['money','fans','gen','net','item']){t[k]=s[k];delete s[k]}s.trai=t;s.caiTao='ky';t.dauTu=s.dauTu=s.cost.maymoc;delete s.cost.maymoc}
// bản lưu v3 chưa ghi sổ chi giữa vụ và chưa nhớ trại lúc đầu vụ: tính ngược lại từ tiền đang có
function themSoNo(s){const t=s.trai,g=t.nghi,lai=profit(s),nghi=t.soVu-1+(g?.giaDinh?1:0),cu=t.su.reduce((a,b)=>a+b.loi,0)+(s.over?0:lai);
 const giaDinh=nghi*18; // mức của bản v3
 t.chi={giaDinh,caiTao:nghi?VON+cu-t.dauTu-giaDinh-(g?.xuly||0)-t.money:0,lai:0,ban:0,lu:0};
 Object.assign(s,{rai:[0,0],raiQua:[0,0],sang:null,chet:{},suc:{},hut:{}});if(g){g.dau??=t.money;g.ban=0}s.dau=null;if(t.soVu<2)return;
 const m=t.money+(g?.giaDinh?g.giaDinh+g.tienCaiTao+g.xuly+g.dauTu:0)-lai;s.dau=chepTrai({...t,money:m,soVu:t.soVu-1,nghi:{...moNghi('so'),dau:m,giaDinh:0,caiTao:s.caiTao,tienCaiTao:0}})}
/* Nghỉ vụ đi qua các bước: can (lên cân) > ketqua > (nosau, nếu phần vay còn lại không đủ nuôi một vụ; từ đó qua banbot, ứng vốn hoặc traao > doitrai) > caitao > so (sổ nghỉ vụ) <> coba (mua sắm), so <> matdo > vụ mới.
   Mỗi hàm dưới đây vừa đổi tiền vừa đổi bước trong một lần, giao diện lưu ngay sau đó: mở lại bản lưu không bao giờ trừ tiền lần hai. */
const moNghi=buoc=>({buoc,xuly:0,dauTu:0,ban:0,ung:0}); // xuly, dauTu: tiền mua vật tư, thiết bị lúc nghỉ, tính cho vụ sắp thả
function lenCan(S){const uoc=S.estN*S.w/1000*.97;S.trai.nghi={...moNghi('can'),can:{uoc,...sell(S,1)}}}
function chotVu(S,lost){if(S.over)return;donLu(S);donViec(S);const t=S.trai,u=S.ung;S.over=1;if(u?.con>0){t.money-=u.con;u.thieu=u.con;u.con=0} // bán không đủ trả tiền ứng thì phần còn lại thành nợ
 t.su.push({vu:t.soVu,d:S.d,ngay:Math.min(S.day,LAST),size:Math.round(1000/S.w),kg:Math.round(S.sold),loi:profit(S),dauTu:S.dauTu,lu:S.lu.tien,sap:lost?1:0,vi:lost||profit(S)<0?lyDoLo(S,lost):null});t.nghi={...moNghi('ketqua'),dau:t.money}}
// Lý do chính làm vụ thua: quy từng thứ ra tiền rồi lấy cái lớn nhất. Con tôm chết tính theo giá nếu nuôi được tới cuối vụ.
function lyDoLo(S,lost){const W=mucTieu(LAST),gia=w=>w*price(w)/1e6,con=S.sold*1000/(.97*S.w),d={},cong=(k,v)=>{if(v>0)d[k]=(d[k]||0)+v};
 const nang=Object.keys(S.suc).reduce((a,b)=>S.suc[b]>(S.suc[a]||0)?b:a,'oxy');
 for(const k in S.chet)cong(k=='yeu'?nang:k,S.chet[k]*gia(W));
 for(const k in S.hut)cong({bo:'doi',benh:'phan',yeu:nang}[k]||k,S.hut[k]*con*price(W)/1e6);
 if(!lost&&S.day<26)cong(S.sick=='dom'?'dom':'som',con*(gia(W)-gia(mucTieu(S.day))));
 cong('gia',S.income*(1/S.market-1));cong('du',(S.kg-S.sold*1.6)*FEED*(lost?0:1));cong('lai',S.cost.lai);
 const k=Object.keys(d).reduce((a,b)=>d[b]>(d[a]||0)?b:a,'phi');return d[k]>Math.abs(profit(S))*.25?k:'phi'}
const laiNghi=S=>Math.max(0,-S.trai.money)*LAI_NGHI;
// còn thiếu bao nhiêu để trả các khoản bắt buộc rồi nuôi trọn vụ thưa nhất; 0 là đủ
function thieuNo(S){const g=S.trai.nghi,can=g.giaDinh==null?laiNghi(S)+GIA_DINH+CAI_TAO.so.gia:0;return Math.max(0,can+VON_VU-S.trai.money-DEBT)}
const banDuoc=S=>{const t=S.trai;return{fans:Math.max(0,t.fans-FANS_GOC),gen:t.gen,net:t.net}}; // số món còn bán được
const giaBanHet=S=>Object.entries(banDuoc(S)).reduce((a,[k,n])=>a+n*GIA_TB[k]*BAN_LAI,0);
// xem nợ rồi chọn bước: đủ thì đi tiếp, thiếu thì qua bảng ba lựa chọn
function xetNo(S){const g=S.trai.nghi;g.buoc=thieuNo(S)?'nosau':g.giaDinh==null?'caitao':'so'}
const ungDuoc=S=>!S.trai.daUng&&thieuNo(S)<=UNG; // chú ứng xong thì có đủ nuôi vụ 60 con/m² không
function ungVon(S){const t=S.trai;if(t.nghi?.buoc!='nosau'||!thieuNo(S)||!ungDuoc(S))return;t.money+=UNG;t.daUng=1;t.nghi.ung=UNG;xetNo(S)}
function banTB(S,k){const t=S.trai,v=GIA_TB[k]*BAN_LAI;if(!['nosau','banbot'].includes(t.nghi?.buoc)||!thieuNo(S)||!banDuoc(S)[k])return;t[k]--;t.money+=v;t.chi.ban+=v;t.nghi.ban+=v}
const duKy=S=>duTien(S,laiNghi(S)+GIA_DINH+CAI_TAO.ky.gia+VON_VU); // làm kỹ xong còn đủ nuôi vụ sau không
function traChiPhi(S,k){const t=S.trai,g=t.nghi;if(g?.buoc!='caitao')return;
 Object.assign(g,{buoc:'so',lai:laiNghi(S),giaDinh:GIA_DINH,caiTao:k,tienCaiTao:CAI_TAO[k].gia});t.money-=g.lai+g.giaDinh+g.tienCaiTao;t.chi.lai+=g.lai;t.chi.giaDinh+=g.giaDinh;t.chi.caiTao+=g.tienCaiTao}
// chép trại lúc chuẩn bị thả vụ, để thua thì chơi lại được; lịch sử vụ thì lấy ở trại hiện tại cho khỏi lưu hai lần
const chepTrai=t=>{const c=JSON.parse(JSON.stringify(t));delete c.su;return c};
// quay về lúc chuẩn bị vụ vừa thua (sổ nghỉ vụ): tiền, nợ, thiết bị như trước khi thả. Vụ 1 thì không có gì để quay về
function choiLai(S){if(!S.dau)return 0;const su=S.trai.su.filter(v=>v.vu<=S.dau.soVu);S.trai={...JSON.parse(JSON.stringify(S.dau)),su};S.trai.nghi.buoc='so';return 1}
function thaVu(S,d){const t=S.trai,g=t.nghi,dau=chepTrai(t);t.soVu++;t.nghi=null;const N=newGame(d,t,g.caiTao);N.w0=N.w;N.cost.xuly+=g.xuly;N.dauTu=g.dauTu;N.dau=dau;if(g.ung)N.ung={tien:g.ung,con:g.ung};return N}
const duGiong=(S,d)=>S.trai.nghi.ung?d==60:duTien(S,tienGiong(d)-tienGiong(60)+VON_VU); // thả được mật độ này không; chú Sáu chỉ ứng cho vụ thưa
const duTien=(S,c)=>S.trai.money-c>=-DEBT; // mua thêm c triệu thì còn trong hạn mức nợ
// k: 'xuly' là vật tư, tính vào chi phí vụ; 'dauTu' là thiết bị, tính là đầu tư của trại
function ghiMua(S,c,k){const t=S.trai;t.money-=c;if(k=='dauTu')t.dauTu+=c;(t.nghi||(k=='dauTu'?S:S.cost))[k]+=c}

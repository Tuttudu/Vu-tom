/* ================= VIỆC NHỜ (phần tính toán và lời thoại, không dính gì tới hình ảnh) ================= */
// Cô Ba, chú Sáu, anh Tư thỉnh thoảng nhờ một việc. Bỏ qua hết vẫn chơi bình thường. Mọi con số ở file này là ƯỚC LƯỢNG để chơi.
const VIEC_MOI=2,VIEC_NHAN=3; // cùng lúc có tối đa mấy việc mới, nhận tối đa mấy việc
const NGHI_NHO=4; // trễ hẹn thì người đó mấy ngày không nhờ nữa
const CHIEU=16; // việc buổi chiều tối: từ giờ này mới giao đồ được
const LICH_CACH=[2,3,4,4,5,6],LICH_DOI=.35; // cách mấy ngày mới có người nhờ; khả năng một ngày có hai việc
const GIA_HON=1.1,KG_THU=300; // chú Sáu gom hàng: giá so với giá hôm đó, số ký
const TEN_NGUOI={ba:'Cô Ba',sau:'Chú Sáu',tu:'Anh Tư'};
const TRE_HEN={ba:'Cô Ba nhắn: thôi khỏi con ơi, cô kiếm chỗ khác được rồi.',sau:'Chú Sáu nhắn: trễ rồi con, chú tính đường khác rồi nghen.',tu:'Anh Tư nhắn: không kịp thì thôi em, để anh tự xoay.'};
/* Mỗi mẫu việc:
   nguoi: ai nhờ; giao: giao cho ai (mặc định là người nhờ); ten: tên việc; mo: lời nhờ; xong: lời cám ơn của người nhận
   gio: từ mấy giờ mới có lời nhờ; cho: lời nhờ còn mấy ngày thì thôi; han: được mấy ngày để làm (0 là trong ngày); tu: từ mấy giờ mới giao được
   tien: trả công, triệu đồng; qua: quà bằng vật tư; lu: 1 là việc dùng đồ từ lú, cần n món thỏa hop(c)
   bao(S): câu ghi lại đã báo gì cho người nhờ, chỉ dùng số ước lượng; khoe: 1 là chỉ nhờ khi ao anh Tư không bệnh
   uu: việc hiếm có dịp nên được chọn trước; kho: việc khó xử, giúp thì ao mình thiệt
   can(v): cần gì, viết cho người chơi; nut(v): chữ trên nút giao; duoc(S): lúc này người chơi có làm nổi không; them(S,v): số liệu riêng lúc nhờ; nhan(S,v): lúc nhận
   ket(S,v): còn kẹt chuyện gì mà chưa giao được, chuỗi rỗng là giao được; lam(S,v): làm gì lúc giao, trả về tiền cộng thêm */
const du=(S,v)=>doGiao(S,v).length>=VIEC[v.k].n;
const doGiao=(S,v)=>{const m=VIEC[v.k];return S.lu.gio.map((c,i)=>[c,i]).filter(([c])=>m.hop(c)).sort((a,b)=>giaDo(a[0])-giaDo(b[0])).slice(0,m.n)}; // lấy món rẻ trước
const lonThuong=k=>c=>c.k==k&&!c.nho;
const VIEC={
 cua:{nguoi:'ba',ten:'Cua cho đám giỗ',lu:1,n:2,hop:lonThuong('cua'),gio:0,cho:2,han:6,tu:CHIEU,tien:.5,
  mo:'Sắp tới đám giỗ ba cô, hồi còn sống ba mê cua rang me dữ lắm. Cua chợ bữa nay toàn cua ốp, bẻ ra nước không hà. Con có đặt lú ngoài kênh, dính con nào chắc thịt thì để cho cô 2 con nghen.',
  xong:'Trời, cua chắc nịch! Ba cô mà còn chắc cười khà khà. Cầm chút tiền mồi nghen, đừng có đẩy qua đẩy lại.',can:()=>'2 con cua, không lấy con nhỏ',nut:()=>'Đưa 2 con cua'},
 oc:{nguoi:'ba',ten:'Nồi ốc luộc sả',lu:1,n:2,hop:c=>c.k=='oc',gio:0,cho:2,han:7,tu:CHIEU,tien:.25,
  mo:'Con Út nhà cô đi học xa, mấy bữa nữa về thăm nhà. Nó điện hỏi có đúng một câu: "Má ơi, có ốc luộc sả chưa?" Cô mắc coi tiệm ra kênh không được, con gom giùm cô chừng 2 mớ ốc nghen.',
  xong:'Ốc mập dữ thần! Để cô ngâm nước vo gạo cho nhả bùn, nó về tới nhà là có cái để giành với thằng anh.',can:()=>'2 mớ ốc',nut:()=>'Đưa 2 mớ ốc'},
 cam:{nguoi:'ba',giao:'tu',ten:'Bao cám cho anh Tư',khoe:1,gio:15,cho:0,han:1,tu:0,tien:.15,
  mo:'Thằng Tư điện qua nãy giờ mà cô kẹt khách, xe thì xẹp bánh. Ao nó hết cám từ trưa, tôm đói là cắn nhau chớ không giỡn đâu. Con có đi ngang chòi thì vác giùm cô một bao.',
  xong:'Trời đất, hên quá có em! Nãy giờ đứng ngó ao mà ruột như lửa đốt. Cô Ba có gởi tiền công nè, cất đi.',can:v=>v.vac?'đang vác bao cám, đem tới chòi anh Tư':'lấy bao cám ở tiệm cô Ba, đem tới chòi anh Tư',nut:()=>'Đưa bao cám',
  nhan:(S,v)=>{v.vac=0},ket:(S,v)=>v.vac?'':'Chưa lấy bao cám ở tiệm cô Ba'},
 tom:{nguoi:'sau',ten:'Bữa nhậu ra mắt',lu:1,n:2,hop:lonThuong('tom'),gio:0,cho:2,han:8,tu:CHIEU,tien:.45,
  mo:'Con gái chú sắp dắt bạn trai về ra mắt. Chú làm mặt ngầu vậy chớ trong bụng hồi hộp hơn nó nữa. Có mấy con tôm càng nướng muối ớt thì còn có chuyện mà nói, chớ ngồi ngó nhau kỳ lắm.',
  xong:'Tôm này nướng lên thì thằng nhỏ hết đường chê! Mà nó uống dở là chú không gả đâu nghen. Nói chơi thôi, cầm tiền nè.',can:()=>'2 con tôm càng, không lấy con nhỏ',nut:()=>'Đưa 2 con tôm càng'},
 hang:{nguoi:'sau',ten:'Chuyến hàng hụt ký',gio:0,cho:2,tu:0,tien:0,
  mo:v=>`Nhà máy thiếu hàng cho đủ chuyến, hối chú muốn cháy máy. Gom khắp xóm còn hụt ${KG_THU} ký, trễ là họ phạt chú chết. Tôm con mà lên được size ${v.size} thì cho chú kéo trước một mớ, chú trả hơn giá ngoài 10%.`,
  xong:'Đủ chuyến rồi, hú hồn! Bữa nào rảnh ghé chú, chú nợ con một ly cà phê đá.',can:v=>`${KG_THU} kg tôm trong ao, size ${v.size} hoặc tôm to hơn`,nut:()=>`Cho chú kéo ${KG_THU} kg, giá hơn 10%`,
  uu:4,duoc:S=>S.day>=10&&S.day<=16&&!S.sick&&S.estN*mucTieu(HAN_HANG)/1000>=KG_THU*2,
  them:(S,v)=>{v.size=Math.ceil(1000/(mucTieu(HAN_HANG)*.92)/5)*5;v.han=HAN_HANG},
  ket:(S,v)=>Math.round(1000/S.w)>v.size?`Tôm mới size ${Math.round(1000/S.w)}, chưa tới size ${v.size}`:bio(S)*.97<KG_THU*1.25?`Trong ao không đủ ${KG_THU} kg để kéo`:'',
  lam:S=>{const r=sell(S,KG_THU/(bio(S)*.97)),them=r.v*(GIA_HON-1);S.income+=them;S.trai.money+=them;S.health-=5;return r.v-r.tru+them}},
 chai:{nguoi:'sau',ten:'Ước tôm cho nhà máy',gio:0,cho:2,han:3,tu:0,tien:.3,
  mo:'Nhà máy hỏi ao con còn chừng bao nhiêu tôm để chừa xe. Size thì chú ngó là biết, chớ nhiều ít dưới nước chú đâu dám nói đại. Nói hụt thì mất mối, nói dư thì mất mặt. Bữa nào con quăng chài thì ghé nói chú một tiếng cho chú tính xe.',
  xong:'Rồi, ghi vô sổ liền. Có con số thiệt trong tay, nói chuyện nó cũng chắc bụng hẳn. Cầm tiền cà phê nè.',can:()=>'quăng một mẻ chài rồi ghé nói chú biết',nut:()=>'Nói cho chú nghe ao còn chừng bao nhiêu tôm',bao:S=>`Đã báo: ao còn chừng ${Math.round(S.estN/1000)} nghìn con.`,
  duoc:S=>S.day>=5&&!(S.day-S.sampled<3),ket:(S,v)=>S.sampled>=v.ngay?'':'Chưa quăng chài'},
 muong:{nguoi:'tu',ten:'Cái mương của thằng cu',lu:1,n:2,hop:c=>!!c.nho,gio:0,cho:2,han:5,tu:CHIEU,tien:.25,
  mo:'Thằng cu nhà anh coi tivi xong đòi làm trại cua cá, đào sẵn sau hè cái mương nhỏ bằng manh chiếu. Nó canh cả ngày mà dưới mương có mỗi con nòng nọc. Em kéo lú dính con nhỏ thì khoan thả, để cho nó 2 con nuôi chơi, lớn anh đem trả lại kênh.',
  xong:'Nó đặt tên hết trơn rồi, con này tên Tèo, con kia tên Tèo Em. Tối nay chắc nó ngủ luôn ngoài mương.',can:()=>'2 con nhỏ, con gì cũng được',nut:()=>'Đưa 2 con nhỏ'},
 bu:{nguoi:'tu',ten:'Vụ cá với chú Sáu',lu:1,n:1,hop:c=>!!c.to||!!HIEM[c.k],gio:0,cho:2,han:6,tu:CHIEU,tien:.55,
  mo:'Hôm qua anh lỡ nổ với ông Sáu là kênh mình có con bự bằng bàn tay xòe. Ổng cười anh nguyên buổi, còn cá luôn một chầu cà phê. Em ngâm lú lâu lâu, có con nào bự thiệt là bự thì cứu anh một bàn.',
  xong:'Đó! Để anh xách qua dí sát mặt ổng, coi còn cười nổi không! Tiền nè, thắng chầu cà phê anh tính em một ly.',can:()=>'1 con bự, cua cá tôm gì cũng được; ngâm lú từ hai đêm trở lên mới có',nut:()=>'Đưa con bự'},
 oxy:{nguoi:'tu',ten:'Oxy viên trong đêm',khoe:1,gio:17,cho:0,han:0,tu:0,tien:.5,
  mo:'Em ơi, tôm anh nổi đầu trắng góc ao rồi! Oxy viên thì hết sạch, mà anh bỏ ao chạy đi mua thì không kịp. Anh biết đêm nay ao em cũng cần, nhưng em còn dư gói nào thì sang cho anh một gói với.',
  xong:'Êm rồi em ơi, tụi nó chịu lặn xuống rồi. Trong túi còn nhiêu đây anh gởi đỡ, ơn này anh nhớ.',can:()=>'1 gói oxy viên, trước khi đi ngủ',nut:()=>'Đưa 1 gói oxy viên',
  duoc:S=>S.day>=7&&(S.trai.item.oxy>0||duTien(S,1)),kho:1,ket:S=>S.trai.item.oxy>0?'':'Hết oxy viên, ghé cô Ba mua thêm',lam:S=>{S.trai.item.oxy--;return 0}},
 ga:{nguoi:'tu',ten:'Ba con gà nhảy rào',gio:CHIEU,cho:0,han:0,tu:0,tien:0,qua:'voi',
  mo:'Vợ anh mới mở cửa chuồng một cái là 3 con gà nhảy rào qua đất em hết trơn. Anh chạy theo thì nó tưởng giỡn, càng rượt càng khoái. Sụp tối là chồn nó rinh, em lùa về giùm anh với.',
  xong:'Đủ ba con, không rụng cọng lông nào! Bả đếm mà thiếu là tối nay anh ngủ chòi luôn. Lấy gói vôi này về xài nghen.',can:v=>v.ga?.length?`chạy lại gần cho gà bay về, còn ${v.ga.length} con`:'gà về đủ, ghé nói anh Tư một tiếng',nut:()=>'Báo gà về đủ',
  nhan:(S,v)=>{const c=[...CHO_GA];v.ga=[0,1,2].map(()=>c.splice(rViec(S)*c.length|0,1)[0])},ket:(S,v)=>v.ga.length?`Còn ${v.ga.length} con chưa về`:''},
 quat:{nguoi:'tu',ten:'Mượn quạt một đêm',khoe:1,gio:17,cho:0,han:0,tu:0,tien:0,qua:'vs',
  mo:'Dàn quạt của anh cháy mô tơ, khét lẹt nguyên cái chòi. Thợ hẹn sáng mai mới tới mà ao anh đang dày tôm. Em cho anh mượn một dàn tới sáng được không? Ao em căng quá thì thôi, anh không dám ép.',
  xong:'Anh khiêng về gắn liền đây. Sáng sớm anh trả tận bờ, còn gói vi sinh này em cầm trước cho anh vui.',can:()=>'cho mượn 1 dàn quạt đêm nay, sáng mai trả',nut:()=>'Cho mượn 1 dàn quạt',
  duoc:S=>S.day>=8&&S.trai.fans>=2&&!S.outage,kho:1,ket:S=>S.trai.fans<2?'Ao chỉ còn một dàn quạt':'',lam:S=>{S.trai.fans--;S.on=Math.min(S.on,S.trai.fans);S.viec.muon=1;return 0}}};
const HAN_HANG=21; // hàng của chú Sáu phải giao trước ngày 22
const CHO_GA=[[150,300],[250,386],[404,388],[330,170],[440,172],[560,210],[300,462],[180,240]]; // chỗ gà chạy lạc
// phần theo vụ. hat: hạt giống riêng cho lịch nhờ, để không làm lệch may rủi của ao; lich: những ngày có người nhờ (hai lần là hai việc)
// moi: việc đang chờ nhận {k, ngay, het: ngày cuối nhận được}; nhan: việc đã nhận {k, ngay, han: ngày cuối giao được}; da: các mẫu đã nhờ trong vụ; nghi: ai không nhờ nữa tới ngày nào; muon: số dàn quạt đang cho mượn; tien: tiền công của vụ
function moiViec(S){const hat=[...S.wx.join()+S.d+S.trai.soVu].reduce((a,c)=>(a*31+c.charCodeAt(0))%2147483647,7)||1,v=S.viec={hat,lich:[],moi:[],nhan:[],da:[],nghi:{ba:0,sau:0,tu:0},muon:0,tien:0,xong:0};
 for(let d=S.day+1+(rViec(S)*2|0);d<=LAST-3;d+=LICH_CACH[rViec(S)*LICH_CACH.length|0]){v.lich.push(d);if(rViec(S)<LICH_DOI)v.lich.push(d)}return v}
const rViec=S=>(S.viec.hat=S.viec.hat*16807%2147483647)/2147483647;
const loiMo=v=>{const m=VIEC[v.k].mo;return typeof m=='function'?m(v):m};
const nguoiNhan=v=>VIEC[v.k].giao||VIEC[v.k].nguoi;
const tuBenh=(S,k)=>!!VIEC[k].khoe&&S.neighbor>0; // ao anh Tư đang bệnh thì mấy việc này không ra
// việc này có nên nhờ lúc này không: chưa nhờ trong vụ, người đó không giận và không đang nhờ việc khác, còn đủ ngày, làm nổi
const nenNho=(S,k)=>{const m=VIEC[k],v=S.viec;return!tuBenh(S,k)&&!v.da.includes(k)&&v.nghi[m.nguoi]<S.day&&![...v.moi,...v.nhan].some(x=>VIEC[x.k].nguoi==m.nguoi)&&S.day+m.cho+(m.han||0)<LAST&&(!m.lu||S.day>=2)&&(!m.duoc||m.duoc(S))};
function nhoViec(S,k){const v={k,ngay:S.day,het:S.day+VIEC[k].cho};VIEC[k].them?.(S,v);S.viec.moi.push(v);S.viec.da.push(k);return v}
// chọn việc cho sáng nay theo lịch; việc khó xử thì canh đúng đêm ao mình cũng căng oxy
function sinhViec(S){for(const d of S.viec.lich)if(d==S.day&&S.viec.moi.length<VIEC_MOI){const ks=Object.keys(VIEC).filter(k=>nenNho(S,k));if(!ks.length)return;
 const cang=ks.some(k=>VIEC[k].kho)&&(S.outage||forecast(S,advise(S)*2)<4.2),w=ks.map(k=>VIEC[k].kho?cang?4:.5:VIEC[k].uu||1);let r=rViec(S)*w.reduce((a,b)=>a+b,0);nhoViec(S,ks.find((k,i)=>(r-=w[i])<0)||ks[0])}}
const viecThay=S=>S.viec.moi.filter(v=>S.h>=VIEC[v.k].gio&&!tuBenh(S,v.k)); // việc mới đã tới giờ người ta nhờ
function nhanViec(S,v){const q=S.viec,i=q.moi.indexOf(v);if(i<0||q.nhan.length>=VIEC_NHAN)return 0;q.moi.splice(i,1);v.ngay=S.day;v.han??=S.day+VIEC[v.k].han;VIEC[v.k].nhan?.(S,v);q.nhan.push(v);return 1}
const boViec=(S,v)=>{S.viec.moi=S.viec.moi.filter(x=>x!=v)}; // từ chối thì thôi, không ai giận
// còn kẹt gì mà chưa giao được; rỗng là giao liền được
function ketViec(S,v){const m=VIEC[v.k];return m.lu&&!du(S,v)?`Trong giỏ mới có ${doGiao(S,v).length}/${m.n}`:m.ket?.(S,v)||(S.h<m.tu?`Có đủ rồi, từ ${m.tu} giờ mới giao được`:'')}
function tienViec(S,x){S.trai.money+=x;S.trai.chi.viec+=x;S.viec.tien+=x}
function giaoViec(S,v){const m=VIEC[v.k];if(!S.viec.nhan.includes(v)||ketViec(S,v))return null;if(m.lu){const i=doGiao(S,v).map(x=>x[1]);S.lu.gio=S.lu.gio.filter((_,j)=>!i.includes(j))}
 const them=m.lam?.(S,v)||0;if(m.tien)tienViec(S,m.tien);if(m.qua)S.trai.item[m.qua]++;S.viec.nhan=S.viec.nhan.filter(x=>x!=v);S.viec.xong++;return{tien:m.tien+them,qua:m.qua,bao:m.bao?.(S)}}
function traQuat(S){if(S.viec.muon){S.trai.fans+=S.viec.muon;S.viec.muon=0;return 1}return 0}
// chạy mỗi đêm sau khi đã sang ngày mới: trả quạt, xét trễ hẹn, bỏ lời nhờ cũ, có việc mới thì báo
function demViec(S,log){const q=S.viec;if(traQuat(S))log.push('Anh Tư đã trả dàn quạt, gắn lại y chỗ cũ.');
 for(const v of q.nhan)if(S.day>v.han){const n=VIEC[v.k].nguoi;q.nghi[n]=S.day+NGHI_NHO-1;log.push(TRE_HEN[n])}
 q.nhan=q.nhan.filter(v=>S.day<=v.han);q.moi=q.moi.filter(v=>S.day<=v.het);sinhViec(S);
 const m=viecThay(S).filter(v=>v.ngay==S.day);if(m.length)log.push(`${m.map(v=>TEN_NGUOI[VIEC[v.k].nguoi]).join(' và ')} có chuyện muốn nhờ, coi ở bảng tin.`)}
// hết vụ: ai đang nhờ dở thì thôi, không tính trễ
function donViec(S){traQuat(S);S.viec.moi=[];S.viec.nhan=[]}
const chuaDo=S=>S.viec.nhan.filter(v=>VIEC[v.k].lu&&doGiao(S,v).length); // việc cần chừa đồ trong giỏ
// bản lưu trước v7 chưa có việc nhờ
function themViec(s){for(const t of[s.trai,s.dau])if(t)t.chi.viec=0;moiViec(s);if(s.over||s.trai.nghi)s.viec.lich=[]}

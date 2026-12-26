/* ================= NGHỈ VỤ (các màn giữa hai vụ) ================= */
// mỗi bước một màn, vẽ lại được hoàn toàn từ bản lưu; các màn không tự trừ tiền
const NGHI={can:manCan,ketqua:manKetQua,caitao:manCaiTao,so:manSo,coba:shopUI,matdo:manMatDo};
const moBuoc=()=>{save();NGHI[S.trai.nghi.buoc]()},toiBuoc=b=>()=>{S.trai.nghi.buoc=b;moBuoc()};
const tienTui=()=>S.trai.money<0?`Đang nợ cô Ba ${mon(-S.trai.money)}`:`Trong túi còn ${mon(S.trai.money)}`;
// kéo lưới thu hết: cân thật rồi mới tổng kết. Tiền tính theo số thật.
function keoLuoi(){lenCan(S);snd('coin');moBuoc()}
function manCan(){const c=S.trai.nghi.can;
 say('Lên cân',`Ước ${num(c.uoc)} kg, cân thật ${num(c.kg)} kg.\nChú Sáu trả ${num(c.p)}k một ký, tổng cộng ${mon(c.v)}.`,[['Xem tổng kết',()=>finish()]],sauS);$('dstop').hidden=true}
function finish(lost){chotVu(S,lost);snd(profit(S)>0?'win':'bad');moBuoc()}
// bảng so vụ vừa rồi với vụ trước và vụ lời nhất trong các vụ trước
function soSanh(){const su=S.trai.su,v=su.at(-1),cu=su.slice(0,-1);if(!cu.length)return'<div class="ghi">Vụ đầu tiên của trại, chưa có vụ nào để so.</div>';
 const hay=cu.reduce((a,b)=>b.loi>a.loi?b:a),cot=[v,cu.at(-1),hay],hang=(n,f)=>`<tr><th>${n}</th>${cot.map(x=>`<td>${f(x)}</td>`).join('')}</tr>`;
 return(v.loi>hay.loi?'<div class="ghi">Vụ lời nhất từ trước tới giờ!</div>':'')+`<table class="ss"><tr><th></th><th>Vụ này</th><th>Vụ trước</th><th>Tốt nhất</th></tr>${hang('Vụ số',x=>x.vu)}${hang('Lời lỗ, tr',x=>num(x.loi).replace('-','−'))}${hang('Con/m²',x=>x.d)}${hang('Số ngày',x=>x.ngay)}${hang('Size',x=>x.sap?'sập ao':x.size)}${hang('Bán, kg',x=>num(x.kg))}</table>`}
function manKetQua(){
 const lost=S.trai.su.at(-1).sap,p=profit(S),c=S.cost,mx=Math.max(S.income,...Object.values(c),1);
 const rank=lost?'Sập ao':p>220?'Vua tôm':p>140?'Trúng đậm':p>60?'Có của ăn của để':p>0?'Huề vốn, có dư chút đỉnh':'Vụ này lỗ';
 const row=(n,v,k='')=>`<div class="cost ${k}"><span>${n}</span><i style="width:${v/mx*100}%"></i><span>${mon(v).replace(' triệu',' tr')}</span></div>`;
 say(rank,lost?`Ao chết trắng ở ngày ${S.day}. ${S.sick=='dom'?'Gặp đốm trắng thì thu càng sớm càng giữ được tiền.':'Phần lớn tôm chết vì ngộp hoặc khí độc: thêm quạt và lo đáy ao sớm hơn.'}`:`${S.day} ngày, mật độ ${S.d} con/m², tôm về size ${num(1000/S.w)}. Bán được ${num(S.sold)} kg, hệ số thức ăn ${dec(S.kg/Math.max(1,S.sold),2)}.`,
 [['Qua phần nghỉ vụ',toiBuoc('caitao')],['Chép kết quả',()=>{const t=`Vụ Tôm: ${rank}. Thả ${S.d} con/m², ${S.day} ngày, ${p>=0?'lời':'lỗ'} ${mon(Math.abs(p))}, đầu tư thiết bị ${mon(S.dauTu)}.`,ghi=x=>{$('dopts').children[1].firstChild.data=x};navigator.clipboard?.writeText(t).then(()=>ghi('Đã chép'),()=>ghi(t))},'',0,1]],null,1,1);
 $('dextra').innerHTML=`<div class="hai"><div class="${p<0?'lo':''}">${p>=0?'Lời':'Lỗ'} vụ này<b>${mon(Math.abs(p))}</b><small>chưa tính thiết bị</small></div><div>Đầu tư thiết bị<b>${mon(S.dauTu)}</b><small>vụ sau xài tiếp</small></div></div><div>`+row('Tiền bán tôm',S.income,'in')+row('Thức ăn',c.an)+row('Tôm giống',c.giong)+row('Điện',c.dien)+row('Xử lý nước',c.xuly)+row('Lãi nợ',c.lai)+'</div>'+soSanh()}
const dongSo=(n,v,k='')=>`<div class="${k}"><span>${n}</span><b>${mon(v)}</b></div>`;
function manCaiTao(){
 const m=S.trai.money,{ky,so}=CAI_TAO,sau=k=>m-GIA_DINH-k.gia,con=k=>{const v=sau(k);return v<0?`Trừ xong còn nợ ${mon(-v)}`:`Trừ xong còn ${mon(v)}`},chon=k=>()=>{traChiPhi(S,k);snd('coin');moBuoc()};
 say('Nghỉ vụ','Bán tôm xong thì lo cho nhà, rồi dọn ao cho vụ sau. Hai khoản này tính riêng, không nằm trong lời lỗ của vụ.',[
 [`Cải tạo kỹ · ${mon(ky.gia)}`,chon('ky'),`Hút bùn, phơi đáy, rải vôi: vụ sau đáy sạch như ao mới. ${con(ky)}`,!duTien(S,GIA_DINH+ky.gia)],
 [`Làm sơ sài · ${mon(so.gia)}`,chon('so'),`Rẻ hơn ${mon(ky.gia-so.gia)}, vụ sau đáy dơ và dễ bệnh hơn. ${con(so)}`]],null,0,1);
 $('dextra').innerHTML=`<div class="so">${dongSo(m<0?'Đang nợ cô Ba':'Tiền sau vụ vừa rồi',Math.abs(m))}${dongSo('Chi phí gia đình 3 tháng',-GIA_DINH)}${dongSo('Cải tạo ao','').replace(/<b>.*<\/b>/,'<b>chọn bên dưới</b>')}</div>`;
 canhBao(`Làm sơ sài thì vụ sau thả xuống đáy đã dơ gấp ${dec(so.day/ky.day)} lần, mau sinh khí độc và phân trắng. Mầm bệnh còn sót: cứ 100 vụ thì thêm chừng ${num((1-(1-so.mam)**(LAST-5))*100)} vụ dính đốm trắng.`)}
function manSo(){const t=S.trai,g=t.nghi;
 say('Sổ nghỉ vụ',`Ao đã cải tạo ${CAI_TAO[g.caiTao].ten}. Mua sắm trước, hay chọn mật độ rồi thả vụ ${t.soVu+1}?`,[['Ghé cô Ba mua sắm',toiBuoc('coba')],[`Chọn mật độ, thả vụ ${t.soVu+1}`,toiBuoc('matdo')]],null,0,1);
 $('dextra').innerHTML=`<div class="so">${dongSo(g.dau<0?'Nợ sau vụ vừa rồi':'Tiền sau vụ vừa rồi',g.dau)}${dongSo('Chi phí gia đình',-g.giaDinh)}${dongSo('Cải tạo ao '+CAI_TAO[g.caiTao].ten,-g.tienCaiTao)}${g.xuly?dongSo('Vật tư cho vụ sau',-g.xuly):''}${g.dauTu?dongSo('Đầu tư thiết bị',-g.dauTu):''}${dongSo(t.money<0?'Đang nợ cô Ba':'Còn lại',Math.abs(t.money),'tong')}<p>Trại có ${t.fans} dàn quạt${t.gen?', máy phát điện':''}${t.net?', lưới chắn cò':''}. Vật tư: ${t.item.vs} vi sinh, ${t.item.voi} vôi, ${t.item.oxy} oxy viên.</p></div>`}
// các mức mật độ, dùng cho cả lúc mở trại lẫn lúc thả vụ sau
const MAT_DO=[[60,'Thả thưa','Dễ thở, hợp vụ đầu'],[120,'Vừa phải','Cần mua thêm quạt về cuối vụ'],[200,'Thả dày','Phải lo oxy, đáy ao và nợ mỗi ngày'],[300,'Liều mạng','Một đêm cúp điện là xong']];
function manMatDo(){const co=MAT_DO.some(([d])=>duTien(S,tienGiong(d)));
 say('Thả bao nhiêu tôm?',`Vụ ${S.trai.soVu+1}. ${tienTui()}. Chọn xong là thả liền.`,[...MAT_DO.map(([d,n,s])=>[`${n} · ${d} con/m²`,()=>{S=thaVu(S,d);vaoVu()},`Giống ${mon(tienGiong(d))}. ${duTien(S,tienGiong(d))?s:'Cô Ba không cho nợ thêm'}`,!duTien(S,tienGiong(d))]),['Quay lại sổ',toiBuoc('so')],...co?[]:[['Mở trại mới',start,'Bỏ trại này, làm lại từ đầu']]],null,1,1);
 if(!co)canhBao(`Nợ đã đụng hạn mức ${DEBT} triệu, không đủ tiền mua giống.`)}
// vụ vừa tạo xong (trại mới hoặc vụ sau): đặt người chơi về chỗ cũ rồi lưu
function vaoVu(){const v=S.trai.soVu;me={x:140,y:176,d:0,f:0};birds.length=0;save();hud();
 say(v>1?`Vụ ${v}, ngày đầu tiên`:'Ngày đầu tiên',`Đã thả ${num(S.d)} nghìn con xuống ao 1.000 m². ${tienTui()}.\nNhìn ô xanh góc trái để biết việc cần làm.`,[['Bắt đầu'],['Xem cách chơi',how]])}
function hetVu(){say('Hết vụ','Tới lịch thu tôm. Chú Sáu tới kéo lưới thu toàn bộ.',[['Thu tôm',keoLuoi]])}
// mở bản lưu: về đúng chỗ đang dở, kể cả giữa lúc nghỉ vụ
function tiepTuc(){$('title').hidden=true;hud();if(S.trai.nghi)NGHI[S.trai.nghi.buoc]();else if(S.day>LAST)hetVu()}

/* ================= NGHỈ VỤ (các màn giữa hai vụ) ================= */
// mỗi bước một màn, vẽ lại được hoàn toàn từ bản lưu; các màn không tự trừ tiền
const NGHI={can:manCan,ketqua:manKetQua,nosau:manNoSau,banbot:manBanBot,traao:manTraAo,doitrai:manDoiTrai,caitao:manCaiTao,so:manSo,coba:shopUI,matdo:manMatDo};
const moBuoc=()=>{if(['caitao','so','coba','matdo'].includes(S.trai.nghi.buoc)&&thieuNo(S))xetNo(S);save();NGHI[S.trai.nghi.buoc]()},toiBuoc=b=>()=>{S.trai.nghi.buoc=b;moBuoc()};
const tienTui=()=>S.trai.money<0?`Đang nợ cô Ba ${mon(-S.trai.money)}`:`Trong túi còn ${mon(S.trai.money)}`;
// kéo lưới thu hết: cân thật rồi mới tổng kết. Tiền tính theo số thật.
function keoLuoi(){lenCan(S);keu('tien');moBuoc()}
function manCan(){const c=S.trai.nghi.can;
 say('Lên cân',`Ước ${num(c.uoc)} kg, cân thật ${num(c.kg)} kg.\nChú Sáu trả ${num(c.p)}k một ký, tổng cộng ${mon(c.v)}.${c.tru?`\nTrừ tiền chú ứng ${mon(c.tru)}, còn nhận ${mon(c.v-c.tru)}.`:''}`,[['Xem tổng kết',()=>finish()]],sauS);$('dstop').hidden=true}
function finish(lost){chotVu(S,lost);keu(!lost&&profit(S)>0?'trungVu':'thuaVu');moBuoc()}
// lý do chính của vụ thua và một gợi ý cho vụ sau, theo khóa của lyDoLo
const LY_THUA={
 oxy:['Tôm bị ngộp, oxy ban đêm xuống quá thấp.','Trước khi ngủ coi dự báo oxy, dưới 3,5 thì bật thêm quạt. Quạt chạy hết rồi thì bớt cám cữ chiều.'],
 gas:['Khí độc từ đáy ao làm tôm yếu rồi chết.','Khí độc qua mức vàng thì tạt vi sinh, vài ngày xi phông đáy một lần.'],
 ph:['pH xuống thấp mà không kéo lên, tôm kiệt sức.','Trữ sẵn vôi. Mưa xong coi pH, thấy báo vàng là tạt liền.'],
 doi:['Bỏ cữ ăn nhiều, tôm đói và chậm lớn.','Cho đủ hai cữ mỗi ngày: sáng trước 14 giờ, chiều trước 21 giờ.'],
 thieu:['Rải ít cám hơn sức ăn, tôm về size nhỏ.','Vài ngày chài một mẻ cho sát số tôm, rồi rải theo mức sách khuyên.'],
 dom:['Dính đốm trắng, bệnh này không có thuốc.','Giữ sức tôm trên 70%, đừng thay nước lúc ao hàng xóm có bệnh. Thấy đốm trắng thì thu trong ngày.'],
 phan:['Phân trắng làm tôm bỏ ăn, chậm lớn.','Đừng để đáy dơ. Thấy phân trắng thì tạt vi sinh hai lần liền.'],
 co:['Cò ăn mất nhiều tôm.','Chạy lại đuổi cò, hoặc mua lưới chắn cò.'],
 mua:['Mưa lớn nhiều ngày, tôm ăn yếu nên chậm lớn.','Coi bảng tin, ngày mưa lớn thì bớt cám và lo pH, oxy.'],
 som:['Bán non, tôm còn nhỏ nên rẻ tiền.','Ao còn khỏe thì ráng nuôi tới ngày 28, 30. Tôm to giá cao hơn nhiều.'],
 gia:['Bán trúng lúc giá thấp.','Coi giá ở bảng tin mỗi ngày, gần cuối vụ gặp hôm được giá thì bán.'],
 du:['Cám dư nhiều, tốn tiền mà tôm không ăn.','Rải xong nhớ xem sàng, còn dư thì cữ sau bớt lại.'],
 lai:['Tiền lãi nợ ăn hết phần lời.','Vụ sau thả vừa phải, bớt mua chịu.'],
 phi:['Tiền giống, cám và điện nhiều hơn tiền bán tôm.','Chỉ bật đủ quạt cho oxy trên 4. Thả dày hơn một chút nếu ao đủ quạt.']};
const theLyDo=v=>{if(!v?.vi)return'';let[l,g]=LY_THUA[v.vi];if(v.vi=='dom'&&S.caiTao=='so')g+=' Ao này cải tạo sơ sài nên còn mầm bệnh, vụ sau dọn kỹ.';return`<div class="lydo"><p><b>Vì sao thua:</b> ${l}</p><p><b>Vụ sau:</b> ${g}</p></div>`};
// bảng so vụ vừa rồi với vụ trước và vụ lời nhất trong các vụ trước
function soSanh(){const su=S.trai.su,v=su.at(-1),cu=su.slice(0,-1);if(!cu.length)return'<div class="ghi">Vụ đầu tiên của trại, chưa có vụ nào để so.</div>';
 const hay=cu.reduce((a,b)=>b.loi>a.loi?b:a),cot=[v,cu.at(-1),hay],hang=(n,f)=>`<tr><th>${n}</th>${cot.map(x=>`<td>${f(x)}</td>`).join('')}</tr>`;
 return(v.loi>hay.loi?'<div class="ghi">Vụ lời nhất từ trước tới giờ!</div>':'')+`<table class="ss"><tr><th></th><th>Vụ này</th><th>Vụ trước</th><th>Tốt nhất</th></tr>${hang('Vụ số',x=>x.vu)}${hang('Lời lỗ, tr',x=>num(x.loi).replace('-','−'))}${hang('Con/m²',x=>x.d)}${hang('Số ngày',x=>x.ngay)}${hang('Size',x=>x.sap?'sập ao':x.size)}${hang('Bán, kg',x=>num(x.kg))}</table>`}
function manKetQua(){
 const lost=S.trai.su.at(-1).sap,p=profit(S),c=S.cost,mx=Math.max(S.income,...Object.values(c),1);
 const rank=lost?'Sập ao':p>220?'Vua tôm':p>140?'Trúng đậm':p>60?'Có của ăn của để':p>0?'Huề vốn, có dư chút đỉnh':'Vụ này lỗ';
 const row=(n,v,k='')=>`<div class="cost ${k}"><span>${n}</span><i style="width:${v/mx*100}%"></i><span>${mon(v).replace(' triệu',' tr')}</span></div>`;
 say(rank,lost?`Ao chết trắng ở ngày ${S.day}. Mất trắng tiền giống và tiền cám.`+(S.ung?.thieu?` Tiền chú Sáu ứng còn thiếu ${mon(S.ung.thieu)}, tính vào nợ.`:''):`${S.trai.su.at(-1).ngay} ngày, mật độ ${S.d} con/m², tôm về size ${num(1000/S.w)}. Bán được ${num(S.sold)} kg, hệ số thức ăn ${dec(S.kg/Math.max(1,S.sold),2)}.`,
 [['Qua phần nghỉ vụ',()=>{xetNo(S);moBuoc()}],['Chép kết quả',()=>{const t=`Vụ Tôm: ${rank}. Thả ${S.d} con/m², ${S.trai.su.at(-1).ngay} ngày, ${p>=0?'lời':'lỗ'} ${mon(Math.abs(p))}, đầu tư thiết bị ${mon(S.dauTu)}.`,ghi=x=>{$('dopts').children[1].firstChild.data=x};navigator.clipboard?.writeText(t).then(()=>ghi('Đã chép'),()=>ghi(t))},'',0,1]],null,1,1);
 $('dextra').innerHTML=`<div class="hai"><div class="${p<0?'lo':''}">${p>=0?'Lời':'Lỗ'} vụ này<b>${mon(Math.abs(p))}</b><small>chưa tính thiết bị</small></div><div>Đầu tư thiết bị<b>${mon(S.dauTu)}</b><small>vụ sau xài tiếp</small></div></div>${theLyDo(S.trai.su.at(-1))}<div>`+row('Tiền bán tôm',S.income,'in')+row('Thức ăn',c.an)+row('Tôm giống',c.giong)+row('Điện',c.dien)+row('Xử lý nước',c.xuly)+(c.lai>.04?row('Lãi nợ',c.lai):'')+'</div>'+(Math.abs(S.lu.tien)>.004?`<div class="ghi">Đặt lú ${S.lu.tien<0?'lỗ':'được thêm'} ${gia(Math.abs(S.lu.tien))}, tính riêng ngoài vụ tôm.</div>`:'')+(S.viec.xong?`<div class="ghi">Giúp bà con ${S.viec.xong} việc${S.viec.tien>.004?`, được ${gia(S.viec.tien)} tiền công`:''}.</div>`:'')+soSanh()}
const dongSo=(n,v,k='')=>`<div class="${k}"><span>${n}</span><b>${mon(v)}</b></div>`;
const cuoiVu=v=>dongSo(v<0?'Nợ sau vụ vừa rồi':'Tiền sau vụ vừa rồi',v);
const dongGoc=g=>cuoiVu(g.dau)+(g.ban?dongSo('Bán bớt thiết bị',g.ban):'')+(g.ung?dongSo('Chú Sáu ứng vốn',g.ung):'');
// sổ tính xem phần vay còn lại có đủ nuôi trọn một vụ 60 con/m² không
function soNo(){const g=S.trai.nghi,l=laiNghi(S),tra=g.giaDinh==null,thieu=thieuNo(S),con=DEBT+S.trai.money-(tra?l+GIA_DINH+CAI_TAO.so.gia:0);
 return`<div class="so">${dongGoc(g)}${tra?`${l?dongSo('Lãi nợ lúc nghỉ vụ',-l):''}${dongSo('Chi phí gia đình',-GIA_DINH)}${dongSo('Cải tạo ao, ít nhất',-CAI_TAO.so.gia)}`:''}${con<0?dongSo(`Vượt hạn mức ${DEBT} triệu`,-con,'tong do'):dongSo('Còn vay được',con,'tong')}${dongSo('Nuôi trọn vụ 60 con/m²',VON_VU)}${thieu?dongSo('Còn thiếu',thieu,'do'):'<div><span>Đủ nuôi vụ sau</span></div>'}</div>`}
// nợ quá sâu: ba lựa chọn, món nào không làm được thì khóa và nói vì sao
function manNoSau(){const t=S.trai,thieu=thieuNo(S),het=giaBanHet(S);
 say('Nợ sâu quá rồi',`Phần vay còn lại không đủ nuôi hết một vụ, thả xuống là giữa chừng hết cám. Vay thêm thì cô Ba lắc đầu. Tính sao đây?`,[
 [`Bán bớt thiết bị · tối đa ${mon(het)}`,toiBuoc('banbot'),!het?'Không còn món nào bán được':het+1e-9>=thieu?'Bán đủ là nuôi được vụ sau. Đồ cũ được nửa giá mua':`Bán hết vẫn thiếu, coi như bớt được phần nào. Đồ cũ được nửa giá mua`,!het],
 [`Chú Sáu ứng vốn · ${mon(UNG)}`,loiUng,t.daUng?'Chú ứng một lần rồi, không ứng nữa':ungDuoc(S)?`Chỉ một lần. Vụ sau thả 60 con/m², bán hết cho chú thấp hơn giá thị trường ${num(GIAM_UNG*100)}%, lúc bán trừ lại ${mon(UNG)}`:`Còn thiếu ${mon(thieu)}, chú ứng không đủ. Bán bớt đồ trước coi`,!ungDuoc(S)],
 ['Trả ao, xem tổng kết',toiBuoc('traao'),t.money<0?`Nghỉ nuôi, còn nợ cô Ba ${mon(-t.money)}`:'Nghỉ nuôi']],baS,0,1);$('dextra').innerHTML=soNo()}
// chú Sáu tự mở lời, gật đầu thì mới nhận tiền
function loiUng(){say('Chú Sáu',`Chú coi con nuôi có nghề, chẳng qua gặp vận xui. Chú ứng cho ${mon(UNG)}, thả thưa thôi, tới lứa bán cho chú thấp hơn giá ngoài ${num(GIAM_UNG*100)}%. Chú chỉ giúp được một lần này thôi nghen.`,[[`Nhận tiền chú ứng · ${mon(UNG)}`,()=>{ungVon(S);keu('tien');moBuoc()}],['Để tính lại đã',moBuoc]],sauS,0,1)}
// bán từng món cho tới khi đủ nuôi vụ sau, đủ rồi thì không cho bán nữa
function manBanBot(){const t=S.trai,thieu=thieuNo(S),co=banDuoc(S);
 say('Bán bớt thiết bị',thieu?`Cô Ba mua lại đồ cũ ${num(BAN_LAI*100)}% giá. Đủ nuôi vụ sau thì thôi, khỏi bán nữa.`:'Bán vậy là đủ rồi. Mấy món còn lại giữ xài tiếp.',
 thieu?[...Object.keys(GIA_TB).filter(k=>co[k]).map(k=>[`Bán ${TEN_TB[k]} · được ${mon(GIA_TB[k]*BAN_LAI)}`,()=>{banTB(S,k);keu('tien');moBuoc()},`Lúc mua ${mon(GIA_TB[k])}. `+(k=='fans'?`Đang có ${t.fans}, bán được ${co.fans} dàn, chừa ${FANS_GOC} dàn cho ao`:k=='gen'?'Bán rồi thì cúp điện quạt đứng':'Bán rồi thì phải chạy đuổi cò')]),['Quay lại',toiBuoc('nosau')]]:[['Đi tiếp',()=>{xetNo(S);moBuoc()}]],baS,0,1);$('dextra').innerHTML=soNo()}
function manTraAo(){const t=S.trai;
 say('Trả ao',`Vụ ${t.soVu} xong ${t.money<0?`còn nợ cô Ba ${mon(-t.money)}, hạn mức ${DEBT} triệu`:'tiền cạn gần hết'}. Không nuôi nổi vụ sau thì đành trả ao thôi.\nCô Ba nói: "Thôi đừng buồn con. Xứ này ai nuôi tôm mà chưa từng trắng tay một lần. Chừng nào muốn làm lại thì ghé cô."`,[['Xem tổng kết đời trại',toiBuoc('doitrai')],nutChoiLai(),...thieuNo(S)&&(giaBanHet(S)||ungDuoc(S))?[['Khoan, tính lại',toiBuoc('nosau')]]:[]],baS,0,1);$('dextra').innerHTML=theLyDo(t.su.at(-1))}
const nutChoiLai=()=>[`Chơi lại vụ ${S.trai.soVu}`,()=>{choiLai(S)?moBuoc():start()},S.dau?`Về lúc chuẩn bị vụ ${S.trai.soVu}: tiền, nợ, thiết bị như cũ`:'Về lúc mới mở trại'];
// bảng các vụ đã nuôi
const bangVu=su=>{const hay=su.reduce((a,b)=>b.loi>a.loi?b:a,su[0]);return`<table class="ss vu"><tr>${['Vụ','Con/m²','Ngày','Size','Lời lỗ, tr'].map(x=>`<th>${x}</th>`).join('')}</tr>${su.map(v=>`<tr class="${v.loi<0?'am':''}${v==hay&&v.loi>0?' hay':''}"><td>${v.vu}${v==hay&&v.loi>0?' ★':''}</td><td>${v.d}</td><td>${v.ngay}</td><td>${v.sap?'sập ao':v.size}</td><td>${num(v.loi).replace('-','−')}</td></tr>`).join('')}</table>`};
function tuThanhTich(){const su=S.trai.su;
 say('Tủ thành tích',su.length?`Vụ ${S.trai.soVu} đang nuôi. Các vụ đã xong, vụ lời nhất có ngôi sao:`:'Tủ còn trống trơn. Xong vụ đầu tiên thì có cái để ghi vô.',[['Đóng tủ',bed]],null,0,1);if(su.length)$('dextra').innerHTML=`<div class="dai">${bangVu(su)}</div>`}
function manDoiTrai(){const t=S.trai,c=t.chi,su=t.su,loi=su.reduce((a,v)=>a+v.loi,0),d=(n,v)=>Math.abs(v)>.04?dongSo(n,v):'';
 say('Tổng kết đời trại',`Trại trụ được ${su.length} vụ, ${num(su.reduce((a,v)=>a+v.ngay,0))} ngày, bán ${num(su.reduce((a,v)=>a+v.kg,0))} kg tôm.`,[nutChoiLai(),['Mở trại mới',start,'Bỏ trại này, làm lại từ đầu']],null,1,1);
 $('dextra').innerHTML=`<div class="dai">${bangVu(su)}</div><div class="so">${dongSo('Vốn mở trại',VON)}${dongSo(loi<0?'Lỗ các vụ cộng lại':'Lời các vụ cộng lại',loi)}${d('Mua thiết bị',-t.dauTu)}${d('Bán lại thiết bị',c.ban)}${d('Đặt lú',c.lu)}${d('Tiền công việc nhờ',c.viec)}${d('Chi phí gia đình',-c.giaDinh)}${d('Cải tạo ao',-c.caiTao)}${d('Lãi nợ lúc nghỉ vụ',-c.lai)}${dongSo(t.money<0?'Còn nợ cô Ba':'Còn lại',Math.abs(t.money),t.money<0?'tong do':'tong')}</div>`}
function manCaiTao(){
 const m=S.trai.money,{ky,so}=CAI_TAO,lai=laiNghi(S),sau=k=>m-lai-GIA_DINH-k.gia,con=k=>{const v=sau(k);return v<0?`Trừ xong còn nợ ${mon(-v)}`:`Trừ xong còn ${mon(v)}`},chon=k=>()=>{traChiPhi(S,k);keu('tien');moBuoc()};
 say('Nghỉ vụ','Bán tôm xong thì lo cho nhà, rồi dọn ao cho vụ sau. Hai khoản này tính riêng, không nằm trong lời lỗ của vụ.',[
 [`Cải tạo kỹ · ${mon(ky.gia)}`,chon('ky'),`Hút bùn, phơi đáy, rải vôi: vụ sau đáy sạch như ao mới. ${con(ky)}`,!duKy(S)],
 [`Làm sơ sài · ${mon(so.gia)}`,chon('so'),`Rẻ hơn ${mon(ky.gia-so.gia)}, vụ sau đáy dơ và dễ bệnh hơn. ${con(so)}`]],null,0,1);
 $('dextra').innerHTML=`<div class="so">${dongGoc(S.trai.nghi)}${lai?dongSo(`Lãi nợ lúc nghỉ vụ, ${num(LAI_NGHI*100)}%`,-lai):''}${dongSo('Chi phí gia đình 3 tháng',-GIA_DINH)}${dongSo('Cải tạo ao','').replace(/<b>.*<\/b>/,'<b>chọn bên dưới</b>')}</div>`;
 canhBao(`Làm sơ sài thì vụ sau thả xuống đáy đã dơ gấp ${dec(so.day/ky.day)} lần, mau sinh khí độc và phân trắng. Mầm bệnh còn sót: cứ 100 vụ thì thêm chừng ${num((1-(1-so.mam)**(LAST-5))*100)} vụ dính đốm trắng.`)}
function manSo(){const t=S.trai,g=t.nghi;
 say('Sổ nghỉ vụ',`Ao đã cải tạo ${CAI_TAO[g.caiTao].ten}. Mua sắm trước, hay chọn mật độ rồi thả vụ ${t.soVu+1}?`,[['Ghé cô Ba mua sắm',toiBuoc('coba')],[`Chọn mật độ, thả vụ ${t.soVu+1}`,toiBuoc('matdo')]],null,0,1);
 $('dextra').innerHTML=`<div class="so">${dongGoc(g)}${g.lai?dongSo('Lãi nợ lúc nghỉ vụ',-g.lai):''}${dongSo('Chi phí gia đình',-g.giaDinh)}${dongSo('Cải tạo ao '+CAI_TAO[g.caiTao].ten,-g.tienCaiTao)}${g.xuly?dongSo('Vật tư cho vụ sau',-g.xuly):''}${g.dauTu?dongSo('Đầu tư thiết bị',-g.dauTu):''}${dongSo(t.money<0?'Đang nợ cô Ba':'Còn lại',Math.abs(t.money),'tong')}<p>Trại có ${t.fans} dàn quạt${t.gen?', máy phát điện':''}${t.net?', lưới chắn cò':''}. Vật tư: ${t.item.vs} vi sinh, ${t.item.voi} vôi, ${t.item.oxy} oxy viên.</p></div>`}
// các mức mật độ, dùng cho cả lúc mở trại lẫn lúc thả vụ sau
const MAT_DO=[[60,'Thả thưa','Dễ thở, hợp vụ đầu'],[120,'Vừa phải','Cần mua thêm quạt về cuối vụ'],[200,'Thả dày','Phải lo oxy, đáy ao và nợ mỗi ngày'],[300,'Liều mạng','Một đêm cúp điện là xong']];
function manMatDo(){const du=d=>duGiong(S,d);
 say('Thả bao nhiêu tôm?',`Vụ ${S.trai.soVu+1}. ${tienTui()}. Chọn xong là thả liền.`,[...MAT_DO.map(([d,n,s])=>[`${n} · ${d} con/m²`,()=>{S=thaVu(S,d);vaoVu()},`Giống ${mon(tienGiong(d))}. ${du(d)?s:S.trai.nghi.ung?'Chú Sáu chỉ ứng vốn cho vụ thưa':'Phần vay còn lại không đủ nuôi'}`,!du(d)]),['Quay lại sổ',toiBuoc('so')]],null,1,1)}
// vụ vừa tạo xong (trại mới hoặc vụ sau): đặt người chơi về chỗ cũ rồi lưu
function vaoVu(){const v=S.trai.soVu;me={x:140,y:176,d:0,f:0};birds.length=0;save();hud();keu('gaGay');
 say(v>1?`Vụ ${v}, ngày đầu tiên`:'Ngày đầu tiên',`Đã thả ${num(S.d)} nghìn con xuống ao 1.000 m². ${tienTui()}.\nNhìn ô xanh góc trái để biết việc cần làm.`,[['Bắt đầu'],['Xem cách chơi',how]])}
function hetVu(){say('Hết vụ','Tới lịch thu tôm. Chú Sáu tới kéo lưới thu toàn bộ.',[['Thu tôm',keoLuoi]])}
// mở bản lưu: về đúng chỗ đang dở, kể cả giữa lúc nghỉ vụ
function tiepTuc(){$('title').hidden=true;hud();if(S.trai.nghi)moBuoc();else if(S.day>LAST)hetVu();else if(S.tips.hoanLu){const n=S.tips.hoanLu;delete S.tips.hoanLu;save();say('Cô Ba nhắn',`Khúc kênh này đặt ${LU_TOI_DA} cái lú là vừa. Cô lấy lại ${n} cái dư, trả con đúng giá mua ${mon(n*GIA_LU)}. Đồ đang dính trong mấy cái đó cô đổ vô giỏ cho con rồi.`,[['Dạ']],baS)}}

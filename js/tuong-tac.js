/* ================= TƯƠNG TÁC ================= */
const SPOTS=[
 {x:108,y:134,r:24,n:'Vào nhà',f:bed},{x:488,y:130,r:30,n:'Đại lý cô Ba',f:shopUI},{x:522,y:138,r:20,n:'Nói chuyện với cô Ba',f:shopUI},{x:182,y:178,r:19,n:'Tủ điện quạt nước',f:fanUI},
 {x:592,y:264,r:26,n:'Máy bơm',f:pumpUI},{x:206,y:126,r:19,n:'Xem bảng tin',f:news},{x:158,y:414,r:28,n:'Thương lái chú Sáu',f:trader},{x:110,y:440,r:30,n:'Xe thu tôm',f:trader},{x:536,y:340,r:26,n:'Nói chuyện với anh Tư',f:()=>tuUI()},{x:562,y:340,r:20,n:'Chòi anh Tư',f:()=>tuUI()},
 {x:264,y:268,r:16,n:'Xem sàng ăn',f:tray,c:()=>S.tray&&!S.tray.seen}];
function target(){let b=null,bd=99;for(const s of SPOTS){if(s.c&&!s.c())continue;const d=Math.hypot(s.x-me.x,s.y-me.y);if(d<s.r&&d<bd){b=s;bd=d}}
 if(!b&&pondD(me.x,me.y)<17){const[k,n]=TOOLS[sel];b={x:me.x,y:me.y-22,n:k=='an'?'Rải thức ăn':k=='chai'?'Quăng chài':'Tạt '+n.toLowerCase(),f:useTool}}return b}
function act(){if(open||busy||!S||lam)return;near=target();if(near){snd('blip');near.f()}}
/* Cho ăn nhanh: giữ nút ở mép ao đủ GIU giây thì rải đúng số kg cữ này hôm qua. Bấm rồi thả sớm thì mở hộp như thường. */
const GIU=.5;let giu=0; // giu: đã giữ bao nhiêu giây, 0 là không giữ
const choGiu=()=>{const t=target();return t?.f==useTool&&TOOLS[sel][0]=='an'&&cuAn(S.h)>=0&&!S.fed[cuAn(S.h)]};
function nhanLam(){if(open||busy||!S||giu||lam)return;if(choGiu())giu=1e-6;else act()}
function thaLam(){if(!giu)return;giu=0;act()}
function demGiu(dt){if(!giu)return;if(!choGiu()){giu=0;return}giu+=dt;if(giu>=GIU){giu=0;raiNhanh()}}
// những lúc không được rải theo hôm qua mà phải mở hộp coi lại, kèm lý do
function lyDoMoHop(){const c=cuAn(S.h),kg=S.raiQua[c],l=[];
 if(!kg)return[S.day>1?`Hôm qua không cho ăn cữ ${c?'chiều':'sáng'}, chưa biết rải bao nhiêu.`:'Ngày đầu tiên, chưa có số kg hôm trước để rải theo.'];
 if(S.sick)l.push('Tôm đang bệnh, ăn yếu.');
 if(S.wx[S.day-1]=='bao')l.push('Trời mưa lớn, tôm ăn yếu.');
 if(S.sang?.left>.1)l.push('Sàng gần nhất còn dư, nên bớt lại.');else if(S.sang?.hungry)l.push('Sàng gần nhất sạch trơn, tôm còn đói. Coi lại lượng cám.');
 const low=forecast(S,kg);if(low<3.5)l.push(`Rải ${num(kg)} kg như hôm qua thì oxy đêm nay chỉ còn ${dec(low)}, dưới 3,5.`);
 if(!duTien(S,kg*FEED))l.push(`Không đủ hạn mức nợ để rải ${num(kg)} kg như hôm qua.`);return l}
function raiNhanh(){const l=lyDoMoHop();if(l.length){snd('bad');feedUI(l)}else raiCam(S.raiQua[cuAn(S.h)])}
function raiCam(kg){if(!duTien(S,kg*FEED)){fl(me.x,me.y-28,'Hết hạn mức nợ, không lấy được cám!');return}feed(S,kg);const[x,y]=inP();burst(x,y,'#b9763c',40,30);raiThucAn(x,y);snd('splash');fl(x,y,num(kg)+' kg');hud()}
const inP=()=>{const a=Math.atan2(PC[1]-me.y,PC[0]-me.x);let x=me.x+Math.cos(a)*42,y=me.y+Math.sin(a)*34;return[x,y]};
function pay(c,k){if(!duTien(S,c)){fl(me.x,me.y-28,'Đại lý không cho nợ thêm!');snd('bad');return 0}ghiMua(S,c,k);snd('coin');return 1}
const mon=v=>(v<0?'−':'')+(Math.abs(v)>=10?Math.abs(v).toFixed(0):Math.abs(v).toFixed(1).replace('.',','))+' triệu',num=v=>Math.round(v).toLocaleString('vi-VN'),dec=(v,k=1)=>v.toFixed(k).replace('.',','),gam=v=>dec(v,v<1?2:1);
// "180 tới 220 triệu" quanh số đoán v
const khoang=v=>{const d=moiChai(S)?DOAN_HEP:DOAN_RONG,[a,b]=[v*(1-d),v*(1+d)],k=b>=100?5:b>=10?1:.1,ghi=x=>mon(Math.round(x/k)*k).replace(' triệu','');return`${ghi(a)} tới ${ghi(b)} triệu`};
function useTool(){
 const k=TOOLS[sel][0],[x,y]=inP();
 if(k=='an')return feedUI();
 if(k=='chai'){if(S.did.chai)return fl(me.x,me.y-28,'Hôm nay chài rồi, để tôm yên');S.did.chai=1;nets.push({x,y,t:0});snd('splash');burst(x,y,'#fff',20);S.estW=S.w*(.97+R()*.06);S.estN=S.n*(.92+R()*.16);S.sampled=S.day;S.qua.w=Math.max(.5,S.estW-S.lon);S.hist.at(-1)[1]=S.qua.w;
  setTimeout(()=>say('Mẻ chài',`Tôm cỡ ${num(1000/S.estW)} con/kg, nặng chừng ${dec(S.estW)} g.\nƯớc còn khoảng ${num(S.estN/1000)} nghìn con, tức ${num(S.estN*S.estW/1000)} kg trong ao.\n`+(S.sick=='dom'?'Vỏ có đốm trắng. Phải thu gấp!':S.sick=='phan'?'Ruột tôm trắng đục, đứt khúc.':S.health>75?'Vỏ bóng, ruột đầy. Tôm khỏe.':S.health>50?'Râu cụt, vỏ hơi nhám. Tôm đang bị stress.':'Tôm lờ đờ, vỏ mềm. Rất dễ dính bệnh!'),[['Biết rồi']]),900/mauGap());return}
 if(!S.trai.item[k])return fl(me.x,me.y-28,'Hết rồi, qua cô Ba mua thêm');
 S.trai.item[k]--;snd('splash');burst(x,y,{voi:'#fff',vs:'#8fd070',oxy:'#bff0ff'}[k],34);
 if(k=='voi'){S.phb+=.35;fl(x,y,'pH tăng')}
 if(k=='oxy'){S.o=Math.min(9,S.o+2.6);fl(x,y,'+ Oxy')}
 if(k=='vs'){S.gas*=.6;S.sludge*=.76;S.algae=Math.max(12,S.algae-9);S.o-=.3;fl(x,y,'− Khí độc, − Đáy dơ');if(S.sick=='phan'&&++S.cure>1){S.sick=null;S.health=Math.max(S.health,60);fl(me.x,me.y-34,'Tôm hết phân trắng!')}}
 hud()}
// oxy thấp nhất đêm nay nếu rải kg này, đổi theo từng lần bấm + −
function nhacOxy(kg,base){const low=forecast(S,kg),d=$('oxy');d.innerHTML='';
 const e=document.createElement('div');e.textContent=`Oxy thấp nhất đêm nay: khoảng ${dec(low)} mg/l, bật ${S.on}/${S.trai.fans} quạt${cuAn(S.h)?'':', chưa tính cữ chiều'}.`;d.append(e);
 if(WX[S.wx[S.day-1]]==WX.bao)canhBao(`Mưa lớn, tôm ăn yếu: nên bớt còn khoảng ${num(base*.75)} kg.`,d);
 if(low<3.5)canhBao(S.on<S.trai.fans?'Oxy đêm nay dưới 3,5. Bật thêm quạt, không thì bớt cám.':low<3?'Oxy đêm nay dưới 3 mà quạt đã chạy hết. Bớt cám lợi hơn: tôm no bụng ngộp chết nhiều hơn.':'Oxy đêm nay dưới 3,5 mà quạt đã chạy hết. Nên bớt cám hoặc mua thêm quạt.',d)}
function feedUI(vi){
 const slot=cuAn(S.h);if(slot<0)return fl(me.x,me.y-28,`Quá ${HET_CU[1]} giờ, để mai cho ăn`);if(S.fed[slot])return fl(me.x,me.y-28,slot?'Cữ chiều cho rồi':`Cữ sáng cho rồi, ${HET_CU[0]} giờ quay lại`);
 const base=advise(S),st=base>60?5:base>20?2:1;let kg=Math.max(1,Math.round((base)/st)*st);
 say(slot?'Cữ chiều':'Cữ sáng',`Sách vở khuyên khoảng ${num(base)} kg, tính theo số tôm bạn nghĩ là còn trong ao.${S.lastTray?'\nLần trước rải '+num(S.lastKg)+' kg: '+S.lastTray:'\nRải xong nhớ ra cầu xem sàng để biết thừa hay thiếu.'}`,
 [[`Rải thức ăn`,()=>raiCam(kg)],['Để sau']]);
 const d=$('dextra');d.innerHTML=(vi?'<div id="vi"></div>':'')+'<div id="step"><button id="kgm" aria-label="Bớt">−</button><output id="kgv"></output><button id="kgp" aria-label="Thêm">+</button><span id="kgc"></span></div><div id="oxy"></div>';
 const up=()=>{$('kgv').textContent=num(kg)+' kg';$('kgc').textContent=mon(kg*FEED);nhacOxy(kg,base)};if(vi)canhBao('Không rải nhanh được. '+vi.join(' '),$('vi'));$('kgm').onclick=()=>{kg=Math.max(1,kg-st);up()};$('kgp').onclick=()=>{kg+=st;up()};up()}
function tray(){
 if(S.h<S.tray.at)return fl(me.x,me.y-28,'Mới cho ăn, chờ chút hãy kéo sàng');
 const t=S.tray,l=t.left,doi=t.hungry,lam=t.muc<DOI_LAM;t.seen=1;S.sang={left:l,hungry:doi};
 const m=lam?'sàng sạch trơn từ sớm, tôm đói lắm.':doi?'sàng sạch trơn, tôm còn đói.':l<.02?'sàng vừa sạch, vậy là đủ.':l<.1?'sót chút xíu, vậy là vừa đủ.':l<.25?'còn dư, nên bớt lại.':'dư quá nhiều!';
 S.lastTray=m;const vi=t.yeu.map(k=>YEU_VI[k]).join(', ');
 say('Sàng ăn',m[0].toUpperCase()+m.slice(1)+(vi?`\nTôm đang ăn yếu vì ${vi}. ${doi?'Lo chuyện đó trước, đừng tăng cám.':'Lo chuyện đó trước, cám thì đừng ép.'}`:doi?`\nCữ sau có thể tăng thêm chừng ${num((theoSang(t)-1)*100)}%.`:l>.1?'\nThức ăn thừa chìm xuống đáy sẽ sinh khí độc.':''),[['Thả sàng xuống']])}
// anh Tư, chủ ao bên cạnh: nói theo chuyện đang có trong xóm
// câu nói ngày thường và câu chào: bốc ngẫu nhiên, không lặp câu người đó vừa nói. Chỉ là chữ nên không gọi R()
const vuaNoi={};
function bocCau(ai,ds){const c=ds.filter(t=>t!=vuaNoi[ai]);return vuaNoi[ai]=c[Math.random()*c.length|0]}
const LOI_BA=['Cám thì cứ rải, cô ghi sổ. Còn cần gì nữa con?','Bữa nay tôm ăn mạnh hông? Coi cái sàng chớ đừng coi cái bụng mình nghen.','Cuốn sổ nợ này cô ghi từ hồi tóc còn đen. Con ráng trúng một vụ cho cô gạch một dòng coi.'],LOI_NANG='Ngồi uống miếng nước đi con. Nắng vầy mà đi hoài là xỉu ngang đó.'; // câu nắng chỉ nói lúc trời nắng, còn ban ngày
const loiBa=()=>bocCau('ba',['nang','nong'].includes(S.wx[S.day-1])&&S.h<18?[...LOI_BA,LOI_NANG]:LOI_BA);
const LOI_SAU=['Tới rồi đó hả. Để chú vớt mấy con lên coi.','Chú chạy xe tôm hai chục năm, ngó râu là biết con cho ăn kỹ hay không.'];
const LOI_TU={
 benh:'Ao anh dính đốm trắng, bờ lại lở một khúc, nước tràn ra kênh đắp không kịp. Mấy bữa này em đừng bơm nước vô. Anh áy náy quá.',
 cup:'Tối nay cúp điện, em nghe loa chưa? Có máy phát thì nổ thử trước đi, anh cũng đang lo muốn rụng tóc.',
 cupKhong:'Tối nay cúp điện, em nghe loa chưa? Anh cũng đang lo muốn rụng tóc.', // trại chưa có máy phát
 mua:'Mưa kiểu này pH tụt lẹ lắm. Rải chút vôi quanh bờ rồi hãy chui vô mùng.',
 dau:'Anh là Tư, ao kế bên nè. Có gì kẹt thì kêu một tiếng, hàng xóm mà, khỏi khách sáo.',
 thuong:['Tôm em coi bộ sung dữ. Anh đứng đây ngó mà ham.','Nằm chòi canh ao riết quen, về nhà nằm nệm êm quá ngủ không được.','Anh nuôi mười năm rồi, tới giờ nghe tiếng quạt khựng một cái là vẫn giật mình.','Cà phê không em? Pha hơi đậm, uống xong khỏi cần chài cũng thấy tôm.','Thằng cu nhà anh hỏi con tôm ngủ có nhắm mắt không. Anh nuôi mười năm mà đứng hình luôn.','Hồi vụ đầu anh lỗ sạch, vợ anh không nói gì, chỉ nấu nồi cháo. Nhớ tới giờ.']};
const loiTu=()=>S.day==1&&S.trai.soVu==1?LOI_TU.dau:S.neighbor?LOI_TU.benh:S.outage?S.trai.gen?LOI_TU.cup:LOI_TU.cupKhong:['mua','bao'].includes(S.wx[S.day-1])?LOI_TU.mua:bocCau('tu',LOI_TU.thuong);
function tuUI(){say('Anh Tư',loiTu(),[...nutViec('tu'),['Chào anh']],tuS)}
const YEU_VI={oxy:'oxy thấp',gas:'khí độc cao',benh:'bệnh',mua:'mưa lớn'};
const tuaChieu=()=>fade(()=>{for(let h=Math.floor(S.h)+1;h<=HET_CU[0];h++)hour(S,h);S.h=HET_CU[0];birds.length=0});
const xongBuoi=()=>{const c=cuAn(S.h);return c<0||!!S.fed[c]&&(!S.tray||!!S.tray.seen)}; // đã cho ăn và xem sàng, hoặc đã hết giờ cho ăn
$('tua').onclick=()=>{cv.focus({preventScroll:true});if(!S||open||busy||lam||!xongBuoi())return;snd('blip');cuAn(S.h)?bed():tuaChieu()};
// đi ngủ lúc này mà bỏ cữ thì nói rõ mất gì
function nhacBoCu(){const l=cuSeLo(S);if(!l.length)return;
 canhBao(`Chưa cho ăn cữ ${l.map(c=>c?'chiều':'sáng').join(' và cữ ')}, tôm sẽ lớn chậm khoảng ${gam(tangUoc(S,advise(S)*anDuoc(S))*l.length)} g.`+(cuAn(S.h)<0?` Quá ${HET_CU[1]} giờ rồi, hết cho ăn được.`:''))}
function bed(){
 const c=cuAn(S.h),doi=choCuDau(),nhac=doi?'Cho ăn cữ sáng trước đã':'',low=forecast(S),o=[['Ngủ tới sáng mai',doSleep,nhac,doi]];if(c==0)o.unshift([`Nằm võng nghỉ tới ${HET_CU[0]} giờ`,tuaChieu,nhac,doi]);if(c>=0&&!S.fed[c])o.unshift(['Ra cho ăn',()=>{sel=0}]);o.push(['Tủ thành tích',tuThanhTich,S.trai.su.length?`Đã nuôi xong ${S.trai.su.length} vụ`:'Chưa có vụ nào'],['Sổ tay đặt lú',soTay],['Ra ngoài tiếp']);
 say('Nhà',`Bật ${S.on}/${S.trai.fans} quạt như bây giờ thì oxy đêm nay xuống thấp nhất khoảng ${dec(low)} mg/l.\n${low<2?'Ngủ kiểu này sáng ra vớt tôm chết!':low<3.5?'Tôm sẽ bị ngộp, yếu đi.':'Yên tâm mà ngủ.'}${S.outage&&!S.trai.gen?' Đã tính cả vụ cúp điện.':''}`,o);nhacBoCu();if(luLau(S).length)canhBao(`Lú ở cọc ${luLau(S).join(', ')} ngâm đủ ba đêm rồi, để thêm đêm nay là hao mạnh.`)}
// phần số liệu của báo cáo sáng, toàn bộ là số ước lượng
const LY_DO={thieu:()=>'thiếu ăn, rải ít hơn sức ăn',oxy:()=>'oxy thấp, tôm bỏ ăn',gas:()=>'khí độc cao, tôm ăn yếu',benh:()=>'tôm đang bệnh, ăn yếu',yeu:()=>'tôm yếu sức, ăn ít',mua:()=>'mưa lớn, tôm ăn yếu',bo:r=>'bỏ cữ '+r.lo.map(c=>c?'chiều':'sáng').join(' và cữ ')};
function baoCao(r){const k=cl(r.lon/r.toiDa,0,1),it=k<.85,v=r.gia1-r.gia0,e=document.createElement('div');e.id='bao';
 e.innerHTML=`<div>Tôm lớn thêm <b>${gam(r.lon)} g</b> / tối đa ${gam(r.toiDa)} g</div><div class="thanh${it?' it':''}"><u style="width:${k*100}%"></u></div>${it?'<div class="ly"></div>':''}<div>Size hôm qua ${num(1000/r.w0)}, hôm nay <b>${num(1000/r.w1)}</b> con/kg</div><div>Ao đang đáng khoảng <b>${khoang(r.gia1)}</b>, ${Math.abs(v)<.05?'như hôm qua':(v>0?'tăng chừng ':'giảm chừng ')+mon(Math.abs(v))}</div>`;
 if(it)e.querySelector('.ly').textContent='Lớn chậm vì '+LY_DO[r.vi](r)+'.';$('dextra').append(e)}
function doSleep(){fade(()=>{const r=night(S);birds.length=0;me.x=108;me.y=142;me.d=0;save();
 if(S.n<S.n0*.03)return finish(1);
 if(S.day>LAST)return hetVu();
 const d=r.dead/S.n0*100;
 say('Sáng ngày '+S.day,[`${WX[S.wx[S.day-1]][0]}. Đêm qua oxy thấp nhất ${dec(r.low)} mg/l${r.low<2?', tôm chết ngộp!':r.low<3.5?', tôm nổi đầu.':'.'}`,`${d>6?'Tôm chết nhiều, nổi đỏ góc ao!':d>2?'Có vớt được mớ tôm chết.':'Hao hụt không đáng kể.'}`,...r.log,S.day==25?'Tôm sắp tới lứa. Canh giá chú Sáu, lên size thì lời hơn nhưng rủi ro cũng lớn hơn.':''].filter(Boolean).join('\n'),[['Ra ao thôi']]);baoCao(r)})}
// lúc nghỉ vụ cũng dùng bảng này: lưu sau mỗi món, món nào mua vô là hết tiền nuôi vụ sau thì khóa
function shopUI(lai){ // lai: vẽ lại sau khi mua bán, vẫn đang nói câu cũ
 const nghi=S.trai.nghi,I=[['vs','Vi sinh',1.2,'Giảm khí độc và đáy dơ'],['voi','Vôi',.4,'Nâng pH sau mưa'],['oxy','Oxy viên',1,'Cấp cứu tôm nổi đầu']];if(nghi)save();
 const khoa=c=>nghi&&!duTien(S,c+VON_VU); // lúc nghỉ vụ phải chừa tiền nuôi vụ sau
 const o=I.map(([k,n,c,s])=>[`${n} · ${mon(c)}`,()=>{if(pay(c,'xuly'))S.trai.item[k]++;shopUI(1)},s+'. Đang có '+S.trai.item[k],khoa(c)]);
 const may=(n,k,mua,het,s,c=GIA_TB[k])=>o.push([`${n} · ${mon(c)}`,()=>{if(pay(c,'dauTu'))mua();shopUI(1)},s,het||khoa(c)]);
 if(!nghi&&S.lu.gio.length)o.unshift([`Bán đồ trong giỏ · ${gia(giaGio(S))}`,gioUI,`Có ${keGio(S)}`]);if(!nghi)o.unshift(...nutViec('ba'));
 const quat=S.trai.fans+S.viec.muon;may('Dàn quạt nước','fans',()=>{S.trai.fans++;S.on++},quat>5,quat>5?'Ao hết chỗ đặt':'Thêm oxy. Đang có '+S.trai.fans);
 may('Máy phát điện','gen',()=>{S.trai.gen=1},S.trai.gen,S.trai.gen?'Đã có':'Cúp điện quạt vẫn chạy');
 may('Lưới chắn cò','net',()=>{S.trai.net=1;birds.length=0},S.trai.net,S.trai.net?'Đã giăng':'Khỏi phải chạy đuổi cò');
 may('Lú','lu',()=>{S.trai.lu.so++},S.trai.lu.so>=LU_TOI_DA,`Bắt cua cá ngoài kênh. Đang có ${S.trai.lu.so}/${LU_TOI_DA}`,GIA_LU);
 o.push(nghi?['Xong, về sổ nghỉ vụ',toiBuoc('so')]:['Đi ra']);
 say('Cô Ba đại lý',(S.trai.money<0?`Con đang nợ cô ${mon(-S.trai.money)}, hạn mức ${DEBT} triệu, lãi tính theo ngày nghen.${khoa(12)?` Nhớ chừa ${VON_VU} triệu nuôi vụ sau.`:''}`:nghi?`Sắm gì cho vụ sau không con? ${tienTui()}.`:S.gas>2?'Nước ao có mùi trứng thối hả? Đánh vi sinh, rồi xi phông đáy đi con.':lai&&vuaNoi.ba||loiBa()),o,baS,1,nghi)}
function fanUI(){const o=[];for(let i=0;i<=S.trai.fans;i++)o.push([i?`Bật ${i} dàn`:'Tắt hết',()=>{S.on=i;fl(182,146,i?i+' quạt chạy':'Đã tắt quạt')},i?`Tiền điện ${dec(i*.48,2)} triệu mỗi ngày`:'']);say('Tủ điện',`Đang chạy ${S.on}/${S.trai.fans} dàn. Ban đêm tảo cũng thở nên oxy tụt mạnh nhất lúc gần sáng.`,o,null,1)}
function pumpUI(){say('Máy bơm','Nước cấp lấy từ kênh.'+(S.neighbor?' Ao hàng xóm đang có bệnh, thay nước lúc này rất liều!':''),[
 [`Thay 25% nước · ${mon(1.5)}`,()=>{if(pay(1.5,'xuly')){S.did.water=1;S.gas*=.7;S.algae*=.75;S.sludge*=.93;S.phb+=(7.9-S.phb)*.4;S.o+=.5;fl(536,248,'Nước mới vô ao');snd('splash')}},S.did.water?'Hôm nay làm rồi':'Loãng tảo và khí độc, kéo pH về giữa',S.did.water],
 [`Xi phông đáy · ${mon(1.8)}`,()=>{if(pay(1.8,'xuly')){S.did.si=1;S.sludge*=.52;S.gas*=.82;fl(536,248,'Hút sạch bùn đáy');snd('splash')}},S.did.si?'Hôm nay làm rồi':'Hút phân và thức ăn thừa, gốc của khí độc',S.did.si],['Thôi']])}
function news(){const w=i=>WX[S.wx[S.day-1+i]][0].toLowerCase();say('Bảng tin ấp',`Hôm nay ${w(0)}. Ngày mai ${w(1)}. Ngày mốt ${w(2)}.\n${S.outage?'Tối nay cúp điện 19 giờ tới nửa đêm.\n':''}${S.neighbor?'Khu này đang có ổ bệnh đốm trắng.\n':''}Giá tôm tại ao, size 100: ${num(88*S.market)}k, size 50: ${num(122*S.market)}k, size 30: ${num(158*S.market)}k một ký.\nCon nước: hôm nay ${TEN_NUOC[conNuoc(S)]}, ngày mai ${TEN_NUOC[conNuoc(S,S.day+1)]}, ngày mốt ${TEN_NUOC[conNuoc(S,S.day+2)]}.`,[nutBangViec(),['Đọc xong']]);bieuDo()}
function trader(){
 const p=price(S.w)*S.market*(S.sick?.72:1)*giaChu(S),small=S.w<5,v=giaUoc(S);
 say('Chú Sáu thương lái',bocCau('sau',LOI_SAU)+'\n'+(small?`Tôm mới cỡ ${num(1000/S.w)} con/kg, nhỏ xíu à. Bán bây giờ lỗ nặng, nhưng cần thì chú vẫn mua.`:`Size ${num(1000/S.w)} con/kg, hôm nay chú trả ${num(p)}k một ký.${S.ung?` Vụ này chú có ứng vốn nên giá thấp hơn thị trường ${num(GIAM_UNG*100)}%${S.ung.con>0?`, lúc bán trừ lại ${mon(S.ung.con)}`:''}.`:''}${S.sick?' Tôm bệnh nên chú trả thấp hơn, con thông cảm nghen.':S.market>1.1?' Đang được giá đó!':S.market<.9?' Giá đang xuống, đợi được thì đợi.':''}${moiChai(S)?'':'\nLâu rồi chưa quăng chài nên chú chỉ đoán áng chừng. Chài một mẻ đi, chú nói sát hơn.'}`),[...nutViec('sau'),
 [`Thu tỉa 30% · chừng ${khoang(v*.3)}`,()=>{const r=sell(S,.3);S.cuts++;S.did.sell=1;S.health-=5;snd('coin');fl(me.x,me.y-30,r.tru?`+${mon(r.v-r.tru)}, trừ tiền ứng ${mon(r.tru)}`:'+'+mon(r.v));save()},S.cuts>1?'Mỗi vụ chỉ thu tỉa được 2 lần':S.did.sell?'Hôm nay thu rồi':'Lấy vốn sớm, ao nhẹ tải, tôm còn lại dễ thở',S.cuts>1||S.did.sell],
 [`Thu hết, kết thúc vụ · chừng ${khoang(v)}`,()=>say('Chắc chưa?','Kéo lưới là hết vụ, không quay lại được.',[['Kéo lưới!',()=>fade(keoLuoi)],['Khoan đã']],sauS)],['Để nuôi thêm']],sauS);if(S.viec.muon)canhBao('Anh Tư đang mượn một dàn quạt, thu bây giờ thì anh đem trả liền.')}

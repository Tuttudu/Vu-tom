/* ================= ĐẶT LÚ: điều khiển và các bảng ================= */
const LAM_GIAY=1.5; // động tác đặt hoặc kéo dài mấy giây thật
let lam=null; // việc đang làm: {k:'dat'|'keo', i, t, xong}. Lúc này không đi được
function lamLu(k,i,xong){lam={k,i,t:0,xong,S};me.d=2;me.f=0;near=null;if(k=='dat')snd('blip');else{snd('splash');burst(COC[i][0]+20,COC[i][1]+4,'#dff4f4',14)}hud()}
// gọi mỗi khung hình khi đồng hồ đang chạy
function tickLam(dt){if(!lam)return;if(lam.S!=S||S.over){lam=null;return}lam.t+=dt;if(lam.t<LAM_GIAY)return;const l=lam;lam=null;if(l.k=='dat'){snd('splash');burst(COC[l.i][0]+20,COC[l.i][1]+4,'#dff4f4',20)}l.xong();hud()}
const gia=v=>v>=1?mon(v):num(v*1000)+'k'; // tiền lẻ: 90k, 1,2 triệu
const tenViecCoc=i=>{const l=S.lu.dat[i];return l?l.dem?`Kéo lú cọc ${i+1}, ngâm ${l.dem} đêm`:'Lú mới đặt':'Đặt lú ở cọc '+(i+1)};
function cocUI(i){const l=S.lu.dat[i],bao=t=>fl(me.x,me.y-28,t);
 if(l&&!l.dem)return bao('Mới đặt, để qua đêm đã');
 if(l)return S.h>23.4?bao('Khuya rồi, về ngủ thôi'):lamLu('keo',i,()=>xemLu(i));
 const con=luRanh(S),ly=con<1?'Hết lú trống':S.h>23.4?'Khuya quá rồi':'';
 say('Cọc số '+(i+1),`Còn ${con} lú trống trong ${S.trai.lu.so} cái. Ngâm 1 đêm thì ít mà tươi, 2 đêm được nhiều, 3 đêm dễ gặp món hiếm mà cũng dễ rách lú, rái cá phá.\nHôm nay ${TEN_NUOC[conNuoc(S)]}, trời ${WX[S.wx[S.day-1]][0].toLowerCase()}.${S.trai.lu.sotay[i].cuoi?`\nLần trước ở đây: ${lanCuoi(S.trai.lu.sotay[i].cuoi)}.`:''}${doanCho(i)?'\n'+doanCho(i):''}`,
 [...Object.entries(MOI).map(([m,{ten,gia:v}])=>[`Mồi ${ten.toLowerCase()} · ${gia(v)}`,()=>datLai(i,m),ly||(m=='cam'?'Rẻ, con gì cũng ăn chút đỉnh':duMoi(S,m)?'Mùi tanh, cua ưa lắm':'Hết hạn mức nợ'),!!ly||!duMoi(S,m)]),['Sổ tay đặt lú',soTay],['Thôi']])}
// "2 con cua, 1 mớ ốc"
const keCon=o=>Object.keys(TEN_DO).flatMap(k=>[k,k+'+']).filter(k=>o[k]).map(k=>{const l=k.replace('+','');return[o[k],DON_VI(l),TEN_DO[l],l==k?'':'bự'].filter(Boolean).join(' ')}).join(', ');
// nhìn mặt nước đoán chỗ này sung hay cạn
const doanCho=i=>{const t=S.trai.lu;return t.tru[i]<CAN?'Chỗ này coi bộ cạn, để yên hoặc thả con nhỏ thì mới đông lại.':ruaHen(t,i)?'Rùa còn lảng vảng quanh đây, chỗ này đang hên.':t.uom[i]>.02?'Mấy con nhỏ mới thả còn quanh đây, vài hôm nữa dễ trúng hơn.':t.tru[i]>SUNG?'Mặt nước lao xao, chỗ này đang sung.':''};
const keLu=r=>[r.bat.length>r.nho.length?`Được ${keCon(demCon(r.bat.filter(c=>!c.nho)))}, đã bỏ vô giỏ.`:'',r.nho.length?`Dính con nhỏ: ${keCon(demCon(r.nho))}.`:'',r.bat.length?'':r.hiem?'Ngoài ra không có gì thêm.':r.mat?'Lú không còn con nào.':'Lú trống trơn.',r.hong?RUI[r.hong].chu+(r.va?` Vá lại hết ${gia(r.va)}.`:''):r.mat?`Ngâm lâu quá, hao hết ${r.mat} con.`:''].filter(Boolean).join('\n');
// kéo xong: một lần bấm là đặt lại ngay chỗ này, cùng mồi; dính con nhỏ thì nút nói luôn thả hay giữ. Muốn đổi chỗ, đổi mồi thì thu lú rồi mở hộp ở cọc
function xemLu(i){const r=keoLu(S,i);if(r.hiem)return khoeUI(r,()=>xemLu2(i,r));xemLu2(i,r)}
function xemLu2(i,r){const m=duMoi(S,r.moi)?r.moi:'cam',tre=S.h>23.4,co=r.nho.length;if(r.hong)snd('bad');
 const xong=(giu,dat)=>()=>{if(co){conNho(S,i,r.nho,giu);fl(me.x,me.y-30,giu?'Bỏ hết vô giỏ':'Thả con nhỏ về kênh');if(!giu){snd('splash');burst(COC[i][0]+16,COC[i][1]+4,'#dff4f4',12)}}if(dat)datLai(i,m)},lai=`mồi ${MOI[m].ten.toLowerCase()} · ${gia(MOI[m].gia)}`+(m!=r.moi?', hết tiền mua cá tạp':''),khuya=tre?'Khuya quá rồi, để mai':'';
 say(`Kéo lú, cọc ${i+1}, ${r.dem} đêm`,keLu(r),co?[['Thả con nhỏ, đặt lại',xong(0,1),khuya||`Chỗ này sẽ sung hơn; ${lai}`,tre],['Giữ luôn, đặt lại',xong(1,1),khuya||`Giữ hoài thì chỗ này cạn dần; ${lai}`,tre],['Thả con nhỏ, thu lú về',xong(0,0)],['Giữ luôn, thu lú về',xong(1,0)]]
  :[['Đặt lại chỗ này',xong(0,1),khuya||lai[0].toUpperCase()+lai.slice(1),tre],['Thu lú về',xong(0,0),'Để đặt cọc khác hoặc đổi mồi']])}
// màn khoe món hiếm
const KE_HIEM={
 gach:'Con cua chắc nịch, yếm tròn bè, soi khe mai thấy gạch son đỏ au. Thứ này nhà hàng giành nhau mua.',
 tomx:'Con tôm càng xanh bự bằng cườm tay, hai càng dài ngoằng quơ lia lịa. Coi chừng kẹp!',
 chem:'Nguyên con cá chẽm nặng trĩu, quẫy một cái muốn văng luôn cái lú.',
 xu:'Đồng xu xanh lè, lỗ vuông ở giữa, chữ mòn gần hết. Không biết nằm dưới kênh mấy đời người rồi.',
 chai:'Cái chai bịt nút sáp, bên trong có tờ giấy cuộn tròn. Chữ nhòe gần hết, phải kiếm người đọc giùm.',
 tuong:'Con trâu nhỏ đẽo bằng gỗ, mòn nhẵn vì nhiều người cầm. Ai đẽo mà khéo tay dữ.',
 lac:'Cái lục lạc đồng, chùi sơ là sáng lên. Lắc một cái, tiếng kêu trong veo.',
 rua:'Con rùa già rụt cổ ngó mình. Ông bà nói gặp rùa thì thả, mấy bữa sau hên lắm.'};
function khoeUI(r,sau){const k=r.hiem,h=HIEM[k];snd('hiem');
 say(r.moiGap?'Món lạ, mới gặp lần đầu!':'Trúng món hiếm!',KE_HIEM[k],[[k=='rua'?'Thả nó về kênh':h.gia?`Bỏ vô giỏ, bán được ${gia(h.gia)}`:'Cất vô hộp ở nhà',()=>{if(k=='rua')snd('splash');sau()}]],null,0,1);
 $('dextra').innerHTML=`<div class="khoe"><canvas width="28" height="22"></canvas><b>${hoa(h.ten)}</b></div>`;$('dextra').querySelector('canvas').getContext('2d').drawImage(hinhHiem[k],0,0)}
const datLai=(i,m)=>lamLu('dat',i,()=>{datLu(S,i,m);fl(me.x,me.y-30,'Đã đặt lú, còn '+luRanh(S)+' cái')});
// giỏ đồ, mở ở tiệm cô Ba: bán hết, bán từng loài, hoặc để dành
const keGio=S=>keCon(demCon(S.lu.gio));
function gioUI(){const o={};for(const c of S.lu.gio)o[c.k]=(o[c.k]||0)+1;const ban=k=>()=>{const v=banGio(S,k);snd('coin');fl(me.x,me.y-30,'+'+gia(v));S.lu.gio.length?gioUI():shopUI(1)},hu=sapHu(S);
 say('Giỏ đồ bắt được',`${keGio(S)}. Đồ ngâm một đêm để được ${GIU_DO} ngày, ngâm lâu hơn thì ${GIU_DO-1} ngày.${hu.length?`\n${keCon(demCon(hu))} chỉ còn để được tới hết hôm nay.`:''}`,[[`Bán hết · ${gia(giaGio(S))}`,ban()],...(Object.keys(o).length>1?Object.keys(TEN_DO).filter(k=>o[k]).map(k=>[`Bán ${TEN_DO[k]} · ${gia(giaGio(S,k))}`,ban(k),`Có ${o[k]} ${DON_VI(k)}`]):[]),['Để dành',()=>shopUI(1)]],baS,1);chuaGio()}
// sổ tay: từng cọc đã bắt được gì
const lanCuoi=c=>`${TEN_NUOC[c.nuoc]}, ${WX[c.wx][0].toLowerCase()}, mồi ${MOI[c.moi].ten.toLowerCase()}${c.dem?`, ${c.dem} đêm`:''}: ${keCon(c.bat)||'không có gì'}`;
const hoa=t=>t[0].toUpperCase()+t.slice(1);
const nutBo=()=>[`Bộ sưu tập · ${Object.keys(HIEM).filter(k=>S.trai.lu.bo[k]).length}/${Object.keys(HIEM).length} món`,boSuuTap];
function soTay(){const s=S.trai.lu.sotay,cot=Object.keys(LOAI),co=s.some(x=>x.lan);
 say('Sổ tay đặt lú',(S.lu.gio.length?`Trong giỏ có ${keGio(S)}.\n`:'')+(co?'Đã bắt được ở từng cọc, tính từ lúc mở trại:':'Chưa ghi gì hết. Kéo cái lú đầu tiên lên là sổ tự ghi.'),[nutBo(),['Gấp sổ']],null,0,1);if(!co)return;
 $('dextra').innerHTML=`<table class="ss vu lu"><tr>${['Cọc','Cua','Cá lóc','Tôm càng','Ốc','Trống'].map(x=>`<th>${x}</th>`).join('')}</tr>${s.map((x,i)=>`<tr><td>${i+1}</td>${x.lan?cot.map(k=>`<td>${x[k]||'·'}</td>`).join('')+`<td>${x.trong}/${x.lan}</td>`:'<td colspan="5">chưa đặt</td>'}</tr>`).join('')}</table><div class="cuoi">${s.map((x,i)=>x.cuoi?`<p><b>Cọc ${i+1} lần cuối</b> ${lanCuoi(x.cuoi)}</p>`:'').join('')}</div>`}
// bộ sưu tập: món chưa gặp là bóng đen kèm một gợi ý
function boSuuTap(){const bo=S.trai.lu.bo,ks=Object.keys(HIEM);
 say('Bộ sưu tập',ks.every(k=>bo[k])?'Đủ hết rồi, khúc kênh này chẳng còn giấu gì nữa.':'Món nào chưa gặp thì còn đen thui. Ngâm lú lâu thì dễ gặp hơn.',[['Về sổ tay',soTay],['Gấp sổ']],null,0,1);
 $('dextra').innerHTML=`<div class="bo">${ks.map(k=>`<div class="${bo[k]?'':'chua'}"><canvas width="28" height="22"></canvas><p><b>${bo[k]?hoa(HIEM[k].ten)+(bo[k]>1?' ×'+bo[k]:''):'Chưa gặp'}</b>${bo[k]?HIEM[k].gia?'Bán được '+gia(HIEM[k].gia):k=='rua'?'Đã thả về kênh':'Cất trong hộp ở nhà':HIEM[k].goi}</p></div>`).join('')}</div>`;
 [...$('dextra').querySelectorAll('canvas')].forEach((c,i)=>{const x=c.getContext('2d');x.drawImage(hinhHiem[ks[i]],0,0);if(!bo[ks[i]]){x.globalCompositeOperation='source-in';x.fillStyle='#1c1418';x.fillRect(0,0,28,22)}})}
COC.forEach(([x,y],i)=>SPOTS.push({x:x-17,y,r:19,get n(){return tenViecCoc(i)},f:()=>cocUI(i)}));

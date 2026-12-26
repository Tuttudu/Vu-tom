/* ================= VIỆC NHỜ: bảng việc, lời thoại, dấu trên đầu, đàn gà đi lạc ================= */
const MAT_NGUOI={ba:baS,sau:sauS,tu:tuS},CHO_NGUOI={ba:[522,108],sau:[158,384],tu:[536,310]}; // chỗ vẽ dấu trên đầu
const hanViec=v=>v.han==S.day?'hạn hết hôm nay':v.han==S.day+1?'hạn hết ngày mai':`hạn hết ngày ${v.han}`;
const congViec=v=>{const m=VIEC[v.k];return m.tien?`công ${gia(m.tien)}`:m.qua?`cho 1 gói ${TEN_VT[m.qua]}`:'trả giá cao hơn 10%'},TEN_VT={voi:'vôi',vs:'vi sinh',oxy:'oxy viên'};
// người đó đang đứng trước mặt: việc mới thì nghe lời nhờ, việc đã nhận thì giao
function nutViec(n){const o=[];
 for(const v of S.viec.nhan)if(nguoiNhan(v)==n){const k=ketViec(S,v);o.push([VIEC[v.k].nut(v),()=>giaoUI(v),k||`${VIEC[v.k].ten}, ${congViec(v)}`,!!k])}
 for(const v of S.viec.nhan)if(v.k=='cam'&&!v.vac&&n=='ba')o.push(['Vác bao cám cho anh Tư',()=>{v.vac=1;fl(me.x,me.y-30,'Vác bao cám lên vai');save()},hanViec(v)]);
 for(const v of viecThay(S))if(VIEC[v.k].nguoi==n)o.push([`Nghe chuyện nhờ: ${VIEC[v.k].ten}`,()=>loiNhoUI(v),'Có việc mới']);return o}
function loiNhoUI(v,ve){const m=VIEC[v.k],day=S.viec.nhan.length>=VIEC_NHAN,han=v.han??S.day+m.han;
 say(TEN_NGUOI[m.nguoi],loiMo(v),[['Để đó cho '+(m.nguoi=='tu'?'em':'con'),()=>{if(!nhanViec(S,v))return;snd('coin');if(v.k=='cam'&&!ve)v.vac=1;if(v.k=='ga')snd('blip');fl(me.x,me.y-30,v.vac?'Vác bao cám lên vai':'Đã nhận: '+m.ten);save();ve?.()},day?`Đang lo ${VIEC_NHAN} việc rồi, xong bớt đã`:'',day],['Để coi lại đã',ve],['Chắc không giúp được',()=>{boViec(S,v);save();ve?.()},'Không ai giận đâu']],MAT_NGUOI[m.nguoi]);
 $('dextra').innerHTML=`<div class="viec"><p><b>Cần</b> ${m.can(v)}</p><p><b>Hạn</b> ${han==S.day?'trong hôm nay':`hết ngày ${han}`}${m.tu>12?`, giao từ ${m.tu} giờ`:''}</p><p><b>Được</b> ${congViec(v)}</p></div>`}
function giaoUI(v){const m=VIEC[v.k],n=nguoiNhan(v),r=giaoViec(S,v);if(!r)return;save();snd('win');
 say(TEN_NGUOI[n],m.xong,[['Dạ, có gì đâu']],MAT_NGUOI[n]);const e=document.createElement('div');e.className='ghi';e.textContent=[`Xong việc: ${m.ten}.`,r.bao,r.tien?`Được ${gia(r.tien)}.`:'',r.qua?`Được 1 gói ${TEN_VT[r.qua]}.`:''].filter(Boolean).join(' ');$('dextra').append(e)}
// bảng việc nhờ, mở từ bảng tin
function bangViec(){const q=S.viec,moi=viecThay(S);
 say('Việc nhờ',moi.length||q.nhan.length?'':'Hôm nay không ai nhờ gì. Thảnh thơi, lo ao mình thôi.',[...moi.map(v=>[`${TEN_NGUOI[VIEC[v.k].nguoi]}: ${VIEC[v.k].ten}`,()=>loiNhoUI(v,bangViec),`Việc mới, ${congViec(v)}`]),['Về bảng tin',news],['Xong']],null,0,1);
 $('dextra').innerHTML=q.nhan.map(v=>{const m=VIEC[v.k],k=ketViec(S,v);return`<div class="viec${v.han==S.day?' gap':''}"><p><b>${m.ten}</b> ${hanViec(v)}</p><p>${m.can(v)[0].toUpperCase()+m.can(v).slice(1)}.</p><p>${k?k+'.':`Đủ rồi, ghé ${TEN_NGUOI[nguoiNhan(v)][0].toLowerCase()+TEN_NGUOI[nguoiNhan(v)].slice(1)} giao liền được.`}</p></div>`}).join('')}
const nutBangViec=()=>[`Việc nhờ · ${viecThay(S).length} mới, ${S.viec.nhan.length} đang lo`,bangViec];
// gợi ý ở góc trái: việc giao được rồi, hoặc hôm nay hết hạn
function goiYViec(){for(const v of S.viec.nhan){const n=TEN_NGUOI[nguoiNhan(v)],t=n[0].toLowerCase()+n.slice(1),k=ketViec(S,v);if(!k)return`Ghé ${t}: ${VIEC[v.k].nut(v).toLowerCase()}.`;if(v.han==S.day)return`${VIEC[v.k].ten}: hôm nay hết hạn. ${k}.`}
 const m=viecThay(S)[0];return m?`${TEN_NGUOI[VIEC[m.k].nguoi]} có chuyện muốn nhờ.`:''}
function chuaGio(){for(const v of chuaDo(S))canhBao(`Nhớ chừa đồ: ${VIEC[v.k].can(v)} cho ${TEN_NGUOI[VIEC[v.k].nguoi]}.`)}
// dấu trên đầu: bong bóng có dấu hỏi là có chuyện nhờ, dấu tích xanh là giao được rồi
const bongNho=spr(16,18,p=>{p('#fff',2,1,12,11);p('#fff',1,2,14,9);p('#fff',6,12,4,2);p('#fff',7,14,2,1);p('#c93a2b',6,3,4,1);p('#c93a2b',5,4,2,2);p('#c93a2b',9,4,2,2);p('#c93a2b',8,6,2,1);p('#c93a2b',7,7,2,1);p('#c93a2b',7,9,2,2)});
const bongXong=spr(16,18,p=>{p('#fff',2,1,12,11);p('#fff',1,2,14,9);p('#fff',6,12,4,2);p('#fff',7,14,2,1);for(const[x,y]of[[4,6],[5,7],[6,8],[7,7],[8,6],[9,5],[10,4]])p('#2f8a3f',x,y,2,2)});
function veDauViec(){for(const n in CHO_NGUOI){const giao=S.viec.nhan.some(v=>nguoiNhan(v)==n&&!ketViec(S,v)||v.k=='cam'&&!v.vac&&n=='ba'),moi=viecThay(S).some(v=>VIEC[v.k].nguoi==n);if(!giao&&!moi)continue;const[x,y]=CHO_NGUOI[n];g.drawImage(giao?bongXong:bongNho,x-8,y-10+(Math.sin(T*3)*2|0)-(n=='sau'&&S.sick=='dom'?16:0))}}
// đàn gà nhảy rào của anh Tư: đứng mổ quanh chỗ lạc, lại gần thì hoảng, bay về chòi
const gaS=[0,1].map(f=>spr(16,15,p=>{p('#b5532a',4,6,8,5);p('#d8783a',5,6,5,2);p('#8f3d1e',10,3,3,6);p('#d8783a',11,3,2,3);p('#d93d33',11,1,3,2);p('#f0b02e',14,4,1,1);p('#2b1a1c',12,4,1,1);p('#1f5a4a',1,3,3,5);p('#2f7a5a',2,2,2,3);p('#f0b02e',f?5:6,11,1,3);p('#f0b02e',f?9:8,11,1,3)}));
const gaBay=[]; // {x,y,t}: con đang chạy về
const viecGa=()=>S?.viec.nhan.find(v=>v.k=='ga');
function tickViec(dt){const v=viecGa();if(v)for(let i=v.ga.length;i--;){const[x,y]=v.ga[i];if(Math.hypot(x-me.x,y-me.y)<30){v.ga.splice(i,1);gaBay.push({x,y});fl(x,y-16,'Cục tác!');snd('blip');burst(x,y-6,'#d8783a',8,20);if(!v.ga.length)fl(me.x,me.y-34,'Gà về đủ rồi, ghé nói anh Tư')}}
 for(let i=gaBay.length;i--;){const b=gaBay[i],dx=560-b.x,dy=336-b.y,d=Math.hypot(dx,dy);if(d<8)gaBay.splice(i,1);else{b.x+=dx/d*120*dt;b.y+=dy/d*120*dt}}
 for(const m of viecThay(S))if(!S.did['nho'+m.k]&&VIEC[m.k].gio&&m.ngay==S.day){S.did['nho'+m.k]=1;fl(me.x,me.y-30,TEN_NGUOI[VIEC[m.k].nguoi]+' có chuyện nhờ!');snd('chuong')}}
const vatGa=()=>[...(viecGa()?.ga||[]).map(([x,y],i)=>[y,()=>{const n=Math.sin(T*2+i*2)>0?1:0;shadow(x,y,5);g.drawImage(gaS[n],x-8,y-14)}]),...gaBay.map(b=>[999,()=>{const m=b.x>560;g.save();g.translate(b.x|0,b.y|0);if(m)g.scale(-1,1);g.drawImage(gaS[(T*12|0)%2],-8,-16+(Math.sin(T*16)*3|0));g.restore()}])];

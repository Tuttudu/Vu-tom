/* ================= ĐẶT LÚ (phần tính toán, không dính gì tới hình ảnh) ================= */
// Lú là việc làm thêm quanh kênh, không đụng gì tới con tôm trong ao. Mọi con số ở file này là ƯỚC LƯỢNG để chơi.
const LU_DAU=2,LU_TOI_DA=3,GIA_LU=.5; // số lú có sẵn, số lú nhiều nhất, giá một cái (triệu đồng)
const SO_COC=6; // mỗi cọc một tính chất trong TINH_CHO
const GIO_LU=.5; // đặt hoặc kéo một cái lú mất chừng này giờ trong game
// Ngâm 1 tới 3 đêm rồi kéo lúc nào trong ngày cũng được. luot: đêm đó có mấy lượt con vô lú; to: phần con lớn (bự, giá gấp GIA_TO)
const DEM_LU=[0,{luot:3,to:0},{luot:6,to:.25},{luot:3,to:.3}],DEM_TOT=3;
const RUI_DEM3=.3,RUI_TRE=.5,HAO_TRE=.5; // đêm thứ ba: khả năng gặp chuyện; từ đêm thứ tư: khả năng gặp chuyện và phần đồ hao mỗi đêm
const RUI={rach:{mat:.5,chu:'Lú bị rách một lỗ, đồ chui ra bớt.'},rai:{mat:.6,chu:'Rái cá phá lú, ăn còn sót lại chút đỉnh.'},hao:{mat:.35,chu:'Ngâm lâu, có con chết ngộp phải bỏ.'}},VA_LU=.1; // mat: phần đồ mất; VA_LU: tiền vá lú rách, triệu đồng
// mồi cho một cái lú: giá triệu đồng, hop là hệ số dễ dính của từng loài
const MOI={cam:{ten:'Cám tôm',gia:.01,hop:{cua:.7,ca:1,tom:1.1,oc:1.2}},tap:{ten:'Cá tạp',gia:.03,hop:{cua:2,ca:1.3,tom:1,oc:.8}}};
const LOAI={cua:'cua',ca:'cá lóc',tom:'tôm càng',oc:'ốc'}; // ốc tính theo mớ
const DE_DINH={cua:.08,ca:.1,tom:.09,oc:.12}; // khả năng dính từng loài trong một lượt ở chỗ trung bình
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
const VONG_NUOC=5,NGAY_LON=3,NUOC_LU={lon:{cua:1.25,tom:1.2},kem:{cua:.8,ca:1.15,oc:1.2}},TEN_NUOC={lon:'nước rong',kem:'nước kém'};
const conNuoc=(S,d=S.day)=>((S.trai.soVu-1)*LAST+d-1)%VONG_NUOC<NGAY_LON?'lon':'kem';
/* Món hiếm: mỗi đêm ngâm có HIEM_DEM khả năng dính, nhân với mức hợp của đêm đó (nước, trời, chỗ; món nào thiếu dấu hiệu thì nhân LECH). Một cái lú chỉ dính một món.
   gia: bán được cho cô Ba, triệu đồng; không có gia là đồ lạ, cất trong hộp chờ chuyện của các nhân vật; cho: số thứ tự trong TINH_CHO; goi: gợi ý trong bộ sưu tập, phải khớp với nuoc, troi, cho */
const HIEM_DEM=[0,.007,.022,.048],LECH=.35,HIEM_TB=1.4,DA_CO=.3; // HIEM_TB: tổng mức hợp của một đêm trung bình; DA_CO: đồ lạ đã có rồi thì ít gặp lại
const HIEM={
 gach:{ten:'cua gạch son',dv:'con',gia:.9,nuoc:['lon'],cho:[0],goi:'Đi theo con nước rong. Chỗ nào hay dính cua thì canh chỗ đó.'},
 tomx:{ten:'tôm càng xanh cỡ lớn',dv:'con',gia:.8,troi:['nang','nong'],cho:[2],goi:'Trời nắng, chỗ nước chảy có nhiều tôm.'},
 chem:{ten:'cá chẽm lớn',dv:'con',gia:1,nuoc:['lon'],troi:['mua','bao'],cho:[4],goi:'Trời mưa mà trúng nước rong, nó mò vô gần cống kiếm mồi.'},
 xu:{ten:'đồng xu cũ',dv:'',nuoc:['kem'],cho:[3],goi:'Nước kém, lòng kênh cạn, mấy thứ chìm dưới bãi bùn nhiều ốc mới lòi ra.'},
 chai:{ten:'chai có lá thư',dv:'',troi:['mua','bao'],cho:[4,5],goi:'Ai thả trôi không biết. Mưa gió là tấp vô bờ.'},
 tuong:{ten:'tượng gỗ nhỏ',dv:'',nuoc:['lon'],troi:['may','bao'],cho:[1],goi:'Trôi từ trên nguồn về. Nước rong ngập bãi là nó mắc vô đám bèo.'},
 lac:{ten:'lục lạc đồng',dv:'cái',nuoc:['kem'],troi:['nang','nong','may'],cho:[5],goi:'Trâu lội qua kênh làm rớt. Trời ráo, nước kém, chỗ bờ cạn dễ thấy.'},
 rua:{ten:'rùa',dv:'con',troi:['nang','nong'],cho:[1,5],goi:'Trời nắng nó hay bò lên phơi mình gần đám bèo, bờ cạn.'}};
const TEN_DO={...LOAI,...Object.fromEntries(Object.entries(HIEM).map(([k,h])=>[k,h.ten]))},DON_VI=k=>HIEM[k]?HIEM[k].dv:k=='oc'?'mớ':'con';
// thả rùa: RUA_CHO đêm đầu chưa có gì, rồi RUA_DAI đêm sau chỗ đó hên: dễ dính hơn và dễ gặp món hiếm hơn
const RUA_CHO=2,RUA_DAI=6,RUA_DINH=1.25,RUA_HIEM=2,ruaHen=(t,i)=>t.rua[i]>0&&t.rua[i]<=RUA_DAI;
const hopHiem=(S,i,k,d)=>{const h=HIEM[k],o=(a,v)=>!a||a.includes(v)?1:LECH;return o(h.nuoc,conNuoc(S,d))*o(h.troi,S.wx[d-1])*o(h.cho,choDat(S.trai.lu)[i])};
function dinhHiem(S,i,d,dem){const t=S.trai.lu,ks=Object.keys(HIEM),w=ks.map(k=>hopHiem(S,i,k,d));if(R()>=HIEM_DEM[dem]*cl(w.reduce((a,b)=>a+b,0)/HIEM_TB,.5,2)*(ruaHen(t,i)?RUA_HIEM:1))return'';
 const v=w.map((x,j)=>HIEM[ks[j]].gia||ks[j]=='rua'||!t.bo[ks[j]]?x:x*DA_CO);let r=R()*v.reduce((a,b)=>a+b,0);return ks.find((k,j)=>(r-=v[j])<0)||ks[0]}
// Con nhỏ: ốc không tính nhỏ lớn. tru[i] là độ sung của cọc i, 1 là bình thường. Giữ thì cạn dần, thả thì mấy hôm sau sung hơn, để yên thì từ từ về lại 1
const PHAN_NHO=.35,TRU_GIU=.045,TRU_LON=.01,TRU_THA=.045,TRU_HOI=.08,TRU_MIN=.4,TRU_MAX=1.5,LON_LEN=.35; // LON_LEN: mỗi đêm mấy phần con đã thả kịp lớn
const CAN=.85,SUNG=1.1; // dưới, trên mức này thì người chơi nhìn ra được
// phần theo trại: so là số lú đang có; cho[i] là số thứ tự trong TINH_CHO của cọc i (0 là chưa xáo, xáo lúc đặt lú lần đầu)
// bo: bộ sưu tập món hiếm, đã gặp mỗi món mấy lần; rua[i]: còn mấy đêm nữa hết hên nhờ thả rùa ở cọc i
// sotay[i]: lan là số lần kéo, trong là số lần trống, số con từng loài, cuoi là lần kéo gần nhất; uom[i] là phần sung sắp có nhờ mấy con vừa thả
const moiLuTrai=()=>({so:LU_DAU,cho:0,bo:{},rua:Array(SO_COC).fill(0),tru:Array(SO_COC).fill(1),uom:Array(SO_COC).fill(0),sotay:Array.from({length:SO_COC},()=>({lan:0,trong:0,cua:0,ca:0,tom:0,oc:0,cuoi:0}))});
function choDat(t){if(!t.cho){t.cho=[0,1,2,3,4,5];for(let i=5;i;i--){const j=R()*(i+1)|0;[t.cho[i],t.cho[j]]=[t.cho[j],t.cho[i]]}}return t.cho}
// cô Ba mua một con, triệu đồng (ốc tính một mớ). Một con trong game thay cho cả mớ ngoài đời, để siêng thì một vụ thêm chừng 20 triệu với 10 tới 12 chuyến ra kênh; con nhỏ chỉ được mấy phần. Để quá GIU_DO ngày thì hư
const GIA_DO={cua:.16,ca:.12,tom:.14,oc:.05},GIA_NHO=.3,GIA_TO=2,GIU_DO=3; // đồ ngâm quá một đêm kém tươi, để được ít hơn một ngày
const giaDo=c=>(GIA_DO[c.k]||HIEM[c.k]?.gia)*(c.nho?GIA_NHO:c.to?GIA_TO:1),giaGio=(S,k)=>S.lu.gio.reduce((a,c)=>a+(!k||c.k==k?giaDo(c):0),0); // cả giỏ, hoặc riêng một loài
function banGio(S,k){const v=giaGio(S,k);S.lu.gio=S.lu.gio.filter(c=>k&&c.k!=k);if(v)tienLu(S,v);return v}
const sapHu=S=>S.lu.gio.filter(c=>S.day-c.ngay>=GIU_DO); // qua đêm nay là hư
// hết vụ: gom lú về, đồ trong giỏ bán hết cho cô Ba
function donLu(S){S.lu.dat.fill(0);return banGio(S)}
// phần theo vụ: dat[i] là lú ở cọc i, 0 là cọc trống: {moi, ngay: ngày đặt, dem: đã ngâm mấy đêm, hiem: món hiếm đang dính, bat: các con đang dính {k: loài, nho: con nhỏ, to: con lớn}, hong: chuyện xui (khóa của RUI), mat: số con đã mất}; gio: giỏ đồ bắt được {k, nho, to, ngay}; tien: thu trừ mồi của vụ này
const moiLu=()=>({dat:Array(SO_COC).fill(0),gio:[],tien:0});
const luRanh=S=>S.trai.lu.so-S.lu.dat.filter(Boolean).length;
const luCho=S=>S.lu.dat.filter(l=>l?.dem).length; // số lú đã ngâm ít nhất một đêm
const luLau=S=>S.lu.dat.map((l,i)=>l?.dem>=DEM_TOT?i+1:0).filter(Boolean); // mấy cọc đã ngâm đủ ba đêm, để nữa là hao mạnh
// tiền làm thêm ghi sổ riêng, không vào lời lỗ của vụ
function tienLu(S,v){S.trai.money+=v;S.trai.chi.lu+=v;S.lu.tien+=v}
// cám vét đáy bao lúc nào cũng có, hết hạn mức nợ vẫn đặt được; cá tạp thì phải mua
const duMoi=(S,m)=>m=='cam'||duTien(S,MOI[m].gia);
function datLu(S,i,m){if(S.lu.dat[i]||luRanh(S)<1||!duMoi(S,m))return 0;choDat(S.trai.lu);tienLu(S,-MOI[m].gia);S.lu.dat[i]={moi:m,ngay:S.day,dem:0,bat:[],hiem:'',hong:'',mat:0};return 1}
// khả năng dính từng loài trong một lượt, theo chỗ, mồi, thời tiết và con nước của ngày d
function deDinh(S,i,m,d=S.day){const c=TINH_CHO[choDat(S.trai.lu)[i]],w=S.wx[d-1],n=conNuoc(S,d),chung=(c[n]||1)*(w=='mua'||w=='bao'?c.mua||1:1),o={};
 for(const k in LOAI)o[k]=DE_DINH[k]*c.hop[k]*MOI[m].hop[k]*(TROI_LU[w][k]||1)*(NUOC_LU[n][k]||1)*chung*S.trai.lu.tru[i]*(ruaHen(S.trai.lu,i)?RUA_DINH:1);return o}
function batDem(S,i,m,d,{luot,to}=DEM_LU[1]){const o=deDinh(S,i,m,d),tong=Math.max(1,Object.values(o).reduce((a,b)=>a+b,0)/.9),bat=[];
 for(let n=0;n<luot;n++){let r=R()*tong;for(const k in o){r-=o[k];if(r<0){const nho=k!='oc'&&R()<PHAN_NHO?1:0;bat.push({k,nho,to:!nho&&k!='oc'&&R()<to?1:0});break}}}return bat}
// thêm một đêm ngâm cho lú ở cọc i, d là ngày vừa qua
function ngamDem(S,i,d){const l=S.lu.dat[i],bo=p=>{const n=l.bat.length;l.bat=l.bat.filter(()=>R()>=p);l.mat+=n-l.bat.length};
 if(++l.dem<=DEM_TOT)l.bat.push(...batDem(S,i,l.moi,d,DEM_LU[l.dem]));else{bo(HAO_TRE);if(HIEM[l.hiem]?.gia&&R()<HAO_TRE){l.hiem='';l.mat++}}
 l.hiem||=l.dem<=DEM_TOT?dinhHiem(S,i,d,l.dem):'';
 if(!l.hong&&l.dem>=DEM_TOT&&R()<(l.dem>DEM_TOT?RUI_TRE:RUI_DEM3)){l.hong=['rach','rai','hao'][R()*3|0];bo(RUI[l.hong].mat)}}
// chạy mỗi đêm, sau khi đã sang ngày mới
function demLu(S,log=[]){const t=S.trai.lu;for(let i=0;i<SO_COC;i++){const v=t.uom[i]*LON_LEN;t.uom[i]-=v;t.tru[i]=cl(t.tru[i]+(1-t.tru[i])*TRU_HOI+v,TRU_MIN,TRU_MAX)}
 S.lu.dat.forEach((l,i)=>{if(l)ngamDem(S,i,S.day-1)});t.rua=t.rua.map(n=>Math.max(0,n-1));
 const hu=S.lu.gio.filter(c=>S.day-c.ngay>GIU_DO);if(hu.length){S.lu.gio=S.lu.gio.filter(c=>S.day-c.ngay<=GIU_DO);log.push(`Đồ trong giỏ để lâu quá, hư ${hu.length} con phải bỏ.`)}
 const n=S.lu.dat.map((l,i)=>l?`cọc ${i+1} ${l.dem} đêm`:'').filter(Boolean),lau=luLau(S);if(n.length)log.push(`Lú đang ngâm: ${n.join(', ')}.${lau.length?` Kéo cọc ${lau.join(', ')} đi, để thêm là hao mạnh.`:''}`)}
// thời gian trôi trong lúc làm, cho máy chơi; người chơi thì đồng hồ chạy trong tick
function quaGio(S,g){const h=Math.floor(S.h);S.h+=g;for(let k=h+1;k<=S.h&&k<24;k++)hour(S,k)}
// kéo lú lên: món hiếm bán được thì vô giỏ, đồ lạ thì ghi vô bộ sưu tập, rùa thì thả liền tại chỗ (moiGap: lần đầu gặp món đó); con nhỏ trả ra để chọn giữ hay thả bằng conNho, còn lại vô giỏ; sổ tay tự ghi. va: tiền vá nếu lú rách
function keoLu(S,i){const l=S.lu.dat[i];if(!l?.dem)return null;S.lu.dat[i]=0;const bat=l.bat,s=S.trai.lu.sotay[i],tuoi=l.dem>1?S.day-1:S.day,va=l.hong=='rach'?VA_LU:0;if(va)tienLu(S,-va);
 const hiem=l.hiem,t=S.trai.lu,moiGap=hiem&&!t.bo[hiem];if(hiem){t.bo[hiem]=(t.bo[hiem]||0)+1;if(HIEM[hiem].gia)S.lu.gio.push({k:hiem,nho:0,to:0,ngay:tuoi});if(hiem=='rua')t.rua[i]=RUA_CHO+RUA_DAI}
 s.lan++;if(!bat.length&&!hiem)s.trong++;for(const c of bat){s[c.k]++;c.ngay=tuoi;if(!c.nho){S.lu.gio.push(c);haoCho(S,i,TRU_LON)}}
 s.cuoi={nuoc:conNuoc(S,l.ngay),wx:S.wx[l.ngay-1],moi:l.moi,dem:l.dem,bat:{...demCon(bat),...hiem&&{[hiem]:1}}};return{bat,hiem,moiGap,nho:bat.filter(c=>c.nho),mat:l.mat,hong:l.hong,dem:l.dem,moi:l.moi,va}}
const haoCho=(S,i,v)=>{const t=S.trai.lu.tru;t[i]=Math.max(TRU_MIN,t[i]-v)};
function conNho(S,i,nho,giu){for(const c of nho)if(giu){S.lu.gio.push(c);haoCho(S,i,TRU_GIU)}else S.trai.lu.uom[i]+=TRU_THA}
const demCon=a=>{const o={};for(const c of a){const k=c.k+(c.to?'+':'');o[k]=(o[k]||0)+1}return o}; // đếm theo loài, con lớn đếm riêng ở khóa có dấu +
// bản lưu trước v6 chưa có lú
function themLu(s){s.lu=moiLu();for(const t of[s.trai,s.dau])if(t){t.lu=moiLuTrai();t.chi.lu=0}}
// bản v6 cho mua tới 5 lú: phần dư cô Ba lấy lại đúng giá mua. Lú dư đang nằm dưới nước thì đồ lớn bên trong vô giỏ rồi thu lú về
function botLu(s){for(const t of[s.trai,s.dau]){const du=t?Math.max(0,t.lu.so-LU_TOI_DA):0;if(t)Object.assign(t.lu,{bo:{},rua:Array(SO_COC).fill(0)});if(!du)continue;t.lu.so-=du;t.money+=du*GIA_LU;t.dauTu-=du*GIA_LU;if(t==s.trai)s.tips.hoanLu=du}
 for(let i=SO_COC;i--&&s.lu.dat.filter(Boolean).length>s.trai.lu.so;)if(s.lu.dat[i]){for(const c of s.lu.dat[i].bat||[])if(!c.nho)s.lu.gio.push({k:c.k,nho:0,to:0,ngay:s.day});s.lu.dat[i]=0}
 s.lu.dat=s.lu.dat.map(l=>l&&{moi:l.moi,ngay:l.ngay,dem:l.bat?1:0,bat:(l.bat||[]).map(c=>({k:c.k,nho:c.nho,to:0})),hiem:'',hong:'',mat:0})}

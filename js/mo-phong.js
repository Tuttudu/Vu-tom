/* ================= MÔ PHỎNG AO (không dính gì tới hình ảnh) ================= */
const R=Math.random,cl=(v,a,b)=>v<a?a:v>b?b:v,TAU=Math.PI*2;
const LAST=30,DEBT=220,FEED=.032; // tiền tính bằng triệu đồng; 1 ngày trong game ~ 3 ngày ngoài đời
const HET_CU=[14,21]; // giờ hết cữ sáng, giờ hết cữ chiều
const cuAn=h=>h<HET_CU[0]?0:h<HET_CU[1]?1:-1; // 0: cữ sáng, 1: cữ chiều, -1: hết giờ cho ăn
// Cò, tính theo giờ trong game (đổi từ mức cũ theo giây thật, lúc 1 giờ = 2,8 giây)
const CO_XUONG=.035*2.8,CO_AN=.0011*2.8; // số lần cò xuống mỗi giờ; phần đàn tôm một con cò ăn mỗi giờ
const NHAC_CU=18; // từ giờ này chưa cho ăn cữ chiều thì gợi ý chuyển màu cảnh báo
// cữ c của hôm nay: 'xong' đã cho, 'cho' đang chờ, 'lo' đã lỡ, 'chua' chưa tới giờ
const trangCu=(S,c)=>{const b=cuAn(S.h);return S.fed[c]?'xong':b==c?'cho':b<0||b>c?'lo':'chua'};
// Tôm đói. Các số dưới đây là ƯỚC LƯỢNG để chơi, chưa đối chiếu với ao thật.
const CU_DU=.3; // cả đàn ăn dưới 30% sức ăn thì coi như bỏ cữ đó
const DOI_SUC=.12,DOI_SAN=65; // từ ngày đói thứ hai: sức tôm mất mỗi giờ; đói không kéo sức xuống dưới mức sàn này
const DOI_HAO=.0003,DOI_MAX=3; // phần đàn bị ăn nhau mỗi giờ; mỗi ngày đói thêm thì nặng thêm một bậc, tối đa 3 bậc
// Oxy sau bữa ăn. Cũng là số ƯỚC LƯỢNG, chỉnh sao cho đủ hai cữ và chăm kỹ thì kết quả gần như trước khi có phần này.
const TIEU_GIO=.09; // mỗi giờ tiêu hết 9% thức ăn trong bụng
const TIEU_OXY=.006,TIEU_NEN=.7; // mg/l oxy tốn mỗi giờ cho mỗi kg trong bụng; mức thở cũ coi như đã tính sẵn 0,7 cữ trong bụng
const NO_NGOP=3.5,NO_SUC=4,NO_HAO=.05; // bụng no một cữ mà oxy thấp hơn mức này 1 mg/l trở lên: sức mất thêm, phần đàn chết thêm mỗi giờ
const WX={nang:['Nắng đẹp',1],nong:['Nắng gắt',1.15],may:['Nhiều mây',.6],mua:['Mưa',.35],bao:['Mưa lớn',.2]};
const PRICE=[[250,45],[150,68],[100,88],[80,98],[60,112],[50,122],[40,136],[30,158],[25,170]];
const rate=w=>.085*Math.pow(w,-.36);
function price(w){const s=1000/w;if(s>=250)return 45*250/s;for(let i=1;i<PRICE.length;i++){const[a,p]=PRICE[i-1],[b,q]=PRICE[i];if(s>=b)return p+(q-p)*(a-s)/(a-b)}return 170}
const BAN=7; // đổi cấu trúc S thì tăng số này và thêm bước chuyển vào nangCap
// sổ ước lượng trong ngày: lon là số gam lớn thêm, mat là phần sức ăn mất theo từng lý do, qua là size, giá, bệnh lúc sáng
const moiUoc=(w,m=1,b=0)=>({lon:0,mat:{},qua:{w,m,b}});
// nhận bản lưu cũ, trả về bản dùng được hoặc null
function nangCap(s){if(!s||!(s.v>=1&&s.v<=BAN))return null;
 if(s.v<2)Object.assign(s,moiUoc(s.estW,s.market,s.sick?1:0),{an:[...s.fed],bo:0,doi:0,tieu:0,hist:[[s.day,+s.estW.toFixed(2)]]}); // hist cũ ghi số tôm thật nên bỏ, biểu đồ vẽ tiếp từ hôm nay
 if(s.v<3)tachTrai(s);
 if(s.v<4)themSoNo(s);
 if(s.v<5){suaSang(s);s.ung=null;s.trai.daUng=0}
 if(s.v<6)themLu(s);
 if(s.v<7){botLu(s);themViec(s)}
 s.v=BAN;return s}
// rai, raiQua: số kg đã rải từng cữ hôm nay và hôm qua; sang: {left,hungry} của lần xem sàng gần nhất. Dùng cho cho ăn nhanh
// an: phần sức ăn đã ăn ở từng cữ hôm nay; bo: vừa bỏ cữ mà chưa cho ăn lại; doi: số ngày liên tiếp có bỏ cữ; tieu: kg thức ăn còn trong bụng cả đàn
// Đường mục tiêu: gam mỗi con lúc sáng của một vụ nuôi tốt. ƯỚC LƯỢNG, lấy trung vị các vụ chăm kỹ, đủ hai cữ do máy chơi; bốn mật độ gần như nhau.
const MUC_TIEU=[[1,1.5],[5,2.8],[10,5.3],[15,8.3],[20,11.8],[25,16.1],[30,21]];
const mucTieu=d=>{for(let i=1;i<MUC_TIEU.length;i++){const[a,p]=MUC_TIEU[i-1],[b,q]=MUC_TIEU[i];if(d<=b)return p+(q-p)*(d-a)/(b-a)}return MUC_TIEU.at(-1)[1]};
const tienGiong=d=>d*1000*.00012; // triệu đồng cho cả ao
// thả vụ mới cho trại; không đưa trại vào thì mở trại mới
function newGame(d,trai=moiTrai(),caiTao='ky'){
 const wx=['nang','nang'];
 while(wx.length<LAST+4){const p=wx.at(-1),r=R();wx.push(p=='bao'?(r<.5?'mua':'may'):p=='mua'?(r<.2?'bao':r<.5?'mua':r<.8?'may':'nang'):r<.45?'nang':r<.62?'nong':r<.82?'may':r<.95?'mua':'bao')}
 const n=d*1000,giong=tienGiong(d);trai.money-=giong;
 const S={v:BAN,trai,d,n,n0:n,w:1.5,estN:n,estW:1.5,day:1,h:6,o:6,gas:.2,algae:32,caiTao,sludge:CAI_TAO[caiTao].day,phb:7.9,health:92,on:1,
  cost:{giong,an:0,dien:0,xuly:0,lai:0},dauTu:0,dau:null,ung:null,chet:{},suc:{},hut:{},income:0,sold:0,wx,market:1,fed:[0,0],tray:null,lastTray:'',lastKg:0,rai:[0,0],raiQua:[0,0],sang:null,
  did:{},sick:null,cure:0,neighbor:0,outage:0,cuts:0,dead:0,kg:0,minO:6,hist:[[1,1.5]],over:0,tips:{},...moiUoc(1.5),an:[0,0],bo:0,doi:0,tieu:0,lu:moiLu()};
 moiViec(S);return S
}
const bio=S=>S.n*S.w/1000;
const ph=(S,h=S.h)=>S.phb+S.algae/100*1.1*Math.cos((h-15)/24*TAU);
// ghi vì đâu mà tôm chết (S.chet, số con) và mất sức (S.suc), để cuối vụ nói lý do thua. Chỉ ghi, không đổi kết quả; hệ số phải khớp với hour()
function ghiChet(S,k,st,dev,ngop,doi){const c=S.chet,s=S.suc,cong=(o,n,v)=>{if(v>0)o[n]=(o[n]||0)+v};
 cong(c,'oxy',(Math.max(0,2-S.o)*.022+ngop*NO_HAO)*k);cong(c,'gas',Math.max(0,S.gas-4)*.0022*k);cong(c,'ph',Math.max(0,dev-.4)*.004*k);cong(c,'yeu',S.health<35?.0015*k:0);cong(c,'doi',doi*DOI_HAO*k);
 if(S.sick)cong(c,S.sick,(S.sick=='dom'?.013:.0006)*k);
 cong(s,'oxy',Math.max(0,3.5-S.o)*1.6+ngop*NO_SUC);cong(s,'gas',Math.max(0,S.gas-2)*.7);cong(s,'ph',dev*2);cong(s,'doi',st>0?0:doi*DOI_SUC);if(S.sick)cong(s,S.sick,.5)}
function hour(S,h,dry){
 const sun=h>=6&&h<18?Math.sin((h-6)/12*Math.PI):0,wf=WX[S.wx[S.day-1]][1],B=bio(S),rain=S.wx[S.day-1]=='mua'?1:S.wx[S.day-1]=='bao'?2:0;
 const off=S.outage&&h>=19&&!S.trai.gen,f=off?0:S.on;
 S.o=cl(S.o+sun*wf*1.5*S.algae/50-(.12+S.algae*.006+S.sludge*.004+B*.00045+(S.tieu-need(S)*TIEU_NEN)*TIEU_OXY)+(.06+f*.13)*(7.5-S.o),0,13);
 const ngop=cl(NO_NGOP-S.o,0,1)*cl(S.tieu/need(S),0,1.5);S.tieu*=1-TIEU_GIO;
 const doi=cl(S.doi-1,0,DOI_MAX);
 S.gas=Math.max(0,S.gas*.98+S.sludge*.0011+B*.0000025);
 S.phb+=(7.9-S.phb)*.008-rain*.022;
 const p=ph(S,h),dev=Math.max(0,7.2-p,p-9);
 const st=Math.max(0,3.5-S.o)*1.6+Math.max(0,S.gas-2)*.7+dev*2+ngop*NO_SUC;
 S.health=cl(S.health+(st>0?-st:doi&&S.health>=DOI_SAN?0:.55)-(S.sick?.5:0),0,100);
 if(doi&&S.health>DOI_SAN)S.health=Math.max(DOI_SAN,S.health-doi*DOI_SUC);
 let m=.00013*(1+S.d/400)+Math.max(0,2-S.o)*.022+Math.max(0,S.gas-4)*.0022+Math.max(0,dev-.4)*.004+(S.health<35?.0015:0)+doi*DOI_HAO+ngop*NO_HAO;
 if(S.sick=='dom')m+=.013;if(S.sick=='phan')m+=.0006;
 const x=S.n*Math.min(m,.5);S.n-=x;S.dead+=x;if(!dry)ghiChet(S,x/m,st,dev,ngop,doi);S.minO=Math.min(S.minO,S.o);
 // hết giờ một cữ thì xét có bỏ cữ không; hết cữ chiều thì tính ngày đói, ăn đủ lại thì hồi trong 1 tới 2 ngày
 const c=HET_CU.indexOf(h);if(c>=0&&S.an[c]<CU_DU)S.bo=1;
 if(c==1)S.doi=Math.min(...S.an)<CU_DU?S.doi+1:Math.max(0,Math.min(S.doi,2)-1);
 if(!dry&&!off){const c=S.on*.02;S.trai.money-=c;S.cost.dien+=c}
}
const sucAn=S=>({oxy:cl((S.o-1.5)/3,.15,1),gas:cl(1.15-S.gas*.09,.3,1),benh:S.sick=='phan'?.5:S.sick=='dom'?.25:1,yeu:cl(S.health/70,.4,1),mua:S.wx[S.day-1]=='bao'?.75:1}); // từng thứ làm tôm ăn yếu
const appetite=S=>Object.values(sucAn(S)).reduce((a,b)=>a*b,1);
const need=S=>bio(S)*rate(S.w)*1.5; // một cữ
const advise=S=>S.estN*S.estW/1000*rate(S.estW)*1.5;
// Phần người chơi được thấy: chỉ dùng số tôm ước lượng và các chỉ số trên bảng, không đụng S.n, S.w
const anDuoc=S=>Math.min(1,appetite(S)*1.04); // tôm chịu ăn mấy phần một cữ
const tangUoc=(S,kg,w=S.estW)=>kg*1000/(S.estN*1.25)*cl(1.08-S.estN*w/16e6,.7,1); // ăn chừng này kg thì mỗi con lớn thêm mấy gam
const cuSeLo=S=>[0,1].filter(c=>!S.fed[c]&&c>=(cuAn(S.h)<0?1:cuAn(S.h))); // đi ngủ bây giờ thì bỏ những cữ nào
function tangToiDa(S,w){let x=w;for(let i=0;i<2;i++)x+=tangUoc(S,S.estN*x/1000*rate(x)*1.5,x);return x-w} // no đủ hai cữ, nước tốt
// ao đáng bao nhiêu triệu: size w và giá là số chú Sáu bắt mẫu tại chỗ, số con là số ước lượng. Bảng chú Sáu và báo cáo sáng dùng chung hàm này.
const giaUoc=(S,w=S.w,m=S.market,b=S.sick)=>S.estN*w/1000*.97*price(w)*m*(b?.72:1)*giaChu(S)/1000;
// độ rộng khoảng đoán quanh số ước lượng: mới chài thì hẹp, lâu chưa chài thì rộng. ƯỚC LƯỢNG: chài lệch tối đa 8%, cả vụ hao chừng 15%.
const CHAI_MOI=3,DOAN_HEP=.1,DOAN_RONG=.25;
const moiChai=S=>S.sampled!=null&&S.day-S.sampled<=CHAI_MOI;
// ghi cữ này lớn thêm bao nhiêu, hụt bao nhiêu và vì đâu
function ghiUoc(S,kg){const a=advise(S),tran=anDuoc(S),an=Math.min(kg/a,tran),them=tangUoc(S,a*an),f=sucAn(S),vi=Object.keys(f).reduce((x,y)=>f[y]<f[x]?y:x);
 S.mat.thieu=(S.mat.thieu||0)+tran-an;S.mat[vi]=(S.mat[vi]||0)+1-tran;S.lon+=them;S.estW+=them}
// sàng ăn: muc là số kg đã rải chia cho số kg tôm ăn được của cữ đó; dưới DOI_LAM là đói lắm, dưới VUA_SACH là còn đói
const DOI_LAM=.7,VUA_SACH=.95,AN_YEU=.9; // AN_YEU: oxy, khí độc, bệnh, mưa lớn làm sức ăn còn dưới mức này thì sàng phải nói rõ
const anYeu=S=>{const f=sucAn(S);return['oxy','gas','benh','mua'].filter(k=>f[k]<AN_YEU)};
// nên nhân lượng cám cữ sau với bao nhiêu theo sàng; tôm đang ăn yếu thì không khuyên tăng
const theoSang=t=>t.left>.1?.88:t.yeu.length||t.muc>=VUA_SACH?1:t.muc<DOI_LAM?1.25:1.1;
// bản lưu cũ chưa có muc, và chữ hungry cũ bị ngược: coi như sàng vừa sạch
function suaSang(s){if(s.tray){s.tray.muc=s.tray.left>.02?1/(1-s.tray.left):1;s.tray.hungry=false;s.tray.yeu=[]}if(s.sang)s.sang={left:s.sang.left,hungry:false};s.lastTray=''}
function feed(S,kg){
 const slot=S.h<HET_CU[0]?0:1,n=need(S)*appetite(S)*1.04,eat=Math.min(kg,n),left=(kg-eat)/kg,yeu=anYeu(S);
 S.fed[slot]=1;S.rai[slot]=kg;S.an[slot]=eat/n;if(eat/n>=CU_DU)S.bo=0;S.tieu+=eat;ghiUoc(S,kg);S.kg+=kg;S.lastKg=kg;const c=kg*FEED;S.trai.money-=c;S.cost.an+=c;
 S.w+=eat*1000/(S.n*1.25)*cl(1.08-bio(S)/16000,.7,1);
 S.sludge=cl(S.sludge+(eat*.25+(kg-eat))*.045,0,100);S.algae=cl(S.algae+kg*.012,0,100);
 S.tray={left,muc:kg/n,hungry:kg/n<VUA_SACH,yeu,at:S.h+1.5,seen:0};
}
// kg: tính thử như vừa rải thêm chừng đó, theo số tôm ước lượng
const forecast=(S,kg=0)=>{const T=JSON.parse(JSON.stringify(S));T.minO=99;if(kg){const an=Math.min(kg,advise(S)*anDuoc(S));T.tieu+=an;T.sludge=cl(T.sludge+(an*.25+kg-an)*.045,0,100);T.algae=cl(T.algae+kg*.012,0,100)}for(let h=Math.ceil(T.h);h<24;h++)hour(T,h,1);for(let h=0;h<6;h++)hour(T,h,1);return T.minO};
function night(S){ // ngủ tới 6 giờ sáng, trả về nhật ký
 const log=[],w0=S.w0||1.5,d0=S.dead0||0;S.minO=S.o;
 for(let h=Math.floor(S.h)+1;h<24;h++)hour(S,h);
 S.day++;S.h=6;for(let h=0;h<6;h++)hour(S,h);
 S.algae+=2+S.sludge*.05-({mua:4,bao:9}[S.wx[S.day-2]]||0);S.algae=cl(S.algae,8,100);S.sludge*=.99;
 if(S.algae>88&&R()<.5){S.algae=22;S.o=Math.min(S.o,3);S.sludge+=14;S.gas+=1;log.push('Tảo tàn đồng loạt! Nước trong hẳn, oxy tụt, đáy ao dơ thêm.')}
 if(S.trai.money<0){const i=-S.trai.money*.005;S.trai.money-=i;S.cost.lai+=i}
 S.market=cl(S.market+(R()-.5)*.09+(1-S.market)*.1,.78,1.25);
 const hl=S.health;
 if(!S.sick&&S.day>5){
  const pd=.002+CAI_TAO[S.caiTao].mam+(hl<60?.04:0)+(hl<40?.09:0)+(S.neighbor>0?(S.did.water?.14:.012):0);
  const pp=S.day>8?.006+(S.sludge>45?.09:0)+(hl<70?.04:0):0,r=R();
  if(r<pd){S.sick='dom';log.push('Có tôm dạt bờ, vỏ lấm tấm đốm trắng. Bệnh này không có thuốc: thu gấp được bao nhiêu hay bấy nhiêu!')}
  else if(r<pd+pp){S.sick='phan';S.cure=0;log.push('Trên sàng có phân trắng, tôm bỏ ăn. Giảm thức ăn và đánh vi sinh 2 lần để cứu.')}
 }
 if(S.neighbor>0)S.neighbor--;S.outage=0;
 const r=R();
 if(S.day>4){
  if(r<.08){S.outage=1;log.push('Loa xã: tối nay cúp điện từ 19 giờ tới nửa đêm. Quạt sẽ đứng nếu không có máy phát.')}
  else if(r<.13&&!S.neighbor){S.neighbor=3;log.push('Ao anh Tư dính đốm trắng, bờ lở, nước tràn ra kênh. Ba ngày tới đừng thay nước!')}
  else if(r<.18){S.market=Math.min(1.28,S.market+.14);log.push('Nhà máy đang gom hàng, giá tôm nhích mạnh.')}
  else if(r<.23){S.market=Math.max(.75,S.market-.13);log.push('Tôm ra rộ khắp vùng, thương lái ép giá.')}
  else if(r<.27){S.trai.item.vs++;log.push('Hội nuôi tôm ấp cho 1 gói vi sinh dùng thử.')}
 }
 demLu(S,log);demViec(S,log);
 if(S.doi>1&&S.bo)log.push(`Tôm đói ${S.doi} ngày liền: yếu sức dần, quay ra cắn nhau, con nào mới lột vỏ là lãnh đủ. Cho ăn đủ hai cữ thì 1 tới 2 ngày là lại sức.`);
 const lo=[0,1].filter(c=>!S.fed[c]),q=S.qua;S.mat.bo=lo.length;
 {const g=tangToiDa(S,q.w)/2;for(const k in S.mat)S.hut[k]=(S.hut[k]||0)+S.mat[k]*g} // gam mỗi con hụt trong vụ, theo từng lý do
 const res={low:S.minO,dead:S.dead-d0,grow:S.w-w0,log,lo,lon:S.lon,toiDa:Math.max(S.lon,tangToiDa(S,q.w)),vi:Object.keys(S.mat).reduce((x,y)=>S.mat[y]>S.mat[x]?y:x),
  w0:q.w,w1:S.estW,gia0:giaUoc(S,w0,q.m,q.b),gia1:giaUoc(S)};
 Object.assign(S,moiUoc(S.estW,S.market,S.sick?1:0));
 S.dead0=S.dead;S.w0=S.w;S.did={};S.raiQua=S.rai;S.rai=[0,0];S.fed=[0,0];S.an=[0,0];S.tray=null;S.hist.push([S.day,+S.estW.toFixed(2)]); // size ước lượng mỗi sáng, cho biểu đồ
 return res
}
const giaChu=S=>S.ung?1-GIAM_UNG:1; // vụ có chú Sáu ứng vốn thì bán cho chú thấp hơn giá thị trường
// tru: phần tiền ứng chú Sáu trừ lại trong lần bán này
function sell(S,part){const kg=bio(S)*part*(.97),p=price(S.w)*S.market*(S.sick?.72:1)*giaChu(S),v=kg*p/1000,tru=Math.min(v,S.ung?.con||0);S.n*=1-part;S.estN*=1-part;S.sold+=kg;S.income+=v;S.trai.money+=v-tru;if(S.ung)S.ung.con-=tru;return{kg,p,v,tru}}
// lời lỗ của vụ; tiền mua thiết bị nằm riêng ở S.dauTu
const profit=S=>S.income-Object.values(S.cost).reduce((a,b)=>a+b,0);

/* ================= ĐIỀU KHIỂN ÂM THANH: nối js/am-thanh.js với trạng thái game ================= */
// Cài đặt nhớ theo máy, không nằm trong bản lưu S. tat: tắt hết
const KEY_AM='vutom1_am',MUC_GOC={nhac:.7,keu:.8,nen:.6},TEN_MUC={nhac:'Nhạc',keu:'Hiệu ứng',nen:'Thiên nhiên'};
const caiAm={...MUC_GOC,tat:0};
try{const c=JSON.parse(localStorage.getItem(KEY_AM));if(c){for(const k in MUC_GOC)if(typeof c[k]=='number')caiAm[k]=cl(c[k],0,1);caiAm.tat=c.tat?1:0}}catch{}
function luuAm(){try{localStorage.setItem(KEY_AM,JSON.stringify(caiAm))}catch{}}
let ctxAm=null,am=null,hongAm=0; // một AudioContext cho cả game; hongAm: trình duyệt không có Web Audio
let nghiAm=0,henNghi=0,baiAm='',choKeu=null; // nghiAm: ctx đang (hoặc sắp) suspend
const mucAm={},nenAm={}; // mức và tiếng nền đã đặt, để chỉ gọi khi đổi

// gọi ở mỗi lần bấm hoặc nhấn phím. Chạm màn hình thì lúc chạm xuống chưa được phép phát tiếng, phải đợi nhấc lên
function moAm(){
 if(!am&&!hongAm&&!caiAm.tat&&(navigator.userActivation?.isActive??true)){
  const C=window.AudioContext||window.webkitAudioContext;
  try{ctxAm=new C();am=taoAmThanh(ctxAm)}catch{hongAm=1;try{ctxAm?.close()}catch{}ctxAm=null}}
 if(am&&!nghiAm&&ctxAm.state!='running')ctxAm.resume().catch(()=>{});
 dongBoAm()}
for(const e of['pointerdown','pointerup','click','keydown'])addEventListener(e,moAm,true);

const baiHopGio=()=>!S||S.trai.nghi||S.h>=16.5&&S.h<19?'chieu':S.h>=19||S.h<6?'dem':'sang';
// quạt đang quay thật: đã bật, và không cúp điện hoặc có máy phát
const quatQuay=()=>S.outage&&S.h>=19&&!S.trai.gen?0:Math.min(S.on,S.trai.fans);
const GAN_QUAT=75,XA_QUAT=95; // tới gần mức đầu thì bật, ra khỏi mức sau mới tắt
const cachQuat=()=>Math.min(1/0,...FANP.slice(0,quatQuay()).map(([x,y])=>Math.hypot(x-me.x,y-me.y)));
function nenHop(){if(!S||S.trai.nghi)return{};
 const wx=S.wx[S.day-1],kho=wx!='mua'&&wx!='bao',h=S.h;
 return{chim:kho&&h>=6&&h<10,mua:wx=='mua',muaLon:wx=='bao',de:kho&&(h>=19||h<6),quat:cachQuat()<(nenAm.quat?XA_QUAT:GAN_QUAT)}}
function datMuc(k,v){if(mucAm[k]===v)return;mucAm[k]=v;am[{nhac:'mucNhac',keu:'mucKeu',nen:'mucNen'}[k]](v)}

// so trạng thái game với cái đang phát, chỗ nào khác mới gọi. Chạy mỗi khung hình
function dongBoAm(){if(!am)return;
 const nghi=caiAm.tat||document.hidden||open&&dung?1:0;
 if(nghi!=nghiAm){nghiAm=nghi;clearTimeout(henNghi);henNghi=0;
  if(!nghi)ctxAm.resume().catch(()=>{});
  else if(document.hidden)ctxAm.suspend();
  else henNghi=setTimeout(()=>{henNghi=0;ctxAm.suspend()},300)} // chờ chút cho nhạc nhỏ dần và tiếng mở hộp kêu xong
 const chay=ctxAm.state=='running',nho=open&&!S?.trai.nghi||busy?.5:1; // màn nghỉ vụ toàn là hộp thoại nên để nhạc đủ lớn
 datMuc('nhac',nghi?0:caiAm.nhac*nho);datMuc('nen',nghi?0:caiAm.nen*nho);datMuc('keu',caiAm.tat?0:caiAm.keu);
 // ctx đứng thì phải tắt tiếng nền: mưa, dế, chim vẫn đặt tiếng theo đồng hồ thật, dồn lại rồi kêu một lượt
 const n=nghi||!chay?{}:nenHop();for(const k of['chim','mua','muaLon','de','quat'])if(!!n[k]!=!!nenAm[k]){nenAm[k]=!!n[k];am.nen(k,nenAm[k])}
 if(nghi)return;
 const b=baiHopGio();if(b!=baiAm){baiAm=b;am.nhac(b)}
 if(chay&&choKeu){if(performance.now()-choKeu[1]<600)am.keu(choKeu[0]);choKeu=null}}
document.addEventListener('visibilitychange',dongBoAm);

/* Hiệu ứng. Một lần bấm có thể gọi nhiều tiếng (chọn nút, trả tiền, mở lại hộp): gom hết trong một lượt,
   có tiếng của việc thì bỏ tiếng giao diện, chỉ có tiếng giao diện thì lấy cái gọi trước. */
const TIENG_CHUNG=['bam','moHop','dongHop'];let gomKeu=[];
function keu(ten){if(!gomKeu.length)queueMicrotask(phatKeu);gomKeu.push(ten)}
function phatKeu(){const viec=[...new Set(gomKeu.filter(t=>!TIENG_CHUNG.includes(t)))],l=viec.length?viec:gomKeu.slice(0,1);gomKeu=[];
 dongBoAm();if(!am||caiAm.tat||nghiAm&&!henNghi)return;
 if(ctxAm.state=='running')l.forEach(am.keu);else choKeu=[l[0],performance.now()]}

// tiếng theo từng khung hình lúc đồng hồ đang chạy, gọi từ tick
const keuNguy={};let chanCu=0,henGa=5;
function tickAm(dt){
 const chan=me.f|0;if(chan!=chanCu){chanCu=chan;if(chan%2){const[x,y,w,H]=PIER;keu(me.x>x&&me.x<x+w&&me.y>=y&&me.y<=y+H?'buocGo':'buocCo')}} // khung 1 và 3 là lúc đặt chân
 const gio=S.day*24+S.h;for(const[k,nguy]of[['oxy',S.o<3.3],['gas',S.gas>2.6]])if(nguy&&!(gio>=keuNguy[k]&&gio-keuNguy[k]<1)){keuNguy[k]=gio;keu('canhBao')} // cùng mức với thanh đỏ ở bảng chỉ số
 if((henGa-=dt)<0&&hens.some(k=>Math.hypot(k.x-me.x,k.y-me.y)<55)){henGa=6+Math.random()*9;keu('gaCucTac')}}

function tatMoAm(){caiAm.tat^=1;luuAm();nutAm();moAm()}
$('snd').onclick=()=>{tatMoAm();keu('bam');cv.focus({preventScroll:true})};
nutAm();
// phần âm thanh trong bảng Tạm dừng
function bangAm(){const d=$('dextra');
 d.innerHTML='<div id="cam">'+Object.keys(TEN_MUC).map(k=>`<label><span>${TEN_MUC[k]}</span><input type="range" min="0" max="100" step="5" data-k="${k}"><output></output></label>`).join('')+'<button id="tatam"></button></div>';
 const ve=()=>{$('cam').className=caiAm.tat?'tat':'';$('tatam').textContent=caiAm.tat?'Mở lại âm thanh':'Tắt hết âm thanh'};
 for(const i of d.querySelectorAll('input')){const k=i.dataset.k,so=()=>{i.nextSibling.textContent=i.value+'%';i.style.setProperty('--v',i.value+'%')};i.value=Math.round(caiAm[k]*100);so();i.oninput=()=>{caiAm[k]=i.value/100;so();luuAm()}}
 $('tatam').onclick=()=>{tatMoAm();ve()};ve()}

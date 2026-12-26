/* ================= LƯU, ĐIỀU KHIỂN, KHỞI ĐỘNG ================= */
const KEY='vutom1';
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}}
// vụ đã xong mà không ở màn nghỉ vụ là bản lưu hỏng hoặc quá cũ
const moLai=s=>s&&(!s.over||s.trai?.nghi)?nangCap(s):null;
function load(){try{const s=JSON.parse(localStorage.getItem(KEY));return moLai(s)}catch{return null}}
const how=()=>say('Cách chơi',`Đi: mũi tên hoặc WASD. Làm việc: E hoặc Space. Đổi đồ: phím 1 tới 5. Tạm dừng, đổi tốc độ: phím P. Trên điện thoại dùng cần tròn và các nút.\n\nMỗi ngày cho ăn hai cữ: sáng trước ${HET_CU[0]} giờ, chiều từ ${HET_CU[0]} tới ${HET_CU[1]} giờ. Xem sàng để chỉnh lượng. Muốn nhanh thì ở mép ao giữ E (điện thoại: giữ nút Làm) nửa giây, rải đúng số kg cữ đó hôm trước. Dư thức ăn thành bùn, bùn thành khí độc. Bỏ cữ thì chậm lớn, bỏ hai ngày liền thì tôm yếu và ăn nhau. Ăn no thì đêm tốn oxy hơn, tôm càng lớn càng cần nhiều quạt.\n\nBán cho chú Sáu lúc nào cũng được, tôm to thì giá cao. Trễ nhất ngày ${LAST} phải thu.\n\nRảnh tay thì đặt lú ở sáu cọc dọc kênh, ngâm 1 tới 3 đêm rồi kéo, kéo xong bấm một cái là đặt lại, đồ bắt được đem bán cho cô Ba. Trái phao trên cọc cho biết đã ngâm mấy đêm, quá 3 đêm thì hao mạnh. Mỗi lần đặt hoặc kéo mất 30 phút.\n\nCô Ba, chú Sáu, anh Tư lâu lâu có chuyện nhờ, coi ở bảng tin hoặc thấy dấu hỏi trên đầu thì ghé. Giúp hay không tùy bạn.\n\nXong vụ thì nghỉ, dọn ao rồi thả vụ mới: tiền, nợ, thiết bị và vật tư mang theo.\n\nVụ rút gọn: 1 ngày trong game bằng khoảng 3 ngày ngoài đời. Số liệu đã đơn giản hóa để chơi.`,[['Hiểu rồi']],null,0,1);
$('help').onclick=()=>{if(!open)how()};$('stop').onclick=tamDung;
// chuyển tab thì dừng; gọi cả lúc quay lại, phòng khi lúc rời đi màn hình đang tối dần
document.addEventListener('visibilitychange',tamDung);
function start(){
 $('title').hidden=true;S=null;
 say('Thả bao nhiêu tôm?','Thả dày thì lời lớn, nhưng tôm giành nhau oxy và ao mau dơ.',MAT_DO.map(([d,n,s])=>[`${n} · ${d} con/m²`,()=>{S=newGame(d);S.w0=1.5;vaoVu()},s]),null,1,1)}
$('new').onclick=()=>{const s=load();s?say('Mở trại mới?',`Trại đang nuôi vụ ${s.trai.soVu} sẽ mất, không lấy lại được.`,[['Thôi, giữ trại cũ'],['Mở trại mới',start]],null,0,1):start()};$('cont').onclick=()=>{S=load();if(!S)return start();cv.focus();tiepTuc();keu('bam')};
addEventListener('keydown',e=>{
 if(e.target.type=='range'&&/^(Arrow|Home|End|Page)/.test(e.code))return; // đang chỉnh thanh âm lượng bằng phím
 if(open){if(['ArrowDown','ArrowRight','KeyS'].includes(e.code)){si=(si+1)%opts.length;mark();opts[si].scrollIntoView({block:'nearest'});e.preventDefault()}else if(['ArrowUp','ArrowLeft','KeyW'].includes(e.code)){si=(si+opts.length-1)%opts.length;mark();opts[si].scrollIntoView({block:'nearest'});e.preventDefault()}else if(['Enter','Space','KeyE'].includes(e.code)){if(e.code=='Enter'&&document.activeElement?.closest?.('#dlg'))return;e.preventDefault();if(!e.repeat)opts[si]?.click()}else if((e.key=='-'||e.key=='+'||e.key=='=')&&$('kgm'))$(e.key=='-'?'kgm':'kgp').click();else if(e.code=='KeyP'&&dung&&!e.repeat)opts[0].click();return}
 if(!S)return;if(/^Arrow|Space/.test(e.code))e.preventDefault();keys[e.code]=1;
 if(e.code=='KeyP'&&!e.repeat)return tamDung();
 if(/^Digit[1-5]$/.test(e.code))doiDo(+e.code[5]-1)
 if((e.code=='KeyE'||e.code=='Space'||e.code=='Enter')&&!e.repeat&&(e.code=='KeyE'||document.activeElement?.tagName!='BUTTON')){e.preventDefault();nhanLam()}});
addEventListener('keyup',e=>{keys[e.code]=0;if(['KeyE','Space','Enter'].includes(e.code))thaLam()});addEventListener('blur',()=>{giu=0;for(const k in keys)keys[k]=0});
cv.onpointerdown=()=>cv.focus({preventScroll:true});$('act').onpointerdown=e=>{e.preventDefault();$('act').setPointerCapture(e.pointerId);nhanLam()};$('act').onpointerup=thaLam;$('act').onpointercancel=()=>{giu=0};$('act').oncontextmenu=e=>e.preventDefault();
{const p=$('pad'),n=$('nub'),mv=e=>{const r=p.getBoundingClientRect(),x=(e.clientX-r.left-62)/46,y=(e.clientY-r.top-62)/46,m=Math.max(1,Math.hypot(x,y));joy[0]=x/m;joy[1]=y/m;n.style.transform=`translate(${joy[0]*36}px,${joy[1]*36}px)`},up=()=>{joy[0]=joy[1]=0;n.style.transform=''};p.onpointerdown=e=>{p.setPointerCapture(e.pointerId);mv(e)};p.onpointermove=e=>{if(p.hasPointerCapture(e.pointerId))mv(e)};p.onpointerup=p.onpointercancel=up}
let hu=0;function frame(t){const dt=Math.min(.05,(t-last)/1000||0);last=t;if(!document.hidden){tick(dt);draw();tip();dongBoAm();if((hu+=dt)>.2){hu=0;if(S)hud()}}requestAnimationFrame(frame)}
function boot(d){d=d||{};if(moLai(d.S)){S=d.S;me=d.me||me;sel=d.sel|0;tiepTuc()}else if(load())$('cont').hidden=false;requestAnimationFrame(frame)}
const hot=window.claude?.hot;hot?.snapshot?.(()=>({S,me,sel}));
if(hot?.ready)hot.ready(boot);else boot(hot?.data);
window.VT={newGame,nangCap,hour,feed,night,sell,need,advise,appetite,bio,profit,forecast,cuAn,GIAY_MOI_GIO,get S(){return S},set S(v){S=v},me,tick,get me2(){return me}};

/* ================= LƯU, ĐIỀU KHIỂN, KHỞI ĐỘNG ================= */
const KEY='vutom1';
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}}
function clearSave(){try{localStorage.removeItem(KEY)}catch{}$('cont').hidden=true}
function load(){try{const s=JSON.parse(localStorage.getItem(KEY));return s&&!s.over?nangCap(s):null}catch{return null}}
const how=()=>say('Cách chơi',`Đi: mũi tên hoặc WASD. Làm việc: E hoặc Space. Đổi đồ: phím 1 tới 5. Tạm dừng, đổi tốc độ: phím P. Trên điện thoại dùng cần tròn và các nút.\n\nMỗi ngày cho ăn hai cữ: sáng trước ${HET_CU[0]} giờ, chiều từ ${HET_CU[0]} tới ${HET_CU[1]} giờ. Xem sàng để chỉnh lượng. Dư thức ăn thành bùn, bùn thành khí độc. Bỏ cữ thì chậm lớn, bỏ hai ngày liền thì tôm yếu và ăn nhau. Ăn no thì đêm tốn oxy hơn, tôm càng lớn càng cần nhiều quạt.\n\nBán cho chú Sáu lúc nào cũng được, tôm to thì giá cao. Trễ nhất ngày ${LAST} phải thu.\n\nVụ rút gọn: 1 ngày trong game bằng khoảng 3 ngày ngoài đời. Số liệu đã đơn giản hóa để chơi.`,[['Hiểu rồi']],null,0,1);
$('help').onclick=()=>{if(!open)how()};$('stop').onclick=tamDung;
// chuyển tab thì dừng; gọi cả lúc quay lại, phòng khi lúc rời đi màn hình đang tối dần
document.addEventListener('visibilitychange',tamDung);
function start(){
 $('title').hidden=true;const go=d=>()=>{S=newGame(d);S.w0=1.5;me={x:140,y:176,d:0,f:0};save();hud();say('Ngày đầu tiên',`Đã thả ${num(d)} nghìn con xuống ao 1.000 m². Trong túi còn ${mon(S.trai.money)}.\nNhìn ô xanh góc trái để biết việc cần làm.`,[['Bắt đầu'],['Xem cách chơi',how]])};
 say('Thả bao nhiêu tôm?','Thả dày thì lời lớn, nhưng tôm giành nhau oxy và ao mau dơ.',[
 ['Thả thưa · 60 con/m²',go(60),'Dễ thở, hợp vụ đầu'],['Vừa phải · 120 con/m²',go(120),'Cần mua thêm quạt về cuối vụ'],['Thả dày · 200 con/m²',go(200),'Phải lo oxy, đáy ao và nợ mỗi ngày'],['Liều mạng · 300 con/m²',go(300),'Một đêm cúp điện là xong']],null,1,1)}
$('new').onclick=()=>{wake();start()};$('cont').onclick=()=>{wake();S=load();if(!S)return start();$('title').hidden=true;hud();cv.focus()};
addEventListener('keydown',e=>{
 if(open){if(['ArrowDown','ArrowRight','KeyS'].includes(e.code)){si=(si+1)%opts.length;mark();opts[si].scrollIntoView({block:'nearest'});e.preventDefault()}else if(['ArrowUp','ArrowLeft','KeyW'].includes(e.code)){si=(si+opts.length-1)%opts.length;mark();opts[si].scrollIntoView({block:'nearest'});e.preventDefault()}else if(['Enter','Space','KeyE'].includes(e.code)){if(e.code=='Enter'&&document.activeElement?.closest?.('#dlg'))return;e.preventDefault();if(!e.repeat)opts[si]?.click()}else if((e.key=='-'||e.key=='+'||e.key=='=')&&$('kgm'))$(e.key=='-'?'kgm':'kgp').click();else if(e.code=='KeyP'&&dung&&!e.repeat)opts[0].click();return}
 if(!S)return;if(/^Arrow|Space/.test(e.code))e.preventDefault();keys[e.code]=1;
 if(e.code=='KeyP'&&!e.repeat)return tamDung();
 if(/^Digit[1-5]$/.test(e.code)){sel=+e.code[5]-1;hud()}
 if((e.code=='KeyE'||e.code=='Space'||e.code=='Enter')&&!e.repeat&&(e.code=='KeyE'||document.activeElement?.tagName!='BUTTON')){e.preventDefault();act()}});
addEventListener('keyup',e=>keys[e.code]=0);addEventListener('blur',()=>{for(const k in keys)keys[k]=0});
cv.onpointerdown=()=>cv.focus({preventScroll:true});$('act').onpointerdown=e=>{e.preventDefault();act()};
{const p=$('pad'),n=$('nub'),mv=e=>{const r=p.getBoundingClientRect(),x=(e.clientX-r.left-62)/46,y=(e.clientY-r.top-62)/46,m=Math.max(1,Math.hypot(x,y));joy[0]=x/m;joy[1]=y/m;n.style.transform=`translate(${joy[0]*36}px,${joy[1]*36}px)`},up=()=>{joy[0]=joy[1]=0;n.style.transform=''};p.onpointerdown=e=>{p.setPointerCapture(e.pointerId);mv(e)};p.onpointermove=e=>{if(p.hasPointerCapture(e.pointerId))mv(e)};p.onpointerup=p.onpointercancel=up}
let hu=0;function frame(t){const dt=Math.min(.05,(t-last)/1000||0);last=t;if(!document.hidden){tick(dt);draw();tip();if((hu+=dt)>.2){hu=0;if(S)hud()}}requestAnimationFrame(frame)}
function boot(d){d=d||{};if(d.S&&!d.S.over&&nangCap(d.S)){S=d.S;me=d.me||me;sel=d.sel|0;$('title').hidden=true;hud()}else if(load())$('cont').hidden=false;requestAnimationFrame(frame)}
const hot=window.claude?.hot;hot?.snapshot?.(()=>({S:S&&!S.over?S:null,me,sel}));
if(hot?.ready)hot.ready(boot);else boot(hot?.data);
window.VT={newGame,nangCap,hour,feed,night,sell,need,advise,appetite,bio,profit,forecast,cuAn,GIAY_MOI_GIO,get S(){return S},set S(v){S=v},me,tick,get me2(){return me}};

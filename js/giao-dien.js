/* ================= GIAO DIỆN ================= */
let opts=[],si=0,dung=0; // dung: bảng đang mở là bảng tạm dừng
function say(h,t,o,face,two,mid){
 keu('moHop');open=1;dung=0;$('dstop').hidden=!S||!!S.over;for(const k in keys)keys[k]=0;$('dlg').hidden=false;$('dlg').className='box'+(mid?' mid':'');document.querySelector('#dhead h2').textContent=h;$('dtext').textContent=t;$('dextra').innerHTML='';
 const c=document.querySelector('#dhead canvas');c.hidden=!face;if(face){const x=c.getContext('2d');x.clearRect(0,0,18,16);x.drawImage(face,0,1)}
 const d=$('dopts');d.innerHTML='';d.className=two?'two':'';opts=[];
 o.forEach(([n,f,sub,dis,stay])=>{const b=document.createElement('button');b.textContent=n;b.disabled=!!dis;if(sub){const s=document.createElement('small');s.textContent=sub;b.append(s)}b.onclick=()=>{if(!stay)close();keu(f?'bam':'dongHop');f&&f();hud()};d.append(b);if(!dis)opts.push(b)});
 si=0;mark();$('dlg').scrollTop=0}
const canhBao=(t,cho=$('dextra'))=>{const e=document.createElement('div');e.className='canh';e.textContent=t;cho.append(e)};
// biểu đồ size theo ngày trong bảng tin: cột đứng là gam mỗi con, ghi bằng size cho quen
function bieuDo(){const d=$('dextra'),W=Math.min(d.clientWidth,680),H=190,L=38,B=24,top=8,mx=Math.max(24,...S.hist.map(h=>h[1]*1.06)),X=n=>L+(n-1)/(LAST-1)*(W-L-10),Y=w=>H-B-w/mx*(H-B-top);
 const duong=a=>a.map(([n,w],i)=>(i?'L':'M')+X(n).toFixed(1)+' '+Y(w).toFixed(1)).join(''),[n1,w1]=S.hist.at(-1),mt=mucTieu(n1),k=w1/mt;
 d.innerHTML=`<div id="bd"><div class="chu"><span><i></i>Ao mình (ước)</span><span><i class="mt"></i>Mục tiêu vụ nuôi tốt</span></div><svg width="${W}" height="${H}" role="img" aria-label="Size tôm theo ngày">`+
  [5,10,15,20,25,30].filter(w=>w<mx).map(w=>`<path class="luoi" d="M${L} ${Y(w)}H${W-10}"/><text x="${L-6}" y="${Y(w)+5}" text-anchor="end">${num(1000/w)}</text>`).join('')+
  [1,10,20,30].map(n=>`<text x="${X(n)}" y="${H-5}" text-anchor="middle">${n==1?'Ngày 1':n}</text>`).join('')+
  `<text x="0" y="${top+6}">size</text><path class="truc" d="M${L} ${Y(0)}H${W-10}"/><path class="mt" d="${duong(MUC_TIEU)}"/><path class="ao" d="${duong(S.hist)}"/><rect x="${X(n1)-5}" y="${Y(w1)-5}" width="10" height="10"/></svg><div>Sáng nay size <b>${num(1000/w1)}</b>, mục tiêu ${num(1000/mt)}: ${k<.93?'đang chậm hơn':k>1.07?'đang lớn nhanh hơn':'đang theo kịp'}.</div></div>`}
const mark=()=>opts.forEach((b,i)=>b.classList.toggle('sel',i==si));
function tamDung(){if(!S||S.over||open||busy)return;
 say('Tạm dừng','Đồng hồ đang đứng. Bấm P hoặc Chơi tiếp để quay lại ao, hoặc chọn tốc độ:',[['Chơi tiếp'],...Object.keys(GIAY_MOI_GIO).map(k=>[TEN_NHIP[k]+(k==nhip?' · đang chọn':''),()=>{datNhip(k);tamDung()},`1 giờ trong game = ${GIAY_MOI_GIO[k]} giây`]),...nutThu()],null,0,1);
 dung=1;$('dstop').hidden=true;$('dlg').classList.add('dung');bangAm()}
function close(){open=0;$('dlg').hidden=true;cv.focus({preventScroll:true})}
function fade(f){busy=1;$('fade').style.opacity=1;setTimeout(()=>{busy=0;f();hud();$('fade').style.opacity=0},420)}
function fl(x,y,t){const e=document.createElement('div');e.className='fl';e.textContent=t;const w=innerWidth;e.style.left=cl((x-cam[0])*SC,110,w-110)+'px';e.style.top=Math.max(90,(y-cam[1])*SC)+'px';$('fls').append(e);setTimeout(()=>e.remove(),1700)}
$('hot').innerHTML=TOOLS.map(([k,n],i)=>`<button data-i="${i}" title="${n}" aria-label="${n}"><small>${i+1}</small><canvas width="18" height="18"></canvas><em></em></button>`).join('');
function doiDo(i){if(sel!=i){sel=i;keu('doiDo')}hud()}
[...$('hot').children].forEach((b,i)=>{b.querySelector('canvas').getContext('2d').drawImage(icons[TOOLS[i][0]],0,0);b.onclick=()=>{doiDo(i);cv.focus({preventScroll:true})}});
$('bars').innerHTML=['Oxy','pH','Khí độc','Tảo','Sức tôm'].map(n=>`<div class="bar"><span>${n}</span><i><u></u></i><span></span></div>`).join('');
// nút biểu tượng cho màn hình nhỏ: dấu hỏi, tạm dừng và cái loa
function veNut(id,hinh){const x=$(id).querySelector('canvas').getContext('2d');x.clearRect(0,0,12,12);hinh.forEach((h,y)=>[...h].forEach((c,i)=>{if(c!='.'){x.fillStyle=c=='x'?'#c93a2b':'#17616f';x.fillRect(i,y,1,1)}}))}
veNut('help',['............','...#####....','..##...##...','..##...##...','.......##...','......##....','.....##.....','.....##.....','............','.....##.....','.....##.....','............']);
veNut('stop',['............','............',...Array(8).fill('..###..###..'),'............','............']);
function nutAm(){const mute=caiAm.tat,t=mute?'Âm: tắt':'Âm: bật';$('snd').setAttribute('aria-label',t);$('snd').querySelector('span').textContent=t;
 veNut('snd',mute?['............','....#.......','...##.......','..###..x..x.','#####...xx..','#####...xx..','#####..x..x.','..###.......','...##.......','....#.......','............','............']:['............','....#....#..','...##.....#.','..###..#..#.','#####...#.#.','#####...#.#.','#####...#.#.','..###..#..#.','...##.....#.','....#....#..','............','............'])}
// màn hình nhỏ: bảng chỉ số chỉ hiện oxy, khí độc và cái đang cảnh báo; chạm để mở đủ
$('mo').onclick=()=>{keu('bam');const m=$('right').classList.toggle('mo');$('mo').setAttribute('aria-expanded',m);$('mo').setAttribute('aria-label',m?'Thu gọn chỉ số ao':'Xem đủ chỉ số ao');cv.focus({preventScroll:true})};
// hai cữ ăn trong ngày: mỗi trạng thái khác nhau cả về hình, không chỉ màu
const TEN_CU=['Sáng','Chiều'],TEN_TRANG={chua:'chưa tới giờ',cho:'đang chờ cho ăn',xong:'đã cho ăn',lo:'đã lỡ'};
$('cu').innerHTML=TEN_CU.map(n=>`<span role="img"><canvas width="18" height="18"></canvas>${n}</span>`).join('');
function veCu(c){const e=$('cu').children[c],k=trangCu(S,c);if(e.className==k)return;e.className=k;e.setAttribute('aria-label',`Cữ ${TEN_CU[c].toLowerCase()}: ${TEN_TRANG[k]}`);
 const x=e.querySelector('canvas').getContext('2d'),net=(m,p)=>{for(const[w,o]of[[4,-1],[2,0]]){x.fillStyle=w==4?'#fff':m;for(const[a,b]of p)x.fillRect(a+o,b+o,w,w)}};
 x.clearRect(0,0,18,18);x.drawImage(icons.an,0,0);
 if(k=='xong')net('#1f6b30',[[6,10],[7,11],[8,12],[9,11],[10,10],[11,9],[12,8],[13,7],[14,6]]);
 if(k=='lo')net('#a92a1d',Array.from({length:13},(_,i)=>[2+i,2+i]).concat(Array.from({length:13},(_,i)=>[14-i,2+i])))}
function hint(){
 if(S.sick=='dom')return['Đốm trắng! Chạy ra gặp chú Sáu thu gấp, tôm chết từng giờ.',1];
 if(S.o<3.3)return['Tôm nổi đầu! Bật thêm quạt ở tủ điện, hoặc tạt oxy viên.',1];
 if(S.h>=NHAC_CU&&trangCu(S,1)=='cho')return['Tôm đang đói, bỏ cữ chiều là chậm lớn'+(S.h>=HET_CU[1]-1?`. Cho ăn trước ${HET_CU[1]} giờ!`:''),1];
 if(S.gas>2.6)return['Khí độc cao. Tạt vi sinh, ra máy bơm xi phông đáy.',1];
 if(S.sick=='phan')return[`Phân trắng: tạt vi sinh thêm ${2-S.cure} lần và cho ăn ít lại.`,1];
 const p=ph(S);if(p<7.2)return['pH thấp sau mưa. Tạt vôi xuống ao.',1];
 if(S.tray&&!S.tray.seen&&S.h>=S.tray.at)return['Ra cuối cầu gỗ kéo sàng ăn lên xem.'];
 const c=cuAn(S.h);
 if(c>=0&&!S.fed[c]){const ten=c?'chiều':'sáng';if(S.h>=HET_CU[c]-1)return[`Sắp hết cữ ${ten}! Cho ăn trước ${HET_CU[c]} giờ.`,1];
  return[choCuDau()?'Chọn Thức ăn (phím 1), ra sát mép ao bấm E cho ăn cữ sáng. Rải xong đồng hồ mới chạy.':S.doi>1&&S.bo?`Tôm đói ${S.doi} ngày rồi, đang yếu dần. Cho ăn cữ ${ten} liền!`:`Cho tôm ăn cữ ${ten}.`,S.doi>1&&S.bo]}
 if(S.algae>78)return['Tảo quá dày, coi chừng tàn. Thay bớt nước ở máy bơm.'];
 if(c>=0&&S.tray&&!S.tray.seen)return['Chờ tôm ăn, chút nữa ra cầu xem sàng.'];
 {const t=goiYViec();if(t&&(S.h>=CHIEU||c==0&&S.fed[0]&&S.day%2)&&(c<0||S.fed[c]))return[t]}
 if(luLau(S).length)return[`Lú cọc ${luLau(S).join(', ')} ngâm đủ ba đêm rồi. Kéo hôm nay, để nữa là hao mạnh.`];
 if(sapHu(S).length)return[`Đồ trong giỏ sắp hư, ghé cô Ba bán ${keCon(demCon(sapHu(S)))}.`];
 if(c==0)return[S.day%5==0&&!S.did.chai?'Lâu lâu quăng chài để biết tôm còn bao nhiêu.':'Rảnh tay thì ghé bảng tin, hoặc về võng nghỉ tới chiều.'];
 if(c==1&&luRanh(S)&&!S.trai.lu.sotay.some(x=>x.lan))return[`Có ${luRanh(S)} cái lú rảnh. Ra mấy cái cọc ngoài kênh đặt thử, một hai đêm sau kéo.`];
 return[c<0&&!S.fed[1]?'Hết giờ cho ăn rồi. Về ngủ, mai cho ăn sớm.':'Xong việc rồi. Vào nhà ngủ tới sáng.']}
function hud(){
 if(!S||S.trai.nghi){$('hud').hidden=true;return}$('hud').hidden=false;
 const H=Math.floor(S.h),set=(i,v)=>{const e=$(i);if(e.textContent!==v)e.textContent=v};
 set('day',`Ngày ${S.day}/${LAST}`);set('wx',`${H}:${String(Math.floor((S.h%1)*6)*10).padStart(2,'0')} · ${WX[S.wx[S.day-1]][0]}`);veCu(0);veCu(1);set('money',mon(S.trai.money));$('money').className=S.trai.money<0?'neg':'';
 const p=ph(S),B=[[S.o/10,dec(S.o),S.o<3.3?2:S.o<4.5?1:0],[(p-6)/4,dec(p),p<7.2||p>9.1?2:p<7.4||p>8.8?1:0],[S.gas/6,dec(S.gas),S.gas>2.6?2:S.gas>1.6?1:0],[S.algae/100,num(S.algae)+'%',S.algae>88?2:S.algae>75?1:0],[S.health/100,num(S.health)+'%',S.health<50?2:S.health<70?1:0]];
 [...$('bars').children].forEach((e,i)=>{const[v,t,c]=B[i];e.className='bar'+(i==0||i==2?'':' phu')+['',' warn',' bad'][c];e.querySelector('u').style.width=cl(v,.03,1)*100+'%';e.lastChild.textContent=t});
 set('size',`Ước size ${num(1000/S.estW)} · ${num(S.estN/1000)} nghìn con`);
 $('tua').hidden=!!open||!!busy||!!lam||!xongBuoi();set('tua',cuAn(S.h)?'Về ngủ':'Tua tới chiều');
 const[t,b]=hint();set('hint',t);$('hint').className=b?'bad':'';
 [...$('hot').children].forEach((e,i)=>{e.className=i==sel?'on':'';const k=TOOLS[i][0];e.querySelector('em').textContent=S.trai.item[k]??''});set('tool',TOOLS[sel][1]+': '+HELP[TOOLS[sel][0]]);
}
function tip(){const e=$('tip');if(!near||open||busy||!S||giu){e.hidden=true;return}e.hidden=false;const t=(matchMedia('(pointer:coarse)').matches?'':'E · ')+near.n;if(e.textContent!==t)e.textContent=t;e.style.left=cl((me.x-cam[0])*SC,100,innerWidth-100)+'px';e.style.top=(me.y-30-cam[1])*SC+'px'}

/* ================= ÁNH SÁNG: bóng đổ, tông màu theo giờ, đèn đêm (chỉ để nhìn) ================= */
const BAYER=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5].map(v=>(v+.5)/16),bay=(x,y)=>BAYER[(y&3)*4+(x&3)];
const pha=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t),rgb=c=>`rgb(${c.map(Math.round)})`,muot=(a,b,v)=>{const t=cl((v-a)/(b-a),0,1);return t*t*(3-2*t)};
// vẽ một ảnh từ hàm f(x,y) → [r,g,b,a] (a từ 0 tới 1)
function anh(w,h,f){const c=mk(w,h),x=c.getContext('2d'),d=x.createImageData(w,h);for(let j=0;j<h;j++)for(let i=0;i<w;i++){const v=f(i,j);if(v)d.data.set([v[0],v[1],v[2],v[3]*255],(j*w+i)*4)}x.putImageData(d,0,0);return c}
const bac=(v,x,y,n=5)=>cl(Math.floor(v*n+bay(x,y))/n,0,1); // chia bậc sáng rồi chấm dither

/* --- tông màu: nhân lên cả khung hình --- */
const TONG=[[6,[222,184,204]],[6.8,[255,212,186]],[8,[255,243,224]],[9.5,[255,255,255]],[14.5,[255,255,255]],[16,[255,238,204]],[17,[255,218,170]],[17.8,[250,182,146]],[18.5,[194,134,164]],[19.3,[122,116,180]],[20.2,[92,104,172]],[24,[82,95,164]]];
const MAY={nang:0,nong:0,may:.3,mua:.6,bao:.85};
function tongMau(h,wx){
 let i=1;while(i<TONG.length-1&&h>TONG[i][0])i++;const[a,p]=TONG[i-1],[b,q]=TONG[i],c=pha(p,q,cl((h-a)/(b-a),0,1)),m=MAY[wx]||0;
 if(!m)return c;const s=(c[0]+c[1]+c[2])/3;const k=demToi(h);return pha(c,[s*(.84+.04*k),s*(.95+.07*k),Math.min(255,s*(1.1+.32*k))],m)}
const demToi=h=>muot(17.4,19.2,h); // 0 ban ngày, 1 khi đèn sáng hẳn

/* --- bóng đổ: nghiêng cái bóng đen của hình theo hướng nắng --- */
const BONG='#101c34',denMem=new Map();
function hinhDen(s){let c=denMem.get(s);if(!c){c=mk(s.width,s.height);const x=c.getContext('2d');x.drawImage(s,0,0);x.globalCompositeOperation='source-in';x.fillStyle=BONG;x.fillRect(0,0,s.width,s.height);denMem.set(s,c)}return c}
function nang(h,wx){const c=Math.cos(cl((h-6)/12,0,1)*Math.PI),s=Math.sin(cl((h-6)/12,0,1)*Math.PI);
 return{sx:cl(-c/Math.max(s,.2)*.75,-1.35,1.35),sy:.2+.12*Math.abs(c),a:.34*muot(5.4,7.4,h)*(1-muot(17.3,18.5,h))*(1-(MAY[wx]||0))}}
// x giữa, y chân; k: hệ số chiều cao, sau: bề dày nhà ăn vô phía sau
function doBong(c,s,x,y,n,k=1,sau=0,ox=0,oy=0){const H=s.height*k;for(let d=0;d<=sau;d++){c.setTransform(1,0,-n.sx*k,-n.sy*k,Math.round(x-s.width/2+n.sx*H)-ox,Math.round(y-d+n.sy*H)-oy);c.drawImage(hinhDen(s),0,0)}c.setTransform(1,0,0,1,0,0)}
let bongTinh=mk(MW,MH),bongMoi=mk(MW,MH),bongKhoa=-99,bongDo=-1; // bongDo: đang vẽ tới vật thứ mấy trên tấm mới
const bongKhung=mk(8,8),bongVat=[];
for(const[s,x,y,,d]of props)bongVat.push(s==house||s==shop?[s,x,y,.62,d]:s==truck?[s,x,y,.8,d]:[s,x,y,1,0]);
function veBong(h,wx,cx,cy,song){ // đồ đứng yên chỉ vẽ lại khi nắng nhích, mỗi khung vài vật rồi mới thay tấm cũ để khỏi khựng; người và gà vẽ mỗi khung
 const n=nang(h,wx);if(n.a<.01)return;
 const key=Math.round(h*8),nhay=Math.abs(key-bongKhoa)>1;if(key!==bongKhoa&&(bongDo<0||nhay)){bongKhoa=key;bongDo=0;bongMoi.getContext('2d').clearRect(0,0,MW,MH)}
 if(bongDo>=0){const c=bongMoi.getContext('2d'),m=nang(bongKhoa/8,wx);for(let i=nhay?99:3;i--&&bongDo<bongVat.length;){const[s,x,y,k,d]=bongVat[bongDo++];doBong(c,s,x,y,m,k,d)}if(bongDo>=bongVat.length){[bongTinh,bongMoi]=[bongMoi,bongTinh];bongDo=-1}}
 if(bongKhung.width!=VW||bongKhung.height!=VH){bongKhung.width=VW;bongKhung.height=VH}
 const b=bongKhung.getContext('2d');b.globalCompositeOperation='copy';b.drawImage(bongTinh,-cx,-cy);b.globalCompositeOperation='source-over';
 for(const[s,x,y]of song)doBong(b,s,x,y,n,1,0,cx,cy);
 g.globalAlpha=n.a;g.drawImage(bongKhung,cx,cy);g.globalAlpha=1}

/* --- đèn: ảnh sáng vẽ sẵn, viền tan bằng dither --- */
const AM=[196,134,72],quang=(r,c,k=1)=>anh(r*2,r*2,(x,y)=>{const d=Math.hypot(x-r+.5,(y-r+.5)*1.15)/r;return d<1?[...c,bac(Math.pow(1-d,1.15)*1.15*k,x,y)]:0});
const denTo=quang(62,AM),denVua=quang(46,AM),denNho=quang(34,AM),denNguoi=quang(38,[150,122,74],.75),denDom=quang(8,[120,150,40]);
// ô cửa sổ hắt xuống sân, thấy cả bóng thanh gỗ giữa
const satCua=anh(44,38,(x,y)=>{const w=8+y*.32,u=(x-21.5)/w;return Math.abs(u)>1||Math.abs(u)<.1||(y>14&&y<17)?0:[...AM,bac(.95-y/42,x,y)]});
const satPha=anh(84,52,(x,y)=>{const w=4+x*.27,u=Math.abs(y-25.5)/w;return u>1?0:[...AM,bac((1-x/84)*(1.25-u*.7),x,y)]});
// mặt ao ngả màu nhẹ hơn trên bờ để nước vẫn báo đúng tảo và khí độc
const aoSang=mk(MW,MH);{const x=aoSang.getContext('2d');x.drawImage(mask,0,0);x.globalCompositeOperation='source-in';x.fillStyle='#fff';x.fillRect(0,0,MW,MH)}
const DEN=[[denVua,80,104],[denVua,138,104],[denTo,488,112],[denTo,488,106],[denNho,182,160],[denVua,280,256],[denNho,131,420]];
const SAT=[[satCua,58,131],[satCua,116,131],[satPha,130,396]];
function veSang(h,wx,cx,cy){ // bản đồ sáng: nền là tông màu, cộng thêm đèn, rồi nhân lên hình
 const c=tongMau(h,wx),k=demToi(h);if(c[0]>254&&c[1]>254&&c[2]>254)return;
 dg.globalCompositeOperation='source-over';dg.globalAlpha=1;dg.fillStyle=rgb(c);dg.fillRect(0,0,VW,VH);dg.globalAlpha=.55-.4*k;dg.drawImage(aoSang,-cx,-cy);dg.globalAlpha=1;
 if(k>0){dg.globalCompositeOperation='lighter';dg.globalAlpha=k;for(const[s,x,y]of DEN)dg.drawImage(s,x-s.width/2-cx,y-s.height/2-cy);for(const[s,x,y]of SAT)dg.drawImage(s,x-cx,y-cy);if(S)dg.drawImage(denNguoi,Math.round(me.x)-38-cx,Math.round(me.y)-48-cy);dg.globalAlpha=1}
 g.globalCompositeOperation='multiply';g.drawImage(dark,0,0);g.globalCompositeOperation='source-over'}
// cửa sổ, cửa tiệm, bóng đèn sáng lên: vẽ ngay sau căn nhà để người đứng trước vẫn che được
function sangCua(s,h){const k=demToi(h);if(!k||(s!=house&&s!=shop))return;g.globalAlpha=k;
 if(s==house)for(const x of[72,130]){g.fillStyle='#ffc95c';g.fillRect(x,95,16,12);g.fillStyle='#ffe9a3';g.fillRect(x+1,96,6,6);g.fillRect(x+10,96,5,6);g.fillStyle='#7a4a2b';g.fillRect(x+7,95,2,12)}
 else{g.fillStyle='#e8a040';g.fillRect(482,87,16,34);g.fillStyle='#ffd77a';g.fillRect(484,87,12,18);g.fillStyle='#8a5a34';g.fillRect(482,107,16,2);g.fillStyle='#c93a2b';g.fillRect(484,103,3,4);g.fillStyle='#3f9b4f';g.fillRect(489,102,3,5);for(const x of[447,467,511,527]){g.fillStyle='#3b3a4a';g.fillRect(x,79,1,3);g.fillStyle='#fff2b8';g.fillRect(x-1,82,3,3)}}
 g.globalAlpha=1}
function denCau(h){const k=demToi(h);g.fillStyle='#3b3a4a';g.fillRect(268,252,3,1);g.fillStyle=k>.3?'#fff2b8':'#c9b98a';g.fillRect(268,253,3,3)}

/* --- đom đóm: chỉ có đêm không mưa --- */
const DOM=[[40,196],[74,300],[46,286],[230,120],[206,104],[316,130],[390,148],[566,186],[600,176],[602,322],[588,402],[560,372],[440,384],[300,392],[240,380],[30,350],[604,96],[356,112]];
function veDom(h,wx){const k=demToi(h);if(k<.6||wx=='mua'||wx=='bao')return;const t=calm?0:T;
 DOM.forEach(([x,y],i)=>{const l=calm?.8:cl(Math.sin(t*1.6+i*2.3)*1.5,0,1);if(l<.15)return;const X=Math.round(x+Math.sin(t*.4+i)*12+Math.sin(t*.9+i*3)*4),Y=Math.round(y+Math.cos(t*.33+i*2)*9);
  g.globalAlpha=l*k;g.globalCompositeOperation='lighter';g.drawImage(denDom,X-8,Y-8);g.globalCompositeOperation='source-over';g.fillStyle='#e9ff9a';g.fillRect(X,Y,l>.6?2:1,l>.6?2:1)});g.globalAlpha=1}

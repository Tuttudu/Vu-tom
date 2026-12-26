/* ================= MẶT NƯỚC: phản chiếu, sóng, bọt quạt, vòng mưa (chỉ để nhìn) ================= */
const AOX=196,AOY=176,AOW=312,AOH=190,tr=()=>calm?0:T; // khung ao; thời gian cho chuyển động trang trí
// mây in xuống nước: một dải 420px trôi vòng, tô lại theo màu trời mỗi khi giờ nhích
const mayHinh=(()=>{const B=[];for(const[x,y,k]of[[40,30,1],[165,74,1.25],[300,36,.9],[95,128,1.1],[250,142,1],[370,112,1.2]])for(const[a,b,r]of[[0,0,20],[-20,4,13],[19,3,15],[36,7,9],[-34,7,8]])B.push([x+a*k,y+b*k,r*k]);
 const V=new Float32Array(420*AOH);for(const[a,b,r]of B)for(let y=Math.max(0,b-r/2.1|0);y<Math.min(AOH,b+r/2.1+1);y++)for(let x=a-r|0;x<=a+r;x++){const k=y*420+(x+420)%420;V[k]=Math.max(V[k],1-Math.hypot(x-a,(y-b)*2.1)/r)}
 return anh(420,AOH,(x,y)=>{const v=V[y*420+x];return v>0?[255,255,255,bac(v*1.7,x,y,2)]:0})})();
const mayMau=mk(420,AOH);let mayKhoa='';
const TROI=[[6,[232,240,250]],[7,[255,250,226]],[9,[236,250,255]],[15.5,[240,250,255]],[17,[255,222,160]],[18,[255,196,132]],[19.2,[170,140,210]],[20.5,[130,150,220]],[24,[120,140,215]]];
function mauTroi(h){let i=1;while(i<TROI.length-1&&h>TROI[i][0])i++;const[a,p]=TROI[i-1],[b,q]=TROI[i];return pha(p,q,cl((h-a)/(b-a),0,1))}
// gợn sát bờ, 3 khung
const vienBo=[0,1,2].map(f=>anh(AOW,AOH,(x,y)=>{const e=pondD(x+AOX,y+AOY);if(e>-2||e<-11)return 0;const p=e+(noise((x+AOX)/5,(y+AOY)/5)-.5)*2;const b=-4.2-f*1.6;return p<b&&p>b-1.1&&noise(x/7+f*9,y/7)>.36?[232,255,244,.5]:0}));
// vòng tròn loang, bán kính 1 tới 34
const vong=Array.from({length:35},(_,r)=>r?anh(r*2+3,Math.ceil(r*1.15)+3,(x,y)=>{const d=Math.hypot(x-r-1,(y-(Math.ceil(r*1.15)+2)/2)/.56);return Math.abs(d-r)<.62&&(r<8||noise(x/3+r,y/3)>.42)?[238,255,252,1]:0}):null);
const veVong=(c,x,y,r,a)=>{const v=vong[cl(Math.round(r),1,34)];c.globalAlpha=a;c.drawImage(v,Math.round(x-v.width/2),Math.round(y-v.height/2));c.globalAlpha=1};
// bọt quạt: hai bên tung ra mấy vệt cong nối đuôi nhau, chừa trống thân quạt; 6 khung nối vòng
const bot=[0,1,2,3,4,5].map(f=>anh(104,48,(x,y)=>{const X=Math.abs(x-51.5),Y=(y-24)*1.25;if(X<20)return 0;const r=Math.hypot(X-8,Y),q=x>51?1:-1;for(let k=0;k<3;k++){const R0=14+(k+f/6)*9,m=(R0-14)/27,h=.85-m*.2,a=Math.abs(Math.atan2(Y,X-8)-q*(k-1)*.22-.12);if(Math.abs(r-R0)<(m<.4?1:.6)&&a<h&&noise(Math.atan2(Y,X-8)*4+k*7+q*20+60,k*3+1)>.36+m*.14)return[244,255,252,.9*(1-m*.75)]}return 0}));
// lá dừa nước soi xuống kênh: in luôn vào nền
{const t=mk(MW,MH),x=t.getContext('2d');for(const p of props)if(p[0]==nipa){x.save();x.translate(p[1]-22,p[2]);x.scale(1,-.8);x.drawImage(nipa,0,-40);x.restore()}
 const d=x.getImageData(600,0,MW-600,MH);for(let j=0;j<MH;j++)for(let i=0;i<MW-600;i++){const k=(j*(MW-600)+i)*4;if(i+600<canalX(j)+4||j%4==3||hsh(i>>2,j)<.12)d.data[k+3]=0}
 x.putImageData(d,600,0);const c=ground.getContext('2d');c.globalAlpha=.42;c.drawImage(t,600,0,MW-600,MH,600,0,MW-600,MH);c.globalAlpha=1}
// bóng soi của một hình: cắt từng lát 2px, lát nào cũng lắc theo sóng
function soi(c,s,x,y,a,nguoc=1){const w=s.width,H=s.height;c.globalAlpha=a;for(let j=0;j<H;j+=2)c.drawImage(s,0,nguoc?H-2-j:j,w,2,Math.round(x-w/2+Math.sin(tr()*2.2+j*.55)*(.5+j/36)),y+j,w,2);c.globalAlpha=1}
const mua2=(wx)=>wx=='mua'?1:wx=='bao'?2:0;
function vongMua(c,n,x0,y0,w,h,ok){const t=calm?.45:T;for(let i=0;i<n;i++){const u=t*1.5+hsh(i,41),k=Math.floor(u),f=u-k,x=x0+hsh(i*3+k,k*5+11)*w,y=y0+hsh(k*7+i,i+29)*h;if(!ok(x,y))continue;if(f<.16){c.fillStyle='#fff';c.fillRect(x|0,(y|0)-2,1,3)}else veVong(c,x,y,1+f*6,(1-f)*.8)}}

// chiều xuống: nền nước giữ nguyên màu tảo và khí độc, chỉ có vệt nắng lấp lánh rọi từ phía tây
const nenNang=anh(AOW,AOH,(x,y)=>{const d=Math.abs(y-66+Math.sin(x/17)*3)/(9+x*.07);return d<1&&x<250?[255,176,84,bac((1-x/250)*(1-d)*1.3,x,y,4)*.5]:0});
function nangChieu(h,rain){const k=cl(1.25-Math.abs(h-17.6)/1.2,0,1)*(rain?.25:1);if(!k)return;const t=tr();
 wg.globalAlpha=k;wg.drawImage(nenNang,AOX,AOY);
 if(!rain)for(let i=0;i<120;i++){const u=hsh(i,111),l=calm?.7:.5+.5*Math.sin(t*2+i*2.4);if(l<.25)continue;const x=206+u*200,y=242+(hsh(i,113)+hsh(i,117)-1)*(11+u*18),n=3+l*8*(1-u*.5)|0;wg.globalAlpha=k*(1-u*.75)*(.4+l*.5);wg.fillStyle=i%3?(i%2?'#ffb95e':'#ffd88a'):'#fff3cc';wg.fillRect(x|0,y|0,n,1)}
 wg.globalAlpha=1}
const trongAo=(x,y)=>pondD(x,y)<-6;
// màu nước: xanh ngọc là bình thường, xanh lá đậm là tảo dày, nâu là khí độc
function mauNuoc(s){return pha(pha([104,190,200],[70,150,44],muot(.2,.88,s.algae/100)),[112,76,44],muot(.8,4,s.gas)*.86)}
// khí độc sủi từ đáy: đốm nâu nổi dần, thành bong bóng trên mặt rồi vỡ. Bắt đầu lúc thanh khí độc chuyển vàng
const botKhi=[5,7].map(d=>anh(d,d,(x,y)=>{const m=(d-1)/2,r=Math.hypot(x-m,y-m);return r>m+.35?0:r>m-.7?[196,146,88,1]:x<m&&y<=m&&r>.5?[250,232,190,1]:[104,70,38,.75]}));
function veSui(s){const n=s.gas<=1.6?0:Math.round(5+cl((s.gas-1.6)/2.4,0,1)*27);
 for(let i=0;i<n;i++){const u=(calm?0:T*.42)+hsh(i,131)+i*.37,k=Math.floor(u),f=u-k,x=212+hsh(i*3+k,133+k*5)*280|0,y=190+hsh(k*7+i,i+137)*160|0;if(!trongAo(x,y))continue;
  if(f<.55)for(let j=0;j<3;j++){wg.globalAlpha=.35+f;wg.fillStyle=j%2?'#6b4a26':'#3f2a18';const c=f>.3?2:1;wg.fillRect(x+Math.round(Math.sin(u*14+j*2)*2)+(j-1)*3,y+Math.round((.55-f)*22)+j*3,c,c)}
  else if(f<.88){wg.globalAlpha=1;wg.drawImage(botKhi[i%2],x,y);if(f>.62)wg.drawImage(botKhi[0],x+8,y+3);if(f>.7)wg.drawImage(botKhi[0],x-5,y+5)}
  else{const v=(f-.88)/.12;veVong(wg,x+2,y+2,4+v*5,(1-v)*.8)}}
 wg.globalAlpha=1}
function veAo(s,h,wx){
 const t=tr(),rain=mua2(wx),gasp=s.o<3.3;
 wg.setTransform(1,0,0,1,-AOX,-AOY);wg.globalCompositeOperation='source-over';wg.fillStyle=rgb(mauNuoc(s));wg.fillRect(AOX,AOY,AOW,AOH);wg.drawImage(depth,0,0);
 if(!gasp)veTom(s,0);
 // trời và mây
 const key=Math.round(h*4);if(key!==mayKhoa){mayKhoa=key;const m=mayMau.getContext('2d');m.globalCompositeOperation='copy';m.drawImage(mayHinh,0,0);m.globalCompositeOperation='source-in';m.fillStyle=rgb(mauTroi(h));m.fillRect(0,0,420,AOH)}
 const mx=Math.round(t*2.2)%420,ho=Math.max(1-Math.abs(h-17.8)/1.6,0);wg.globalAlpha=.13+.3*ho-(h>19.5?.05:0);wg.drawImage(mayMau,AOX-mx,AOY);wg.drawImage(mayMau,AOX-mx+420,AOY);wg.globalAlpha=1;
 nangChieu(h,rain);
 // chỉ cầu gỗ và vật sát mép nước soi bóng: người, cò (quạt vẽ ở dưới)
 {const[x,y,w,H]=PIER;wg.fillStyle='rgba(38,30,34,.34)';for(let j=0;j<14;j+=2)wg.fillRect(x+Math.round(Math.sin(t*2+j*.8)*1.2),y+H+j,w-(j>9?3:0),j>9?1:2);wg.fillStyle='rgba(38,24,20,.45)';for(let i=8;i<w;i+=20)for(let j=0;j<12;j+=2)wg.fillRect(x+i+Math.round(Math.sin(t*2.4+j)*1),y+H+6+j,3,2)}
 if(S&&pondD(me.x,me.y)<16){const tren=me.x>PIER[0]-4&&me.y>PIER[1]&&me.y<PIER[1]+PIER[3]+2;soi(wg,meS[me.d][me.f|0],Math.round(me.x),tren?PIER[1]+PIER[3]+1:Math.round(me.y)+3,.4)}
 for(const b of birds)if(!b.fly)soi(wg,heron[0],b.x|0,b.y|0,.4);
 // sóng lăn tăn: gờ sáng cong, chân gờ sẫm
 for(let i=0;i<64;i++){const l=Math.sin(t*1.1+i*1.7);if(l<.05)continue;const x=(203+hsh(i,3)*290+Math.sin(t*.3+i)*5)|0,y=(184+hsh(i,9)*170)|0,n=(3+l*6)|0;wg.fillStyle='rgba(255,255,255,.36)';wg.fillRect(x,y,n,1);wg.fillRect(x-1,y+1,1,1);wg.fillRect(x+n,y+1,1,1);wg.fillStyle='rgba(8,40,56,.16)';wg.fillRect(x+1,y+2,n-1,1)}
 wg.drawImage(vienBo[[0,1,2,1][(t*1.4|0)%4]],AOX,AOY);
 // nắng lấp lánh
 if(h>7.5&&h<17&&(wx=='nang'||wx=='nong'))for(let i=0;i<12;i++){const l=calm?(i%3?0:.95):Math.sin(t*2.1+i*2.6);if(l<.75)continue;const x=(215+hsh(i,51)*270)|0,y=(190+hsh(i,57)*155)|0;wg.fillStyle='#fff';wg.fillRect(x,y,1,1);if(l>.9){wg.fillStyle='rgba(255,255,255,.75)';wg.fillRect(x-1,y,3,1);wg.fillRect(x,y-1,1,3)}}
 const dn=Math.min(26,Math.round((s.dead-(s.dead0||0))/s.n0*260));for(let i=0;i<dn;i++){const x=214+hsh(i,21)*270,y=190+hsh(i,33)*18+(i%2)*142;wg.fillStyle='#f0866a';wg.fillRect(x|0,y|0,4,1);wg.fillRect((x|0)+1,(y|0)+1,2,1)}
 if(gasp)veTom(s,1);
 veRai();
 veSui(s);
 // quạt nước
 const pw=!(s.outage&&h>=19&&!s.trai.gen);
 for(let i=0;i<s.trai.fans;i++){const[x,y]=FANP[i],on=pw&&i<s.on;soi(wg,fanS[0],x,y+8,.26);wg.fillStyle='rgba(8,36,52,.26)';wg.fillRect(x-17,y+8,34,3);wg.fillRect(x-14,y+11,28,1);
  if(on){wg.drawImage(bot[(t*7+i*2|0)%6],x-52,y-24)}
  wg.drawImage(fanS[on?(T*9|0)%2:0],x-19,y-10)}
 if(rain)vongMua(wg,rain*(calm?12:34),205,182,294,176,trongAo);
 wg.globalCompositeOperation='destination-in';wg.drawImage(mask,0,0);g.drawImage(water,AOX,AOY)}
function veKenh(wx){
 const t=tr(),rain=mua2(wx);
 for(let i=0;i<40;i++){const y=(hsh(i,5)*MH+t*7)%MH,x=canalX(y)+8+hsh(i,8)*66,n=3+hsh(i,2)*4|0;g.fillStyle='rgba(255,255,255,.34)';g.fillRect(x|0,y|0,n,1);g.fillRect((x|0)+n,(y|0)+1,1,1);g.fillStyle='rgba(8,40,60,.18)';g.fillRect((x|0)+1,(y|0)+2,n,1)}
 if(rain)vongMua(g,rain*(calm?8:30),620,cam[1],84,VH,(x,y)=>x>canalX(y)+7);
 const by=200+Math.sin(t)*1.2|0;g.fillStyle='rgba(8,34,52,.3)';g.fillRect(642,by+16,26,54);g.fillRect(646,by+70,18,6);g.drawImage(boat,640,by)}
// ánh đèn, trăng sao rung trên mặt nước: vẽ sau bản đồ sáng để không bị tối theo
function veAnhNuoc(h,wx){const k=demToi(h),t=tr();if(!k)return;
 const vet=(x,y,n,w,c,a)=>{g.fillStyle=c;for(let j=0;j<n;j+=2){const b=Math.abs(Math.sin(t*2.3+j*1.9))*w+1|0;g.globalAlpha=a*k*(1-j/n);g.fillRect(Math.round(x-b/2+Math.sin(t*1.7+j*.7)*1.5),y+j,b,1)}};
 vet(271,279,40,8,'#ffe09a',.85);
 if(!MAY[wx]&&k>.7){for(let i=0;i<22;i++){const x=(212+hsh(i,61)*280)|0,y=(188+hsh(i,67)*160)|0;if(!trongAo(x,y))continue;g.globalAlpha=k*(calm?.5:.3+.4*Math.sin(t*1.5+i*2));if(g.globalAlpha<.05)continue;g.fillStyle='#dfe8ff';g.fillRect(x,y,1,1)}
  g.fillStyle='#f6f1cf';for(let j=-7;j<=7;j++){const w=Math.sqrt(56-j*j),o=Math.round(j<2?0:Math.sin(t*1.8+j*.9)*1.8);g.globalAlpha=k*(j>1&&j%2?.4:.85);g.fillRect(Math.round(378-w)+o,262+j,Math.round(w*2),1)}vet(378,272,18,12,'#f6f1cf',.6)}
 g.globalAlpha=1}

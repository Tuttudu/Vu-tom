# Kiem tra dat lu: ngam 1 toi 3 dem, dong tac 30 phut, ban luu, anh chup. python3 tools/test-lu.py
import os,threading
from functools import partial
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from pathlib import Path
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parent.parent;SHOTS=ROOT/'tools'/'shots';SHOTS.mkdir(exist_ok=True);PAGE=(ROOT/'index.html').as_uri();errs=[]
CHUNG='''()=>{window.loi=[];window.ok=(c,t)=>{if(!c)loi.push(t)};window.giay=n=>{for(let i=0;i<n*50;i++)tick(.02)};window.chu=()=>$('dlg').hidden?'':$('dlg').textContent;window.nut=t=>[...$('dopts').children].find(b=>b.textContent.includes(t));
 window.moi=(h=15,o={})=>{if(open)close();lam=null;S=newGame(120);S.w0=1.5;S.wx.fill('nang');S.day=5;S.h=h;S.fed=[1,h>=14?1:0];S.did.chuong=1;Object.assign(S,o);birds.length=0;$('title').hidden=true;$('fls').innerHTML='';hud()};window.L=(moi,dem,bat,o={})=>({moi,ngay:S.day-dem,dem,bat:bat.map(c=>({nho:0,to:0,...c})),hiem:'',hong:'',mat:0,...o});window.toi=i=>{me.x=COC[i][0]-18;me.y=COC[i][1];me.d=0;near=target()}}'''
MUC1='''()=>{
 for(let i=0;i<SO_COC;i++){moi();toi(i);ok(!solid(me.x,me.y)&&near?.n=='Đặt lú ở cọc '+(i+1),'coc '+(i+1)+': '+near?.n)}
 // hai cai co san; dat mat dung 30 phut, dang dat thi khong di duoc, tien moi ghi so rieng
 moi(15);toi(0);act();const m=S.trai.money;nut('cám tôm').click();ok(lam&&!S.lu.dat[0],'chua xong dong tac da dat');keys.KeyA=1;const x=me.x;giay(.7);act();ok(!open&&me.x==x,'dang lam ma di hoac bam duoc');giay(1);keys.KeyA=0;
 ok(!lam&&S.lu.dat[0]&&S.h>15.49&&S.h<15.56,'dat xong luc '+S.h);ok(Math.abs(m-S.trai.money-.01-(S.cost.dien-0))<1e-9&&S.lu.tien==-.01&&S.trai.chi.lu==-.01&&S.cost.xuly==0,'tien moi sai');
 toi(0);act();ok(!open&&!lam,'lu dang ngam ma mo bang');toi(1);act();nut('cá tạp').click();giay(1.6);ok(luRanh(S)==0,'con lu');toi(2);act();ok(nut('cám tôm').disabled&&/Hết lú/.test(chu()),'het lu ma con dat duoc');close();
 for(const[h,dc]of[[6.1,1],[13,1],[22,1],[23.5,0]]){moi(h);toi(1);act();ok(nut('cám tôm').disabled==!dc,'gio dat '+h);close()}
 moi(15);S.trai.money=-DEBT;toi(1);act();ok(!nut('cám tôm').disabled&&nut('cá tạp').disabled,'het han muc: chi con dat cam');close();
 // sang hom sau keo, gio nao cung duoc; moi dat thi chua keo duoc
 moi(15);datLu(S,3,'cam');ok(!keoLu(S,3)&&S.lu.dat[3],'chua qua dem ma keo duoc');night(S);ok(S.lu.dat[3].dem==1,'sang khong co lu cho');S.fed=[1,1];S.h=21.5;toi(3);ok(near.n=='Kéo lú cọc 4, ngâm 1 đêm',near.n);act();ok(lam?.k=='keo','khong keo');const h=S.h;giay(1.6);ok(open&&Math.abs(S.h-h-.5)<.06&&!S.lu.dat[3]&&luRanh(S)==2,'keo xong');close();
 // keo xong bam mot cai la dat lai tai cho, cung moi; het tien mua ca tap thi ra cam; thu lu thi coc trong
 for(const[t,nho]of[['Đặt lại',0],['Thả con nhỏ, đặt lại',1],['Giữ luôn, đặt lại',1]]){moi(9);S.lu.dat[2]=L('tap',2,[{k:'ca',nho}]);toi(2);act();giay(1.6);const h=S.h;ok(opts[0]===$('dopts').children[0],'nut dau');nut(t).click();ok(!open&&lam?.k=='dat','bam roi khong dat lien: '+t);giay(1.6);const l=S.lu.dat[2];ok(l&&l.moi=='tap'&&l.dem==0&&Math.abs(S.h-h-.5)<.06,'dat lai '+t);ok(S.trai.lu.uom[2]>0==(t[0]=='T'),'con nho '+t)}
 moi(9);S.trai.money=-DEBT;S.lu.dat[2]=L('tap',1,[]);xemLu(2);nut('Đặt lại').click();giay(1.6);ok(S.lu.dat[2].moi=='cam','het tien van dat ca tap');moi(9);S.lu.dat[2]=L('tap',1,[]);xemLu(2);nut('Thu lú').click();ok(!S.lu.dat[2]&&!lam,'thu lu');moi(23.45);S.lu.dat[2]=L('tap',1,[]);xemLu(2);ok(nut('Đặt lại').disabled,'khuya ma dat lai');close();
 // mua them toi 3 cai
 moi(15);shopUI();nut('Lú ·').click();ok(S.trai.lu.so==3&&nut('Lú ·').disabled&&S.trai.dauTu==.5,'mua lu');close();
 return loi}'''
MUC2='''()=>{
 // cung mot trai thi tinh cho khong doi, qua vu moi van vay; hai trai khac nhau thi khac
 moi(15);datLu(S,0,'cam');const c0=JSON.stringify(S.trai.lu.cho);lenCan(S);chotVu(S);xetNo(S);S.trai.nghi.buoc='caitao';traChiPhi(S,'so');S.trai.money=200;S=thaVu(S,60);datLu(S,1,'cam');ok(JSON.stringify(S.trai.lu.cho)==c0&&[...S.trai.lu.cho].sort().join('')=='012345','tinh cho doi qua vu');
 {const k=new Set;for(let i=0;i<30;i++)k.add(choDat(moiLuTrai()).join());ok(k.size>15,'trai nao cung giong nhau')}
 // con nuoc doi theo vong, di lien qua vu
 moi(15);const n=[...Array(10)].map((_,i)=>conNuoc(S,i+1)).join();ok(n=='lon,lon,lon,kem,kem,lon,lon,lon,kem,kem',n);news();ok(/Con nước: hôm nay nước (rong|kém), ngày mai nước (rong|kém), ngày mốt nước (rong|kém)/.test(chu()),'bang tin thieu con nuoc');close();
 // cho, moi, troi, nuoc deu lam doi ket qua; do bang chinh ham bat dem
 const tb=(i,m,wx,d,k)=>{S.wx.fill(wx);let a=0;for(let j=0;j<3000;j++)a+=batDem(S,i,m,d).filter(c=>!k||c.k==k).length;return a/3000},vt=x=>S.trai.lu.cho.indexOf(x);moi(15);choDat(S.trai.lu);
 ok(tb(vt(0),'tap','nang',1,'cua')>1.6*tb(vt(0),'cam','nang',1,'cua'),'ca tap khong de dinh cua hon');ok(tb(vt(0),'cam','nang',1,'cua')>1.6*tb(vt(1),'cam','nang',1,'cua'),'cho khong khac nhau');ok(tb(vt(5),'cam','nang',1)>1.5*tb(vt(5),'cam','nang',4),'con nuoc khong an thua');ok(tb(vt(1),'cam','mua',1,'ca')>1.3*tb(vt(1),'cam','nang',1,'ca'),'mua khong an thua');
 {let t=0;S.wx.fill('nang');for(let i=0;i<6000;i++)t+=!batDem(S,i%6,'cam',1+i%5).length;ok(t>300&&t<4500,'lu trong '+t);window.trong=t/6000}
 // so tay ghi cho nao duoc gi
 moi(8);S.lu.dat[2]=L('tap',1,[{k:'cua',to:1},{k:'oc'}]);S.h=15;xemLu(2);ok(/1 con cua bự, 1 mớ ốc/.test(chu())&&S.trai.lu.sotay[2].cua==1&&S.lu.gio.length==2,'keo: '+chu());ok(Math.abs(giaGio(S)-GIA_DO.cua*GIA_TO-GIA_DO.oc)<1e-9,'gia con bu');close();soTay();ok($('dextra').querySelectorAll('tr').length==7&&/Cọc 3 lần cuối nước kém, nắng đẹp, mồi cá tạp, 1 đêm: 1 con cua bự, 1 mớ ốc/.test(chu()),'so tay '+chu());close();
 // ngam lau: 2 dem nhieu hon ro 1 dem, 3 dem co luc hong lu, qua 3 dem hao manh; mot dem thi khong co con bu va khong hong
 {const v=[0,0,0,0,0,0],to=[0,0,0,0,0,0],xui=[0,0,0,0,0,0];const N=3000;moi(15);for(let k=0;k<N;k++){S.lu.dat[0]=0;S.trai.money=99;datLu(S,k%6,'tap');const j=k%6,l=S.lu.dat[j];for(let d=1;d<6;d++){S.day=1+k%5;ngamDem(S,j,S.day);v[d]+=l.bat.reduce((a,c)=>a+giaDo(c),0)/N;to[d]+=l.bat.filter(c=>c.to).length/N;xui[d]+=(l.hong?1:0)/N}S.lu.dat[j]=0}
  window.ngam=v;ok(v[2]>2.5*v[1]&&to[1]==0&&to[2]>.1&&xui[2]==0,'2 dem '+v+' '+to);ok(xui[3]>.2&&xui[3]<.4&&v[3]>v[1]*2,'3 dem '+v+' '+xui);ok(v[4]<v[3]*.6&&v[5]<v[4]*.65,'qua 3 dem khong hao '+v)}
 // rach lu thi ton tien va; rai ca thi noi ro; ngam lau thi do mau hu hon
 for(const[k,re]of[['rach',/rách.*Vá lại hết 100k/],['rai',/Rái cá/],['hao',/chết ngộp/]]){moi(8);S.lu.dat[1]=L('cam',3,[{k:'ca'}],{hong:k,mat:2});const m=S.lu.tien;xemLu(1);ok(re.test(chu())&&Math.abs(m-S.lu.tien-(k=='rach'?VA_LU:0))<1e-9&&S.lu.gio[0].ngay==4,k+': '+chu());close()}
 // du ba dem thi nhac o goi y va luc ngu
 moi(9);S.lu.dat[4]=L('cam',3,[]);S.fed=[1,0];ok(/cọc 5 ngâm đủ ba đêm/.test(hint()[0]),'goi y '+hint()[0]);bed();ok(/cọc 5 ngâm đủ ba đêm/.test(chu()),'ngu khong nhac');close();
 // phao: moi dem mot mau, mot so trai khac nhau
 {const anh=dem=>{moi(9);S.lu.dat[1]=dem==null?0:L('cam',dem,[]);toi(1);me.y+=60;draw();const[x,y]=COC[1];return[...cv.getContext('2d').getImageData(x-6-cam[0],y-66-cam[1],14,30).data].join()},t=T;T=0;const a=[null,0,1,2,3].map(anh);T=t;ok(new Set(a).size==5,'phao khong khac nhau')}
 moi(9);bed();nut('Sổ tay').click();ok(/Chưa ghi gì/.test(chu()),'so tay trong');close();
 return loi}'''
MUC3='''()=>{
 // con nho: chon tha thi khong vo gio, chon giu thi vo gio; oc khong co con nho
 for(const giu of[0,1]){moi(8);S.lu.dat[1]={moi:'cam',ngay:4,bat:0};S.lu.dat[1]=L('cam',1,[{k:'ca'},{k:'cua',nho:1},{k:'cua',nho:1}]);xemLu(1);ok(/Dính con nhỏ: 2 con cua/.test(chu())&&/Được 1 con cá lóc/.test(chu())&&S.lu.gio.length==1,'bang con nho '+chu());nut(giu?'Giữ luôn, thu':'Thả con nhỏ, thu').click();ok(!open&&S.lu.gio.length==(giu?3:1),'gio '+S.lu.gio.length);const t=S.trai.lu;ok(giu?t.tru[1]<.92&&!t.uom[1]:t.uom[1]>.08,'do sung '+giu)}
 {moi(15);let o=0;for(let i=0;i<4000;i++)for(const c of batDem(S,i%6,'cam',1))if(c.k=='oc'&&c.nho)o++;ok(!o,'oc nho')}
 // tha: chua sung lien ma vai hom sau moi sung, roi nguoi dan; giu hoai: can dan, de yen thi hoi lai
 moi(15);conNho(S,0,Array(3).fill({k:'cua',nho:1}),0);const v=[];for(let i=0;i<14;i++){v.push(S.trai.lu.tru[0]);demLu(S)}ok(v[0]==1&&v[3]>v[1]&&v[3]>1.05&&v[13]<v[4],'tha '+v.map(x=>x.toFixed(2)));
 moi(15);for(let i=0;i<20;i++){conNho(S,0,[{k:'cua',nho:1}],1);demLu(S)}const can=S.trai.lu.tru[0];ok(can<.7,'giu hoai khong can '+can);toi(0);act();ok(/coi bộ cạn/.test(chu()),'khong bao can');close();for(let i=0;i<30;i++)demLu(S);ok(S.trai.lu.tru[0]>.95,'de yen khong hoi');
 // ca vu: tha con nho thi bat duoc nhieu hon giu
 const vu=giu=>{let a=0;for(let k=0;k<60;k++){moi(15);for(let d=0;d<28;d++)for(let i=0;i<3;i++){S.wx.fill('nang');datLu(S,i,'tap');S.lu.dat[i].bat=batDem(S,i,'tap',1+d%5);S.lu.dat[i].dem=1;if(i==2)demLu2();S.h=8;const r=keoLu(S,i);a+=r.bat.filter(c=>!c.nho).length;conNho(S,i,r.nho,giu)}}return a/60},demLu2=()=>{const d=S.lu.dat;S.lu.dat=Array(6).fill(0);demLu(S);S.lu.dat=d};const g=vu(1),t=vu(0);window.ti=t/g;ok(t>g*1.12&&t<g*1.8,'con lon khi tha / giu '+t+' '+g);
 return loi}'''
MUC4='''async()=>{
 // gio do: ban tung loai, ban het, tien vao so dat lu chu khong vao loi lo cua vu
 moi(9);S.lu.gio=[{k:'cua',nho:0,ngay:5},{k:'cua',nho:1,ngay:3},{k:'oc',nho:0,ngay:2}];hud();const p=profit(S),m=S.trai.money;S.fed=[1,1];ok(/sắp hư.*1 mớ ốc/.test(hint()[0]),'thieu nhac hu '+hint()[0]);shopUI();ok(/2 con cua, 1 mớ ốc/.test(chu()),'co Ba khong thay gio');nut('Bán đồ').click();ok(/1 mớ ốc chỉ còn để được tới hết hôm nay/.test(chu()),'gio '+chu());
 nut('Bán cua').click();ok(S.lu.gio.length==1&&/Giỏ đồ/.test(chu())&&Math.abs(S.trai.money-m-GIA_DO.cua*(1+GIA_NHO))<1e-9,'ban cua');nut('Bán hết').click();ok(!S.lu.gio.length&&/Cô Ba/.test(chu())&&!nut('Bán đồ'),'ban het');ok(profit(S)==p&&Math.abs(S.trai.chi.lu-GIA_DO.cua*(1+GIA_NHO)-GIA_DO.oc)<1e-9&&S.lu.tien==S.trai.chi.lu,'so tien lu');close();
 // de dung 3 ngay con ban duoc, qua ngay thu tu la hu
 moi(9);S.lu.gio=[{k:'ca',nho:0,ngay:5}];for(let i=0;i<3;i++)night(S);ok(S.lu.gio.length==1&&S.day==8,'hu som');const r=night(S);ok(!S.lu.gio.length&&r.log.some(x=>/hư 1 con/.test(x)),'khong hu');
 // het vu: do trong gio ban luon, lu dang ngam thu ve, tien khop so
 moi(15);datLu(S,0,'cam');S.lu.gio=[{k:'tom',nho:0,ngay:5}];keoLuoi();finish();ok(Math.abs(S.lu.tien-GIA_DO.tom+MOI.cam.gia)<1e-9&&!S.lu.dat.some(Boolean)&&chu().includes('Đặt lú được thêm '+gia(GIA_DO.tom-MOI.cam.gia)),'het vu '+chu());ok(Math.abs(VON+S.trai.su[0].loi+S.trai.chi.lu-S.trai.money)<1e-9&&S.trai.nghi.dau==S.trai.money,'tien khong khop');S.trai.nghi.buoc='doitrai';moBuoc();ok(/Đặt lú/.test(chu()),'doi trai thieu dat lu');close();
 // dong tac va chay may ton gio nhu nhau, moc gio nao cung chay hour dung mot lan
 for(const h of[8,8.6,8.99,22.7]){moi(h);const a=JSON.parse(JSON.stringify(S));let n=0;const cu=hour;hour=(...x)=>{n++;cu(...x)};toi(0);S.lu.dat[0]=L('cam',1,[]);act();giay(1.6);const g=S.h,d=n;close();n=0;S=a;quaGio(S,.5);hour=cu;ok(Math.abs(g-h-.5)<.06&&d==n,'gio '+h+': '+g+' '+d+' '+n)}
 // dang keo ma tam dung thi dung lai, khong mat lu
 moi(8);S.lu.dat[0]=L('cam',1,[]);toi(0);act();giay(.5);tamDung();const t=lam.t,h=S.h;giay(2);ok(lam.t==t&&S.h==h,'tam dung ma van keo');close();giay(1.2);ok(!lam&&open,'choi tiep khong keo xong');close();
 return loi}'''
MUC5='''()=>{
 const KS=Object.keys(HIEM),vt=x=>S.trai.lu.cho.indexOf(x),wxs=['nang','nong','may','mua','bao'];
 // dau hieu dung thi de gap hon han: nuoc, troi, cho nhu goi y so voi trai het; so do bang chinh ham dinhHiem
 const tan=(k,dung)=>{const h=HIEM[k],n=h.nuoc?.[0]||'lon',nn=n=='lon'?'kem':'lon';let c=0;for(let j=0;j<9000;j++){S.trai.lu.bo={};const i=vt(dung?h.cho[0]:[0,1,2,3,4,5].find(x=>!h.cho.includes(x)));S.wx.fill(dung?h.troi?.[0]||'nang':wxs.find(x=>h.troi&&!h.troi.includes(x))||'nang');const d=(dung?n:nn)=='lon'?1:4;if(dinhHiem(S,i,d,3)==k)c++}return c/9000};
 for(const k of KS){moi(8);choDat(S.trai.lu);const a=tan(k,1),b=tan(k,0);ok(a>3*b&&a>.01&&a<.09,`dau hieu ${k}: ${a} ${b}`);ok(HIEM[k].goi&&KE_HIEM[k]&&hinhHiem[k],'thieu chu, hinh '+k)}
 // ngam lau de gap hon
 {const f=d=>{let c=0;for(let j=0;j<20000;j++){S.wx.fill(wxs[j%5]);if(dinhHiem(S,j%6,1+j%5,d))c++}return c/20000};moi(8);S.trai.lu.bo={};choDat(S.trai.lu);const v=[1,2,3].map(f);ok(v[1]>2*v[0]&&v[2]>1.6*v[1],'dem ngam '+v)}
 // man khoe: do ban duoc vo gio, do la vo bo suu tap, rua thi tha; bam tiep thi toi bang keo lu
 for(const k of KS){moi(8);S.lu.dat[1]=L('tap',2,[{k:'ca'}],{hiem:k});const tieng=[];const cu=keu;keu=x=>tieng.push(x);xemLu(1);keu=cu;ok(tieng.includes('monHiem')&&$('dextra').querySelector('.khoe canvas')&&/mới gặp lần đầu/.test(chu())&&chu().includes(hoa(HIEM[k].ten)),'khoe '+k+chu());
  ok(S.lu.gio.length==(HIEM[k].gia?2:1)&&S.trai.lu.bo[k]==1,'cat '+k);ok(Math.abs(giaGio(S)-GIA_DO.ca-(HIEM[k].gia||0))<1e-9,'gia '+k);opts[0].click();ok(/Kéo lú, cọc 2/.test(chu())&&/1 con cá lóc/.test(chu())&&!!nut('Đặt lại'),'sau khoe '+chu());close();S.lu.dat[1]=L('tap',2,[],{hiem:k});xemLu(1);ok(/Trúng món hiếm/.test(chu()),'lan hai '+k);close();if(HIEM[k].gia){gioUI();ok(/2 con/.test(chu()),'gio '+chu());nut('Bán hết').click();ok(!S.lu.gio.length,'ban mon hiem');close()}}
 // bo suu tap: chua gap thi bong den va goi y, gap roi thi co mau va ten; mo duoc tu so tay
 moi(8);S.trai.lu.bo={xu:2,rua:1};soTay();nut('Bộ sưu tập · 2/8').click();{const o=[...$('dextra').querySelectorAll('.bo>div')],mau=e=>new Set(e.querySelector('canvas').getContext('2d').getImageData(0,0,28,22).data).size;ok(o.length==8&&o.filter(e=>e.className=='chua').length==6&&KS.every((k,i)=>S.trai.lu.bo[k]?o[i].textContent.includes(hoa(HIEM[k].ten))&&mau(o[i])>8:o[i].textContent.includes(HIEM[k].goi)&&!o[i].textContent.includes(hoa(HIEM[k].ten))&&mau(o[i])<=5),'bo suu tap '+chu());ok(/Đồng xu cũ ×2/.test(chu()),'dem xu')}nut('Về sổ tay').click();ok(/Sổ tay/.test(chu()),'ve so');close();
 // rua: may hom dau chua co gi, roi hen, roi het
 moi(8);S.lu.dat[0]=L('tap',2,[],{hiem:'rua'});keoLu(S,0);const h=[];for(let i=0;i<10;i++){h.push(ruaHen(S.trai.lu,0)?1:0);demLu(S)}ok(h.join('')=='0011111100','rua '+h);S.trai.lu.rua[0]=3;S.h=10;toi(0);act();ok(/đang hên/.test(chu()),'khong bao rua');close();
 // de qua ba dem thi con hiem co the mat, do la thi con
 {let a=0,b=0;for(let j=0;j<400;j++){moi(8);S.lu.dat[0]=L('tap',3,[],{hiem:'gach'});S.lu.dat[1]=L('tap',3,[],{hiem:'xu'});ngamDem(S,0,4);ngamDem(S,1,4);if(S.lu.dat[0].hiem)a++;if(S.lu.dat[1].hiem)b++}ok(a>140&&a<260&&b==400,'qua 3 dem mon hiem '+a+' '+b)}
 return loi}'''
MUC6='''()=>{
 // mot vu theo tung kieu ngam (moi may dem, may lu): 3 dem mot chuyen thi it chuyen ma khong thua ngay nao cung keo
 const vu=(ngam,lu)=>{let t=0,c=0,h=0;const N=250;for(let k=0;k<N;k++){S=newGame(120);S.trai.lu.so=lu;for(;S.day<LAST;){let di=0;for(let i=0;i<SO_COC;i++)if(S.lu.dat[i]?.dem>=ngam){const r=keoLu(S,i);conNho(S,i,r.nho,0);h+=r.hiem?1:0;di=1}banGio(S);if(!S.lu.dat.some(Boolean)){for(let i=0;i<lu;i++)datLu(S,(i*2+S.day)%6,'tap');di=1}c+=di;S.day++;demLu(S)}t+=S.lu.tien}return[t/N,c/N,h/N]};
 const o={};for(const n of[1,2,3,4])for(const l of[2,3])o[n+' dem, '+l+' lu']=vu(n,l);window.kieu=o;ok(o['3 dem, 3 lu'][0]>.75*o['1 dem, 3 lu'][0]&&o['2 dem, 3 lu'][0]>o['1 dem, 3 lu'][0]&&o['4 dem, 3 lu'][0]<.65*o['3 dem, 3 lu'][0]&&o['3 dem, 3 lu'][2]>o['2 dem, 3 lu'][2]&&o['2 dem, 3 lu'][2]>o['1 dem, 3 lu'][2],'kieu ngam '+JSON.stringify(o));return loi}'''
BUOC=[MUC1,MUC2,MUC3,MUC4,MUC5,MUC6]
DAY="moi(9);S.w=S.estW=6;S.trai.lu.so=3;for(let k=0;k<7;k++)for(let i=0;i<3;i++){datLu(S,i,k%2?'cam':'tap');S.lu.dat[i].bat=batDem(S,i,'tap',1+k%5);S.lu.dat[i].dem=1;const r=keoLu(S,i);conNho(S,i,r.nho,k%2)}S.lu.gio=[{k:'cua',nho:0,ngay:2},{k:'cua',nho:1,ngay:4},{k:'ca',nho:0,ngay:4},{k:'oc',nho:0,ngay:5}];S.fed=[1,0];"
ANH=[('1-cho-keo',DAY+"for(let i=0;i<3;i++)S.lu.dat[i]=L('cam',i+1,[]);toi(1);me.y=185"),('2-dang-keo',DAY+"S.lu.dat[1]=L('cam',2,[]);toi(1);act();giay(.9);window.tickCu=tick;tick=()=>{}"),('3-con-nho',"tick=tickCu;"+DAY+"S.lu.dat[1]=L('tap',2,[{k:'ca',to:1},{k:'tom'},{k:'cua',nho:1}]);toi(1);xemLu(1)"),('10-khoe',DAY+"S.lu.dat[1]=L('tap',3,[],{hiem:'gach'});toi(1);xemLu(1)"),('11-khoe-la',DAY+"S.lu.dat[1]=L('tap',3,[],{hiem:'chai'});toi(1);xemLu(1)"),('4-so-tay',DAY+"soTay()"),('12-bo',DAY+"S.trai.lu.bo={gach:3,chem:1,xu:1,rua:2};boSuuTap()"),('13-bo-het',DAY+"S.trai.lu.bo=Object.fromEntries(Object.keys(HIEM).map(k=>[k,1]));boSuuTap()"),('5-gio',DAY+"me.x=495;me.y=142;gioUI()"),('6-co-ba',DAY+"me.x=495;me.y=142;shopUI()"),('7-dat',DAY+"S.h=15;S.fed=[1,1];toi(2);act()"),('8-bang-tin',DAY+"me.x=206;me.y=134;news()"),('9-dem',DAY+"S.h=20.5;S.fed=[1,1];for(const i of[1,2,3])datLu(S,i,'cam');toi(2);me.y-=22")]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=os.environ.get('CHROME') or None,args=['--no-sandbox']);q=b.new_page();q.on('pageerror',lambda e:errs.append(str(e)));q.goto(PAGE,wait_until='domcontentloaded')
    for m in BUOC:q.evaluate(CHUNG);errs+=q.evaluate(m)
    print('Dat lu chon coc ngau nhien, mot vu: trieu, chuyen, mon hiem');[print(f'   {k}: {a:.1f}  {b:.0f}  {c:.1f}') for k,(a,b,c) in q.evaluate('kieu').items()]
    # nut thu, chi co tren localhost
    class Im(SimpleHTTPRequestHandler):
        def log_message(self,*a):pass
    mc=ThreadingHTTPServer(('127.0.0.1',0),partial(Im,directory=str(ROOT)));threading.Thread(target=mc.serve_forever,daemon=True).start()
    q=b.new_context().new_page();q.on('pageerror',lambda e:errs.append(str(e)));q.goto(f'http://localhost:{mc.server_address[1]}/',wait_until='domcontentloaded');q.click('.thu:has-text("thăm lú")')
    r=q.evaluate("()=>[S.day,Math.floor(S.h),luCho(S),open]")
    if r!=[2,6,3,0]:errs.append(f'nut thu ra {r}')
    r=q.evaluate("()=>{const d=S.day;tamDung();[...$('dopts').children].find(b=>/thăm lú/.test(b.textContent)).click();return[S.day-d,luCho(S)]}")
    if r!=[1,3]:errs.append(f'nut thu trong game ra {r}')
    mc.shutdown()
    # anh may tinh (mt) va dien thoai 360 (dt)
    for ten,o in(('mt',dict(viewport={'width':1280,'height':720},device_scale_factor=2)),('dt',dict(viewport={'width':360,'height':740},has_touch=True,is_mobile=True,device_scale_factor=2))):
        q=b.new_context(**o).new_page();q.on('pageerror',lambda e:errs.append(str(e)));q.goto(PAGE,wait_until='domcontentloaded');q.evaluate(CHUNG)
        q.evaluate("()=>{let s=7;Math.random=()=>{s=s*16807%2147483647;return s/2147483647}}")
        for n,js in ANH:
            q.evaluate('()=>{'+js+';hud()}');q.wait_for_timeout(200);q.screenshot(path=str(SHOTS/f'lu-{n}-{ten}.png'))
            if q.evaluate("[...$('dlg').querySelectorAll('*')].some(e=>{const r=e.getBoundingClientRect();return r.width&&(r.right>innerWidth||r.left<0)})||$('dlg').scrollWidth>$('dlg').clientWidth"):errs.append(f'{n} {ten}: tran ngang')
            h=q.evaluate("open?$('dlg').scrollHeight-$('dlg').clientHeight:0")
            if h>0:print(f'   {n} {ten}: phai cuon {h}px')
    b.close()
print('Loi:',errs or 'khong co');raise SystemExit(1 if errs else 0)

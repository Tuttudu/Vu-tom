# Kiem tra viec nho: lich nho, han, tung mau viec di tu luc nhan toi luc giao, tien, ban luu, anh chup.  python3 tools/test-viec.py [luat|do|anh], bo trong la lam het
# "do": cho may choi 3 lu va 2 lu nuoi 240 vu, in thu nhap tu lu, so chuyen ra kenh, so mon hiem, so viec va so gio ranh moi ngay.  python3 tools/test-viec.py bang in bang loi thoai
import os,sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from playwright.sync_api import sync_playwright
from chuoi_vu import BOT,GIEO
ROOT=Path(__file__).resolve().parent.parent;SHOTS=ROOT/'tools'/'shots';SHOTS.mkdir(exist_ok=True);PAGE=(ROOT/'index.html').as_uri();errs=[]
CHUNG='''()=>{window.loi=[];window.ok=(c,t)=>{if(!c)loi.push(t)};window.giay=n=>{for(let i=0;i<n*50;i++)tick(.02)};window.chu=()=>$('dlg').hidden?'':$('dlg').textContent;window.nut=t=>[...$('dopts').children].find(b=>b.textContent.includes(t));
 window.moi=(h=9,o={})=>{if(open)close();lam=null;gaBay.length=0;S=newGame(120);S.w0=1.5;S.wx.fill('nang');S.day=12;S.h=h;S.w=S.estW=8;S.fed=[1,h>=14?1:0];S.did.chuong=1;S.viec.lich=[];Object.assign(S,o);birds.length=0;$('title').hidden=true;$('fls').innerHTML='';hud()};
 window.con=(k,o={})=>({k,nho:0,to:0,ngay:S.day,...o});window.UI={ba:shopUI,sau:trader,tu:tuUI};window.denCho=n=>{[me.x,me.y]={ba:[522,146],sau:[158,424],tu:[536,350]}[n];me.d=0;near=target()}}'''
LUAT='''()=>{
 const KS=Object.keys(VIEC),cau=t=>t.split(/[.?!]+(?:\\s|$)/).filter(Boolean).length;
 // mau viec: khoang nua dung do tu lu, han it nhat 4 ngay; loi nho hai ba cau, khong ra lenh cut lun; nhieu viec buoi chieu toi
 const luK=KS.filter(k=>VIEC[k].lu);ok(KS.length>=10&&KS.length<=12&&luK.length/KS.length>.4&&luK.length/KS.length<.6,'so mau '+luK.length+'/'+KS.length);for(const k of luK)ok(VIEC[k].han>=4,'han '+k);
 for(const k of KS){moi();const v=nhoViec(S,k),t=loiMo(v);ok(cau(t)>=2&&cau(t)<=4&&t.length>90&&VIEC[k].xong.length>50,`loi thoai ${k}: ${cau(t)} cau`)}ok(KS.filter(k=>VIEC[k].tu>=16||VIEC[k].gio>=15).length>=KS.length*.6,'it viec chieu toi');
 // lich nho cua nhieu vu: khong lap mau, khong qua hai viec moi, co ngay ban ngay ranh; khong dung toi may rui cua ao
 {let n=0,ngay={};const R0=Math.random;let dem=0;Math.random=()=>{dem++;return R0()};moi();const truoc=dem;moiViec(S);sinhViec(S);for(let i=0;i<30;i++)rViec(S);ok(dem==truoc,'viec nho dung may rui cua ao');Math.random=R0;
  let vu=200,trong=0,daiMax=0;for(let i=0;i<vu;i++){moi();S=newGame(120);S.w0=1.5;let dai=0;while(S.day<LAST){S.day++;S.h=6;S.estW=S.w=mucTieu(S.day);const a=S.viec.da.length;demViec(S,[]);const m=S.viec.da.length-a;n+=m;ngay[m]=(ngay[m]||0)+1;ok(S.viec.moi.length<=2,'qua 2 viec moi');if(m)dai=0;else daiMax=Math.max(daiMax,++dai);if(S.viec.moi[0]&&S.day%2)nhanViec(S,S.viec.moi[0]);ok(S.viec.nhan.length<=3,'nhan qua 3')}ok(new Set(S.viec.da).size==S.viec.da.length,'lap mau');for(const k of KS)window.gap=(window.gap||{}),gap[k]=(gap[k]||0)+(S.viec.da.includes(k)?1:0)/vu}
  window.lichTb=n/vu;ok(n/vu>=5&&n/vu<=9,'viec moi vu '+n/vu);ok(ngay[2]>0&&ngay[1]>ngay[2]&&ngay[0]>ngay[1],'nhip '+JSON.stringify(ngay));for(const k of KS)ok(gap[k]>.15,'mau it khi gap '+k+' '+gap[k])}
 // tung mau: nhan o nguoi nho, chua lam thi nut khoa, lam xong thi giao, tien va qua dung
 const sua={cua:()=>S.lu.gio.push(con('cua'),con('cua',{to:1}),con('cua',{nho:1})),oc:()=>S.lu.gio.push(con('oc'),con('oc')),cam:null,tom:()=>S.lu.gio.push(con('tom'),con('tom'),con('gach')),hang:()=>{S.w=S.estW=14},chai:()=>{S.did.chai=0;sel=4;me.x=190;me.y=215;useTool();nets.length=0;sel=0},muong:()=>S.lu.gio.push(con('ca',{nho:1}),con('tom',{nho:1}),con('oc')),bu:()=>S.lu.gio.push(con('ca'),con('ca',{to:1})),oxy:()=>{S.trai.item.oxy=1},ga:()=>{for(const[x,y]of[...viecGa().ga]){me.x=x+10;me.y=y;tick(.02)}giay(5);ok(!gaBay.length,'ga chua ve toi choi')},quat:()=>{S.trai.fans=2;S.on=2}};
 for(const k of KS){const m=VIEC[k];moi(m.gio||9);S.trai.item.oxy=0;S.trai.fans=k=='quat'?1:2;S.sampled=undefined;const v=nhoViec(S,k),n=m.nguoi,g0=nguoiNhan(v);denCho(n);ok(near&&UI[n],'khong toi duoc '+n);act();ok(!!nut('Nghe chuyện nhờ: '+m.ten),k+' khong co nut nghe '+chu());nut('Nghe chuyện').click();ok(chu().includes(loiMo(v))&&chu().includes(m.can(v))&&chu().includes(congViec(v)),k+' loi nho '+chu());nut('Để đó cho '+(n=='tu'?'em':'con')).click();ok(S.viec.nhan[0]==v&&!S.viec.moi.length&&!open,k+' khong nhan');
  if(m.tu)S.h=m.tu-1;if(sua[k]){UI[g0]();const b=nut(m.nut(v));ok(b?.disabled,k+' chua lam ma giao duoc '+chu());close();sua[k]();}
  if(m.tu){UI[g0]();ok(nut(m.nut(v)).disabled&&chu().includes('từ '+m.tu+' giờ'),k+' giao som');close();S.h=m.tu}
  bangViec();ok(/giao liền được/.test(chu())&&chu().includes(m.ten),k+' bang viec '+chu());close();const t=S.trai,m0=t.money,l0=S.lu.gio.length,qua0=m.qua?t.item[m.qua]:0,loi0=profit(S);UI[g0]();const b=nut(m.nut(v));ok(b&&!b.disabled,k+' khong giao duoc '+chu());b?.click();ok(chu().includes(m.xong)&&/Xong việc/.test(chu())&&!S.viec.nhan.length,k+' giao xong '+chu());
  if(k!='hang')ok(Math.abs(t.money-m0-m.tien)<1e-9&&Math.abs(t.chi.viec-m.tien)<1e-9&&Math.abs(profit(S)-loi0)<1e-9&&S.viec.tien==m.tien,k+' tien');else ok(Math.abs(t.money-m0-(profit(S)-loi0))<1e-9&&Math.abs(S.sold-300)<1e-6&&S.cuts==0&&!t.chi.viec&&Math.abs(S.income-300*price(S.w)/1000*1.1*S.market)<1e-6,k+' tien ban');
  if(m.qua)ok(t.item[m.qua]==qua0+1,k+' qua');if(m.lu)ok(S.lu.gio.length==l0-m.n,k+' gio con '+S.lu.gio.length);close();giaoViec(S,v);ok(Math.abs(t.chi.viec-m.tien)<1e-9,k+' giao hai lan')}
 // lay mon re truoc, chua con nho; nhac chua do luc ban
 moi(17);let v=nhoViec(S,'cua');nhanViec(S,v);S.lu.gio=[con('cua',{to:1}),con('cua',{nho:1}),con('cua'),con('cua')];ok(doGiao(S,v).every(([c])=>!c.to&&!c.nho),'lay con bu');gioUI();ok(/Nhớ chừa đồ/.test(chu()),'khong nhac chua do');close();giaoViec(S,v);ok(S.lu.gio.length==2&&S.lu.gio[0].to&&S.lu.gio[1].nho,'gio sau giao');
 // muon quat: ao minh mat mot dan dem nay, sang tra lai; het vu trong luc cho muon thi cung tra; khong mua lo qua 6 dan
 moi(18);S.on=2;v=nhoViec(S,'quat');nhanViec(S,v);{const a=forecast(S);giaoViec(S,v);ok(S.trai.fans==1&&S.on==1&&forecast(S)<a,'cho muon quat')}const r=night(S);ok(S.trai.fans==2&&!S.viec.muon&&r.log.some(x=>/trả dàn quạt/.test(x)),'tra quat');
 moi(18);S.trai.fans=6;v=nhoViec(S,'quat');nhanViec(S,v);giaoViec(S,v);shopUI();ok(nut('Dàn quạt').disabled,'mua lo quat');close();lenCan(S);chotVu(S);ok(S.trai.fans==6&&!S.viec.nhan.length,'het vu khong tra quat');
 // tre hen: khong mat gi, chi nghi nho vai ngay; tu choi thi khong ai gian; loi nho cu tu het
 moi(9,{day:3});v=nhoViec(S,'oc');nhanViec(S,v);{const m=S.trai.chi.viec,log=[];S.day=v.han;demViec(S,log);ok(S.viec.nhan.length,'tre som');S.day++;demViec(S,log);ok(!S.viec.nhan.length&&S.trai.chi.viec==m&&log.join().includes(TRE_HEN.ba)&&!nenNho(S,'cua')&&nenNho(S,'tom'),'tre hen '+log);S.day+=NGHI_NHO;ok(nenNho(S,'cua'),'nghi nho hoai')}
 moi(9);v=nhoViec(S,'tom');trader();nut('Nghe chuyện').click();nut('Chắc không').click();ok(!S.viec.moi.length&&!S.viec.nghi.sau&&S.viec.da.includes('tom'),'tu choi');v=nhoViec(S,'cua');S.day=v.het+1;demViec(S,[]);ok(!S.viec.moi.length,'loi nho cu khong het');
 // day ba viec thi khoa nut nhan; viec chieu thi sang chua hien; bang tin co nut
 moi(9);for(const k of['cua','tom','muong'])nhanViec(S,nhoViec(S,k));nhoViec(S,'oc');shopUI();nut('Nghe chuyện').click();ok(nut('Để đó cho con').disabled,'nhan viec thu tu');close();moi(9);nhoViec(S,'oxy');ok(!viecThay(S).length,'viec chieu hien som');news();ok(/Việc nhờ · 0 mới, 0 đang lo/.test(chu()),'bang tin '+chu());close();S.h=17.1;tick(.02);ok([...$('fls').children].some(e=>/Anh Tư có chuyện nhờ/.test(e.textContent)),'khong bao viec chieu');news();nut('Việc nhờ').click();nut('Anh Tư').click();nut('Để đó').click();ok(/Oxy viên trong đêm.*hạn hết hôm nay/.test(chu()),'bang sau khi nhan '+chu());close();
 // bao cam: nhan o bang tin thi phai ghe co Ba lay
 moi(16);v=nhoViec(S,'cam');bangViec();nut('Cô Ba').click();nut('Để đó').click();close();ok(v.vac==0,'chua lay ma da vac');shopUI();nut('Vác bao cám').click();ok(v.vac==1,'khong lay duoc cam');
 // ga dung cho di toi duoc, gan thi moi bay, luu roi mo lai van con
 for(const[x,y]of CHO_GA)ok([[0,0],[14,0],[-14,0],[0,14],[0,-14]].some(([a,b])=>!solid(x+a,y+b))&&pondD(x,y)>4,'ga '+x+','+y);moi(16.5);v=nhoViec(S,'ga');nhanViec(S,v);ok(v.ga.length==3&&new Set(v.ga.map(String)).size==3,'so ga');v.ga=[[150,300],[250,386],[560,210]];me.x=300;me.y=440;tick(.02);ok(v.ga.length==3,'ga bay khi con xa');S=JSON.parse(JSON.stringify(S));me.x=150;me.y=310;tick(.02);ok(viecGa().ga.length==2&&gaBay.length==1,'lai gan ma ga khong bay');draw();
 // chu Sau gom hang: size chua toi thi khoa
 moi(9);S.trai.item.oxy=0;v=nhoViec(S,'hang');nhanViec(S,v);ok(v.han==21&&v.size>60&&/chưa tới size/.test(ketViec(S,v)),'hang '+JSON.stringify(v)+ketViec(S,v));
 // tien khop so qua het vu
 moi(17);S.lu.gio=[con('oc'),con('oc')];v=nhoViec(S,'oc');nhanViec(S,v);giaoViec(S,v);keoLuoi();finish();const t=S.trai;ok(Math.abs(VON+t.su[0].loi+t.chi.lu+t.chi.viec-t.money)<1e-9&&/Giúp bà con 1 việc, được 250k tiền công/.test(chu()),'tien het vu '+chu());close();
 // [chai]: bao so tom uoc luong, khong bao size, khong lo so that
 moi(9);S.sampled=undefined;v=nhoViec(S,'chai');nhanViec(S,v);S.sampled=S.day;S.n=70000;S.estN=83400;trader();nut('Nói cho chú nghe ao còn chừng bao nhiêu tôm').click();ok(/ao còn chừng 83 nghìn con/.test(chu())&&!/size|70/i.test($('dextra').textContent),'bao so tom '+chu());close();
 // [hang] khong tinh vao hai lan thu tia: giao truoc, giua hay sau hai lan tia deu duoc, tia van du hai lan
 for(const luc of[0,1,2]){moi(9);v=nhoViec(S,'hang');nhanViec(S,v);S.w=S.estW=16;let tia=0;for(let i=0;i<3;i++){if(i==luc){trader();const b=nut('Cho chú kéo');ok(!b.disabled,'hang khoa sau '+i+' lan tia');b.click();close();ok(S.cuts==tia&&!S.viec.nhan.length,'hang tinh vao thu tia')}S.did.sell=0;trader();const t=nut('Thu tỉa');if(i<2){ok(!t.disabled,'thu tia lan '+(i+1)+' bi khoa');t.click();tia++}else ok(t.disabled&&/2 lần/.test(t.textContent),'thu tia lan ba');close()}}
 // ao anh Tu benh: khong ra cam, oxy, quat; het benh thi ra lai; viec khac van ra
 {moi(17.5);const b=['cam','oxy','quat'];ok(b.every(k=>nenNho(S,k)),'dang khoe ma khong ra');S.neighbor=2;ok(!b.some(k=>nenNho(S,k))&&nenNho(S,'ga')&&nenNho(S,'muong'),'ao anh Tu benh van ra viec');nhoViec(S,'oxy');ok(!viecThay(S).length,'benh ma con hien viec oxy');
  for(let i=0;i<150;i++){moi(17.5);S.viec.hat=i*997+1;S.neighbor=1+i%3;S.viec.lich=[S.day];sinhViec(S);ok(!S.viec.moi.some(x=>b.includes(x.k)),'lich ra viec luc benh')}}
 // cau ngay thuong va cau chao: noi du het, khong lap lien nhau, mua ban trong tiem thi giu nguyen cau, khong dung toi may rui cua ao
 {const cau=()=>$('dtext').textContent.split('\\n')[0];for(const[f,n]of[[tuUI,6],[shopUI,4],[trader,2]]){moi(9);const gap=new Set;let cu='';for(let i=0;i<120;i++){f();const c=cau();ok(c!=cu,'lap cau '+c);cu=c;gap.add(c);close()}ok(gap.size==n,f.name+' noi '+gap.size+' cau')}
  moi(9);S.wx.fill('mua');for(let i=0;i<60;i++){shopUI();ok(!/Nắng vầy/.test(chu()),'mua ma noi nang');close()}shopUI();const c=cau();nut('Vôi').click();ok(cau()==c,'mua do thi doi cau')}
 for(const gen of[0,1]){moi(9,{outage:1});S.trai.gen=gen;tuUI();ok(/máy phát/.test(chu())==!!gen&&/rụng tóc/.test(chu()),'cau cup dien, may phat '+gen);close()}
 // anh Tu noi chuyen theo tinh hinh; nut thu tao viec chay het cac mau
 for(const[o,re]of[[{},/./],[{neighbor:2},/đốm trắng/],[{outage:1},/cúp điện/]]){moi(9,o);denCho('tu');ok(near.n=='Nói chuyện với anh Tư',near?.n);act();ok(re.test(chu())&&/Chào anh/.test(chu()),'anh Tu '+chu());close()}
 moi(9);{const da=new Set;for(let i=0;i<KS.length;i++){thuViec();da.add(S.viec.moi.at(-1).k)}ok(da.size==KS.length,'nut thu '+[...da])}
 for(const x of[0,1]){moi(9);nhoViec(S,'hang');S=nangCap(JSON.parse(JSON.stringify(S)));ok(S&&loiMo(S.viec.moi[0]).includes('size'),'mo lai')}
 return loi}'''
# may nuoi nhieu vu; tra ve so lieu tung vu va gio ban tung ngay. Duong di tinh tren ban do that nhu tools/mot_ngay.py
DO='''([d,so,tu,den])=>{const B=4,W=MW/B|0,H=MH/B|0,nho={},di=(a,b)=>{const kk=a+'|'+b;if(kk in nho)return nho[kk];const D=new Float64Array(W*H).fill(1e9),k=p=>Math.round(p[1]/B)*W+Math.round(p[0]/B),Q=[[0,k(a)]];D[k(a)]=0;while(Q.length){let m=0;for(let i=1;i<Q.length;i++)if(Q[i][0]<Q[m][0])m=i;const[q,u]=Q.splice(m,1)[0];if(q>D[u])continue;const x=u%W,y=u/W|0;if(Math.hypot(x*B-b[0],y*B-b[1])<b[2])return nho[kk]=q/DI/GIAY_MOI_GIO.vua;
   for(const[i,j]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const X=x+i,Y=y+j;if(X<0||Y<0||X>=W||Y>=H||solid(X*B,Y*B))continue;const v=Y*W+X,n=q+Math.hypot(i,j)*B;if(n<D[v]){D[v]=n;Q.push([n,v])}}}return nho[kk]=NaN};
 const C=i=>[COC[i][0]-18,COC[i][1],10],AN=[190,215,20],SANG=[258,268,8],BANG=[206,134,10],TIEM=[495,142,12],TIEM2=[522,146,12],BOM=[588,276,12],TUD=[182,186,10],SAU=[158,424,14],NHA=[108,142,10],TU=[536,350,12];
 const duong=a=>a.reduce((t,p,i)=>i?t+di(a[i-1],p):0,0),nen0=[NHA,BANG,AN,SANG],nen1=[TIEM,BOM,AN,SANG,TUD,SAU,NHA],out=[];datNhip('vua');
 for(let i=tu;i<den;i++){gieo(i*7919+d);S=newGame(d);S.w0=1.5;S.soLu=so;S.ghi=[];S.kenh=[];const c0=S.viec.lich.length;const cu=keoLu;let ngayKeo={};const K=(...a)=>{const r=cu(...a);if(r)(ngayKeo[a[0].day]??=[]).push(a[1]);return r};keoLu=K;const q=S;nuoi(S,0,1,1);keoLu=cu;
  const ngay=[],viecNgay=[];for(let n=1;n<=Math.min(LAST,q.day);n++){const l=ngayKeo[n],g=q.ghi.filter(x=>x[0]==n).map(x=>x[1]);let h=duong([...nen0,...(l||[]).sort().map(C),...nen1])+(l||[]).length*GIO_LU*2;
   // viec: ghe them ai vao buoi chieu; ga thi chay ba cho, cam thi tiem roi choi
   const ghe=[];for(const k of g){if(k=='ga')ghe.push([150,300,30],[250,386,30],[404,388,30]);if(k=='cam')ghe.push(TIEM2);if(nguoiNhan({k})=='tu')ghe.push(TU);if(nguoiNhan({k})=='ba')ghe.push(TIEM2)}h+=ghe.length?duong([SAU,...ghe,NHA])-di(SAU,NHA):0;ngay.push(h);viecNgay.push(g.length)}
  out.push({ngay:q.day,lu:q.lu.tien,chuyen:q.chuyen,hiem:Object.values(q.trai.lu.bo).reduce((a,b)=>a+b,0),bo:{...q.trai.lu.bo},da:[...q.viec.da],xong:q.viec.xong,ghi:q.ghi,tien:q.trai.chi.viec,ban:ngay,viecNgay,loi:q.trai.su.at(-1).loi})}return out}'''
ANH=[('1-loi-nho',"moi(9);nhoViec(S,'cua');denCho('ba');shopUI();nut('Nghe').click()"),('2-dau',"moi(17.2);S.lu.gio=[con('oc'),con('oc')];nhanViec(S,nhoViec(S,'cua'));nhoViec(S,'oxy');denCho('tu')"),('3-anh-tu',"moi(17.2);nhoViec(S,'muong');denCho('tu');act();nut('Nghe').click()"),('4-bang',"moi(17.2);nhanViec(S,nhoViec(S,'cua'));nhanViec(S,nhoViec(S,'ga'));S.lu.gio=[con('cua'),con('cua')];nhoViec(S,'tom');me.x=206;me.y=134;bangViec()"),('5-giao',"moi(17.2);const v=nhoViec(S,'bu');nhanViec(S,v);S.lu.gio=[con('ca',{to:1})];denCho('tu');giaoUI(v)"),('6-ga',"moi(16.4);const v=nhoViec(S,'ga');nhanViec(S,v);v.ga=[[250,386],[300,392],[330,384]];me.x=290;me.y=440;me.d=3"),('7-tiem',"moi(17.2);const v=nhoViec(S,'cua');nhanViec(S,v);S.lu.gio=[con('cua'),con('cua'),con('ca')];denCho('ba');shopUI()"),('8-bang-tin',"moi(17.2);nhoViec(S,'tom');me.x=206;me.y=134;news()"),('9-uoc-tom',"moi(9);nhoViec(S,'chai');denCho('sau');trader();nut('Nghe').click()"),('10-chu-sau-dai',"moi(17.2);S.ung={tien:100,con:100};S.market=1.2;S.viec.muon=1;S.sampled=undefined;nhanViec(S,nhoViec(S,'hang'));nhoViec(S,'tom');vuaNoi.sau=LOI_SAU[0];denCho('sau');trader()"),('11-ung-von',"moi(9);S.trai.money=-150;S.n=S.estN=100;finish(1);xetNo(S);moBuoc();loiUng()"),('12-tra-ao',"moi(9);S.trai.money=-190;S.n=S.estN=100;S.chet.dom=5e4;finish(1);S.trai.nghi.buoc='traao';NGHI.traao()"),('13-co-ba-no',"moi(9);S.wx.fill('nang');vuaNoi.ba=LOI_BA[0];denCho('ba');shopUI()"),('14-no-sau',"moi(9);S.trai.money=-150;S.n=S.estN=100;finish(1);xetNo(S);moBuoc()")]
def mo(p,**o):
    b=p.chromium.launch(executable_path=os.environ.get('CHROME') or None,args=['--no-sandbox']);q=b.new_context(**o).new_page();q.on('pageerror',lambda e:errs.append(str(e)));return b,q
def luat():
    with sync_playwright() as p:
        b,q=mo(p);q.goto(PAGE,wait_until='domcontentloaded');q.evaluate(CHUNG);errs.extend(q.evaluate(LUAT));print('Viec nho moi vu: %.1f'%q.evaluate('lichTb'),'| moi mau gap trong bao nhieu phan vu:',{k:round(v,2) for k,v in q.evaluate('gap').items()});b.close()
def may(a):
    with sync_playwright() as p:
        b,q=mo(p);q.add_init_script('('+GIEO+')()');q.goto(PAGE,wait_until='domcontentloaded');q.evaluate(BOT);r=q.evaluate(DO,a);b.close();return r
def do(N=120):
    b=N//2;viec=[[120,so,a,a+b] for so in(3,2) for a in range(0,N,b)]
    with ThreadPoolExecutor(min(4,os.cpu_count() or 1)) as x:r=list(x.map(may,viec))
    THUC=16
    for so in(3,2):
        o=[v for a,k in zip(viec,r) if a[1]==so for v in k if v['ngay']>=28];tb=lambda f:sum(map(f,o))/len(o);ban=[h for v in o for h in v['ban']];nv=[n for v in o for n in v['viecNgay']];co=[h for v in o for h,n in zip(v['ban'],v['viecNgay']) if n];kg=[h for v in o for h,n in zip(v['ban'],v['viecNgay']) if not n]
        print(f"\nMay cham ky, 120 con/m2, co {so} lu, {len(o)} vu tron ven\n   thu tu lu {tb(lambda v:v['lu']):.1f} trieu, {tb(lambda v:v['chuyen']):.1f} chuyen ra kenh, {tb(lambda v:v['hiem']):.1f} mon hiem moi vu\n   viec nho: {tb(lambda v:len(v['da'])):.1f} viec duoc nho, xong {tb(lambda v:v['xong']):.1f}, tien cong {tb(lambda v:v['tien']):.2f} trieu\n   gio di va lam moi ngay {sum(ban)/len(ban):.1f}; gio ranh (thuc tu 6 toi 22 gio) trung binh {THUC-sum(ban)/len(ban):.1f}, ngay ban nhat {THUC-max(ban):.1f}, ngay co giao viec {THUC-sum(co)/len(co):.1f}, ngay khong {THUC-sum(kg)/len(kg):.1f}; {sum(n>0 for n in nv)/len(nv):.0%} so ngay co giao viec")
        tl={}
        for v in o:
            for k in v['da']:x=tl.setdefault(k,[0,0]);x[1]+=1;x[0]+=any(g[1]==k for g in v['ghi'])
        print('   ti le lam xong:',{k:f'{a/n:.0%}' for k,(a,n) in tl.items()})
        for k in('cua','oc','tom','muong','bu'):
            a,n=tl[k]
            if a/n<.8:errs.append(f'{so} lu: viec {k} chi xong {a/n:.0%}')
        if so==3:
            for ten,v,lo,hi in(('thu tu lu',tb(lambda v:v['lu']),16,23),('chuyen',tb(lambda v:v['chuyen']),10,12),('mon hiem',tb(lambda v:v['hiem']),2,4)):
                if not lo<=v<=hi:errs.append(f'{ten} {v:.1f}, phai {lo} toi {hi}')
def anh():
    with sync_playwright() as p:
        for ten,o in(('mt',dict(viewport={'width':1280,'height':720},device_scale_factor=2)),('dt',dict(viewport={'width':360,'height':740},has_touch=True,is_mobile=True,device_scale_factor=2))):
            b,q=mo(p,**o);q.goto(PAGE,wait_until='domcontentloaded');q.evaluate(CHUNG)
            for n,js in ANH:
                q.evaluate('()=>{'+js+';hud()}');q.wait_for_timeout(200);q.screenshot(path=str(SHOTS/f'viec-{n}-{ten}.png'))
                if q.evaluate("[...$('dlg').querySelectorAll('*')].some(e=>{const r=e.getBoundingClientRect();return r.width&&(r.right>innerWidth||r.left<0)})||$('dlg').scrollWidth>$('dlg').clientWidth"):errs.append(f'{n} {ten}: tran ngang')
                h=q.evaluate("open?$('dlg').scrollHeight-$('dlg').clientHeight:0")
                if h>0:print(f'   {n} {ten}: phai cuon {h}px')
            b.close()
# bang loi thoai va viec nho cho chu du an doc va sua
def bang():
    with sync_playwright() as p:
        b,q=mo(p);q.goto(PAGE,wait_until='domcontentloaded');q.evaluate(CHUNG)
        r=q.evaluate("()=>Object.keys(VIEC).map(k=>{moi();const m=VIEC[k],v=nhoViec(S,k),han=v.han?'trước ngày '+(v.han+1):m.han?m.han+' ngày':'trong ngày';if(k=='cam')v.vac=0;return[k,TEN_NGUOI[m.nguoi]+(m.giao?' (giao '+TEN_NGUOI[m.giao].toLowerCase()+')':''),m.ten,m.can(v),han+(m.gio?', nhờ từ '+m.gio+' giờ':'')+(m.tu?', giao từ '+m.tu+' giờ':''),congViec(v),loiMo(v),m.xong]})");b.close()
    print('| Mã | Ai nhờ | Việc | Cần gì | Hạn | Được | Lời nhờ | Lời cám ơn |\n|---|---|---|---|---|---|---|---|')
    for x in r:print('| '+' | '.join(x)+' |')
if __name__=='__main__':
    c=sys.argv[1:]
    if c==['bang']:bang();raise SystemExit
    for k,f in(('luat',luat),('do',do),('anh',anh)):
        if not c or k in c:f()
    print('Loi:',errs or 'khong co');raise SystemExit(1 if errs else 0)

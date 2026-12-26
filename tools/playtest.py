import json,os,sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parent.parent
SHOTS=ROOT/'tools'/'shots'
SHOTS.mkdir(exist_ok=True)
PAGE=(ROOT/'index.html').as_uri()
# loi lo o day tru ca tien mua thiet bi trong vu, de so duoc voi moc cu
BOT='''([d,skill,N])=>{const V=VT,out=[];for(let k=0;k<N;k++){const S=V.newGame(d);S.w0=1.5;let bias=1,end=null;
for(;;){ // skill 0: chi cho an, ngu; 1: kha
 const step=()=>{S.h=Math.floor(S.h)+1;V.hour(S,S.h)};
 const fd=()=>{V.feed(S,Math.max(1,V.advise(S)*bias));if(skill){bias*=theoSang(S.tray);}};
 const buy=(c,k)=>{if(S.trai.money-c<-220)return 0;S.trai.money-=c;if(k=='dauTu')S.dauTu+=c;else S.cost[k]+=c;return 1};
 const vs=()=>{if(buy(1.2,'xuly')){S.gas*=.6;S.sludge*=.76;S.algae=Math.max(12,S.algae-9);if(S.sick=='phan'&&++S.cure>1)S.sick=null}};
 while(S.h<7)step();fd();while(S.h<14)step();fd();
 if(skill){ if(S.day%4==0){S.estN=S.n;S.estW=S.w}
  if(S.gas>1.6||S.sick=='phan')vs(); if(S.sludge>30&&buy(1.8,'xuly')){S.sludge*=.52;S.gas*=.82}
  if(S.algae>75&&!S.neighbor&&buy(1.5,'xuly')){S.algae*=.75;S.gas*=.7;S.did.water=1}
  if(S.phb<7.5&&buy(.4,'xuly'))S.phb+=.35;
  while(S.h<18)step(); S.on=1; while(S.on<S.trai.fans&&V.forecast(S)<4.2)S.on++;
  while(V.forecast(S)<3.7&&S.trai.fans<6&&buy(12,'dauTu')){S.trai.fans++;S.on++}
  if(S.outage&&!S.trai.gen&&V.forecast(S)<3&&buy(14,'dauTu'))S.trai.gen=1;
  if(S.sick=='dom'){V.sell(S,1);end='dom';break}
  if(S.day>=30){V.sell(S,1);end='ok';break}
 }else{S.on=2;if(S.day>=30){V.sell(S,1);end='ok';break}}
 V.night(S); if(S.n<S.n0*.03){end='sap';break}
}
out.push([end,S.day,Math.round(V.profit(S)-S.dauTu),+(S.w).toFixed(1),+(S.kg/Math.max(1,S.sold)).toFixed(2),S.trai.fans,+Math.min(S.trai.money).toFixed(0)])}
const P=out.map(o=>o[2]).sort((a,b)=>a-b),c={};out.forEach(o=>c[o[0]]=(c[o[0]]||0)+1);
return {d,skill,med:P[N>>1],p10:P[N/10|0],p90:P[N*.9|0],c,ex:out.slice(0,3)}}'''
# ba kieu cho an, may choi cham ky nhu skill 1. Moi vu co hat giong rieng nen chay lai ra dung ket qua cu.
GIEO='()=>{let s=1;window.gieo=v=>{s=v};window.hat=()=>s;Math.random=()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}'
CHOI='''window.mot=(S,o,st)=>{const V=VT,step=()=>{S.h=Math.floor(S.h)+1;V.hour(S,S.h)},buy=(c,k)=>{if(S.trai.money-c<-220)return 0;S.trai.money-=c;if(k=='dauTu')S.dauTu+=c;else S.cost[k]+=c;return 1},
 fd=(m=1)=>{if(!m)return;V.feed(S,Math.max(1,V.advise(S)*st.bias*m));if(m==1)st.bias*=theoSang(S.tray)},
 vs=()=>{if(buy(1.2,'xuly')){S.gas*=.6;S.sludge*=.76;S.algae=Math.max(12,S.algae-9);if(S.sick=='phan'&&++S.cure>1)S.sick=null}};
 while(S.h<7)step();if(S.h==7)fd();while(S.h<14)step();if(o.hook)o.hook(S,st);fd(o.pm(S));
 if(S.day%4==0){S.estN=S.n;S.estW=S.w}
 if(S.gas>1.6||S.sick=='phan')vs();if(S.sludge>30&&buy(1.8,'xuly')){S.sludge*=.52;S.gas*=.82}
 if(S.algae>75&&!S.neighbor&&buy(1.5,'xuly')){S.algae*=.75;S.gas*=.7;S.did.water=1}if(S.phb<7.5&&buy(.4,'xuly'))S.phb+=.35;
 while(S.h<18)step();S.on=1;while(S.on<S.trai.fans&&V.forecast(S)<4.2)S.on++;
 while(V.forecast(S)<3.7&&S.trai.fans<(o.maxFan||6)&&buy(12,'dauTu')){S.trai.fans++;S.on++}
 if(!o.nogen&&S.outage&&!S.trai.gen&&V.forecast(S)<3&&buy(14,'dauTu'))S.trai.gen=1;
 if(S.sick=='dom'||S.day>=30){V.sell(S,1);return 1}V.night(S);return S.n<S.n0*.03};
window.loiDu=S=>VT.profit(S)-S.dauTu;window.vu=(d,i)=>{gieo(i*7919+d);const S=VT.newGame(d);S.w0=1.5;return S};window.giua=a=>a.sort((x,y)=>x-y)[a.length>>1];'''
KIEU='''([d,kieu,N])=>{const pm={mot:()=>0,xen:S=>S.day%2,hai:()=>1}[kieu],P=[],W=[];for(let i=0;i<N;i++){const S=vu(d,i),st={bias:1};while(!mot(S,{pm},st));P.push(loiDu(S));W.push(S.w)}return[giua(P),giua(W)]}'''
# dem ma cho an du thi oxy du bao duoi 3 va quat da chay het: tach vu lam hai, mot ben du, mot ben nua cu, choi tiep toi het vu
DEM='''([d,N])=>{const L=[],c=o=>JSON.parse(JSON.stringify(o));for(let i=0;i<N;i++){const S=vu(d,i),st={bias:1},maxFan=2+i%5;
 const hook=(S,st)=>{if(S.day<6||S.sick)return;S.on=S.trai.fans;const h=hat();if(VT.forecast(S,VT.advise(S)*st.bias)>=3)return;
  const r=[1,.5].map(m=>{const U=c(S),s2={...st};let dau=1;gieo(h);while(!mot(U,{maxFan,nogen:1,pm:()=>dau?(dau=0,m):1},s2));return loiDu(U)});gieo(h);L.push(r[1]-r[0])};
 while(!mot(S,{hook,maxFan,nogen:1,pm:()=>1},st));}
 const n=L.length,tb=L.reduce((a,b)=>a+b,0)/n;return{n,tb,loi:L.filter(x=>x>0).length/n,giua:giua(L)}}'''
# moc dat lai sau khi sua sang an (ban 7fe30e1), ly do ghi trong CLAUDE.md. Moc cu: 60 (8.0,21.71), 120 (68.4,21.57), 200 (120.6,20.68). Trung vi loi lo va g/con, kieu du hai cu, cung 400 hat giong
TRUOC={60:(37.9,27.0),120:(122.5,26.2),200:(187.1,24.8)}
TEN={'mot':'mot cu','xen':'xen ke','hai':'du hai cu'}
def may(viec):
    js,arg=viec
    with sync_playwright() as p:
        b=p.chromium.launch(executable_path=os.environ.get('CHROME') or None,args=['--no-sandbox']);pg=b.new_page()
        pg.add_init_script('('+GIEO+')()');pg.goto(PAGE,wait_until='domcontentloaded')
        if js!=BOT:pg.evaluate('()=>{'+CHOI+'}')
        return pg.evaluate(js,arg)
def mo_phong(errs):
    viec=[(BOT,[d,s,200]) for d in (60,120,200,300) for s in (0,1)]+[(KIEU,[d,k,400]) for d in (60,120,200) for k in TEN]+[(DEM,[d,90]) for d in (60,120,200)]
    with ThreadPoolExecutor(min(4,os.cpu_count() or 1)) as x:r=list(x.map(may,viec))
    for q in r[:8]:print(json.dumps(q))
    kq={(a[0],a[1]):v for (_,a),v in zip(viec[8:17],r[8:17])}
    print('\nTrung vi 400 vu        size (con/kg)   g/con   loi lo (trieu)')
    for d in (60,120,200):
        for k in TEN:p,w=kq[d,k];print(f'{d:4} con/m2 {TEN[k]:10} {1000/w:10.0f} {w:10.1f} {p:12.1f}')
        p,w=kq[d,'hai'];p0,w0=TRUOC[d];lp,lw=p/p0-1,w/w0-1;print(f'     du hai cu so voi moc: loi {lp:+.0%}, size {lw:+.0%}')
        if max(abs(lp),abs(lw))>.15:errs.append(f'{d} con/m2: du hai cu lech qua 15%')
        if any(kq[d,k][0]>=p or kq[d,k][1]*1.2>=w for k in('mot','xen')):errs.append(f'{d} con/m2: du hai cu khong hon ro')
    print('\nDem oxy du bao duoi 3, quat chay het: cho nua cu chieu so voi du')
    for (_,(d,_n)),q in zip(viec[17:],r[17:]):
        print(f"{d:4} con/m2: {q['n']} dem, loi them trung binh {q['tb']:.1f} trieu, trung vi {q['giua']:.1f}, co loi o {q['loi']:.0%} so dem")
        if q['tb']<=0 or q['giua']<=0:errs.append(f'{d} con/m2: dem thieu oxy ma bot cu chieu khong loi hon')
    print()
# phan cho an: kiem tra bang ham that trong trang
CHOAN=r'''async()=>{const loi=[],ok=(c,t)=>{if(!c)loi.push('cho an: '+t)},doi=t=>new Promise(r=>setTimeout(r,t)),lop=()=>[...$('cu').children].map(e=>e.className).join(),dau=()=>$('dopts').children[0].textContent;
 const moi=(h,fed=[0,0])=>{if(open)close();S=newGame(120);S.wx.fill('nang');S.w0=S.w=S.estW=9;Object.assign(S,moiUoc(9));S.on=2;S.day=12;S.h=h;S.fed=fed;S.an=[...fed];birds.length=0;me.x=190;me.y=215;$('title').hidden=true;hud()};
 for(const[h,f,k]of[[9,[0,0],'cho,chua'],[9,[1,0],'xong,chua'],[15,[1,0],'xong,cho'],[15,[0,0],'lo,cho'],[16,[1,1],'xong,xong'],[21.5,[1,0],'xong,lo']]){moi(h,f);ok(lop()==k,h+' gio: '+lop())}
 {const cu=snd;let n=0;snd=k=>{if(k=='chuong')n++};moi(13.95,[1,0]);for(let i=0;i<900;i++)tick(.02);ok(n==1,'chuong '+n+' lan');moi(13.95,[1,0]);S.fed[1]=1;for(let i=0;i<90;i++)tick(.02);ok(n==1,'cho an roi con rung chuong');snd=cu}
 moi(17.9,[1,0]);ok(!hint()[1],'chua 18 gio da canh bao');moi(18,[1,0]);ok(/Tôm đang đói, bỏ cữ chiều là chậm lớn/.test($('hint').textContent)&&$('hint').className=='bad','thieu canh bao 18 gio');
 moi(16,[1,0]);bed();ok(dau()=='Ra cho ăn'&&/Chưa cho ăn cữ chiều, tôm sẽ lớn chậm khoảng [\d,]+ g/.test($('dextra').textContent),'thieu canh bao truoc khi ngu');
 moi(21.5,[1,0]);$('tua').click();ok(/lớn chậm/.test($('dextra').textContent)&&/^Ngủ/.test(dau()),'nut ve ngu sau 21 gio');moi(16,[1,1]);bed();ok(!$('dextra').textContent,'cho an du ma con canh bao');
 // bao cao, canh bao va bang chu Sau khong doi khi chi doi so con that
 const chu=async n=>{vuaNoi.sau=LOI_SAU[0];moi(16,[0,0]);S.n=n;S.did.chuong=1;const r=[];bed();r.push($('dextra').textContent);close();feedUI();r.push($('dextra').textContent.replace(/Oxy.*/,''));close();S.fed=[1,1];const e=structuredClone(S);S.lon=.5;const q=night(S);S=e;baoCao({...q,gia0:1,gia1:giaUoc(S)});r.push($('dextra').lastChild.textContent);trader();r.push($('dlg').textContent);close();return r.join('|')};
 ok(await chu(120000)==await chu(70000),'lo so tom that');
 // sang an: rai bao nhieu phan suc an thi bao dung muc do, khuyen tang dung chung do
 for(const[k,re,tang,x]of[[.4,/sạch trơn từ sớm, tôm đói lắm/,25,1.25],[.69,/sạch trơn từ sớm, tôm đói lắm/,25,1.25],[.71,/sạch trơn, tôm còn đói/,10,1.1],[.94,/sạch trơn, tôm còn đói/,10,1.1],[.96,/vừa sạch, vậy là đủ/,0,1],[1.01,/vừa sạch, vậy là đủ/,0,1],[1.05,/ót chút xíu/,0,1],[1.2,/òn dư, nên bớt lại/,0,.88],[1.6,/ư quá nhiều/,0,.88]]){
  const rai=o=>{moi(8);S.sick=null;Object.assign(S,o||{});feed(S,need(S)*appetite(S)*1.04*k);S.h=10;const f=theoSang(S.tray);tray();const t=$('dtext').textContent;close();return[t,f]};
  let[t,f]=rai();ok(re.test(t)&&f==x&&(tang?t.includes('tăng thêm chừng '+tang+'%'):!/tăng thêm/.test(t))&&!/ăn yếu/.test(t),'sang '+k+': '+t);ok(S.sang.hungry==k<.95,'sang '+k+' nho sai');
  S.h=15;S.raiQua=[9,9];ok(/Sàng gần nhất sạch trơn/.test(lyDoMoHop().join())==k<.95,'cho an nhanh, sang '+k);
  for(const[o,vi]of[[{o:3},'oxy thấp'],[{gas:4},'khí độc cao'],[{sick:'phan'},'bệnh'],[{wx:Array(34).fill('bao')},'mưa lớn']]){[t,f]=rai(o);ok(re.test(t)&&t.includes('ăn yếu vì '+vi)&&!/tăng thêm/.test(t)&&f<=1,'sang '+k+' '+vi+': '+t)}}
 // du thi day thanh, bo cu thi ghi ly do
 for(const[c,re]of[[1,/^((?!Lớn chậm).)*$/s],[0,/Lớn chậm vì bỏ cữ chiều/]]){moi(8);feed(S,advise(S));S.h=15;S.o=6;if(c)feed(S,advise(S));S.h=20;doSleep();await doi(600);ok(re.test($('bao').textContent),'bao cao sang: '+$('bao').textContent)}
 // doi: ngay dau chi don bay, tu ngay hai yeu suc, an du lai thi hoi
 moi(6);S.health=90;const g=[];for(const f of[0,0,0,1,1]){S.n=120000;S.w=9;S.sick=null;S.neighbor=0;S.outage=0;S.gas=.3;S.algae=40;S.day=12;S.h=8;S.o=6;feed(S,need(S));S.h=15;if(f)feed(S,need(S));night(S);g.push([S.doi,S.bo,Math.round(S.health)])}
 ok(g[0][0]==1&&g[0][1]&&g[0][2]>=90&&g[2][2]<g[0][2]&&g[4][0]==0&&!g[4][1]&&g[4][2]>g[2][2],'doi va hoi '+JSON.stringify(g));
 moi(16,[1,0]);S.w=S.estW=16;const a=forecast(S,1),b=forecast(S,advise(S));ok(a-b>.2,'du bao khong doi theo kg');feedUI();const t0=$('oxy').textContent;for(let i=0;i<12;i++)$('kgm').click();ok($('oxy').textContent!=t0,'hop cho an khong cap nhat oxy');
 S.on=S.trai.fans;S.sludge=60;S.algae=80;feedUI();ok(/dưới 3/.test($('oxy').textContent),'thieu canh bao oxy');S.wx.fill('bao');feedUI();ok(/Mưa lớn, tôm ăn yếu/.test($('oxy').textContent),'thieu nhac mua lon');close();
 // bang chu Sau: size that, tong tien theo so uoc luong, khop bao cao sang; chai trong 3 ngay thi khoang hep
 const tien=t=>{const k=t.match(/([\d,.]+) tới ([\d,.]+) triệu/);return k&&k.slice(1).map(x=>+x.replace(/\./g,'').replace(',','.'))},het=()=>{trader();const t=[...$('dopts').children].find(b=>/^Thu hết/.test(b.textContent)).textContent;close();return tien(t)},rong=k=>(k[1]-k[0])/(k[1]+k[0]);
 moi(20,[1,1]);S.w=16;S.estW=13;S.n=90000;doSleep();await doi(600);{const a=tien($('bao').textContent.replace(/\s/g,' '));close();ok(a&&''+a==''+het(),'bao cao sang '+a+' khac bang chu Sau '+het())}
 for(const[chai,hep]of[[null,0],[12,1],[9,1],[8,0]]){moi(16,[1,1]);S.w=16;S.estW=13;if(chai)S.sampled=chai;const k=het();ok(Math.abs(rong(k)-(hep?.1:.25))<.02,'khoang gia khi chai ngay '+chai+': '+k);trader();ok(/chài/.test($('dtext').textContent)==!hep&&/Size 63 /.test($('dtext').textContent),'loi chu Sau khi chai ngay '+chai);close()}
 {moi(16,[1,1]);S.w=16;S.n=90000;const v=90000*16/1000*.97*price(16)*S.market/1000,m=S.trai.money;keoLuoi();ok(Math.abs(S.trai.money-m-v)<.01,'tien nhan phai theo so that');ok($('dtext').textContent.startsWith(`Ước ${num(120*16*.97)} kg, cân thật ${num(90*16*.97)} kg.`)&&!S.over,'thieu bang can');$('dopts').children[0].click();ok(S.over&&/(Lời|Lỗ) vụ này.*Đầu tư thiết bị/.test($('dextra').textContent),'can xong phai toi tong ket');close()}
 // ban luu cu v1
 const v1=newGame(120);v1.v=1;v1.day=9;v1.estW=7;v1.fed=[1,0];Object.assign(v1,v1.trai);v1.cost.maymoc=17;delete v1.trai;v1.hist=[[9,7.4,99999]];for(const k of['lon','mat','qua','an','bo','doi','tieu'])delete v1[k];localStorage.setItem(KEY,JSON.stringify(v1));const s=load();
 ok(s&&s.v==BAN&&s.qua.w==7&&s.an[0]==1&&s.tieu===0&&s.hist.length==1&&s.hist[0][1]==7&&s.trai.money==v1.money&&s.trai.fans==2&&s.dauTu==17&&!('money'in s),'chuyen ban luu cu');S=s;feed(S,20);S.h=15;feed(S,20);night(S);ok(Object.values(S).every(v=>typeof v!='number'||isFinite(v)),'ban luu cu ra NaN');news();ok($('bd'),'thieu bieu do');close();localStorage.removeItem(KEY);
 return loi}'''
# anh chup may tinh (mt) va dien thoai 360 (dt)
DUNG="()=>{if(open)close();gieo(5);S=newGame(120);S.wx.fill('nang');S.w0=S.w=S.estW=9;Object.assign(S,moiUoc(9));S.on=2;S.day=12;S.h=9;S.did.chuong=1;birds.length=0;me.x=190;me.y=215;$('title').hidden=true;$('fls').innerHTML=''}"
NGU="S.h=20;doSleep();await new Promise(r=>setTimeout(r,900))"
CANH=[('cu-1-cho-sang',''),('cu-2-sang-xong-cho-chieu','S.h=15;S.fed=[1,0]'),('cu-3-canh-bao-18-gio','S.h=18.5;S.fed=[1,0]'),('cu-4-lo-chieu','S.h=21.5;S.fed=[1,0]'),
 ('sang-tot','S.h=8;feed(S,advise(S));S.h=15;S.o=6;feed(S,advise(S));'+NGU),('sang-bo-cu','S.h=8;feed(S,advise(S));'+NGU),('truoc-khi-ngu','S.h=16;S.fed=[1,0];bed()'),
 ('cho-an-oxy-thap','S.h=16;S.fed=[1,0];S.w=S.estW=16;S.algae=65;S.sludge=35;feedUI()'),('cho-an-mua-lon',"S.h=16;S.fed=[1,0];S.wx.fill('bao');feedUI()"),
 *[(f'sang-{i+1}',f"S.h=8;{o}feed(S,need(S)*appetite(S)*1.04*{k});S.h=10;S.o=6;me.x=258;me.y=268;tray()") for i,(k,o) in enumerate([(.5,''),(.85,''),(1,''),(1.06,''),(1.2,''),(1.6,''),(.6,'S.o=3;S.gas=4;')])],
 ('tom-doi','S.h=15;S.bo=1;S.doi=2;S.w=S.estW=14;me.x=250;me.y=272;for(let i=0;i<900;i++){tick(.02);S.h=15;birds.length=0}'),
 ('chu-sau-moi-chai','S.h=16;S.fed=[1,1];S.w=S.estW=16;S.sampled=11;trader()'),('chu-sau-lau-chua-chai','S.h=16;S.fed=[1,1];S.w=S.estW=16;trader()'),
 ('can-tom','S.h=16;S.fed=[1,1];S.w=S.estW=16;S.n=104000;keoLuoi()'),
 ('bieu-do','S.day=18;S.hist=[[1,1.5]];for(let i=2;i<=18;i++)S.hist.push([i,mucTieu(i)*(i<8?1:1-(i-8)*.03)]);S.estW=S.hist.at(-1)[1];news()')]
def chup(b,errs):
    for ten,o in (('mt',dict(viewport={'width':1280,'height':720})),('dt',dict(viewport={'width':360,'height':740},has_touch=True,is_mobile=True,device_scale_factor=2))):
        q=b.new_context(**o).new_page();q.on('pageerror',lambda e:errs.append(str(e)));q.add_init_script('('+GIEO+')()');q.goto(PAGE,wait_until='domcontentloaded');q.wait_for_timeout(300)
        for n,js in CANH:
            q.evaluate(DUNG);q.evaluate('async()=>{'+js+';hud()}');q.wait_for_timeout(250);q.screenshot(path=str(SHOTS/f'{n}-{ten}.png'))
            if q.evaluate("[...$('left').querySelectorAll('*'),...$('dlg').querySelectorAll('*')].some(e=>{const r=e.getBoundingClientRect();return r.width&&(r.right>innerWidth||r.left<0)})||$('dlg').scrollHeight>$('dlg').clientHeight+1"):errs.append(f'{n}-{ten}: tran khung')
# nhip thoi gian: goi thang tick() nen khong phai cho dong ho that
NHIP='''async()=>{const loi=[],ok=(c,t)=>{if(!c)loi.push('nhip: '+t)},giay=n=>{for(let i=0;i<n*50;i++)tick(.02)},doi=t=>new Promise(r=>setTimeout(r,t)),
 chu=()=>$('dlg').hidden?'':document.querySelector('#dhead h2').textContent,moi=(day,h)=>{if(open)close();S=newGame(120);S.w0=1.5;S.day=day;S.h=h;me.x=190;me.y=230;sel=0;birds.length=0;$('title').hidden=true;$('fls').innerHTML='';hud()},
 phim=c=>dispatchEvent(new KeyboardEvent('keydown',{code:c,key:c}));
 moi(1,6);giay(5);ok(S.h==6,'ngay dau dong ho phai doi cu sang');bed();ok($('dopts').children[1].disabled&&$('dopts').children[2].disabled,'ngay dau chua cho an ma ngu duoc');close();
 feed(S,1);for(const k in GIAY_MOI_GIO){datNhip(k);S.h=7;giay(GIAY_MOI_GIO[k]);ok(Math.abs(S.h-8)<.02,'sai toc do '+k);ok(localStorage.getItem(KEY_NHIP)==k,'khong nho toc do')}datNhip('vua');
 let h=S.h;how();giay(3);ok(S.h==h&&!$('dstop').hidden,'hop thoai phai dung dong ho va ghi Tam dung');close();
 phim('KeyP');giay(3);ok(S.h==h&&chu()=='Tạm dừng','phim P phai tam dung');phim('KeyP');ok(!open,'phim P phai choi tiep');giay(1);ok(S.h>h,'choi tiep ma dong ho dung');
 document.dispatchEvent(new Event('visibilitychange'));ok(chu()=='Tạm dừng','chuyen tab phai tam dung');close();
 for(const[gio,ten]of[[13.9,'Cữ sáng'],[14,'Cữ chiều'],[20.9,'Cữ chiều'],[21,'']]){moi(3,gio);feedUI();ok(chu()==ten,'sai cu luc '+gio)}
 for(const c of[0,1]){moi(3,HET_CU[c]-1.2);S.fed[0]=c;let n=0;new MutationObserver(l=>l.forEach(m=>m.addedNodes.forEach(e=>{if(/Sắp hết/.test(e.textContent))n++}))).observe($('fls'),{childList:true});giay(6.5);await doi(0);ok(n==1,'bao het cu '+n+' lan')}
 moi(3,8);ok($('tua').hidden,'chua cho an ma da hien nut tua');feed(S,50);S.tray.seen=1;hud();ok($('tua').textContent=='Tua tới chiều'&&!$('tua').hidden,'thieu nut tua');me.x=600;me.y=300;$('tua').click();await doi(600);ok(S.h>=14&&S.h<14.2,'tua sai gio');
 ok($('tua').hidden,'dau cu chieu nut tua phai an');feed(S,50);S.tray.seen=1;hud();ok($('tua').textContent=='Về ngủ','thieu nut ve ngu');$('tua').click();ok(chu()=='Nhà'&&/oxy đêm nay/.test($('dtext').textContent)&&S.day==3,'ve ngu phai mo bang du bao');close();
 // co: hai con dau ca ngay khong ai duoi, hao phai nhu nhau o moi toc do
 const hao={};for(const k in GIAY_MOI_GIO){moi(3,8);datNhip(k);S.w=10;S.health=100;me.x=600;me.y=300;S.tips.co=1;birds.push({x:300,y:186,fly:0},{x:400,y:186,fly:0});const n0=S.n,luu=hour;hour=()=>{};while(S.h<16)tick(.02);hour=luu;hao[k]=+((1-S.n/n0)*100).toFixed(2)}
 const v=Object.values(hao);ok(Math.max(...v)-Math.min(...v)<.02,'co an khac nhau theo toc do');
 // cung mot viec thi Vua va Nhanh ton so gio game nhu nhau; Cham thi di nhanh nhu Vua (diem anh moi giay that)
 {const viec={},v={},het=setTimeout;for(const k in GIAY_MOI_GIO){const g=viec[k]={},dat=(h=8)=>{moi(3,h);datNhip(k);S.fed=[1,1];S.did.chuong=1};
   dat();me.x=300;me.y=440;let n=0,h=S.h;keys.ArrowRight=1;while(me.x<500&&n<900){tick(.02);n++}keys.ArrowRight=0;g.di=S.h-h;v[k]=200/(n*.02);
   dat();S.lu.dat[1]={moi:'cam',ngay:2,dem:1,bat:[],hiem:'',hong:'',mat:0};me.x=COC[1][0]-18;me.y=COC[1][1];h=S.h;act();for(let i=0;i<99&&lam;i++)tick(.02);g.keo=S.h-h;close();
   dat();S.fed=[0,0];S.raiQua=[20,20];S.on=2;S.wx.fill('nang');me.x=190;me.y=215;h=S.h;near=target();nhanLam();for(let i=0;i<99&&!S.fed[0]&&!open;i++)tick(.02);ok(S.fed[0],'giu nut khong rai o '+k);g.giu=S.h-h;giu=0;
   dat();sel=4;me.x=190;me.y=215;let ms=0;setTimeout=(f,t)=>{if(t>100&&t<1000)ms=t;return 0};useTool();setTimeout=het;g.chai=ms/1000/GIAY_MOI_GIO[k];sel=0}
  for(const c in viec.vua)ok(viec.vua[c]>0&&Math.abs(viec.vua[c]-viec.nhanh[c])<.01,`viec ${c}: Vua ${viec.vua[c].toFixed(3)} gio, Nhanh ${viec.nhanh[c].toFixed(3)} gio`);
  ok(Math.abs(v.cham-v.vua)<1&&Math.abs(v.vua-96)<2&&Math.abs(v.nhanh-2*v.vua)<4,'toc do di '+JSON.stringify(v));ok(Math.abs(viec.cham.keo-.5)<.01,'keo lu o Cham');
  // di mau, khung hinh thua: khong duoc xuyen qua vat can hay xuong ao
  datNhip('nhanh');for(const[x,y,p]of[[182,200,'ArrowUp'],[592,290,'ArrowUp'],[352,150,'ArrowDown'],[158,440,'ArrowUp'],[600,240,'ArrowRight']]){moi(3,8);S.fed=[1,1];S.did.chuong=1;me.x=x;me.y=y;const luu=solid(x,y);keys[p]=1;for(let i=0;i<40;i++){tick(.05);if(solid(me.x,me.y)){ok(luu,'dung trong vat can '+me.x+','+me.y);break}}keys[p]=0;if(p=='ArrowUp'&&y<300)ok(me.y>y-34,'xuyen vat can tu '+x+','+y+' toi '+me.y)}datNhip('vua')}
 // cup dien ban dem: khong may phat thi quat dung, co may phat thi quat van quay (co bot nuoc)
 for(const[gen,outage,h,quay]of[[0,0,20,2],[0,1,20,0],[1,1,20,2],[0,1,15,2]]){moi(6,h);S.on=2;S.outage=outage;S.trai.gen=gen;let n=0;const cu=wg.drawImage;wg.drawImage=function(a,...x){if(bot.includes(a))n++;return cu.call(this,a,...x)};draw();delete wg.drawImage;ok(n==quay,`quat ve quay ${n} dan, may phat ${gen}, cup dien ${outage}, ${h} gio`)}
 return{loi,hao}}'''
# khong tham so: chay het. 'so': chi phan mo phong; 'man': chi phan man hinh. Hai phan khong dinh nhau nen chay cung luc duoc
PHAN=sys.argv[1] if len(sys.argv)>1 else ''
errs=[]
if PHAN!='man':mo_phong(errs)
if PHAN=='so':print('Loi:',errs or 'khong co');raise SystemExit(1 if errs else 0)
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=os.environ.get('CHROME') or None,args=['--no-sandbox'])
    pg=b.new_page(viewport={'width':1280,'height':720})
    pg.on('pageerror',lambda e:errs.append(str(e)));pg.on('console',lambda m:m.type=='error' and errs.append(m.text))
    pg.goto(PAGE,wait_until='domcontentloaded');pg.wait_for_timeout(1500)
    pg.screenshot(path=str(SHOTS/'1.png'))
    pg.click('#new');pg.wait_for_timeout(200);pg.keyboard.press('ArrowDown');pg.keyboard.press('Enter');pg.wait_for_timeout(200)
    pg.keyboard.press('Enter')
    pg.keyboard.down('KeyD');pg.wait_for_timeout(900);pg.keyboard.up('KeyD');pg.wait_for_timeout(200)
    pg.screenshot(path=str(SHOTS/'2.png'))
    print(pg.evaluate('[VT.me2.x,VT.me2.y,document.getElementById("tip").textContent]'))
    pg.keyboard.press('KeyE');pg.wait_for_timeout(200);pg.screenshot(path=str(SHOTS/'3.png'))
    pg.keyboard.press('KeyE');pg.wait_for_timeout(300)
    # duong di toi moi diem
    pg.evaluate('()=>{const S=VT.S;S.h=20;S.day=22;S.w=17;S.estW=17;S.wx[21]="mua";S.trai.fans=4;S.on=3;S.o=5;VT.me2.x=488;VT.me2.y=140}');pg.wait_for_timeout(600)
    pg.screenshot(path=str(SHOTS/'4.png'))
    pg.keyboard.press('KeyE');pg.wait_for_timeout(200);pg.screenshot(path=str(SHOTS/'5.png'));pg.keyboard.press('ArrowUp');pg.keyboard.press('Enter')
    for n,x,y in (('house',108,142),('trader',158,424),('board',206,134),('pump',592,276),('cab',182,186),('tray',258,268)):
        pg.evaluate(f'()=>{{VT.S.h=15;VT.me2.x={x};VT.me2.y={y}}}');pg.wait_for_timeout(250);print(n,pg.inner_text('#tip'),pg.evaluate('[VT.me2.x,VT.me2.y]'))
        pg.keyboard.press('KeyE');pg.wait_for_timeout(150);print('  ',pg.inner_text('#dtext')[:150].replace('\n',' | '))
        if n=='trader':pg.screenshot(path=str(SHOTS/'6.png'))
        if pg.is_visible('#dlg'):pg.keyboard.press('ArrowUp');pg.keyboard.press('Enter');pg.wait_for_timeout(100)
    # ngu, roi thu
    pg.evaluate('()=>{VT.me2.x=108;VT.me2.y=142}');pg.wait_for_timeout(200);pg.keyboard.press('KeyE');pg.wait_for_timeout(100);pg.get_by_text('Ngủ tới sáng mai').click();pg.wait_for_timeout(900);print(pg.inner_text('#dtext'));pg.keyboard.press('Enter')
    pg.evaluate('()=>{VT.me2.x=158;VT.me2.y=424}');pg.wait_for_timeout(200);pg.keyboard.press('KeyE');pg.click('#dopts button:nth-child(2)');pg.click('#dopts button:first-child');pg.wait_for_timeout(900);print('  ',pg.inner_text('#dtext').replace('\n',' | '));pg.click('#dopts button:first-child');pg.wait_for_timeout(200);pg.screenshot(path=str(SHOTS/'7.png'))
    c=b.new_context(viewport={'width':390,'height':780},has_touch=True,is_mobile=True,device_scale_factor=2);m=c.new_page();m.on('pageerror',lambda e:errs.append(str(e)))
    m.goto(PAGE,wait_until='domcontentloaded');m.wait_for_timeout(600);m.tap('#new');m.tap('#dopts button');m.wait_for_timeout(100);m.tap('#dopts button');m.wait_for_timeout(500);m.evaluate('()=>{VT.me2.x=190;VT.me2.y=230}');m.wait_for_timeout(300);m.screenshot(path=str(SHOTS/'8.png'))
    k=b.new_page(viewport={'width':1280,'height':720});k.on('pageerror',lambda e:errs.append(str(e)));k.goto(PAGE,wait_until='domcontentloaded');k.wait_for_timeout(300)
    r=k.evaluate(NHIP);errs+=r['loi'];print('Nhip thoi gian:','LOI' if r['loi'] else 'dat','| hai con co an tu 8 toi 16 gio, % dan tom:',r['hao'])
    k.evaluate("()=>{if(open)close();datNhip('vua');S.h=16;S.fed=[1,1];S.tray=null;S.wx[2]='nang';hud()}");k.wait_for_timeout(400);k.screenshot(path=str(SHOTS/'9.png'))
    k.keyboard.press('KeyP');k.wait_for_timeout(150);k.screenshot(path=str(SHOTS/'10.png'))
    r=k.evaluate(CHOAN);errs+=r;print('Phan cho an:','LOI' if r else 'dat');chup(b,errs)
    print('Loi:',errs or 'khong co')
    raise SystemExit(1 if errs else 0)

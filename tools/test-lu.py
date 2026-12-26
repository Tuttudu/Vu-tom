# Kiem tra dat lu: gio dat, gio tham, dong tac 30 phut, ban luu, anh chup. python3 tools/test-lu.py
import os
from pathlib import Path
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parent.parent;SHOTS=ROOT/'tools'/'shots';SHOTS.mkdir(exist_ok=True);PAGE=(ROOT/'index.html').as_uri();errs=[]
CHUNG='''()=>{window.loi=[];window.ok=(c,t)=>{if(!c)loi.push(t)};window.giay=n=>{for(let i=0;i<n*50;i++)tick(.02)};window.chu=()=>$('dlg').hidden?'':$('dlg').textContent;window.nut=t=>[...$('dopts').children].find(b=>b.textContent.includes(t));
 window.moi=(h=15,o={})=>{if(open)close();lam=null;S=newGame(120);S.w0=1.5;S.wx.fill('nang');S.day=5;S.h=h;S.fed=[1,h>=14?1:0];S.did.chuong=1;Object.assign(S,o);birds.length=0;$('title').hidden=true;$('fls').innerHTML='';hud()};window.toi=i=>{me.x=COC[i][0]-18;me.y=COC[i][1];me.d=0;near=target()}}'''
MUC1='''()=>{
 for(let i=0;i<SO_COC;i++){moi();toi(i);ok(!solid(me.x,me.y)&&near?.n=='Đặt lú ở cọc '+(i+1),'coc '+(i+1)+': '+near?.n)}
 // hai cai co san; dat mat dung 30 phut, dang dat thi khong di duoc, tien moi ghi so rieng
 moi(15);toi(0);act();const m=S.trai.money;nut('cám tôm').click();ok(lam&&!S.lu.dat[0],'chua xong dong tac da dat');keys.KeyA=1;const x=me.x;giay(.7);act();ok(!open&&me.x==x,'dang lam ma di hoac bam duoc');giay(1);keys.KeyA=0;
 ok(!lam&&S.lu.dat[0]&&S.h>15.49&&S.h<15.56,'dat xong luc '+S.h);ok(Math.abs(m-S.trai.money-.01-(S.cost.dien-0))<1e-9&&S.lu.tien==-.01&&S.trai.chi.lu==-.01&&S.cost.xuly==0,'tien moi sai');
 toi(0);act();ok(!open&&!lam,'lu dang ngam ma mo bang');toi(1);act();nut('cá tạp').click();giay(1.6);ok(luRanh(S)==0,'con lu');toi(2);act();ok(nut('cám tôm').disabled&&/Hết lú/.test(chu()),'het lu ma con dat duoc');close();
 for(const[h,dc]of[[13.9,0],[14,1],[20.9,1],[21,0]]){moi(h);toi(1);act();ok(nut('cám tôm').disabled==!dc,'gio dat '+h);close()}
 moi(15);S.trai.money=-DEBT;toi(1);act();ok(!nut('cám tôm').disabled&&nut('cá tạp').disabled,'het han muc: chi con dat cam');close();
 // sang hom sau keo; de qua them mot dem thi mat het
 moi(15);datLu(S,3,'cam');night(S);ok(S.lu.dat[3].bat,'sang khong co lu cho');S.fed=[1,0];ok(/lú chưa thăm/.test(hint()[0]),'goi y '+hint()[0]);toi(3);ok(near.n=='Kéo lú ở cọc 4',near.n);act();ok(lam?.k=='keo','khong keo');const h=S.h;giay(1.6);ok(open&&Math.abs(S.h-h-.5)<.06&&!S.lu.dat[3]&&luRanh(S)==2,'keo xong');close();
 // mua them toi 5 cai
 moi(15);shopUI();for(let i=0;i<3;i++)nut('Lú ·').click();ok(S.trai.lu.so==5&&nut('Lú ·').disabled&&S.trai.dauTu==1.5,'mua lu');close();
 return loi}'''
MUC2='''()=>{
 // cung mot trai thi tinh cho khong doi, qua vu moi van vay; hai trai khac nhau thi khac
 moi(15);datLu(S,0,'cam');const c0=JSON.stringify(S.trai.lu.cho);lenCan(S);chotVu(S);xetNo(S);S.trai.nghi.buoc='caitao';traChiPhi(S,'so');S.trai.money=200;S=thaVu(S,60);datLu(S,1,'cam');ok(JSON.stringify(S.trai.lu.cho)==c0&&[...S.trai.lu.cho].sort().join('')=='012345','tinh cho doi qua vu');
 {const k=new Set;for(let i=0;i<30;i++)k.add(choDat(moiLuTrai()).join());ok(k.size>15,'trai nao cung giong nhau')}
 // con nuoc doi theo vong, di lien qua vu
 moi(15);const n=[...Array(10)].map((_,i)=>conNuoc(S,i+1)).join();ok(n=='lon,lon,lon,kem,kem,lon,lon,lon,kem,kem',n);news();ok(/Con nước: hôm nay nước (lớn|kém), ngày mai nước (lớn|kém), ngày mốt nước (lớn|kém)/.test(chu()),'bang tin thieu con nuoc');close();
 // cho, moi, troi, nuoc deu lam doi ket qua; do bang chinh ham bat dem
 const tb=(i,m,wx,d,k)=>{S.wx.fill(wx);let a=0;for(let j=0;j<3000;j++)a+=batDem(S,i,m,d).filter(c=>!k||c.k==k).length;return a/3000},vt=x=>S.trai.lu.cho.indexOf(x);moi(15);choDat(S.trai.lu);
 ok(tb(vt(0),'tap','nang',1,'cua')>1.6*tb(vt(0),'cam','nang',1,'cua'),'ca tap khong de dinh cua hon');ok(tb(vt(0),'cam','nang',1,'cua')>1.6*tb(vt(1),'cam','nang',1,'cua'),'cho khong khac nhau');ok(tb(vt(5),'cam','nang',1)>1.5*tb(vt(5),'cam','nang',4),'con nuoc khong an thua');ok(tb(vt(1),'cam','mua',1,'ca')>1.3*tb(vt(1),'cam','nang',1,'ca'),'mua khong an thua');
 {let t=0;S.wx.fill('nang');for(let i=0;i<6000;i++)t+=!batDem(S,i%6,'cam',1+i%5).length;ok(t>300&&t<4500,'lu trong '+t);window.trong=t/6000}
 // tham tre thi hao, so tay ghi cho nao duoc gi
 moi(8);S.lu.dat[2]={moi:'tap',ngay:4,bat:[{k:'cua',ra:12},{k:'oc',ra:20}]};const luu=JSON.stringify(S);S.h=10.4;let r=keoLu(S,2);ok(r.bat.length==2&&!r.mat&&S.trai.lu.sotay[2].cua==1&&S.lu.gio.length==2,'tham som ma hao');S=JSON.parse(luu);S.h=15;xemLu(2);ok(/1 mớ ốc/.test(chu())&&/1 con đã sổng/.test(chu())&&S.trai.lu.sotay[2].cua==0,'tham tre: '+chu());nut('Sổ tay').click();ok($('dextra').querySelectorAll('tr').length==7&&/Cọc 3 lần cuối nước kém, nắng đẹp, mồi cá tạp: 1 mớ ốc/.test(chu()),'so tay '+chu());close();
 moi(15);datLu(S,0,'cam');night(S);night(S);ok(S.lu.dat[0].bat.length==0,'bo qua ngay ma con do');bed();nut('Sổ tay').click();ok(/Chưa ghi gì/.test(chu()),'so tay trong');close();
 return loi}'''
BUOC=[MUC1,MUC2]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=os.environ.get('CHROME') or None,args=['--no-sandbox']);q=b.new_page();q.on('pageerror',lambda e:errs.append(str(e)));q.goto(PAGE,wait_until='domcontentloaded')
    for m in BUOC:q.evaluate(CHUNG);errs+=q.evaluate(m)
    b.close()
print('Loi:',errs or 'khong co');raise SystemExit(1 if errs else 0)

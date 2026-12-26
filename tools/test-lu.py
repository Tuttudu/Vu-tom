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
BUOC=[MUC1]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=os.environ.get('CHROME') or None,args=['--no-sandbox']);q=b.new_page();q.on('pageerror',lambda e:errs.append(str(e)));q.goto(PAGE,wait_until='domcontentloaded')
    for m in BUOC:q.evaluate(CHUNG);errs+=q.evaluate(m)
    b.close()
print('Loi:',errs or 'khong co');raise SystemExit(1 if errs else 0)

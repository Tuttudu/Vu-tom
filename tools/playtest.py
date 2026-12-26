import json,os
from pathlib import Path
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parent.parent
SHOTS=ROOT/'tools'/'shots'
SHOTS.mkdir(exist_ok=True)
PAGE=(ROOT/'index.html').as_uri()
BOT='''([d,skill,N])=>{const V=VT,out=[];for(let k=0;k<N;k++){const S=V.newGame(d);S.w0=1.5;let bias=1,end=null;
for(;;){ // skill 0: chi cho an, ngu; 1: kha
 const step=()=>{S.h=Math.floor(S.h)+1;V.hour(S,S.h)};
 const fd=()=>{V.feed(S,Math.max(1,V.advise(S)*bias));if(skill){const t=S.tray;if(t.left>.1)bias*=.88;else if(t.hungry)bias*=1.06;}};
 const buy=(c,k)=>{if(S.money-c<-220)return 0;S.money-=c;S.cost[k]+=c;return 1};
 const vs=()=>{if(buy(1.2,'xuly')){S.gas*=.6;S.sludge*=.76;S.algae=Math.max(12,S.algae-9);if(S.sick=='phan'&&++S.cure>1)S.sick=null}};
 while(S.h<7)step();fd();while(S.h<14)step();fd();
 if(skill){ if(S.day%4==0){S.estN=S.n;S.estW=S.w}
  if(S.gas>1.6||S.sick=='phan')vs(); if(S.sludge>30&&buy(1.8,'xuly')){S.sludge*=.52;S.gas*=.82}
  if(S.algae>75&&!S.neighbor&&buy(1.5,'xuly')){S.algae*=.75;S.gas*=.7;S.did.water=1}
  if(S.phb<7.5&&buy(.4,'xuly'))S.phb+=.35;
  while(S.h<18)step(); S.on=1; while(S.on<S.fans&&V.forecast(S)<4.2)S.on++;
  while(V.forecast(S)<3.7&&S.fans<6&&buy(12,'maymoc')){S.fans++;S.on++}
  if(S.outage&&!S.gen&&V.forecast(S)<3&&buy(14,'maymoc'))S.gen=1;
  if(S.sick=='dom'){V.sell(S,1);end='dom';break}
  if(S.day>=30){V.sell(S,1);end='ok';break}
 }else{S.on=2;if(S.day>=30){V.sell(S,1);end='ok';break}}
 V.night(S); if(S.n<S.n0*.03){end='sap';break}
}
out.push([end,S.day,Math.round(V.profit(S)),+(S.w).toFixed(1),+(S.kg/Math.max(1,S.sold)).toFixed(2),S.fans,+Math.min(S.money).toFixed(0)])}
const P=out.map(o=>o[2]).sort((a,b)=>a-b),c={};out.forEach(o=>c[o[0]]=(c[o[0]]||0)+1);
return {d,skill,med:P[N>>1],p10:P[N/10|0],p90:P[N*.9|0],c,ex:out.slice(0,3)}}'''
# nhip thoi gian: goi thang tick() nen khong phai cho dong ho that
NHIP='''async()=>{const loi=[],ok=(c,t)=>{if(!c)loi.push('nhip: '+t)},giay=n=>{for(let i=0;i<n*50;i++)tick(.02)},doi=t=>new Promise(r=>setTimeout(r,t)),
 chu=()=>$('dlg').hidden?'':document.querySelector('#dhead h2').textContent,moi=(day,h)=>{if(open)close();S=newGame(120);S.w0=1.5;S.day=day;S.h=h;me.x=190;me.y=230;sel=0;birds.length=0;$('title').hidden=true;$('fls').innerHTML='';hud()},
 phim=c=>dispatchEvent(new KeyboardEvent('keydown',{code:c,key:c}));
 moi(1,6);giay(5);ok(S.h==6,'ngay dau dong ho phai doi cu sang');bed();ok($('dopts').children[0].disabled&&$('dopts').children[1].disabled,'ngay dau chua cho an ma ngu duoc');close();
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
 return{loi,hao}}'''
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=os.environ.get('CHROME') or None,args=['--no-sandbox'])
    pg=b.new_page(viewport={'width':1280,'height':720});errs=[]
    pg.on('pageerror',lambda e:errs.append(str(e)));pg.on('console',lambda m:m.type=='error' and errs.append(m.text))
    pg.goto(PAGE,wait_until='domcontentloaded');pg.wait_for_timeout(1500)
    pg.screenshot(path=str(SHOTS/'1.png'))
    for d in (60,120,200,300):
        for s in (0,1): print(json.dumps(pg.evaluate(BOT,[d,s,200])))
    pg.click('#new');pg.wait_for_timeout(200);pg.keyboard.press('ArrowDown');pg.keyboard.press('Enter');pg.wait_for_timeout(200)
    pg.keyboard.press('Enter')
    pg.keyboard.down('KeyD');pg.wait_for_timeout(900);pg.keyboard.up('KeyD');pg.wait_for_timeout(200)
    pg.screenshot(path=str(SHOTS/'2.png'))
    print(pg.evaluate('[VT.me2.x,VT.me2.y,document.getElementById("tip").textContent]'))
    pg.keyboard.press('KeyE');pg.wait_for_timeout(200);pg.screenshot(path=str(SHOTS/'3.png'))
    pg.keyboard.press('KeyE');pg.wait_for_timeout(300)
    # duong di toi moi diem
    pg.evaluate('()=>{const S=VT.S;S.h=20;S.day=22;S.w=17;S.estW=17;S.wx[21]="mua";S.fans=4;S.on=3;S.o=5;VT.me2.x=488;VT.me2.y=140}');pg.wait_for_timeout(600)
    pg.screenshot(path=str(SHOTS/'4.png'))
    pg.keyboard.press('KeyE');pg.wait_for_timeout(200);pg.screenshot(path=str(SHOTS/'5.png'));pg.keyboard.press('ArrowUp');pg.keyboard.press('Enter')
    for n,x,y in (('house',108,142),('trader',158,424),('board',206,134),('pump',592,276),('cab',182,186),('tray',258,268)):
        pg.evaluate(f'()=>{{VT.S.h=15;VT.me2.x={x};VT.me2.y={y}}}');pg.wait_for_timeout(250);print(n,pg.inner_text('#tip'),pg.evaluate('[VT.me2.x,VT.me2.y]'))
        pg.keyboard.press('KeyE');pg.wait_for_timeout(150);print('  ',pg.inner_text('#dtext')[:150].replace('\n',' | '))
        if n=='trader':pg.screenshot(path=str(SHOTS/'6.png'))
        if pg.is_visible('#dlg'):pg.keyboard.press('ArrowUp');pg.keyboard.press('Enter');pg.wait_for_timeout(100)
    # ngu, roi thu
    pg.evaluate('()=>{VT.me2.x=108;VT.me2.y=142}');pg.wait_for_timeout(200);pg.keyboard.press('KeyE');pg.wait_for_timeout(100);pg.click('#dopts button:first-child');pg.wait_for_timeout(900);print(pg.inner_text('#dtext'));pg.keyboard.press('Enter')
    pg.evaluate('()=>{VT.me2.x=158;VT.me2.y=424}');pg.wait_for_timeout(200);pg.keyboard.press('KeyE');pg.click('#dopts button:nth-child(2)');pg.click('#dopts button:first-child');pg.wait_for_timeout(900);pg.screenshot(path=str(SHOTS/'7.png'))
    c=b.new_context(viewport={'width':390,'height':780},has_touch=True,is_mobile=True,device_scale_factor=2);m=c.new_page();m.on('pageerror',lambda e:errs.append(str(e)))
    m.goto(PAGE,wait_until='domcontentloaded');m.wait_for_timeout(600);m.tap('#new');m.tap('#dopts button');m.wait_for_timeout(100);m.tap('#dopts button');m.wait_for_timeout(500);m.evaluate('()=>{VT.me2.x=190;VT.me2.y=230}');m.wait_for_timeout(300);m.screenshot(path=str(SHOTS/'8.png'))
    k=b.new_page(viewport={'width':1280,'height':720});k.on('pageerror',lambda e:errs.append(str(e)));k.goto(PAGE,wait_until='domcontentloaded');k.wait_for_timeout(300)
    r=k.evaluate(NHIP);errs+=r['loi'];print('Nhip thoi gian:','LOI' if r['loi'] else 'dat','| hai con co an tu 8 toi 16 gio, % dan tom:',r['hao'])
    k.evaluate("()=>{if(open)close();datNhip('vua');S.h=16;S.fed=[1,1];S.tray=null;S.wx[2]='nang';hud()}");k.wait_for_timeout(400);k.screenshot(path=str(SHOTS/'9.png'))
    k.keyboard.press('KeyP');k.wait_for_timeout(150);k.screenshot(path=str(SHOTS/'10.png'))
    print('Loi JavaScript:',errs or 'khong co')
    raise SystemExit(1 if errs else 0)

# Kiem tra am thanh: test-am.py [luat|anh|lau [phut]]. Khong tham so: luat va anh. 'lau' choi lien tuc (mac dinh 10 phut), do bo nho va khung hinh.
import os,re,sys
from pathlib import Path
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parent.parent;SHOTS=ROOT/'tools'/'shots';SHOTS.mkdir(exist_ok=True);PAGE=(ROOT/'index.html').as_uri()
PHAN=sys.argv[1] if len(sys.argv)>1 else '';errs=[]
# dem AudioContext va nguon am dang song; khong doi gi trong game
DEM='''()=>{window.soCtx=0;window.dangKeu=0;const C=window.AudioContext;window.AudioContext=class extends C{constructor(...a){super(...a);soCtx++;window.ctxs=(window.ctxs||[]).concat(this)}};
 const P=AudioScheduledSourceNode.prototype,s=P.start;P.start=function(...a){dangKeu++;this.addEventListener('ended',()=>dangKeu--);return s.apply(this,a)}}'''
# ghi moi lan goi vao am
GHI='''()=>{window.so=[];for(const k of['nhac','nen','keu','mucNhac','mucKeu','mucNen']){const f=am[k];am[k]=(...a)=>{so.push([k,...a]);return f(...a)}}}'''
MOI='''window.moi=(h=9,wx='nang')=>{if(open)close();S=newGame(120);S.w0=S.w=S.estW=9;Object.assign(S,moiUoc(9));S.day=12;S.h=h;S.wx.fill(wx);S.on=0;S.fed=[1,1];S.did.chuong=S.did.bao0=S.did.bao1=1;S.viec.lich=[];S.viec.moi=[];S.trai.net=1;S.o=6;birds.length=0;me.x=140;me.y=390;sel=0;hens.forEach(k=>{k.x=k.tx=k.hx=20;k.y=k.ty=k.hy=100});$('title').hidden=true;hud()};
window.nen=()=>Object.keys(nenAm).filter(k=>nenAm[k]).join();window.cho=t=>new Promise(r=>setTimeout(r,t));
window.nghe=async(f,t=60)=>{await cho(60);so.length=0;await f();await cho(t);return so.filter(x=>x[0]=='keu').map(x=>x[1]).join()};'''
LUAT=r'''async()=>{const loi=[],ok=(c,t)=>{if(!c)loi.push('am: '+t)},la=(a,b,t)=>ok(a===b,`${t}: ra "${a}", phai la "${b}"`);
 const bam=t=>[...$('dopts').children].find(b=>b.textContent.startsWith(t)).click();
 // nhac: qua tung moc, moi moc goi dung mot lan
 moi(6);await cho(80);so.length=0;for(const h of[8,16.45,16.5,18.9,19,23.5]){S.h=h;await cho(150)}la(so.filter(x=>x[0]=='nhac').map(x=>x[1]).join(),'chieu,dem','nhac theo gio');la(am.dangNhac(),'dem','bai 23:30');
 S.h=16.4;await cho(60);so.length=0;S.fed=[1,1];for(let i=0;i<60;i++)tick(.02);await cho(60);la(so.filter(x=>x[0]=='nhac').map(x=>x[1]).join(),'chieu','dong ho tu qua 16:30');
 // tieng nen theo troi va gio
 for(const[wx,h,k]of[['nang',6,'chim'],['nong',9.9,'chim'],['may',10,''],['nang',18.9,''],['nang',19,'de'],['mua',7,'mua'],['mua',20,'mua'],['bao',7,'muaLon'],['bao',20,'muaLon'],['may',22,'de']]){moi(h,wx);await cho(60);la(nen(),k,`nen ${wx} ${h} gio`)}
 // quat: gan thi bat, trong vung giua giu nguyen, xa thi tat; cup dien khong may phat thi tat
 {moi(12);S.on=1;const[qx,qy]=FANP[0],o=async d=>{me.x=qx;me.y=qy-d;dongBoAm();return nen()};
  la(await o(85),'','quat chua toi gan');la(await o(70),'quat','quat toi gan');so.length=0;for(let i=0;i<20;i++)await o(i%2?92:78);la(so.length,0,'quat chap chon');la(nen(),'quat','quat vung giua');la(await o(97),'','quat ra xa');
  await o(60);S.on=0;dongBoAm();la(nen(),'','tat quat o tu dien');S.on=1;S.outage=1;S.h=18.9;S.wx.fill('mua');dongBoAm();la(nen(),'mua,quat','chua toi gio cup');S.h=19;dongBoAm();la(nen(),'mua','cup dien');S.trai.gen=1;dongBoAm();la(nen(),'mua,quat','co may phat')}
 // hop thoai: con mot nua, dong thi tro lai, khong phat lai
 moi(9);await cho(80);so.length=0;say('Thu','',[['Thoi']]);await cho(60);la(JSON.stringify([mucAm.nhac,mucAm.nen,mucAm.keu]),'[0.35,0.3,0.8]','muc khi mo hop');close();await cho(60);la(JSON.stringify([mucAm.nhac,mucAm.nen]),'[0.7,0.6]','muc khi dong hop');la(so.filter(x=>x[0]=='nhac'||x[0]=='nen').length,0,'mo hop khong duoc phat lai');
 // tam dung va chuyen tab
 {const t=await nghe(tamDung,500);la(t,'moHop','tieng mo bang tam dung');la(ctxAm.state,'suspended','tam dung');la(nen(),'','tam dung phai tat may dat tieng nen');await cho(1600);so.length=0;const d=dangKeu;await cho(1000); /* thu vien tat han tieng nen sau 1,8 giay */ok(dangKeu<=d,'tam dung ma van dat them tieng');bam('Nhanh');await cho(50);la(ctxAm.state,'suspended','doi toc do van dung');bam('Vừa');la(await nghe(()=>bam('Chơi tiếp'),300),'dongHop','tieng choi tiep');la(ctxAm.state,'running','choi tiep');la(nen(),'chim','choi tiep co lai chim');la(so.filter(x=>x[0]=='nhac').length,0,'choi tiep khong phat lai nhac')}
 for(const tua of[0,1]){moi(20);if(tua){S=null;$('title').hidden=false}await cho(200);Object.defineProperty(document,'hidden',{value:true,configurable:true});document.dispatchEvent(new Event('visibilitychange'));await cho(150);la(ctxAm.state,'suspended','sang tab khac');delete document.hidden;document.dispatchEvent(new Event('visibilitychange'));await cho(150);if(tua)la(ctxAm.state,'running','quay lai o man hinh tua');else{la(ctxAm.state,'suspended','quay lai con bang tam dung');bam('Chơi tiếp');await cho(150);la(ctxAm.state,'running','quay lai choi tiep')}}
 // man hinh tua va nghi vu
 moi(20,'mua');await cho(50);S=null;await cho(60);la(baiAm+nen(),'chieu','man hinh tua');moi(20,'mua');await cho(60);la(baiAm+nen(),'demmua','dem mua');
 la(await nghe(keoLuoi),'tien','can tom');la(baiAm+nen(),'chieu','nghi vu');la(mucAm.nhac,.7,'nghi vu nhac du lon');
 la(await nghe(()=>{S.cost.giong=9999;$('dopts').children[0].click()}),'thuaVu','vu lo');la(baiAm+nen(),'chieu','tong ket');moi(9);keoLuoi();S.income=9999;la(await nghe(()=>$('dopts').children[0].click()),'trungVu','vu loi');
 moi(9);S.income=9999;la(await nghe(()=>finish(1)),'thuaVu','sap ao');
 // hieu ung: moi viec mot tieng
 const viec=async(ten,phai,f,t)=>la(await nghe(f,t),phai,ten);
 moi();await viec('mo hop','moHop',news);await viec('sang hop khac','bam',()=>bam('Việc nhờ'));await viec('dong hop','dongHop',()=>bam('Xong'));
 await viec('doi do','doiDo',()=>$('hot').children[2].click());await viec('chon lai do cu','',()=>doiDo(2));
 me.x=190;me.y=215;sel=1;await viec('tat voi','tatNuoc',act);sel=2;await viec('vi sinh','tatNuoc',act);sel=3;await viec('oxy vien','tatNuoc',act);sel=4;await viec('quang chai','quangChai',act);await viec('chai lan hai','bam',act);await cho(900);if(open)close();
 S.fed=[0,0];S.raiQua=[20,20];sel=0;await viec('mo hop cho an','moHop',act);await viec('chinh kg','bam',()=>$('kgp').click());await viec('rai cam','raiCam',()=>bam('Rải'));S.fed=[0,0];S.o=7;S.on=2;await viec('rai nhanh','raiCam',raiNhanh);if(open)close();S.on=0;S.tray=null;
 await viec('mua do','tien',()=>{shopUI();bam('Vôi')});bam('Đi ra');await viec('thay nuoc','tien',()=>{pumpUI();bam('Thay 25%')});S.w=S.estW=16;await viec('thu tia','tien',()=>{trader();bam('Thu tỉa')});
 // lu
 me.x=COC[1][0]-18;me.y=COC[1][1];cocUI(1);await viec('chon moi','bam',()=>bam('Mồi cám'));await viec('dat lu','tatNuoc',()=>{for(let i=0;i<90&&lam;i++)tickLam(.02)});
 S.lu.dat[1]={moi:'cam',ngay:9,dem:2,bat:[],hiem:'xu',hong:'',mat:0};await viec('keo lu','keoLu',()=>cocUI(1));await viec('mon hiem','monHiem',()=>{for(let i=0;i<90&&lam;i++)tickLam(.02)});close();
 // viec nho
 {S.viec.moi=[];const v=nhoViec(S,'cam');loiNhoUI(v);await viec('nhan viec','bam',()=>$('dopts').children[0].click());v.vac=1;ok(!ketViec(S,v),'viec cam chua giao duoc: '+ketViec(S,v));await viec('giao viec','xongViec',()=>giaoUI(v));close()}
 // buoc chan: hai buoc moi vong 4 khung hinh, dung mat dat
 for(const[x,y,p,k]of[[110,300,'ArrowDown','buocCo'],[225,268,'ArrowRight','buocGo']]){moi();me.x=x;me.y=y;me.f=chanCu=0;henGa=99;const t=await nghe(()=>{keys[p]=1;for(let i=0;i<30;i++){tick(1/48);phatKeu()}keys[p]=0;tick(.001)});ok(new RegExp(`^(${k},?){2,3}$`).test(t),'buoc chan '+k+': '+t)}
 // bao nguy: moi loai mot lan moi gio trong game; hai loai cung luc chi keu mot tieng
 {moi(12);S.o=2;S.sludge=0;let n=0;const cu=keu,h=hour;hour=()=>{};keu=k=>{if(k=='canhBao')n++};delete keuNguy.oxy;delete keuNguy.gas;while(S.h<14.9)tick(.02);la(n,3,'bao oxy trong gan 3 gio');S.gas=5;tick(.02);la(n,4,'bao khi doc');S.gas=0;S.o=6;keu=cu;la(await nghe(()=>{delete keuNguy.oxy;delete keuNguy.gas;S.gas=5;S.o=2;tick(.001)}),'canhBao','hai loai cung luc');hour=h;S.o=6;S.gas=0}
 await viec('toi cu chieu','goiCu',()=>{moi(13.99);S.fed=[1,0];S.did={};for(let i=0;i<20;i++)tick(.02)});
 moi(9);await viec('co bay','coBay',()=>{birds.push({x:me.x+20,y:me.y,fly:0,t:0});tick(.02)});await viec('ga gan','gaCucTac',()=>{hens[0].x=hens[0].tx=hens[0].hx=me.x+20;hens[0].y=hens[0].ty=hens[0].hy=me.y;henGa=0;for(let i=0;i<50;i++)tick(.02)});
 moi(20);S.fed=[1,1];la(await nghe(doSleep,700),'gaGay','ngu toi 6 gio');close();
 la(soCtx,1,'so AudioContext');return loi}'''
def mo(b,**o):
    c=b.new_context(**(o or dict(viewport={'width':1280,'height':720})));c.set_default_timeout(5000);q=c.new_page();q.on('pageerror',lambda e:errs.append(str(e)));q.on('console',lambda m:m.type=='error' and errs.append(m.text));return q
def ok(c,t):c or errs.append('am: '+t)
def luat(b):
    q=mo(b);q.add_init_script('('+DEM+')()');q.goto(PAGE);q.wait_for_timeout(300);ok(q.evaluate('soCtx')==0,'co AudioContext truoc khi bam')
    q.keyboard.press('Shift');q.click('#new');q.wait_for_timeout(300);ok(q.evaluate('[soCtx,ctxAm.state,am.dangNhac()].join()')=='1,running,chieu','bam lan dau: '+q.evaluate('[soCtx,ctxAm?.state,am?.dangNhac()].join()'))
    q.click('#dopts button');q.click('#dopts button');q.wait_for_timeout(200);ok(q.evaluate('am.dangNhac()')=='sang','vo vu phai la bai sang');q.evaluate('('+GHI+')()');q.evaluate('()=>{'+MOI+'}');errs.extend(q.evaluate(LUAT))
    ten=set(re.findall(r"keu\('(\w+)'\)",'\n'.join(f.read_text() for f in (ROOT/'js').glob('*.js') if f.name!='am-thanh.js')))|{'buocGo','buocCo','trungVu','thuaVu','bam','dongHop'};co=set(q.evaluate('Object.keys(am.KEU)'));ok(ten==co,f'ten tieng lech: thieu {co-ten}, du {ten-co}')
    # thanh am luong va nut loa, bam that; tai lai trang van nho
    q.evaluate("()=>{moi(9);tamDung()}");k=lambda s:q.evaluate("()=>JSON.stringify([caiAm.nhac,caiAm.keu,caiAm.nen,caiAm.tat])");ok(k(0)=='[0.7,0.8,0.6,0]','mac dinh '+k(0))
    q.locator('#cam input').nth(0).fill('35');q.locator('#cam input').nth(2).focus();q.keyboard.press('ArrowLeft');q.keyboard.press('ArrowLeft');r=q.locator('#cam input').nth(1).bounding_box();q.mouse.click(r['x']+2,r['y']+r['height']/2);ok(k(0)=='[0.35,0,0.5,0]','keo thanh '+k(0))
    q.evaluate("()=>$('dopts').children[0].click()");q.wait_for_timeout(150);ok(q.evaluate('[mucAm.nhac,mucAm.keu,mucAm.nen].join()')=='0.35,0,0.5','muc moi khong toi am');q.click('#snd');q.wait_for_timeout(500);ok(q.evaluate("[caiAm.tat,ctxAm.state,$('snd').textContent].join()")=='1,suspended,Âm: tắt','nut loa')
    q.reload();q.wait_for_timeout(300);ok(k(0)=='[0.35,0,0.5,1]','tai lai khong nho '+k(0));ok(q.evaluate("$('snd').textContent")=='Âm: tắt','nut loa sau khi tai lai');q.click('#new');q.wait_for_timeout(200);ok(q.evaluate('soCtx')==0,'dang tat tieng ma van mo AudioContext')
    q.click('#dopts button:nth-child(2)')
    q.click('#dopts button');q.click('#dopts button');q.keyboard.press('KeyP');q.click('#tatam');q.wait_for_timeout(100);ok(k(0)=='[0.35,0,0.5,0]'and q.evaluate('soCtx')==1,'mo lai am thanh trong bang');q.keyboard.press('KeyP');q.wait_for_timeout(200);ok(q.evaluate('ctxAm.state')=='running','mo lai ma khong keu')
    # ban cai dat hong va may khong co Web Audio
    for js,ten in (("localStorage.setItem('vutom1_am','{hong')",'cai dat hong'),("localStorage.setItem('vutom1_am','{\"nhac\":9,\"keu\":\"x\"}')",'cai dat sai kieu'),("delete window.AudioContext;delete window.webkitAudioContext",'khong co Web Audio'),("window.AudioContext=class{constructor(){throw new Error('x')}}",'AudioContext bao loi')):
        n=len(errs);x=mo(b);x.add_init_script(js);x.goto(PAGE);x.click('#new');x.click('#dopts button');x.click('#dopts button');x.keyboard.down('KeyD');x.wait_for_timeout(300);x.keyboard.up('KeyD');x.keyboard.press('KeyP');x.locator('#cam input').first.fill('50');x.click('#tatam');x.click('#tatam');x.keyboard.press('KeyP');x.click('#snd')
        ok(x.evaluate('S&&me.x>140&&!open'),ten+': khong choi duoc');ok(len(errs)==n,ten+' gay loi')
        if ten=='cai dat sai kieu':ok(x.evaluate('caiAm.keu')==.8,'cai dat sai kieu')
    # cham man hinh that
    t=mo(b,viewport={'width':360,'height':740},has_touch=True,is_mobile=True);t.goto(PAGE);t.tap('#new');t.wait_for_timeout(300);ok(t.evaluate('ctxAm?.state')=='running','cham man hinh khong mo duoc tieng')
def anh(b):
    for ten,o in (('mt',dict(viewport={'width':1280,'height':720},device_scale_factor=2)),('dt',dict(viewport={'width':360,'height':740},has_touch=True,is_mobile=True,device_scale_factor=2)),('ngang',dict(viewport={'width':740,'height':360},has_touch=True,is_mobile=True,device_scale_factor=2))):
        q=mo(b,**o);q.goto(PAGE);q.evaluate('()=>{'+MOI+'moi(9);me.x=190;me.y=230;tamDung()}');q.wait_for_timeout(400)
        ok(not q.evaluate("[...$('dlg').querySelectorAll('*')].some(e=>{const r=e.getBoundingClientRect();return r.width&&(r.right>innerWidth||r.left<0)})"),'bang tam dung tran ngang '+ten);d=q.evaluate("$('dlg').scrollHeight-$('dlg').clientHeight");print('bang tam dung',ten,'phai cuon them',d,'px');ok(d<2 or ten=='ngang','bang tam dung phai cuon '+ten)
        q.screenshot(path=str(SHOTS/f'am-{ten}.png'));q.evaluate("$('dlg').scrollTop=9999");q.click('#tatam');q.mouse.move(5,5);q.wait_for_timeout(100);q.screenshot(path=str(SHOTS/f'am-{ten}-tat.png'))
def lau(b,phut):
    q=mo(b);q.add_init_script('('+DEM+')()');q.goto(PAGE);q.click('#new');q.click('#dopts button');q.click('#dopts button');c=q.context.new_cdp_session(q);c.send('HeapProfiler.enable')
    # di quanh ao, cho an, mo dong hop, ngu; troi doi moi ngay de bat tat du loai tieng nen
    q.evaluate('''()=>{window.kh=[];let t0=0;const f=t=>{if(t0)kh.push(t-t0);t0=t;requestAnimationFrame(f)};requestAnimationFrame(f);datNhip('nhanh');S.trai.fans=4;S.on=3;S.trai.gen=1;let i=0,ngay=0;
     setInterval(()=>{if(busy||lam)return;if(S.trai.nghi||S.day>20||S.n<S.n0*.4){close();S=newGame(120);S.w0=1.5;S.trai.fans=4;S.on=3;S.trai.gen=1;hud()}if(open){if(i++%2)opts.at(-1).click();return}if(S.day!=ngay){ngay=S.day;S.wx[S.day-1]=['nang','mua','bao','nong'][ngay%4]}S.o=6;S.gas=0;S.sick=null;
      for(const k of['KeyA','KeyD','KeyW','KeyS'])keys[k]=0;keys[['KeyD','KeyS','KeyA','KeyW'][(i++/6|0)%4]]=1;const c=cuAn(S.h);if(c>=0&&!S.fed[c])raiCam(20);if(i%9==0)doiDo(i%5);if(i%25==0)news();if(S.h>21.5)doSleep()},400)}''')
    ds=[]
    for i in range(int(phut*2)+1):
        q.wait_for_timeout(2000 if i==0 else 28000);q.evaluate('kh.length=0');q.wait_for_timeout(2000);kh=sorted(q.evaluate('kh'));c.send('HeapProfiler.collectGarbage');c.send('HeapProfiler.collectGarbage');h=c.send('Runtime.getHeapUsage');n=c.send('Memory.getDOMCounters')['nodes']
        d=(i/2,(h['usedSize'])/1e6,h.get('embedderHeapUsedSize',0)/1e6,q.evaluate('dangKeu'),n,kh[len(kh)//2],kh[int(len(kh)*.99)],q.evaluate("[S.day,baiAm,ctxAm.state].join(' ')"));ds.append(d);print('phut %4.1f | JS %5.2f MB | trinh duyet %5.2f MB | nguon am %3d | DOM %d | khung giua %.1f ms, 99%% %.1f ms | ngay %s'%d,flush=True)
    if len(ds)<9:return print('chay ngan qua, khong xet bo nho')
    a,z=ds[2:2+len(ds)//4],ds[-(len(ds)//4):];tb=lambda x,j:sum(r[j] for r in x)/len(x)
    for j,ten,them in ((1,'bo nho JS',1),(2,'bo nho trinh duyet',1),(3,'nguon am',40)):ok(tb(z,j)<tb(a,j)*1.15+them,f'{ten} tang: {tb(a,j):.2f} len {tb(z,j):.2f}')
    ok(q.evaluate('soCtx')==1,'nhieu AudioContext');ok(len({r[7].split()[0] for r in ds})>2,'may choi bi ket, khong qua ngay')
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=os.environ.get('CHROME') or None,args=['--no-sandbox'])
    if PHAN in('','luat'):luat(b)
    if PHAN in('','anh'):anh(b)
    if PHAN=='lau':lau(b,float(sys.argv[2]) if len(sys.argv)>2 else 10)
print('Loi:',errs or 'khong co');raise SystemExit(1 if errs else 0)

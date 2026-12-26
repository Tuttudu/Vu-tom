# Kiem tra choi nhieu vu: mo ban luu cu, tat han trinh duyet roi mo lai o tung buoc nghi vu, tien va do mang sang vu sau, anh chup.
import json,os,sys,tempfile,threading
from functools import partial
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from pathlib import Path
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parent.parent;SHOTS=ROOT/'tools'/'shots';SHOTS.mkdir(exist_ok=True)
# khong tham so: chay het. 'luu': ban luu va tien; 'anh': ti le benh va anh chup. Chay cung luc duoc
PHAN=sys.argv[1] if len(sys.argv)>1 else ''
PAGE=(ROOT/'index.html').as_uri();CU=ROOT/'tools'/'ban-luu-cu';errs=[]
def ok(c,t):
    if not c:errs.append(t)
gan=lambda a,b:abs(a-b)<1e-6
with sync_playwright() as p:
    kw=dict(executable_path=os.environ.get('CHROME') or None,args=['--no-sandbox'])
    ctx=pg=None
    if PHAN!='anh':
     with tempfile.TemporaryDirectory() as hs:
        def mo():
            """tat han trinh duyet roi mo lai cung ho so, bam Nuoi tiep"""
            global ctx,pg
            if ctx:ctx.close()
            ctx=p.chromium.launch_persistent_context(hs,**kw);pg=ctx.pages[0];pg.on('pageerror',lambda e:errs.append(str(e)));pg.goto(PAGE,wait_until='domcontentloaded')
            if pg.is_visible('#cont'):pg.click('#cont')
        tt=lambda:pg.evaluate('()=>JSON.parse(JSON.stringify(S))')
        bam=lambda t:pg.locator('#dopts button',has_text=t).first.click()
        tua=lambda:pg.inner_text('#dhead h2')
        def mo_lai(ten,tieu):
            """mo lai phai ra dung man, trang thai y nguyen; mo hai lan cho chac"""
            a,chu=tt(),pg.inner_text('#dlg')
            for _ in(1,2):
                mo();b=tt();ok(a==b,f'{ten}: mo lai thi trang thai doi');ok(tua()==tieu and pg.inner_text('#dlg')==chu,f'{ten}: mo lai ra man "{tua()}"')
            return b
        # ban luu cu that, chep tu cac doi truoc
        for v in('v1','v2'):
            cu=json.loads((CU/f'{v}.json').read_text());mo();pg.evaluate('s=>localStorage.setItem(KEY,s)',json.dumps(cu));mo();s=tt();t=s['trai']
            ok(s['v']==3 and s['day']==cu['day'] and s['n']==cu['n'] and s['w']==cu['w'],f'{v}: sai phan vu')
            ok(all(t[k]==cu[k] for k in('money','fans','gen','net','item')) and t['soVu']==1 and t['su']==[] and t['nghi'] is None,f'{v}: sai phan trai')
            ok(s['dauTu']==t['dauTu']==cu['cost']['maymoc'] and 'maymoc' not in s['cost'] and gan(pg.evaluate('profit(S)'),-sum(x for k,x in cu['cost'].items() if k!='maymoc')),f'{v}: tien thiet bi chua tach khoi vu')
            ok(not any(k in s for k in('money','fans','gen','net','item')),f'{v}: con sot truong cu')
            r=pg.evaluate("()=>{feed(S,advise(S));S.h=15;feed(S,advise(S));night(S);save();return[S.day,JSON.stringify(S)]}")
            ok(r[0]==cu['day']+1 and 'null,null' not in r[1] and pg.evaluate("Object.values(S).concat(Object.values(S.trai)).every(v=>typeof v!='number'||isFinite(v))"),f'{v}: choi tiep ra so hong')
        # nguoi choi v2 da mua quat va luoi: choi tiep toi het vu. Dung ban nay di qua ca chuoi nghi vu
        pg.evaluate("()=>{S.day=30;S.w=S.estW=20;S.n=80000;S.estN=80000;S.sick=null;S.neighbor=0;save()}")
        pg.evaluate("()=>{S.day=31;save()}");mo();mo_lai('het lich','Hết vụ')
        m0=tt()['trai']['money'];bam('Thu tôm');s=mo_lai('len can','Lên cân')
        ok(gan(s['trai']['money'],m0+s['trai']['nghi']['can']['v']) and s['n']==0,'len can: sai tien ban')
        bam('Xem tổng kết');s=mo_lai('ket qua',tua());m1=s['trai']['money'];ok(gan(m1,m0+s['income']),'ket qua: tien doi');ok(len(s['trai']['su'])==1,'ket qua: lich su sai so vu')
        l1=pg.evaluate('profit(S)');ok('Đầu tư thiết bị' in pg.inner_text('.hai') and '17 triệu' in pg.inner_text('.hai'),'ket qua: thieu so dau tu')
        bam('Qua phần nghỉ vụ');s=mo_lai('cai tao','Nghỉ vụ');ok(s['trai']['money']==m1,'cai tao: chua chon ma da tru tien');ok('đáy đã dơ gấp' in pg.inner_text('#dextra') and 'đốm trắng' in pg.inner_text('#dextra'),'cai tao: khong noi ro hau qua')
        gd,ky,so=pg.evaluate('[GIA_DINH,CAI_TAO.ky.gia,CAI_TAO.so.gia]')
        bam('Làm sơ sài');s=mo_lai('so nghi vu','Sổ nghỉ vụ');m2=m1-gd-so;ok(gan(s['trai']['money'],m2),'so: tru sai chi phi')
        bam('Ghé cô Ba');bam('Vi sinh');bam('Dàn quạt');s=mo_lai('co Ba','Cô Ba đại lý');t0=s['trai'];ok(gan(t0['money'],m2-1.2-12),'co Ba: sai tien')
        bam('Xong, về sổ');mo_lai('so sau khi mua','Sổ nghỉ vụ');bam('Chọn mật độ');s=mo_lai('mat do','Thả bao nhiêu tôm?');ok(s['trai']['money']==t0['money'],'mat do: tien doi')
        bam('120 con/m²');s=tt();t=s['trai'];giong=pg.evaluate('tienGiong(120)')
        ok(gan(t['money'],t0['money']-giong),'vu 2: sai tien mang sang');ok(all(t[k]==t0[k] for k in('fans','gen','net','item')) and t['fans']==4 and t['net']==1,'vu 2: sai thiet bi, vat tu')
        ok(t['soVu']==2 and t['nghi'] is None and s['day']==1 and s['n']==120000 and not s['over'] and s['sick'] is None and s['income']==0,'vu 2: vu khong moi')
        ok(gan(s['cost']['xuly'],1.2),'vu 2: vat tu mua luc nghi khong tinh vao vu');ok(s['dauTu']==12 and t['dauTu']==17+12 and gan(pg.evaluate('profit(S)'),-1.2-giong),'vu 2: thiet bi phai la dau tu cua trai, khong vao loi lo')
        ok(t['su'][0]['dauTu']==17 and gan(t['su'][0]['loi'],l1),'vu 1: lich su sai loi lo hoac dau tu')
        ok(s['caiTao']=='so' and s['sludge']==18,'vu 2: so sai ma day khong do hon');a=tt();mo();ok(tt()==a and not pg.is_visible('#dlg'),'vu 2: mo lai khong ve ao')
        # vu 2 sap ao: van qua nghi vu, bang so sanh co vu 1
        pg.evaluate('finish(1)');mo_lai('sap ao','Sập ao');x=pg.inner_text('#dextra');ok('Vụ trước' in x and 'Tốt nhất' in x and 'sập ao' in x,'thieu bang so sanh')
        bam('Qua phần nghỉ vụ');bam('Cải tạo kỹ');bam('Chọn mật độ');bam('60 con/m²');s=tt();ok(s['trai']['soVu']==3 and len(s['trai']['su'])==2 and s['sludge']==5,'vu 3: cai tao ky phai nhu ao moi')
        # bam lien hai lan cung khong tru hai lan; mo trai moi phai hoi lai
        pg.evaluate("()=>{close();finish(1);toiBuoc('caitao')();const b=$('dopts').children[0];b.click();b.click()}");s=tt();ok(gan(s['trai']['money'],s['trai']['nghi']['dau']-gd-ky),'bam hai lan tru tien hai lan')
        # no qua han muc: khong ket cung, khong mua them duoc
        pg.evaluate("()=>{S.trai.money=-219;toiBuoc('matdo')()}");ok(pg.locator('#dopts button:disabled').count()==4 and 'Mở trại mới' in pg.inner_text('#dopts'),'het han muc: phai con loi ra')
        a=tt();mo();ctx.close();ctx=None
        ctx=p.chromium.launch_persistent_context(hs,**kw);pg=ctx.pages[0];pg.goto(PAGE,wait_until='domcontentloaded');pg.click('#new');ok(tua()=='Mở trại mới?','mo trai moi khong hoi lai');bam('Thôi');pg.click('#cont');ok(tt()==a,'bam Thoi ma mat trai')
        ctx.close()
    if PHAN=='luu':print('Loi:',errs or 'khong co');raise SystemExit(1 if errs else 0)
    # so sai de benh hon that: cung hat giong
    b=p.chromium.launch(**kw)
    # che do thu: chi hien tren localhost, hai nut ra dung kieu ao
    class Im(SimpleHTTPRequestHandler):
        def log_message(self,*a):pass
    mc=ThreadingHTTPServer(('0.0.0.0',0),partial(Im,directory=str(ROOT)));threading.Thread(target=mc.serve_forever,daemon=True).start();cong=mc.server_address[1]
    for dc in(PAGE,f'http://127.0.0.2:{cong}/'):
        q=b.new_context().new_page();q.goto(dc,wait_until='domcontentloaded');q.evaluate("()=>{S=newGame(60);tamDung()}");ok(not q.locator('.thu').count() and 'Thử' not in q.inner_text('#dopts'),dc+': khong phai localhost ma hien nut thu')
    for tot,ten in((1,'tốt'),(0,'lỗ')):
        q=b.new_context(viewport={'width':360,'height':740}).new_page();q.on('pageerror',lambda e:errs.append(str(e)));q.goto(f'http://localhost:{cong}/',wait_until='domcontentloaded')
        q.screenshot(path=str(SHOTS/'thu-tua-dt.png'));q.click(f'.thu:has-text("{ten}")');kq=[]
        for i in range(8): # lan sau bam trong bang Tam dung, tien khong duoc cong don qua cac lan nhay
            if i:q.evaluate("()=>{S.trai.fans=2;S.trai.dauTu=S.dauTu=0;tamDung()}");q.locator('#dopts button',has_text=f'ao nuôi {ten}').click()
            s=q.evaluate('()=>S');loi=q.evaluate("()=>{const c=JSON.parse(JSON.stringify(S));sell(c,1);return profit(c)}");kq.append(round(loi))
            ok(s['day']==28 and s['h']<6.2 and not s['sick'] and (loi>20 if tot else loi<-10),f"thu ao {ten}: ngay {s['day']}, benh {s['sick']}, loi {loi:.0f}")
        print(f'Che do thu, ao nuoi {ten}: ban het duoc loi lo',kq)
        q.evaluate("()=>{S=newGame(120);tamDung()}");q.wait_for_timeout(100);q.screenshot(path=str(SHOTS/'thu-tam-dung-dt.png'));q.locator('#dopts button',has_text=f'ao nuôi {ten}').click()
        t=q.evaluate('()=>S.trai');ok(gan(t['money'],q.evaluate('VON+profit(S)-S.dauTu')),'thu: tien khong khop so');q.evaluate('keoLuoi()');q.click('#dopts button');ok(('Lời' if tot else 'Lỗ') in q.inner_text('.hai'),'thu: tong ket sai')
    mc.shutdown();q=b.new_page();q.on('pageerror',lambda e:errs.append(str(e)));q.goto(PAGE,wait_until='domcontentloaded')
    r=q.evaluate('''()=>['ky','so'].map(k=>{let c=0;for(let i=0;i<3000;i++){const s=newGame(120,moiTrai(),k);for(s.day=6;s.day<30&&s.sick!='dom';){s.health=90;s.n=1e5;s.neighbor=0;s.sick=null;s.h=23;night(s)}c+=s.sick=='dom'}return c/3000})''')
    print('Ty le vu dinh dom trang, cai tao ky / so sai:',r);ok(r[1]>r[0]+.08,'so sai khong de benh hon')
    # anh cac man nghi vu: vu loi, vu lo; may tinh va dien thoai 360
    VU='''([lai,vu])=>{if(open)close();$('title').hidden=true;S=newGame(120);S.w0=1.5;const t=S.trai;t.money=36;t.fans=4;S.dauTu=t.dauTu=24;
     if(vu>1){t.soVu=3;t.su=[{vu:1,d:60,ngay:30,size:47,kg:1050,loi:12.4,sap:0},{vu:2,d:120,ngay:28,size:44,kg:2010,loi:96.3,sap:0}]}
     S.day=29;S.w=S.estW=lai?23:9;S.n=lai?97000:52000;S.estN=S.n*1.04;Object.assign(S.cost,{an:lai?84:47,dien:34,xuly:lai?14:3,lai:lai?0:1.2});S.kg=lai?2700:1500;t.money-=Object.values(S.cost).reduce((a,b)=>a+b,0);birds.length=0;hud();lenCan(S);moBuoc()}'''
    BUOC=[('can',''),('ket-qua','finish()'),('cai-tao',"toiBuoc('caitao')()"),('so',"$('dopts').children[1].click()"),('co-ba',"toiBuoc('coba')();$('dopts').children[0].click()"),('mat-do',"toiBuoc('matdo')()")]
    for ten,o in(('mt',dict(viewport={'width':1280,'height':720},device_scale_factor=2)),('dt',dict(viewport={'width':360,'height':740},has_touch=True,is_mobile=True,device_scale_factor=2))):
        q=b.new_context(**o).new_page();q.on('pageerror',lambda e:errs.append(str(e)));q.goto(PAGE,wait_until='domcontentloaded');q.wait_for_timeout(200)
        for loai,ts in(('loi',[1,3]),('lo',[0,3]),('vu-dau',[1,1])):
            q.evaluate(VU,ts)
            for i,(n,js) in enumerate(BUOC):
                q.evaluate('()=>{'+js+'}');q.wait_for_timeout(120);q.screenshot(path=str(SHOTS/f'nghi-{loai}-{i+1}-{n}-{ten}.png'))
                if q.evaluate("[...$('dlg').querySelectorAll('*')].some(e=>{const r=e.getBoundingClientRect();return r.width&&(r.right>innerWidth||r.left<0)})||$('dlg').scrollWidth>$('dlg').clientWidth"):errs.append(f'{loai} {n} {ten}: tran ngang')
                h=q.evaluate("$('dlg').scrollHeight-$('dlg').clientHeight");
                if h>0:print(f'   {loai} {n} {ten}: phai cuon {h}px')
    b.close()
print('Loi:',errs or 'khong co');raise SystemExit(1 if errs else 0)

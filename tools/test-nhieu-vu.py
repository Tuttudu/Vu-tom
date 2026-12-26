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
# cho an nhanh, ly do thua, tu thanh tich: goi thang trong trang
NHANH=r'''async()=>{const loi=[],ok=(c,t)=>{if(!c)loi.push('nhanh: '+t)},phim=(k,c='KeyE')=>dispatchEvent(new KeyboardEvent(k,{code:c,key:'e'})),giay=n=>{for(let i=0;i<n*50;i++)tick(.02)};
 const moi=(o={},t={})=>{if(open)close();giu=0;S=newGame(120);S.w0=1.5;S.wx.fill('nang');S.day=8;S.h=8;S.on=2;S.raiQua=[30,41];S.sang={left:.02,hungry:false};Object.assign(S,o);Object.assign(S.trai,t);birds.length=0;me.x=190;me.y=215;sel=0;$('title').hidden=true;$('fls').innerHTML='';near=target();hud()};
 moi();phim('keydown');giay(.3);tip();ok($('tip').hidden,'nhan che mat vong tron');ok(giu>0&&!open,'dang giu phai chay vong');phim('keyup');ok(open&&$('kgv')&&!$('vi')&&!S.fed[0],'bam nhanh phai mo hop nhu cu');
 moi();phim('keydown');giay(.6);ok(!open&&S.fed[0]&&S.rai[0]==30&&S.lastKg==30,'giu du phai rai dung 30 kg');phim('keyup');ok(!open,'tha nut sau khi rai ma con mo hop');phim('keydown');phim('keyup');ok(!open,'cho roi ma con mo hop');
 moi({h:15,fed:[1,0]});phim('keydown');giay(.6);phim('keyup');ok(S.rai[1]==41,'cu chieu phai theo cu chieu hom qua');night(S);ok(S.raiQua[1]==41&&S.raiQua[0]==0&&!S.rai[1],'qua dem khong nho so kg');
 moi();phim('keydown');giay(.2);me.x=360;me.y=440;giay(.5);phim('keyup');ok(!open&&!S.fed[0],'di khoi mep ao phai huy');
 moi();phim('keydown');giay(.2);dispatchEvent(new Event('blur'));giay(.6);ok(!S.fed[0]&&!open,'mat tieu diem phai huy');
 for(const[ten,o,re,t]of[['chua cho',{raiQua:[0,41]},/Hôm qua không cho ăn cữ sáng/],['ngay dau',{day:1,raiQua:[0,0]},/Ngày đầu tiên/],['sang du',{sang:{left:.3,hungry:false}},/còn dư/],['sang sach',{sang:{left:0,hungry:true}},/sạch trơn/],['oxy',{w:22,estW:22,algae:75,sludge:60,on:1,raiQua:[90,90]},/oxy đêm nay chỉ còn [\d,]+, dưới 3,5/],['benh',{sick:'phan'},/đang bệnh/],['het tien',{},/hạn mức nợ/,{money:-219.9}]]){moi(o,t);phim('keydown');giay(.6);phim('keyup');ok(open&&$('vi')&&re.test($('vi').textContent)&&!S.fed[0],ten+': khong mo hop hoac thieu ly do: '+($('vi')?.textContent||''))}
 moi();S.wx.fill('bao');phim('keydown');giay(.6);ok(open&&/mưa lớn/.test($('vi').textContent),'mua lon');
 moi();sel=2;near=target();S.trai.item.vs=2;phim('keydown');ok(S.trai.item.vs==1&&!giu,'do khac phai lam lien');
 // ly do thua
 const thua=(o,vi,lost)=>{moi({day:30,n:9e4,w:19,estW:19,cost:{giong:14,an:200,dien:40,xuly:5,lai:0},kg:1500,...o});if(lost)S.n=100;else sell(S,1);chotVu(S,lost);const v=S.trai.su.at(-1);ok(v.loi<0&&v.vi==vi,'ly do '+vi+' ra '+v.vi);S.trai.nghi.buoc='ketqua';moBuoc();ok($('dextra').querySelector('.lydo')&&$('dextra').textContent.includes(LY_THUA[vi][1]),'tong ket thieu goi y '+vi)};
 thua({chet:{oxy:5e4}},'oxy');thua({chet:{gas:9e4}},'gas',1);thua({chet:{yeu:6e4},suc:{ph:30,oxy:5}},'ph',1);thua({sick:'dom',day:12,w:6,chet:{dom:1e4},cost:{giong:14,an:90,dien:20,xuly:0,lai:0}},'dom');thua({hut:{bo:9,oxy:1}},'doi');thua({hut:{thieu:9}},'thieu');thua({day:14,w:7},'som');thua({kg:7000},'du');thua({chet:{co:5e4}},'co');thua({cost:{giong:14,an:250,dien:100,xuly:5,lai:0}},'phi');
 moi({day:30,n:9e4,w:25,estW:25});sell(S,1);chotVu(S);ok(S.trai.su[0].vi===null,'vu loi ma co ly do thua');
 // choi that: bo cu chieu ca vu thi ly do la doi an
 moi();S=newGame(120);S.w0=1.5;while(S.day<30&&S.n>S.n0*.03){S.h=8;feed(S,Math.max(1,advise(S)));S.on=2;S.phb=7.9;S.gas*=.6;S.sludge*=.7;S.sick=null;night(S)}S.sick=null;lenCan(S);chotVu(S);ok(S.trai.su[0].vi=='doi','choi mot cu ma ly do la '+S.trai.su[0].vi+JSON.stringify(S.hut));
 // tu thanh tich
 moi();bed();[...$('dopts').children].find(b=>/Tủ thành tích/.test(b.textContent)).click();ok(/trống/.test($('dlg').textContent),'tu trong');$('dopts').children[0].click();ok(/Nhà/.test($('dhead').textContent),'dong tu phai ve nha');
 moi();S.trai.su=[{vu:1,d:60,ngay:30,size:47,kg:1000,loi:12,sap:0},{vu:2,d:120,ngay:21,size:90,kg:800,loi:-40,sap:0},{vu:3,d:200,ngay:12,size:300,kg:0,loi:-60,sap:1}];tuThanhTich();ok($('dextra').querySelectorAll('tr').length==4&&/1 ★/.test($('dextra').textContent)&&/sập ao/.test($('dextra').textContent),'tu thieu vu');
 return loi}'''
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
        for v in('v1','v2','v3','v4','v5','v6'):
            cu=json.loads((CU/f'{v}.json').read_text());mo();pg.evaluate('s=>localStorage.setItem(KEY,s)',json.dumps(cu));mo();s=tt();t=s['trai'];moi=cu;cu={**cu,**cu['trai'],'cost':{**cu['cost'],'maymoc':0}} if v>='v3' else cu
            ok(s['v']==7 and (v=='v6' or s['lu']=={'dat':[0]*6,'gio':[],'tien':0} and s['trai']['lu']['so']==2 and s['trai']['chi']['lu']==0) and s['day']==cu['day'] and s['n']==cu['n'] and s['w']==cu['w'],f'{v}: sai phan vu')
            ok(gan(t['money'],cu['money']+(1 if v=='v6' else 0)) and all(t[k]==cu[k] for k in('fans','gen','net','item')) and t['soVu']==(2 if v>='v3' else 1) and len(t['su'])==t['soVu']-1 and t['nghi'] is None,f'{v}: sai phan trai')
            ok((v>='v3' or s['dauTu']==t['dauTu']==cu['cost']['maymoc']) and 'maymoc' not in s['cost'] and gan(pg.evaluate('profit(S)'),-sum(x for k,x in cu['cost'].items() if k!='maymoc')),f'{v}: tien thiet bi chua tach khoi vu')
            ok(not any(k in s for k in('money','fans','gen','net','item')),f'{v}: con sot truong cu')
            r=pg.evaluate("()=>{feed(S,advise(S));S.h=15;feed(S,advise(S));night(S);save();return[S.day,JSON.stringify(S)]}")
            ok(r[0]==cu['day']+1 and 'null,null' not in r[1] and pg.evaluate("Object.values(S).concat(Object.values(S.trai)).every(v=>typeof v!='number'||isFinite(v))"),f'{v}: choi tiep ra so hong')
            if v=='v4':ok(s['tray']['hungry'] is False and s['tray']['muc']==1 and s['tray']['yeu']==[] and s['sang']['hungry'] is False,'v4: sang an cu chua doi')
            ok(t['chi']['viec']==0 and s['viec']['moi']==[] and s['viec']['muon']==0 and all(d>s['day'] for d in s['viec']['lich']),v+': viec nho');ok(t['lu']['bo']=={} and t['lu']['rua']==[0]*6,v+': bo suu tap')
            if v=='v6':
                x=moi['lu']['dat'];ok(t['lu']['so']==3 and gan(t['dauTu'],moi['trai']['dauTu']-1) and [bool(y) for y in s['lu']['dat']]==[True]*3+[False]*3 and len(s['lu']['gio'])==len(moi['lu']['gio'])+sum(not c['nho'] for i in(3,4) for c in x[i]['bat']),'v6: hoan tien lu du sai');ok(t['lu']['sotay']==moi['trai']['lu']['sotay'] and t['lu']['cho']==moi['trai']['lu']['cho'],'v6: mat so tay')
            if v=='v3':
                ok(t['chi']['giaDinh']==18 and gan(t['chi']['caiTao'],3),f"v3: so chi sai {t['chi']}");n=json.loads((CU/'v3-nghi.json').read_text())['trai']
                ok(pg.evaluate('()=>{finish(1);return choiLai(S)}')==1,'v3: khong choi lai duoc');x=tt()['trai'];ok(gan(x['money'],n['money']+1.2) and x['soVu']==1 and len(x['su'])==1,'v3: choi lai vu 2 sai tien')
        # ban luu v3 dang o so nghi vu
        pg.evaluate('s=>localStorage.setItem(KEY,s)',(CU/'v3-nghi.json').read_text());a=json.loads((CU/'v3-nghi.json').read_text())['trai'];mo();s=tt()['trai'];ok(tua()=='Sổ nghỉ vụ' and s['money']==a['money'] and s['chi']['giaDinh']==18 and gan(s['chi']['caiTao'],3),'v3 dang nghi vu: mo sai')
        # lay lai ban v2 de di tiep
        pg.evaluate('s=>localStorage.setItem(KEY,s)',(CU/'v2.json').read_text());mo();ok(tt()['trai']['fans']==3,'v2: mo lai sai')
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
        # luc nghi vu khong cho mua sam lam het tien giong
        pg.evaluate("()=>{S.trai.fans=2;S.trai.money=-DEBT+VON_VU+3;toiBuoc('coba')()}");ok(pg.locator('#dopts button:disabled',has_text='Dàn quạt').count()==1 and pg.locator('#dopts button:disabled',has_text='Vi sinh').count()==0,'co Ba: khong chua tien giong');bam('Xong, về sổ');bam('Chọn mật độ');ok(pg.locator('#dopts button:disabled').count()==3 ,'sat han muc: phai con tha duoc vu thua')
        bam('60 con/m²');dau=tt()
        # vu lo nang: con 4 quat, may phat, luoi. Ban tung mon, dong mo giua chung, ban du thi thoi
        pg.evaluate("()=>{close();Object.assign(S.trai,{fans:4,gen:1,net:1});S.trai.money=-108.4;S.estN=S.n=100;S.w=5;finish(1)}");bam('Qua phần nghỉ vụ');mo_lai('no sau','Nợ sâu quá rồi');x=pg.inner_text('#dlg');ok('tối đa 22 triệu' in x and '100 triệu' in x and 'thấp hơn giá thị trường 10%' in x and 'Trả ao, xem tổng kết' in x and pg.locator('#dopts button:disabled').count()==0,'no sau: thieu lua chon hoac so tien');bam('Bán bớt');s=mo_lai('ban bot','Bán bớt thiết bị');m=s['trai']['money']
        ok(gan(pg.evaluate('laiNghi(S)'),-m*.05),'lai no sai');bam('Bán lưới');s=mo_lai('ban luoi','Bán bớt thiết bị');ok(gan(s['trai']['money'],m+2.5) and s['trai']['net']==0 and s['trai']['chi']['ban']==2.5,'ban luoi sai tien')
        n=0
        while pg.locator('#dopts button',has_text='Bán ').count() and n<9:n+=1;pg.locator('#dopts button',has_text='Bán ').first.click()
        s=mo_lai('ban du','Bán bớt thiết bị');ok(s['trai']['fans']>=2 and pg.evaluate('thieuNo(S)')==0,'ban bot: chua du');bam('Đi tiếp');ok(tua()=='Nghỉ vụ' and pg.locator('#dopts button:disabled',has_text='Cải tạo kỹ').count()==1,'ban xong: phai qua cai tao, lam ky bi khoa')
        m=tt()['trai']['money'];bam('Làm sơ sài');s=mo_lai('so co lai','Sổ nghỉ vụ')['trai'];g=s['nghi'];ok(gan(g['lai'],-m*.05) and gan(s['money'],m*1.05-18-3) and gan(s['money'],g['dau']+g['ban']-g['lai']-g['giaDinh']-g['tienCaiTao']),'so co lai: sai tien')
        bam('Chọn mật độ');bam('60 con/m²');dau=tt();v=dau['trai']['soVu']
        # ban het van thieu: tra ao, tong ket doi trai, choi lai vu vua thua
        pg.evaluate("()=>{close();S.trai.money-=90;S.cost.an+=90;S.sick='dom';S.chet.dom=5e4;finish(1)}");bam('Qua phần nghỉ vụ');bam('Trả ao, xem');mo_lai('tra ao','Trả ao');x=pg.inner_text('#dlg');ok('đốm trắng' in x and 'Vụ sau:' in x and 'dọn kỹ' in x and 'Thôi đừng buồn con.' in x,'tra ao: thieu ly do, goi y')
        bam('Xem tổng kết');s=mo_lai('doi trai','Tổng kết đời trại')['trai'];c=s['chi'];ok(pg.locator('.vu tr').count()==v+1,'doi trai: thieu vu')
        bam(f'Chơi lại vụ {v}');s=mo_lai('choi lai','Sổ nghỉ vụ')['trai'];d=dau['dau'];ok(s['money']==d['money'] and s['fans']==d['fans'] and s['item']==d['item'] and s['soVu']==v-1 and len(s['su'])==v-1,'choi lai: trai khong nhu truoc khi tha')
        bam('Chọn mật độ');bam('60 con/m²');s=tt();ok(s['trai']['money']==dau['trai']['money'] and s['trai']['soVu']==v,'choi lai: sai tien vu')
        # thua ngay vu 1: choi lai la chon mat do voi von ban dau
        pg.evaluate("()=>{close();S=newGame(300);S.trai.money=-260;S.cost.an=290;finish(1)}");bam('Qua phần nghỉ vụ');ok(pg.locator('#dopts button:disabled').count()==2,'vu 1 no qua sau: chi con tra ao');bam('Trả ao');bam('Chơi lại vụ 1');bam('60 con/m²');s=tt();ok(gan(s['trai']['money'],80-7.2) and s['trai']['su']==[],'choi lai vu 1 sai')
        # chu Sau ung von: mot lan, dung so, dong mo giua chung, tru luc ban, gia thap hon 10%
        ung="()=>{close();S.trai.fans=2;S.trai.money=-150;S.estN=S.n=100;S.w=5;finish(1)}";pg.evaluate(ung);bam('Qua phần nghỉ vụ');ok(pg.locator('#dopts button:disabled',has_text='Bán bớt').count()==1,'het do ma con cho ban');m=tt()['trai']['money']
        bam('Chú Sáu ứng vốn');ok(tua()=='Chú Sáu' and 'Chú ứng cho 100 triệu' in pg.inner_text('#dtext') and '10%' in pg.inner_text('#dtext') and tt()['trai']['money']==m,'loi ung von');bam('Để tính lại đã');ok(tua()=='Nợ sâu quá rồi' and tt()['trai']['daUng']==0,'chua gat ma da ung');bam('Chú Sáu ứng vốn');bam('Nhận tiền chú ứng');s=mo_lai('chu ung','Nghỉ vụ')['trai'];ok(gan(s['money'],m+100) and s['daUng']==1 and s['nghi']['ung']==100,'ung: sai tien');bam('Làm sơ sài');ok('Chú Sáu ứng vốn' in pg.inner_text('.so'),'so khong ghi tien ung');bam('Chọn mật độ');ok(pg.locator('#dopts button:disabled').count()==3,'vu ung chi duoc tha 60');bam('60 con/m²');s=tt();ok(s['ung']=={'tien':100,'con':100},'vu khong nho tien ung')
        r=pg.evaluate('''()=>{close();S.day=28;S.sick=null;S.n=S.estN=5e4;S.w=S.estW=22;const p=price(S.w)*S.market;trader();const chu=$('dtext').textContent;close();const m=S.trai.money,a=sell(S,.3),m1=S.trai.money;sell(S,0);const e=S.ung.con;return{p,a,chu,d:m1-m,e}}''')
        ok(gan(r['a']['p'],r['p']*.9) and gan(r['a']['tru'],min(100,r['a']['v'])) and abs(r['d']-r['a']['v']+r['a']['tru'])<1e-6 and gan(r['e'],100-r['a']['tru']) and 'thấp hơn thị trường 10%' in r['chu'],f'thu tia vu ung: {r}')
        m=tt()['trai']['money'];con=r['e'];pg.evaluate('keoLuoi()');s=mo_lai('can vu ung','Lên cân');c=s['trai']['nghi']['can'];ok(gan(c['tru'],con) and gan(s['trai']['money'],m+c['v']-con) and 'Trừ tiền chú ứng' in pg.inner_text('#dlg') and s['ung']['con']==0,'lan ban cuoi: tru sai')
        bam('Xem tổng kết');pg.evaluate("()=>{S.trai.fans=2;S.trai.money=-150;xetNo(S);moBuoc()}");ok(pg.locator('#dopts button:disabled',has_text='Chú Sáu').count()==1 and 'một lần rồi' in pg.inner_text('#dopts'),'chu Sau ung lan hai')
        # vu ung ma sap ao: tien ung thanh no
        r=pg.evaluate("()=>{close();S.trai.daUng=0;ungVon(S);const a=S.trai.nghi.ung;traChiPhi(S,'so');S=thaVu(S,60);const m=S.trai.money;finish(1);return[a,m-S.trai.money,S.ung.thieu,$('dtext').textContent]}");ok(r[0]==100 and gan(r[1],100) and r[2]==100 and 'tính vào nợ' in r[3],f'sap ao vu ung: {r}')
        # no qua sau: ung cung khong du thi khoa va noi con thieu bao nhieu
        pg.evaluate("()=>{S.trai.daUng=0;S.trai.fans=2;S.trai.money=-215;xetNo(S);moBuoc()}");ok(pg.locator('#dopts button:disabled',has_text='chú ứng không đủ').count()==1,'no qua sau ma con cho ung')
        # tien vao tien ra ca doi trai phai khop
        r=pg.evaluate('''()=>{close();const sai=[];for(let k=0;k<40;k++){S=newGame(120);S.w0=1.5;for(let v=0;v<4;v++){S.w=S.estW=5+R()*22;S.n=S.estN=2e4+R()*9e4;ghiMua(S,R()*120,'xuly');if(R()<.5&&S.trai.fans<6){S.trai.fans++;ghiMua(S,12,'dauTu')}lenCan(S);chotVu(S);xetNo(S);const t=S.trai;while(t.nghi.buoc=='nosau'){const k=Object.keys(banDuoc(S)).find(k=>banDuoc(S)[k]);if(k&&giaBanHet(S)>=thieuNo(S)){banTB(S,k);xetNo(S)}else if(ungDuoc(S))ungVon(S);else break}
          if(t.nghi.buoc=='caitao')traChiPhi(S,duKy(S)&&R()<.5?'ky':'so');const c=t.chi,x=VON+t.su.reduce((a,b)=>a+b.loi,0)-t.dauTu+c.ban+c.lu-c.giaDinh-c.caiTao-c.lai+t.nghi.ung;if(Math.abs(x-t.money)>1e-6)sai.push([v,x,t.money]);if(t.nghi.buoc=='nosau')break;S=thaVu(S,60)}}return sai}''');ok(not r,f'so doi trai khong khop tien: {r[:3]}')
        # de lai mot trai dang nghi vu cho phan mo trai moi
        pg.evaluate("()=>{S=newGame(60);finish(1);xetNo(S);moBuoc()}")
        a=tt();mo();ctx.close();ctx=None
        ctx=p.chromium.launch_persistent_context(hs,**kw);pg=ctx.pages[0];pg.goto(PAGE,wait_until='domcontentloaded');pg.click('#new');ok(tua()=='Mở trại mới?','mo trai moi khong hoi lai');bam('Thôi');pg.click('#cont');ok(tt()==a,'bam Thoi ma mat trai')
        ctx.close()
    if PHAN!='anh':
        b=p.chromium.launch(**kw);q=b.new_page();q.on('pageerror',lambda e:errs.append(str(e)));q.goto(PAGE,wait_until='domcontentloaded');errs+=q.evaluate(NHANH)
        # dien thoai: cham that vao nut Lam
        c=b.new_context(viewport={'width':360,'height':740},has_touch=True,is_mobile=True);q=c.new_page();q.on('pageerror',lambda e:errs.append(str(e)));q.goto(PAGE,wait_until='domcontentloaded');cd=c.new_cdp_session(q)
        for ms,mong in((60,'hop'),(900,'rai')):
            q.evaluate("()=>{if(open)close();S=newGame(120);S.day=5;S.h=8;S.raiQua=[20,20];S.on=2;S.sang={left:.02,hungry:false};S.wx.fill('nang');me.x=190;me.y=215;sel=0;$('title').hidden=true;hud()}");q.wait_for_timeout(100);r=q.locator('#act').bounding_box();P=[{'x':r['x']+40,'y':r['y']+40}]
            cd.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':P});q.wait_for_timeout(ms);cd.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]});q.wait_for_timeout(150)
            kq=q.evaluate("()=>open&&$('kgv')?'hop':S.rai[0]==20?'rai':'khong gi'");ok(kq==mong,f'cham nut Lam {ms} ms: ra {kq}')
        b.close()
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
            if i:q.evaluate("()=>{S.trai.money+=S.dauTu;S.trai.fans=2;S.trai.dauTu=S.dauTu=0;tamDung()}");q.locator('#dopts button',has_text=f'ao nuôi {ten}').click()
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
    # anh chang B: ban bot, tra ao, doi trai, vong cho an nhanh, tu thanh tich
    NEN='''()=>{if(open)close();gieo(5);$('title').hidden=true;$('fls').innerHTML='';S=newGame(120);S.w0=1.5;const t=S.trai;S.wx.fill('nang');t.soVu=5;t.su=[[1,60,30,47,1050,31],[2,120,28,44,2010,-38,0,'ph'],[3,120,30,41,2230,-64,0,'thieu'],[4,200,14,160,900,-71,0,'dom']].map(([vu,d,ngay,size,kg,loi,sap=0,vi=null])=>({vu,d,ngay,size,kg,loi,sap,vi,dauTu:0}));
     S.day=17;S.w=S.estW=9;S.n=9e4;S.estN=9e4;Object.assign(t,{fans:5,gen:1,net:1,dauTu:55});S.dau={...chepTrai(t),soVu:4,nghi:{...moNghi('so'),caiTao:'ky'}};t.chi={giaDinh:72,caiTao:26,lai:9,ban:0};S.sick='dom';S.chet={dom:4e4};S.cost={giong:14,an:58,dien:22,xuly:4,lai:6};S.sold=600;S.income=36;birds.length=0;S.trai.money=VON-142-68-55-107}'''
    MOI=[('ban-bot',"S.trai.money=-108.4;chotVu(S);xetNo(S);S.trai.nghi.buoc='banbot';moBuoc()"),('ban-du',"$('dopts').children[0].click();while(thieuNo(S))$('dopts').children[0].click()"),
     ('no-sau',"S.trai.money=-124;chotVu(S);xetNo(S);moBuoc()"),('no-sau-khoa',"Object.assign(S.trai,{fans:3,gen:0,net:0,daUng:1});S.trai.money=-190;chotVu(S);xetNo(S);moBuoc()"),('ung-chu-sau',"S.sick=null;S.ung={tien:100,con:100};S.day=28;S.w=S.estW=22;S.sampled=27;trader()"),('ung-can',"S.sick=null;S.ung={tien:100,con:100};S.day=28;S.w=S.estW=22;keoLuoi()"),('tra-ao',"Object.assign(S.trai,{fans:3,gen:0,net:0});chotVu(S,1);S.trai.money=-292;toiBuoc('traao')()"),('doi-trai',"toiBuoc('doitrai')()"),
     ('tu','S.trai.su[1].loi=96;S.trai.su[1].vi=null;tuThanhTich()'),('nhanh',"S.sick=null;S.h=9;S.on=3;S.raiQua=[40,40];S.sang={left:.02,hungry:false};me.x=190;me.y=215;hud();nhanLam();for(let i=0;i<17;i++)tick(.02);demGiu=()=>{}"),('nhanh-dem',"S.sick=null;S.fed=[1,0];S.h=18.6;S.on=3;me.x=190;me.y=215;hud();giu=0;nhanLam();giu=.4"),('nhanh-ly-do',"giu=0;S.sick=null;S.h=9;S.raiQua=[70,70];S.sang={left:.3,hungry:false};S.algae=70;S.sludge=50;S.on=1;me.x=190;me.y=215;hud();raiNhanh()")]
    for ten,o in(('mt',dict(viewport={'width':1280,'height':720},device_scale_factor=2)),('dt',dict(viewport={'width':360,'height':740},has_touch=True,is_mobile=True,device_scale_factor=2))):
        q=b.new_context(**o).new_page();q.on('pageerror',lambda e:errs.append(str(e)));q.goto(PAGE,wait_until='domcontentloaded');q.wait_for_timeout(200);q.evaluate('()=>{let a=1;Math.random=()=>{a=a*16807%2147483647;return a/2147483647};window.gieo=s=>{a=s}}')
        for n,js in MOI:
            if n not in('ban-du','doi-trai'):q.evaluate(NEN)
            q.evaluate('()=>{'+js+'}');q.wait_for_timeout(150);q.screenshot(path=str(SHOTS/f'b-{n}-{ten}.png'))
            if q.evaluate("[...$('dlg').querySelectorAll('*')].some(e=>{const r=e.getBoundingClientRect();return r.width&&(r.right>innerWidth||r.left<0)})||$('dlg').scrollWidth>$('dlg').clientWidth"):errs.append(f'{n} {ten}: tran ngang')
            h=q.evaluate("open?$('dlg').scrollHeight-$('dlg').clientHeight:0")
            if h>0:print(f'   {n} {ten}: phai cuon {h}px')
    b.close()
print('Loi:',errs or 'khong co');raise SystemExit(1 if errs else 0)

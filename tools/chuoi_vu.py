# Playtest chuoi 5 vu noi tiep: python3 tools/chuoi_vu.py [so luot moi mat do, mac dinh 300]
# May choi kha (cham ky): du hai cu, cham ky, xai lai do cua vu truoc, chi mua thiet bi khi bat het quat ma oxy van thieu.
# May sieng dat lu (python3 tools/chuoi_vu.py 300 lu de chay rieng, so voi may chi lo ao): cham ky, 2 toi 3 dem ra kenh mot chuyen, xem chuyen().
# May choi thuong: cung cho an hai cu nhung thinh thoang quen, it xem sang, it chai, xu ly khi doc va oxy tre mot ngay. Xem QUEN va nuoi().
import json,os,sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from playwright.sync_api import sync_playwright
PAGE=(Path(__file__).resolve().parent.parent/'index.html').as_uri();VU=5;DU_PHONG=30;MUC=(60,80,100,120,150);SO_GO=((120,2000),(200,1000),(300,500))
GIEO='''()=>{let a=1;Math.random=()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};window.gieo=s=>{a=s}}'''
BOT='''()=>{
const QUEN=.05; // choi thuong quen moi cu voi xac suat nay, chung 3 cu mot vu (uoc luong)
// sieng dat lu: mua du 3 cai, ngam ba dem, cu ba chuyen thi mot chuyen ngam hai dem, ra kenh mot chuyen keo het va dat lai lien o coc co tien nhieu nhat theo so tay (coc moi thi thu truoc), moi ca tap, tha con nho tru 4 ngay cuoi vu
const DI=.15,chuyen=S=>{const l=S.lu.dat.filter(Boolean),can=S.chuyen%3==1?2:3;if(l.length&&l[0].dem<can&&S.day<LAST||!l.length&&S.day>=LAST)return;S.chuyen=(S.chuyen||0)+1;for(let i=0;i<SO_COC;i++)if(S.lu.dat[i]?.dem){quaGio(S,DI+GIO_LU);const r=keoLu(S,i);conNho(S,i,r.nho,S.day>LAST-4||S.viec.nhan.some(v=>v.k=='muong'))}const giu=new Set(chuaDo(S).flatMap(v=>doGiao(S,v).map(x=>x[0]))),cu=S.lu.gio;S.lu.gio=cu.filter(c=>!giu.has(c));banGio(S);S.lu.gio=[...giu];if(S.day<LAST)datHet(S)},
 // giup ba con: nhan het viec nao khong lam ao minh thieu oxy, giao lien khi du do; ghi lai de do gio
 giup=S=>{for(const v of viecThay(S))if(!(VIEC[v.k].kho&&forecast(S)<3.5))nhanViec(S,v);for(const v of[...S.viec.nhan]){if(v.k=='cam')v.vac=1;if(v.k=='ga')v.ga=[];if(v.k=='chai')S.sampled=S.day;if(v.k=='oxy'&&!S.trai.item.oxy&&duTien(S,1)){ghiMua(S,1,'xuly');S.trai.item.oxy++}if(giaoViec(S,v))S.ghi?.push([S.day,v.k])}},
 datHet=S=>{const t=S.trai.lu;while(t.so<(S.soLu||LU_TOI_DA)&&duTien(S,GIA_LU+VON_VU)){ghiMua(S,GIA_LU,'dauTu');t.so++}
  const diem=t.sotay.map(x=>x.lan?Object.keys(LOAI).reduce((a,k)=>a+x[k]*GIA_DO[k],0)/x.lan:9);for(const i of[0,1,2,3,4,5].sort((a,b)=>diem[b]-diem[a]).slice(0,t.so)){quaGio(S,DI+GIO_LU);datLu(S,i,duMoi(S,'tap')?'tap':'cam')}};
window.nuoi=(S,thuong,lu,viec)=>{let bias=1,hom=null;const t=S.trai,mua=(c,k)=>duTien(S,c)&&(ghiMua(S,c,k),1),step=()=>{S.h=Math.floor(S.h)+1;hour(S,S.h)},
 xai=(k,gia)=>t.item[k]>0?(t.item[k]--,1):mua(gia,'xuly'),
 an=()=>{const kg=Math.min(advise(S)*bias,(t.money+DEBT)/FEED);if(kg<1||thuong&&R()<QUEN)return;const xem=!thuong||S.day%2==0&&S.h>=14;feed(S,kg);if(xem)bias*=theoSang(S.tray)};
 for(;;){while(S.h<7)step();an();if(lu)chuyen(S);while(S.h<14)step();an();if(thuong){if(S.day%7==0){S.estW=S.w*(.97+R()*.06);S.estN=S.n*(.92+R()*.16)}}else if(S.day%4==0){S.estN=S.n;S.estW=S.w}
  // can: viec can lam hom nay; choi thuong thi lam theo cai thay hom qua (hom)
  const thay={vs:S.gas>1.6||S.sick=='phan',day:S.sludge>30},lam=thuong?hom||{}:thay;
  if(lam.vs&&xai('vs',1.2)){S.gas*=.6;S.sludge*=.76;S.algae=Math.max(12,S.algae-9);if(S.sick=='phan'&&++S.cure>1)S.sick=null}
  if((thuong?lam.day:S.sludge>30)&&mua(1.8,'xuly')){S.sludge*=.52;S.gas*=.82}if(S.algae>75&&!S.neighbor&&mua(1.5,'xuly')){S.algae*=.75;S.gas*=.7;S.did.water=1}if(S.phb<7.5&&xai('voi',.4))S.phb+=.35;
  if(viec){while(S.h<17)step();giup(S)}while(S.h<18)step();
  if(thuong){const cu=S.on;S.on=1;while(S.on<t.fans&&forecast(S)<4.2)S.on++;thay.on=S.on;thay.quat=S.on==t.fans&&forecast(S)<3.3;thay.gen=S.outage&&forecast(S)<2.5;S.on=Math.min(t.fans,lam.on||cu);
   if(lam.quat&&S.day<29&&t.fans<6&&mua(GIA_TB.fans,'dauTu')){t.fans++;S.on++}if(lam.gen&&!t.gen&&mua(GIA_TB.gen,'dauTu'))t.gen=1;hom=thay}
  else{S.on=1;while(S.on<t.fans&&forecast(S)<4.2)S.on++;
  while(S.day<29&&t.fans<6&&S.on==t.fans&&forecast(S)<3.3&&mua(GIA_TB.fans,'dauTu')){t.fans++;S.on++}
  if(S.outage&&!t.gen&&forecast(S)<2.5&&mua(GIA_TB.gen,'dauTu'))t.gen=1}
  if(S.sick=='dom'||S.day>=LAST){lenCan(S);chotVu(S);return}night(S);if(S.n<S.n0*.03){chotVu(S,1);return}}};
// nghi vu: tra ve vu moi, hoac null la tra ao. kieu: 'ky' lam ky neu du tien, 'so' luon so sai
window.nghi=(S,d,kieu,dem)=>{const g=S.trai.nghi;xetNo(S);while(g.buoc=='nosau'){const du=giaBanHet(S)>=thieuNo(S),mon=['net','gen','fans'].find(k=>banDuoc(S)[k]);dem.sau=(dem.sau||0)+1;if(!du&&ungDuoc(S)){ungVon(S);dem.ung=1;break}if(!mon||!du&&(S.trai.daUng||thieuNo(S)-giaBanHet(S)>UNG))return null;dem.ban++;banTB(S,mon);xetNo(S)}
 const k=kieu=='ky'&&duKy(S)?'ky':'so';if(k!=kieu)dem.ket++;traChiPhi(S,k);return thaVu(S,[d,200,120,60].find(x=>x<=d&&duGiong(S,x)))}}'''
CHUOI='''([d,bot,tu,den,V])=>{const out=[];for(let i=tu;i<den;i++){gieo(i*7919+d);let S=newGame(d);S.w0=1.5;const kieu=bot=='so'?'so':'ky',tien=[],loi=[],lu=[],dem={ban:0,ket:0};let vo=0,ly=[];
 for(let v=1;v<=V;v++){if(vo){tien.push(tien.at(-1));continue}nuoi(S,bot=='thuong',bot=='lu'||bot=='viec',bot=='viec');lu.push(S.lu.tien);dem.luTong=(dem.luTong||0)+S.lu.tien;dem.chuyen=(dem.chuyen||0)+(S.chuyen||0);dem.vu=v;dem.hiem=S.trai.su.at(-1)&&Object.values(S.trai.lu.bo).reduce((a,b)=>a+b,0);tien.push(S.trai.money);const{vi,loi:l}=S.trai.su.at(-1);loi.push(l);if(vi)ly.push(vi);const sau=nghi(S,d,kieu,dem);if(sau)S=sau;else vo=v}
 out.push({tien,loi,lu,vo,ly,tb:S.trai.dauTu,...dem})}return out}'''
# vu go: nguoi cham ky choi cho toi khi no sau ma phai nho chu Sau ung von, roi nuoi vu 60 con/m2 do. Xong vu con du suc tha tiep khong
GO='''([d,tu,den])=>{const o={vao:0,tra:0,go:0,du:0,ban:0};for(let i=tu;i<den;i++){gieo(i*7919+d);let S=newGame(d);S.w0=1.5;
 for(let v=1;v<=5;v++){nuoi(S);const dem={ban:0,ket:0,sau:0};let N=nghi(S,d,'ky',dem);if(dem.sau)o.vao++;if(!N){o.tra++;break}if(!dem.ung){S=N;continue}
  o.go++;nuoi(N);xetNo(N);const t=thieuNo(N);if(!t)o.du++;else if(giaBanHet(N)>=t)o.ban++;break}}return o}'''
def may(v):
    js,a=v
    with sync_playwright() as p:
        b=p.chromium.launch(executable_path=os.environ.get('CHROME') or None,args=['--no-sandbox']);q=b.new_page();q.add_init_script('('+GIEO+')()');q.goto(PAGE,wait_until='domcontentloaded');q.evaluate(BOT);return q.evaluate(js,a)
# phan dat lu: tien lu so voi loi vu tom cua may cham ky, va tien mat sau tung vu cua hai may
def dat_lu(errs,kq,N):
    pt=lambda a,q:sorted(a)[min(len(a)-1,int(len(a)*q))]
    print('\nCham ky chi lo ao | cham ky va sieng dat lu. Tien (trieu)');print('mat do  vu   tien mat trung vi   loi vu tom trung vi   tien lu trung vi   lu / loi vu')
    for d in(60,120,200):
        a,b=kq[d,'ky'],kq[d,'lu'];ca=[]
        for v in range(VU):
            o=[pt([x['tien'][v] for x in k],.5) for k in(a,b)];l=pt([x['loi'][v] for x in a if len(x['loi'])>v],.5);u=pt([x['lu'][v] for x in b if len(x['lu'])>v],.5);ca.append(u/l);print(f'{d:5} {v+1:4} {o[0]:12.0f} | {o[1]:.0f} {l:18.0f} {u:20.1f} {u/l:15.0%}')
        x,y=(pt([z['tien'][-1] for z in k],.5) for k in(a,b));tb=sum(ca)/VU;print(f'      ca 5 vu: tien lu bang {tb:.0%} loi mot vu; tien sau vu 5 hon {y/x-1:+.0%}; {sum(z["chuyen"] for z in b)/sum(z["vu"] for z in b):.1f} chuyen ra kenh va {sum(z["hiem"] for z in b)/sum(z["vu"] for z in b):.1f} mon hiem moi vu; tra ao {sum(z["vo"]>0 for z in a)/N:.1%} | {sum(z["vo"]>0 for z in b)/N:.1%}')
        if d==120:
            cv,hm,tl=(sum(z[k] for z in b)/sum(z['vu'] for z in b) for k in('chuyen','hiem','luTong'));print(f'      moi vu tb: thu tu lu {tl:.1f} trieu, {cv:.1f} chuyen, {hm:.1f} mon hiem')
            if not 17<=tl<=23 or not 10<=cv<=12 or not 2<=hm<=4:errs.append('120 con/m2: thu tu lu phai 17-23 trieu, 10-12 chuyen, 2-4 mon hiem moi vu')
        if d==120 and not .1<=tb<=.15:errs.append(f'120 con/m2: tien lu {tb:.0%} loi mot vu, phai 10 toi 15%')
        if d==120 and y/x-1>.2:errs.append(f'120 con/m2: dat lu hon chi lo ao {y/x-1:.0%}, phai duoi 20%')
def chay_lu(errs,N):
    b=max(1,N//4);viec=[(CHUOI,[d,k,a,min(N,a+b),VU]) for d in(60,120,200) for k in('ky','lu') for a in range(0,N,b)];kq={}
    with ThreadPoolExecutor(min(4,os.cpu_count() or 1)) as x:
        for(_,a),o in zip(viec,x.map(may,viec)):kq.setdefault((a[0],a[1]),[]).extend(o)
    dat_lu(errs,kq,N)
def chay(errs,N=300):
    nua=N//2;viec=[(CHUOI,[d,k,*r,VU]) for d in(60,120,200) for k in('ky','so','thuong','lu') for r in((0,nua),(nua,N))]+[(GO,[d,a,a+500]) for d,n in SO_GO for a in range(0,n,500)]
    with ThreadPoolExecutor(min(4,os.cpu_count() or 1)) as x:r=list(x.map(may,viec))
    kq={};moc=json.loads((Path(__file__).parent/'moc_chuoi.json').read_text());so=lambda c,m,k=0,p='':f'{m:.{k}f}{p}' if f'{c:.{k}f}'==f'{m:.{k}f}' else f'{c:.{k}f}{p} -> {m:.{k}f}{p}'
    print('Moc cu:',moc['ban'],'| o nao lech moc thi in moc -> moi')
    for(_,a),o in zip(viec,r):
        if _==CHUOI:kq.setdefault((a[0],a[1]),[]).extend(o)
    pt=lambda a,q:sorted(a)[min(len(a)-1,int(len(a)*q))]
    print(f'\nChuoi {VU} vu, {N} luot moi dong. Tien mat (trieu) ngay sau khi ban tom, chua tru chi phi nghi vu; ai da tra ao thi giu so luc tra')
    print('mat do  cai tao  vu       trung vi      thap 10%      cao 90%        da tra ao')
    for(d,k),o in kq.items():
        if k in('thuong','lu'):continue
        for v in range(VU):t=[x['tien'][v] for x in o];c=moc['tien'][f"{d} {'ky' if k=='ky' else 'so sai'}"][v];print(f"{d:5}   {'ky     ' if k=='ky' else 'so sai '} {v+1:2} {so(c[0],pt(t,.5)):>14} {so(c[1],pt(t,.1)):>13} {so(c[2],pt(t,.9)):>14} {so(c[3],100*sum(0<x['vo']<=v+1 for x in o)/N,1,'%'):>16}")
        l={};[l.__setitem__(y,l.get(y,0)+1) for x in o for y in x['ly']];print(f"        mua thiet bi TB {sum(x['tb'] for x in o)/N:.0f} trieu; ban bot {sum(x['ban']>0 for x in o)/N:.1%} luot; chu Sau ung {sum(x.get('ung',0) for x in o)/N:.1%} luot; phai so sai vi ket tien {sum(x['ket'] for x in o) if k=='ky' else 0} lan; ly do thua {dict(sorted(l.items(),key=lambda z:-z[1]))}")
    gd,ky,gi=(may(('()=>[GIA_DINH,CAI_TAO.ky.gia,{60:tienGiong(60),120:tienGiong(120),200:tienGiong(200)}]',None)))
    print(f'\nDinh gia may cho an: % luot (cai tao ky) con tu X trieu tro len sau khi de danh giong cung mat do, gia dinh {gd}, cai tao ky {ky} va {DU_PHONG} du phong')
    print('mat do  vu '+''.join(f'{m:>14}' for m in MUC))
    for d in(60,120,200):
        for v in range(VU):print(f'{d:5} {v+1:4} '+''.join(f"{so(moc['gia'][str(d)][v][i],100*sum((not 0<x['vo']<=v+1) and x['tien'][v]-gi[str(d)]-gd-ky-DU_PHONG>=m for x in kq[d,'ky'])/N,0,'%'):>14}" for i,m in enumerate(MUC)))
    KT=(('ky','cham ky'),('thuong','choi thuong'));CP=lambda d:gi[str(d)]+gd+ky+DU_PHONG
    lo=lambda o:sum(l<0 for x in o for l in x['loi'])/sum(len(x['loi']) for x in o)
    print('\nCham ky | choi thuong, deu cai tao ky. Tien mat (trieu) sau khi ban tom')
    print('mat do  vu        trung vi        thap 10%        cao 90%       vu bi lo        da tra ao')
    for d in(60,120,200):
        for v in range(VU):
            h=[]
            for k,_ in KT:o=kq[d,k];t=[x['tien'][v] for x in o];l=[x['loi'][v] for x in o if len(x['loi'])>v];h.append((f'{pt(t,.5):.0f}',f'{pt(t,.1):.0f}',f'{pt(t,.9):.0f}',f'{sum(y<0 for y in l)/len(l):.0%}',f"{sum(0<x['vo']<=v+1 for x in o)/N:.1%}"))
            print(f'{d:5} {v+1:4} '+''.join(f'{a:>8} | {b:<5}' for a,b in zip(*h)))
        a,b=kq[d,'ky'],kq[d,'thuong'];ly={};[ly.__setitem__(y,ly.get(y,0)+1) for x in b for y in x['ly']];print(f"      ca 5 vu: bi lo {lo(a):.0%} | {lo(b):.0%}; chu Sau ung {sum(x.get('ung',0) for x in a)/N:.1%} | {sum(x.get('ung',0) for x in b)/N:.1%}; mua thiet bi TB {sum(x['tb'] for x in a)/N:.0f} | {sum(x['tb'] for x in b)/N:.0f}; ly do thua choi thuong {dict(sorted(ly.items(),key=lambda z:-z[1]))}")
    print('\nDinh gia may cho an, cham ky | choi thuong, cung cach de danh nhu tren')
    print('mat do  vu '+''.join(f'{m:>14}' for m in MUC))
    for d in(60,120,200):
        for v in range(VU):print(f'{d:5} {v+1:4} '+''.join(f"{' | '.join(f'{sum((not 0<x["vo"]<=v+1) and x["tien"][v]-CP(d)>=m for x in kq[d,k])/N:.0%}' for k,_ in KT):>14}" for m in MUC))
    # muc tieu tham khao, chi bao chu khong tinh la loi: lech thi hoi chu du an, dung tu chinh
    o=kq[120,'thuong'];l,v=lo(o),sum(x['vo']>0 for x in o)/N;print(f"\nMuc tieu tham khao, choi thuong o 120: vu bi lo {l:.0%} (15 toi 35%) {'dat' if .15<=l<=.35 else 'LECH'}; tra ao {v:.1%} (duoi 15%) {'dat' if v<.15 else 'LECH'}")
    dat_lu(errs,kq,N)
    print('\nKy so voi so sai, cung hat giong, sau vu 5:')
    for d in(60,120,200):
        a,b=[[x['tien'][-1] for x in kq[d,k]] for k in('ky','so')];tb=sum(a)/N-sum(b)/N;print(f'{d:5}: trung vi {pt(a,.5):.0f} / {pt(b,.5):.0f}, trung binh hon {tb:.0f} trieu')
        if pt(a,.5)<=pt(b,.5) or tb<=0:errs.append(f'{d} con/m2: cai tao ky khong hon so sai')
        m=[pt([x['tien'][v] for x in kq[d,'ky']],.5) for v in range(VU)]
        if any(y<=x for x,y in zip(m,m[1:])):errs.append(f'{d} con/m2: trung vi tien khong tang deu {[round(x) for x in m]}')
    vo=sum(x['vo']>0 for x in kq[120,'ky'])/N
    if vo>=.1:errs.append(f'120 con/m2: tra ao {vo:.0%}, phai duoi 10%')
    print('\nVu go bang tien chu Sau ung, cham ky. Du suc tha tiep la khoi can ung lan hai')
    print('truoc do tha  no sau  tra ao luon  duoc ung  du suc  du neu ban bot do  tong')
    tong={}
    for d,_ in SO_GO:
        o={};[o.__setitem__(k,o.get(k,0)+v) for (js,a),x in zip(viec,r) if js==GO and a[0]==d for k,v in x.items()]
        for k,v in o.items():tong[k]=tong.get(k,0)+v
        print(f"{d:12} {o['vao']:7} {o['tra']:12} {o['go']:9} {o['du']/max(1,o['go']):7.0%} {o['ban']/max(1,o['go']):18.0%} {(o['du']+o['ban'])/max(1,o['go']):5.0%}")
    t=(tong['du']+tong['ban'])/tong['go'];print(f"      tat ca {tong['vao']:7} {tong['tra']:12} {tong['go']:9} {tong['du']/tong['go']:7.0%} {tong['ban']/tong['go']:18.0%} {t:5.0%}")
    if N>=300 and not .3<=t<=.5:errs.append(f'vu go: {t:.0%} du suc tha tiep, phai khoang 30 toi 50%')
if __name__=='__main__':
    errs=[];(chay_lu if 'lu' in sys.argv else chay)(errs,next((int(x) for x in sys.argv[1:] if x.isdigit()),300));print('Loi:',errs or 'khong co');raise SystemExit(1 if errs else 0)

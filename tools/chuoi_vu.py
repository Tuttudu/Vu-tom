# Playtest chuoi 5 vu noi tiep: python3 tools/chuoi_vu.py [so luot moi mat do, mac dinh 300]
# May choi kha: du hai cu, cham ky, xai lai do cua vu truoc, chi mua thiet bi khi bat het quat ma oxy van thieu.
import json,os,sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from playwright.sync_api import sync_playwright
PAGE=(Path(__file__).resolve().parent.parent/'index.html').as_uri();VU=5;DU_PHONG=30;MUC=(60,80,100,120,150)
GIEO='''()=>{let a=1;Math.random=()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};window.gieo=s=>{a=s}}'''
BOT='''()=>{
window.nuoi=S=>{let bias=1;const t=S.trai,mua=(c,k)=>duTien(S,c)&&(ghiMua(S,c,k),1),step=()=>{S.h=Math.floor(S.h)+1;hour(S,S.h)},
 xai=(k,gia)=>t.item[k]>0?(t.item[k]--,1):mua(gia,'xuly'),
 an=()=>{const kg=Math.min(advise(S)*bias,(t.money+DEBT)/FEED);if(kg<1)return;feed(S,kg);if(S.tray.left>.1)bias*=.88;else if(S.tray.hungry)bias*=1.06};
 for(;;){while(S.h<7)step();an();while(S.h<14)step();an();if(S.day%4==0){S.estN=S.n;S.estW=S.w}
  if((S.gas>1.6||S.sick=='phan')&&xai('vs',1.2)){S.gas*=.6;S.sludge*=.76;S.algae=Math.max(12,S.algae-9);if(S.sick=='phan'&&++S.cure>1)S.sick=null}
  if(S.sludge>30&&mua(1.8,'xuly')){S.sludge*=.52;S.gas*=.82}if(S.algae>75&&!S.neighbor&&mua(1.5,'xuly')){S.algae*=.75;S.gas*=.7;S.did.water=1}if(S.phb<7.5&&xai('voi',.4))S.phb+=.35;
  while(S.h<18)step();S.on=1;while(S.on<t.fans&&forecast(S)<4.2)S.on++;
  while(S.day<29&&t.fans<6&&S.on==t.fans&&forecast(S)<3.3&&mua(GIA_TB.fans,'dauTu')){t.fans++;S.on++}
  if(S.outage&&!t.gen&&forecast(S)<2.5&&mua(GIA_TB.gen,'dauTu'))t.gen=1;
  if(S.sick=='dom'||S.day>=LAST){lenCan(S);chotVu(S);return}night(S);if(S.n<S.n0*.03){chotVu(S,1);return}}};
// nghi vu: tra ve vu moi, hoac null la tra ao. kieu: 'ky' lam ky neu du tien, 'so' luon so sai
window.nghi=(S,d,kieu,dem)=>{const g=S.trai.nghi;xetNo(S);while(g.buoc=='banbot'){dem.ban++;banTB(S,['net','gen','fans'].find(k=>banDuoc(S)[k]));xetNo(S)}if(g.buoc=='traao')return null;
 const k=kieu=='ky'&&duKy(S)?'ky':'so';if(k!=kieu)dem.ket++;traChiPhi(S,k);return thaVu(S,[d,200,120,60].find(x=>x<=d&&duTien(S,tienGiong(x)+CAM_DAU)))}}'''
CHUOI='''([d,kieu,tu,den,V])=>{const out=[];for(let i=tu;i<den;i++){gieo(i*7919+d);let S=newGame(d);S.w0=1.5;const tien=[],dem={ban:0,ket:0};let vo=0,ly=[];
 for(let v=1;v<=V;v++){if(vo){tien.push(tien.at(-1));continue}nuoi(S);tien.push(S.trai.money);const vi=S.trai.su.at(-1).vi;if(vi)ly.push(vi);const sau=nghi(S,d,kieu,dem);if(sau)S=sau;else vo=v}
 out.push({tien,vo,ly,tb:S.trai.dauTu,...dem})}return out}'''
# dang ket: no gan han muc, lam ky thi khong con tien giong, so sai thi con. Tha 60 con/m2 duoc khong, vu do ra sao
KET='''N=>{let ky=0,so=0,loi=0,song=0,giam=0;for(let i=0;i<N;i++){gieo(i*31+7);const S=newGame(60);S.sold=1;lenCan(S);chotVu(S);const t=S.trai,x=i/N*6.9+.05;t.money=(GIA_DINH+CAI_TAO.so.gia+TOI_THIEU()+x-DEBT)/(1+LAI_NGHI);
 if(thieuNo(S))throw 'sai dat van';ky+=duKy(S);const no=t.money,N2=nghi(S,60,'so',{ban:0,ket:0});if(!N2)continue;so++;nuoi(N2);loi+=profit(N2)>0;giam+=t.money>no;xetNo(N2);song+=t.nghi.buoc!='traao'}return{ky:ky/N,so:so/N,loi:loi/N,giam:giam/N,song:song/N}}'''
def may(v):
    js,a=v
    with sync_playwright() as p:
        b=p.chromium.launch(executable_path=os.environ.get('CHROME') or None,args=['--no-sandbox']);q=b.new_page();q.add_init_script('('+GIEO+')()');q.goto(PAGE,wait_until='domcontentloaded');q.evaluate(BOT);return q.evaluate(js,a)
def chay(errs,N=300):
    nua=N//2;viec=[(CHUOI,[d,k,*r,VU]) for d in(60,120,200) for k in('ky','so') for r in((0,nua),(nua,N))]+[(KET,N)]
    with ThreadPoolExecutor(min(4,os.cpu_count() or 1)) as x:r=list(x.map(may,viec))
    kq={}
    for(_,a),o in zip(viec[:-1],r):kq.setdefault((a[0],a[1]),[]).extend(o)
    pt=lambda a,q:sorted(a)[min(len(a)-1,int(len(a)*q))]
    print(f'\nChuoi {VU} vu, {N} luot moi dong. Tien mat (trieu) ngay sau khi ban tom, chua tru chi phi nghi vu; ai da tra ao thi giu so luc tra')
    print('mat do  cai tao  vu   trung vi   thap 10%   cao 90%   da tra ao')
    for(d,k),o in kq.items():
        for v in range(VU):t=[x['tien'][v] for x in o];print(f"{d:5}   {'ky     ' if k=='ky' else 'so sai '} {v+1:2} {pt(t,.5):10.0f} {pt(t,.1):10.0f} {pt(t,.9):9.0f} {sum(0<x['vo']<=v+1 for x in o)/N:10.1%}")
        l={};[l.__setitem__(y,l.get(y,0)+1) for x in o for y in x['ly']];print(f"        mua thiet bi TB {sum(x['tb'] for x in o)/N:.0f} trieu; ban bot {sum(x['ban']>0 for x in o)/N:.1%} luot; phai so sai vi ket tien {sum(x['ket'] for x in o) if k=='ky' else 0} lan; ly do thua {dict(sorted(l.items(),key=lambda z:-z[1]))}")
    gd,ky,gi=(may(('()=>[GIA_DINH,CAI_TAO.ky.gia,{60:tienGiong(60),120:tienGiong(120),200:tienGiong(200)}]',None)))
    print(f'\nDinh gia may cho an: % luot (cai tao ky) con tu X trieu tro len sau khi de danh giong cung mat do, gia dinh {gd}, cai tao ky {ky} va {DU_PHONG} du phong')
    print('mat do  vu '+''.join(f'{m:>8}' for m in MUC))
    for d in(60,120,200):
        for v in range(VU):print(f'{d:5} {v+1:4} '+''.join(f"{sum((not 0<x['vo']<=v+1) and x['tien'][v]-gi[str(d)]-gd-ky-DU_PHONG>=m for x in kq[d,'ky'])/N:8.0%}" for m in MUC))
    print('\nKy so voi so sai, cung hat giong, sau vu 5:')
    for d in(60,120,200):
        a,b=[[x['tien'][-1] for x in kq[d,k]] for k in('ky','so')];tb=sum(a)/N-sum(b)/N;print(f'{d:5}: trung vi {pt(a,.5):.0f} / {pt(b,.5):.0f}, trung binh hon {tb:.0f} trieu')
        if pt(a,.5)<=pt(b,.5) or tb<=0:errs.append(f'{d} con/m2: cai tao ky khong hon so sai')
        m=[pt([x['tien'][v] for x in kq[d,'ky']],.5) for v in range(VU)]
        if any(y<=x for x,y in zip(m,m[1:])):errs.append(f'{d} con/m2: trung vi tien khong tang deu {[round(x) for x in m]}')
    vo=sum(x['vo']>0 for x in kq[120,'ky'])/N
    if vo>=.1:errs.append(f'120 con/m2: tra ao {vo:.0%}, phai duoi 10%')
    q=r[-1];print(f"\nDang ket tien (no sat han muc): lam ky ma con tha duoc {q['ky']:.0%}, so sai tha duoc {q['so']:.0%}; vu do co loi {q['loi']:.0%}, no giam {q['giam']:.0%}, khong phai tra ao {q['song']:.0%}")
    if q['so']<1 or q['ky']>0:errs.append('ket tien: so sai phai giup tha duoc vu sau')
if __name__=='__main__':
    errs=[];chay(errs,int(sys.argv[1]) if len(sys.argv)>1 else 300);print('Loi:',errs or 'khong co');raise SystemExit(1 if errs else 0)

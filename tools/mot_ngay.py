# Do mot ngay lam het moi viec can bao nhieu gio trong game: python3 tools/mot_ngay.py
# Duong di tim tren ban do that (ham solid), toc do di lay tu game (DI, mauGap), viec dat va keo lu tinh GIO_LU. Doc bang thi dong ho dung nen khong tinh.
import os
from pathlib import Path
from playwright.sync_api import sync_playwright
PAGE=(Path(__file__).resolve().parent.parent/'index.html').as_uri()
DO='''()=>{const B=4,W=MW/B|0,H=MH/B|0,di=(a,b)=>{ // Dijkstra 8 huong
  const D=new Float64Array(W*H).fill(1e9),k=p=>Math.round(p[1]/B)*W+Math.round(p[0]/B),Q=[[0,k(a)]];D[k(a)]=0;while(Q.length){let m=0;for(let i=1;i<Q.length;i++)if(Q[i][0]<Q[m][0])m=i;const[d,u]=Q.splice(m,1)[0];if(d>D[u])continue;const x=u%W,y=u/W|0;
   if(Math.hypot(x*B-b[0],y*B-b[1])<b[2])return d;for(const[i,j]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const X=x+i,Y=y+j;if(X<0||Y<0||X>=W||Y>=H||solid(X*B,Y*B))continue;const v=Y*W+X,n=d+Math.hypot(i,j)*B;if(n<D[v]){D[v]=n;Q.push([n,v])}}}return NaN};
 const C=i=>[COC[i][0]-18,COC[i][1],10],AN=[190,215,20],SANG=[258,268,8],BANG=[206,134,10],TIEM=[495,142,12],BOM=[588,276,12],TU=[182,186,10],SAU=[158,424,14],NHA=[108,142,10];
 // [viec, cho, gio lam, khong som hon, tre nhat]
 const lu=(ds,ten,g)=>ds.map(i=>[ten+' '+(i+1),C(i),GIO_LU,g?DAT_LU[0]:0,g?DAT_LU[1]:LU_TRE]);
 const kich={
  'chi lo ao':[['bang tin',BANG],['cho an sang',AN,0,6,14],['xem sang an',SANG,0,'+1.5'],['co Ba',TIEM],['may bom',BOM],['cho an chieu',AN,0,14,21],['chai',AN],['xem sang an',SANG,0,'+1.5'],['tu dien',TU],['chu Sau',SAU],['ve nha',NHA]],
  'lo ao va 5 lu':[['bang tin',BANG],['cho an sang',AN,0,6,14],...lu([0,1,2,3,4],'keo',0),['may bom',BOM],['co Ba',TIEM],['xem sang an',SANG,0,'+1.5'],['cho an chieu',AN,0,14,21],['chai',AN],...lu([4,3,2,1,0],'dat',1),['xem sang an',SANG,0,'+1.5'],['tu dien',TU],['chu Sau',SAU],['ve nha',NHA]]};
 const out={v:{}};for(const nh of['cham','vua','nhanh'])for(const t in kich){let h=6,p=[108,142],an=0,ban=0,cho=0;datNhip(nh);const L=[];for(const[v,c,g=0,som=0,tre=24]of kich[t]){const d=di(p,c)/(DI*mauGap())/GIAY_MOI_GIO[nh];h+=d;ban+=d+g;const s=som=='+1.5'?an+1.5:som;if(h<s){cho+=s-h;h=s}h+=g;if(/cho an/.test(v))an=h;L.push([v,h,h-g>tre]);p=c}out.v[nh+' | '+t]={L,ban,cho,h}}return out}'''
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=os.environ.get('CHROME') or None,args=['--no-sandbox']);q=b.new_page();q.goto(PAGE,wait_until='domcontentloaded');r=q.evaluate(DO)['v'];b.close()
g=lambda h:f'{int(h)}:{int(h%1*60):02d}'
for t,x in r.items():
    print(f"\n{t}: di va lam {x['ban']:.1f} gio, dung cho {x['cho']:.1f} gio, ve toi nha {g(x['h'])}")
    if t.startswith('vua'):print('  '+', '.join(f"{v} {g(h)}{' TRE' if s else ''}" for v,h,s in x['L']))
    else:print('  tre:',[v for v,_,s in x['L'] if s] or 'khong')

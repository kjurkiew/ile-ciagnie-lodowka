{
const $=i=>document.getElementById(i),TERAZ=new Date().getFullYear(),nf=(n,d=0)=>n.toLocaleString('pl-PL',{minimumFractionDigits:d,maximumFractionDigits:d,useGrouping:'always'}).replace(/ /g,'\u00a0');
const zl=n=>nf(Math.round(n))+'\u00a0zł',esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');
const lim=(x,a,b)=>Math.min(b,Math.max(a,x));
/* ---- model zużycia ---- */
const EEI=[[1954,150],[1975,140],[1985,125],[1992,102],[2004,62],[2015,39],[2021,34],[2026,31]];
const eeiRok=r=>{r=lim(r,1954,2026);let i=EEI.findIndex(p=>p[0]>=r);if(i<1)return EEI[0][1];const[a,b]=EEI[i-1],[c,d]=EEI[i];return b+(d-b)*(r-a)/(c-a)};
const zam=(t,V)=>V*({kombi:.27,jedno:.1,sbs:.33,zamrazarka:1}[t]||0);
function saeStare(t,V){const z=zam(t,V),f=V-z;return t=='jedno'?.643*(f+1.55*z)+191:t=='lodowka'||t=='abs'?.233*V+245:t=='zamrazarka'?.5*2.15*V+300:.777*(f+2.15*z)+303}
function saeNowe(t,V,rok){const z=zam(t,V),f=V-z,u=z/V,A=rok>=2010&&t!='jedno'?1.1:1,dwa=t=='kombi'||t=='sbs';
  const C=dwa?(u<=.3?1.3+.87*u:1.87-1.0275*u):t=='jedno'?1.15:1;
  return C*(dwa?1.02:1)*(f/V*(75+V*.12)+A*u*(138+V*2.1*.15))}
const progi=(e,p)=>p.find(x=>e<=x[1])?.[0]||'G';
const PN=[['A',41],['B',51],['C',64],['D',80],['E',100],['F',125]],PS=[['A+++',22],['A++',33],['A+',44],['A',55],['B',75],['C',95],['D',110],['E',125],['F',150]];
const SR={'A+++':20,'A++':29,'A+':40,sA:51,sB:66,sC:86,sD:104,nA:39,nB:47,nC:58,nD:73,nE:91,nF:113,nG:140};
const wiek=r=>1+lim((TERAZ-r)*.01,0,.2);
function licz(s){
  let k;const nom=s.nom&&!s.klasa;
  if(+s.reczne>0)return +s.reczne;
  if(s.typ=='abs'&&!s.klasa)k=lim(60+.25*s.litry,65,100)*8.76;
  else{k=nom?s.nom:s.klasa?SR[s.klasa]/100*(s.klasa[0]=='n'?saeNowe:saeStare)(s.typ,s.litry,s.rok):saeStare(s.typ,s.litry)*eeiRok(s.rok)/100;k*=wiek(s.rok)}
  return k*(s.szron?1.15:1);
}
/* ---- dane ---- */
const NOWE=[{n:'Candy CNCQ2T618AX',k:'A',kwh:110,c:2499,l:355},{n:'TCL RC382BXC0EU',k:'C',kwh:177,c:2100,l:382},{n:'Amica FK2515.4UTX',k:'E',kwh:221,c:1299,l:267}];
const MOD=[[/mi[ńn]sk\D*16/i,{n:'Mińsk 16',rok:1989,typ:'jedno',litry:280,nom:475}],[/mi[ńn]sk|minsk|мінск|минск/i,{n:'Mińsk 15',rok:1985,typ:'jedno',litry:280,nom:602}],
[/mielec|ald|wsk/i,{n:'Mielec ALD-80',rok:1958,typ:'abs',litry:80}],[/silesia/i,{n:'Silesia',rok:1975,typ:'jedno',litry:140}],[/sarat[oó]w/i,{n:'Saratów',rok:1978,typ:'jedno',litry:165}],[/donbas/i,{n:'Donbas',rok:1980,typ:'jedno',litry:240}],[/szron/i,{n:'Szron',rok:1965,typ:'abs',litry:60}],
[/polar/i,{n:'Polar',rok:1990,typ:'kombi',litry:280}]];
const MARKI='Amica,Ardo,Atlant,Beko,Bosch,Candy,Daewoo,Electrolux,Gorenje,Haier,Hisense,Hotpoint,Indesit,Liebherr,LG,Mastercook,MPM,Philips,Privileg,Samsung,Sharp,Siemens,Smeg,TCL,Whirlpool,Zanussi,AEG,Miele'.split(',');
const TYP={kombi:'z zamrażarką',jedno:'jednodrzwiowa',lodowka:'bez zamrażarki',zamrazarka:'zamrażarka',sbs:'side by side',abs:'absorpcyjna'};
const cenaT=t=>t=='C'?1.04:TERAZ>=2027?.96:.97;
let s={q:'Mielec 1958',n:'Mielec ALD-80',rok:1958,typ:'abs',litry:80,klasa:'',reczne:'',szron:false,nom:0,tar:'G',cena:cenaT('G'),nowa:0,nc:2499,nk:110,lat:10,znam:true};
function czytaj(q){
  const m=MOD.find(([r])=>r.test(q)),b=MARKI.find(b=>new RegExp('(^|[^a-z])'+b+'([^a-z]|$)','i').test(q));
  const r=q.match(/(?:^|\D)(19[5-9]\d|20[0-4]\d)(?!\d)/),reszta=r?q.replace(r[1],' '):q;
  const l=reszta.match(/(\d{2,3})\s*(?:l\b|litr)/i)||(/polar/i.test(q)&&reszta.match(/\b([1-3]\d0)\b/));
  const k=q.match(/klas\S*\s*([A-G])(\+{0,3})/i)||q.match(/(?:^|\s)(A)(\+{1,3})(?=\s|$)/i);
  Object.assign(s,{q,klasa:'',reczne:'',nom:0,szron:false,znam:!!(m||b||r||l||k)});
  if(m)Object.assign(s,m[1]);
  else{s.n=b||(q.trim()?'Twoja lodówka':'Lodówka');s.typ='kombi';s.litry=300;if(!r)s.rok=2005}
  if(r)s.rok=lim(+r[1],1954,TERAZ);if(l)s.litry=lim(+l[1],40,700);
  if(s.typ=='kombi'&&!m&&s.rok<1975){s.typ='jedno';if(!l)s.litry=140}
  if(/side/i.test(q)){s.typ='sbs';if(!l)s.litry=530}else if(/zamra[żz]ark/i.test(q)&&!/z zamra/i.test(q)){s.typ='zamrazarka';if(!l)s.litry=180}
  if(l&&m&&+l[1]!=m[1].litry)s.nom=0;
  if(k){const A=k[1].toUpperCase();s.klasa=k[2]?A+k[2]:s.rok>=2021?'n'+A:'EFG'.includes(A)?'':'s'+A}
}
/* ---- słowa ---- */
const lataO=n=>n==1?'1 rok':n%10>1&&n%10<5&&(n%100<12||n%100>14)?n+' lata':n+' lat';
function czas(x){let m=Math.ceil(x*12-1e-6),l=Math.floor(m/12);m%=12;const a=l==1?'roku':l?l+' latach':'',b=m==1?'1 miesiącu':m?m+' miesiącach':'';return [a,b].filter(Boolean).join(' i ')}
const nCena=()=>s.nc/(s.tar=='C'?1.23:1);
/* ---- scena ---- */
const styl=r=>r<1970?'50':r<1996?'80':r<2012?'00':'20';
const cm=(t,l)=>lim({abs:69+l*.2,jedno:60+l*.3,kombi:100+l*.24,lodowka:85+l*.25,zamrazarka:60+l*.45,sbs:178}[t],85,205);
let ost='';
function scena(st,klS,kwh){
  const e=$('kuchnia'),W=e.clientWidth,H=e.clientHeight;if(!W)return;
  const N=NOWE[s.nowa]||{k:progi(s.nk/saeNowe('kombi',355,2026)*100,PN),l:355,n:'Nowa'},key=[W,H,st,s.typ,s.litry,klS,s.nowa,N.k,s.n,s.rok].join();
  if(key!=ost){ost=key;e.setAttribute('viewBox',`0 0 ${W} ${H}`);
    const F=H*.84,G=H*.4,p=H*.76/205,wa=W>820,xs=wa?W/2-Math.min(250,W*.19):W*.2,xn=wa?W/2+Math.min(250,W*.19):W*.8,sm=wa?H/400*1.05:.78;
    const hs=cm(s.typ,s.litry)*p,ws=(s.typ=='sbs'?91:s.typ=='abs'?55:59)*p,hn=cm('kombi',N.l)*p,wn=59.5*p;
    let o=`<rect width="${W}" height="${F}" style="fill:var(--sciana)"/><rect y="${G}" width="${W}" height="${F-G}" style="fill:var(--lamp)"/><rect y="${G}" width="${W}" height="${H*.06}" fill="#fff" opacity=".07"/><rect y="${G-5}" width="${W}" height="5" style="fill:var(--lampc)"/><rect y="${F}" width="${W}" height="${H-F}" style="fill:var(--pod)"/>`;
    const q=(H-F)/2;for(let i=0;i*q*2.2<W+80;i++)for(const j of[0,1])if((i+j)%2)o+=`<path d="M${i*q*2.2-j*q*.6} ${F+j*q}h${q*2.2}l${-q*.6} ${q}h${-q*2.2}z" style="fill:var(--podj)"/>`;
    o+=`<rect y="${F-9}" width="${W}" height="9" style="fill:var(--lampc)"/>`;
    if(wa){const x=Math.max(30,xs-ws/2-W*.24),y=H*.09,w=Math.min(190,xs-ws/2-x-50),h=H*.42;
      if(w>90)o+=`<g><rect x="${x-8}" y="${y-8}" width="${w+16}" height="${h+16}" fill="#fbfbf8"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="light-dark(#a9d4e6,#0d2030)" style="fill:light-dark(#a9d4e6,#0d2030)"/><path d="M${x} ${y+h*.75}q${w*.3}-${h*.22} ${w*.55}-${h*.05}t${w*.45}-${h*.04}v${h*.34}h-${w}z" style="fill:light-dark(#5f9a5a,#1b3a2c)"/><rect x="${x+w*.62}" y="${y+h*.28}" width="${w*.26}" height="${h*.55}" style="fill:light-dark(#dcd3c4,#273540)"/>${[0,1,2,3].map(a=>[0,1].map(b=>`<rect x="${x+w*(.655+b*.11)}" y="${y+h*(.33+a*.12)}" width="${w*.075}" height="${h*.065}" style="fill:light-dark(#7d99a5,${(a+b)%2?'#f2c763':'#16222b'})"/>`).join('')).join('')}<rect x="${x+w/2-3}" y="${y}" width="6" height="${h}" fill="#fbfbf8"/><path d="M${x-14} ${y-14}h${w*.42}q-4 ${h*.6}-${w*.36} ${h*.92}q-${w*.02} 0-${w*.06} 0z" fill="#f6f7f4"/><path d="M${x+w+14} ${y-14}h-${w*.3}q4 ${h*.6} ${w*.24} ${h*.92}h${w*.06}z" fill="#e3e8e6"/>${[0,1,2,3,4].map(n=>`<path d="M${x-14} ${y+h*(.1+n*.16)}h${w*(.41-n*.05)}" stroke="#d9281c" stroke-width="5" opacity=".75"/><path d="M${x+w+14} ${y+h*(.1+n*.16)}h-${w*(.29-n*.035)}" stroke="#d9281c" stroke-width="5" opacity=".6"/>`).join('')}<rect x="${x-24}" y="${y-19}" width="${w+48}" height="6" rx="3" fill="#6b4a33"/><rect x="${x-16}" y="${y+h+8}" width="${w+32}" height="10" fill="#fbfbf8"/></g>`;
      const tx=xn+wn/2+60,tw=Math.min(210,W-tx-30),ty=F-H*.32;
      if(tw>110)o+=`<g><rect x="${tx+6}" y="${ty+8}" width="${tw}" height="14" fill="#000" opacity=".2"/><path d="M${tx+12} ${ty+10}h12l-6 ${F-ty-10}h-7zM${tx+tw-24} ${ty+10}h12l1 ${F-ty-10}h-7z" fill="#5a3a26"/><rect x="${tx}" y="${ty}" width="${tw}" height="14" rx="3" fill="#fbfbf8"/><rect x="${tx}" y="${ty+9}" width="${tw}" height="5" fill="#d9281c"/>${czajnik(tx+tw*.6,ty,H/400*1.15)}<path d="M${tx+tw*.18} ${ty-26}h24v20q0 6-6 6h-12q-6 0-6-6z" fill="#fff"/><path d="M${tx+tw*.18+24} ${ty-21}q11 1 9 8t-9 6" fill="none" stroke="#fff" stroke-width="4"/><rect x="${tx+tw*.18}" y="${ty-26}" width="24" height="4" fill="#1f5f8b"/></g>`;
      const kx=tx+tw*.5;if(tw>110)o+=`<g transform="translate(${kx-34} ${H*.1})"><rect x="4" y="5" width="68" height="84" fill="#000" opacity=".15"/><rect width="68" height="84" fill="#fff"/><rect width="68" height="20" fill="#d9281c"/><text x="34" y="66" text-anchor="middle" font-family="Adventor" font-weight="700" font-size="38" fill="#18242c">${new Date().getDate()}</text></g>`}
    const my=H*.33;
    o+=`<path d="M${W/2-24*sm} ${my+80*sm}V${F-60}M${W/2+24*sm} ${my+80*sm}V${F-60}" style="stroke:var(--lampc)" stroke-width="5"/>`+gniazdko(W/2-24*sm,F-52)+gniazdko(W/2+24*sm,F-52)
     +`<path d="M${W/2-24*sm} ${F-52}Q${(W/2+xs)/2} ${F-6} ${xs+ws/2-4} ${F-22}M${W/2+24*sm} ${F-52}Q${(W/2+xn)/2} ${F-6} ${xn-wn/2+4} ${F-22}" fill="none" stroke="#16191b" stroke-width="3"/>`;
    o+=licznik(W/2,my,sm)+lodowka({x:xs,y:F+6,w:ws,h:hs,styl:st,typ:s.typ=='abs'?'jedno':s.typ,klasa:klS,sk:p*.72})+lodowka({x:xn,y:F+6,w:wn,h:hn,styl:'20',typ:'kombi',klasa:N.k,sk:p*.72});
    const t=(x,a)=>`<text x="${x}" y="${H-13}" text-anchor="middle" font-family="Fira Sans,sans-serif" font-weight="600" font-size="${wa?17:14}" fill="#fff" stroke="#4a1c14" stroke-opacity=".55" stroke-width="3" paint-order="stroke">${esc(a)}</text>`;
    o+=t(xs,`${s.n}, ${s.rok}`)+t(xn,N.k&&NOWE[s.nowa]?N.n.split(' ')[0]+', klasa '+N.k:'Nowa');
    e.innerHTML=o;}
  e.style.setProperty('--obr',lim(1800/kwh,1.2,12)+'s');
  requestAnimationFrame(()=>ustawLicznik(e,kwh));
}
/* ---- wykres ---- */
function wykres(ks,kn){
  const e=$('wyk'),W=e.clientWidth,H=e.clientHeight;if(!W)return;
  const c=nCena(),d=ks-kn,zw=d>0?c/d:99,L=zw<18?lim(Math.ceil(zw*1.7),6,20):20,M=Math.max(ks*L,c+kn*L)*1.04,x=l=>8+l/L*(W-16),y=v=>H-30-v/M*(H-62);
  let o='';for(let l=0;l<=L;l+=L>12?4:2)o+=`<path d="M${x(l)} ${H-30}v6" stroke="#fff"/><text x="${x(l)}" y="${H-7}" text-anchor="${l?l==L?'end':'middle':'start'}">${l?l==L||l+(L>12?4:2)>L?lataO(l):l:'dziś'}</text>`;
  if(zw<L)o+=`<path d="M${x(zw)} ${y(ks*zw)}L${x(L)} ${y(ks*L)}V${y(c+kn*L)}z" fill="#f2b631" opacity=".35"/>`;
  o+=`<path d="M8 ${H-30}h${W-16}" stroke="#fff" opacity=".5"/><path d="M${x(0)} ${y(0)}L${x(L)} ${y(ks*L)}" stroke="#ff9c8c" stroke-width="5" stroke-linecap="round"/><path d="M${x(0)} ${y(c)}L${x(L)} ${y(c+kn*L)}" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`;
  const gora=ks*L>c+kn*L,T=(X,Y,a,t)=>`<text x="${X}" y="${Y}" text-anchor="${a}" style="font-weight:600;font-size:15px" stroke="#174a6e" stroke-width="4" paint-order="stroke">${t}</text>`;
  o+=T(x(L),y(ks*L)+(gora?-12:26),'end','stara: '+zl(ks*L))+T(x(L),y(c+kn*L)+(gora?26:-12),'end','nowa: '+zl(c+kn*L));
  if(zw<L){const X=x(zw),Y=y(ks*zw);o+=`<path d="M${X} ${Y}V${H-30}" stroke="#fff" stroke-dasharray="3 5"/><circle cx="${X}" cy="${Y}" r="8" fill="#f2b631" stroke="#fff" stroke-width="3"/>`+T(lim(X-14,96,W),Y-16,'end','tu się zwraca')}
  e.setAttribute('viewBox',`0 0 ${W} ${H}`);e.innerHTML=o;
}
/* ---- odświeżenie ---- */
const ustaw=(i,v)=>{const e=$(i);if(document.activeElement!==e||e.type=='range')e.value=v};
function rys(){
  const kwh=licz(s),p=s.cena,ks=kwh*p,kn=s.nk*p,c=nCena(),d=ks-kn,zw=c/d,N=NOWE[s.nowa];
  const eN=kwh/saeNowe(s.typ=='abs'?'lodowka':s.typ,s.litry,s.rok)*100,dzis=s.klasa[0]=='n'&&!s.reczne?s.klasa[1]:progi(eN,PN),net=s.tar=='C'?' netto':'';
  const nn=N?`Nowa ${N.n.split(' ')[0]} klasy ${N.k}`:'Nowa';
  $('wynik').innerHTML=`Zjada około <span class="c">${nf(kwh)} kWh</span> rocznie, czyli <span class="c">${zl(ks)}</span>${net}. ${nn} za ${zl(c)} zużyje ${nf(s.nk)} kWh i `+(d<=0?'nie zwróci się nigdy, bo bierze tyle samo albo więcej.':zw>15?`zwróci się dopiero po ${czas(zw)}. Na samym prądzie się nie opłaca.`:zw>8?`zwróci się po ${czas(zw)}. To długo, wymieniaj, gdy stara się zepsuje.`:`zwróci się po <span class="c" style="white-space:normal">${czas(zw)}</span>.`);
  const os=kwh/wiek(s.rok)/saeStare(s.typ,s.litry)*100;
  $('klasy').textContent=`Na dzisiejszej skali to klasa ${dzis}.`+(s.typ!='abs'&&s.rok>=1995&&s.rok<2021&&!s.klasa&&!s.reczne?` W sklepie miała pewnie naklejkę ${progi(os,PS)}, bo skala do 2021 roku była łagodniejsza.`:s.rok<1995?' W jej czasach naklejek z klasami jeszcze nie było.':'')+` Dziennie wychodzi ${nf(kwh/365,2)} kWh, miesięcznie ${zl(ks/12)}.`+(s.typ=='zamrazarka'?' Podpowiadam nowe lodówki, więc przy zamrażarce wpisz cenę i zużycie wybranego modelu.':'');
  $('pas').innerHTML=`<span>${esc(s.n)}, ${s.rok}</span><b>${nf(kwh)} kWh, ${zl(ks)}</b>`;
  $('rozp').textContent=s.znam?`${s.n}, ${s.rok}, ${s.litry} l, ${TYP[s.typ]}`:'Nie znam tej nazwy. Ustaw rocznik i litry pod rysunkiem.';
  ustaw('q',s.q);ustaw('rok',s.rok);ustaw('rokr',s.rok);ustaw('litry',s.litry);ustaw('litryr',s.litry);ustaw('typ',s.typ);ustaw('klasa',s.klasa);ustaw('reczne',s.reczne);$('szron').checked=s.szron;$('t'+s.tar).checked=true;ustaw('cena',nf(s.cena,2));ustaw('nowa',s.nowa);ustaw('ncena',s.nc);ustaw('nkwh',s.nk);ustaw('lat',s.lat);
  $('cenao').textContent=s.tar=='C'?'0,77 zł energia z oferty Taurona i 0,27 zł sieć z opłatami. Wpisz swoją stawkę z faktury.':`Tauron ${TERAZ>=2027?2027:2026}, z dystrybucją i VAT: 0,62 zł energia, reszta to sieć i opłaty. Możesz zmienić.`;
  scena(styl(s.rok),dzis,kwh);wykres(ks,kn);
  $('zwh').textContent=d>0&&zw<=20?`Nowa wychodzi na plus po ${czas(zw)}`:'Nowa nie zwróci się w 20 lat';
  $('lato').textContent=lataO(s.lat);
  const R=[{n:'Zostaje stara',c:0,k:ks},...NOWE.map((m,i)=>({n:`${m.n.split(' ')[0]}, klasa ${m.k}`,c:m.c/(s.tar=='C'?1.23:1),k:m.kwh*p}))];if(s.nowa==3)R.push({n:'Twój wybór',c,k:kn});
  const mx=Math.max(...R.map(r=>r.c+r.k*s.lat));
  $('por').innerHTML=R.map((r,i)=>{const z=r.c/(ks-r.k),u=r.c+r.k*s.lat;return `<div><span>${r.n}<b>${zl(u)}</b></span><i><u style="width:${r.c/mx*100}%"></u><b style="left:${r.c/mx*100}%;width:${r.k*s.lat/mx*100}%"></b></i>${i?`<small>${z>0&&z<40?'zwrot po '+czas(z):'bez zwrotu'}</small>`:''}</div>`}).join('');
}
const wstaw=o=>{const t=o.q;if(o.tar&&o.tar!=s.tar){s.tar=o.tar;s.cena=cenaT(o.tar)}czytaj(t);rys();$('kuchnia').scrollIntoView({block:'center'})};
/* ---- stałe fragmenty ---- */
const wiersz=(a,b,k='')=>`<div class="${k}"><dt>${a}</dt><dd>${b}</dd></div>`;
$('prz').innerHTML=['Mielec 1958','Mińsk 15','Polar 1992','Amica 2006 300 l','Samsung 2018 A++'].map(t=>`<button type="button">${t}</button>`).join('');
$('prz').onclick=e=>{if(e.target.tagName=='BUTTON'){czytaj(e.target.textContent);rys()}};
$('nowa').innerHTML=NOWE.map((m,i)=>`<option value="${i}">${m.n}, klasa ${m.k}, ${m.l} l</option>`).join('')+'<option value="3">Inna, wpiszę sam</option>';
{const m=licz({typ:'jedno',litry:280,rok:1985,nom:602,klasa:''}),p=1.04,a=m*p,b=110*p,c=2499/1.23;
$('c11').innerHTML=wiersz('Energia, oferta Taurona','76,5 gr')+wiersz('Sieć, stawka zmienna','22,8 gr')+wiersz('Opłata jakościowa','3,3 gr')+wiersz('Opłaty OZE i kogeneracyjna','1,0 gr')+wiersz('Razem za kWh','1,04 zł','s')+wiersz(`Mińsk 15, ${nf(m)} kWh`,zl(a)+' rocznie')+wiersz('Candy klasy A, 110 kWh',zl(b)+' rocznie')+wiersz(`Zakup za ${zl(c)} zwraca się po`,czas(c/(a-b)))}
{const p=cenaT('G'),k=80*8.76;$('ALDr').innerHTML=wiersz('80 W przez 24 godziny i 365 dni',nf(k)+' kWh')+wiersz(`Prąd w G11 po ${nf(p,2)} zł`,zl(k*p)+' rocznie')+wiersz('Nowa klasy A, 110 kWh',zl(110*p)+' rocznie')+wiersz('Zostaje w kieszeni',zl((k-110)*p)+' rocznie')+wiersz('Zakup za '+zl(2499)+' zwraca się po',czas(2499/((k-110)*p)),'s')}
$('wstawM').onclick=()=>wstaw({q:'Mińsk 15',tar:'C'});$('wstawA').onclick=()=>wstaw({q:'Mielec 1958',tar:'G'});
$('ald').innerHTML=(()=>{const f=lodowka({x:180,y:446,w:230,h:400,styl:'50',typ:'jedno'});
 return f+`<g><rect x="96" y="92" width="150" height="196" rx="14" fill="#dfeaf0"/><rect x="96" y="92" width="150" height="60" rx="14" fill="#a9d4e6"/><path d="M96 200h150M96 244h150" stroke="#8fa4ae" stroke-width="3"/><path d="M118 200v-22q0-4 4-4h2v-8h8v8h2q4 0 4 4v22z" fill="#fff" stroke="#8fa4ae"/><circle cx="170" cy="190" r="10" fill="#d9281c"/><circle cx="192" cy="190" r="10" fill="#f2b631"/><rect x="118" y="218" width="50" height="26" rx="3" fill="#f2b631"/><path d="M190 244v-26h30v26z" fill="#fff"/><path d="M262 330V104q0-10-10-10h-10" fill="none" stroke="#1f5f8b" stroke-width="7"/><path d="M262 330q0 20-18 20h-20" fill="none" stroke="#d9281c" stroke-width="7"/><path d="M120 350q9-16 18 0t18 0 18 0 18 0 18 0h16" fill="none" stroke="#d9281c" stroke-width="7" stroke-linecap="round"/></g>
 <g font-family="Fira Sans,sans-serif" font-weight="600" font-size="16" style="fill:var(--ink)"><text x="8" y="28">Tu zimno</text><text x="352" y="28" text-anchor="end">Grzałka 80 W, non stop</text></g><path d="M44 36q6 84 66 88" fill="none" style="stroke:var(--ink)" stroke-width="2"/><path d="M322 36q34 240-112 304" fill="none" style="stroke:var(--ink)" stroke-width="2"/>`})();
{const L=[1975,1985,1992,1998,2004,2010,2015,2020].map(r=>({r,k:licz({typ:'kombi',litry:280,rok:r,klasa:''})})),mx=L[0].k;
$('rh').textContent=`Lodówka z 1985 roku zjada ${nf(L[1].k/110)} razy tyle co dzisiejsza klasa A`;
$('rocz').innerHTML=[...L,{r:'Dziś',k:110}].map(o=>`<button type="button" class="${o.r=='Dziś'?'dz':''}" data-r="${o.r}"><strong>${o.r}</strong><span><i style="width:calc((100% - 86px)*${o.k/mx})"></i>${nf(o.k)} kWh</span></button>`).join('');
$('rocz').onclick=e=>{const b=e.target.closest('button');if(b)wstaw({q:b.dataset.r=='Dziś'?'Candy 2026 355 l klasa A':`Lodówka ${b.dataset.r} 280 l`})}}
$('k1').innerHTML=`<rect width="340" height="210" fill="#dfeaf0"/><path d="M0 0h54v210H0z" fill="#b8ccd6"/><path d="M286 0h54v210h-54z" fill="#c9dae2"/><path d="M54 58h232M54 118h232" stroke="#8fa4ae" stroke-width="5"/><path d="M84 58V26q0-6 6-6h2V8h16v12h2q6 0 6 6v32z" fill="#fff" stroke="#8fa4ae"/><rect x="140" y="28" width="74" height="30" rx="5" fill="#f2b631"/><circle cx="246" cy="42" r="16" fill="#d9281c"/><path d="M92 118q4-34 34-34t34 34z" fill="#f7f7f4" stroke="#8fa4ae"/><path d="M190 118v-40h26v40z" fill="#54873f"/><path d="M80 150h206v60H80z" fill="#f4f9fb" stroke="#8fa4ae" stroke-width="2"/><circle cx="140" cy="176" r="17" fill="#ec7424"/><circle cx="176" cy="182" r="14" fill="#54b13f"/><circle cx="212" cy="176" r="18" fill="#d9281c"/><g transform="translate(6 138) skewY(8)"><rect width="66" height="44" fill="#fff" stroke="#18242c" stroke-width="2"/><path d="M8 11h34M8 20h50M8 29h44" stroke="#18242c" stroke-width="3"/><rect x="46" y="6" width="12" height="10" fill="#d9281c"/></g>`;
$('k2').innerHTML=`<rect width="340" height="210" fill="#c3cace"/><rect x="0" width="70" height="210" fill="#e6eaec"/><g transform="translate(96 14)"><rect x="5" y="6" width="150" height="210" fill="#0003"/><rect width="150" height="210" fill="#fff"/><rect width="150" height="20" fill="#1f5f8b"/>${'ABCDEFG'.split('').map((k,i)=>`<path d="M10 ${28+i*15}h${30+i*9}l7 6-7 6H10z" fill="${KOLOR[k]}"/>`).join('')}<path d="M140 88h-30l-9 9 9 9h30z" fill="#18242c"/><text x="124" y="103" text-anchor="middle" font-family="Adventor" font-weight="700" font-size="16" fill="#fff">E</text><text x="75" y="166" text-anchor="middle" font-family="Adventor" font-weight="700" font-size="30" fill="#18242c">221</text><text x="75" y="184" text-anchor="middle" font-family="Fira Sans" font-size="13" font-weight="600" fill="#18242c">kWh/rok</text><ellipse cx="75" cy="162" rx="58" ry="31" fill="none" stroke="#d9281c" stroke-width="4"/></g>`;
$('k3').innerHTML=`<rect width="340" height="210" style="fill:var(--lamp)"/><rect width="340" height="46" fill="#eef1ef"/><rect y="42" width="340" height="5" style="fill:var(--lampc)"/><rect x="120" y="50" width="108" height="140" rx="12" fill="#0004"/><rect x="114" y="44" width="108" height="140" rx="12" fill="#f7f7f4"/><rect x="126" y="56" width="84" height="40" rx="4" fill="#b9c9b2"/><text x="168" y="83" text-anchor="middle" font-family="Fira Sans" font-weight="600" font-size="22" fill="#18242c">11,50</text><circle cx="168" cy="140" r="30" fill="#dcdcd6"/><circle cx="157" cy="140" r="5" fill="#444"/><circle cx="179" cy="140" r="5" fill="#444"/><path d="M168 140q50 0 78 40t94 24" fill="none" stroke="#16191b" stroke-width="9"/><circle cx="168" cy="140" r="23" fill="#22272a"/>`;
/* ---- zdarzenia ---- */
$('q').addEventListener('input',e=>{czytaj(e.target.value);rys()});
const reka=(i,f)=>$(i).addEventListener('input',e=>{if(e.target.value===''&&!['reczne','klasa'].includes(i))return;f(e.target.value);rys()});
const bez=()=>{s.reczne='';s.znam=true};
for(const i of['rok','rokr'])reka(i,v=>{if(+v<1954||+v>TERAZ)return;s.rok=+v;bez()});
for(const i of['litry','litryr'])reka(i,v=>{if(+v<40||+v>700)return;s.litry=+v;s.nom=0;bez()});
reka('typ',v=>{s.typ=v;s.nom=0;if(v=='sbs'&&s.litry<400)s.litry=530;if(v=='abs'&&s.litry>200)s.litry=80;bez()});
reka('klasa',v=>{s.klasa=v;bez()});reka('reczne',v=>s.reczne=v);
$('szron').onchange=e=>{s.szron=e.target.checked;rys()};
for(const t of['G','C'])$('t'+t).onchange=()=>{s.tar=t;s.cena=cenaT(t);rys()};
reka('cena',v=>{v=parseFloat(v.replace(',','.'));if(v>0&&v<20)s.cena=v});reka('nowa',v=>{s.nowa=+v;const m=NOWE[v];if(m){s.nc=m.c;s.nk=m.kwh}});
reka('ncena',v=>{if(+v>0){s.nc=+v;if(NOWE[s.nowa]&&s.nk!=NOWE[s.nowa].kwh)s.nowa=3}});reka('nkwh',v=>{if(+v>0){s.nk=+v;s.nowa=3}});reka('lat',v=>s.lat=+v);
$('wb').onclick=()=>{const k=parseFloat(String($('wk').value).replace(',','.')),d=+$('wd').value;if(!(k>0&&d>0)){$('wk').focus();return}s.reczne=Math.round(k/d*365);$('wiecej').open=true;rys();$('kalkulator').scrollIntoView()};
{const w={};const io=new IntersectionObserver(E=>{for(const e of E)w[e.target.id]=e.isIntersecting;$('pas').classList.toggle('on',!!w.kalkulator&&!w.wynik)});io.observe($('wynik'));io.observe($('kalkulator'))}
const ro=new ResizeObserver(()=>{ost='';rys()});ro.observe($('kuchnia'));ro.observe($('wyk'));
document.fonts?.ready.then(()=>{ost='';rys()});
rys();
}

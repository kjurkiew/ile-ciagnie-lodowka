// Rysunki lodówek i licznika. Używa ich strona i film.
const KOLOR={A:'#0b9a4a',B:'#54b13f',C:'#b7cf2b',D:'#f7e017',E:'#f9b233',F:'#ec7424',G:'#d9281c'};
let _id=0;

function naklejka(x,y,k,s=1){
  if(!k)return '';
  const jasna='CDE'.includes(k);
  return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0h25l10 12-10 12H0z" fill="#0002" transform="translate(1.5 2)"/><path d="M0 0h25l10 12-10 12H0z" fill="${KOLOR[k]}"/><text x="13.5" y="18" text-anchor="middle" font-family="Adventor,sans-serif" font-weight="700" font-size="18" fill="${jasna?'#1b1b1b':'#fff'}">${k}</text></g>`;
}

// x: środek, y: podłoga, w i h w pikselach. styl: 50, 80, 00, 20. typ: jak w kalkulatorze.
function lodowka({x,y,w,h,styl='50',typ='kombi',klasa='',sk=1}){
  const i='l'+(_id++),L=x-w/2,noga=styl=='50'?h*.07:styl=='80'?h*.035:h*.015,H=h-noga,T=y-h,r=n=>n*w;
  const mat={50:['#ffffff','#f1efe8','#c9c8c1'],80:['#fffdf6','#efeadb','#c4bfae'],'00':['#ffffff','#eef0f0','#c3c9cb'],20:['#e3e7e9','#b9c0c4','#7f888d']}[styl];
  const R=styl=='50'?r(.17):styl=='80'?r(.05):r(.035);
  let o=`<defs><linearGradient id="${i}"><stop offset="0" stop-color="${mat[1]}"/><stop offset=".14" stop-color="${mat[0]}"/><stop offset=".62" stop-color="${mat[1]}"/><stop offset="1" stop-color="${mat[2]}"/></linearGradient><linearGradient id="${i}c" x2="0" y2="1"><stop offset="0" stop-color="#fafcfd"/><stop offset=".5" stop-color="#8b959b"/><stop offset="1" stop-color="#d9dfe2"/></linearGradient><clipPath id="${i}p"><rect x="${L}" y="${T}" width="${w}" height="${H}" rx="${R}"/></clipPath></defs>`;
  // cień na ścianie i na podłodze
  o+=`<rect x="${L+r(.1)}" y="${T+r(.09)}" width="${w}" height="${H-r(.05)}" rx="${R}" fill="#000" opacity=".17"/><ellipse cx="${x+r(.08)}" cy="${y}" rx="${r(.62)}" ry="${r(.055)}" fill="#000" opacity=".28"/>`;
  // nogi
  if(styl=='50')o+=[.14,.78].map(p=>`<path d="M${L+r(p)} ${y-noga-3}h${r(.08)}l-${r(.015)} ${noga+3}h-${r(.05)}z" fill="#59605f"/>`).join('');
  else o+=`<rect x="${L+r(.05)}" y="${y-noga-3}" width="${r(.9)}" height="${noga+3}" fill="#34383a"/>`;
  o+=`<rect x="${L}" y="${T}" width="${w}" height="${H}" rx="${R}" fill="url(#${i})"/>`;
  const B=T+H, uch=(yy,hh)=>`<rect x="${L+r(.86)}" y="${yy}" width="${r(.055)}" height="${hh}" rx="${r(.027)}" fill="url(#${i}c)" stroke="#0003" stroke-width=".6"/>`;
  const lin=(yy)=>`<rect x="${L}" y="${yy}" width="${w}" height="${Math.max(2,r(.022))}" fill="#000" opacity=".38"/><rect x="${L}" y="${yy+Math.max(2,r(.022))}" width="${w}" height="1.2" fill="#fff" opacity=".7"/>`;
  if(styl=='50'){
    const c=B-H*.13;
    o+=`<rect x="${L+r(.045)}" y="${T+r(.045)}" width="${r(.91)}" height="${c-T-r(.045)}" rx="${r(.14)}" fill="none" stroke="#000" stroke-opacity=".2" stroke-width="${r(.013)}"/>
    <rect x="${L+r(.075)}" y="${T+r(.12)}" width="${r(.05)}" height="${(c-T)*.7}" rx="${r(.025)}" fill="#fff" opacity=".85"/>
    <rect x="${L+r(.045)}" y="${c}" width="${r(.91)}" height="${r(.02)}" fill="#000" opacity=".22"/>`;
    o+=[0,1,2].map(n=>`<rect x="${L+r(.2)}" y="${c+H*.035+n*H*.026}" width="${r(.6)}" height="${H*.011}" rx="1" fill="#6f7674"/>`).join('');
    const u=T+(c-T)*.4;
    o+=`<rect x="${L+r(.8)}" y="${u-r(.07)}" width="${r(.12)}" height="${r(.34)}" rx="${r(.05)}" fill="url(#${i}c)" stroke="#0004" stroke-width=".7"/><rect x="${L+r(.5)}" y="${u+r(.03)}" width="${r(.39)}" height="${r(.075)}" rx="${r(.037)}" fill="url(#${i}c)" stroke="#0004" stroke-width=".7"/>`;
    o+=`<path d="M${x-r(.17)} ${T+r(.24)}l${r(.17)}-${r(.05)} ${r(.17)} ${r(.05)}-${r(.17)} ${r(.05)}z" fill="url(#${i}c)" stroke="#0004" stroke-width=".7"/>`;
  }else if(styl=='80'){
    o+=`<rect x="${L}" y="${T}" width="${w}" height="${H*.075}" fill="#4b3324" clip-path="url(#${i}p)"/><rect x="${L}" y="${T+H*.075}" width="${w}" height="${r(.025)}" fill="url(#${i}c)"/><rect x="${L+r(.08)}" y="${T+H*.025}" width="${r(.3)}" height="${H*.027}" rx="1" fill="url(#${i}c)"/><circle cx="${L+r(.88)}" cy="${T+H*.038}" r="${r(.03)}" fill="#d9281c"/>`;
    const g=T+H*.075;
    if(typ=='sbs'){o+=`<rect x="${x-1}" y="${g}" width="2.5" height="${B-g}" fill="#000" opacity=".35"/>`}
    const d=typ=='kombi'?g+(B-g)*.27:0;
    if(d)o+=lin(d);
    o+=`<rect x="${L+r(.88)}" y="${(d||g)+H*.04}" width="${r(.07)}" height="${H*.3}" fill="#4b3324"/><rect x="${L+r(.88)}" y="${(d||g)+H*.04}" width="${r(.018)}" height="${H*.3}" fill="#fff" opacity=".35"/>`;
    if(d)o+=`<rect x="${L+r(.88)}" y="${g+H*.05}" width="${r(.07)}" height="${H*.13}" fill="#4b3324"/>`;
    o+=`<rect x="${L+r(.05)}" y="${g+H*.04}" width="${r(.035)}" height="${H*.62}" fill="#fff" opacity=".8"/>`;
  }else{
    const inox=styl=='20';
    if(typ=='sbs'){
      o+=`<rect x="${x-1.5-w*.06}" y="${T}" width="3" height="${H}" fill="#000" opacity=".45"/>`;
      o+=[-.12,.0].map(p=>`<rect x="${x+w*p}" y="${T+H*.2}" width="${w*.025}" height="${H*.5}" rx="2" fill="url(#${i}c)"/>`).join('');
      if(inox)o+=`<rect x="${L+w*.12}" y="${T+H*.3}" width="${w*.16}" height="${H*.17}" rx="3" fill="#23282b"/>`;
    }else if(typ=='kombi'){
      const d=T+H*(inox?.62:.6);
      o+=lin(d);
      if(inox)o+=`<rect x="${L}" y="${d-r(.05)}" width="${w}" height="${r(.05)}" fill="#3a4246" opacity=".75"/><rect x="${L+r(.4)}" y="${T+H*.09}" width="${r(.2)}" height="${r(.075)}" rx="2" fill="#20262a"/><rect x="${L+r(.44)}" y="${T+H*.09+r(.025)}" width="${r(.12)}" height="${r(.022)}" fill="#bfe9f2"/>`;
      else o+=uch(d-H*.24,H*.2)+uch(d+H*.04,H*.13);
    }else o+=uch(T+H*.3,H*.26);
    if(typ=='zamrazarka')o+=`<g stroke="#5a8fb0" stroke-width="${r(.018)}" stroke-linecap="round">${[0,60,120].map(a=>`<path d="M${x-r(.08)} ${T+H*.12}h${r(.16)}" transform="rotate(${a} ${x} ${T+H*.12})"/>`).join('')}</g>`;
    o+=`<rect x="${L+r(.06)}" y="${T+H*.03}" width="${r(.05)}" height="${H*.5}" fill="#fff" opacity="${inox?.45:.9}"/>`;
  }
  // prawa ścianka w cieniu
  o+=`<rect x="${L+r(.955)}" y="${T}" width="${r(.045)}" height="${H}" fill="#000" opacity=".1" clip-path="url(#${i}p)"/>`;
  o+=naklejka(L+r(.16),T+H*(styl=='50'?.27:.17),klasa,sk);
  return `<g>${o}</g>`;
}

// Licznik indukcyjny. Cyfry obraca ustawLicznik().
function licznik(x,y,s=1,ile=4){
  const c=24,W=ile*c,i='m'+(_id++);
  return `<g transform="translate(${x} ${y}) scale(${s})" class="licznik"><defs><clipPath id="${i}"><rect x="${-W/2}" y="-14" width="${W}" height="30"/></clipPath><clipPath id="${i}t"><rect x="-44" y="36" width="88" height="9"/></clipPath></defs>
  <path d="M-62 -62q0-16 16-16h92q16 0 16 16v118q0 6-4 11l-9 18q-3 6-10 6h-78q-7 0-10-6l-9-18q-4-5-4-11z" fill="#000" opacity=".2" transform="translate(8 8)"/>
  <path d="M-62 -62q0-16 16-16h92q16 0 16 16v118q0 6-4 11l-9 18q-3 6-10 6h-78q-7 0-10-6l-9-18q-4-5-4-11z" fill="#22272a"/>
  <path d="M-58 -61q0-13 13-13h88" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="2.5" stroke-linecap="round"/>
  <rect x="-54" y="-66" width="108" height="122" rx="9" fill="#eef0ec"/>
  <text x="0" y="-44" text-anchor="middle" font-family="Fira Sans,sans-serif" font-weight="500" font-size="13" fill="#22272a">kWh rocznie</text>
  <rect x="${-W/2-4}" y="-32" width="${W+8}" height="40" rx="3" fill="#101314"/>
  <g transform="translate(0 -13)" clip-path="url(#${i})">${Array.from({length:ile},(_,n)=>`<rect x="${-W/2+n*c+1}" y="-14" width="${c-2}" height="30" fill="${n%2?'#2b3134':'#24292c'}"/><g class="beben" data-n="${n}">${[0,1,2,3,4,5,6,7,8,9,10].map(d=>`<text x="${-W/2+n*c+c/2}" y="${9+d*32}" text-anchor="middle" font-family="Fira Sans,sans-serif" font-weight="600" font-size="24" fill="#fff">${d%10}</text>`).join('')}</g>`).join('')}</g>
  <rect x="-46" y="34" width="92" height="13" rx="2" fill="#6d7678"/><g clip-path="url(#${i}t)"><rect x="-44" y="37" width="88" height="7" fill="#d5dadb"/><rect class="tarcza" x="-6" y="37" width="12" height="7" fill="#d9281c"/></g>
  <text x="0" y="26" text-anchor="middle" font-family="Fira Sans,sans-serif" font-size="9" fill="#5a6265">220 V 50 Hz</text>
  <circle cx="-34" cy="76" r="4" fill="#8b959b"/><circle cx="34" cy="76" r="4" fill="#8b959b"/></g>`;
}
function ustawLicznik(el,n){
  const b=[...el.querySelectorAll('.beben')],t=String(Math.min(Math.round(n),10**b.length-1)).padStart(b.length,'0');
  b.forEach((g,i)=>g.style.transform=`translateY(${-32*t[i]}px)`);
}
function gniazdko(x,y,s=1){return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-10" y="-10" width="20" height="20" rx="3" fill="#0003" transform="translate(2 2)"/><rect x="-10" y="-10" width="20" height="20" rx="3" fill="#f7f7f4"/><circle r="7" fill="#dcdcd6"/><circle cx="-2.6" r="1.3" fill="#444"/><circle cx="2.6" r="1.3" fill="#444"/></g>`}
function czajnik(x,y,s=1){return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-26-30q0-26 26-26t26 26" fill="none" stroke="#3a2a20" stroke-width="5" stroke-linecap="round"/><path d="M24-20l20-14 5 4-20 24z" fill="#d99a16"/><path d="M-30 0q-6-36 14-40h32q20 4 14 40z" fill="#f2b631"/><path d="M12-40h4q20 4 14 40h-14q8-26-4-40z" fill="#c98c12"/><path d="M-22-8q-3-18 6-26" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".7"/><rect x="-17" y="-44" width="34" height="6" rx="3" fill="#c98c12"/><circle cy="-48" r="4.5" fill="#3a2a20"/><g fill="#d9281c"><circle cx="-6" cy="-19" r="4"/><circle cx="1" cy="-23" r="4"/><circle cx="7" cy="-17" r="4"/><circle cx="0" cy="-13" r="4"/></g><circle cx="0" cy="-18" r="2.6" fill="#fff"/></g>`}

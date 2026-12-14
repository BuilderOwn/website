{
const BL=[['tear','Tear-off and disposal',32,'sq',.17],['shing','Shingles and accessories',35,'sq',.43],['under','Underlayment, ice & water',32,'sq',.14],['flash','Flashing and venting',1,'lot',.10],['labor','Labor and clean-up',32,'sq',.16]];
const mkLines=(p,c)=>BL.map(([k,n,q,u,s])=>({k,n,q,u,up:p*s/q,uc:c*s/q}));
const S={
  opts:[
    {id:'e',name:'Essentials',tag:'A solid, clean replacement',lines:mkLines(14850,10450),bul:['Architectural shingles','Synthetic underlayment, ice & water at eaves and valleys','Ridge venting']},
    {id:'w',name:'Storm Guard',tag:'Built for hail and heavy snow',lines:mkLines(18400,12600),bul:['Class 4 impact-resistant shingles','Premium synthetic underlayment, W-valley metal','Lifetime pipe flashings','Ask your insurer: some discount Class 4 roofs']},
    {id:'p',name:'Storm Guard Plus',tag:'Roof and gutters done at once',lines:mkLines(23900,16300),bul:['Everything in Storm Guard','New 6" seamless gutters and downspouts','Upgraded ridge vent and attic airflow check']}
  ],
  pb:[{k:'layer2',n:'Second layer tear-off',u:'sq',up:45,uc:28},{k:'osb',n:'Replace decking, 7/16" OSB',u:'sheet',up:85,uc:52},{k:'chimflash',n:'Chimney flashing kit',u:'each',up:450,uc:180},{k:'drip',n:'Drip edge upgrade',u:'lf',up:3.5,uc:1.6}],
  addons:[
    {id:'g',name:'Micro-mesh gutter guards',d:'Keeps needles and leaves out for good',price:1600,cost:800,on:false},
    {id:'s',name:'Replace 2 skylights',d:'New flashing kits while the roof is open',price:1900,cost:1100,on:false},
    {id:'i',name:'Attic insulation top-off',d:'Blown in to R-49',price:1450,cost:850,on:false},
    {id:'d',name:'Remove and reset satellite dish',d:'Re-aimed and sealed',price:250,cost:80,on:false},
    {id:'c1',name:'Remove chimney and deck over',d:'Added for your home',price:1850,cost:1110,on:false,custom:true,ok:true}
  ],
  plans:[
    {id:'p12',name:'12 months same as cash',apr:0,n:12,fee:6,on:true,promo:true},
    {id:'p120',name:'10 years',apr:7.99,n:120,fee:4,on:true},
    {id:'p180',name:'15 years',apr:9.99,n:180,fee:2,on:true}
  ],
  blocks:[['found','What we found (photos)',1],['options','Options',1],['compare','Compare options',1],['addons','Add-ons',1],['notes','Project notes',1],['pay','How you pay',1],['color','Pick your color',1],['warranty','Warranty',1],['reviews','Reviews',1]],
  cmp:[
    {l:'Shingle',v:{e:'Architectural',w:'Class 4 impact-rated',p:'Class 4 impact-rated'},on:1,h:{}},
    
    {l:'Underlayment',v:{e:'Synthetic',w:'Premium synthetic',p:'Premium synthetic'},on:1,h:{}},
    {l:'Pipe flashings',v:{e:'Standard boots',w:'Lifetime',p:'Lifetime'},on:1,h:{}},
    {l:'Valleys',v:{e:'Open',w:'W-valley metal',p:'W-valley metal'},on:1,h:{}},
    {l:'Gutters',v:{e:'Keep existing',w:'Keep existing',p:'New 6" seamless'},on:1,h:{}},
    {l:'Tear-off and clean-up',v:{e:'Included',w:'Included',p:'Included'},on:1,h:{}},
    {l:'Workmanship warranty',v:{e:'5 years',w:'10 years',p:'10 years'},on:1,h:{}}
  ],
  warr:[
    {n:'Workmanship, 5 years',k:'Workmanship',t:'5 years',tr:'Once, to the next owner',s:'If a leak comes from how we installed it, we fix it free.',ver:'2026-11',at:['e']},
    {n:'Workmanship, 10 years',k:'Workmanship',t:'10 years',tr:'Once, to the next owner',s:'Same coverage as the 5-year, for twice as long.',ver:'2026-11',at:['w','p','g','s']},
    {n:'Shingle warranty, standard',k:'Manufacturer',t:'Limited lifetime',tr:'Per the maker\'s terms',s:'Covers manufacturing defects in the shingles. We register it for you.',ver:'Maker',at:['e']},
    {n:'Shingle warranty, Class 4',k:'Manufacturer',t:'Limited lifetime',tr:'Per the maker\'s terms',s:'Covers manufacturing defects in the shingles. We register it for you.',ver:'Maker',at:['w','p']}
  ],
  colors:[['Weathered Wood','#6f6253','#8a7c6a'],['Charcoal','#3b3e43','#55595f'],['Pewter','#6c727a','#8a9098'],['Driftwood','#7d6d5c','#9b8b78'],['Black Oak','#2a2622','#433d36'],['Desert Tan','#9a8466','#b49d7d']],
  discs:[{t:'w',l:'Price match',a:400},{t:'w',l:'Neighbor referral',a:250}],
  okd:{},asked:false,
  df:{t:'w',r:'',c:'',m:'flat'},dmsg:'',
  notes:[{k:'home',x:"We'll remove and reset your satellite dish and re-aim it.",saved:true,ok:true},{k:'internal',x:'Wants to start after January 5.',ok:true},{k:'crew',x:'Dog in the backyard. Keep the side gate closed.',ok:true}],
  nk:'home',scOpt:'w',addOpen:null,depAmt:null,depMsg:'',appStatus:'Not sent',
  role:'sales',nums:false,dev:'phone',
  sel:'w',show:'monthly',pay:'finance',plan:'p180',color:'Weathered Wood',agree:false,signed:false,
  cfg:{lead:'monthly',lineTotals:false,lineQty:false,lineUnit:false,badge:'w',expDays:30,headline:'p180',feeMode:'absorb',depMode:'pct',depPct:50,depFixed:1000,depEdit:true,depMin:10,depMax:50,depFin:'none',cashDisc:3,floor:'margin',floorPct:20,discShow:'line',allPlace:'summary',diffOnly:false,warrFull:'1',hl:'#ad5f1a',noteOK:false,customCostPct:60,
    lender:'Your lender',appUrl:'https://builderown.com/demo/',appBtn:'Apply for financing',appNote:"Checking your rate won't affect your credit score.",appWhere:'both',
    reasons:['Winter install discount','Price match','Neighbor referral','Repeat customer'],
    req:{tear:true,labor:true},
    snips:[{k:'home',x:"We'll remove and reset your satellite dish and re-aim it."},{k:'home',x:"We'll tarp your landscaping and run a magnet sweep for nails when we're done."},{k:'home',x:"Your existing gutters stay in place; we reseal any we disturb."},{k:'crew',x:'Dog in the backyard. Keep the side gate closed.'},{k:'internal',x:'Homeowner prefers texts over calls.'}],
    roles:{sales:{profit:'never',flat:true,pct:true,margin:false,final:false,max:5,lines:true,custom:'free'},office:{profit:'never',flat:true,pct:true,margin:false,final:true,max:10,lines:true,custom:'free'}}}
};
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const f=n=>(n<-.5?'−':'')+'$'+Math.abs(Math.round(n)).toLocaleString('en-US');
const opt=id=>S.opts.find(o=>o.id===id);
const ROLE={sales:'Sales rep',office:'Office',owner:'Owner'},MN={flat:'$ off',pct:'% off',margin:'Margin slider',final:'Final price'},KN={home:'Homeowner',internal:'Internal',crew:'Crew'};
const TG=[['e','Essentials'],['w','Storm Guard'],['p','Storm Guard Plus'],['all','Whole proposal']];
const tname=t=>TG.find(x=>x[0]===t)[1];
/* money */
const L=o=>o.lines.reduce((s,l)=>s+l.q*l.up,0);
const C=o=>o.lines.reduce((s,l)=>s+l.q*l.uc,0);
const offOf=t=>S.discs.filter(d=>d.t===t).reduce((s,d)=>s+d.a,0);
const fin1=o=>L(o)-offOf(o.id);
const onAdd=()=>S.addons.filter(a=>a.on);
const addT=()=>onAdd().reduce((s,a)=>s+a.price,0);
const addC=()=>onAdd().reduce((s,a)=>s+a.cost,0);
const selTotal=()=>fin1(opt(S.sel))+addT()-offOf('all');
const plans=()=>S.plans.filter(p=>p.on);
const plan=id=>plans().find(p=>p.id===id)||plans()[0];
const fin=(P,p)=>S.cfg.feeMode==='pass'?P/(1-p.fee/100):P;
const pmt=(P,p)=>{if(p.promo||p.apr===0)return P/p.n;const r=p.apr/1200;return P*r/(1-Math.pow(1+r,-p.n))};
const mo=(P,p)=>pmt(fin(P,p),p);
const yrs=p=>p.n%12?p.n+' months':(p.n/12)+(p.n===12?' year':' years');
const disc=(P,p)=>p.promo?`0% if paid in full in ${p.n} months · ${f(fin(P,p))} financed`:`${p.apr}% APR · ${yrs(p)} · ${f(fin(P,p))} financed`;
const head=()=>plan(S.cfg.headline);
/* permissions and guardrails */
const perm=()=>S.role==='owner'?{profit:'allowed',flat:true,pct:true,margin:true,final:true,max:100,lines:true,custom:'free',owner:true}:S.cfg.roles[S.role];
const canSee=()=>perm().profit==='allowed'&&S.nums;
const methods=()=>['flat','pct','margin','final'].filter(m=>perm()[m]&&(m!=='margin'||canSee()));
const listOf=t=>t==='all'?fin1(opt(S.sel))+addT():L(opt(t));
const costOf=t=>t==='all'?C(opt(S.sel))+addC():C(opt(t));
const floorFor=t=>{const c=costOf(t);return S.cfg.floor==='cost'?c:S.cfg.floor==='margin'?c/(1-S.cfg.floorPct/100):0};
const overLimit=t=>!perm().owner&&offOf(t)/listOf(t)>perm().max/100+1e-9;
const discWait=t=>overLimit(t)&&(S.okd[t]||0)<offOf(t);
function trim(){['e','w','p','all'].forEach(t=>{if(perm().owner)return;let guard=20;while(listOf(t)-offOf(t)<floorFor(t)-.5&&guard--){const ds=S.discs.filter(d=>d.t===t);if(!ds.length)break;const d=ds[ds.length-1],need=floorFor(t)-(listOf(t)-offOf(t));d.a=Math.max(0,Math.floor(d.a-need));if(d.a<=0)S.discs.splice(S.discs.indexOf(d),1)}})}
function due(){const P=selTotal(),p=plan(S.plan);
  if(S.pay==='cash')return{tot:P*(1-S.cfg.cashDisc/100),P,label:'Check or bank transfer'};
  if(S.pay==='card'||!p)return{tot:P,P,label:'Card'};
  return{tot:fin(P,p),P,p,m:mo(P,p),label:p.name}}
const depRule=t=>S.cfg.depMode==='pct'?t*S.cfg.depPct/100:S.cfg.depMode==='fixed'?Math.min(S.cfg.depFixed,t):0;
const financedNoDep=()=>S.pay==='finance'&&S.cfg.depFin==='none';
function deposit(d){if(financedNoDep())return 0;return S.depAmt!=null&&S.cfg.depEdit?S.depAmt:depRule(d.tot)}
const until=()=>{const d=new Date();d.setDate(d.getDate()+(+S.cfg.expDays||30));return d.toLocaleDateString('en-US',{month:'long',day:'numeric'})};
const hlOn=(r,id)=>{const h=r.h[id]||'auto';return h==='on'||(h==='auto'&&id!=='e'&&r.v[id]!==r.v.e)};
const homeNotes=()=>S.notes.filter(n=>n.k==='home'&&n.ok);
function waitList(){const w=[];
  TG.forEach(([t,n])=>{if(discWait(t))w.push(`Discount on ${n} is over your ${perm().max}% limit`)});
  S.opts.forEach(o=>o.lines.forEach(l=>{if(l.custom&&!l.ok)w.push(`Custom line "${l.n}" on ${o.name}`)}));
  S.addons.forEach(a=>{if(a.custom&&!a.ok)w.push(`Custom add-on "${a.name}"`)});
  S.notes.forEach(n=>{if(!n.ok)w.push(`Homeowner note "${n.x.slice(0,40)}${n.x.length>40?'…':''}"`)});
  return w}

function house(){return `<svg viewBox="0 0 900 230" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
<defs><linearGradient id="sky@@" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cfe0f2"/><stop offset="1" stop-color="#eef3f9"/></linearGradient>
<pattern id="sh@@" width="14" height="9" patternUnits="userSpaceOnUse"><rect width="14" height="9" fill="#5d5247"/><path d="M0 8.5H14M7 0V8.5" stroke="#4a4139" stroke-width="1"/></pattern></defs>
<rect width="900" height="230" fill="url(#sky@@)"/>
<path d="M0 170 L120 120 L250 150 L380 110 L520 146 L660 104 L780 140 L900 116 V230 H0Z" fill="#b9c9db"/>
<rect x="0" y="206" width="900" height="24" fill="#8fae7a"/>
<rect x="355" y="146" width="190" height="62" fill="#efe9df"/><rect x="355" y="146" width="190" height="6" fill="#d8cfc1"/>
<path d="M339 150 L417 96 L499 96 L561 150Z" fill="url(#sh@@)"/><path d="M339 150 L417 96 L423 96 L349 150Z" fill="#00000022"/>
<path d="M417 96 H499" stroke="#3a322b" stroke-width="3"/>
<rect x="379" y="162" width="30" height="24" fill="#9db3c8" stroke="#fff" stroke-width="3"/><rect x="491" y="162" width="30" height="24" fill="#9db3c8" stroke="#fff" stroke-width="3"/>
<rect x="437" y="162" width="26" height="46" fill="#1d2c42"/>
<path d="M339 150 H561" stroke="#ad5f1a" stroke-width="3"/>
<ellipse cx="600" cy="182" rx="26" ry="30" fill="#5f8550"/><rect x="597" y="192" width="6" height="16" fill="#5b4636"/>
<ellipse cx="270" cy="190" rx="18" ry="20" fill="#6d9160"/></svg>`}
function shot(k){const rows=[...Array(9)].map((_,r)=>[...Array(12)].map((_,c)=>`<rect x="${c*36+(r%2?-18:0)}" y="${r*18}" width="34" height="16" rx="2" fill="${['#5f564c','#665c51','#585047'][(r*7+c*3)%3]}"/>`).join('')).join('');
  const mark=[['<path d="M150 70 l40 -6 l4 14 l-40 6z" fill="#7b6f62" transform="rotate(-8 170 75)"/>',170,74],['<circle cx="210" cy="78" r="5" fill="#2e2924"/><circle cx="232" cy="92" r="4" fill="#2e2924"/><circle cx="196" cy="98" r="4" fill="#2e2924"/>',214,88],['<rect x="186" y="52" width="40" height="52" rx="6" fill="#383330"/><path d="M196 60 l8 30" stroke="#c9c0b4" stroke-width="2"/>',206,78]][k];
  return `<svg viewBox="0 0 400 150" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="400" height="150" fill="#4d453d"/>${rows}${mark[0]}<circle cx="${mark[1]}" cy="${mark[2]}" r="38" fill="none" stroke="#ff7a1a" stroke-width="4"/><path d="M${mark[1]+60} ${mark[2]-44} L${mark[1]+32} ${mark[2]-22}" stroke="#ff7a1a" stroke-width="4" stroke-linecap="round"/></svg>`}
function linesHTML(o){const c=S.cfg;if(!c.lineTotals&&!c.lineQty&&!c.lineUnit)return '';
  const k=c.discShow==='line'?1:fin1(o)/L(o);
  return `<div class="lines">${o.lines.map(l=>{const t=l.q*l.up*k;const bits=[c.lineQty?`${l.q} ${l.u}`:'',c.lineUnit?`${f(l.up*k)} / ${l.u}`:''].filter(Boolean).join(' · ');
    return `<div class="ln"><span>${esc(l.n)}</span><span>${c.lineTotals?f(t):''}</span>${bits?`<small>${bits}</small>`:''}</div>`}).join('')}</div>`}
const appBtn=(cls='')=>`<a class="pq ${cls}" href="${esc(S.cfg.appUrl)}" target="_blank" rel="noopener">${esc(S.cfg.appBtn)}</a>`;

const B={
found:()=>`<div class="sec"><h3>What we found</h3><div class="ph">${[['Lifted shingles on the north slope. Wind has broken the seal.',0],['Hail bruising along the ridge.',1],['Cracked pipe boot. This is the source of the stain in your attic.',2]].map(([c,k])=>`<figure>${shot(k)}<figcaption>${c}</figcaption></figure>`).join('')}</div></div>`,
options:()=>{const hp=head(),m=S.show==='monthly'&&hp,line=S.cfg.discShow==='line';
 return `<div class="sec"><h3>Choose your roof</h3><div class="pseg">${['monthly','total'].map(v=>`<button data-act="show" data-v="${v}" class="${S.show===v?'on':''}">${v==='monthly'?'Monthly':'Total'}</button>`).join('')}</div><div class="opts">
 ${S.opts.map(o=>{const ap=S.cfg.allPlace==='option',P=fin1(o)-(ap?offOf('all'):0),ds=S.discs.filter(d=>d.t===o.id||(ap&&d.t==='all'));return `<div class="opt ${S.sel===o.id?'on':''}" data-act="sel" data-v="${o.id}">${S.cfg.badge===o.id?'<span class="badge">Most chosen</span>':''}<span class="chk"></span>
 <h4>${o.name}</h4><p class="tg">${o.tag}</p>
 ${m?`<div class="big">${f(mo(P,hp))}<small>/mo</small></div><div class="alt">or ${f(P)} total</div><div class="disc">${disc(P,hp)}</div>`:`<div class="big">${f(P)}</div>${hp?`<div class="alt">or from ${f(mo(P,hp))}/mo</div><div class="disc">${disc(P,hp)}</div>`:''}`}
 ${line&&ds.length?`<div class="was"><s>${f(L(o))}</s> ${ds.map(d=>`${esc(d.l)} ${f(-d.a)}`).join(' · ')}</div>`:''}
 <ul>${o.bul.map(b=>`<li>${b}</li>`).join('')}${o.lines.filter(l=>l.custom||l.added).map(l=>`<li>${esc(l.n)}</li>`).join('')}</ul>${linesHTML(o)}</div>`}).join('')}</div></div>`},
compare:()=>{const rows=S.cmp.filter(r=>r.on&&(!S.cfg.diffOnly||new Set(S.opts.map(o=>r.v[o.id])).size>1));if(!rows.length)return '';const hl=S.cfg.hl;
 return `<div class="sec"><h3>Compare</h3><div class="scroll"><table class="cmp"><thead><tr><th><span style="position:absolute;left:-9999px">Feature</span></th>${S.opts.map(o=>`<th class="${S.sel===o.id?'hi':''}">${o.name.replace(' Plus','+')}</th>`).join('')}</tr></thead><tbody>
 ${rows.map(r=>`<tr><td>${esc(r.l)}</td>${S.opts.map(o=>hlOn(r,o.id)?`<td class="up" style="background:color-mix(in srgb,${hl} 16%,#fff);box-shadow:inset 3px 0 0 ${hl}">${esc(r.v[o.id])}</td>`:`<td>${esc(r.v[o.id])}</td>`).join('')}</tr>`).join('')}</tbody></table></div></div>`},
addons:()=>{const hp=head();return `<div class="sec"><h3>Add to your project</h3>${S.addons.map(a=>`<div class="tog ${a.on?'on':''}" data-act="addon" data-v="${a.id}" role="switch" aria-checked="${a.on}"><b>${esc(a.name)}</b><span class="sw"></span><small>${esc(a.d)}</small><span class="pr">+${f(a.price)}${hp?` · +${f(mo(a.price,hp))}/mo`:''}</span></div>`).join('')}</div>`},
notes:()=>{const ns=homeNotes();if(!ns.length)return '';return `<div class="sec"><h3>Notes for your project</h3><ul class="pnotes">${ns.map(n=>`<li>${esc(n.x)}</li>`).join('')}</ul><p class="fine">These notes are part of your agreement.</p></div>`},
pay:()=>{const P=selTotal(),ps=plans(),where=S.cfg.appWhere;
 return `<div class="sec"><h3>How do you want to pay?</h3><div class="pays">
 ${ps.length?`<div class="pay ${S.pay==='finance'?'on':''}" data-act="pay" data-v="finance"><b>Monthly payments</b><span class="r">from ${f(Math.min(...ps.map(p=>mo(P,p))))}/mo</span><small>${S.cfg.depFin==='none'?'No deposit. ':''}Subject to credit approval.</small></div>`:''}
 <div class="pay ${S.pay==='cash'?'on':''}" data-act="pay" data-v="cash"><b>Check or bank transfer</b><span class="r">${f(P*(1-S.cfg.cashDisc/100))}</span><small>${+S.cfg.cashDisc?`Save ${f(P*S.cfg.cashDisc/100)} (${S.cfg.cashDisc}%)`:'Pay the total'}</small></div>
 <div class="pay ${S.pay==='card'?'on':''}" data-act="pay" data-v="card"><b>Credit or debit card</b><span class="r">${f(P)}</span><small>Deposit by card now, balance by card at completion</small></div></div>
 ${S.pay==='finance'&&ps.length?`<div class="plans">${ps.map(p=>`<div class="plan ${plan(S.plan).id===p.id?'on':''}" data-act="plan" data-v="${p.id}"><b>${p.name}</b><span class="r">${f(mo(P,p))}/mo</span><small>${disc(P,p)}${p.promo?'. Interest may be charged from the start date if not paid in full.':''}</small></div>`).join('')}</div>
 ${where!=='after'?`${appBtn()}<p class="fine">${esc(S.cfg.appNote)}</p>`:''}<p class="fine">Financing through ${esc(S.cfg.lender)}, subject to credit approval. Sample rates.</p>`:''}</div>`},
color:()=>`<div class="sec"><h3>Pick your shingle color</h3><div class="sws">${S.colors.map(([n,a,b])=>`<button class="swc ${S.color===n?'on':''}" data-act="color" data-v="${n}"><svg viewBox="0 0 90 54" preserveAspectRatio="none"><rect width="90" height="54" fill="${a}"/>${[0,1,2].map(r=>[0,1,2,3].map(c=>`<rect x="${c*24+(r%2?-12:0)}" y="${r*18}" width="22" height="16" fill="${(r+c)%2?b:a}"/>`).join('')).join('')}</svg>${n}</button>`).join('')}</div><p class="fine">Not sure? We'll bring full-size samples to your door. Sample colors.</p></div>`,
warranty:()=>{const keys=[S.sel,...onAdd().map(a=>a.id)];const ws=S.warr.filter(w=>w.at.some(k=>keys.includes(k)));if(!ws.length)return '';
 return `<div class="sec"><h3>Your warranty</h3><div class="wr">${ws.map(w=>`<div><b>${esc(w.t)}</b><span>${esc(w.n)}</span><small>${esc(w.s)}</small><small>Transfers: ${esc(w.tr)}</small>${S.cfg.warrFull==='1'?`<details><summary>Read the full warranty</summary>${w.k==='Workmanship'?'We warrant that the work listed on your Proposal, and on any written change orders, is free from defects in workmanship. A workmanship defect is a leak or failure caused by the way we installed that work…':'The shingle maker\'s full terms attach to your agreement and are registered in your name after install.'} <i>Version ${esc(w.ver)}</i></details>`:''}</div>`).join('')}</div></div>`},
reviews:()=>`<div class="sec"><h3>What neighbors say</h3><div class="slot">Your latest Google reviews appear here, pulled live from your business profile. None are shown in this sample.</div></div>`};
function cover(){return `<div class="cv">${house()}<div class="txt"><div><p class="co">Tallow Creek Contracting</p><h2>Your new roof, Garcia family</h2></div><p class="ad">1482 E Sample Ln, Anytown · Proposal #1024</p>
<div class="rep"><div class="av">SR</div><div><b>Sam Rivera</b><br><small>Your project lead · (555) 010-0142</small></div></div><p class="good">Prices good until ${until()}</p></div></div>`}
function signHTML(){const d=due(),o=opt(S.sel),dep=deposit(d),line=S.cfg.discShow==='line',ns=homeNotes().length;
 return `<div class="sec b-sign"><h3>Review and sign</h3><div class="sum">
 ${line?`<div><span>${o.name}</span><span>${f(L(o))}</span></div>${S.discs.filter(x=>x.t===o.id||(S.cfg.allPlace==='option'&&x.t==='all')).map(x=>`<div class="dsc"><span>${esc(x.l)}</span><span>${f(-x.a)}</span></div>`).join('')}`:`<div><span>${o.name}</span><span>${f(fin1(o)-offOf('all'))}</span></div>`}
 ${onAdd().map(a=>`<div><span>${esc(a.name)}</span><span>${f(a.price)}</span></div>`).join('')}
 ${line&&S.cfg.allPlace!=='option'?S.discs.filter(x=>x.t==='all').map(x=>`<div class="dsc"><span>${esc(x.l)}</span><span>${f(-x.a)}</span></div>`).join(''):''}
 ${S.pay==='cash'&&+S.cfg.cashDisc?`<div class="dsc"><span>Check discount</span><span>${f(d.tot-d.P)}</span></div>`:''}
 ${d.p&&S.cfg.feeMode==='pass'&&d.tot!==d.P?`<div><span>Financing plan fee</span><span>${f(d.tot-d.P)}</span></div>`:''}
 <div><span>Color</span><span>${S.color}</span></div><div><span>Paying by</span><span>${d.label}</span></div>
 ${ns?`<div><span>Project notes</span><span>${ns} in your agreement</span></div>`:''}
 <div class="tot"><span>Total</span><span>${f(d.tot)}</span></div>
 ${d.m?`<div><span>Monthly</span><span>${f(d.m)}/mo</span></div>`:''}
 <div><span>Due at signing</span><span>${dep?f(dep):'$0'}</span></div></div>
 ${S.signed?`<p style="margin:16px 0 4px;font-size:13px;color:var(--pm)">Signed ${new Date().toLocaleDateString('en-US',{month:'short',day:'numeric'})}</p><div class="sig">Maria Garcia</div>
 <div class="done"><b>You're on the schedule.</b> ${S.pay==='finance'?'Next: finish your loan application (about 5 minutes). We order materials once it\'s approved.':dep?`Next: pay your ${f(dep)} deposit by card or bank transfer to lock in your date.`:'We\'ll call within one business day to set your date.'}${S.pay==='finance'&&S.cfg.appWhere!=='pay'?appBtn('fill'):''}</div>
 <p class="fine"><a href="#" data-act="unsign" style="color:var(--pm)">Reset the demo</a></p>`
 :`<label class="agree"><input type="checkbox" data-act="agree" ${S.agree?'checked':''}> I've read the agreement, the warranty and my right to cancel within 3 business days.</label><button class="signb" data-act="sign" ${S.agree?'':'disabled'}>Sign and get on the schedule</button>`}</div>`}
function phoneHTML(){const d=due(),o=opt(S.sel);
 return cover()+`<div class="pg"><div class="main">${S.blocks.filter(b=>b[2]).map(b=>B[b[0]]()).join('')}</div><aside class="side">${signHTML()}</aside></div>`+
 `<div class="bar"><div>${o.name}${onAdd().length?' + add-ons':''}<b>${d.m&&S.show==='monthly'?f(d.m)+'/mo':f(d.tot)}</b></div><button data-act="tosign">${S.signed?'Signed':'Review and sign'}</button></div>`}
function renderPhones(){const h=phoneHTML();$$('.phone').forEach((p,i)=>p.innerHTML=h.replaceAll('@@','_'+i))}

/* rep console */
function renderNums(){const el=$('#numscard');
 el.innerHTML=perm().profit==='allowed'?`<div class="row" style="justify-content:space-between;flex-wrap:nowrap"><div><h3>Show my numbers</h3><p class="sub" style="margin:0">Off on every new quote.</p></div><input type="checkbox" id="nums" ${S.nums?'checked':''} aria-label="Show my numbers"></div>`
 :`<p class="hid" style="margin:0">Cost and margin are hidden for ${ROLE[S.role].toLowerCase()}s.</p>`}
function renderScope(){const p=perm(),o=opt(S.scOpt),sees=canSee();
 let h=`<div class="row" style="margin-bottom:6px"><label class="lbl">Option<select id="scopt">${S.opts.map(x=>`<option value="${x.id}" ${x.id===o.id?'selected':''}>${x.name}</option>`).join('')}</select></label><span class="big2" style="font-size:20px;margin-left:auto">${f(L(o))}</span></div>
 <div class="scroll"><table class="mx"><thead><tr><th>Line</th><th>Qty</th><th class="n">Total</th>${sees?'<th class="n">Cost</th>':''}<th></th></tr></thead><tbody>${o.lines.map((l,i)=>{const req=S.cfg.req[l.k];
  return `<tr><td>${esc(l.n)}${l.custom?` <span class="flag ${l.ok?'nt':''}">${l.ok?'Custom':'Custom, waiting on OK'}</span>`:''}</td><td style="white-space:nowrap"><input type="number" min="0" step="1" value="${l.q}" data-qty="${o.id}:${i}" ${p.lines?'':'disabled'} aria-label="Quantity"> ${l.u}</td><td class="n">${f(l.q*l.up)}</td>${sees?`<td class="n">${f(l.q*l.uc)}</td>`:''}<td>${req?'<span class="hid">Required</span>':p.lines||l.custom?`<button class="ibtn" data-act="lrm" data-v="${o.id}:${i}" aria-label="Remove ${esc(l.n)}">✕</button>`:''}</td></tr>`}).join('')}</tbody></table></div>`;
 const can=[p.lines?['pb','Price book']:null,p.custom!=='no'?['cu','Custom']:null].filter(Boolean);
 if(S.addOpen&&S.addOpen!=='pick'&&!can.some(c=>c[0]===S.addOpen))S.addOpen=null;
 if(can.length)h+=S.addOpen?`<div class="row" style="margin-top:14px"><span class="hid">Add a</span><div class="seg" role="group" aria-label="Line item type">${can.map(([k,n])=>`<button data-act="addmode" data-v="${k}" class="${S.addOpen===k?'on':''}">${n} line</button>`).join('')}</div><button class="lk" data-act="addmode" data-v="">Cancel</button></div>`:`<button class="btn" data-act="addmode" data-v="${can.length===1?can[0][0]:'pick'}" style="margin-top:14px">+ Add line item</button>`;
 if(S.addOpen==='pb')h+=`<div class="row bot" style="margin-top:12px"><label class="lbl">Item<select id="pbsel">${S.pb.map((x,i)=>`<option value="${i}">${esc(x.n)} (${f(x.up)}/${x.u})</option>`).join('')}</select></label><label class="lbl">Qty<input type="number" id="pbq" value="1" min="1" class="w90"></label><label class="lbl">Add to<select id="pbto"><option value="one">This option</option><option value="all">All options</option></select></label><button class="btn" data-act="pbadd">Add</button></div>`;
 if(S.addOpen==='cu'){h+=`<div class="row bot" style="margin-top:12px"><label class="lbl" style="flex:1 1 220px">Description<input type="text" id="cln" placeholder="e.g. Remove chimney and deck over"></label><label class="lbl">Price<input type="number" id="clp" min="0" class="w120"></label>${sees?'<label class="lbl">Cost<input type="number" id="clc" min="0" class="w120"></label>':''}</div>
 <div class="row bot" style="margin-top:8px"><label class="lbl">Type<select id="clt"><option value="inc">Included in the price</option><option value="opt">Optional add-on</option></select></label><label class="lbl">Add to<select id="clto"><option value="one">This option</option><option value="all">All options</option></select></label><button class="btn" data-act="cladd">Add custom line</button></div>
 <p class="hid" style="margin:8px 0 0">${p.custom==='ok'?'Custom lines need the owner\'s OK before sending.':'Goes straight onto this proposal. It isn\'t added to the price book.'}${sees?'':` Cost is assumed at ${S.cfg.customCostPct}% of price for reports.`}</p><p class="err" id="clerr"></p>`}
 const ca=S.addons.filter(a=>a.custom);
 if(ca.length)h+=`<h4>Custom add-ons on this proposal</h4><ul class="dl">${ca.map(a=>`<li><span>${esc(a.name)} · ${f(a.price)}${a.ok?'':' <span class="flag">Waiting on OK</span>'}</span><button class="btn sm" data-act="carm" data-v="${a.id}">Remove</button></li>`).join('')}</ul>`;
 $('#scope').innerHTML=h}
function amtFromForm(){const t=S.df.t,base=listOf(t)-offOf(t),v=$('#dval')?+$('#dval').value:NaN;
 if(S.df.m==='margin'){const r=$('#drng');if(!r)return 0;return base-costOf(t)/(1-r.value/100)}
 if(isNaN(v))return 0;return S.df.m==='flat'?v:S.df.m==='pct'?listOf(t)*v/100:base-v}
function renderDform(){const p=perm(),ms=methods();if(!ms.includes(S.df.m))S.df.m=ms[0]||'';
 $('#dsub').textContent=p.owner?'You aren\'t limited by the floor or a discount limit.':`Up to ${p.max}% off without the owner's OK, counting every discount on the same option.`;
 if(!ms.length){$('#dform').innerHTML='<p class="hid">Your role can\'t discount.</p>';return}
 const t=S.df.t,base=listOf(t)-offOf(t),c=costOf(t);let inp='';
 if(S.df.m==='flat')inp=`<label class="lbl">Dollars off<input type="number" id="dval" min="0" step="1" placeholder="0" class="w120"></label>`;
 if(S.df.m==='pct')inp=`<label class="lbl">Percent off list<input type="number" id="dval" min="0" max="100" step="0.1" placeholder="0" class="w120"></label>`;
 if(S.df.m==='final')inp=`<label class="lbl">Final price<input type="number" id="dval" min="0" step="1" placeholder="${Math.round(base)}" class="w120"></label>`;
 if(S.df.m==='margin'){const lo=p.owner?0:Math.max(0,1-c/Math.max(floorFor(t),c)),hi=1-c/base;inp=`<label class="lbl" style="flex:1 1 240px">Margin <span id="drngv">${(hi*100).toFixed(1)}%</span><input type="range" id="drng" min="${(lo*100).toFixed(1)}" max="${(hi*100).toFixed(1)}" step="0.1" value="${(hi*100).toFixed(1)}"></label>`}
 $('#dform').innerHTML=`<div class="row bot"><label class="lbl">Apply to<select id="dtgt">${TG.map(([k,n])=>`<option value="${k}" ${k===t?'selected':''}>${n}</option>`).join('')}</select></label>
 <label class="lbl">Label<select id="dlab"><option value="">Pick one</option>${S.cfg.reasons.map(r=>`<option ${S.df.r===r?'selected':''}>${esc(r)}</option>`).join('')}<option value="__c" ${S.df.r==='__c'?'selected':''}>Custom…</option></select></label>
 ${S.df.r==='__c'?`<label class="lbl">Custom label<input type="text" id="dcus" value="${esc(S.df.c)}" placeholder="e.g. Veteran discount"></label>`:''}</div>
 <div class="seg" role="group" aria-label="Discount method" style="margin:12px 0">${ms.map(m=>`<button data-act="meth" data-v="${m}" class="${m===S.df.m?'on':''}">${MN[m]}</button>`).join('')}</div>
 <div class="row bot">${inp}<button class="btn pri" data-act="dadd">Add discount</button></div>`}
function renderDstat(){const t=S.df.t,L0=listOf(t),cur=L0-offOf(t),c=costOf(t),p=perm(),pend=amtFromForm(),after=cur-Math.max(0,pend);
 if($('#drngv')&&$('#drng'))$('#drngv').textContent=(+$('#drng').value).toFixed(1)+'%';
 const flags=[];if(offOf(t)){if(p.owner)flags.push('<span class="flag okf">Owner, no limit</span>');else if(!overLimit(t))flags.push('<span class="flag okf">Within your limit</span>');else if((S.okd[t]||0)>=offOf(t))flags.push('<span class="flag okf">Approved by the owner</span>');else flags.push(`<span class="flag">Over your ${p.max}% limit</span>`)}
 $('#dstat').innerHTML=`<div class="stat"><div class="hid">${tname(t)}</div><div class="big2">${offOf(t)||pend>0?`<s>${f(L0)}</s>`:''}${f(pend>0?after:cur)}</div>
 <div class="hid">${offOf(t)?`${f(-offOf(t))} applied (${(offOf(t)/L0*100).toFixed(1)}%)`:'No discount yet'}${pend>0?` · this one ${f(-pend)}`:''}${canSee()?` · cost ${f(c)} · margin ${(((pend>0?after:cur)-c)/(pend>0?after:cur)*100).toFixed(1)}%`:''}</div>
 ${S.dmsg?`<div class="err">${S.dmsg}</div>`:''}<div class="row">${flags.join('')}</div></div>`;
 $('#dlist').innerHTML=S.discs.map((d,i)=>`<li><span><b>${esc(d.l)}</b> ${f(-d.a)} · ${tname(d.t)}</span><button class="btn sm" data-act="drm" data-v="${i}">Remove</button></li>`).join('')}
function renderDep(){const d=due(),el=$('#depcard');
 if(financedNoDep()){el.innerHTML='<p class="hid" style="margin:0">Financed: no deposit. The lender funds the job.</p>';return}
 const rule=depRule(d.tot),cur=deposit(d),mn=d.tot*S.cfg.depMin/100,mx=d.tot*S.cfg.depMax/100;
 if(!S.cfg.depEdit){el.innerHTML=`<p style="margin:0"><b>${f(cur)}</b> <span class="hid">set by the owner's rule</span></p>`;return}
 el.innerHTML=`<div class="row bot"><label class="lbl">Due at signing<input type="number" id="depin" min="0" step="1" value="${Math.round(cur)}" class="w120"></label><button class="lk" data-act="depreset">Use the default (${f(rule)})</button></div><p class="hid" style="margin:8px 0 0">Allowed: ${f(mn)} to ${f(mx)} (${S.cfg.depMin}% to ${S.cfg.depMax}% of ${f(d.tot)}).</p><p class="err" id="deperr">${S.depMsg}</p>`}
function renderNotes(){const snips=S.cfg.snips.filter(s=>s.k===S.nk);
 $('#notecard').innerHTML=`<div class="seg" role="group" aria-label="Note type">${['home','internal','crew'].map(k=>`<button data-act="nk" data-v="${k}" class="${S.nk===k?'on':''}">${KN[k]}</button>`).join('')}</div>
 <p class="hid" style="margin:8px 0 0">${S.nk==='home'?'Prints on the proposal and in the agreement.':S.nk==='crew'?'Goes to the work order.':'Only the office and owner see it.'}</p>
 ${snips.length?`<div class="snips">${snips.map(s=>`<button data-act="nsnip" data-v="${S.cfg.snips.indexOf(s)}">+ ${esc(s.x)}</button>`).join('')}</div>`:''}
 <div class="row bot" style="margin-top:6px"><label class="lbl" style="flex:1 1 260px">Write a note<textarea id="ntext" rows="2" placeholder="Type a note"></textarea></label><button class="btn" data-act="nadd">Add note</button></div>
 <ul class="dl">${S.notes.map((n,i)=>`<li><span><span class="ntag k-${n.k}">${KN[n.k]}</span> ${esc(n.x)}${n.ok?'':' <span class="flag">Waiting on OK</span>'}</span><button class="btn sm" data-act="nrm" data-v="${i}">Remove</button></li>`).join('')}</ul>`}
function renderFin(){$('#fincard').innerHTML=`<div class="row"><button class="btn" data-act="appsend">Text the application link</button><span class="hid">${esc(S.cfg.lender)} · ${esc(S.cfg.appUrl)}</span></div>
 <div class="seg" role="group" aria-label="Application status" style="margin-top:12px">${['Not sent','Sent','Applied','Approved','Declined'].map(s=>`<button data-act="appst" data-v="${s}" class="${S.appStatus===s?'on':''}">${s}</button>`).join('')}</div>`}
function renderWaits(){const w=waitList(),sb=$('#sendbtn');sb.disabled=w.length>0;
 $('#waits').innerHTML=w.length?`<div class="waits"><b>Before sending, the owner needs to OK:</b><ul>${w.map(x=>`<li>${esc(x)}</li>`).join('')}</ul><div class="row">${S.asked?'<span class="flag">Asked the owner</span>':'<button class="btn sm" data-act="ask">Ask the owner for OK</button>'}<button class="lk" data-act="approve">Approve as owner (demo)</button></div></div>`:''}
function renderRep(){renderNums();renderScope();renderDform();renderDstat();renderDep();renderNotes();renderFin();renderWaits()}

/* owner setup */
function renderPerm(){const R=S.cfg.roles,cols=['sales','office'];
 const ck=(k,lab,dis)=>`<tr><td>${lab}</td>${cols.map(r=>{const d=dis&&dis(r);return `<td class="c"><input type="checkbox" data-role="${r}" data-k="${k}" ${R[r][k]&&!d?'checked':''} ${d?'disabled':''} aria-label="${ROLE[r]}: ${lab}"></td>`}).join('')}</tr>`;
 const sel=(k,lab,opts)=>`<tr><td>${lab}</td>${cols.map(r=>`<td><select data-role="${r}" data-k="${k}" aria-label="${ROLE[r]}: ${lab}">${opts.map(([v,n])=>`<option value="${v}" ${R[r][k]===v?'selected':''}>${n}</option>`).join('')}</select></td>`).join('')}</tr>`;
 $('#perm').innerHTML=`<thead><tr><th></th>${cols.map(r=>`<th class="c">${ROLE[r]}</th>`).join('')}</tr></thead><tbody>
 ${sel('profit','Cost and margin',[['never','Never'],['allowed','Allowed']])}
 ${ck('flat','Discount: $ off')}${ck('pct','Discount: % off')}${ck('margin','Discount: margin slider',r=>R[r].profit!=='allowed')}${ck('final','Discount: type final price')}
 <tr><td>Max off without your OK</td>${cols.map(r=>`<td class="c" style="white-space:nowrap"><input type="number" data-role="${r}" data-k="max" value="${R[r].max}" min="0" max="50" aria-label="${ROLE[r]} max discount"> %</td>`).join('')}</tr>
 ${ck('lines','Add, remove and change price book lines')}
 ${sel('custom','Custom line items',[['no','Not allowed'],['ok','Allowed, needs your OK'],['free','Allowed']])}</tbody>`}
function renderBlocks(){const lk=n=>`<div class="blk lock"><span>${n}</span><em>stays put</em></div>`;
 $('#blocks').innerHTML=lk('Cover and your rep')+`<div id="dz">${S.blocks.map((b,i)=>`<div class="blk" data-key="${b[0]}"><button class="hd" data-drag aria-label="Drag ${b[1]} (or use arrow keys)">⠿</button><span>${b[1]}</span><input type="checkbox" data-blk="${b[0]}" ${b[2]?'checked':''} aria-label="Show ${b[1]}"></div>`).join('')}</div>`+lk('Review, sign and deposit')}
function renderReq(){const all=[...BL.map(([k,n])=>({k,n})),...S.pb.map(x=>({k:x.k,n:x.n}))];
 $('#reqtab').innerHTML=`<thead><tr><th>Price book line</th><th class="c">Required</th></tr></thead><tbody>${all.map(x=>`<tr><td>${esc(x.n)}</td><td class="c"><input type="checkbox" data-req="${x.k}" ${S.cfg.req[x.k]?'checked':''} aria-label="${esc(x.n)} required"></td></tr>`).join('')}</tbody>`}
function hbtn(r,i,id){const h=r.h[id]||'auto',on=hlOn(r,id);return `<button class="hb ${h==='auto'?'':h} ${on?'on':''}" style="${on?`background:${S.cfg.hl}`:''}" data-act="hcyc" data-v="${i}:${id}" title="Highlight: ${h}${h==='auto'?(on?' (on)':' (off)'):''}">${h==='auto'?'Auto':h==='on'?'On':'Off'}</button>`}
function renderCmp(){$('#cmped').innerHTML=`<thead><tr><th class="c">Show</th><th>Row</th>${S.opts.map(o=>`<th>${o.name.replace(' Plus','+')}</th>`).join('')}<th></th></tr></thead><tbody>${S.cmp.map((r,i)=>`<tr><td class="c"><input type="checkbox" data-cmp="${i}" data-k="on" ${r.on?'checked':''} aria-label="Show row"></td><td><input type="text" data-cmp="${i}" data-k="l" value="${esc(r.l)}" aria-label="Row name"></td>${S.opts.map(o=>`<td><div class="cv2"><input type="text" data-cmp="${i}" data-k="${o.id}" value="${esc(r.v[o.id])}" aria-label="${o.name}">${o.id==='e'?'':hbtn(r,i,o.id)}</div></td>`).join('')}<td><button class="ibtn" data-act="crm" data-v="${i}" aria-label="Remove row">✕</button></td></tr>`).join('')}</tbody>`}
function paintHb(){$$('#cmped .hb').forEach(b=>{const[i,id]=b.dataset.v.split(':'),r=S.cmp[+i],on=hlOn(r,id);b.classList.toggle('on',on);b.style.background=on?S.cfg.hl:''})}
const WC=[['e','Essentials'],['w','Storm Guard'],['p','Storm Guard+'],['g','Gutter guards'],['s','Skylights'],['i','Insulation'],['d','Dish']];
function renderWarr(){$('#wlib').innerHTML=S.warr.map((w,i)=>`<div class="wlib"><label>Name<input type="text" data-w="${i}" data-k="n" value="${esc(w.n)}"></label><label>Type<select data-w="${i}" data-k="k">${['Workmanship','Manufacturer','Product'].map(k=>`<option ${w.k===k?'selected':''}>${k}</option>`).join('')}</select></label><label>Term<input type="text" data-w="${i}" data-k="t" value="${esc(w.t)}"></label>
 <label class="full">What the homeowner reads<textarea rows="2" data-w="${i}" data-k="s">${esc(w.s)}</textarea></label><label>Transfers<input type="text" data-w="${i}" data-k="tr" value="${esc(w.tr)}"></label><label>Full text<input type="text" value="Version ${esc(w.ver)}" disabled></label><label>&nbsp;<button class="btn sm" data-act="wrm" data-v="${i}">Remove</button></label></div>`).join('');
 $('#wmx').innerHTML=`<thead><tr><th>Warranty</th>${WC.map(([,n])=>`<th class="c">${n}</th>`).join('')}</tr></thead><tbody>${S.warr.map((w,i)=>`<tr><td>${esc(w.n)}</td>${WC.map(([k,n])=>`<td class="c"><input type="checkbox" data-wat="${i}:${k}" ${w.at.includes(k)?'checked':''} aria-label="${esc(w.n)} covers ${n}"></td>`).join('')}</tr>`).join('')}</tbody>`}
function renderSnips(){$('#snipEd').innerHTML=`<div class="scroll"><table class="mx"><thead><tr><th>Type</th><th>Saved note</th><th></th></tr></thead><tbody>${S.cfg.snips.map((s,i)=>`<tr><td><select data-snip="${i}" data-k="k" aria-label="Note type">${['home','internal','crew'].map(k=>`<option value="${k}" ${s.k===k?'selected':''}>${KN[k]}</option>`).join('')}</select></td><td><input type="text" data-snip="${i}" data-k="x" value="${esc(s.x)}" aria-label="Saved note"></td><td><button class="ibtn" data-act="snrm" data-v="${i}" aria-label="Remove saved note">✕</button></td></tr>`).join('')}</tbody></table></div>`}
function renderPlans(){$('#plans').innerHTML=`<thead><tr><th>Show</th><th>Plan</th><th>APR %</th><th>Months</th><th>Fee %</th></tr></thead><tbody>${S.plans.map(p=>`<tr><td><input type="checkbox" data-plan="${p.id}" data-k="on" ${p.on?'checked':''} aria-label="Offer ${p.name}"></td><td>${p.name}</td><td><input type="number" data-plan="${p.id}" data-k="apr" value="${p.apr}" step="0.01" min="0" ${p.promo?'disabled':''}></td><td><input type="number" data-plan="${p.id}" data-k="n" value="${p.n}" min="6" max="240"></td><td><input type="number" data-plan="${p.id}" data-k="fee" value="${p.fee}" step="0.5" min="0" max="20"></td></tr>`).join('')}</tbody>`;
 $('#c-head').innerHTML=plans().map(p=>`<option value="${p.id}" ${p.id===S.cfg.headline?'selected':''}>${p.name}</option>`).join('')||'<option>No plans on</option>'}
function all(){trim();renderPhones();renderRep()}
function setDev(v){S.dev=v;$$('.devs button').forEach(b=>b.classList.toggle('on',b.dataset.v===v));const d=$('#homedev');d.classList.toggle('tab-f',v==='tab');d.classList.toggle('pc-f',v==='pc');$('#homegrid').classList.toggle('wide',v!=='phone')}
function tab(v){$$('.tabs button').forEach(b=>b.setAttribute('aria-selected',b.dataset.v===v));['home','rep','owner'].forEach(k=>$('#v-'+k).hidden=k!==v);window.scrollTo({top:0})}
function addDiscount(){const t=S.df.t,p=perm(),lab=S.df.r==='__c'?S.df.c.trim():S.df.r,a=Math.round(amtFromForm());
 if(!lab){S.dmsg='Pick a label, or choose Custom and type one.';return}
 if(!(a>0)){S.dmsg='Enter an amount.';return}
 const after=listOf(t)-offOf(t)-a,fl=floorFor(t);
 if(!p.owner&&after<fl-.5){S.dmsg=canSee()?`That's below the lowest price allowed (${f(Math.ceil(fl))}).`:'That\'s below the lowest price allowed.';return}
 S.discs.push({t,l:lab,a});S.dmsg='';S.df.r='';S.df.c=''}
function addLine(to,mk){(to==='all'?S.opts:[opt(S.scOpt)]).forEach(o=>o.lines.push(mk()))}

/* drag and drop for page sections (pointer events, works by touch) */
let drag=null;
document.addEventListener('pointerdown',e=>{const h=e.target.closest('[data-drag]');if(!h)return;e.preventDefault();const row=h.closest('.blk');drag={row,dz:$('#dz')};row.classList.add('drag')});
document.addEventListener('pointermove',e=>{if(!drag)return;const rows=[...drag.dz.children].filter(r=>r!==drag.row);const nx=rows.find(r=>{const b=r.getBoundingClientRect();return e.clientY<b.top+b.height/2});drag.dz.insertBefore(drag.row,nx||null)});
function endDrag(){if(!drag)return;drag.row.classList.remove('drag');const order=[...drag.dz.children].map(r=>r.dataset.key);S.blocks.sort((a,b)=>order.indexOf(a[0])-order.indexOf(b[0]));drag=null;renderPhones()}
document.addEventListener('pointerup',endDrag);document.addEventListener('pointercancel',endDrag);
document.addEventListener('keydown',e=>{const h=e.target.closest&&e.target.closest('[data-drag]');if(!h||!['ArrowUp','ArrowDown'].includes(e.key))return;e.preventDefault();const k=h.closest('.blk').dataset.key,i=S.blocks.findIndex(b=>b[0]===k),j=i+(e.key==='ArrowUp'?-1:1);if(j<0||j>=S.blocks.length)return;[S.blocks[i],S.blocks[j]]=[S.blocks[j],S.blocks[i]];renderBlocks();renderPhones();$(`#dz [data-key="${k}"] [data-drag]`).focus()});

document.addEventListener('click',e=>{const t=e.target.closest('[data-act]');if(!t)return;const a=t.dataset.act,v=t.dataset.v;
 if(a==='agree'){S.agree=t.checked;renderPhones();return}
 if(t.tagName==='A')e.preventDefault();
 if(a==='tab'){tab(v);return}
 if(a==='dev'){setDev(v);return}
 if(a==='hand'){S.nums=false;all();setDev('tab');tab('home');return}
 if(a==='newq'){S.nums=false;S.discs=[];S.okd={};S.asked=false;S.dmsg='';S.depAmt=null;S.depMsg='';$('#repmsg').hidden=true;all();return}
 if(a==='sel'){S.sel=v;S.depAmt=null}
 if(a==='show')S.show=v;
 if(a==='addon'){const x=S.addons.find(x=>x.id===v);x.on=!x.on;S.depAmt=null}
 if(a==='pay')S.pay=v;
 if(a==='plan')S.plan=v;
 if(a==='color')S.color=v;
 if(a==='sign')S.signed=true;
 if(a==='unsign'){S.signed=false;S.agree=false}
 if(a==='tosign'){t.closest('.screen').querySelector('.b-sign')?.scrollIntoView({behavior:'smooth',block:'start'});return}
 if(a==='repmsg'){const m=$('#repmsg');m.textContent=v;m.hidden=false;return}
 if(a==='addmode'){S.addOpen=v||null;renderScope();return}
 if(a==='meth'){S.df.m=v;S.dmsg='';renderDform();renderDstat();return}
 if(a==='dadd')addDiscount();
 if(a==='drm')S.discs.splice(+v,1);
 if(a==='ask'){S.asked=true;renderWaits();return}
 if(a==='approve'){TG.forEach(([k])=>S.okd[k]=offOf(k));S.opts.forEach(o=>o.lines.forEach(l=>l.ok=true));S.addons.forEach(x=>x.ok=true);S.notes.forEach(n=>n.ok=true);S.asked=false}
 if(a==='lrm'){const[o,i]=v.split(':');opt(o).lines.splice(+i,1)}
 if(a==='pbadd'){S.addOpen=null;const x=S.pb[+$('#pbsel').value],q=Math.max(1,+$('#pbq').value||1);addLine($('#pbto').value,()=>({k:x.k,n:x.n,q,u:x.u,up:x.up,uc:x.uc,added:true}))}
 if(a==='cladd'){const n=$('#cln').value.trim(),pr=+$('#clp').value,cc=$('#clc')?+$('#clc').value:NaN,p=perm();
  if(!n||!(pr>0)){$('#clerr').textContent='Add a description and a price.';return}
  if(canSee()&&!(cc>=0&&$('#clc').value!=='')){$('#clerr').textContent='Add your cost too.';return}
  S.addOpen=null;const cost=canSee()?cc:pr*S.cfg.customCostPct/100,ok=p.custom==='free';
  if($('#clt').value==='opt')S.addons.push({id:'c'+Date.now(),name:n,d:'Added for your home',price:pr,cost,on:true,custom:true,ok});
  else addLine($('#clto').value,()=>({k:'c'+Date.now(),n,q:1,u:'each',up:pr,uc:cost,custom:true,ok}))}
 if(a==='carm'){S.addons=S.addons.filter(x=>x.id!==v)}
 if(a==='depreset'){S.depAmt=null;S.depMsg=''}
 if(a==='nk'){S.nk=v;renderNotes();return}
 if(a==='nsnip'){const s=S.cfg.snips[+v];S.notes.push({k:s.k,x:s.x,saved:true,ok:true})}
 if(a==='nadd'){const x=$('#ntext').value.trim();if(!x)return;S.notes.push({k:S.nk,x,ok:!(S.nk==='home'&&S.cfg.noteOK&&!perm().owner)})}
 if(a==='nrm')S.notes.splice(+v,1);
 if(a==='appsend'){S.appStatus='Sent';const m=$('#repmsg');m.textContent='Sample only. Would text the application link to the homeowner.';m.hidden=false}
 if(a==='appst')S.appStatus=v;
 if(a==='hcyc'){const[i,id]=v.split(':'),r=S.cmp[+i],h=r.h[id]||'auto';r.h[id]=h==='auto'?'on':h==='on'?'off':'auto';renderCmp()}
 if(a==='crm'){S.cmp.splice(+v,1);renderCmp()}
 if(a==='cmpadd'){S.cmp.push({l:'New row',v:{e:'',w:'',p:''},on:1,h:{}});renderCmp()}
 if(a==='wadd'){S.warr.push({n:'New warranty',k:'Product',t:'1 year',tr:'No',s:'What it covers, in one plain sentence.',ver:'draft',at:[]});renderWarr()}
 if(a==='wrm'){S.warr.splice(+v,1);renderWarr()}
 if(a==='snipadd'){S.cfg.snips.push({k:'home',x:'New saved note'});renderSnips()}
 if(a==='snrm'){S.cfg.snips.splice(+v,1);renderSnips()}
 all()});
document.addEventListener('change',e=>{const t=e.target;
 if(t.dataset.qty){const[o,i]=t.dataset.qty.split(':');opt(o).lines[+i].q=Math.max(0,+t.value||0);S.depAmt=null;all()}});
document.addEventListener('input',e=>{const t=e.target,id=t.id;
 if(t.dataset.qty)return;
 if(id==='role'){S.role=t.value;S.nums=false;S.dmsg='';all();return}
 if(id==='nums'){S.nums=t.checked;renderScope();renderDform();renderDstat();return}
 if(id==='scopt'){S.scOpt=t.value;renderScope();return}
 if(id==='dtgt'){S.df.t=t.value;S.dmsg='';renderDform();renderDstat();return}
 if(id==='dlab'){S.df.r=t.value;S.dmsg='';renderDform();renderDstat();if(t.value==='__c')$('#dcus')?.focus();return}
 if(id==='dcus'){S.df.c=t.value;return}
 if(id==='dval'||id==='drng'){S.dmsg='';renderDstat();return}
 if(id==='depin'){const d=due(),v=+t.value,mn=d.tot*S.cfg.depMin/100,mx=d.tot*S.cfg.depMax/100;
  if(t.value===''||v<mn-.5||v>mx+.5){S.depMsg=`Must be between ${f(mn)} and ${f(mx)}.`;$('#deperr').textContent=S.depMsg;return}
  S.depAmt=v;S.depMsg='';$('#deperr').textContent='';renderPhones();return}
 if(id==='c-reasons'){S.cfg.reasons=t.value.split('\n').map(s=>s.trim()).filter(Boolean);renderDform();return}
 if(t.dataset.role){const r=S.cfg.roles[t.dataset.role],k=t.dataset.k;r[k]=t.type==='checkbox'?t.checked:k==='max'?(+t.value||0):t.value;if(k==='profit')renderPerm();all();return}
 if(t.dataset.req){S.cfg.req[t.dataset.req]=t.checked;renderScope();return}
 if(t.dataset.blk){S.blocks.find(b=>b[0]===t.dataset.blk)[2]=t.checked?1:0;renderPhones();return}
 if(t.dataset.cmp!=null){const r=S.cmp[+t.dataset.cmp],k=t.dataset.k;if(k==='on')r.on=t.checked;else if(k==='l')r.l=t.value;else r.v[k]=t.value;paintHb();renderPhones();return}
 if(t.dataset.w!=null){S.warr[+t.dataset.w][t.dataset.k]=t.value;if(t.dataset.k==='n')$$('#wmx tbody tr')[+t.dataset.w].firstChild.textContent=t.value;renderPhones();return}
 if(t.dataset.wat){const[i,k]=t.dataset.wat.split(':'),w=S.warr[+i];w.at=t.checked?[...w.at,k]:w.at.filter(x=>x!==k);renderPhones();return}
 if(t.dataset.snip!=null){S.cfg.snips[+t.dataset.snip][t.dataset.k]=t.value;renderNotes();return}
 if(t.dataset.plan){const p=S.plans.find(p=>p.id===t.dataset.plan),k=t.dataset.k;
  if(k==='on')p.on=t.checked;else if(t.value!==''&&!isNaN(+t.value))p[k]=Math.max(k==='n'?1:0,+t.value);
  if(k==='on'){if(!plans().some(p=>p.id===S.cfg.headline)&&plans()[0])S.cfg.headline=plans()[0].id;renderPlans();if(!plans().length&&S.pay==='finance')S.pay='cash'}
  all();return}
 if(t.dataset.cfg){const k=t.dataset.cfg;S.cfg[k]=t.type==='checkbox'?t.checked:t.type==='number'?(+t.value||0):t.value;
  if(k==='lead')S.show=t.value;if(k==='hl')paintHb();if(k.startsWith('dep'))S.depAmt=null;
  if(['lender','appUrl','appBtn','appNote'].includes(k)){renderPhones();renderFin();return}
  all()}});
renderPerm();renderBlocks();renderReq();renderCmp();renderWarr();renderSnips();renderPlans();all();
}

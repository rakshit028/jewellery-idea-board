(()=>{
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const plain=s=>String(s??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[’‘]/g,"'").toLowerCase();
const {SHOPS,LISTS,TOP,WAYS,MUSEUMS,SPOTS}=window.BOARD;
const STYLES=['Folk and heritage','Strange idea','Antique and myth','Playful','Clean, everyday','Colour and beads','Raw, melted','Future, 3D','Punk and gothic','Nature, creatures','Hand-drawn','Found, recycled'];
const TYPES=[['rings','Rings'],['earrings','Earrings'],['ear cuffs','Ear cuffs'],['necklaces','Necklaces'],['bracelets','Bracelets'],['charms','Charms'],['brooches','Brooches'],['hair','Hair pieces'],['body','Body pieces'],['grillz','Grillz and tooth gems'],['objects','Objects']];
const PRICES=[['a','Under ₹3,000',0,3000],['b','₹3,000 to 10,000',3000,10000],['c','₹10,000 to 30,000',10000,30000],['d','Over ₹30,000',30000,1e12],['x','Not found']];
const YEARS=[['a','2024 to 2026'],['b','2020 to 2023'],['c','Before 2020'],['x','Not found']];
const VOTES=[['love','Love it'],['maybe','Maybe'],['no','Not for me']];
const GOOD=['Design','Website','Photos','Marketing','Names','Custom orders'];
const ORDERS=[['best','Best first'],['land','By country'],['new','Newest'],['low','Lowest price']];

/* ---------- saved things ---------- */
const KEY='jewel-idea-board',VIEW=KEY+'-view';
let S={m:{},own:[]},canSave=true;
const keep=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){canSave=false;$('#warn').hidden=false}};
try{const old=JSON.parse(localStorage.getItem(KEY)||'null');if(old&&old.m)S={m:old.m,own:old.own||[]};localStorage.setItem(KEY+'-t','1');localStorage.removeItem(KEY+'-t')}catch(e){canSave=false;$('#warn').hidden=false}
let F={q:'',c:'',k:'',r:'',y:'',v:'',s:'',l:'',o:'best'};
try{F={...F,...JSON.parse(localStorage.getItem(VIEW)||'{}')}}catch(e){}
const keepView=()=>{try{localStorage.setItem(VIEW,JSON.stringify(F))}catch(e){}};
const M=id=>S.m[id]||{};
function setMark(id,change){
  S.m[id]={v:'',g:[],n:'',o:0,...S.m[id],...change,t:Date.now()};
  keep();
}

/* ---------- shops ---------- */
let D=[],BY={};
const ownShop=o=>({i:o.id,n:o.n,c:o.c||'Added by you',p:'',u:o.u,g:'',y:null,b:'',f:0,k:[],s:[10],m:'',P:null,r:null,d:o.d||'A shop you added.',w:'',l:'',x:'',mine:1});
function gather(){
  D=[...SHOPS,...S.own.map(ownShop)];BY={};
  for(const o of D){BY[o.i]=o;o.h=o.h||plain([o.n,o.c,o.p,o.m,o.d,o.w,o.l,o.k.join(' '),o.s.map(i=>STYLES[i]).join(' ')].join(' '))}
}
const INLIST={};LISTS.forEach(([k,,l])=>l.forEach(i=>(INLIST[i]=INLIST[i]||{})[k]=1));
const weight=o=>{const t=TOP.indexOf(o.i);if(t>-1)return 1000-t;let h=0;for(const c of o.i)h=(h*31+c.charCodeAt(0))%997;return (o.mine?500:0)+Object.keys(INLIST[o.i]||{}).length*60+(o.f?90:0)+(o.r?12:0)+h/20};
const age=o=>o.f?'a':!o.y?'x':o.y>=2024?'a':o.y>=2020?'b':'c';
const band=o=>!o.r?'x':PRICES.find(p=>o.r[0]>=p[2]&&o.r[0]<p[3])[0];
const inr=n=>'₹'+n.toLocaleString('en-IN');
const cut=(s,n)=>s.length>n?s.slice(0,n-1).trimEnd()+'…':s;
const started=o=>o.x?o.x:!o.y?'':o.b==='shop'?'Oldest product in its shop is from '+o.y:o.b==='press'?'Started '+o.y+', says the press':'Started '+o.y;
const place=o=>[o.p,o.c].filter(Boolean).join(', ');

/* ---------- drawings: silver form by type, gem by style ---------- */
const gem=(i,x,y,w)=>`<use href="#g${i}" x="${x}" y="${y}" width="${w}" height="${w}"/>`;
const silver=(d,w)=>`<g fill="none" stroke-linecap="round"><path stroke="var(--sv3)" stroke-width="${w}" d="${d}"/><path stroke="var(--sv2)" stroke-width="${w*.68}" d="${d}"/><path stroke="var(--sv1)" stroke-width="${w*.2}" d="${d}"/></g>`;
const chain=d=>`<g fill="none" stroke-linecap="round"><path stroke="var(--sv3)" stroke-width="9" stroke-dasharray="11 10" d="${d}"/><path stroke="var(--sv1)" stroke-width="4" stroke-dasharray="11 10" d="${d}"/></g>`;
const has=b=>b!=null;
const FORMS={
 rings:(a,b)=>`<rect x="96" y="236" width="208" height="16" rx="8" fill="var(--tissue3)"/>${silver('M140 243A68 72 0 1 1 260 243',19)}${has(b)?gem(b,112,182,44):''}${gem(a,142,34,116)}`,
 earrings:(a,b)=>silver('M132 112V84C132 44 172 44 172 78',7)+silver('M268 112V84C268 44 308 44 308 78',7)+gem(a,80,106,104)+gem(has(b)?b:a,216,106,104),
 necklaces:(a,b)=>chain('M40 -8C60 90 120 150 200 160C280 150 340 90 360 -8')+(has(b)?gem(b,75,86,46)+gem(b,279,86,46):'')+`<circle cx="200" cy="162" r="9" fill="none" stroke="var(--sv3)" stroke-width="5"/>`+gem(a,143,164,114),
 bracelets:(a,b)=>silver('M62 138A138 78 0 1 1 338 138A138 78 0 1 1 62 138',17)+(has(b)?gem(b,90,174,54)+gem(b,256,174,54):'')+gem(a,146,160,108),
 charms:(a,b)=>chain('M-6 66C110 100 290 100 406 66')+silver('M94 88V118',5)+silver('M200 96V130',5)+silver('M306 88V118',5)+gem(a,52,112,84)+gem(has(b)?b:a,158,126,84)+gem(a,264,112,84),
 'ear cuffs':(a,b)=>silver('M250 96A80 80 0 1 0 250 214',22)+(has(b)?gem(b,226,60,54):'')+gem(a,62,99,112),
 brooches:(a,b)=>silver('M82 236L318 66',10)+gem(a,128,78,144)+(has(b)?gem(b,282,34,58):''),
 hair:(a,b)=>silver('M184 130L160 306',11)+silver('M216 130L240 306',11)+(has(b)?gem(b,98,112,56)+gem(b,246,112,56):'')+gem(a,132,26,136),
 body:(a,b)=>chain('M-8 40C90 130 140 150 200 150C260 150 310 130 408 40')+chain('M-8 262C90 170 140 152 200 152C260 152 310 170 408 262')+(has(b)?gem(b,64,86,46)+gem(b,290,86,46):'')+gem(a,140,92,120),
 objects:(a,b)=>`<ellipse cx="200" cy="232" rx="132" ry="26" fill="var(--sv3)"/><ellipse cx="200" cy="225" rx="132" ry="26" fill="var(--sv2)"/><ellipse cx="200" cy="222" rx="106" ry="16" fill="var(--sv1)"/>${gem(a,136,92,128)}${has(b)?gem(b,254,166,58):''}`,
 grillz:(a,b)=>[0,1,2,3,4,5].map(i=>{const x=50+i*51,h=[84,104,116,116,104,84][i],y=[92,86,82,82,86,92][i];return `<rect x="${x}" y="${y}" width="46" height="${h}" rx="14" fill="var(--sv3)"/><rect x="${x+3}" y="${y+2}" width="40" height="${h-8}" rx="12" fill="var(--sv2)"/><rect x="${x+8}" y="${y+10}" width="8" height="${h-36}" rx="4" fill="var(--sv1)"/>`}).join('')+gem(a,144,112,66)+(has(b)?gem(b,204,116,56):'')
};
const jewel=o=>`<svg class="jewel" viewBox="0 0 400 300" aria-hidden="true">${(FORMS[o.k[0]]||FORMS.rings)(o.s[0]??10,o.s[1])}</svg>`;
const shot=(u,big)=>`https://s0.wp.com/mshots/v1/${encodeURIComponent(u)}?w=${big?1200:640}&h=${big?900:480}`;
const picture=(o,big)=>jewel(o)+(!o.z?`<img alt="" class="shot" data-src="${esc(shot(o.u,big))}"><svg class="gem" aria-hidden="true"><use href="#g${o.s[0]??10}"/></svg>`:'');
const loadShot=(img,n=0)=>{img.dataset.n=n;img.src=img.dataset.src+(n?'&v='+n:'')};
const eye='IntersectionObserver'in window?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){eye.unobserve(e.target);loadShot(e.target)}}),{rootMargin:'400px'}):null;
const watch=r=>$$('img.shot',r).forEach(i=>eye?eye.observe(i):loadShot(i));
document.addEventListener('load',e=>{ // the picture service first sends a small "please wait" picture, so ask again
  const i=e.target;if(!i.classList||!i.classList.contains('shot'))return;
  if(i.naturalWidth>400)return i.classList.add('ok');
  const n=+i.dataset.n+1,wait=[0,4,7,12,20,35,60][n];
  if(wait)setTimeout(()=>{if(i.isConnected)loadShot(i,n)},wait*1000);
},true);

/* ---------- list of shops ---------- */
function found(){
  const q=plain(F.q).split(/\s+/).filter(Boolean),list=F.l&&(LISTS.find(l=>l[0]===F.l)||[])[2];
  const r=D.filter(o=>{const m=M(o.i);return (!list||list.includes(o.i))&&(F.s===''||o.s.includes(+F.s))&&(!F.c||o.c===F.c)&&(!F.k||o.k.includes(F.k))&&(!F.r||band(o)===F.r)&&(!F.y||age(o)===F.y)
    &&(!F.v||(F.v==='new'?!m.o&&!m.v&&!m.n:F.v==='note'?!!m.n:m.v===F.v))&&q.every(w=>o.h.includes(w))});
  const by={best:(a,b)=>weight(b)-weight(a),land:(a,b)=>a.c.localeCompare(b.c)||weight(b)-weight(a),new:(a,b)=>(b.y||0)-(a.y||0)||weight(b)-weight(a),low:(a,b)=>(a.r?a.r[0]:1e12)-(b.r?b.r[0]:1e12)||weight(b)-weight(a)};
  return r.sort(by[F.o]||by.best);
}
const icon=v=>`<svg aria-hidden="true"><use href="#i-${v}"/></svg>`;
const mark=m=>m.v?`<span class="mark ${m.v}" title="${esc(VOTES.find(x=>x[0]===m.v)[1])}">${icon(m.v)}</span>`:m.n?`<span class="mark" title="Has a note">${icon('pen')}</span>`:'';
const when=o=>o.f?`<span class="new">New, ${o.y}</span>`:o.y?(o.b==='shop'?'since about '+o.y:'since '+o.y):'';
function card(o){const m=M(o.i),w=when(o);
  return `<article class="card${m.o&&!m.v&&!m.n?' seen':''}"><span class="pic">${picture(o)}${mark(m)}</span><h3><a href="#shop-${esc(o.i)}">${esc(o.n)}</a></h3><p class="where">${esc(cut(place(o),44))}${w?', '+w:''}</p><p class="diff">${esc(o.d)}</p>${m.n?`<p class="scrap">${esc(m.n)}</p>`:''}</article>`}
let now=[];
function drawGrid(){
  now=found();const g=$('#grid');let h='',land='';
  const n=c=>now.filter(o=>o.c===c).length,all=c=>D.filter(o=>o.c===c).length;
  for(const o of now){
    if(F.o==='land'&&o.c!==land){land=o.c;const t=all(land);h+=`<div class="land"><h2>${esc(land)}</h2><span>${n(land)} ${n(land)===1?'shop':'shops'}${t<3&&!o.mine?`, only ${t} good ${t===1?'one':'ones'} found so far`:''}</span></div>`}
    h+=card(o);
  }
  g.innerHTML=h||`<div class="empty"><p><strong>No shop fits all of these filters.</strong> Take one away, or start again.</p><button class="go" type="button" data-clear>Clear filters</button></div>`;
  watch(g);
  $('#hits').textContent=now.length+(now.length===1?' shop':' shops');
  $('#clear').hidden=!(F.q||F.c||F.k||F.r||F.y||F.v||F.s!==''||F.l);
  $$('#tray button').forEach(b=>b.setAttribute('aria-pressed',F.s===b.dataset.s));
  $$('#quick button').forEach(b=>b.setAttribute('aria-pressed',F.l===b.dataset.l));
  $$('#sort button').forEach(b=>b.setAttribute('aria-pressed',F.o===b.dataset.o));
  keepView();
}
function counts(){
  const all=D.length,op=D.filter(o=>M(o.i).o||M(o.i).v||M(o.i).n).length,lv=D.filter(o=>M(o.i).v==='love').length,nt=D.filter(o=>M(o.i).v||M(o.i).n||(M(o.i).g||[]).length).length;
  $('#count').textContent=`${all} small, unusual jewellery shops from ${new Set(SHOPS.map(o=>o.c)).size} countries.`;
  $('#fill').style.width=(op/all*100)+'%';
  $('#done').textContent=op?`You have opened ${op} of ${all}${lv?` and love ${lv}`:''}.`:'Your marks and notes save by themselves.';
  $('#begin').textContent=op?'Continue one by one':'Go one by one';
  $('#ncount').textContent=nt?'('+nt+')':'';
}
function controls(){
  $('#tray').innerHTML=STYLES.map((s,i)=>`<button type="button" class="slot" data-s="${i}" aria-pressed="false"><svg viewBox="0 0 100 100" aria-hidden="true"><use href="#g${i}"/></svg>${esc(s)}</button>`).join('');
  $('#quick').innerHTML=LISTS.map(([k,n,l])=>`<button type="button" class="chip" data-l="${k}" aria-pressed="false">${esc(n)} (${l.length})</button>`).join('');
  $('#sort').innerHTML=ORDERS.map(([k,n])=>`<button type="button" data-o="${k}" aria-pressed="false">${n}</button>`).join('');
  options();
}
function options(){
  const opt=(v,t)=>`<option value="${esc(v)}">${esc(t)}</option>`,num=f=>D.filter(f).length;
  const lands=[...new Set(D.map(o=>o.c))].sort((a,b)=>a.localeCompare(b));
  $('#f-c').innerHTML=opt('','All countries')+lands.map(c=>opt(c,`${c} (${num(o=>o.c===c)})`)).join('');
  $('#f-k').innerHTML=opt('','All types')+TYPES.map(([k,n])=>opt(k,`${n} (${num(o=>o.k.includes(k))})`)).join('');
  $('#f-r').innerHTML=opt('','Any price')+PRICES.map(p=>opt(p[0],`${p[1]} (${num(o=>band(o)===p[0])})`)).join('');
  $('#f-y').innerHTML=opt('','Any year')+YEARS.map(p=>opt(p[0],`${p[1]} (${num(o=>age(o)===p[0])})`)).join('');
  $('#f-v').innerHTML=opt('','All shops')+opt('new','Not opened yet')+VOTES.map(v=>opt(...v)).join('')+opt('note','With a note');
  $('#q').value=F.q;for(const k of 'ckryv')$('#f-'+k).value=F[k];
}

/* ---------- one shop ---------- */
let Q=[],Qname='',cur=null,away=null;
const link=u=>/^https?:\/\//i.test(u)?u:'https://'+u;
function drawReader(id){
  const o=BY[id];cur=id;const m={v:'',g:[],n:'',...M(id)};
  if(!Q.includes(id)){Q=found().map(x=>x.i);Qname='';if(!Q.includes(id)){Q=D.map(x=>x.i)}}
  const at=Q.indexOf(id),types=TYPES.filter(t=>o.k.includes(t[0])).map(t=>t[1].toLowerCase()).join(', '),yr=started(o);
  const price=o.r?(o.r[0]===o.r[1]?'About '+inr(o.r[0]):`About ${inr(o.r[0])} to ${inr(o.r[1])}`)+(o.P?` (${o.P[0]} ${o.P[1].toLocaleString('en')}${o.P[1]!==o.P[2]?' to '+o.P[2].toLocaleString('en'):''})`:''):'';
  const fact=(a,b)=>b?`<dt>${a}</dt><dd>${esc(b)}</dd>`:'';
  const say=(a,b)=>b?`<div><h3>${a}</h3><p>${esc(b)}</p></div>`:'';
  $('#reader').innerHTML=`<div class="pager"><a class="go line" href="#shops">Back to all shops</a><p class="mid">${at+1} of ${Q.length}${Qname?' in '+esc(Qname):''}</p><div class="turn"><button type="button" class="go line" data-turn="-1"${at<1?' disabled':''}>Previous</button><button type="button" class="go line" data-turn="1"${at>=Q.length-1?' disabled':''}>Next shop</button></div></div>
  <div class="pair"><div>
   <a class="pic" href="${esc(link(o.u))}" target="_blank" rel="noopener noreferrer" data-visit aria-label="Open the website of ${esc(o.n)}">${picture(o,1)}</a>
   <div class="links"><a class="go" href="${esc(link(o.u))}" target="_blank" rel="noopener noreferrer" data-visit>Open website ${icon('out').replace('<svg','<svg width="20" height="20"')}</a>${o.g?`<a class="go line" href="https://www.instagram.com/${esc(o.g)}/" target="_blank" rel="noopener noreferrer" data-visit>Instagram</a>`:''}</div>
   <dl class="facts">${fact('Sells',types)}${fact('Style',o.mine?'':o.s.map(i=>STYLES[i]).join(' / '))}${fact('Made of',o.m)}${fact('Most pieces',price)}${fact('Age',yr||(o.mine?'':'Start year not found'))}</dl>
   ${o.mine?'<p class="drop"><button type="button" class="plain" data-drop>Remove this shop</button></p>':''}
  </div><div>
   <h2 tabindex="-1">${esc(o.n)}</h2><p class="where">${esc(place(o))}${o.f?`, <span class="new">new in ${o.y}</span>`:''}</p>
   <div class="tell">${say('What is different',o.d)}${say('How they sell it',o.w)}${say('Worth noticing',o.l)}</div>
   <div class="vote" role="group" aria-label="My mark">${VOTES.map(([v,t])=>`<button type="button" data-v="${v}" aria-pressed="${m.v===v}">${icon(v)}${t}</button>`).join('')}</div>
   <div class="good" role="group" aria-label="Good for"><span>Good for</span>${GOOD.map(g=>`<button type="button" class="chip" data-g="${g}" aria-pressed="${(m.g||[]).includes(g)}">${g}</button>`).join('')}</div>
   <div class="note"><label for="note">My note <i id="saved" role="status"></i></label><textarea id="note" placeholder="What is good in this one? Hindi or English." spellcheck="false"></textarea></div>
   <p class="small keys">Left and right arrow keys move between shops. Press N to write a note.</p>
  </div></div>
  <div class="foot-turn"> <button type="button" class="go line" data-turn="-1"${at<1?' disabled':''}>Previous</button><a class="go" href="${esc(link(o.u))}" target="_blank" rel="noopener noreferrer" data-visit>Open website</a><button type="button" class="go line" data-turn="1"${at>=Q.length-1?' disabled':''}>Next</button></div>`;
  $('#note').value=m.n;watch($('#reader'));
}
function goTo(id,replace){const h='#shop-'+id;if(replace)location.replace(h);else location.hash=h}
function turn(n){const i=Q.indexOf(cur)+n;if(i>=0&&i<Q.length)goTo(Q[i],true)}
let savedTimer;
const saved=t=>{const s=$('#saved');if(s)s.textContent=t};
function wrote(){clearTimeout(savedTimer);saved('Saving');savedTimer=setTimeout(()=>saved(canSave?'Saved':'Not saved, use a backup'),500)}
$('#reader').addEventListener('click',e=>{
  const t=e.target.closest('[data-turn],[data-v],[data-g],[data-visit],[data-drop]');if(!t)return;
  const d=t.dataset,m=M(cur);
  if(d.turn)turn(+d.turn);
  else if(d.v){const v=m.v===d.v?'':d.v;setMark(cur,{v,o:1});$$('.vote button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===v));wrote();counts()}
  else if(d.g){const g=new Set(m.g||[]);g.has(d.g)?g.delete(d.g):g.add(d.g);setMark(cur,{g:[...g],o:1});t.setAttribute('aria-pressed',g.has(d.g));wrote();counts()}
  else if('visit'in d){if(!m.o)setMark(cur,{o:1});away=cur;counts()}
  else if('drop'in d){if(t.dataset.sure){removeOwn(cur);location.hash='#shops'}else{t.dataset.sure=1;t.textContent='Yes, remove it and its note'}}
});
$('#reader').addEventListener('input',e=>{if(e.target.id==='note'){setMark(cur,{n:e.target.value.slice(0,20000),o:1});wrote();counts()}});
addEventListener('focus',()=>{if(away&&away===cur&&matchMedia('(pointer:fine)').matches){const n=$('#note');if(n){n.focus({preventScroll:true});n.setSelectionRange(n.value.length,n.value.length)}}away=null});
addEventListener('keydown',e=>{
  if($('#v-one').hidden||e.metaKey||e.ctrlKey||e.altKey||/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)){if(e.key==='Escape'&&e.target.id==='note')e.target.blur();return}
  if(e.key==='ArrowRight')turn(1);else if(e.key==='ArrowLeft')turn(-1);else if(e.key==='n'){e.preventDefault();$('#note').focus()}
});

/* ---------- other pages ---------- */
const nameChip=(i,extra='')=>{const o=BY[i];return o?`<button type="button" data-go="${esc(i)}"${extra}><svg viewBox="0 0 100 100" aria-hidden="true"><use href="#g${o.s[0]??10}"/></svg>${esc(o.n)}</button>`:''};
$('#selling').innerHTML=`<h2>How these shops sell</h2><p class="intro">${WAYS.length} habits that keep coming back across the board, with the shops that do each one well. Tap a name to open it. The shaded line is an idea for a small custom silver shop.</p>`
 +WAYS.map(([t,p,y,l],i)=>`<article class="way"><h3>${esc(t)}</h3><div class="do"><p>${esc(p)}</p><p class="try"><b>Try it:</b> ${esc(y)}</p><div class="names">{{${i}}}</div></div></article>`).join('');
$('#old').innerHTML=`<h2>Old jewellery you are free to copy</h2><p class="intro">The shops on this board are for ideas: their exact pieces belong to them. The museum pieces below are different. Their designs are old enough to belong to everyone, and these museums give the photos away for any use, so you can rebuild a shape in 3D, change it and sell it.</p>
 <div class="museum">${MUSEUMS.map(([n,t,l])=>`<article><h3>${esc(n)}</h3><p>${esc(t)}</p><div class="hits">${l.map(([a,c,u])=>`<a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${esc(a)} <b>${esc(c)}</b></a>`).join('')}</div></article>`).join('')}</div>
 <p class="small" style="margin-top:12px">The numbers are how many free pieces each search showed on 23 December 2026.</p>
 <h2 class="sub">Where new designers appear first</h2><p class="intro">Look here every few weeks, and add the good ones to your board from My notes.</p>
 <ul class="spots">${SPOTS.map(([n,u,t])=>`<li><a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${esc(n)}</a><p>${esc(t)}</p></li>`).join('')}</ul>`;

let N={v:'',g:''};
const noted=()=>D.filter(o=>{const m=M(o.i);return m.v||m.n||(m.g||[]).length||o.mine}).sort((a,b)=>{const r=o=>({love:0,maybe:1,no:3}[M(o.i).v]??2);return r(a)-r(b)||(M(b.i).t||0)-(M(a.i).t||0)});
function drawNotes(){
  const all=noted(),list=all.filter(o=>{const m=M(o.i);return (!N.v||(N.v==='note'?m.n:m.v===N.v))&&(!N.g||(m.g||[]).includes(N.g))});
  const chip=(k,v,t,n)=>`<button type="button" class="chip" data-n${k}="${v}" aria-pressed="${N[k]===v}">${t}${n==null?'':` (${n})`}</button>`;
  $('#mine').innerHTML=`<h2>My notes</h2>`+(all.length?`<div class="tools"><button type="button" class="go" data-do="copy">Copy all my notes</button><button type="button" class="go line" data-do="csv">Download as a spreadsheet</button><button type="button" class="go line" data-do="save">Save a backup file</button><button type="button" class="go line" data-do="load">Load a backup</button></div>
   <p class="small">Paste the copied notes to Claude and it can plan your website from them.</p>
   <div class="quick" style="padding:16px 0">${chip('v','','All',all.length)}${VOTES.map(([v,t])=>chip('v',v,t,all.filter(o=>M(o.i).v===v).length)).join('')}${chip('v','note','With a note',all.filter(o=>M(o.i).n).length)}</div>
   <div class="quick" style="padding:0 0 18px"><span>Good for</span>${chip('g','','Anything')}${GOOD.map(g=>chip('g',g,g)).join('')}</div>
   <ul class="rows">${list.map(o=>{const m=M(o.i);return `<li>${mark(m)||'<span></span>'}<div><h3><a href="#shop-${esc(o.i)}">${esc(o.n)}</a></h3><p class="where">${esc(place(o))}</p></div><div class="body">${m.n?`<p class="scrap">${esc(m.n)}</p>`:'<p class="small">No note yet</p>'}</div><p class="tags">${esc((m.g||[]).join(', '))}</p></li>`}).join('')||'<li><span></span><p>Nothing here with this filter.</p></li>'}</ul>`
   :`<p class="intro">Nothing here yet. Open a shop, press Love it, Maybe or Not for me, and write a line about what is good in it. Everything you mark is collected on this page.</p><div class="tools"><button type="button" class="go" data-do="first">Open the first shop</button><button type="button" class="go line" data-do="load">Load a backup</button></div>`)
   +`<input type="file" id="file" accept=".json,application/json" hidden>
   <div class="add"><h3>Add a shop you found</h3><form id="addform"><label>Name<input type="text" id="a-n" required maxlength="80"></label><label>Website link<input type="text" id="a-u" required maxlength="300" inputmode="url" autocapitalize="off" placeholder="shopname.com"></label><label>Country<input type="text" id="a-c" maxlength="60"></label><label class="wide">What is it like?<input type="text" id="a-d" maxlength="300"></label><div class="wide"><button class="go">Add to the board</button></div></form></div>`;
}
const stamp=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
function asText(){
  const line=o=>{const m=M(o.i);return `- ${o.n} (${o.c}) ${link(o.u)}`+((m.g||[]).length?`\n  Good for: ${m.g.join(', ')}`:'')+(m.n?`\n  Note: ${m.n.trim().replace(/\n+/g,' / ')}`:'')};
  const all=noted(),part=(t,f)=>{const l=all.filter(f);return l.length?`${t}\n${l.map(line).join('\n')}\n\n`:''};
  return `My jewellery idea board, ${stamp()}\n\n`+part('LOVE',o=>M(o.i).v==='love')+part('MAYBE',o=>M(o.i).v==='maybe')+part('ONLY A NOTE',o=>!M(o.i).v)+part('NOT FOR ME',o=>M(o.i).v==='no');
}
function asCsv(){
  const c=v=>{let s=String(v??'');if(/^[=+\-@\t]/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"'};
  const rows=noted().map(o=>{const m=M(o.i);return [o.n,o.c,o.p,link(o.u),o.g?'https://www.instagram.com/'+o.g+'/':'',(VOTES.find(v=>v[0]===m.v)||[,''])[1],(m.g||[]).join(', '),m.n,o.d,o.w,o.r?o.r[0]:'',o.r?o.r[1]:'']});
  return '\ufeff'+[['Shop','Country','City','Website','Instagram','My mark','Good for','My note','What is different','How they sell it','Price from (INR)','Price to (INR)'],...rows].map(r=>r.map(c).join(',')).join('\r\n');
}
async function copyText(t){
  try{await navigator.clipboard.writeText(t);return true}catch(e){}
  const a=document.createElement('textarea');a.value=t;a.style.cssText='position:fixed;top:0;opacity:0';document.body.append(a);a.select();let ok=false;try{ok=document.execCommand('copy')}catch(e){}a.remove();return ok;
}
function giveFile(name,text,type){
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type}));a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),5000);toast('File saved in your downloads');
}
function restore(text){
  let b;try{b=JSON.parse(text)}catch(e){return toast('That file is not a backup of this board.')}
  if(!b||b.app!==KEY||typeof b.m!=='object')return toast('That file is not a backup of this board.');
  let n=0;for(const [id,m] of Object.entries(b.m)){if(!/^[a-z0-9-]{1,90}$/.test(id)||typeof m!=='object'||!m)continue;const mine=S.m[id];if(!mine||(m.t||0)>(mine.t||0)){S.m[id]={v:['love','maybe','no'].includes(m.v)?m.v:'',g:(Array.isArray(m.g)?m.g:[]).filter(g=>GOOD.includes(g)),n:String(m.n||'').slice(0,20000),o:m.o?1:0,t:+m.t||Date.now()};n++}}
  for(const o of Array.isArray(b.own)?b.own:[])if(o&&/^own-[a-z0-9]+$/.test(o.id)&&o.n&&o.u&&!S.own.some(x=>x.id===o.id)){const c={id:o.id,n:String(o.n).slice(0,80),u:String(o.u).slice(0,300),c:String(o.c||'').slice(0,60),d:String(o.d||'').slice(0,300)};S.own.push(c);n++}
  keep();gather();options();counts();drawNotes();toast(n?`Backup loaded: ${n} ${n===1?'item':'items'} updated`:'Nothing newer in that backup.');
}
function removeOwn(id){S.own=S.own.filter(o=>o.id!==id);delete S.m[id];keep();gather();options();counts();toast('Shop removed')}
$('#mine').addEventListener('click',async e=>{
  const t=e.target.closest('button');if(!t)return;const d=t.dataset;
  if('nv'in d){N.v=d.nv;drawNotes()}else if('ng'in d){N.g=N.g===d.ng?'':d.ng;drawNotes()}
  else if(d.do==='copy')toast(await copyText(asText())?'Copied. Paste it anywhere.':'Your browser blocked copying. Use the spreadsheet button.');
  else if(d.do==='csv')giveFile('My jewellery notes '+stamp()+'.csv',asCsv(),'text/csv');
  else if(d.do==='save')giveFile('Jewellery board backup '+stamp()+'.json',JSON.stringify({app:KEY,saved:new Date().toISOString(),m:S.m,own:S.own}),'application/json');
  else if(d.do==='load')$('#file').click();
  else if(d.do==='first')$('#begin').click();
});
$('#mine').addEventListener('change',e=>{if(e.target.id==='file'&&e.target.files[0]){e.target.files[0].text().then(restore);e.target.value=''}});
$('#mine').addEventListener('submit',e=>{
  e.preventDefault();const g=i=>$('#a-'+i).value.trim();let u=g('u');if(!/^https?:\/\//i.test(u))u='https://'+u;
  try{u=new URL(u).href}catch(x){return toast('That link does not look right. Try something like shopname.com')}
  if(!/^https?:\/\/[^/]+\.[^/]+/.test(u))return toast('That link does not look right. Try something like shopname.com');
  const o={id:'own-'+Date.now().toString(36),n:g('n'),u,c:g('c'),d:g('d')};S.own.push(o);keep();gather();options();counts();goTo(o.id);toast('Added to your board');
});
document.addEventListener('click',e=>{
  const t=e.target.closest('[data-go]');if(t){const w=t.closest('.way');Q=$$('[data-go]',w).map(b=>b.dataset.go);Qname=$('h3',w).textContent;goTo(t.dataset.go)}
  if(e.target.closest('[data-clear]'))clearAll();
});
let toastTimer;function toast(t){const b=$('#toast');b.textContent=t;b.hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>b.hidden=true,3600)}

/* ---------- moving between pages ---------- */
let boardY=0,lastPage='';
function route(){
  let h='';try{h=decodeURIComponent(location.hash.slice(1))}catch(e){}
  const one=h.startsWith('shop-')&&BY[h.slice(5)]?h.slice(5):'',page=one?'one':['selling','old-designs','notes'].includes(h)?h:'shops';
  if(lastPage==='shops'&&page!=='shops')boardY=scrollY;
  for(const v of ['shops','one','selling','old-designs','notes'])$('#v-'+v).hidden=v!==page;
  $('#top').hidden=page!=='shops';
  $$('.tabs a').forEach(a=>a.dataset.t===(one?'shops':page)?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
  if(one)drawReader(one);else cur=null;
  if(page==='shops'&&lastPage!=='shops')drawGrid();
  if(page==='notes')drawNotes();
  if(page==='shops'){if(lastPage&&lastPage!=='shops')scrollTo(0,boardY)}else scrollTo(0,0);
  if(one){const t=$('#reader h2');t&&t.focus({preventScroll:true})}
  lastPage=page;counts();
}
addEventListener('hashchange',route);

/* ---------- controls ---------- */
const refilter=()=>{Qname='';Q=[];drawGrid();counts()};
function clearAll(){F={...F,q:'',c:'',k:'',r:'',y:'',v:'',s:'',l:''};options();refilter()}
$('#tray').addEventListener('click',e=>{const b=e.target.closest('button');if(b){F.s=F.s===b.dataset.s?'':b.dataset.s;refilter();if(F.s!=='')$('.tabs').scrollIntoView({behavior:'smooth',block:'start'})}});
$('#quick').addEventListener('click',e=>{const b=e.target.closest('button');if(b){F.l=F.l===b.dataset.l?'':b.dataset.l;refilter()}});
$('#sort').addEventListener('click',e=>{const b=e.target.closest('button');if(b){F.o=b.dataset.o;refilter()}});
let typing;$('#q').addEventListener('input',e=>{clearTimeout(typing);typing=setTimeout(()=>{F.q=e.target.value;refilter()},160)});
for(const k of 'ckryv')$('#f-'+k).addEventListener('change',e=>{F[k]=e.target.value;refilter()});
$('#clear').addEventListener('click',clearAll);
const setQueue=()=>{Q=found().map(o=>o.i);if(!Q.length)Q=D.map(o=>o.i);const l=LISTS.find(l=>l[0]===F.l);Qname=l?l[1]:F.s!==''?STYLES[+F.s]:F.c||''};
$('#grid').addEventListener('click',e=>{if(e.target.closest('.card a'))setQueue()},true);
const fresh=i=>!M(i).o&&!M(i).v&&!M(i).n;
$('#begin').addEventListener('click',()=>{setQueue();goTo(Q.find(fresh)||Q[0])});
$('#lucky').addEventListener('click',()=>{setQueue();const l=Q.filter(fresh),p=l.length?l:Q;goTo(p[Math.floor(Math.random()*p.length)])});
addEventListener('storage',e=>{if(e.key===KEY&&e.newValue){try{const n=JSON.parse(e.newValue);if(n.m){S=n;gather();counts();if(lastPage==='shops')drawGrid();if(lastPage==='notes')drawNotes()}}catch(x){}}});

/* ---------- start ---------- */
function start(){
  gather();controls();
  $('#selling').innerHTML=$('#selling').innerHTML.replace(/\{\{(\d+)\}\}/g,(_,i)=>WAYS[+i][3].map(x=>nameChip(x)).join(''));
  $('#picnote').textContent='The pictures of the shops come from a free screenshot service when you are online, so some are a few days old and a few may show a pop-up.';
  route();
}
start();
})();

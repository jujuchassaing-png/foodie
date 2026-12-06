/* eats julaï — logique du livre.
   Les recettes viennent de recipes.json (source officielle, sur GitHub).
   Ce qu'on modifie dans le livre est gardé dans le navigateur, par-dessus recipes.json,
   jusqu'à ce qu'on exporte un nouveau recipes.json et qu'on le committe. */

/* ---------- constantes et petits outils ---------- */
const RN = ['I','II','III','IV','V','VI','VII'];
const CH = ['Dips & sauces','Bases','Entrées','Viandes','Poissons','Légumes, pâtes & autres','Desserts'].map((title,i)=>({n:i+1,id:'c'+(i+1),rn:RN[i],title}));
const SEASONS = ['Printemps','Été','Automne','Hiver'];
const norm = s => String(s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');
const $ = id => document.getElementById(id);
const esc = s => String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const sl = r => r.saison==='Toutes' ? 'Toutes saisons' : r.saison;
const lk = t => t.replace(/\[([^\]]+)\]\(#([A-Za-z0-9_-]+)\)/g,'<a class="inl" href="#$2">$1</a>');
const plural = n => n+' recette'+(n>1?'s':'');

const itemHtml = x => `<span class="it">${ICO[ICMAP[x]||'feuille']}<span>${esc(x)}</span></span>`;
const MONTH = new Date().getMonth();
const MABR = ['Janv.','Févr.','Mars','Avril','Mai','Juin','Juil.','Août','Sept.','Oct.','Nov.','Déc.'];

/* ---------- données ----------
   BASE  : les recettes de recipes.json
   LOCAL : les changements faits sur cet appareil { edits: {id: recette}, deleted: [id] }
   Le livre affiche BASE + LOCAL. Une nouvelle recette ajoutée sur GitHub apparaît donc
   même si on a des modifications locales. */
const LS_KEY = 'julai-modifs-v2';
let BASE = [], LOCAL = {edits:{}, deleted:[]}, D = [];
let editing = null, editHash = '', uid = 0;

function loadLocal(){
  try{ const v = JSON.parse(localStorage.getItem(LS_KEY)); if(v && v.edits && v.deleted) LOCAL = v; }catch(e){}
}
function saveLocal(){
  try{ localStorage.setItem(LS_KEY, JSON.stringify(LOCAL)); return true; }catch(e){ return false; }
}
const hasLocal = () => Object.keys(LOCAL.edits).length + LOCAL.deleted.length > 0;
function merged(){
  const out = BASE.filter(r=>!LOCAL.deleted.includes(r.id)).map(r=>LOCAL.edits[r.id]||r);
  Object.values(LOCAL.edits).forEach(r=>{ if(!BASE.some(b=>b.id===r.id) && !LOCAL.deleted.includes(r.id)) out.push(r); });
  return out;
}

function prep(){
  D = merged().map(x=>Object.assign({},x)).sort((a,b)=>(a.order||0)-(b.order||0));
  D.forEach(r=>{
    r.ch = CH[(r.chap||3)-1]||CH[2];
    r.name=r.name||'Sans titre'; r.sub=r.sub||''; r.note=r.note||''; r.saison=r.saison||'Toutes';
    r.meta=r.meta||[]; r.groups=r.groups||[]; r.steps=r.steps||[];
    r.hay = norm(r.name+' '+r.sub+' '+r.ch.title+' '+r.groups.map(g=>(g.i||[]).join(' ')).join(' '));
  });
}

const st = {q:'', season:''};
const done = new Set();
const main = $('main');

function toast(t){ let n=$('toast'); if(!n){ n=document.createElement('p'); n.id='toast'; n.className='toast'; n.setAttribute('role','status'); document.body.appendChild(n); n.addEventListener('click',()=>n.remove()); } n.textContent=t; clearTimeout(toast.t); toast.t=setTimeout(()=>n.remove(),4200); }

function buildNav(active){
  $('nav').innerHTML = CH.map(c=>`<a class="cn${c.n}" href="#chapitre-${c.n}" ${active===c.id?'aria-current="page"':''}>${esc(c.title)}</a>`).join('')
    + `<a class="ks" href="#saisons" ${active==='saisons'?'aria-current="page"':''}>Saisons</a>`
    + `<a class="kg" href="#guide" ${active==='guide'?'aria-current="page"':''}>Tips</a>`;
  const cur = $('nav').querySelector('[aria-current]'); if(cur) cur.scrollIntoView({block:'nearest',inline:'center'});
}
const filtering = () => !!(st.q.trim()||st.season);
function match(r){
  if(st.season && r.saison!==st.season && r.saison!=='Toutes') return false;
  if(st.q && !r.hay.includes(norm(st.q.trim()))) return false;
  return true;
}
function poster(r){
  return `<a class="poster cn${r.ch.n}" href="#recette-${r.id}">
    <div class="top2"><span class="ch">${r.ch.rn} · ${esc(r.ch.title)}</span><span class="badge">${esc(sl(r))}</span></div>
    <div class="bt"><h3>${esc(r.name)}</h3>${r.sub?`<p>${esc(r.sub)}</p>`:''}</div>
    <div class="ft" aria-hidden="true">→</div></a>`;
}
function grid(l){
  if(!l.length) return '<p class="empty">Cette page est encore blanche.</p>';
  return `<div class="grid">${l.map(poster).join('')}</div>`;
}
function fillList(){
  const f = D.filter(match);
  let html = CH.map(c=>{
    const l = f.filter(r=>r.ch===c);
    if(filtering() && !l.length) return '';
    return `<section class="sec cn${c.n}" id="s-${c.n}"><div class="sec-h"><h2><span class="rn2">${c.rn}</span><a href="#chapitre-${c.n}">${esc(c.title)}</a></h2><span class="cchip">${plural(l.length)}</span></div>${grid(l)}</section>`;
  }).join('');
  if(!f.length) html = '<p class="empty">Aucune recette ne correspond. Essaie un ingrédient, comme « citron » ou « fêta ».</p>';
  $('list').innerHTML = html;
  ampFix($('list'));
  $('found').textContent = filtering() ? plural(f.length)+(f.length>1?' trouvées':' trouvée') : '';
}
let ADMIN=false; try{ ADMIN = localStorage.getItem('julai-admin')==='1'; }catch(e){}
function footer(){
  const n = Object.keys(LOCAL.edits).length + LOCAL.deleted.length;
  if(!ADMIN) return `<footer class="foot"><span><span class="sig">eats julaï</span> · ${D.length} recettes</span></footer>`;
  return `<footer class="foot"><span><span class="sig">eats julaï</span> · ${D.length} recettes${n?` · <b>${n} modification${n>1?'s':''} pas encore sur GitHub</b>`:''}</span><span class="acts" id="footacts">
    <button class="pillbtn" type="button" data-act="new">+ Ajouter une recette</button>
    <button class="pillbtn" type="button" data-act="export">Télécharger recipes.json</button>
    <button class="pillbtn" type="button" data-act="import">Importer un .json</button>
    ${n?'<button class="pillbtn" type="button" data-act="reset">Annuler mes modifications</button>':''}</span></footer>`;
}
function viewHome(){
  const chips = SEASONS.map(s=>`<button class="chip" data-season="${s}" aria-pressed="${st.season===s}">${s}</button>`).join('');
  const m = SAISONS[MONTH];
  const nowItems = m ? m.v.concat(m.f).slice(0,18).map(itemHtml).join('') : '';
  main.innerHTML = `<div class="in cn0">
    <section class="hero"><p class="sig">eats julaï</p><h1 class="disp">Mes <em>recettes</em></h1>
      <p class="rsub"><b>${D.length} recettes</b>, des sauces aux desserts.</p></section>
    <nav class="som" aria-label="Sommaire">${CH.map(c=>`<a class="cn${c.n}" href="#chapitre-${c.n}"><small>Chapitre ${c.rn}</small><strong>${esc(c.title)}</strong><em>${D.filter(r=>r.ch===c).length}</em></a>`).join('')}
      <a class="ks x" href="#saisons"><small>Calendrier</small><strong>Saisons</strong><em>12</em></a>
      <a class="kg x" href="#guide"><small>Pense-bête</small><strong>Tips</strong><em>✦</em></a></nav>
    ${m?`<section class="nowbox ks"><div class="hd"><h2>De saison en <i>${esc(m.months.toLowerCase())}</i></h2><a href="#saisons">Tout le calendrier →</a></div><div class="its">${nowItems}</div></section>`:''}
    <div class="tools"><input class="search" id="q" type="search" placeholder="Une recette, un ingrédient…" aria-label="Rechercher" value="${esc(st.q)}" autocomplete="off">
      <div class="chips">${chips}</div><button class="pillbtn rand" id="rand" type="button">🎲 Au hasard</button>
      <p class="found" id="found" aria-live="polite"></p></div>
    <div id="list"></div>${footer()}</div>`;
  fillList();
}
function viewChapter(c){
  const l = D.filter(r=>r.ch===c);
  main.innerHTML = `<div class="in cn${c.n}"><p class="cr"><a href="#sommaire">Sommaire</a> / Chapitre ${c.rn}</p>
    <header class="phead chhead"><p class="kick">Chapitre ${c.rn}</p><h1 class="disp">${esc(c.title)}</h1><p class="rsub">${plural(l.length)}</p></header>
    ${grid(l)}</div>`;
}

/* ---------- quantités ---------- */
const GLY = {'½':.5,'¼':.25,'¾':.75,'⅓':1/3,'⅔':2/3};
function numOf(t){ t=t.trim(); if(GLY[t]!==undefined) return GLY[t]; if(/^\d+\/\d+$/.test(t)){ const p=t.split('/'); return +p[0]/+p[1]; } return parseFloat(t.replace(',','.')); }
function fmtN(n){
  if(n>=10) return String(Math.round(n));
  const q=Math.round(n*4)/4;
  if(Math.abs(q-n)<0.02){ const w=Math.floor(q), f=q-w, g=f===.25?'¼':f===.5?'½':f===.75?'¾':''; return (w?String(w):'')+g||'0'; }
  return String(Math.round(n*10)/10).replace('.',',');
}
const NUM = '(?:\\d+(?:[.,]\\d+)?(?:/\\d+)?|[½¼¾⅓⅔])';
const NUMRE = new RegExp('^('+NUM+')(?:(\\s*(?:–|-|à)\\s*)('+NUM+'))?(?=\\s|$)');
/* arrondi « de cuisine » selon l'unité : 5 g près, ½ cuillère, œufs entiers… */
function unitOf(rest){
  const u = rest.trim().toLowerCase();
  if(/^(g|gr|grammes?)\b/.test(u)) return 'g';
  if(/^(kg|l|litres?)\b/.test(u)) return 'kg';
  if(/^(ml)\b/.test(u)) return 'ml';
  if(/^(cl)\b/.test(u)) return 'cl';
  if(/^(c\.?\s?à\.?\s?[sc]|cuill|cm|pincées?|poignées?|tasses?|verres?|brins?|tranches?)/.test(u)) return 'demi';
  return 'piece';
}
const step = (n,s) => Math.round(n/s)*s;
function roundQty(n,unit,orig){
  if(unit==='g') return n<20 ? Math.max(1,Math.round(n)) : n<100 ? step(n,5) : n<1000 ? step(n,10) : step(n,50);
  if(unit==='ml') return n<50 ? Math.max(5,step(n,5)) : step(n,10);
  if(unit==='cl') return n<10 ? Math.max(1,Math.round(n)) : step(n,5);
  if(unit==='kg') return n<5 ? Math.max(.1,Math.round(n*10)/10) : step(n,.5);
  if(unit==='demi') return n<.5 ? .25 : step(n,.5);
  /* pièces (œufs, gousses, citrons…) : entières, ou à la demi si la recette en met déjà des moitiés */
  const halves = orig%1!==0;
  return halves ? Math.max(.5,step(n,.5)) : Math.max(1,Math.round(n));
}
const NOUNS='œuf|jaune|blanc|citron|gousse|oignon|échalote|tomate|poire|pomme|cuisse|carotte|courgette|aubergine|botte|pain|piment|feuille|bulbe|avocat|orange|branche|poireau|chou|daurade|filet|pavé|steak|patate|bouquet|boîte|sachet|pot|bocal|verre';
const PLRE=new RegExp('^(\\s+)((?:(?:gros|grosse|petit|petite|beau|belle)\\s+)?)('+NOUNS+')(\\s+(?:confit|rouge|jaune|vert|blanc|entier|nouveau|frais|doux|royale|mûr|émincé|haché|râpé|écrasé|coupé|égoutté|pelé))?(?=[\\s,(]|$)','i');
const pl=w=>/(eau|ou)$/i.test(w)?w+'x':/[sx]$/i.test(w)?w:w+'s';
function pluralize(rest){ return rest.replace(PLRE,(_,sp,adj,n,adj2)=>sp+(adj?pl(adj.trim())+' ':'')+pl(n)+(adj2?' '+pl(adj2.trim()):'')); }
function scaleText(t,f){
  if(f===1) return t; const m=t.match(NUMRE);
  const pour=x=>x.replace(/\(pour (\d+)\)/,(_,n)=>'(pour '+Math.max(1,Math.round(+n*f))+')');
  if(!m) return pour(t);
  const rest=t.slice(m[0].length), unit=unitOf(rest);
  const o1=numOf(m[1]), n1=roundQty(o1*f,unit,o1);
  let out=fmtN(n1), last=n1;
  if(m[3]){ const o2=numOf(m[3]), n2=roundQty(o2*f,unit,o2); if(n2>n1){ out+=m[2]+fmtN(n2); last=n2; } }
  /* « 1 œuf » → « 2 œufs » */
  let r=rest; if(unit==='piece' && o1<=1 && last>1) r=pluralize(rest);
  return pour(out+r);
}
let recScale = 1, recBase = 4, recN = 4, recUnit = 'personnes';

/* ---------- mode cuisine : l'écran reste allumé ---------- */
let wake = null;
async function setWake(on){
  try{
    if(on){ wake = await navigator.wakeLock.request('screen'); wake.addEventListener('release',()=>{ wake=null; syncWake(); }); }
    else if(wake){ await wake.release(); wake=null; }
  }catch(e){ wake=null; toast('Ton navigateur ne permet pas de garder l\'écran allumé.'); }
  syncWake();
}
function syncWake(){ const b=$('wake'); if(b) b.setAttribute('aria-pressed', !!wake); }
document.addEventListener('visibilitychange',()=>{ if(document.visibilityState==='visible' && $('wake') && $('wake').dataset.want==='1' && !wake) setWake(true); });

function viewRecipe(r){
  recScale = 1;
  const pm = r.meta.find(m=>/^portions?$/i.test(m[0])); const pp = pm && String(pm[1]).match(/(\d+)(?:\s*[–-]\s*(\d+))?\s*(.*)$/);
  const pg0 = !pp && JSON.stringify(r.groups).match(/\(pour (\d+)\)/);
  recBase = pp ? +(pp[2]||pp[1]) : (pg0 ? +pg0[1] : 4); recN = recBase; recUnit = (pp && pp[3].trim()) || 'personnes';
  const baseGuess = !pp && !pg0;
  const c = r.ch, sib = D.filter(x=>x.ch===c), k = sib.indexOf(r);
  const prev = k>0?sib[k-1]:null, next = k<sib.length-1?sib[k+1]:null;
  const pills = r.meta.filter(m=>!/^portions?$/i.test(m[0])).concat([['Saison',sl(r)]])
    .map(m=>`<div class="pl"><span>${esc(m[0])}</span><b>${esc(m[1])}</b></div>`).join('');
  const ings = r.groups.map((g,gi)=>`${g.t?`<p class="gt">${esc(g.t)}</p>`:''}${(g.i||[]).map((it,ii)=>{
    const key=r.id+'-'+gi+'-'+ii; return `<button class="ing" data-k="${key}" aria-pressed="${done.has(key)}"><span class="itx" data-t="${esc(it)}">${esc(it)}</span></button>`;}).join('')}`).join('');
  const hasLb = r.steps.some(s=>/^##\s*/.test(s));
  const paras = () => { let o='',lb='',buf=[]; const fl=()=>{ if(buf.length||lb){ o+=`<p class="pa">${lb?`<span class="lb">${esc(lb)}</span>`:''}${buf.map(x=>lk(esc(x))).join(' ')}</p>`; } buf=[]; lb=''; }; r.steps.forEach(s=>{ if(/^##\s*/.test(s)){ fl(); lb=s.replace(/^##\s*/,''); } else buf.push(s); }); fl(); return o; };
  const steps = r.steps.length ? (hasLb ? paras() : `<ol class="steps">${r.steps.map(s=>`<li><span>${lk(esc(s))}</span></li>`).join('')}</ol>`)
    : '<p class="pending">Les étapes sont encore à écrire dans le carnet.</p>';
  main.innerHTML = `<div class="in cn${c.n}"><p class="cr"><a href="#sommaire">Sommaire</a> / <a href="#chapitre-${c.n}">${c.rn} · ${esc(c.title)}</a></p>
    <header class="phead"><a class="kick" href="#chapitre-${c.n}">${esc(c.title)}</a><h1 class="disp">${esc(r.name)}</h1>
      ${r.sub?`<p class="rsub">${esc(r.sub)}</p>`:''}${r.photo?`<img class="rphoto" src="${esc((window.PHOTOS||{})[r.photo]||r.photo)}" alt="${esc(r.name)}" loading="lazy">`:''}<div class="pills">${pills}</div>
      <div class="rtools"><button class="pillbtn" id="wake" type="button" aria-pressed="${!!wake}">☀ Mode cuisine</button><button class="pillbtn" type="button" data-act="print">Imprimer</button></div></header>
    <div class="ccols"><aside class="ccard ings"><h2>Ingrédients</h2>
        <div class="scl" role="group" aria-label="Nombre de portions"><span>Pour</span><button type="button" data-pm="-1" aria-label="Moins">−</button><b id="pn">${recN}</b><button type="button" data-pm="1" aria-label="Plus">+</button><span class="pu">${esc(recUnit)}</span></div>
        ${baseGuess?'<p class="hint" style="margin:0 0 6px">Quantités prévues pour 4 personnes.</p>':''}${ings}<p class="hint">Touche un ingrédient pour le cocher.</p></aside>
      <section class="prep"><h2>Préparation</h2>${steps}${hasLb||!r.steps.length?'':'<p class="hint">Touche une étape quand elle est faite.</p>'}</section></div>
    ${r.note?`<div class="sv"><span class="bd">À savoir</span><p>${lk(esc(r.note))}</p></div>`:''}
    ${ADMIN?`<div class="editfoot"><button class="editbtn" type="button" data-act="edit" data-id="${esc(r.id)}">✎ Modifier cette recette</button></div>`:''}
    <nav class="pager" aria-label="Recettes du chapitre">${prev?`<a href="#recette-${prev.id}"><small>← Précédente</small>${esc(prev.name)}</a>`:''}${next?`<a class="nx" href="#recette-${next.id}"><small>Suivante →</small>${esc(next.name)}</a>`:''}</nav></div>`;
}
document.addEventListener('click',e=>{ const b=e.target.closest('[data-pm]'); if(!b) return; e.stopPropagation();
  recN=Math.min(99,Math.max(1,recN+(+b.dataset.pm))); recScale=recN/recBase;
  $('pn').textContent=recN;
  document.querySelectorAll('.ing .itx').forEach(x=>{ x.textContent=scaleText(x.dataset.t,recScale); }); });

/* ---------- saisons ---------- */
function viewSeasons(){
  const order = SAISONS.map((m,i)=>[m,i]).sort((a,b)=>((a[1]-MONTH+12)%12)-((b[1]-MONTH+12)%12));
  const row = (lab,arr) => arr && arr.length ? `<div class="sl"><b>${lab}</b><div class="its">${arr.map(itemHtml).join('')}</div></div>` : '';
  main.innerHTML = `<div class="in ks"><p class="cr"><a href="#sommaire">Sommaire</a> / Saisons</p>
    <header class="phead chhead"><p class="kick">Mois par mois</p><h1 class="disp">Guide des saisons</h1><p class="rsub">Ce qui pousse, ce qui se pêche, ce qui sent bon.</p>
      <div class="mjump">${SAISONS.map((m,i)=>`<button type="button" data-go="m-${i}" aria-current="${i===MONTH}">${MABR[i]}</button>`).join('')}</div></header>
    <div class="slist">${order.map(([m,i])=>`<section class="smonth${i===MONTH?' now':''}" id="m-${i}">
      <h2>${esc(m.months)}${i===MONTH?'<span class="enc">ce mois-ci</span>':''}</h2>
      ${row('Légumes',m.v)}${row('Fruits',m.f)}${row('Herbes',m.h)}${row('Mer',m.m)}${row('Champignons',m.c)}</section>`).join('')}</div></div>`;
}

/* ---------- tips ---------- */
function viewGuide(){
  const G=GUIDE;
  const sec=(id,t,sub,body)=>`<section class="gsec" id="g-${id}"><h2>${t}</h2><p class="gs">${sub}</p>${body}</section>`;
  main.innerHTML = `<div class="in kg"><p class="cr"><a href="#sommaire">Sommaire</a> / Tips</p>
    <header class="phead chhead"><p class="kick">À garder sous la main</p><h1 class="disp">Tips</h1>
      <div class="gjump"><button type="button" data-go="g-viande">Viandes</button><button type="button" data-go="g-poisson">Poissons</button><button type="button" data-go="g-legumes">Légumes</button><button type="button" data-go="g-out">Outils</button><button type="button" data-go="g-stock">Frigo & placard</button><button type="button" data-go="g-tech">Techniques</button><button type="button" data-go="g-egg">Œufs</button>${G.V?'<button type="button" data-go="g-voc">Vocabulaire</button>':''}</div></header>
    ${sec('viande','Cuisson des viandes','Temps au kilo, au four.',cuissonBlock('viande'))}
    ${sec('poisson','Cuisson des poissons','Entiers au kilo, filets et pavés à l\'épaisseur.',cuissonBlock('poisson'))}
    ${sec('legumes','Cuisson des légumes','À l\'eau ou rôtis au four.',`<p class="cin">${esc(CUISSON.eau.intro)}</p>${simpleTable('À l\'eau',CUISSON.eau.rows)}<p class="cin" style="margin-top:26px">${esc(CUISSON.four.intro)}</p>${simpleTable('Au four',CUISSON.four.rows)}`)}
    ${sec('out','Outils essentiels','Peu de choses, mais des bonnes.',`<div class="gg">${G.T.map(v=>`<div class="gc"><b>${esc(v[0])}</b><span>${esc(v[1])}</span></div>`).join('')}</div>`)}
    ${sec('stock','Frigo et placard','Ce qui permet de cuisiner sans courses.',`<div class="gl">${G.F.map(f=>`<div class="gc"><b>${esc(f[0])}</b><ul>${f[1].map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>`).join('')}</div>`)}
    ${sec('tech','Techniques','Les gestes à maîtriser.',`<div class="gm">${G.M.map(m=>`<article class="tc"><h3>${esc(m[0])}</h3><p class="su">${esc(m[1])}</p><ol>${m[2].map(x=>`<li>${esc(x)}</li>`).join('')}</ol><p class="rq">${esc(m[3])}</p></article>`).join('')}</div>`)}
    ${sec('egg','Cuire un œuf','Quatre cuissons, quatre textures.',`<p class="eggin"><b>Pour les trois premiers :</b> sors les œufs du frigo, plonge-les doucement dans l'eau déjà bouillante avec une cuillère, lance le minuteur, puis passe-les tout de suite sous l'eau froide.</p>
      <div class="eggs">${EGGS.map(e=>`<article class="egg">${e[2]}<h3>${esc(e[0])}</h3><p class="et">${esc(e[1])}</p><p class="ed">${esc(e[3])}</p></article>`).join('')}</div>
      <p class="egnote"><b>Pour le poché :</b> fais frémir de l'eau avec 1 c. à s. de vinaigre, casse l'œuf dans une tasse, crée un léger tourbillon et glisse-le dans l'eau. Sors-le avec une écumoire et égoutte-le sur un papier absorbant.</p>`)}
    ${G.V?sec('voc','Vocabulaire','Les mots des recettes, en une ligne.',`<div class="gg">${G.V.map(v=>`<div class="gc"><b>${esc(v[0])}</b><span>${esc(v[1])}</span></div>`).join('')}</div>`):''}
    </div>`;
  main.querySelectorAll('.calc').forEach(updateCalc);
}
/* ---------- cuissons : tableaux et calculateur au kilo ---------- */
const fmtMin = m => { m=Math.round(m/5)*5; const h=Math.floor(m/60), r=m%60; return h ? h+' h'+(r?' '+String(r).padStart(2,'0'):'') : m+' min'; };
const cuissonTime = (c,kg) => Math.max(c.mini||0, c.min*kg+(c.plus||0));
function simpleTable(cap,rows){
  return `<div class="ctw"><table class="ctab"><caption>${esc(cap)}</caption><tbody>${rows.map(r=>`<tr><th scope="row">${esc(r[0])}</th>${r.length>2?`<td class="ct-t">${esc(r[1])}</td><td>${esc(r[2])}</td>`:`<td class="cc2">${esc(r[1])}</td>`}</tr>`).join('')}</tbody></table></div>`;
}
function cuissonBlock(k){
  const C = CUISSON[k];
  const opts = C.items.map((it,i)=>it.cuissons.map((c,j)=>`<option value="${i}-${j}">${esc(it.nom)}${it.cuissons.length>1?' · '+esc(c.c):''}</option>`).join('')).join('');
  const rows = C.items.map(it=>`<tr><th scope="row">${esc(it.nom)}<small>${esc(it.four)}</small></th><td>${it.cuissons.map(c=>`<span class="cc"><b>${esc(c.c)}</b> ${c.min} min/kg${c.plus?' + '+c.plus+' min':''}<i>${esc(c.coeur)}</i></span>`).join('')}</td></tr>`).join('');
  return `<p class="cin">${esc(C.intro)}</p>
    <div class="calc" data-k="${k}"><label for="cs-${k}">Quoi</label><select id="cs-${k}" class="cs">${opts}</select>
      <label for="cw-${k}">Poids (kg)</label><input id="cw-${k}" class="cw" type="text" inputmode="decimal" autocomplete="off" value="1">
      <output class="cr-out" for="cs-${k} cw-${k}" aria-live="polite"></output></div>
    <div class="ctw"><table class="ctab"><caption>Au four, par kilo</caption><tbody>${rows}</tbody></table></div>
    ${simpleTable(k==='viande'?'À la poêle':'Filets, pavés et fruits de mer',C.poele)}`;
}
function updateCalc(box){
  const C = CUISSON[box.dataset.k], [i,j] = box.querySelector('.cs').value.split('-').map(Number);
  const it = C.items[i], c = it.cuissons[j], kg = parseFloat(String(box.querySelector('.cw').value).trim().replace(/\s/g,'').replace(',','.'));
  box.querySelector('.cr-out').innerHTML = kg>0 && kg<=20
    ? `<b>${fmtMin(cuissonTime(c,kg))}</b><span>${esc(it.four)}</span><span>À cœur : ${esc(c.coeur)}</span>`
    : '<span>Indique un poids en kilos, par exemple 1,2.</span>';
}
document.addEventListener('input',e=>{ const b=e.target.closest('.calc'); if(b) updateCalc(b); });
document.addEventListener('change',e=>{ const b=e.target.closest('.calc'); if(b) updateCalc(b); });

document.addEventListener('click',e=>{ const b=e.target.closest('[data-go]'); if(b){ const t=document.getElementById(b.dataset.go); if(t) t.scrollIntoView({behavior:'smooth',block:'start'}); } });

/* ---------- édition ---------- */
function metaRow(l,v){ const n=++uid; return `<div class="edrow edmeta"><input class="ml" id="ed-ml-${n}" aria-label="Intitulé" placeholder="Ex. Cuisson" value="${esc(l)}"><input class="mv" id="ed-mv-${n}" aria-label="Valeur" placeholder="Ex. 25 min à 200 °C" value="${esc(v)}"><button class="btn sm del" type="button" data-act="rmrow">Retirer</button></div>`; }
function groupBox(t,items){ const n=++uid; return `<div class="edgroup"><input class="gt-in" id="ed-gt-${n}" aria-label="Titre du groupe (facultatif)" placeholder="Titre du groupe (facultatif), ex. Sauce" value="${esc(t)}"><textarea id="ed-gi-${n}" aria-label="Ingrédients, un par ligne" placeholder="Un ingrédient par ligne">${esc((items||[]).join('\n'))}</textarea><div><button class="btn sm del" type="button" data-act="rmgroup">Retirer ce groupe</button></div></div>`; }
function viewEdit(r){
  const isNew = !r.id, c = r.ch || CH[1];
  const groups = (r.groups&&r.groups.length?r.groups:[{t:'',i:[]}]).map(g=>groupBox(g.t||'',g.i)).join('');
  const metas = (r.meta&&r.meta.length?r.meta:(isNew?[['Portions','4 personnes'],['Préparation',''],['Cuisson','']]:[])).map(m=>metaRow(m[0],m[1])).join('');
  main.innerHTML = `<div class="in cn${c.n}"><p class="cr"><a href="#sommaire">Sommaire</a> / ${isNew?'Nouvelle recette':'Modification'}</p>
    <header class="phead"><p class="kick">${isNew?'Nouvelle page':'Modifier'}</p><h1 class="disp">${isNew?'Nouvelle recette':esc(r.name)}</h1></header>
    <form class="ed" id="edform" novalidate>
    <p class="hint" style="margin:0">La modification est gardée sur cet appareil. Pour la mettre sur GitHub : « Télécharger recipes.json » en bas de l'accueil, puis remplace le fichier dans le dépôt.</p>
    <label for="ed-name">Titre (le plat principal)</label><input id="ed-name" value="${esc(isNew?'':r.name)}">
    <label for="ed-sub">Sous-titre (l'accompagnement)</label><input id="ed-sub" value="${esc(r.sub||'')}">
    <div class="two"><div><label for="ed-chap">Chapitre</label><select id="ed-chap">${CH.map(x=>`<option value="${x.n}" ${x.n===c.n?'selected':''}>${esc(x.title)}</option>`).join('')}</select></div>
    <div><label for="ed-season">Saison</label><select id="ed-season">${SEASONS.concat(['Toutes']).map(s=>`<option value="${s}" ${(r.saison||'Toutes')===s?'selected':''}>${s==='Toutes'?'Toutes saisons':s}</option>`).join('')}</select></div></div>
    <span class="lb">Temps et infos</span><div id="ed-metas" style="display:grid;gap:8px">${metas}</div>
    <div><button class="btn sm" type="button" data-act="addmeta">+ Ajouter une info</button></div>
    <span class="lb">Ingrédients</span><div id="ed-groups" style="display:grid;gap:12px">${groups}</div>
    <div><button class="btn sm" type="button" data-act="addgroup">+ Ajouter un groupe</button></div>
    <label for="ed-steps">Étapes (une par ligne ; commence une ligne par ## pour un titre de partie)</label><textarea id="ed-steps" style="min-height:180px">${esc((r.steps||[]).join('\n'))}</textarea>
    <label for="ed-note">À savoir</label><textarea id="ed-note" style="min-height:80px">${esc(r.note||'')}</textarea>
    <p class="edmsg" id="edmsg" role="status"></p>
    <div class="edbar"><button class="btn pri" type="button" data-act="save" data-id="${esc(r.id||'')}">Enregistrer</button><button class="btn" type="button" data-act="cancel">Annuler</button>
    ${isNew?'':`<span id="delzone"><button class="btn del" type="button" data-act="del">Supprimer cette recette</button></span>`}</div>
  </form></div>`;
}
/* même forme et même ordre de champs que recipes.json */
function strip(r){ return {chap:r.chap,groups:r.groups||[],meta:r.meta||[],name:r.name,note:r.note||'',order:r.order||0,saison:r.saison,steps:r.steps||[],sub:r.sub||'',id:r.id,...(r.photo?{photo:r.photo}:{})}; }
function saveRecipe(id){
  const msg=$('edmsg'); const name=$('ed-name').value.trim();
  if(!name){ msg.textContent='Ajoute un titre.'; $('ed-name').focus(); return; }
  const lines=t=>t.split('\n').map(x=>x.trim()).filter(Boolean);
  const meta=[...document.querySelectorAll('.edmeta')].map(r=>[r.querySelector('.ml').value.trim(),r.querySelector('.mv').value.trim()]).filter(m=>m[0]&&m[1]);
  const groups=[...document.querySelectorAll('.edgroup')].map(g=>({t:g.querySelector('.gt-in').value.trim(),i:lines(g.querySelector('textarea').value)})).filter(g=>g.i.length);
  const all = merged(), old = id ? all.find(x=>x.id===id) : null;
  const order = old ? (old.order||0) : (all.reduce((m,x)=>Math.max(m,x.order||0),0)+10);
  const nid = id || ('r'+Date.now().toString(36));
  const rec = strip({id:nid,order,name,chap:+$('ed-chap').value,saison:$('ed-season').value,sub:$('ed-sub').value.trim(),meta,groups,steps:lines($('ed-steps').value),note:$('ed-note').value.trim()});
  LOCAL.edits[nid] = rec; LOCAL.deleted = LOCAL.deleted.filter(x=>x!==nid);
  if(!saveLocal()){ msg.textContent='Impossible d\'enregistrer : le navigateur bloque le stockage (navigation privée ?).'; return; }
  prep(); editing=null;
  if(location.hash==='#recette-'+nid) route(); else location.hash='recette-'+nid;
  toast('Recette enregistrée sur cet appareil.');
}
function deleteRecipe(id){
  delete LOCAL.edits[id]; if(BASE.some(r=>r.id===id) && !LOCAL.deleted.includes(id)) LOCAL.deleted.push(id);
  saveLocal(); prep(); editing=null; location.hash='sommaire'; route();
}
function exportJson(){
  const data = JSON.stringify(D.map(strip),null,2)+'\n';
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([data],{type:'application/json'}));
  a.download = 'recipes.json'; document.body.appendChild(a); a.click(); a.remove();
  toast('recipes.json téléchargé. Remplace celui du dépôt GitHub pour publier.');
}
function readJsonFile(cb){
  const inp = document.createElement('input'); inp.type='file'; inp.accept='application/json,.json';
  inp.onchange = async () => { try{
    const arr = JSON.parse(await inp.files[0].text());
    if(!Array.isArray(arr) || !arr.every(r=>r && r.id && r.name)) throw 0;
    cb(arr);
  }catch(e){ toast('Fichier illisible : il faut un recipes.json de ce livre.'); } };
  inp.click();
}
/* importer = remplacer ce qu'affiche le livre par le contenu du fichier (en modifications locales) */
function importJson(){
  readJsonFile(arr=>{
    const same = (a,b) => JSON.stringify(strip(a))===JSON.stringify(strip(b));
    LOCAL = {edits:{}, deleted: BASE.filter(b=>!arr.some(r=>r.id===b.id)).map(b=>b.id)};
    arr.forEach(r=>{ const b = BASE.find(x=>x.id===r.id); if(!b || !same(b,r)) LOCAL.edits[r.id] = strip(r); });
    saveLocal(); prep(); route(); toast(plural(arr.length)+' importées.');
  });
}

/* ---------- navigation ---------- */
function ampFix(root){
  root.querySelectorAll('h1,h2,h3,strong,.pager a').forEach(el=>{
    const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT); const ns=[]; let n;
    while((n=w.nextNode())) if(n.nodeValue.includes('&') && !n.parentNode.classList.contains('amp')) ns.push(n);
    ns.forEach(t=>{ const parts=t.nodeValue.split('&'); const fr=document.createDocumentFragment();
      parts.forEach((x,i)=>{ if(i){ const s=document.createElement('span'); s.className='amp'; s.textContent='&'; fr.appendChild(s);} fr.appendChild(document.createTextNode(x)); });
      t.parentNode.replaceChild(fr,t); });
  });
}
let lastKey='';
function route(){
  let h=(location.hash||'').replace(/^#/,''), m, key;
  if(h==='admin'||h==='lecture'){ ADMIN = h==='admin'; try{ ADMIN?localStorage.setItem('julai-admin','1'):localStorage.removeItem('julai-admin'); }catch(e){}
    history.replaceState(null,'',location.pathname+location.search); h=''; setTimeout(()=>toast(ADMIN?'Mode édition activé sur cet appareil.':'Mode lecture.'),50); }
  if(editing){
    const r = editing==='new' ? {} : D.find(x=>x.id===editing);
    if(r){ buildNav(r.ch?r.ch.id:''); viewEdit(r); window.scrollTo(0,0); return; }
    editing=null;
  }
  const rec = (m=h.match(/^recette-([A-Za-z0-9_-]+)$/)) && D.find(x=>x.id===m[1]);
  if(rec){ key=h; buildNav(rec.ch.id); viewRecipe(rec); document.title = rec.name+' · eats julaï'; }
  else if(h==='saisons'){ key=h; buildNav('saisons'); viewSeasons(); document.title='Saisons · eats julaï'; }
  else if(h==='guide'){ key=h; buildNav('guide'); viewGuide(); document.title='Tips · eats julaï'; }
  else if((m=h.match(/^chapitre-([1-7])$/))){ const c=CH[+m[1]-1]; key=h; buildNav(c.id); viewChapter(c); document.title=c.title+' · eats julaï'; }
  else { key='home'; buildNav(''); viewHome(); document.title='Mes recettes · eats julaï'; }
  ampFix(main);
  if(key!==lastKey){ window.scrollTo(0,0); lastKey=key; }
}
window.addEventListener('hashchange', ()=>{ if(editing && location.hash!==editHash) editing=null; route(); });
document.addEventListener('input', e=>{ if(e.target.id==='q'){ st.q=e.target.value; fillList(); } });
document.addEventListener('click', e=>{
  if(e.target.closest('.foot .sig')){ const t=Date.now(); const c=(e.target._c=(t-(e.target._t||0)<700?(e.target._c||0):0)+1); e.target._t=t;
    if(c>=3){ e.target._c=0; ADMIN=!ADMIN; try{ ADMIN?localStorage.setItem('julai-admin','1'):localStorage.removeItem('julai-admin'); }catch(x){} route(); toast(ADMIN?'Mode édition activé sur cet appareil.':'Mode lecture.'); } return; }
  const act=e.target.closest('[data-act]');
  if(act){
    const a=act.dataset.act;
    if(a==='new'){ editing='new'; editHash=location.hash; route(); }
    else if(a==='edit'){ editing=act.dataset.id; editHash=location.hash; route(); }
    else if(a==='cancel'){ editing=null; route(); }
    else if(a==='addmeta'){ $('ed-metas').insertAdjacentHTML('beforeend',metaRow('','')); }
    else if(a==='addgroup'){ $('ed-groups').insertAdjacentHTML('beforeend',groupBox('',[])); }
    else if(a==='rmrow'){ act.closest('.edrow').remove(); }
    else if(a==='rmgroup'){ act.closest('.edgroup').remove(); }
    else if(a==='save'){ saveRecipe(act.dataset.id); }
    else if(a==='del'){ $('delzone').innerHTML='<span class="hintd">Supprimer définitivement ? </span><button class="btn sm pri" type="button" data-act="del2">Oui, supprimer</button> <button class="btn sm" type="button" data-act="del0">Non</button>'; }
    else if(a==='del0'){ $('delzone').innerHTML='<button class="btn del" type="button" data-act="del">Supprimer cette recette</button>'; }
    else if(a==='del2'){ deleteRecipe(editing); }
    else if(a==='export'){ exportJson(); }
    else if(a==='import'){ importJson(); }
    else if(a==='print'){ window.print(); }
    else if(a==='reset'){ $('footacts').innerHTML='<span class="hintd">Effacer les modifications faites sur cet appareil ?</span><button class="pillbtn" type="button" data-act="reset2">Oui, effacer</button><button class="pillbtn" type="button" data-act="reset0">Non</button>'; }
    else if(a==='reset0'){ route(); }
    else if(a==='reset2'){ LOCAL={edits:{},deleted:[]}; try{localStorage.removeItem(LS_KEY);}catch(x){} prep(); route(); toast('Modifications effacées.'); }
    else if(a==='loadfile'){ readJsonFile(arr=>{ BASE=arr; prep(); route(); }); }
    return;
  }
  if(e.target.closest('#wake')){ const b=$('wake'); const on=!wake; b.dataset.want=on?'1':'0'; setWake(on); return; }
  if(e.target.closest('#theme')){ const r=document.documentElement; const dark = r.dataset.theme ? r.dataset.theme==='dark' : matchMedia('(prefers-color-scheme: dark)').matches; r.dataset.theme = dark?'light':'dark'; try{localStorage.setItem('julai-theme',r.dataset.theme);}catch(x){} return; }
  if(e.target.closest('#rand')){ const pool=D.filter(match); const r=pool[Math.floor(Math.random()*pool.length)]; if(r) location.hash='recette-'+r.id; return; }
  const li=e.target.closest('.steps li'); if(li && !e.target.closest('a')){ li.classList.toggle('done'); return; }
  const ing=e.target.closest('.ing');
  if(ing){ const k=ing.dataset.k, on=!done.has(k); on?done.add(k):done.delete(k); ing.setAttribute('aria-pressed',on); return; }
  const chip=e.target.closest('.chip');
  if(chip){
    st.season = st.season===chip.dataset.season ? '' : chip.dataset.season;
    document.querySelectorAll('.chip').forEach(b=>b.setAttribute('aria-pressed', st.season===b.dataset.season));
    fillList();
  }
});
document.addEventListener('submit', e=>e.preventDefault());
try{ const t=localStorage.getItem('julai-theme'); if(t) document.documentElement.dataset.theme=t; }catch(e){}

/* ---------- démarrage : lecture de recipes.json ---------- */
async function boot(){
  loadLocal();
  /* version « un seul fichier » : les recettes sont déjà dans la page */
  if(Array.isArray(window.RECIPES)){ BASE = window.RECIPES; prep(); route(); return; }
  try{
    const res = await fetch('recipes.json', {cache:'no-cache'});
    if(!res.ok) throw new Error(res.status);
    const data = await res.json();
    if(!Array.isArray(data)) throw new Error('format');
    BASE = data; prep(); route();
  }catch(e){
    /* ouvert en double-cliquant sur index.html, le navigateur refuse de lire le fichier voisin */
    buildNav('');
    main.innerHTML = `<div class="in cn0"><section class="hero"><p class="sig">eats julaï</p><h1 class="disp">Mes <em>recettes</em></h1>
      <p class="rsub">Le livre n'a pas pu lire <b>recipes.json</b>. Ouvert directement depuis ton ordinateur, le navigateur bloque cette lecture : choisis le fichier toi-même.</p>
      <p style="margin-top:22px"><button class="pillbtn rand" type="button" data-act="loadfile">Choisir recipes.json</button></p></section></div>`;
  }
}
boot();


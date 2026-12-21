/* eats julaï — logique du carnet.
   Les recettes viennent de recipes.json (source officielle, sur GitHub).
   Ce qu'on modifie dans le carnet est gardé dans le navigateur, par-dessus recipes.json,
   jusqu'à ce qu'on exporte un nouveau recipes.json et qu'on le committe. */

/* ---------- constantes et petits outils ---------- */
const SHORT = ['Dips & sauces','Bases','Entrées','Viandes','Poissons','Légumes','Desserts'];
const CH = ['Dips & sauces','Bases','Entrées','Viandes','Poissons','Légumes, pâtes & autres','Desserts'].map((title,i)=>({n:i+1,id:'c'+(i+1),title,short:SHORT[i]}));
const SEASONS = ['Printemps','Été','Automne','Hiver'];
const norm = s => String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const $ = id => document.getElementById(id);
const esc = s => String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const sl = r => r.saison==='Toutes' ? 'Toute l\'année' : r.saison;
const lk = t => t.replace(/\[([^\]]+)\]\(#([A-Za-z0-9_-]+)\)/g,'<a class="inl" href="#$2">$1</a>');
const plural = n => n+' recette'+(n>1?'s':'');
const short = n => String(n).split(',')[0];

const itemHtml = x => `<span class="it">${ICO[ICMAP[x]||'feuille']}<span>${esc(x)}</span></span>`;
const MONTH = new Date().getMonth();
const MABR = ['Janv.','Févr.','Mars','Avril','Mai','Juin','Juil.','Août','Sept.','Oct.','Nov.','Déc.'];
const NOW_SEASON = [11,0,1].includes(MONTH)?'Hiver':MONTH<5?'Printemps':MONTH<8?'Été':'Automne';

/* ---------- temps total ----------
   On additionne toutes les durées de la recette (préparation, repos, cuisson…)
   et on arrondit sur une grille simple : 15, 30, 45 min, 1 h, 1 h 30, 2 h… 1 nuit.
   Comme ça, toutes les lignes affichent la même chose : un temps, une saison. */
function minutesOf(v){
  const s = String(v); if(/nuit/i.test(s)) return 720;
  let t = 0;
  s.split('+').forEach(p=>{
    p = p.replace(/(\d+)\s*[–-]\s*\d+/g,'$1');            /* « 40–45 min » : on garde 40 */
    const h = p.match(/(\d+(?:[.,]\d+)?)\s*h(?![a-zà-ÿ])(?:\s*(\d+))?/i), m = p.match(/(\d+)\s*min/);
    if(h) t += parseFloat(h[1].replace(',','.'))*60 + (h[2]?+h[2]:0);
    if(m && !(h && h[2])) t += +m[1];
  });
  return t;
}
function totalMin(r){ return (r.meta||[]).filter(m=>!/^portions?$/i.test(m[0])).reduce((a,m)=>a+minutesOf(m[1]),0); }
function fmtTotal(t){
  if(!t) return '';
  if(t>=720) return '1 nuit';
  const s = t<=60 ? 15 : t<240 ? 30 : 60, r = Math.max(s, Math.ceil((t-s/3)/s)*s);
  if(r<60) return r+' min';
  const h = Math.floor(r/60), m = r%60; return h+' h'+(m?' '+m:'');
}
const timeOf = r => fmtTotal(totalMin(r));

/* ---------- données ----------
   BASE  : les recettes de recipes.json
   LOCAL : les changements faits sur cet appareil { edits: {id: recette}, deleted: [id] }
   Le carnet affiche BASE + LOCAL. Une nouvelle recette ajoutée sur GitHub apparaît donc
   même si on a des modifications locales. */
const LS_KEY = 'julai-modifs-v2';
let BASE = [], LOCAL = {edits:{}, deleted:[]}, D = [], NEWEST = [];
let editing = null, editHash = '', uid = 0;

function loadLocal(){
  try{ const v = JSON.parse(localStorage.getItem(LS_KEY)); if(v && v.edits && v.deleted) LOCAL = v; }catch(e){}
}
function saveLocal(){
  try{ localStorage.setItem(LS_KEY, JSON.stringify(LOCAL)); return true; }catch(e){ return false; }
}
function merged(){
  const out = BASE.filter(r=>!LOCAL.deleted.includes(r.id)).map(r=>LOCAL.edits[r.id]||r);
  Object.values(LOCAL.edits).forEach(r=>{ if(!BASE.some(b=>b.id===r.id) && !LOCAL.deleted.includes(r.id)) out.push(r); });
  return out;
}

function prep(){
  const m = merged();
  D = m.map(x=>Object.assign({},x)).sort((a,b)=>(a.order||0)-(b.order||0));
  D.forEach(r=>{
    r.ch = CH[(r.chap||3)-1]||CH[2];
    r.name=r.name||'Sans titre'; r.sub=r.sub||''; r.note=r.note||''; r.saison=r.saison||'Toutes';
    r.meta=r.meta||[]; r.groups=r.groups||[]; r.steps=r.steps||[];
    r.hay = norm(r.name+' '+r.sub+' '+r.ch.title+' '+r.groups.map(g=>(g.i||[]).join(' ')).join(' '));
  });
  /* ordre d'ajout : la dernière recette du fichier (ou la dernière créée ici) est la plus récente */
  NEWEST = m.map(x=>D.find(r=>r.id===x.id)).filter(Boolean).reverse();
}
const inSeason = r => r.saison==='Toutes' || r.saison===NOW_SEASON;
/* à la une : « une »: true dans recipes.json, sinon la recette la plus récente de saison qui a une photo */
const une = () => D.find(r=>r.une) || NEWEST.find(r=>inSeason(r)&&r.photo) || NEWEST.find(inSeason) || NEWEST[0];

const st = {q:'', season:NOW_SEASON};
const done = new Set();
const main = $('main');

function toast(t){ let n=$('toast'); if(!n){ n=document.createElement('p'); n.id='toast'; n.className='toast'; n.setAttribute('role','status'); document.body.appendChild(n); n.addEventListener('click',()=>n.remove()); } n.textContent=t; clearTimeout(toast.t); toast.t=setTimeout(()=>n.remove(),4200); }

function buildNav(active){
  const k=$('kick'); if(k) k.textContent = `${NOW_SEASON} · ${plural(D.length)}`;
  $('nav').innerHTML = `<a class="som" href="#sommaire" ${active==='sommaire'?'aria-current="page"':''}>Sommaire</a>`
    + CH.map(c=>`<a href="#chapitre-${c.n}" ${active===c.id?'aria-current="page"':''}>${esc(c.short)}</a>`).join('');
  const cur = $('nav').querySelector('[aria-current]'); if(cur && $('nav').scrollWidth>$('nav').clientWidth) cur.scrollIntoView({block:'nearest',inline:'center'});
}
/* une ligne de liste : nom, sous-titre, et toujours les deux mêmes infos à droite */
const row = r => `<a href="#recette-${r.id}"><b>${esc(short(r.name))}</b><span class="tm">${esc(timeOf(r)||'—')}</span><span class="ss">${esc(sl(r))}</span>${r.sub?`<em>${esc(r.sub)}</em>`:''}</a>`;
const list = l => l.length ? `<div class="list">${l.map(row).join('')}</div>` : '<p class="empty">Rien pour l\'instant.</p>';
const twoCols = l => { const h=Math.ceil(l.length/2); return l.length ? `<div class="two"><div class="list">${l.slice(0,h).map(row).join('')}</div><div class="list">${l.slice(h).map(row).join('')}</div></div>` : '<p class="empty">Rien pour l\'instant.</p>'; };
const crumb = (...p) => `<p class="crumb"><a href="#accueil">Accueil</a>${p.map(x=>`<i>/</i>${x}`).join('')}</p>`;

let ADMIN=false; try{ ADMIN = localStorage.getItem('julai-admin')==='1'; }catch(e){}
function footer(){
  const n = Object.keys(LOCAL.edits).length + LOCAL.deleted.length;
  const links = `<span class="links"><a href="#sommaire">Sommaire</a><a href="#saisons">Saisons</a><a href="#guide">Tips</a></span>`;
  if(!ADMIN) return `<footer class="foot"><span><span class="sig">eats julaï</span> · ${plural(D.length)}</span>${links}</footer>`;
  return `<footer class="foot"><span><span class="sig">eats julaï</span> · ${plural(D.length)}${n?` · <b>${n} modification${n>1?'s':''} pas encore sur GitHub</b>`:''}</span>${links}<span class="acts" id="footacts">
    <button class="pillbtn" type="button" data-act="new">+ Ajouter une recette</button>
    <button class="pillbtn" type="button" data-act="export">Télécharger recipes.json</button>
    <button class="pillbtn" type="button" data-act="import">Importer un .json</button>
    ${n?'<button class="pillbtn" type="button" data-act="reset">Annuler mes modifications</button>':''}</span></footer>`;
}
const photoOf = r => { if(!r.photo) return ''; const p=(window.PHOTOS||{})[r.photo]; return p || (r.photo+(window.V?'?v='+window.V:'')); };

/* ---------- accueil ---------- */
/* petits dessins au trait, un par chapitre (couleur = celle de l'encadré) */
const DRAW = [
  '<path d="M8 28h48c0 14-11 24-24 24S8 42 8 28z"/><path d="M20 28c3-5 9-5 12 0M34 28c2-3 6-3 8 0"/><path d="M42 26l11-17"/>',
  '<path d="M32 60V40"/><path d="M32 40c-11-5-12-28 0-34c12 6 11 29 0 34z"/><path d="M32 40c-4-7-4-26 0-34M32 40c4-7 4-26 0-34"/>',
  '<circle cx="32" cy="34" r="24"/><circle cx="32" cy="34" r="15"/><path d="M25 38c1-8 8-12 15-12c0 7-5 13-15 12zM25 38l8-7"/>',
  '<path d="M27 37c-5-11 2-27 15-27c9 0 15 8 13 17c-2 10-13 15-24 12z"/><path d="M29 38L17 50"/><circle cx="13" cy="49" r="4"/><circle cx="18" cy="54" r="4"/>',
  '<path d="M6 32c9-12 27-16 40-6l11-9v30l-11-9c-13 10-31 6-40-6z"/><circle cx="19" cy="30" r="1.6" fill="currentColor"/><path d="M30 24c3 5 3 11 0 16"/>',
  '<path d="M12 54l30-30c5-5 12 2 7 7L19 61c-3 2-9-3-7-7z" transform="translate(0 -4)"/><path d="M44 16l2-10M48 20l10-4M44 18c-4-4-8-5-12-4"/><path d="M26 38l5 5M33 31l4 4"/>',
  '<circle cx="21" cy="46" r="9"/><circle cx="43" cy="48" r="9"/><path d="M22 37c2-12 8-21 18-26M42 39c0-10-1-19-2-28"/><path d="M40 11c6-5 13-3 16 2c-7 4-12 3-16-2z"/>'
];
const draw = i => `<svg viewBox="0 0 64 64" aria-hidden="true">${DRAW[i]||DRAW[0]}</svg>`;

function viewHome(){
  const u = une(), ph = u && photoOf(u);
  const latest = NEWEST.filter(r=>r!==u).slice(0,6);
  const info = u ? [timeOf(u), sl(u)].filter(Boolean).join(' · ') : '';
  main.innerHTML = `<h1 class="sr">eats julaï</h1>
    ${u?`<a class="lead${ph?'':' np'}" href="#recette-${u.id}">
      ${ph?`<div class="ph"><img src="${esc(ph)}" alt="${esc(u.name)}" width="1000" height="1000"></div>`:''}
      <div class="tx"><p class="k"><span>À la une</span> · ${esc(u.ch.short)}</p><h2><span>${esc(u.name)}</span></h2>
        ${u.sub?`<p class="sub">${esc(u.sub)}</p>`:''}<p class="meta">${esc(info)}</p><p class="go"><span>Lire la recette</span> →</p></div>
    </a>`:''}
    <div class="sh"><h2>Les chapitres</h2><a href="#sommaire">Tout le sommaire</a></div>
    <div class="chs">${CH.map((c,i)=>`<a href="#chapitre-${c.n}">${draw(i)}<span><b>${esc(c.short)}</b><small>${plural(D.filter(r=>r.ch===c).length)}</small></span></a>`).join('')}<a class="all" href="#sommaire"><svg viewBox="0 0 64 64" aria-hidden="true"><path d="M14 10h30l8 8v36H14z"/><path d="M22 26h22M22 34h22M22 42h14"/></svg><span><b>Sommaire</b><small>${plural(D.length)}</small></span></a></div>
    <div class="sh"><h2>Derniers ajouts</h2></div>
    ${twoCols(latest)}
    <div class="sh"><h2>De saison</h2><a href="#saisons">Le calendrier</a></div>
    <div class="seg" role="group" aria-label="Saison">${SEASONS.concat(['Toutes']).map(s=>`<button type="button" data-season="${s}" aria-pressed="${st.season===s}">${s==='Toutes'?'Toute l\'année':s}</button>`).join('')}</div>
    <div id="sl">${twoCols(D.filter(r=>r.saison===st.season))}</div>${footer()}`;
}

/* ---------- sommaire ---------- */
function viewSommaire(){
  main.innerHTML = `${crumb()}<h1 class="big">Sommaire</h1>
    <div class="toc">${CH.map(c=>{ const l=D.filter(r=>r.ch===c); return `<a href="#chapitre-${c.n}"><b>${esc(c.title)}</b><span>${plural(l.length)}</span><small>${esc(l.slice(0,4).map(r=>short(r.name)).join(' · '))}${l.length>4?' …':''}</small></a>`; }).join('')}</div>
    <div class="extra"><a href="#saisons">Le calendrier des saisons</a><a href="#guide">Tips : cuissons, gestes, placard</a></div>${footer()}`;
}

/* ---------- chapitre ---------- */
function viewChapter(c){
  const l = D.filter(r=>r.ch===c), p = CH[c.n-2], n = CH[c.n];
  main.innerHTML = `${crumb('<a href="#sommaire">Sommaire</a>')}
    <div class="chh"><h1 class="big">${esc(c.title)}</h1><p class="lede">${plural(l.length)}</p></div>
    ${list(l)}
    <div class="pn">${p?`<a href="#chapitre-${p.n}">← ${esc(p.title)}</a>`:'<span></span>'}${n?`<a href="#chapitre-${n.n}">${esc(n.title)} →</a>`:''}</div>${footer()}`;
}

/* ---------- recherche ---------- */
function viewSearch(t){
  const f = norm(t), l = D.filter(r=>r.hay.includes(f));
  main.innerHTML = `${crumb('<span>Recherche</span>')}<h1 class="big">« ${esc(t)} »</h1><p class="lede" style="margin-bottom:20px">${plural(l.length)}</p>
    ${l.length?list(l):'<p class="empty">Rien trouvé. Essaie un ingrédient : chocolat, courgette, citron…</p>'}${footer()}`;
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

/* ---------- fiche recette ---------- */
const QRE = /^([\d½¼¾⅓⅔]+(?:[.,/]\d+)?[½¼¾]?(?:\s*(?:–|-|à)\s*[\d½¼¾⅓⅔]+(?:[.,/]\d+)?[½¼¾]?)?)(?=\s|$)\s*/;
function ingInner(t){ const m = t.match(QRE); return m ? `<b>${esc(m[1])}</b><span>${esc(t.slice(m[0].length))}</span>` : `<b></b><span>${esc(t)}</span>`; }

function viewRecipe(r){
  recScale = 1;
  const pm = r.meta.find(m=>/^portions?$/i.test(m[0])); const pp = pm && String(pm[1]).match(/(\d+)(?:\s*[–-]\s*(\d+))?\s*(.*)$/);
  const pg0 = !pp && JSON.stringify(r.groups).match(/\(pour (\d+)\)/);
  recBase = pp ? +(pp[2]||pp[1]) : (pg0 ? +pg0[1] : 4); recN = recBase; recUnit = (pp && pp[3].replace(/\(.*\)/,'').trim()) || 'personnes';
  const baseGuess = !pp && !pg0;
  const c = r.ch, sib = D.filter(x=>x.ch===c), k = sib.indexOf(r);
  const prev = k>0?sib[k-1]:null, next = k<sib.length-1?sib[k+1]:null;
  const ph = photoOf(r);
  const ings = r.groups.map((g,gi)=>`${g.t?`<p class="grp">${esc(g.t)}</p>`:''}${(g.i||[]).map((it,ii)=>{
    const key=r.id+'-'+gi+'-'+ii; return `<button class="ing" type="button" data-k="${key}" data-t="${esc(it)}" aria-pressed="${done.has(key)}">${ingInner(it)}</button>`;}).join('')}`).join('');
  const parts = []; r.steps.forEach(s=>{ if(/^##\s*/.test(s)) parts.push({t:s.replace(/^##\s*/,''),l:[]}); else { if(!parts.length) parts.push({t:'',l:[]}); parts[parts.length-1].l.push(s); } });
  const steps = r.steps.length ? parts.map(p=>`${p.t?`<h4>${esc(p.t)}</h4>`:''}${p.l.length?`<ol>${p.l.map(s=>`<li>${lk(esc(s))}</li>`).join('')}</ol>`:''}`).join('')
    : '<p class="pending">Les étapes sont encore à écrire dans le carnet.</p>';
  main.innerHTML = `<div class="rtop">${crumb('<a href="#sommaire">Sommaire</a>',`<a href="#chapitre-${c.n}">${esc(c.title)}</a>`)}
    <div class="pn">${prev?`<a href="#recette-${prev.id}">← ${esc(short(prev.name))}</a>`:'<span></span>'}${next?`<a href="#recette-${next.id}">${esc(short(next.name))} →</a>`:''}</div></div>
    <div class="ft"><h1 class="big">${esc(r.name)}</h1>${r.sub?`<p class="sub">${esc(r.sub)}</p>`:''}</div>
    <div class="fm"><div><small>Temps</small><b>${esc(timeOf(r)||'—')}</b></div><div><small>Saison</small><b>${esc(sl(r))}</b></div><div><small>Pour</small><b>${esc(recBase+' '+recUnit)}</b></div>
      <div class="rt"><button class="tb" id="wake" type="button" aria-pressed="${!!wake}">Mode cuisine</button><button class="tb" type="button" data-act="print">Imprimer</button></div></div>
    <div class="fb${ph?' ph3':''}">${ph?`<div class="ph"><img src="${esc(ph)}" alt="${esc(r.name)}" width="1000" height="1000"></div>`:''}
      <div><h3 class="t">Ingrédients</h3>
        <div class="pm" role="group" aria-label="Nombre de portions"><span>Pour</span><button type="button" data-pm="-1" aria-label="Moins">−</button><output id="pn">${recN}</output><button type="button" data-pm="1" aria-label="Plus">+</button><span>${esc(recUnit)}</span></div>
        ${baseGuess?'<p class="hint" style="margin:0 0 6px">Quantités prévues pour 4 personnes.</p>':''}${ings}<p class="hint">Touche un ingrédient pour le cocher.</p></div>
      <div class="st"><h3 class="t">Préparation</h3>${steps}${r.note?`<p class="note"><b>À savoir</b>${lk(esc(r.note))}</p>`:''}</div></div>
    ${ADMIN?`<div class="editfoot"><button class="btn" type="button" data-act="edit" data-id="${esc(r.id)}">Modifier cette recette</button></div>`:''}
${footer()}`;
}
document.addEventListener('click',e=>{ const b=e.target.closest('[data-pm]'); if(!b) return; e.stopPropagation();
  recN=Math.min(99,Math.max(1,recN+(+b.dataset.pm))); recScale=recN/recBase;
  $('pn').textContent=recN;
  document.querySelectorAll('.ing[data-t]').forEach(x=>{ x.innerHTML=ingInner(scaleText(x.dataset.t,recScale)); }); });

/* ---------- saisons ---------- */
function viewSeasons(){
  const order = SAISONS.map((m,i)=>[m,i]).sort((a,b)=>((a[1]-MONTH+12)%12)-((b[1]-MONTH+12)%12));
  const line = (lab,arr) => arr && arr.length ? `<div class="sl"><b>${lab}</b><div class="its">${arr.map(itemHtml).join('')}</div></div>` : '';
  main.innerHTML = `${crumb('<a href="#sommaire">Sommaire</a>')}
    <div class="chh"><h1 class="big">Saisons</h1><p class="lede">Mois par mois : ce qui pousse, ce qui se pêche, ce qui sent bon.</p>
      <div class="jump">${SAISONS.map((m,i)=>`<button type="button" data-go="m-${i}" aria-current="${i===MONTH}">${MABR[i]}</button>`).join('')}</div></div>
    <div class="slist">${order.map(([m,i])=>`<section class="smonth" id="m-${i}">
      <h2>${esc(m.months)}${i===MONTH?'<span class="enc">ce mois-ci</span>':''}</h2>
      ${line('Légumes',m.v)}${line('Fruits',m.f)}${line('Herbes',m.h)}${line('Mer',m.m)}${line('Champignons',m.c)}</section>`).join('')}</div>${footer()}`;
}

/* ---------- tips ---------- */
function viewGuide(){
  const G=GUIDE;
  const sec=(id,t,sub,body)=>`<section class="gsec" id="g-${id}"><h2>${t}</h2><p class="gs">${sub}</p>${body}</section>`;
  main.innerHTML = `${crumb('<a href="#sommaire">Sommaire</a>')}
    <div class="chh"><h1 class="big">Tips</h1><p class="lede">À garder sous la main.</p>
      <div class="jump"><button type="button" data-go="g-viande">Viandes</button><button type="button" data-go="g-poisson">Poissons</button><button type="button" data-go="g-legumes">Légumes</button><button type="button" data-go="g-out">Outils</button><button type="button" data-go="g-stock">Frigo & placard</button><button type="button" data-go="g-tech">Techniques</button><button type="button" data-go="g-egg">Œufs</button>${G.V?'<button type="button" data-go="g-voc">Vocabulaire</button>':''}</div></div>
    ${sec('viande','Cuisson des viandes','Temps au kilo, au four.',cuissonBlock('viande'))}
    ${sec('poisson','Cuisson des poissons','Entiers au kilo, filets et pavés à l\'épaisseur.',cuissonBlock('poisson'))}
    ${sec('legumes','Cuisson des légumes','À l\'eau ou rôtis au four.',`<p class="cin">${esc(CUISSON.eau.intro)}</p>${simpleTable('À l\'eau',CUISSON.eau.rows)}<p class="cin" style="margin-top:26px">${esc(CUISSON.four.intro)}</p>${simpleTable('Au four',CUISSON.four.rows)}`)}
    ${sec('out','Outils essentiels','Peu de choses, mais des bonnes.',`<div class="gg">${G.T.map(v=>`<div class="gc"><b>${esc(v[0])}</b><span>${esc(v[1])}</span></div>`).join('')}</div>`)}
    ${sec('stock','Frigo et placard','Ce qui permet de cuisiner sans courses.',`<div class="gl">${G.F.map(f=>`<div class="gc"><b>${esc(f[0])}</b><ul>${f[1].map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>`).join('')}</div>`)}
    ${sec('tech','Techniques','Les gestes à maîtriser.',`<div class="gm">${G.M.map(m=>`<article class="tc"><h3>${esc(m[0])}</h3><p class="su">${esc(m[1])}</p><ol>${m[2].map(x=>`<li>${esc(x)}</li>`).join('')}</ol><p class="rq">${esc(m[3])}</p></article>`).join('')}</div>`)}
    ${sec('egg','Cuire un œuf','Quatre cuissons, quatre textures.',`<p class="eggin"><b>Pour les trois premiers :</b> sors les œufs du frigo, plonge-les doucement dans l'eau déjà bouillante avec une cuillère, lance le minuteur, puis passe-les tout de suite sous l'eau froide.</p>
      <div class="eggs">${EGGS.map(e=>`<article class="egg">${e[2]}<h3>${esc(e[0])}</h3><p class="et"><span>${esc(e[1])}</span></p><p class="ed">${esc(e[3])}</p></article>`).join('')}</div>
      <p class="egnote"><b>Pour le poché :</b> fais frémir de l'eau avec 1 c. à s. de vinaigre, casse l'œuf dans une tasse, crée un léger tourbillon et glisse-le dans l'eau. Sors-le avec une écumoire et égoutte-le sur un papier absorbant.</p>`)}
    ${G.V?sec('voc','Vocabulaire','Les mots des recettes, en une ligne.',`<div class="gg">${G.V.map(v=>`<div class="gc"><b>${esc(v[0])}</b><span>${esc(v[1])}</span></div>`).join('')}</div>`):''}
    ${footer()}`;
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
  main.innerHTML = `<div><p class="crumb"><a href="#accueil">Accueil</a><i>/</i><a href="#sommaire">Sommaire</a><i>/</i><span>${isNew?'Nouvelle recette':'Modification'}</span></p>
    <div class="chh"><h1 class="big">${isNew?'Nouvelle recette':esc(r.name)}</h1></div>
    <form class="ed" id="edform" novalidate>
    <p class="hint" style="margin:0">La modification est gardée sur cet appareil. Pour la mettre sur GitHub : « Télécharger recipes.json » en bas de page, puis remplace le fichier dans le dépôt.</p>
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
  if(st.q.trim()){ key='q'; buildNav(''); viewSearch(st.q.trim()); document.title='Recherche · eats julaï'; return; }
  const rec = (m=h.match(/^(?:recette-)?(r[A-Za-z0-9_-]+)$/)) && D.find(x=>x.id===m[1]);
  if(rec){ key=h; buildNav(rec.ch.id); viewRecipe(rec); document.title = rec.name+' · eats julaï'; }
  else if(h==='sommaire'){ key=h; buildNav('sommaire'); viewSommaire(); document.title='Sommaire · eats julaï'; }
  else if(h==='saisons'){ key=h; buildNav(''); viewSeasons(); document.title='Saisons · eats julaï'; }
  else if(h==='guide'){ key=h; buildNav(''); viewGuide(); document.title='Tips · eats julaï'; }
  else if((m=h.match(/^chapitre-([1-7])$/))){ const c=CH[+m[1]-1]; key=h; buildNav(c.id); viewChapter(c); document.title=c.title+' · eats julaï'; }
  else { key='home'; buildNav(''); viewHome(); document.title='eats julaï · carnet de cuisine'; }
  if(key!==lastKey){ window.scrollTo(0,0); lastKey=key; }
}
window.addEventListener('hashchange', ()=>{ if(editing && location.hash!==editHash) editing=null; if(st.q){ st.q=''; $('q').value=''; } route(); });
$('q').addEventListener('input', e=>{ st.q=e.target.value; route(); });
$('q').addEventListener('keydown', e=>{ if(e.key==='Escape'){ e.target.value=''; st.q=''; route(); } });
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
  const li=e.target.closest('.st li'); if(li && !e.target.closest('a')){ li.classList.toggle('done'); return; }
  const ing=e.target.closest('.ing');
  if(ing){ const k=ing.dataset.k, on=!done.has(k); on?done.add(k):done.delete(k); ing.setAttribute('aria-pressed',on); return; }
  const sb=e.target.closest('.seg [data-season]');
  if(sb){
    st.season = sb.dataset.season;
    document.querySelectorAll('.seg [data-season]').forEach(b=>b.setAttribute('aria-pressed', st.season===b.dataset.season));
    $('sl').innerHTML = twoCols(D.filter(r=>r.saison===st.season));
  }
});
document.addEventListener('submit', e=>e.preventDefault());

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
    main.innerHTML = `<div class="chh"><h1 class="big">Le carnet n'a pas pu se charger</h1>
      <p class="lede">Ouvert directement depuis l'ordinateur, le navigateur bloque la lecture de <b>recipes.json</b> : choisis le fichier toi-même.</p>
      <p style="margin-top:22px"><button class="btn" type="button" data-act="loadfile">Choisir recipes.json</button></p></div>`;
  }
}
boot();

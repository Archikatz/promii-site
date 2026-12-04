
const PROTOCOLS = [
  {id:'01',title:'01 · DUET GLASS',cat:'Skill & Physics',diff:'normal',file:'games/01_duet_glass.html',desc:'Twin orbital droplets in anti-phase. Dodge monoliths.'},
  {id:'02',title:'02 · RESONANCE KEYS',cat:'Skill & Physics',diff:'normal',file:'games/02_resonance_keys.html',desc:'4-lane harmonic codex erecting parametric glass towers.'},
  {id:'03',title:'03 · GLASS COLLAPSE',cat:'Skill & Physics',diff:'hard',file:'games/03_glass_collapse.html',v2:'v2/glass-collapse/',desc:'Ballistic demolition with structural gravity crush.'},
  {id:'04',title:'04 · AETHER DRIFT',cat:'Skill & Physics',diff:'normal',file:'games/04_aether_drift.html',desc:'Buoyant flight; refraction rings multiply your swarm.'},
  {id:'05',title:'05 · ARCHI-ARCANA',cat:'Skill & Physics',diff:'hard',file:'games/05_archi_arcana.html',desc:'Translucent roguelite deck of architectural triads.'},
  {id:'06',title:'06 · MONOLITH RELIC',cat:'Skill & Physics',diff:'normal',file:'games/06_monolith_relic.html',desc:'Rotate prisms to illuminate brutalist sanctuaries.'},
  {id:'07',title:'07 · LIQUID HARVEST',cat:'Strategy & Sims',diff:'easy',file:'games/07_liquid_harvest.html',desc:'Cultivate fractal crystals and trade Lumens.'},
  {id:'08',title:'08 · KINETIC KITCHEN',cat:'Strategy & Sims',diff:'normal',file:'games/08_kinetic_kitchen.html',desc:'Photon synthesis mixing Cyan, Crimson, Cobalt.'},
  {id:'09',title:'09 · THE ARCHIVIST',cat:'Strategy & Sims',diff:'easy',file:'games/09_the_archivist.html',desc:'Magnetic tome sorting by height and pitch.'},
  {id:'10',title:'10 · ABYSS MAZE',cat:'Strategy & Sims',diff:'hard',file:'games/10_abyss_maze.html',desc:'Inertia sphere across walkways above the void.'},
  {id:'11',title:'11 · PRISM RACER',cat:'Arcade & Party',diff:'normal',file:'games/11_prism_racer.html',desc:'Fiber tunnel runner with banking and boosts.'},
  {id:'12',title:'12 · VOID FLYER',cat:'Arcade & Party',diff:'hard',file:'games/12_void_flyer.html',desc:'360° vector flight purging Glitch-Blocks.'},
  {id:'13',title:'13 · ILLUSION FINDER',cat:'Arcade & Party',diff:'easy',file:'games/13_illusion_finder.html',desc:'Spot the forged anomaly between twin plates.'},
  {id:'14',title:'14 · ANOMALY HUNT',cat:'Arcade & Party',diff:'easy',file:'games/14_anomaly_hunt.html',desc:'Tap fading anomalies before they vanish.'},
  {id:'15',title:'15 · CHRONICLE DELVER',cat:'Arcade & Party',diff:'normal',file:'games/15_chronicle_delver.html',desc:'Collect artifacts across harmonic depth layers.'},
  {id:'16',title:'16 · SLAB TOWER',cat:'Originals & BIM',diff:'easy',file:'games/16_slab_tower.html',desc:'Drop cantilevered floor slabs in rhythm.'},
  {id:'17',title:'17 · CLASH MATRIX',cat:'Originals & BIM',diff:'hard',file:'games/17_clash_matrix.html',desc:'BIM MEP vs structural beam audit.'},
  {id:'18',title:'18 · DROPLET GRAVITY',cat:'Originals & BIM',diff:'hard',file:'games/18_droplet_gravity.html',desc:'N-body liquid-glass figure-eight wells.'},
  {id:'19',title:'19 · PLINTH STRIDER',cat:'Skill & Physics',diff:'normal',file:'games/19_plinth_strider.html',desc:'Side-scroller: double-jump, stomp drones, cobalt pads.'},
  {id:'20',title:'20 · MENAGERIE RUNNER',cat:'Arcade & Party',diff:'normal',file:'games/20_menagerie_runner.html',desc:'Endless horizon — Rex, Michi, Sasha or Milo.'}
];

let PeakStore = window.PeakStore || {};
if (typeof PeakStore.getPeak !== 'function') {
  PeakStore.getPeak = function(id){
    try {
      if (typeof PeakStore.get === 'function') return PeakStore.get(id) || 0;
      const all = JSON.parse(localStorage.getItem('promii_arcade_peaks_v3')||'{}');
      return all[id] || 0;
    } catch(e) { return 0; }
  };
}
if (typeof PeakStore.getAlias !== 'function') {
  PeakStore.getAlias = function(){ try{return localStorage.getItem('promii_curator_alias')||'CURATOR-01'}catch(e){return 'CURATOR-01'} };
}
window.PeakStore = PeakStore;
window.PromiiToast = window.PromiiToast || function(msg){
  let el=document.getElementById('promii-toast');
  if(!el){ el=document.createElement('div'); el.id='promii-toast';
    el.style.cssText='position:fixed;bottom:24px;left:50%;transform:translateX(-50%);z-index:100;padding:10px 18px;border-radius:999px;background:rgba(34,224,200,.18);border:1px solid rgba(34,224,200,.4);color:#22E0C8;font:12px Inter,system-ui;opacity:0;transition:.25s';
    document.body.appendChild(el);
  }
  el.textContent=msg; el.style.opacity='1';
  setTimeout(()=>{el.style.opacity='0'},1800);
};

let activeCat='ALL', activeDiff='ALL', modalOpen=false, hubStars=0, lastPlayedId=null, lastPlayedVersion='v1';
try { activeDiff = localStorage.getItem('promii_arcade_diff') || 'ALL'; } catch(e) {}

const aliasInput=document.getElementById('curatorAlias');
if(aliasInput){
  try{aliasInput.value=PeakStore.getAlias()}catch(e){}
  aliasInput.addEventListener('change',()=>{try{aliasInput.value=PeakStore.setAlias?PeakStore.setAlias(aliasInput.value):aliasInput.value}catch(e){}});
}
const starRow=document.getElementById('starRow');
if(starRow){
  starRow.querySelectorAll('button').forEach(b=>{
    b.onclick=()=>{hubStars=+b.dataset.s;starRow.querySelectorAll('button').forEach(x=>x.style.borderColor='');b.style.borderColor='var(--cyan)'};
  });
}

function logoMarkup(id){
  try{
    if(window.PromiiLogos && PromiiLogos.L && PromiiLogos.L[id]){
      return '<div class="logo-wrap" aria-hidden="true">'+PromiiLogos.L[id]+'</div>';
    }
  }catch(e){}
  var pad = (String(id).length < 2 ? ('0'+id) : String(id));
  var names={
    '01':'logo_01_duet_glass.svg','02':'logo_02_resonance_keys.svg',
    '19':'logo_19_plinth_strider.svg','20':'logo_20_menagerie_runner.svg'
  };
  if(names[pad]){
    return '<div class="logo-wrap"><img src="/games/assets/logos/'+names[pad]+'" width="72" height="72" alt=""></div>';
  }
  return '<div class="logo-fallback">'+pad+'</div>';
}

function diffLabel(d){
  if(d==='easy') return 'EASY';
  if(d==='hard') return 'HARD';
  return 'NORMAL';
}

function renderCards(){
  const grid=document.getElementById('grid');
  if(!grid) return;
  const list=PROTOCOLS.filter(p=>{
    if(activeCat!=='ALL' && p.cat!==activeCat) return false;
    if(activeDiff!=='ALL' && (p.diff||'normal')!==activeDiff) return false;
    return true;
  });
  const isEnglish=document.documentElement.lang==='en';
  grid.innerHTML=list.map(p=>{
    const peak=(PeakStore.getPeak?PeakStore.getPeak(p.id):(PeakStore.get?PeakStore.get(p.id):0))||0;
    const d=p.diff||'normal';
    const versions=p.v2
      ? '<div class="card-versions" onclick="event.stopPropagation()">'
        +'<button class="btn-glass" type="button" onclick="openTheater(\''+p.id+'\')">V1 · Web</button>'
        +'<button class="btn-glass" type="button" onclick="openTheater(\''+p.id+'\',\'v2\')">'
        +(isEnglish?'V2 · Web prototype':'V2 · Prototipo web')+'</button></div>'
      : '<div class="card-cta">PLAY PROTOCOL →</div>';
    return '<article class="card" data-id="'+p.id+'" data-diff="'+d+'" onclick="openTheater(\''+p.id+'\')">'
      +logoMarkup(p.id)
      +'<div class="card-top"><span class="badge">'+p.cat+'</span>'
      +'<span class="badge" style="margin-left:6px;opacity:.85">'+diffLabel(d)+'</span>'
      +(peak?'<span class="peak">PEAK '+peak+'</span>':'')
      +'</div><h3>'+p.title+'</h3><p>'+p.desc+'</p>'
      +versions+'</article>';
  }).join('');
  if(!list.length){
    grid.innerHTML='<p style="color:var(--muted);grid-column:1/-1;text-align:center">No protocols in this filter.</p>';
  }
}

function syncFilterUI(){
  var catBox=document.getElementById('catFilters');
  if(catBox){
    catBox.querySelectorAll('.filter-btn').forEach(function(b){
      var label=(b.textContent||'').trim().toUpperCase();
      var isAll=label==='ALL';
      var match=false;
      if(activeCat==='ALL' && isAll) match=true;
      else if(activeCat==='Skill & Physics' && label==='SKILL') match=true;
      else if(activeCat==='Strategy & Sims' && label==='STRATEGY') match=true;
      else if(activeCat==='Arcade & Party' && label==='PARTY') match=true;
      else if(activeCat==='Originals & BIM' && label==='BIM') match=true;
      b.classList.toggle('active', match);
    });
  }
  document.querySelectorAll('.filter-btn[data-diff]').forEach(function(b){
    b.classList.toggle('active', b.getAttribute('data-diff')===activeDiff);
  });
}

function setCat(cat,btn){
  activeCat=cat;
  syncFilterUI();
  if(btn){ /* keep click feedback */ }
  renderCards();
}

function setDiff(diff,btn){
  activeDiff=diff;
  try{ localStorage.setItem('promii_arcade_diff', diff); }catch(e){}
  syncFilterUI();
  renderCards();
}

function openTheater(id,version){
  const p=PROTOCOLS.find(x=>x.id===id); if(!p) return;
  modalOpen=true;
  lastPlayedId=id;
  const isV2=version==='v2' && Boolean(p.v2);
  lastPlayedVersion=isV2?'v2':'v1';
  const modal=document.getElementById('theater');
  if(!modal) return;
  modal.classList.add('open');
  const frame=document.getElementById('theaterFrame');
  const title=document.getElementById('theaterTitle');
  if(title) title.textContent=p.title+(p.v2?(isV2?' · V2':' · V1'):'');
  var diff = activeDiff!=='ALL' ? activeDiff : (p.diff||'normal');
  if(frame){
    const query=new URLSearchParams({diff});
    if(isV2) query.set('lang',document.documentElement.lang);
    else query.set('v','diff2');
    frame.src='/games/'+(isV2?p.v2:p.file)+'?'+query;
  }
}

function closeTheater(){
  modalOpen=false;
  const modal=document.getElementById('theater');
  const frame=document.getElementById('theaterFrame');
  if(frame) frame.src='about:blank';
  if(modal) modal.classList.remove('open');
  if(lastPlayedId && typeof openRate==='function'){
    try{
      var skip=sessionStorage.getItem('promii_skip_rate');
      if(!skip) setTimeout(function(){ openRate(); }, 400);
    }catch(e){}
  }
}

function openRate(){
  const el=document.getElementById('rateHub');
  if(el) el.style.display='flex';
}
function closeRate(){
  const el=document.getElementById('rateHub');
  if(el) el.style.display='none';
}
function saveHubRating(){
  try{
    const all=JSON.parse(localStorage.getItem('promii_hub_ratings')||'[]');
    all.push({stars:hubStars,note:(document.getElementById('rateNote')||{}).value||'',protocol:lastPlayedId,...(lastPlayedVersion==='v2'?{version:'v2'}:{}),ts:Date.now()});
    localStorage.setItem('promii_hub_ratings',JSON.stringify(all.slice(-50)));
    PromiiToast('RATING SAVED');
  }catch(e){}
  closeRate();
}

function renderRank(){
  const box=document.getElementById('rankList');
  if(!box) return;
  const rows=PROTOCOLS.map(p=>({id:p.id,title:p.title,peak:(PeakStore.getPeak?PeakStore.getPeak(p.id):0)||0}))
    .filter(r=>r.peak>0).sort((a,b)=>b.peak-a.peak).slice(0,10);
  box.innerHTML=rows.length?rows.map((r,i)=>'<li><span>'+(i+1)+'. '+r.title+'</span><strong>'+r.peak+'</strong></li>').join('')
    :'<li style="opacity:.6">Play a protocol to log peaks.</li>';
}
function openRank(){ renderRank(); const el=document.getElementById('rankHub'); if(el) el.style.display='flex'; }
function closeRank(){ const el=document.getElementById('rankHub'); if(el) el.style.display='none'; }

window.renderCards=renderCards;
window.setCat=setCat;
window.setDiff=setDiff;
window.openTheater=openTheater;
window.closeTheater=closeTheater;
window.openRate=openRate;
window.closeRate=closeRate;
window.saveHubRating=saveHubRating;
window.openRank=openRank;
window.closeRank=closeRank;
window.PROTOCOLS=PROTOCOLS;

window.addEventListener('keydown',e=>{if(e.key==='Escape'&&modalOpen)closeTheater()});
const params=new URLSearchParams(location.search);
if(params.get('protocol')){
  const t=PROTOCOLS.find(p=>p.id===params.get('protocol'));
  if(t) setTimeout(()=>openTheater(t.id),250);
}
if(params.get('diff')){
  activeDiff=params.get('diff');
  try{localStorage.setItem('promii_arcade_diff',activeDiff)}catch(e){}
}

const bg=document.getElementById('bgCanvas');
const bctx=bg?bg.getContext('2d'):null;
let bw=0,bh=0;
function resizeBg(){
  if(!bg||!bctx) return;
  const d=Math.min(devicePixelRatio||1,2);
  bw=innerWidth; bh=innerHeight;
  bg.width=bw*d; bg.height=bh*d;
  bg.style.width=bw+'px'; bg.style.height=bh+'px';
  bctx.setTransform(d,0,0,d,0,0);
}
if(bg){ resizeBg(); addEventListener('resize',resizeBg); }
const motes=Array.from({length:36},()=>({x:Math.random(),y:Math.random(),r:.6+Math.random()*1.8,vy:.006+Math.random()*.014,vx:(Math.random()-.5)*.004,c:Math.random()<.6?'rgba(34,224,200,.28)':Math.random()<.5?'rgba(47,107,255,.22)':'rgba(255,255,255,.14)'}));
const flares=Array.from({length:5},(_,i)=>({x:.15+i*.18,y:.2+Math.random()*.5,r:40+Math.random()*50,phase:Math.random()*Math.PI*2}));
function loopBg(){
  requestAnimationFrame(loopBg);
  if(!bctx||modalOpen||document.hidden) return;
  bctx.fillStyle='#08080C'; bctx.fillRect(0,0,bw,bh);
  const t=performance.now()*0.001;
  flares.forEach((f,i)=>{
    const px=f.x*bw+Math.sin(t*.3+f.phase)*20;
    const py=f.y*bh+Math.cos(t*.25+f.phase)*12;
    const g=bctx.createRadialGradient(px,py,0,px,py,f.r);
    g.addColorStop(0,i%2?'rgba(34,224,200,.07)':'rgba(47,107,255,.06)');
    g.addColorStop(1,'transparent');
    bctx.fillStyle=g; bctx.beginPath(); bctx.arc(px,py,f.r,0,Math.PI*2); bctx.fill();
  });
  motes.forEach(m=>{
    m.y-=m.vy; m.x+=m.vx; if(m.y<0)m.y=1; if(m.x<0)m.x=1; if(m.x>1)m.x=0;
    bctx.beginPath(); bctx.arc(m.x*bw,m.y*bh,m.r,0,Math.PI*2); bctx.fillStyle=m.c; bctx.fill();
  });
}
try{syncFilterUI();renderCards();}catch(e){}
setTimeout(function(){ try{syncFilterUI();renderCards();}catch(e){} }, 50);
setTimeout(function(){ try{renderCards();}catch(e){} }, 400);
requestAnimationFrame(loopBg);

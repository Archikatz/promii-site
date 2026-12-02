/* Ambient particle field + floating drop + book render (ES/EN) */
(function(){
  var c = document.getElementById('ak-field');
  if (!c || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var ctx = c.getContext('2d');
  var dpr = Math.min(2, window.devicePixelRatio||1);
  var pts = [];
  function resize(){
    c.width = innerWidth * dpr; c.height = innerHeight * dpr;
    ctx.setTransform(dpr,0,0,dpr,0,0);
  }
  function init(){
    pts = [];
    var n = Math.min(48, Math.floor(innerWidth/30));
    for (var i=0;i<n;i++) pts.push({
      x: Math.random()*innerWidth, y: Math.random()*innerHeight,
      r: 1+Math.random()*2.5, vx:(Math.random()-.5)*.25, vy:(Math.random()-.5)*.25,
      a: .08+Math.random()*.2
    });
  }
  function tick(){
    ctx.clearRect(0,0,innerWidth,innerHeight);
    pts.forEach(function(p){
      p.x += p.vx; p.y += p.vy;
      if (p.x<0||p.x>innerWidth) p.vx*=-1;
      if (p.y<0||p.y>innerHeight) p.vy*=-1;
      ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
      ctx.fillStyle = 'rgba(212,175,55,'+p.a+')'; ctx.fill();
    });
    requestAnimationFrame(tick);
  }
  resize(); init(); tick();
  addEventListener('resize', function(){ resize(); init(); });
})();

(function(){
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var el = document.getElementById('ak-drop');
  var menu = document.getElementById('ak-drop-menu');
  if (!el) return;
  var x = innerWidth - 80, y = innerHeight - 100;
  var vx = 0.35, vy = 0.22;
  var dragging = false, open = false, ox=0, oy=0;
  function place(){
    el.style.transform = 'translate('+x+'px,'+y+'px)';
    if (open) {
      menu.style.left = Math.min(innerWidth-160, x-100)+'px';
      menu.style.top = Math.max(12, y-160)+'px';
    }
  }
  function loop(){
    if (!dragging && !open) {
      x += vx; y += vy;
      if (x < 12 || x > innerWidth-68) vx *= -1;
      if (y < 12 || y > innerHeight-68) vy *= -1;
      x = Math.max(12, Math.min(innerWidth-68, x));
      y = Math.max(12, Math.min(innerHeight-68, y));
      vx += (Math.random()-.5)*0.02;
      vy += (Math.random()-.5)*0.02;
      var sp = Math.sqrt(vx*vx+vy*vy);
      if (sp > 0.9) { vx*=0.9/sp; vy*=0.9/sp; }
      if (sp < 0.2) { vx*=1.05; vy*=1.05; }
    }
    place();
    requestAnimationFrame(loop);
  }
  function setOpen(v){
    open = !!v;
    el.classList.toggle('open', open);
    menu.classList.toggle('show', open);
    place();
  }
  el.addEventListener('pointerdown', function(e){
    dragging = true; el.setPointerCapture(e.pointerId);
    ox = e.clientX - x; oy = e.clientY - y;
    vx = 0; vy = 0;
  });
  el.addEventListener('pointermove', function(e){
    if (!dragging) return;
    x = e.clientX - ox; y = e.clientY - oy;
    place();
  });
  el.addEventListener('pointerup', function(){
    if (!dragging) return;
    dragging = false;
    setOpen(!open);
    vx = (Math.random()-.5)*0.6;
    vy = (Math.random()-.5)*0.6;
  });
  document.addEventListener('click', function(e){
    if (open && !el.contains(e.target) && !menu.contains(e.target)) setOpen(false);
  });
  addEventListener('scroll', function(){ if (open) setOpen(false); }, {passive:true});
  place(); loop();
})();

(function(){
  var q = (location.search.match(/[?&]libro=([^&]+)/)||[])[1] || 'fractalia';
  q = q.toLowerCase();
  if (q!=='fractalia' && q!=='psicodelia') q='fractalia';
  function lang(){
    try {
      if (window.PromiiOS && PromiiOS.getState) return PromiiOS.getState().lang || 'es';
      return localStorage.getItem('promii_lang_v3') || localStorage.getItem('promii-lang') || document.documentElement.lang || 'es';
    } catch (e) { return 'es'; }
  }
  function isEn(){ return lang() === 'en'; }
  function pick(obj, key){
    if (!obj) return '';
    if (isEn() && obj[key + '_en']) return obj[key + '_en'];
    return obj[key] || '';
  }
  function esc(s){ return String(s||'').replace(/&/g,'&').replace(/</g,'<'); }
  function bodyHtml(text){
    return esc(text).replace(/\n\n/g, '</p><p>').replace(/\n/g, '<br>');
  }
  function draw(){
    var pack = (window.ARCHIKATZ_LIBROS||{})[q];
    if (!pack || !pack.chapters || !pack.chapters.length) {
      document.getElementById('chapters').innerHTML = '<p class="sub">'+(isEn()?'Loading manuscript…':'Cargando el manuscrito…')+'</p>';
      return;
    }
    var title = pick(pack, 'title') || pack.title;
    var subtitle = pick(pack, 'subtitle') || pack.subtitle;
    var tagline = pick(pack, 'tagline') || pack.tagline;
    document.title = title + ' · ArchiKatz Editorial';
    document.getElementById('title').textContent = title;
    document.getElementById('subtitle').textContent = subtitle;
    document.getElementById('tagline').textContent = tagline;
    document.getElementById('kicker').textContent = (isEn()?'ArchiKatz Editorial · Volume I · ':'ArchiKatz Editorial · Tomo I · ') + title;
    document.getElementById('switch').innerHTML =
      '<a class="chip'+(q==='fractalia'?' on':'')+'" href="libro.html?libro=fractalia">Fractalia</a>'+
      '<a class="chip'+(q==='psicodelia'?' on':'')+'" href="libro.html?libro=psicodelia">Psicodelia</a>'+
      '<a class="chip" href="./">'+(isEn()?'← Editorial':'← Editorial')+'</a>'+
      '<a class="chip" href="proceso-creador.html">Making-of</a>';
    document.getElementById('toc').innerHTML = pack.chapters.map(function(c){
      return '<li><a href="#cap'+c.n+'"><span>'+c.n+'</span> '+esc(pick(c,'title')||c.title)+'</a></li>';
    }).join('');
    var capLabel = isEn() ? 'Chapter ' : 'Capítulo ';
    document.getElementById('chapters').innerHTML = pack.chapters.map(function(c){
      var art = (typeof AK_BOOK_ART==='function') ? AK_BOOK_ART(q, c.n) : '';
      var body = pick(c,'body') || c.body || '';
      return '<article class="ch" id="cap'+c.n+'"><p class="kicker">'+capLabel+c.roman+'</p><div class="art" aria-hidden="true">'+art+'</div><h2>'+esc(pick(c,'title')||c.title)+'</h2><div class="body"><p>'+bodyHtml(body)+'</p></div></article>';
    }).join('');
    if (window.AK_MOUNT_ART) AK_MOUNT_ART(document.getElementById('chapters'));
  }
  if (window.ARCHIKATZ_BOOKS_READY) ARCHIKATZ_BOOKS_READY.then(draw).catch(draw);
  else draw();
  setTimeout(function(){
    var pack = (window.ARCHIKATZ_LIBROS||{})[q];
    if (pack && pack.chapters && pack.chapters.length) draw();
  }, 1200);
  addEventListener('promii:lang', draw);
  // also re-render when PromiiOS / site-shell flips lang
  document.querySelectorAll('[data-lang-btn]').forEach(function(btn){
    btn.addEventListener('click', function(){ setTimeout(draw, 50); });
  });
  var _obs = setInterval(function(){
    if (window.PromiiOS && PromiiOS.onChange) {
      PromiiOS.onChange(function(){ draw(); });
      clearInterval(_obs);
    }
  }, 200);
  setTimeout(function(){ clearInterval(_obs); }, 5000);
})();

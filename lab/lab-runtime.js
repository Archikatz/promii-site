(() => {
  const DEMOS = [
    { id: '01', f: '01-liquid-glass', t: 'Liquid Glass', cat: 'Vidrio y forma', sup: 'part',
      what: 'Vidrio que refracta y separa los colores del fondo en el borde, como iOS 26. Se arrastra con física de muelle y se estira según la velocidad. La luz del borde sigue al cursor.',
      use: 'Navegación, botón principal, selector ES/EN, tarjeta del cotizador', tech: ['SVG feDisplacementMap', 'backdrop-filter', 'Muelles JS'], kb: '6 KB' },
    { id: '02', f: '02-squircle', t: 'Esquinas continuas', cat: 'Vidrio y forma', sup: 'all',
      what: 'La curva de esquina de Apple (squircle) comparada con el radio circular normal, más la regla de radios concéntricos y la proporción de ícono iOS.',
      use: 'Todas las tarjetas, botones, imágenes y paneles', tech: ['CSS corner-shape', 'SVG clip-path'], kb: '3 KB' },
    { id: '03', f: '03-glass-tabbar', t: 'Barra de vidrio', cat: 'Vidrio y forma', sup: 'all',
      what: 'Barra flotante tipo iOS. El indicador se estira como líquido entre pestañas y la barra se compacta al bajar con scroll.',
      use: 'Navegación en móvil, filtros de proyectos', tech: ['backdrop-filter', 'Dos muelles JS', 'CSS linear()'], kb: '4 KB' },
    { id: '04', f: '04-gooey', t: 'Contacto líquido', cat: 'Vidrio y forma', sup: 'all',
      what: 'Botón que se divide en gotas (WhatsApp, LinkedIn, correo, agendar) y estela de cursor que se funde como mercurio.',
      use: 'Botón flotante de contacto, cursor del hero', tech: ['Filtro SVG gooey', 'Muelles JS'], kb: '3 KB' },
    { id: '05', f: '05-springs', t: 'Física de muelles', cat: 'Movimiento', sup: 'all',
      what: 'La base de lo “híper fluido”. Compara un ease normal contra un muelle, genera la curva CSS para copiar y deja lanzar una tarjeta que regresa con rebote.',
      use: 'Todas las transiciones de la página', tech: ['CSS linear()', 'Simulación física'], kb: '2 KB' },
    { id: '06', f: '06-blueprint', t: 'Plano que se dibuja', cat: 'Vector animado', sup: 'all',
      what: 'Alzado de un edificio de 6 pisos en Queens que se traza solo: muros, ventanas, niveles con cotas en pies, etiqueta de sección y norte.',
      use: 'Hero alternativo, sección Experiencia, pantalla de carga', tech: ['SVG stroke-dashoffset', 'CSS keyframes'], kb: '5 KB' },
    { id: '07', f: '07-scroll', t: 'Animaciones con scroll', cat: 'Scroll', sup: 'most',
      what: 'Barra de progreso, palabras que se encienden al leer, imagen que crece como en las páginas de producto de Apple y galería horizontal fijada. Todo con CSS.',
      use: 'Sobre mí, Proyectos, cifras', tech: ['CSS animation-timeline', 'view()', 'position: sticky'], kb: '0 KB JS' },
    { id: '08', f: '08-aurora-shader', t: 'Fondo de seda líquida', cat: 'Fondos', sup: 'all',
      what: 'Fondo generado por la GPU con ruido fluido en negro, azul y rojo Promii. Reacciona al mouse, cambia de paleta y se pausa fuera de pantalla.',
      use: 'Fondo del hero en lugar de las partículas', tech: ['WebGL', 'Shader GLSL propio'], kb: '3 KB' },
    { id: '09', f: '09-tilt-cards', t: 'Tarjetas 3D', cat: 'Profundidad', sup: 'all',
      what: 'Tarjetas de proyecto que se inclinan hacia el cursor con brillo especular y capas a distintas profundidades. Incluye un botón magnético.',
      use: 'Proyectos, Servicios, botón de cotizar', tech: ['CSS 3D transforms', 'Muelles JS'], kb: '3 KB' },
    { id: '10', f: '10-kinetic-type', t: 'Tipografía cinética', cat: 'Tipografía', sup: 'all',
      what: 'Titular que entra letra por letra, palabra rotativa, peso variable que sigue al cursor, brillo metálico y texto que se decodifica.',
      use: 'Titular del hero, tu nombre, etiquetas técnicas', tech: ['Inter variable', 'CSS linear()', 'JS'], kb: '3 KB' },
    { id: '11', f: '11-view-transitions', t: 'Morph a detalle', cat: 'Transiciones', sup: 'most',
      what: 'Al tocar un proyecto, su imagen y su título vuelan a la vista de detalle sin corte. El navegador interpola la forma.',
      use: 'Proyectos, pasos del cotizador', tech: ['View Transitions API'], kb: '2 KB' },
    { id: '12', f: '12-micro', t: 'Microinteracciones', cat: 'Movimiento', sup: 'all',
      what: 'Interruptor líquido, botón que se hunde con onda, contador tipo odómetro, botón de copiar que se transforma y deslizador con pulgar de vidrio.',
      use: 'Contacto, cotizador, cifras de experiencia', tech: ['CSS', 'Muelles'], kb: '3 KB' },
    { id: '13', f: '13-bim-explode', t: 'Niveles BIM en 3D', cat: 'Profundidad', sup: 'all',
      what: 'Edificio isométrico en CSS 3D. Se gira arrastrando y los niveles se separan para mostrar cada planta con su cota.',
      use: 'Servicios BIM, explicación de LOD', tech: ['CSS 3D', 'Muelles JS'], kb: '4 KB' },
    { id: '14', f: '14-gravedad', t: 'Gravedad entre gotas', cat: 'Física', sup: 'all',
      what: 'Gotas de vidrio líquido con gravedad central y entre ellas, antigravedad de corto alcance, giro, choques con rebote e inercia al lanzarlas.',
      use: 'Página de bienvenida (home.promii.co) como menú de caminos', tech: ['Física N cuerpos', 'Muelles', 'Canvas'], kb: '9 KB' }
  ];
  const MORE = [
    ['GSAP 3', 'Secuencias largas y precisas, morph entre formas SVG, texto dividido.', '25–70 KB', 'Sí'],
    ['Motion (motion.dev)', 'Muelles y gestos listos para usar, con menos código propio.', '4–18 KB', 'Sí'],
    ['Lenis', 'Scroll suave con inercia en toda la página.', '4 KB', 'Sí'],
    ['Three.js + tu modelo', 'Un proyecto real en 3D que el visitante gira. Revit → FBX/IFC → glTF.', '150 KB + modelo', 'Sí, si me pasas el modelo'],
    ['Visor IFC (That Open)', 'Abrir un modelo BIM IFC en el navegador, con niveles y propiedades.', '1 MB+', 'Sí, es pesado'],
    ['Lottie', 'Animaciones de After Effects exportadas como JSON.', '60 KB + archivo', 'Integro; tú o un diseñador anima'],
    ['Rive', 'Animaciones interactivas con estados (hover, clic).', '150 KB', 'Integro; se diseña en Rive'],
    ['Spline', 'Escenas 3D diseñadas visualmente, sin código.', '~1 MB', 'Integro; se diseña en Spline'],
    ['Video con transparencia', 'Renders de Enscape o Twinmotion como fondo o transición.', 'Según el video', 'Integro tus renders'],
    ['Transiciones entre páginas', 'Si la página crece a varias URLs, cada cambio de página hace morph.', '0 KB', 'Sí'],
    ['Videos para redes', 'Grabar cualquier demo como MP4 o WebM vertical para Instagram, LinkedIn o TikTok.', '—', 'Sí']
  ];
  const SUP = { all: ['d-all', 'Todos'], most: ['d-most', 'Casi todos'], part: ['d-part', 'Completo en Chrome y Edge'] };
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let picked = new Set();
  try { picked = new Set(JSON.parse(localStorage.getItem('promii-lab-picks') || '[]')); } catch (e) {}
  const save = () => { try { localStorage.setItem('promii-lab-picks', JSON.stringify([...picked])); } catch (e) {} };

  const grid = document.getElementById('grid');
  if (!grid) return;
  grid.innerHTML = DEMOS.map(d => `
    <article class="demo" data-id="${d.id}" data-cat="${d.cat}">
      <div class="stage" style="background-image:url('posters/${d.f}.jpg')"><span class="num">${d.id}</span></div>
      <div class="body">
        <div class="head"><div><span class="cat">${d.cat}</span><h3>${d.t}</h3></div><span class="pill"><i class="dot ${SUP[d.sup][0]}"></i>${SUP[d.sup][1]}</span></div>
        <p class="what">${d.what}</p>
        <dl class="meta"><dt>Dónde</dt><dd>${d.use}</dd><dt>Peso</dt><dd>${d.kb}</dd></dl>
        <div class="tags">${d.tech.map(x => `<span class="pill">${x}</span>`).join('')}</div>
        <div class="actions">
          <label class="pick"><input type="checkbox" id="pick-${d.id}" data-pick="${d.id} ${d.t}">Lo quiero</label>
          <button class="btn primary" type="button" data-full="${d.id}">Pantalla completa</button>
          <button class="btn" type="button" data-code="${d.id}">Ver código</button>
        </div>
      </div>
    </article>`).join('');
  const moreEl = document.getElementById('more');
  if (moreEl) moreEl.innerHTML = MORE.map((m, i) => `<tr><td>${m[0]}</td><td>${m[1]}</td><td>${m[2]}</td><td>${m[3]}</td><td><label class="pick"><input type="checkbox" id="pick-m${i}" data-pick="Extra: ${m[0]}" aria-label="Quiero ${m[0]}"></label></td></tr>`).join('');

  const cats = ['Todas', ...new Set(DEMOS.map(d => d.cat))];
  const chips = document.getElementById('chips');
  if (chips) {
    chips.innerHTML = cats.map((c, i) => `<button class="chip" type="button" aria-pressed="${i === 0}">${c}</button>`).join('');
    chips.addEventListener('click', e => {
      const b = e.target.closest('.chip'); if (!b) return;
      chips.querySelectorAll('.chip').forEach(x => x.setAttribute('aria-pressed', x === b));
      const c = b.textContent;
      grid.querySelectorAll('.demo').forEach(a => a.hidden = c !== 'Todas' && a.dataset.cat !== c);
    });
  }

  const bar = document.getElementById('bar'), count = document.getElementById('count');
  const boxes = [...document.querySelectorAll('[data-pick]')];
  function sync() {
    boxes.forEach(b => { b.checked = picked.has(b.dataset.pick); b.closest('.demo')?.classList.toggle('picked', b.checked); });
    if (count) count.textContent = picked.size;
    if (bar) bar.classList.toggle('show', picked.size > 0);
    save();
  }
  boxes.forEach(b => b.addEventListener('change', () => { b.checked ? picked.add(b.dataset.pick) : picked.delete(b.dataset.pick); sync(); }));
  const pickRec = document.getElementById('pickRec');
  if (pickRec) pickRec.addEventListener('click', () => { boxes.filter(b => !b.dataset.pick.startsWith('Extra')).forEach(b => picked.add(b.dataset.pick)); sync(); });
  const copyBtn = document.getElementById('copy');
  if (copyBtn) copyBtn.addEventListener('click', async e => {
    const txt = 'Mi selección del Promii Motion Lab:\n' + [...picked].sort().map(x => '• ' + x).join('\n');
    const btn = e.currentTarget;
    try { await navigator.clipboard.writeText(txt); btn.textContent = 'Copiado ✓'; }
    catch (err) { showText('Tu selección', txt); btn.textContent = 'Selecciona y copia'; }
    setTimeout(() => btn.textContent = 'Copiar mi selección', 1800);
  });
  sync();

  const io = new IntersectionObserver(entries => entries.forEach(en => {
    const st = en.target, d = DEMOS.find(x => x.id === st.parentElement.dataset.id);
    if (!d) return;
    let fr = st.querySelector('iframe');
    if (en.isIntersecting && !fr) {
      fr = document.createElement('iframe'); fr.title = 'Demo: ' + d.t; fr.loading = 'lazy'; fr.src = `demos/${d.f}.html`;
      fr.addEventListener('load', () => fr.classList.add('on')); st.appendChild(fr);
    } else if (!en.isIntersecting && fr) fr.remove();
  }), { rootMargin: '150px 0px' });
  if (!reduce) grid.querySelectorAll('.stage').forEach(s => io.observe(s));

  const dlg = document.getElementById('dlg'), body = document.getElementById('dlgBody'), title = document.getElementById('dlgTitle'), dcopy = document.getElementById('dlgCopy');
  let codeText = '';
  function open(t) { if (title) title.textContent = t; if (dlg && !dlg.open) dlg.showModal(); }
  function showText(t, txt) { if (!body) return; body.innerHTML = ''; const pre = document.createElement('pre'); pre.textContent = txt; body.appendChild(pre); if (dcopy) dcopy.hidden = true; open(t); }
  grid.addEventListener('click', async e => {
    const full = e.target.closest('[data-full]'), code = e.target.closest('[data-code]');
    if (full && body) { const d = DEMOS.find(x => x.id === full.dataset.full); body.innerHTML = `<iframe title="${d.t}" src="demos/${d.f}.html"></iframe>`; if (dcopy) dcopy.hidden = true; open(`${d.id} · ${d.t}`); }
    if (code && body) {
      const d = DEMOS.find(x => x.id === code.dataset.code);
      body.innerHTML = '<pre>Cargando…</pre>'; open(`${d.id} · ${d.t} · código`);
      try { codeText = await (await fetch(`demos/${d.f}.html`)).text(); body.firstChild.textContent = codeText; if (dcopy) dcopy.hidden = false; }
      catch (err) { body.firstChild.textContent = 'No se pudo cargar el archivo. Ábrelo en lab/demos/' + d.f + '.html del repositorio.'; }
    }
  });
  if (dcopy) dcopy.addEventListener('click', async () => { try { await navigator.clipboard.writeText(codeText); dcopy.textContent = 'Copiado ✓'; } catch (e) { const r = document.createRange(); r.selectNodeContents(body.firstChild); getSelection().removeAllRanges(); getSelection().addRange(r); dcopy.textContent = 'Texto seleccionado'; } setTimeout(() => dcopy.textContent = 'Copiar código', 1600); });
  const dlgClose = document.getElementById('dlgClose');
  if (dlgClose) dlgClose.addEventListener('click', () => dlg && dlg.close());
  if (dlg) dlg.addEventListener('close', () => { if (body) body.innerHTML = ''; });
})();

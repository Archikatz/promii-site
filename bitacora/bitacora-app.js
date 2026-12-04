(function () {
  const app = document.getElementById('app');
  const esc = s => String(s ?? '').replace(/&/g, '&').replace(/</g, '<').replace(/"/g, '"');
  const fmt = d => new Date(d + 'T12:00').toLocaleDateString('es-CO', { day: 'numeric', month: 'long', year: 'numeric' });

  function inline(t) {
    t = esc(t);
    t = t.replace(/!\[([^\]]*)\]\(([^)\s]+)\)/g, (m, a, u) => `<img src="${u}" alt="${a}" loading="lazy" decoding="async">`);
    t = t.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (m, a, u) => `<a href="${u}"${/^https?:/.test(u) ? ' target="_blank" rel="noopener"' : ''}>${a}</a>`);
    t = t.replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>').replace(/(^|[^*])\*([^*\s][^*]*)\*/g, '$1<em>$2</em>');
    return t;
  }
  function mdToHtml(md) {
    const out = [], lines = md.replace(/\r/g, '').split('\n'); let i = 0;
    while (i < lines.length) {
      const l = lines[i];
      if (!l.trim()) { i++; continue; }
      let m;
      if ((m = l.match(/^(#{1,4})\s+(.*)$/))) { const n = Math.max(2, Math.min(4, m[1].length)); out.push(`<h${n}>${inline(m[2])}</h${n}>`); i++; continue; }
      if (/^>\s?/.test(l)) { const q = []; while (i < lines.length && /^>\s?/.test(lines[i])) q.push(lines[i++].replace(/^>\s?/, '')); out.push(`<blockquote><p>${inline(q.join(' '))}</p></blockquote>`); continue; }
      if (/^\s*[-*]\s+/.test(l)) { const it = []; while (i < lines.length && /^\s*[-*]\s+/.test(lines[i])) it.push(lines[i++].replace(/^\s*[-*]\s+/, '')); out.push('<ul>' + it.map(x => `<li>${inline(x)}</li>`).join('') + '</ul>'); continue; }
      if (/^\s*\d+\.\s+/.test(l)) { const it = []; while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) it.push(lines[i++].replace(/^\s*\d+\.\s+/, '')); out.push('<ol>' + it.map(x => `<li>${inline(x)}</li>`).join('') + '</ol>'); continue; }
      if ((m = l.match(/^!\[([^\]]*)\]\(([^)\s]+)\)\s*$/))) { out.push(inline(l)); i++; continue; }
      const para = []; while (i < lines.length && lines[i].trim() && !/^(#{1,4}\s|>|\s*[-*]\s|\s*\d+\.\s|!\[)/.test(lines[i])) para.push(lines[i++]);
      out.push(`<p>${inline(para.join(' '))}</p>`);
    }
    return out.join('\n');
  }
  const slug = new URLSearchParams(location.search).get('p');
  const LG = () => (window.PROMII_SITE && PROMII_SITE.lang && PROMII_SITE.lang()) || 'es';
  const U = {
    es: { eye: 'Blog · Bitácora', h1: 'Casos, sistemas y lo que aprendo construyéndolos', lead: 'Escribo sobre los proyectos y sistemas que hago: arquitectura, BIM, IA y diseño web. Cada entrada cuenta el problema, cómo lo resolví y qué cambió.', read: 'Leer →', min: 'min', minRead: 'min de lectura', back: '← Blog', none: 'No encontré esa entrada.', all: 'Ver todas', fail: 'No se pudo cargar el blog.',
      loc: 'es-CO', site: 'Blog Promii' },
    en: { eye: 'Blog', h1: 'Cases, systems and what I learn building them', lead: 'I write about the projects and systems I make: architecture, BIM, AI and web design. Each post covers the problem, how I solved it and what changed.', read: 'Read →', min: 'min', minRead: 'min read', back: '← Blog', none: 'I could not find that post.', all: 'See all', fail: 'The blog could not be loaded.',
      loc: 'en-US', site: 'Promii Blog' }
  };
  const T = () => U[LG()];
  const F = (p, k) => (LG() === 'en' && p[k + '_en']) || p[k];
  const fmtL = d => new Date(d + 'T12:00').toLocaleDateString(T().loc, { day: 'numeric', month: 'long', year: 'numeric' });
  const subBoxL = () => {
    const en = LG() === 'en';
    return `<section class="sub glass" id="suscribirse">
      <b>${en ? 'Get Promii updates' : 'Recibe novedades de Promii'}</b>
      <span>${en ? 'Subscribe for general updates, including new articles.' : 'Suscríbete a novedades generales, incluidas nuevas entradas.'}</span>
      <a href="/${en ? '?lang=en' : ''}#promii-newsletter">${en ? 'Open the subscription form' : 'Abrir el formulario de suscripción'}</a>
    </section>`;
  };
  function setMeta(title, desc, img) {
    document.title = title; document.querySelector('meta[name="description"]').content = desc;
    document.querySelector('meta[property="og:title"]').content = title; document.querySelector('meta[property="og:description"]').content = desc;
    if (img) document.querySelector('meta[property="og:image"]').content = new URL(img, location.href).href;
  }
  function coverImg(src) {
    const s = esc(src);
    const webp = s.replace(/\.jpe?g$/i, '.webp');
    if (webp !== s) {
      return `<picture><source srcset="${webp}" type="image/webp"><img src="${s}" alt="" width="640" height="400" loading="lazy" decoding="async"></picture>`;
    }
    return `<img src="${s}" alt="" width="640" height="400" loading="lazy" decoding="async">`;
  }
  let POSTS = null;
  async function draw() {
    if (!POSTS) { POSTS = await (await fetch('posts.json')).json(); POSTS.sort((a, b) => b.date.localeCompare(a.date)); }
    const posts = POSTS, t = T();
    if (!slug) {
      app.innerHTML = `<header class="top"><div class="eyebrow">${t.eye}</div><h1>${t.h1}</h1><p class="lead">${t.lead}</p></header>
        <div class="list">${posts.map(p => `<a class="card glass" href="?p=${encodeURIComponent(p.slug)}">${coverImg(p.cover)}<div class="c"><div class="meta"><span>${fmtL(p.date)}</span><span>· ${p.minutes} ${t.min}</span></div><h2>${esc(F(p, 'title'))}</h2><p>${esc(F(p, 'summary'))}</p><div class="meta">${F(p, 'tags').map(x => `<span class="tag">${esc(x)}</span>`).join('')}</div><span class="more">${t.read}</span></div></a>`).join('')}</div>` + subBoxL();
      document.title = (LG() === 'en' ? 'Blog · Promii · Brian Zuleta' : 'Blog · Bitácora Promii · Brian Zuleta');

      return;
    }
    const p = posts.find(x => x.slug === slug);
    if (!p) { app.innerHTML = `<p class="empty">${t.none} <a href="./">${t.all}</a></p>`; return; }
    let md = null;
    if (LG() === 'en') { const r = await fetch('posts/en/' + encodeURIComponent(p.slug) + '.md'); if (r.ok) md = await r.text(); }
    if (md === null) md = await (await fetch('posts/' + encodeURIComponent(p.slug) + '.md')).text();
    const html = mdToHtml(md);
    app.innerHTML = `<article><div class="head"><a class="back" href="./">${t.back}</a><div class="eyebrow" style="margin-top:22px">${fmtL(p.date)} · ${p.minutes} ${t.minRead}</div><h1>${esc(F(p, 'title'))}</h1><p class="lead">${esc(F(p, 'summary'))}</p><div class="meta" style="margin-top:14px">${F(p, 'tags').map(x => `<span class="tag">${esc(x)}</span>`).join('')}</div></div>
      <div class="prose" id="prose">${html}</div></article>` + subBoxL();
    document.querySelectorAll('#prose img').forEach(img => {
      img.loading = 'lazy';
      img.decoding = 'async';
      if (!img.getAttribute('width')) img.setAttribute('width', '800');
      if (img.alt) { const c = document.createElement('span'); c.className = 'cap'; c.textContent = img.alt; img.insertAdjacentElement('afterend', c); }
    });
    setMeta(F(p, 'title') + ' · ' + t.site, F(p, 'summary'), p.cover);

  }
  const go = () => draw().catch(() => { app.innerHTML = `<p class="empty">${T().fail}</p>`; });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
  addEventListener('promii:lang', go);
})();

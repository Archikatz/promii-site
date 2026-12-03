# Pendientes · promii.co — handoff ChatGPT / push

**Fecha:** 2026-12-03  
**Motivo:** el entorno de Grok **no tiene credenciales GitHub** para `git push` de binarios/cambios grandes. El trabajo está preparado; hay que **publicarlo desde una sesión con acceso al repo**.

## 1. Acción obligatoria (credenciales)

```bash
git clone https://github.com/Archikatz/promii-site.git
cd promii-site
# Traer el working tree completo del handoff (WebP + index + site-shell)
# o aplicar el commit local 26b361c si existe en otra máquina
git add -A
git status
git commit -m "perf+nav: hyperfluid mobile, WebP images, Lighthouse polish"
git push origin main
```

### Archivos que deben llegar a `main`

| Archivo / carpeta | Qué hace |
|-------------------|----------|
| `index.html` | Nav móvil hiperfluida, skip-link, meta Lighthouse |
| `index-hf.css` | CSS móvil glass + stagger |
| `assets/site-shell.js` | Menú móvil shell animado + aria |
| `assets/favicon.svg` | Favicon |
| `assets/og.webp` | OG WebP |
| `lab/lab-runtime.js` + `lab/index.html` | picture WebP posters |
| `lab/posters/*.webp` (14+) | **Binarios** |
| `bitacora/img/*.webp` (10) | **Binarios** |
| `bitacora/bitacora-app.js` | esc() entidades |
| `vercel.json` | Cache largo + security headers |
| `editorial/toon.html` + `tu-libro.html` | chrome6 + three diferido via promii-load |
| `docs/PENDIENTES_CHATGPT.md` | este archivo |
| `site.webmanifest` | PWA ligero (name, icons SVG, theme) |
| `docs/LIGHTHOUSE_CHECKLIST.md` | checklist scores post-push |
| `STATUS_2026-12-03.md` | estado |

## 2. QA post-push

1. Hard-refresh `https://promii.co/` — favicon  
2. Móvil: menú glass, Escape/×/tap fuera  
3. `/lab/` Network: `.webp` primero  
4. Covers bitácora WebP  
5. ES/EN + formulario  
6. reduced-motion: sin WebGL pesado  

## 2b. Enlace del manifest (1 línea en index.html)

Al publicar `index.html`, incluir en `<head>`:

```html
<link rel="manifest" href="/site.webmanifest">
```

## 3. Backlog (no bloquea push)

- Lighthouse móvil cuantitativo  
- Canónico Arcade `/arcade/` vs `/games/`  
- sizes/srcset responsive  
- Contrast a11y chips header  

## 4. Ya en remoto (no repetir)

- Favicon SVG  
- toon chrome6 (parcial)  
- promii-load + chrome6 mayoría  
- coverImg() en bitácora (faltan binarios WebP)  
- `site.webmanifest` + Lighthouse checklist (docs)  

## 5. Nota para ChatGPT

No reescribir el menú ni el loader desde cero. **Prioridad: push de WebP + index.html + site-shell.js**. Verificar QA §2. Enlazar el manifest en el head del flagship.

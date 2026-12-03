# Pendientes · promii.co — handoff ChatGPT / push

**Fecha:** 2026-12-03  
**Motivo:** Grok no puede `git push` de binarios/grandes diffs. Publicar desde sesión con GitHub auth.

## 0. Regla anti-regresión

Al añadir favicon u otros metas: **solo insertar la línea** en el `<head>`.  
**No reescribir** el body de páginas existentes (hub de servicios se simplificó por error y hubo que restaurar).

## 1. Acción obligatoria (credenciales)

```bash
git clone https://github.com/Archikatz/promii-site.git && cd promii-site
# Aplicar working tree completo del handoff (WebP + index hiperfluido + site-shell)
git add -A && git status
git commit -m "perf+nav: hyperfluid mobile, WebP, Lighthouse polish"
git push origin main
```

### Archivos prioritarios

| Archivo | Qué hace |
|---------|----------|
| `index.html` + `index-hf.css` | Nav móvil hiperfluida, skip-link, meta |
| `assets/site-shell.js` | Menú móvil shell animado |
| `lab/posters/*.webp` + `bitacora/img/*.webp` | **Binarios** |
| `lab/lab-runtime.js` | picture WebP |
| `bitacora/bitacora-app.js` | esc() |
| `vercel.json` | cache + security headers |
| `site.webmanifest` | ya en remoto; enlazar en index |

```html
<link rel="manifest" href="/site.webmanifest">
<link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
```

## 2. QA post-push

1. `/servicios/` = 8 cards  
2. Menú móvil glass en `/`  
3. `/lab/` Network `.webp`  
4. Favicon en verticales  
5. Lighthouse: `docs/LIGHTHOUSE_CHECKLIST.md`  

## 3. Ya en remoto

- Favicon SVG asset  
- Manifest + checklist Lighthouse  
- tu-libro chrome6 + promii-load  
- servicios hub restaurado + favicon  

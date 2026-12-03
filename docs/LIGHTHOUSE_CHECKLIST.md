# Lighthouse checklist · promii.co

**Objetivo:** Performance ≥ 90 · Accessibility ≥ 95 · Best Practices ≥ 95 · SEO ≥ 95  
**Fecha base:** 2026-12-03 · Medir **después** del push de WebP + nav hiperfluida.

## Cómo medir

1. Chrome DevTools → Lighthouse → Mobile + Desktop (modo Navigation).
2. Incognito, cache desactivada, throttling “Slow 4G” en móvil.
3. URL canónica: `https://promii.co/` y una vertical (`/lab/`, `/servicios/`).
4. No medir con extensiones; preferir PageSpeed Insights + Lighthouse local.

## Performance

| Check | Estado esperado post-push | Notas |
|-------|---------------------------|--------|
| LCP &lt; 2.5s | WebP + lazy + dimensions | Hero flagship es WebGL diferido |
| CLS &lt; 0.1 | width/height en imgs + picture | Lab stages tienen 640×400 |
| INP / TBT bajo | Three solo con `promii-load` | reduced-motion → sin engine |
| Fuentes no bloqueantes | preload + swap | Inter/system stack |
| CSS crítico | inline en index | `index-hf.css` async |
| Cache assets | `vercel.json` immutable 1y | js/css/svg/webp/woff2 |
| Imágenes modernas | WebP + JPG fallback | Lab + bitácora covers |

### No medir mal

- Primera visita con WebGL activo infla JS; contrastar con `prefers-reduced-motion: reduce`.
- GH Pages vs Vercel: mismos assets; headers largos solo en Vercel.

## Accessibility

| Check | Estado |
|-------|--------|
| Skip link | en index (post-push) |
| Contraste chips header | revisar manual (teal sobre glass) |
| Focus visible | outline en menú móvil |
| aria-expanded menú | flagship + shell |
| Labels form contacto | ya presentes |
| Alt en covers bitácora | revisar textos reales |
| Zoom 200% | header no debe romper |

## Best Practices

| Check | Estado |
|-------|--------|
| HTTPS | sí |
| Console errors | 0 en rutas públicas |
| Imágenes aspect ratio | picture + object-fit |
| Deprecated APIs | evitar |
| CSP | opcional futuro; no bloquear WebGL |

## SEO

| Check | Estado |
|-------|--------|
| title / meta description | flagship + verticales |
| robots.txt / sitemap | presentes |
| hreflang x-default | en index post-push |
| OG / Twitter cards | meta + og.jpg |
| Canonical | evitar duplicar /arcade/ vs /games/ |
| noindex admin/acoi | headers Vercel |

## Rutas a auditar (mínimo)

- `/` flagship  
- `/lab/` (imágenes)  
- `/servicios/` (shell)  
- `/bitacora/` o `/blog/` (covers)  
- `/games/` o `/arcade/` (redirect)

## Registro de scores

| Fecha | URL | Device | Perf | A11y | BP | SEO | Notas |
|-------|-----|--------|------|------|----|-----|-------|
| _pendiente post-push_ | / | Mobile | — | — | — | — | |

Pegar aquí números reales después del deploy.

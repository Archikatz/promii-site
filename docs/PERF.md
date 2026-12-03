# Rendimiento · promii.co

**Actualizado:** 2026-12-03

## Problema principal

| Recurso | Peso aprox. |
|---------|-------------|
| three.min.js (CDN) | **~590 KB** |
| gsap + ScrollTrigger | ~113 KB |
| lenis | ~13 KB |
| promii-hyperfluid-engine.js | ~25 KB |
| site-shell.js | ~17 KB |

En el flagship `/` se cargaban **sin `defer`**, bloqueando el parseo del HTML.

## Estrategia actual

1. **`assets/promii-load.js`** — carga progresiva tras el HTML.
   - `data-mode="full"` → three + gsap + ScrollTrigger + lenis + hyperfluid + home-ui-fix (solo home flagship).
   - `data-mode="ambient"` → solo three + hyperfluid (verticales).
   - **No carga WebGL** si: `prefers-reduced-motion: reduce`, Save-Data, 2g, o sin WebGL.
2. **Scripts de chrome** (`site-shell`, `validate`, `ecosystem`) con **`defer`**.
3. **Preconnect** a `cdnjs.cloudflare.com` / dns-prefetch `unpkg.com`.
4. Hyperfluid **sale temprano** en reduced-motion (oculta canvas, no construye escena).

## Cómo usar en una página nueva

```html
<link rel="preconnect" href="https://cdnjs.cloudflare.com" crossorigin>
<script src="/assets/promii-ecosystem.js" defer></script>
<script src="/assets/site-shell.js?v=chrome6" defer data-mode="full"></script>
<script src="/assets/promii-load.js?v=1" defer
  data-mode="ambient"
  data-act="droplet"
  data-accent="#0F9D84"
  data-opacity="0.18"></script>
```

No incluir `<script src="three.min.js">` a mano si usas el loader.

## Checklist QA

- [ ] `/` First Contentful Paint sin esperar 590 KB de Three
- [ ] Reduced-motion: sin canvas WebGL, UI usable
- [ ] Cotizador / Academy: ambiente visual si el dispositivo lo permite
- [ ] ES/EN y formularios siguen funcionando sin Three

## Próximos pasos (opcionales)

- Sustituir Three r128 completo por un build mínimo o escena CSS en verticales
- `loading="lazy"` en covers de bitácora/blog (ya parcial)
- Cache-Control largo en assets versionados vía CDN propio
- Comprimir OG image

## Checklist cuantitativo

Ver `docs/LIGHTHOUSE_CHECKLIST.md` (scores post-push) y `docs/PENDIENTES_CHATGPT.md` (WebP + nav antes de medir).

## PWA

`site.webmanifest` en la raíz. Enlazar en el flagship:

```html
<link rel="manifest" href="/site.webmanifest">
```

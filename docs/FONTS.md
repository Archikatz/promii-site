# Font loading · promii.co

## Strategy

1. **Flagship `/`** — system stack only (`Inter` → system-ui). No Google Fonts request on critical path.
2. **Public pages with webfonts** — non-blocking load:
   ```html
   <link rel="preconnect" href="https://fonts.googleapis.com">
   <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
   <link rel="preload" as="style" href="…css2?…&display=swap"
         onload="this.onload=null;this.rel='stylesheet'">
   <noscript><link rel="stylesheet" href="…"></noscript>
   ```
3. Always **`display=swap`** so text is visible with fallback until the face arrives (LCP/CLS-friendly).
4. CSS stacks name the webfont first, then **Georgia / system-ui** so first paint is never blank.

## Applied

- editorial/* · archikatz · bitacora · blog
- Local patch ready for about, lab, lab/demos, admin, acoi (same pattern)

## Not used on `/`

Critical CSS inlines system fonts; no render-blocking font CSS.

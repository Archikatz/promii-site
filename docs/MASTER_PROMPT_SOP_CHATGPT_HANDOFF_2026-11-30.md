# MASTER PROMPT / SOP — Continuación promii.co
**Para:** ChatGPT (o Claude) con acceso a GitHub + Drive + (ideal) terminal/browser  
**Fecha handoff:** 2026-11-30  
**Repo:** https://github.com/Archikatz/promii-site (`main`)  
**Live:** https://promii.co  

> Copia completa también en Google Drive (carpeta promii-site): ver Doc Google del mismo nombre.

## Uso
Pega este documento en ChatGPT y di: *Ejecuta el MASTER PROMPT PROMII en orden Fase A→F. No borres sistemas que funcionan.*

## Reglas de oro
1. No borrar arcade, editorial, ACOI, engagement, shell, hyperfluid — solo sumar o reparar.
2. Un solo header por página (no `.pm-bar` si existe `.hf-header`).
3. Paleta neon: `#0F9D84` `#22E0C8` `#2563EB` `#E0533C` `#C88A1E`.
4. Copy internacional (Bogotá · Americas · LATAM · Europa).
5. LinkedIn solo `https://www.linkedin.com/in/bczuleta/`.
6. Sin API keys en el repo público.

## Ya hecho (2026-11-30)
Arcade 20 + rating + SOUND · home ES/EN/tema/#contacto · ACOI completo · engagement libros · Academy 5 escuelas · CTA editorial · plan MailerLite doc.

## Orden de trabajo pendiente
- **A** MailerLite live (forms + DNS SPF/DKIM + welcome) — ver `docs/MAILERLITE_PLAN.md`
- **B** SEO meta EN/ES en todas las rutas principales + og:image `/assets/og.jpg`
- **C** Dificultad arcade + win/lose audit en `games/games/*` + respetar `PromiiArcadeSound`
- **D** Lecciones IA-01 reales + schema Supabase documentado (auth real después)
- **E** ACOI liquid-glass polish opcional (noindex hasta aprobación cliente)
- **F** QA global: headers, footers, mobile logo, games grid, libros, acoi no-stub

## Prompt corto
```
Eres frontend lead promii.co (Archikatz/promii-site). No borres lo que funciona. Paleta neon Promii. Orden A MailerLite → B SEO → C arcade difficulty → D Academy IA-01 → E ACOI polish → F QA. Un header por página. LinkedIn /in/bczuleta/. Sin secrets en git. Reporta archivos + live PASS/FAIL por fase.
```

## Definición de terminado
MailerLite captura real (o instrucciones cumplidas por el usuario) · SEO meta en rutas B · arcade con filtro dificultad y juegos rotos anotados · Academy con lecciones IA-01 legibles · QA sin FAIL críticos.

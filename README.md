# promii.co

Sitio de **Brian Zuleta · Promii / Studio Brian Zuleta**: portafolio de arquitectura y BIM, servicios de Promii, ecosistema (ArchiKatz, Academy, Comunidad) y un panel privado de analítica y diseño.

> **¿Eres una IA o una persona retomando el proyecto?** Lee primero [`docs/PROYECTO.md`](docs/PROYECTO.md) (historia, decisiones y lo que sigue) y después [`docs/SISTEMA-DE-DISENO.md`](docs/SISTEMA-DE-DISENO.md) y [`docs/OPERACION.md`](docs/OPERACION.md).

La [guía narrativa de Promii y ArchiKatz](docs/NARRATIVA_PROMII_ARCHIKATZ.md) reúne las frases publicadas, sus fuentes y sus puntos de aplicación.

## Estructura

```
index.html                 Portafolio (HTML + CSS + JS en un solo archivo, ES/EN). Menú común en <nav data-shell>
home/                      Bienvenida con gotas y física (home.promii.co) + mapa del sitio
bitacora/                  Blog: index.html + posts.json + posts/*.md (ES) + posts/en/*.md (EN) + img/
academy/                   Academy: index.html generado por academy/build.py (ES/EN)
games/                     Promii Games: torre, choques, ducto, orbita, ruta + social.js (ranking, retos, tutorial, redes)
                           build_games.py genera ducto/orbita/ruta
studio/                    ArchiKatz Studio v2.0 (claves propias del usuario; modo B próximamente)
editorial/                 Universo ArchiKatz + webtoon (toon.html, episodes.json, gallery.json, img/)
lab/                       Motion Lab: 14 demos + inventario de animaciones
admin/index.html           Panel privado: analítica por áreas + Diseño y movimiento
assets/site-shell.js       Encabezado, menú, idioma, tema y pie comunes + mapa del sitio (PROMII_SITE)
assets/promii-config.js    Sistema de estilos y movimiento
analytics/                 track.js (rastreador), config.js (claves públicas), schema.sql (Supabase)
qa/check.js                Verificador de calidad (correr antes de publicar) → qa/REPORTE.md
docs/                      PROYECTO (registro y pasos siguientes), SISTEMA-DE-DISENO, OPERACION, CALIDAD,
                           CREDITOS, MAPA-CONTENIDO, BITACORA-CATALOGO, LINKEDIN-DOCUMENTO-MAESTRO, imagenes/
vercel.json                Subdominios (admin, home, bitacora, academy, lab, games, comunidad)
robots.txt, sitemap.xml    SEO
```

## Servicios conectados

| Servicio | Para qué | Identificador |
| --- | --- | --- |
| GitHub `Archikatz/promii-site` | Código y hosting actual (GitHub Pages, rama `main`) | — |
| Supabase `promii-analytics` | Analítica, configuración del sitio, login del panel | proyecto `lcahlrunxtgbghxauwoy` (us-east-1) |
| MailerLite | Newsletter y listas de espera | cuenta `2812008`, formulario `204666721303266364`, grupo "Web promii.co" |
| Vercel | Opcional: `admin.promii.co` y despliegues | equipo `hi-2630s-projects` |
| Notion / Google Drive | Fuentes de contenido (CV, portafolio, ecosistema) | ver `docs/PROYECTO.md` |

## Ver y probar en local

```bash
python3 -m http.server 8765
# Página:               http://localhost:8765/
# Estilo tinta china:   http://localhost:8765/?style=ink&accent=%23e0261b
# Panel (ejemplo):      http://localhost:8765/admin/#demo
# Motion Lab:           http://localhost:8765/lab/
```

El rastreador no envía nada desde `localhost` ni desde navegadores automatizados.

## Publicar

Los cambios se trabajan en una rama y se publican al fusionar en `main` (GitHub Pages lo sirve en promii.co).

## Escribir en la Bitácora

1. Crea `bitacora/posts/mi-entrada.md` en Markdown (títulos con `##`, listas, **negrita**, *cursiva*, `![pie de foto](img/foto.jpg)`).
2. Pon las imágenes en `bitacora/img/` (JPG de ~1200 px de ancho).
3. Agrega la entrada al inicio de `bitacora/posts.json` con `slug` (igual al nombre del archivo), `title`, `summary`, `date` (AAAA-MM-DD), `tags`, `cover` y `minutes`.
4. Publica. La entrada queda en `promii.co/bitacora/?p=mi-entrada`. Añádela también a `sitemap.xml`.

El plan editorial (33 ideas con fuente, prioridad, CTA y recursos) está en `docs/BITACORA-CATALOGO.md` y `docs/bitacora-matriz.csv`.

## Ecosistema editorial en sandbox

La rama `sandbox/material-lab` integra el directorio bilingüe en `/editorial/#canales`. El enlace dentro de Editorial conserva la misma ancla. `editorial/index.html` contiene el directorio y `editorial/hub.css` define la retícula adaptable y los estados de foco. El apartado reutiliza idioma, tema y navegación de `assets/site-shell.js`.

| Identidad | Canal oficial |
| --- | --- |
| FORMA | [FORMA — Architecture & BIM](https://www.youtube.com/@TheAECArchitect) |
| ARS | [ARS — ArchiKatz](https://www.youtube.com/@TheArchiKatz) |
| NEXUS | [NEXUS — by PROMII](https://www.youtube.com/@PROMIISocial) |
| AEVUM | [AEVUM — Through the Ages](https://www.youtube.com/@ZodiacalEpochs) |
| SIDERA | [LOS: Loss of Signal](https://www.youtube.com/@LOSLossOfSignal) |
| NEURA | [NEURA — Mind & Technology](https://www.youtube.com/@NeuralCircuitPROMII) |
| CORPUS | [Savvy Fitness Science](https://www.youtube.com/@SavvyFitnessScience) |
| TEMPLUM | [TEMPLUM — Sacred Geometry](https://www.youtube.com/@SyntheticTemple) |

SIDERA y CORPUS identifican sus universos editoriales. Sus enlaces muestran los nombres vigentes de YouTube. Los ocho títulos y destinos se cotejaron con el registro de continuidad y con las páginas de YouTube.

Perfiles profesionales de Brian Zuleta vinculados desde PROMII y corroborados mediante perfiles públicos vinculados entre sí. [LinkedIn](https://www.linkedin.com/in/bczuleta/) · [Behance](https://www.behance.net/brianzuleta). La comprobación HTTP directa de estas plataformas devolvió respuestas de bloqueo. La verificación del perfil se hizo con las páginas públicas indexadas y el registro de identidad. Otras redes quedan pendientes de evidencia de titularidad.

La revisión del sandbox está pendiente de aprobación de Brian antes de preparar un cambio focalizado para producción. La URL de revisión de rama está protegida por el acceso a Vercel. [Abrir Editorial en el sandbox](https://promii-site-git-sandbox-material-lab-hi-2630s-projects.vercel.app/editorial/#canales). Para revertir en el laboratorio, usa `git revert` sobre el commit de esta actualización y verifica el despliegue resultante.

### Verificación de esta revisión

Chromium a 390 y 1440 px. Pasaron navegación por ancla, ES/EN, temas, foco visible, movimiento reducido y enlaces internos del apartado. Vercel marcó el despliegue del commit `970cc37` como bloqueado a nivel de cuenta. La URL de rama anterior requiere inicio de sesión y no confirma que sirva este cambio. [Abrir la vista navegable de revisión](https://chatgpt.com/library?file_id=libfile_778fac2253488191b792b73435b4aa49&account_id=personal). La vista autónoma enlaza las rutas existentes de producción y los perfiles oficiales.

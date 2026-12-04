# Auditoría operativa de Promii · 3 de diciembre de 2026

Base revisada: [main en 254b6f9](https://github.com/Archikatz/promii-site/commit/254b6f919a0a3ed241275be0724abaa13b5f373c). Se inventarió el árbol completo del snapshot, incluidos 66 HTML y 20 archivos de juegos. La revisión de código se concentró en los puntos de entrada y los sistemas compartidos. La comprobación en producción fue HTTP. Quedan por ejecutar los flujos interactivos en navegador, con controles y viewport móvil y de escritorio.

## P0 · Captación y correo

- MailerLite devuelve Contacto (205591564157716284), Cotizador (205591565417055407) y Academy (205591566453048866) inactivos y sin contenido, con doble confirmación habilitada. El conector devuelve cero automatizaciones. La sesión web del equipo Promii fue confirmada en el dashboard. Ver [plan e IDs de grupos](MAILERLITE_PLAN.md).
- Home y Cotizador conservan envío por correo. Academy guarda el alta en localStorage. Bitácora carga assets/promii-forms.js y tiene una ruta de envío, pero la configuración pública de cuenta y formulario está vacía. assets/mailerlite-loader.js existe y la búsqueda en HTML no encontró una página que lo cargue.
- Cierre: terminar y publicar los tres formularios oficiales, validar consentimiento y enlace de privacidad, conectar origen e idioma, y comprobar el servicio y el presupuesto real del SOW en su moneda. Definir qué formulario recibe el alta de Bitácora y actualizar su configuración. Probar envío, confirmación y registro en el grupo correcto con un correo de prueba autorizado. Conservar los canales de correo, WhatsApp y el acceso local.
- Confirmar SPF, DKIM y remitente desde MailerLite y GoDaddy. Preparar bienvenida ES/EN y secuencia posterior una vez verificada la atribución. La autenticación de envío y la entrega no se verificaron en esta auditoría.

## P0 · Hosting y rutas públicas

- promii.co respondió con Server: GitHub.com. promii-site.vercel.app respondió con Server: Vercel. admin, home, academy, lab y bitacora bajo promii.co pasaron por Vercel y finalizaron en rutas de GitHub Pages.
- games.promii.co y comunidad.promii.co no resolvieron desde el entorno de auditoría. community.promii.co redirigió a la sección de ecosistema. arcade.promii.co falló en el handshake TLS desde este cliente. Confirmar DNS, asignación del dominio y certificado antes de cambiar registros.
- Hay dos convenciones para Arcade. El HTML de /arcade/ en GitHub Pages envía a /games/. Vercel aplica la redirección inversa y reescribe a los archivos de games. El protocolo de muestra /games/games/01_duet_glass.html devuelve 200 en el dominio principal, mientras /arcade/games/01_duet_glass.html devuelve 404 allí y 200 en Vercel. Alinear navegación, canonicals y enlaces profundos con el hosting real y probar los 20 protocolos en ambos hosts.
- El conector de Vercel devolvió 403 para el equipo hi-2630s-projects indicado en el repo. Quedan sin confirmar el proyecto, el commit desplegado, los dominios asignados y los logs internos.
- HTTP 200 en el dominio principal para Home, Command Deck, ambos hubs Arcade, Editorial, Fractalia, Academy, Servicios, Remodeling, Cotizador, About, Blog, Bitácora, ACOI, Lab, Privacidad y Studio. La imagen social compartida devolvió 200 con content-type image/jpeg.

## P1 · Hyperfluid, especificación y Admin

- El criterio visual vigente del handoff es una esfera principal y satélites que actúen como una lupa de agua. El fondo debe verse ampliado y desplazado a través del volumen, con borde cristalino, reflejos neutros y movimiento lento. La nube conserva su transparencia actual. El degradado de fondo debe dar contraste sutil en modo claro y oscuro.
- Confirmar en el navegador qué capa dibuja cada esfera y qué textura muestrea el shader antes de ajustar el material. Verificar la ampliación sobre un fondo con detalle visible y comprobar que las esferas, la nube y el contenido mantienen su aspecto al cambiar tema y al hacer scroll.
- Comparar Stage Admin, configuración y uniforms del motor. Documentar qué puede editarse, quién puede guardarlo y qué alcance tiene cada cambio. Verificar el recorrido edición → exportación → recarga. Cuando se aprueben nuevos defaults, actualizar configuración y [estándar Hyperfluid](PROMII_HYPERFLUID_DESIGN_STANDARD.md) en el mismo cambio. Conservar el header único, Shift+A y movimiento reducido.
- El [handoff anterior](PENDIENTES_CHATGPT.md) enumera nav móvil, WebP y manifest. Comparar cada punto con el HEAD y el sitio antes de aplicar los cambios de forma aislada. Cerrar con una medición en Lighthouse y una prueba visual.

## P1 · Funcionalidad y contenido

| Área | Hallazgo y prueba de cierre |
|---|---|
| Arcade | Hay 20 HTML, PeakStore y control global SOUND. El copy promete filtro por dificultad, pero la búsqueda en el catálogo y el hub no encontró una implementación de dificultad. Añadir el filtro, auditar final de partida por protocolo y probar sonido en el iframe, ranking y un único modal de rating. |
| Academy | IA-01 figura en el catálogo y su CTA abre el gate local. TEC-01 tiene entrada propia. Publicar las cinco lecciones de IA-01 con objetivo, prompt, ejercicio y progreso persistente. El SQL versionado corresponde a analítica/admin y scores. Queda especificar el modelo de Academy y sus permisos antes de conectarlo. |
| Editorial | Fractalia responde 200. El estado anterior registra capítulos EN. Probar que cambia el cuerpo al alternar idioma, revisar cobertura de Psicodelia y verificar que Toon muestra estados vacíos y de error entendibles. |
| SEO | En la muestra de 14 rutas faltan etiquetas Open Graph en Lab, Libro y Blog, y canonical en Lab. El sitemap lista ambos aliases de Arcade y ambas rutas de Blog/Bitácora. Resolver la ruta principal de cada contenido y validar metadatos específicos cuando un libro se distingue por query. Favicon ausente en el HTML revisado de Home, Games y Libro. |
| ACOI y Admin | ACOI incluye meta noindex y responde 200. robots.txt bloquea el rastreo de ACOI, así que conviene revisar cómo se hará efectivo noindex para los buscadores. Verificar CTAs de ACOI, autorización del panel Admin y políticas de datos con una cuenta autorizada. |
| Studio | El HTML inicial devuelve 200, pero el loader depende de dos CDN y un commit fijado. Confirmar que carga la app y que muestra una salida usable si fallan ambos orígenes. |

## Cierre de QA

- Ejecutar qa/check.js en un entorno aislado con Playwright y guardar resultados mobile y desktop. Este pase verificó que el script existe, pero Playwright no resolvió en el entorno local usado.
- Complementar con pruebas de CTA, botones ES/EN, tema, navegación por teclado, consola, header único y footer. Las respuestas HTTP no prueban los contenidos dinámicos ni esos controles.
- Publicar cada corrección en un commit independiente, comprobar el SHA de producción y marcar el resultado por ruta con PASS, FAIL o NO VERIFICADO. Completar primero captación y rutas, y probar Hyperfluid en una rama independiente antes de integrar.

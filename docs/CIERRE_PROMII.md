# Cierre de esta etapa de promii.co

### Resultado posterior de la prueba de alta · 6 de diciembre de 2026

- [x] Alta real en el formulario oficial, recepción del correo, confirmación y estado activo en `promii-general`.
- [ ] Probar el embed de Home y guardar idioma, página de origen e intereses. En el alta de QA esos campos quedaron vacíos. Quedan pendientes preferencias, baja y recepción de la bienvenida.

## Seguimiento de MailerLite · 6 de diciembre de 2026

- [x] Lectura de `main`, revisión del PR borrador y verificación de 18 borradores sin envíos ni fechas.
- [x] Simulación de la bienvenida bilingüe desactivada y auditoría de CTA contra las rutas del repositorio.
- [ ] Completar editor y probar guardado de idioma, origen, dos intereses y baja global.
- [ ] Corregir el destino EN de Arcade y repetir QA en producción. Coordinar sus archivos y los cambios de Home y Academy con el chat principal antes de integrar.
- [ ] Configurar audiencias explícitas por consentimiento e idioma. Presentar contenido, audiencia y horario de Bogotá para aprobación.

Actualizado el 4 de diciembre de 2026. Este archivo reúne el estado operativo de las solicitudes del chat, el handoff y los reportes históricos. Los pendientes antiguos se verifican contra main antes de repetir trabajo. La integración se coordina desde el chat principal de Codex.

| Estado | Frente | Evidencia de cierre o prueba que falta |
|---|---|---|
| Verificado · alcance parcial | Command Deck /home/ | Explicar su función de mapa y diferenciar el visor de cristal de la navegación. H1 nuevo comprobado en producción. Falta buscar y comprobar todas las tarjetas en ES/EN y móvil. |
| Verificado · alcance parcial | Invitación de suscripción | Al llegar al final de Home aparece una invitación no modal y descartable. En producción apareció al llegar al último bloque, abrió el formulario y permaneció oculta tras recargar la sesión. Falta repetir en móvil. |
| Parcial | MailerLite | Acceso verificado. Home renderiza Contacto. El intento de alta llegó a reCAPTCHA sin POST observado. Cotizador y Academy sin contenido en el panel. La rama retira la ruta legada de Bitácora. Falta confirmar alta, grupo, idioma, atribución y baja. [Plan y QA](MAILERLITE_PLAN.md) |
| Parcial | Campañas | 18 borradores ES/EN, diez destinos HTTP 200 y bienvenida bilingüe desactivada. Los borradores conservan el alcance predeterminado a todos los activos cuando no hay filtro. Falta aprobar contenido, audiencia explícita y horario antes de programar. [Campañas](CAMPANAS_PROMII.md) |
| Verificado · alcance parcial | Jugabilidad Arcade | Los 20 mostraron respuesta al jugar en escritorio y móvil emulado. Verificar ciclos completos por dificultad y pruebas en Android/Safari físicos. |
| Implementado · verificar en producción | Partículas Arcade 01 y 03 | Parche local reprodujo impactos con puntuación y eliminó errores por radios negativos. Repetir gestos sobre versión pública. |
| Implementado · verificar en producción | Arcade 13 en móvil corto | Las 32 celdas respondieron en pruebas locales directas y dentro del teatro a 320×568 y 375×667. Verificar despliegue en el mismo recorrido. |
| Verificado | Tema Home | Contraste, tema, WebGL y persistencia probados en producción. |
| Implementado · verificar en producción | STAGE | Ajustes, reset, persistencia y exportación probados localmente. Verificar Home y Deck en producción y confirmar el fallback CDN. Mantener alcance local del editor. |
| Parcial | Narrativa | Manifiesto Home, catálogo Editorial, lector, Academy y cierre de teatro implementados. [Guía](NARRATIVA_PROMII_ARCHIKATZ.md). Falta versión interactiva ES/EN en todas las superficies y frase ligada al resultado real de la partida. |
| Parcial | Propósito y CTA por ruta | Inventario de 66 HTML y 37 destinos públicos muestreados. Se alinearon enlaces de Growth, Tu Libro y cotización editorial. El Toon La Guardiana del Umbral y la opción Bogotá de Remodeling se verificaron en producción. Queda comprobar H1, introducción, acción principal visible, destino correcto, contexto y regreso. Registrar las excepciones intencionales. |
| Verificado | Blog, Cotizador y portadas | Blog volvió a mostrar nueve artículos. Cotizador BIM cambia de USD a COP. Cinco portadas WebP de Bitácora devuelven 200 y decodifican en Chrome. |
| Pendiente | Academy IA-01 | Publicar cinco lecciones navegables, prompts, ejercicios y progreso local, con plan de autenticación aparte. |
| Pendiente | Editorial y Liquid Glass | Revisar traducción real de Fractalia y Psicodelia, errores de Toon, luego probar una pieza editorial y un juego como pilotos de cristal. |
| Pendiente | SEO, accesibilidad y rendimiento | Metas Lab, Libro y Blog, canonical/hreflang, favicon vigente, desborde móvil del shell, WebP Lab y presupuestos Lighthouse. Repetir auditoría focalizada y dar evidencia por ruta. |
| Parcial | Hosting | Arcade canónico bajo /games/. Alias profundos antiguos de Pages, Blog/Bitácora entre hosts, DNS/TLS de subdominios y proyecto privado de Vercel quedan por verificar. |
| Pendiente | Otros flujos | ACOI noindex y CTA final, Studio loader y recuperación, Admin autenticado y permisos Supabase. Probar funciones reales sin tocar datos externos fuera de alcance. |

## Criterio de aceptación por ruta

1. Identificar quién llega, qué puede hacer y cómo se vuelve a una ruta útil. Probar el CTA y cualquier destino secundario.
2. Cambiar ES/EN y claro/oscuro. Recargar y navegar. Revisar texto visible, persistencia, foco y controles.
3. Verificar escritorio y móvil corto. Comprobar consola, peticiones, recursos y desborde. En Arcade, registrar física, puntuación y reinicio según las reglas.
4. Registrar URL, commit, dispositivo, pasos y resultado. Mantener «verificación pendiente» donde solo se comprobó HTTP o una simulación.

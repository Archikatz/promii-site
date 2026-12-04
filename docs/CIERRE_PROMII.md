# Cierre de esta etapa de promii.co

Actualizado el 4 de diciembre de 2026. Este archivo reúne el estado operativo de las solicitudes del chat, el handoff y los reportes históricos. Los pendientes antiguos se verifican contra main antes de repetir trabajo. La integración se coordina desde el chat principal de Codex.

| Estado | Frente | Evidencia de cierre o prueba que falta |
|---|---|---|
| Implementado · verificar en producción | Command Deck /home/ | Explicar su función de mapa y diferenciar el visor de cristal de la navegación. Probar búsqueda, acceso a tarjetas y CTAs en ES/EN y móvil. |
| Implementado · verificar en producción | Invitación de suscripción | Al llegar al final de Home aparece una invitación no modal y descartable. Comprobar que aparece una vez por sesión, que el enlace abre el formulario existente y que espera hasta el final. Comprobar escritorio y móvil. |
| Parcial | MailerLite | DNS autenticado y formulario de novedades de Home renderizado. Falta suscripción real con doble confirmación, formularios Cotizador y Academy, atribución por origen e idioma, y captura de servicios/total USD o COP. Bitácora todavía requiere confirmar la configuración del formulario. |
| Parcial | Campañas | Nueve borradores ES sin envío. Copys EN y CTA por interés en [campañas](CAMPANAS_PROMII.md). Antes de programar, comprobar audiencias consentidas, preferencias, CTA en cliente de correo y baja. |
| Verificado · alcance parcial | Jugabilidad Arcade | Los 20 mostraron respuesta al jugar en escritorio y móvil emulado. Verificar ciclos completos por dificultad y pruebas en Android/Safari físicos. |
| Implementado · verificar en producción | Partículas Arcade 01 y 03 | Parche local reprodujo impactos con puntuación y eliminó errores por radios negativos. Repetir gestos sobre versión pública. |
| Pendiente | Arcade 13 en móvil corto | HUD y ayuda cubren celdas a 320×568 y 375×667. Verificar las 32 celdas con click / touch y layout desktop tras el arreglo. |
| Verificado | Tema Home | Contraste, tema, WebGL y persistencia probados en producción. |
| Implementado · verificar en producción | STAGE | Ajustes, reset, persistencia y exportación probados localmente. Verificar Home y Deck en producción y confirmar el fallback CDN. Mantener alcance local del editor. |
| Parcial | Narrativa | Manifiesto Home, catálogo Editorial, lector, Academy y cierre de teatro implementados. [Guía](NARRATIVA_PROMII_ARCHIKATZ.md). Falta versión interactiva ES/EN en todas las superficies y frase ligada al resultado real de la partida. |
| Pendiente | Propósito y CTA por ruta | Inventariar páginas públicas, libros, demos, juegos y categorías. Comprobar H1, introducción, acción principal visible, destino correcto, contexto y regreso. Registrar las excepciones intencionales. |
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

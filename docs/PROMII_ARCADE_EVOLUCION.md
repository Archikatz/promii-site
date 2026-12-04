# Promii Arcade · Primer ciclo de evolución

Fecha de corte: 4 de diciembre de 2026, Bogotá.

## Catálogo y fuentes

El inventario versionado y la matriz V1/V2 tienen 20 filas cada uno. Las fichas históricas de noviembre, las especificaciones y las exportaciones de Drive aportan antecedentes. La descripción V1 se reconcilió con el código auditado en main. Monolith Relic, Anomaly Hunt y Droplet Gravity presentan diferencias entre sus fichas históricas y su implementación. [Inventario, matriz y fuentes en Drive](https://docs.google.com/spreadsheets/d/17eNzl8lJ9pKWvL-_hrdwH8MHSV_0Lo8i4zjL6NwbZJU/edit)

El HEAD inicial fue `9d9627d51e837c69f45caf3638f6d6f780dbb9be`. En producción se compararon byte a byte el hub, los 20 HTML V1, el JavaScript del hub, rating y core. GitHub Pages sirve el dominio desde `main` y la raíz del repositorio. La consulta al proyecto privado de Vercel del equipo archikatz devolvió HTTP 403.

La guía narrativa del repositorio y la Story Bible Navigator v2.0 orientan la voz. El piloto usa el manifiesto «Habitando lo no construido» con su traducción editorial documentada. Las demás líneas de estado son copy de Promii. El piloto no incorpora personajes de la Story Bible ni citas de capítulo. [Guía narrativa](NARRATIVA_PROMII_ARCHIKATZ.md)

## Glass Collapse V2

| Campo | Registro |
|---|---|
| ID estable y versión | 03 · V2 |
| Plataforma y motor | Web · Canvas 2D y Web Audio nativos |
| Proyecto y ruta | `games/v2/glass-collapse/` · [Jugar V2](https://promii.co/games/v2/glass-collapse/) |
| Estado y clasificación | Prototipo · Skill & Physics · Puzle de trayectoria |
| Objetivo | Romper los 12 núcleos de tres cámaras. Se pasan las cámaras consecutivamente. Cada núcleo vale 100 puntos y cada tiro restante suma 20 al completar una cámara. |
| Controles | Apuntar con toque, arrastre, ratón o flechas. Lanzar con botón o Espacio desde el tablero. Pausa y reinicio visibles. |
| Duración | 2 a 5 min estimados. Medición con jugadores pendiente. |
| Fuentes de activos | Geometría, material y audio sintetizados en el proyecto. Favicon compartido del sitio. |
| Dificultad | Easy/Normal/Hard varían el radio del núcleo, longitud de la guía y presupuesto de 8/6/5 tiros por cámara. |
| Récord | Local por dificultad bajo `promii_arcade_03_v2_peak_<modo>`. El ranking PeakStore V1 conserva el ID 03. |
| Compatibilidad verificada | Chromium de escritorio y móvil emulado. Android e iOS físicos, Safari, lector de pantalla y rendimiento sostenido pendientes. |

La física avanza a pasos fijos de 1/120 s. La guía usa la misma integración que el proyectil. Los núcleos aparecen como hexágonos cálidos y el orbe como círculo turquesa. El cristal amplifica la geometría del fondo dentro de su silueta. Los impactos generan fragmentos y una nota. La preferencia de movimiento reducido suprime fragmentos. La pausa detiene la simulación y la pérdida de visibilidad activa la pausa.

Canvas 2D permite medir lectura de trayectoria, colisión y respuesta táctil con una entrega estática. Three.js/WebGL2 es candidato donde la perspectiva cambia decisiones de juego, como carreras, vuelo y laberintos. Debe medirse el coste de transmisión del vidrio y la cobertura WebGL2. Unity 6.3 LTS puede aportar editor, física y reutilización en multiplataforma. Antes de seleccionarlo se requieren build real, tamaño, memoria, HTTP para WASM y persistencia en el teatro. Unreal Pixel Streaming queda como alternativa para una escena de mayor complejidad visual, condicionada a GPU remota, WebRTC, latencia, concurrencia y coste. La evaluación de Unity y Unreal fue documental. Las exportaciones de Pillowfort quedan pendientes de archivos y licencias. [Canvas](https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API/Tutorial/Optimizing_canvas) · [Three.js](https://threejs.org/docs/pages/MeshPhysicalMaterial.html) · [Unity Web](https://docs.unity3d.com/6000.3/Documentation/Manual/webgl-browsercompatibility.html) · [Despliegue Unity](https://docs.unity3d.com/6000.3/Documentation/Manual/webgl-deploying.html) · [Unreal Pixel Streaming](https://dev.epicgames.com/documentation/en-us/unreal-engine/hosting-and-networking-guide-for-pixel-streaming-in-unreal-engine)

## QA reproducido

- **V1 en producción.** Los 20 juegos iniciaron, procesaron una entrada y avanzaron frames en Chromium 1366×768, 320×568 y 568×320. Se confirmaron puntuación de 05 y 13, captura/liberación en 03 y 18, y expiración de partículas sin radios negativos en 01 y 03. En 13, las dos placas quedan accesibles en vertical corto. En el teatro horizontal hace falta desplazar el iframe para cambiar de placa.
- **V2 directo en producción.** 1280×720, 320×568 y 667×375, con puntero o toque emulado. Partidas completas con victoria y derrota en Easy/Normal/Hard, pausa, reintento, cambios ES/EN y persistencia local. Mismo recorrido de Normal con relojes simulados de 60 Hz, 120 Hz y cadencia variable: 1.440 puntos en las tres ejecuciones.
- **V2 en el teatro.** Prueba de integración en 1280×720, 320×568 y 568×320. Selección de versiones con botones, apertura de V1 con rating al cierre, entrada a V2 por teclado, dificultad heredada, estado de sonido global, puntería, lanzamiento y pausa.
- **Muestra de carga V2.** Chromium headless 1280×720, un segundo inmediatamente después de lanzar: 60 llamadas a requestAnimationFrame. Performance API: 10.723 bytes transferidos, 25.289 bytes decodificados y 2.568.401 bytes de heap JS estimado. Muestra puntual del navegador, incluye recursos de página y excluye memoria total del proceso, GPU, batería y temperatura.

| Pendiente V1 observado | Reproducción y observado | Esperado |
|---|---|---|
| Sonido global | Apagar sonido del hub y abrir 13. El sintetizador del iframe comienza sin silenciar. | El estado global se aplica al entrar. |
| Teclado | Navegar por Tab en el hub y en las placas de 13. Las tarjetas V1 generales y las celdas quedan fuera del orden de foco. | Lanzamiento y selección utilizables mediante teclado. |
| Movimiento reducido | Emular la preferencia y abrir 13. Las placas conservan `plateSway`. | Suprimir la oscilación decorativa. |
| Récord 01 | Puntuar en Duet Glass y consultar PeakStore. La ronda registra puntos pero el récord sigue en cero. | Persistir el récord según el ciclo de juego. |
| Comparación 13 en horizontal | Abrir 13 desde el teatro a 568×320. El iframe de 536×252 muestra una placa a la vez al desplazarse. | Poder comparar las placas durante la partida. |

Quedan pendientes partidas completas por dificultad para V1 y pruebas físicas Android e iOS para ambas versiones. Para cerrar V2 faltan inspección en dispositivos con recortes y rotación real, auditoría con tecnologías de asistencia, medidas sostenidas y aceptación de Brian sobre puntería, lectura del vidrio y sonido. El reporte de QA del handoff solo era accesible por referencia a una ruta temporal de Windows.

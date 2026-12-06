# Secuencias de Promii y gestión de consultas

## Bienvenida y secuencias bilingües

Borradores para el grupo y el idioma de cada persona con suscripción confirmada. Una bienvenida general por alta, con el idioma registrado. La campaña temática ya redactada será el primer correo del interés y el seguimiento de abajo será el segundo. Registrar ambos hitos para que un cambio de preferencias no repita un correo recibido. Propuesta para revisión en horario de Bogotá: bienvenida tras confirmar, primer correo a partir del tercer día y seguimiento a partir del séptimo. Si alguien elige varios intereses, escalonar los correos temáticos con un intervalo mínimo de 72 horas y volver a comprobar pertenencia al grupo, estado activo e idioma antes de cada envío. Si la campaña General ya se entregó a la misma persona, evitar una segunda introducción equivalente. Cada correo incluye la baja nativa de MailerLite y, cuando esté publicada y probada, la gestión de preferencias.

## Preferencias de video y temas

El alta pide correo, consentimiento y un idioma de correo obligatorio (Español o English). Debajo muestra dos conjuntos opcionales de casillas sin preselección: «Canales y series que quiero seguir» y «Temas que me interesan». Una persona puede elegir varias opciones de ambos conjuntos o quedarse solo en General. Elegir idioma de correo no cambia el idioma original de un video: cada recomendación indica el idioma del video y si hay subtítulos cuando se haya verificado.

| Canal del plan editorial | Avisos que puede recibir su audiencia |
|---|---|
| The AEC Architect | Revit, BIM, automatización y práctica AEC |
| The ArchiKatz | Arquitectura, ciudad, historias y piezas de ArchiKatz |
| Zodiacal Epochs | Historia, mitología y ciclos culturales |
| LOS: Loss of Signal | Estrenos de ciencia ficción y relatos de señales |
| The Neural Circuit | IA aplicada y experimentos con flujos de trabajo |
| Savvy Fitness Science | Episodios de entrenamiento y ciencia del ejercicio |
| Synthetic Temple | Cine sintético, motion y pruebas de producción |
| PROMII | Demostraciones, novedades e hitos del ecosistema |

Estos nombres provienen del inventario editorial. Habilitar cada casilla pública conforme se confirme el canal o serie y su URL de destino. Conservar los temas existentes: Arquitectura y BIM, Editorial, IA aplicada, Arcade, Academy, Growth y operaciones, Remodelación y Motion Lab. Evaluar creación audiovisual y herramientas para creadores cuando haya contenido recurrente. La elección de un canal no inscribe implícitamente a su audiencia en el tema relacionado.

Usar grupos nativos distintos para canales y temas. General funciona como grupo común oculto en el alta consentida. Guardar el idioma explícito en `lang` y atribuir la superficie a `source_page`. Si la configuración del formulario integrado no consigue guardar de forma fiable el idioma, usar variantes ES y EN con valores fijos, un selector visible para cambiar de versión y el idioma de las plantillas de confirmación alineado. Verificar esta captura antes de activar la bienvenida. La vista previa alojada que se probó dejó ambos campos vacíos.

## Entrega y prueba de bienvenida

1. Tras enviar el formulario, MailerLite pide confirmar la dirección. Tras la confirmación, el alta activa en General dispara una sola bienvenida, con el contenido de `lang=es` o `lang=en`. Usar el disparador de entrada en General, impedir reentrada y evitar inscribir masivamente a contactos existentes al activar.
2. Para idiomas faltantes, detener la rama y recuperar la preferencia. Una edición de intereses posterior modifica futuras audiencias sin disparar otra bienvenida.
3. La bienvenida enlaza a la gestión de preferencias cuando esté publicada. El pie incluye la baja global. Al anunciar un mismo episodio a varios grupos, combinar grupos en una audiencia por idioma y verificar que cada persona recibe una sola copia del episodio.
4. QA antes de activar en producción: confirmar una nueva alta autorizada por idioma con dos canales y un tema, verificar grupo, idioma, origen, orden de los dos correos y una sola bienvenida. Comprobar que un alta sin confirmar no recibe bienvenida, que retirar un interés solo afecta ese grupo y que una baja global detiene todos los envíos. El Gmail que ya confirmó sirve para inspeccionar campos y para una prueba controlada, pero su alta anterior no prueba el disparador de una nueva suscripción.

### Bienvenida

**ES · Tu primer umbral en Promii**

Gracias por confirmar tu suscripción. Promii reúne arquitectura, tecnología y cultura. En [Servicios](https://promii.co/servicios/) puedes explorar arquitectura y BIM, IA aplicada y operaciones. En [Academy](https://promii.co/academy/) puedes elegir qué practicar. Si vienes a leer o jugar, abre [Editorial](https://promii.co/editorial/) o [Arcade](https://promii.co/games/).

**EN · Your first threshold at Promii**

Thanks for confirming your subscription. Promii brings together architecture, technology, and culture. Explore architecture and BIM, applied AI, and operations in [Services](https://promii.co/servicios/). Choose what to practice in [Academy](https://promii.co/academy/). If you came to read or play, open [Editorial](https://promii.co/editorial/) or [Arcade](https://promii.co/games/).

### Arcade

**ES · Qué queda después del impacto**

Vuelve a Glass Collapse y cambia solo el ángulo del tiro. Observa dónde cede primero la estructura. En la siguiente partida, cambia la potencia y compara el resultado. [Abrir Arcade](https://promii.co/games/).

**EN · What remains after impact**

Return to Glass Collapse and change only the shot angle. Watch where the structure gives way first. Next time, change the power and compare the result. [Open Arcade](https://promii.co/games/).

### Editorial

**ES · Cada capítulo abre otro umbral**

Abre Fractalia o Psicodelia y fíjate en el primer detalle que altera tu lectura de la ciudad. Cuando vuelvas al catálogo, cruza al otro libro y mira qué cambia. [Elegir una lectura](https://promii.co/editorial/).

**EN · Every chapter opens another threshold**

Open Fractalia or Psicodelia and notice the first detail that changes how you read the city. When you return to the catalog, open the other book and see what changes. [Choose a book](https://promii.co/editorial/).

### Arquitectura y BIM

**ES · Tres datos para empezar a coordinar**

Antes de pedir un estimado, reúne los modelos disponibles, la fecha de entrega y los documentos que necesita el equipo. Esos tres datos ayudan a decidir por dónde empezar. [Preparar un estimado BIM](https://promii.co/cotizador/?preset=bim).

**EN · Three things to gather before BIM coordination**

Before requesting an estimate, gather the available models, your delivery date, and the documents your team needs. Those three details help define where to start. [Build a BIM estimate](https://promii.co/cotizador/?preset=bim).

### IA aplicada

**ES · Decide cómo revisar el resultado**

Elige una tarea repetitiva y guarda un ejemplo de un buen resultado. Anota quién revisará el trabajo y qué errores deberá detectar. Así tendrás una prueba para evaluar el flujo. [Ver servicios](https://promii.co/servicios/).

**EN · Decide how to review the result**

Pick a repetitive task and save an example of a good result. Write down who will review the work and which errors they should catch. You’ll have a test for evaluating the workflow. [See services](https://promii.co/servicios/).

### Academy

**ES · Abre una lección y cambia una variable**

En TEC-01 puedes empezar por un elemento del motor visual. Elige uno, cambia una variable y anota lo que ves. Usa esa observación para decidir qué practicar después. [Abrir Academy](https://promii.co/academy/).

**EN · Open a lesson and change one variable**

In TEC-01, start with one element of the visual engine. Change a variable and write down what you see. Use that observation to decide what to practice next. [Open Academy](https://promii.co/academy/).

### Growth y operaciones

**ES · Sigue una consulta hasta el próximo paso**

Toma una consulta reciente y anota de dónde llegó, quién quedó a cargo y cuándo era el siguiente contacto. Si falta alguno de esos datos, ya tienes un punto por revisar en tu proceso de captación. [Explorar Growth](https://promii.co/servicios/growth.html).

**EN · Follow one inquiry to its next step**

Take a recent inquiry and write down where it came from, who took ownership, and when they planned to follow up. Any blank gives you a place to start reviewing how you handle inquiries. [Explore Growth](https://promii.co/servicios/growth.html).

### Remodelación

**ES · Qué cambia y qué se conserva**

Haz dos listas para tu remodelación. En una, anota lo que quieres cambiar. En la otra, lo que debes conservar. Agrega las medidas que ya tienes y usa las listas al preparar un primer presupuesto. [Ver opciones de remodelación](https://promii.co/remodeling/).

**EN · What changes and what stays**

Make two lists for your remodel. Write down what you want to change and what you need to keep. Add the measurements you already have and use the lists to prepare an initial budget. [Explore remodeling](https://promii.co/remodeling/).

### Motion Lab

**ES · Cómo cambia el cristal con la luz**

Abre una demo y observa el cristal en reposo y en movimiento. Fíjate en qué parte de la interfaz sigue siendo legible mientras cambia el fondo. [Explorar Motion Lab](https://promii.co/lab/).

**EN · How glass changes with light**

Open a demo and look at the glass at rest and in motion. Notice which parts of the interface stay readable while the background changes. [Explore Motion Lab](https://promii.co/lab/).

## Consultas, CRM y outreach

| Flujo | Registro | Próximo paso |
|---|---|---|
| Consulta de proyecto o cotización | CRM de proyectos. Guardar canal, fecha de entrada, servicio, estimado y moneda cuando correspondan, estado, responsable y próxima acción. | Responder por el canal elegido. Registrar conversación, propuesta y cierre. |
| Suscripción voluntaria | MailerLite. Guardar origen, idioma, confirmación y grupos autorizados. | Enviar solo contenido acorde con los intereses y consultar el estado antes de cualquier envío. |
| Outreach comercial | CRM, con segmento separado para contactos seleccionados y registro de origen, motivo del contacto y estado de exclusión. | Preparar un primer mensaje individual y un seguimiento para revisión. Cerrar el seguimiento al recibir respuesta o solicitud de exclusión. |

El CRM puede pasar por Recibido, En conversación, Propuesta, Ganado, Cerrado y No contactar. Una consulta entrante no concede permiso para campañas. Si la misma persona se suscribe por su cuenta, su baja detiene el marketing. La respuesta a una solicitud concreta mantiene el canal acordado. Los contactos de outreach no se importan a MailerLite por haber sido contactados.

## Roles de trabajo

| Rol | Encargo | Entrega |
|---|---|---|
| Marketing y editorial | Redactar asuntos, CTA y variantes ES/EN con la narrativa de ArchiKatz cuando corresponda. | Contenido y audiencia propuesta para revisión. |
| Operación MailerLite | Auditar formularios y grupos, mantener borradores y documentar cómo se aplicarán idioma, confirmación y baja. | Inventario, vistas previas y automatizaciones pendientes de aprobación. |
| CRM y outreach | Revisar consultas, propietarios, estado y próxima acción. Preparar mensajes individuales para revisión. | Cola de seguimiento y propuestas de mensajes. |
| QA | Probar con una dirección autorizada alta, confirmación, grupo, campos, enlaces, recepción, baja y exclusiones. | Registro reproducible con fecha, superficie y resultado. |

Antes de activar una automatización o enviar una campaña, la revisión debe incluir el HTML final, la audiencia y las exclusiones exactas, el horario y zona, el remitente y las pruebas. Para outreach, revisar destinatario, motivo, mensaje y próximo paso. Los roles pueden ejecutarse como encargos de agentes del chat y su contexto se conserva en el repositorio.

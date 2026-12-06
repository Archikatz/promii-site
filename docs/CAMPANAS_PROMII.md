# Campañas de Promii por interés

## Revalidación operativa · 6 de diciembre de 2026

MailerLite devuelve 18 borradores con cero envíos y sin fecha. Cada uno apunta de forma predeterminada a los dos suscriptores activos de la cuenta. Los nueve grupos propios están vacíos y no hay segmentos guardados. La audiencia de lanzamiento debe quedar filtrada por grupo consentido e idioma antes de aprobar contenido y horario de Bogotá.

Se verificaron los enlaces de baja en el HTML de los 18 borradores y se extrajeron 20 CTA públicos únicos. Las ocho rutas existen en `main` y Cotizador reconoce los presets BIM y Growth. Arcade ignora `?lang=en` en una sesión limpia según su código. Corregir y validar ese destino antes de lanzar EN. La comprobación HTTP actual quedó pendiente por falta de resolución desde el entorno de QA. La simulación de bienvenida confirmó las ramas `es` y `en`, sin envío. Un idioma vacío o diferente carece de ruta de correo.

La campaña General presenta el mapa completo de Promii. Las temáticas muestran un beneficio, una entrega concreta y un destino para explorarla. La voz sigue la [guía narrativa de ArchiKatz](NARRATIVA_PROMII_ARCHIKATZ.md). Estado al 4 de diciembre de 2026. Hay nueve borradores ES y nueve EN en MailerLite.

## Audiencias y consentimiento

- General corresponde a la suscripción voluntaria de novedades de Home y al grupo promii-general. Una consulta de proyecto o cotización mantiene su propio propósito.
- Reutilizar promii-arcade, promii-editorial y promii-academy. Preparar preferencias independientes para Arquitectura/BIM, IA, Growth y operaciones, Remodelación y Lab. Registrar varias elecciones si la persona así lo indica.
- Seleccionar audiencia por pertenencia consentida y por idioma. Los campos source_page e interests ayudan a entender el origen del alta. Mantener el grupo legado hasta verificar su alcance.
- Los 18 borradores permanecen sin grupos, segmentos ni programación explícitos. MailerLite interpreta esta configuración como «todos los activos». Antes de programar, presentar el contenido final, la intersección de grupo consentido e idioma con su recuento y exclusiones, la fecha y hora de Bogotá y la vista previa de baja.
- Plantilla de baja ES configurada en Español (Latinoamérica). Plantilla EN en English. Los diez destinos públicos originales y sus variantes EN devolvieron HTTP 200, incluidos los presets BIM y Growth. Falta revisar la baja y el correo renderizado en bandeja.
- [Bienvenida y secuencias bilingües](MAILERLITE_SECUENCIAS.md). La [bienvenida en MailerLite](https://dashboard.mailerlite.com/automations/205968904633189966/edit) está desactivada y tiene dos ramas de idioma. Los seguimientos de los ocho intereses están redactados para revisión.
- Usar estas líneas también para bienvenida y secuencias. Confirmaciones y acuses siguen sus propios disparadores comprobables.

## Borradores y destinos

### General

[Borrador ES en MailerLite](https://dashboard.mailerlite.com/campaigns/205925229891945495/overview) · [Borrador EN en MailerLite](https://dashboard.mailerlite.com/campaigns/205968739442623614/overview)

**ES** · Lo que puedes construir con Promii

Si estás diseñando, construyendo o aprendiendo, este es el mapa para encontrar tu próximo paso. Promii reúne arquitectura y BIM, remodelación, IA aplicada, operaciones, Growth, edición, formación y juegos.

- [Arquitectura, BIM e IA](https://promii.co/servicios/)
- [Remodelación y presupuesto](https://promii.co/remodeling/)
- [Growth y operaciones](https://promii.co/servicios/growth.html)
- [Cotizar un proyecto](https://promii.co/cotizador/)
- [Leer ArchiKatz](https://promii.co/editorial/)
- [Explorar Academy](https://promii.co/academy/)
- [Jugar en Arcade](https://promii.co/games/)
- [Ver experimentos del Lab](https://promii.co/lab/)

**EN** · What you can build with Promii

If you’re designing, building, or learning, start here. Promii brings together architecture and BIM, remodeling, applied AI, operations, growth, publishing, training, and games.

- [Architecture, BIM, and AI](https://promii.co/servicios/?lang=en)
- [Remodeling and estimates](https://promii.co/remodeling/?lang=en)
- [Growth and operations](https://promii.co/servicios/growth.html?lang=en)
- [Get a project estimate](https://promii.co/cotizador/?lang=en)
- [Read ArchiKatz](https://promii.co/editorial/?lang=en)
- [Explore Academy](https://promii.co/academy/?lang=en)
- [Play in Arcade](https://promii.co/games/?lang=en)
- [See the Lab experiments](https://promii.co/lab/?lang=en)

### Arcade

[Borrador ES en MailerLite](https://dashboard.mailerlite.com/campaigns/205925241236489923/overview) · [Borrador EN en MailerLite](https://dashboard.mailerlite.com/campaigns/205968772491642258/overview)

**ES** · El primer impacto dibuja el plano

Entra a Promii Arcade y elige un protocolo por dificultad. En Glass Collapse, prepara el tiro y observa dónde cede la estructura. Si prefieres otro reto, explora los veinte juegos del catálogo.

- [Abrir Arcade](https://promii.co/games/)

**EN** · The first impact draws the plan

Pick a difficulty in Promii Arcade. In Glass Collapse, line up your shot and see where the structure gives way. Explore all twenty games for a different challenge.

- [Open Arcade](https://promii.co/games/?lang=en)

### Editorial

[Borrador ES en MailerLite](https://dashboard.mailerlite.com/campaigns/205925243207812098/overview) · [Borrador EN en MailerLite](https://dashboard.mailerlite.com/campaigns/205968766565091139/overview)

**ES** · La ciudad que recuerda

Fractalia y Psicodelia te invitan a cruzar dos umbrales. En uno, la ciudad respira entre planos y estructuras. En el otro, el neón y la memoria cambian lo que ves. Puedes leer los libros directamente en Promii.

- [Entrar a Editorial](https://promii.co/editorial/)

**EN** · The city that remembers

Fractalia and Psicodelia invite you across two thresholds. In one, the city breathes between plans and structures. In the other, neon and memory change what you see. Read both books on Promii.

- [Visit Editorial](https://promii.co/editorial/?lang=en)

### Arquitectura y BIM

[Borrador ES en MailerLite](https://dashboard.mailerlite.com/campaigns/205925245956130494/overview) · [Borrador EN en MailerLite](https://dashboard.mailerlite.com/campaigns/205968780965184782/overview)

**ES** · El plano de tu próximo proyecto

Si necesitas coordinar modelos, preparar documentación o ponerle alcance a una remodelación, reúne tus entregables y restricciones en un primer estimado. El cotizador muestra opciones en USD y COP.

- [Explorar servicios](https://promii.co/servicios/)
- [Armar un estimado](https://promii.co/cotizador/?preset=bim)

**EN** · The plan for your next project

If you need to coordinate models, prepare documentation, or scope a remodel, use an initial estimate to bring your deliverables and constraints together. The estimator supports USD and COP.

- [Explore services](https://promii.co/servicios/?lang=en)
- [Build an estimate](https://promii.co/cotizador/?preset=bim&lang=en)

### IA aplicada

[Borrador ES en MailerLite](https://dashboard.mailerlite.com/campaigns/205925247974639403/overview) · [Borrador EN en MailerLite](https://dashboard.mailerlite.com/campaigns/205968756493518360/overview)

**ES** · De una tarea repetida a un flujo verificable

Empieza por una tarea con entradas y resultados claros. Promii reúne servicios y formación para aplicar IA a arquitectura, BIM y operaciones, con revisión humana en los puntos donde importa.

- [Ver servicios](https://promii.co/servicios/)
- [Explorar Academy](https://promii.co/academy/)

**EN** · From a repetitive task to a workflow you can verify

Start with a task that has clear inputs and outcomes. Promii offers services and training to apply AI to architecture, BIM, and operations, with human review where it matters.

- [See services](https://promii.co/servicios/?lang=en)
- [Explore Academy](https://promii.co/academy/?lang=en)

### Academy

[Borrador ES en MailerLite](https://dashboard.mailerlite.com/campaigns/205925250212300003/overview) · [Borrador EN en MailerLite](https://dashboard.mailerlite.com/campaigns/205968774868764083/overview)

**ES** · Aprende construyendo

Elige qué quieres practicar: IA, BIM, WebGL, dirección de proyectos o Growth. En Academy puedes recorrer el catálogo y abrir el módulo TEC‑01 sobre el motor visual de Promii.

- [Abrir Academy](https://promii.co/academy/)

**EN** · Learn by building

Choose what you want to practice: AI, BIM, WebGL, project management, or growth. Browse Academy and open TEC‑01 to explore the visual engine behind Promii.

- [Open Academy](https://promii.co/academy/?lang=en)

### Growth y operaciones

[Borrador ES en MailerLite](https://dashboard.mailerlite.com/campaigns/205925253397874601/overview) · [Borrador EN en MailerLite](https://dashboard.mailerlite.com/campaigns/205968784505177620/overview)

**ES** · Ordena el camino de una consulta a un proyecto

Revisa cómo llegan las consultas, dónde se pierde el seguimiento y qué puede automatizarse. Promii ofrece auditoría y servicios de Growth para conectar captación, CRM y seguimiento.

- [Explorar Growth](https://promii.co/servicios/growth.html)
- [Estimar alcance](https://promii.co/cotizador/?preset=growth)

**EN** · Make it easier to turn an inquiry into a project

Review where inquiries come from, where follow-up gets lost, and what can be automated. Promii offers audits and growth services that connect lead capture, CRM, and follow-up.

- [Explore Growth](https://promii.co/servicios/growth.html?lang=en)
- [Estimate the scope](https://promii.co/cotizador/?preset=growth&lang=en)

### Remodelación

[Borrador ES en MailerLite](https://dashboard.mailerlite.com/campaigns/205925255155287532/overview) · [Borrador EN en MailerLite](https://dashboard.mailerlite.com/campaigns/205968788552681192/overview)

**ES** · De la idea al alcance de obra

Una remodelación empieza con lo que quieres cambiar y lo que necesitas conservar. Revisa las opciones de Promii y arma un estimado inicial para conversar sobre alcance y presupuesto.

- [Ver remodelación](https://promii.co/remodeling/)
- [Abrir cotizador](https://promii.co/cotizador/)

**EN** · From an idea to a scope of work

A remodel starts with what you want to change and what you want to keep. Explore Promii’s options and build an initial estimate to discuss scope and budget.

- [Explore remodeling](https://promii.co/remodeling/?lang=en)
- [Open estimator](https://promii.co/cotizador/?lang=en)

### Motion Lab

[Borrador ES en MailerLite](https://dashboard.mailerlite.com/campaigns/205925256925283490/overview) · [Borrador EN en MailerLite](https://dashboard.mailerlite.com/campaigns/205968762048874470/overview)

**ES** · El cristal en movimiento

Entra al Lab para explorar cómo cambian la luz, el movimiento y la refracción en una interfaz. Las demos muestran experimentos que informan el diseño de Promii.

- [Explorar Motion Lab](https://promii.co/lab/)

**EN** · Glass in motion

Visit the Lab to explore how light, motion, and refraction change an interface. These demos show experiments that inform Promii’s design.

- [Explore Motion Lab](https://promii.co/lab/?lang=en)

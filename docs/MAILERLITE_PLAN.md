# MailerLite · promii.co

### Prueba real de alta · 6 de diciembre de 2026

El usuario de QA recibió y confirmó el correo. MailerLite registró el alta como activa a las 16:55 de Bogotá, con origen `webform`, atribuida al formulario Contacto y en `promii-general`. `lang`, `source_page`, `signup_source` e `interests` quedaron vacíos. La prueba cubre el formulario oficial alojado, con el embed de Home, las preferencias y la baja aún pendientes.

## Revalidación operativa · 6 de diciembre de 2026

El conector devuelve `active=false` en los cuatro formularios. Contacto tiene contenido y doble confirmación, 96 aperturas y cero conversiones. Cotizador y Academy siguen sin contenido. Newsletter legado tiene doble confirmación desactivada. El panel general muestra cuatro formularios en su resumen, por lo que el indicador del conector no demuestra si el embed público acepta el alta. El conector permite cambiar el nombre, pero no editar diseño, consentimiento ni preferencias. Se abrió el panel autenticado de Promii, con el editor aún pendiente de comprobación.

Tras esta revisión se completó el alta real en el formulario oficial. Quedan pendientes idioma, origen específico, cambio de intereses y baja global. El plan de preferencias usa los ocho grupos temáticos como fuente de pertenencia múltiple. El presupuesto y la moneda pertenecen al flujo de consulta y el conector no muestra un campo dedicado para moneda.

Verificación del 4 de diciembre de 2026 desde Codex Cloud. Base de GitHub `4974e07` en main, cambios en `codex/promii-mailerlite`. La lectura autenticada de Drive funcionó con la cuenta Promii. El conector MailerLite permite consultar la cuenta, preparar grupos y redactar campañas y automatizaciones. La edición del diseño y del consentimiento requiere el editor del panel. El navegador compartido falló al iniciar y el conector de formularios solo permite cambiar el nombre. MailerLite aceptó el remitente `hi@promii.co` al crear borradores. SPF, DKIM y verificación del dominio constan como autenticados en el estado previo.

## Formularios y rutas

| Ruta | Hallazgo | Estado de la rama y prueba pendiente |
|---|---|---|
| Home | Usa Contacto `205591564157716284` (slug `pstnZk`). El enlace oficial responde 200 y muestra nombre, correo, consentimiento y privacidad. MailerLite informa doble confirmación habilitada, estado inactivo y cero altas en la revisión inicial. | El enlace directo a la sección abre el formulario. Falta comprobar envío, confirmación y registro final. |
| Cotizador | Formulario `205591565417055407` inactivo, sin contenido, con doble confirmación configurada, grupo general y vista pública HTTP 503. | WhatsApp, correo y copia incluyen servicios, descuento, total, rango y moneda desde el cálculo visible. La suscripción general voluntaria tiene un enlace independiente. |
| Academy | Formulario `205591566453048866` inactivo, sin contenido, con doble confirmación configurada, grupo Academy y vista pública HTTP 503. | Se mantiene el acceso en el dispositivo y se añade enlace a novedades generales. Falta publicar la captación temática Academy. |
| Bitácora | En producción leía el formulario legado `204666721303266364` desde `analytics/config.js`. Ese formulario usa «Web promii.co», carece de contenido y tiene doble confirmación deshabilitada. Su vista pública responde 503. | La rama sustituye el POST antiguo por un enlace a la suscripción general. Falta configurar atribución a Bitácora y preferencia Editorial por separado. |

Home, Cotizador, Academy, Bitácora y privacidad respondieron HTTP 200 en producción. En el formulario oficial se pudo marcar el consentimiento con su etiqueta. El clic en «Suscribirme» abrió reCAPTCHA y no se observó un POST de alta. La búsqueda posterior del correo autorizado no encontró un suscriptor. El envío de las dos vistas previas de bienvenida devolvió `email_not_verified`, por lo que no hubo recepción. La dirección de QA requiere verificación para ese tipo de vista previa.

En Cotizador se probaron los resúmenes de BIM y Growth para USD/COP y ES/EN, con 0 %, 8 % y 12 % de descuento. WhatsApp, correo y copia coincidieron con la moneda, el total y el rango renderizados en ejecución simulada. BIM base 2.150 USD o 8.600.000 COP. Growth base 900 USD o 3.600.000 COP. Los datos del estimado quedan en el canal de consulta elegido. Si se conecta un CRM, conservar el mismo catálogo, identificadores de servicio, importe, código ISO de moneda y SOW. Validar el cálculo en servidor si va a determinar un importe registrado. Mantener cualquier clave de proveedor del lado servidor.

## Preferencias y datos

Selección múltiple con casillas independientes y grupo por interés. La suscripción general tiene consentimiento propio. Las consultas de proyecto se tramitan por el canal elegido y el gate de Academy guarda acceso local.

| Preferencia | Grupo | ID |
|---|---|---|
| Novedades generales | promii-general | 205591555080193749 |
| Arcade | promii-arcade | 205591555994551313 |
| Editorial | promii-editorial | 205591557199365909 |
| Arquitectura/BIM | promii-arquitectura-bim | 205968780204967037 |
| IA aplicada | promii-ia | 205968788836844832 |
| Academy | promii-academy | 205591558311904753 |
| Growth y operaciones | promii-growth | 205968784448554861 |
| Remodelación | promii-remodelacion | 205968796533393049 |
| Lab | promii-lab | 205968792726013525 |

Configurar grupos de interés visibles en el formulario oficial y centro de preferencias. Verificar que al guardar se respetan tanto las altas como las bajas de cada tema y que la baja global detiene todos los envíos. Conservar el grupo legado separado de las audiencias de campaña. Los cinco grupos nuevos se crearon vacíos.

Campos existentes `lang`, `source_page`, `signup_source`, `interests`, `servicio` y `presupuesto`. Registrar `lang` como `es` o `en`, origen según formulario y la fecha de confirmación registrada por MailerLite. Las pertenencias a grupos son la fuente de selección temática. Confirmar que los formularios realmente guardan estos campos antes de segmentar. Servicio, presupuesto y moneda son datos de consulta y quedan asociados al SOW.

## Antes de publicar

1. En el editor de MailerLite terminar formularios Cotizador y Academy, añadir versiones o rutas ES/EN y verificar consentimiento, privacidad, texto de confirmación y configuración de grupos.
2. Probar el alta con el correo autorizado. Verificar estado pendiente, correo recibido, confirmación, cambio a activo, grupo, idioma y origen. Repetir con dos intereses y comprobar baja temática y global.
3. Revisar los [borradores y audiencias](CAMPANAS_PROMII.md) y las [secuencias](MAILERLITE_SECUENCIAS.md). Validar la automatización con la captación real antes de activarla.

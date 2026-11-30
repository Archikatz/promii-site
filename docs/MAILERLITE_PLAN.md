# MailerLite en promii.co

Estado al 30 de noviembre de 2026. Cuenta conectada, grupos y formularios creados. Los formularios nuevos aún requieren diseño y publicación en MailerLite.

| Grupo | ID |
|---|---|
| promii-general | 205591555080193749 |
| promii-arcade | 205591555994551313 |
| promii-editorial | 205591557199365909 |
| promii-academy | 205591558311904753 |

| Formulario | ID | Grupo | Inserción |
|---|---|---|---|
| Promii · Contacto | 205591564157716284 | promii-general | Home, dentro de #contacto y junto al formulario de correo |
| Promii · Cotizador | 205591565417055407 | promii-general | Debajo de las acciones del SOW |
| Promii · Academy | 205591566453048866 | promii-academy | Junto al acceso local del catálogo |

## Configuración y publicación

1. En **Forms → Embedded forms**, abre cada formulario y termina su diseño. Usa Email y Name como campos requeridos. Añade message en Contacto, y servicio y presupuesto en Cotizador. Se crearon los campos de texto lang, source_page, message, servicio y presupuesto. Usa source_page con los valores home, cotizador y academy. Para distinguir el idioma, usa lang con es o en según la versión mostrada.
2. En **Settings**, activa la política de privacidad con https://promii.co/privacy/ y añade una casilla explícita para recibir comunicaciones de Promii. Activa la confirmación de suscripción y adapta su mensaje al idioma.
3. Guarda el diseño. En **Overview → Embed form to your website → JavaScript**, copia el cargador oficial una vez por página y el fragmento específico de cada formulario en su ubicación. Mantén el envío por correo y WhatsApp y el acceso local de Academy disponibles desde sus controles actuales. Verifica que servicio y presupuesto reflejen la selección y moneda del SOW antes de considerar integrada la captura del Cotizador.
4. En **Account settings → Domains**, añade promii.co y copia los registros de verificación, SPF y DKIM que muestra la cuenta. En GoDaddy, conserva el SPF existente e incorpora el include de MailerLite al mismo registro. Agrega el DKIM y la verificación suministrados por MailerLite y comprueba que el dominio figure como autenticado.
5. En **Automations**, configura el disparador por ingreso al grupo y la rama por lang. Prepara la bienvenida inmediata ES/EN y la secuencia de servicios, editorial y Academy. Prueba ambas ramas con destinatarios autorizados antes de activar.
6. En producción, prueba cada origen con una dirección controlada. Comprueba que la validación impida el alta sin consentimiento, que llegue la confirmación y que el suscriptor aparezca en el grupo correcto con sus campos tras confirmar. Repite en móvil.

Guías: [formularios](https://www.mailerlite.com/help/how-to-create-an-embedded-form), [instalación](https://www.mailerlite.com/help/how-to-add-a-form-to-your-website), [autenticación](https://www.mailerlite.com/help/how-to-verify-and-authenticate-your-domain).


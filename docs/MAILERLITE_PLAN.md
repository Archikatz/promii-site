# Plan MailerLite · promii.co

**Estado:** plan listo en repo · **configuración de cuenta = tú desde MailerLite / chat** (no se hace desde Grok).
**Actualizado:** 2026-12-03  
**Owner:** Brian Zuleta  
**Código ya preparado:** `assets/promii-forms.js` + subscribe en `bitacora/bitacora-app.js`

---

## 0. Qué NO hace el agente

- No crea la cuenta ni pega API keys privadas.
- No autentica el dominio en DNS por ti.
- No activa campañas reales.

**Qué sí está listo en el sitio:** validación de email, honeypot en bitácora, endpoint JSONP de MailerLite, slots de IDs vacíos en `promii-forms.js`.

Cuando tengas **Account ID** + **Form ID(s)**, solo rellenas el archivo y haces deploy. Eso es el “go live”.

---

## 1. Objetivo de negocio

| Embudo | Página | Acción |
|--------|--------|--------|
| Newsletter / bitácora | `/bitacora/` | Alta email → grupo general |
| Contacto / CV | `/#contacto` | Mailto + opcional mirror a ML |
| Cotizador SOW | `/cotizador/` | WA/email SOW; opcional lead ML |
| Editorial | `/editorial/`, tu-libro | Interés libros / co-autoría |
| Academy | `/academy/` | Lista campus / lanzamientos |
| Arcade | `/games/` | (fase 2) updates de protocolos |

Principios: double opt-in, sin teléfono obligatorio, link a `/privacy/`, campos mínimos.

---

## 2. Grupos (ya documentados en cuenta)

| Grupo | ID (referencia) | Uso |
|-------|-----------------|-----|
| promii-general | `205591555080193749` | Newsletter + contacto + cotizador |
| promii-arcade | `205591555994551313` | Arcade / community |
| promii-editorial | `205591557199365909` | Libros · Fractalia · toons |
| promii-academy | `205591558311904753` | Campus / cursos |

> Si recreas grupos, actualiza esta tabla. Los IDs de **formulario** son distintos de los de grupo.

### Campos custom recomendados

| Campo | Tipo | Valores |
|-------|------|--------|
| `name` | text | nombre |
| `lang` | text | `es` \| `en` |
| `source_page` | text | `bitacora`, `home`, `cotizador`, `academy`, `editorial`, `footer` |
| `signup_source` | text | igual (bitácora ya lo envía) |
| `interests` | text | `newsletter`, `editorial`, `services`, … |
| `message` | text | contacto |
| `servicio` / `presupuesto` | text | cotizador (fase 2) |

---

## 3. Formularios a tener en MailerLite

| Formulario UI | Form ID (si ya existe) | Grupo | Dónde se usa en web |
|---------------|------------------------|-------|---------------------|
| Promii · Newsletter / Bitácora | *(pegar)* | general | `/bitacora/` → `PROMII_FORMS.mailerlite.form` |
| Promii · Contacto | `205591564157716284` | general | opcional embed bajo `#contacto` |
| Promii · Cotizador | `205591565417055407` | general | opcional bajo SOW |
| Promii · Academy | `205591566453048866` | academy | opcional junto al gate |
| Promii · Editorial | *(crear si falta)* | editorial | editorial / tu-libro |

**Account ID:** aparece en la URL del embed / JSONP  
`https://assets.mailerlite.com/jsonp/{ACCOUNT}/forms/{FORM}/subscribe`

Ese `ACCOUNT` es el valor de `mailerlite.account` en `promii-forms.js`.

---

## 4. Cableado en el repo (cuando tengas IDs)

### 4.1 Editar un solo archivo

`assets/promii-forms.js`:

```js
window.PROMII_FORMS = {
  mailerlite: {
    account: 'TU_ACCOUNT_ID',   // numérico, sin espacios
    form: 'TU_FORM_ID_NEWSLETTER' // bitácora usa este por defecto
  }
};
window.PROMII_MAILERLITE = {
  account: 'TU_ACCOUNT_ID',
  forms: {
    newsletter: '…',
    editorial: '…',
    services: '…',
    footer: '…',
    academy: '…',
    cotizador: '…'
  }
};
```

No subas API keys privadas. Solo IDs públicos de formularios embebidos.

### 4.2 Bitácora (ya implementado)

`bitacora/bitacora-app.js` hace `POST` JSONP a:

`https://assets.mailerlite.com/jsonp/{account}/forms/{form}/subscribe`

con `fields[email]`, `fields[signup_source]`, `fields[interests]=newsletter`.

Si `account` o `form` están vacíos → el subscribe falla con mensaje de error en UI (esperado hasta que completes IDs).

### 4.3 Embeds oficiales (alternativa / refuerzo)

Para Contacto, Cotizador, Academy puedes usar el snippet JavaScript de MailerLite (**Forms → Embed → JavaScript**) además del flujo mailto/WA. No reemplazar el cotizador ni el gate de Academy: son leads paralelos.

Checklist embed:

1. Un loader por página.
2. Un div `ml-embedded` con el form id correcto.
3. Privacy URL: `https://promii.co/privacy/`.
4. Checkbox de consentimiento activado.
5. Double opt-in ON.

---

## 5. DNS y dominio (hazlo en GoDaddy / DNS)

1. MailerLite → **Account settings → Domains** → añadir `promii.co`.
2. SPF: **un solo** registro TXT; fusionar includes (no crear dos SPF).
3. Añadir DKIM y verificación exactamente como los muestra ML.
4. Esperar propagación y ver estado “Authenticated”.
5. From name sugerido: `Brian Zuleta · Promii` / `hi@promii.co` (o dominio autenticado).

---

## 6. Automations (fase 1 mínima)

| Trigger | Rama | Contenido |
|---------|------|-----------|
| Joins `promii-general` + confirmed | `lang=es` | Bienvenida ES + 1 link a bitácora + cotizador |
| Idem | `lang=en` | Welcome EN |
| Joins `promii-editorial` | — | Update Fractalia / tu-libro |
| Joins `promii-academy` | — | Próximo módulo / lista de espera |

Probar con tu propio email antes de activar.

---

## 7. QA de producción (tú)

1. Rellenar `promii-forms.js` y push a `main`.
2. Hard-refresh `/bitacora/` → suscribir email de prueba.
3. Confirmar correo de double opt-in.
4. Ver suscriptor en el grupo correcto + campos `signup_source` / `lang`.
5. Repetir en móvil.
6. Verificar que sin consentimiento no hay alta.

---

## 8. Orden de trabajo recomendado (solo tú)

1. Confirmar Account ID en MailerLite.  
2. Publicar form **Newsletter/Bitácora** (diseño mínimo).  
3. Pegar `account` + `form` en `promii-forms.js`.  
4. Probar bitácora.  
5. Autenticar dominio DNS.  
6. Bienvenida automation ES/EN.  
7. (Opcional) embeds Contacto / Cotizador / Academy / Editorial.  

---

## 9. Referencias

- Código: `assets/promii-forms.js`, `bitacora/bitacora-app.js`
- Privacidad: https://promii.co/privacy/
- Guías ML: [embedded forms](https://www.mailerlite.com/help/how-to-create-an-embedded-form) · [add to website](https://www.mailerlite.com/help/how-to-add-a-form-to-your-website) · [domain auth](https://www.mailerlite.com/help/how-to-verify-and-authenticate-your-domain)
- Visión amplia: `docs/MAILERLITE.md`

**Última decisión de producto:** Grok no configura la cuenta; el plan y el código viven en el repo para que el go-live sea un pegado de IDs + DNS.

## Avance del 3 de diciembre

El diseño inicial de Contacto se guardó y se verificó desde el conector. Incluye nombre obligatorio, correo, casilla de consentimiento, enlace a privacidad y protección reCAPTCHA. Su slug público para el snippet oficial es `pstnZk`. MailerLite mantiene el formulario inactivo y exige autenticar y verificar el dominio del remitente para habilitarlo. Quedan pendientes el idioma EN, los campos de atribución y mensaje, y la prueba de alta real desde producción.

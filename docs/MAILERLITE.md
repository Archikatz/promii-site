# MailerLite · PROMII

**Configuración de cuenta = owner (Brian), no el agente.**  
**Plan operativo actualizado:** → [`MAILERLITE_PLAN.md`](./MAILERLITE_PLAN.md)

---

## Resumen ejecutivo

| Pieza | Estado |
|-------|--------|
| Plan de grupos, forms, DNS, automations | Listo en `MAILERLITE_PLAN.md` |
| `assets/promii-forms.js` | Plantilla con slots vacíos (sin secrets) |
| Subscribe bitácora | Código listo; falla en UI hasta pegar Account + Form ID |
| Validación email en sitio | Activa (home, cotizador, tu-libro, academy, bitácora) |
| Embeds Contacto / Cotizador / Academy | IDs de form referenciados en el plan; diseño/publicación en ML |
| DNS SPF/DKIM | Pendiente en GoDaddy cuando actives dominio en ML |

## Go-live en 3 pasos

1. En MailerLite: publicar form newsletter + copiar **Account ID** y **Form ID**.  
2. Editar `assets/promii-forms.js` y pushear a `main`.  
3. Probar `/bitacora/` con email real + double opt-in.

Detalle completo, tablas de IDs y checklist QA: **`docs/MAILERLITE_PLAN.md`**.

## Privacidad

Toda captura debe enlazar a https://promii.co/privacy/ y preferir double opt-in.

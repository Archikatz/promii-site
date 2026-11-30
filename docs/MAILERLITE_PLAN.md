# MailerLite — plan de integración (promii.co)

Estado: **documentado, no conectado en Grok** (sin connector nativo). Configurar desde Claude/ChatGPT o panel MailerLite.

## Objetivo
- Captura de leads en home (#contacto), cotizador, arcade (feedback), editorial (CTA), academy (sign-up).
- Bienvenida automática al suscribirse.
- Campañas: novedades editorial, arcade, servicios, academy.

## Pasos recomendados
1. Cuenta MailerLite → Groups: `promii-general`, `promii-arcade`, `promii-editorial`, `promii-academy`.
2. Forms embed o API:
   - Home contact: group `promii-general`
   - Cotizador: group + custom fields (servicio, presupuesto)
   - Arcade feedback: group `promii-arcade` + rating
3. Automation:
   - Welcome email (ES/EN) con link a / y /arcade/
   - Sequence 3 emails: servicios → editorial → academy
4. DNS: SPF/DKIM en Godaddy para el dominio de envío (hi@promii.co o news@promii.co).
5. Privacy: enlace a /privacy/ en todo form; checkbox consentimiento.

## Campos mínimos
- email (required)
- name (required)
- lang (es|en)
- source (home|cotizador|arcade|editorial|academy)

## No hacer desde este repo hasta conectar API key
- No hardcodear API keys en GitHub público.
- Usar env vars en Vercel/hosting o embed oficial MailerLite.

Actualizado: 2026-11-30

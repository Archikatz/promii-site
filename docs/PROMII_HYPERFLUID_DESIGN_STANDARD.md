# PROMII · Liquid Glass & Hyperfluid — Source of Truth (v4.2)

> **Documento vivo.** Cada iteración visual de la gota / cristal / scroll debe **actualizar este archivo** y, en el mismo PR, `assets/promii-hyperfluid-config.js`.
> Objetivo: no volver a re-describir el nivel de detalle en cada chat. Este doc + config + Stage Admin son la misma verdad.

| Campo | Valor |
|---|---|
| Repo | `Archikatz/promii-site` · promii.co |
| Última sync | 2026-12-03 |
| Engine | `assets/promii-hyperfluid-engine.js` **v4.5** (Home y Command Deck: `?v=stage1`) |
| Config | `assets/promii-hyperfluid-config.js` |
| Loader | `assets/promii-load.js` |
| Admin | Shift+A · `?admin=1` · preview local `promii_hf_stage_preview_v1` |
| Scroll | **Nativo** (Lenis OFF). Inercia de la gota se estima desde `scrollY` |

---

## 1. Intención estética (qué debe verse)

### 1.1 Gota principal (act `droplet`)

| Debe | No debe |
|---|---|
| **Transparente** — se lee el fondo a través del centro | Bola sólida menta / coral / plástico |
| **Cristal líquido** — Fresnel + refracción RGB (aberración cromática) | Solo `backdrop-filter` plano sin óptica |
| **Magnificada** — presencia generosa, no un punto pequeño | Opaca 0.85–1.0 de alpha |
| **Viaja por la pantalla** con el scroll (sentido **contrario** al gesto) | Fija solo en el centro rotando |
| **Inercia** — sigue un poco al soltar el trackpad | Parada dura al soltar |
| Highlight especular blanco + rim sutil (no tinte mint fuerte) | Relleno verde plano |

**Alpha del fragment shader (aceptación):** centro ~0.12–0.22 · borde Fresnel ~0.50–0.65.
Si se ve “bola de billar”, el alpha o el `coreTint` están mal.

### 1.2 Satélites

Orbitan la gota principal. **Mismo material liquid glass** (no `MeshPhysicalMaterial` coral sólido).
Histórico: el satélite naranja/coral era `0xe0533c` opaco → **prohibido** salvo acto narrativo explícito.

### 1.3 Scroll de página

- **Nativo del sistema** (`useLenis: false`). Lenis se retiró porque introducía lag de ~1s en trackpad.
- La gota lee `scrollProgress` + `scrollVelocity` (px/s estimado) para posición y roll.

### 1.4 Atmósferas

| Clave | Comportamiento |
|---|---|
| `ARCHITECTURAL_LIGHT` | Día claro; vault intermedio puede oscurecer |
| `OBSIDIAN_LUXURY` | Fondo oscuro continuo |
| `AUTO_ADAPTIVE` | Sigue `prefers-color-scheme` |

### 1.5 Actos scrollytelling (home flagship)

Progreso `p ∈ [0,1]`:

| p | Act | Accent default |
|---|---|---|
| 0–0.18 | droplet | `#0F9D84` |
| 0.18–0.38 | bim-slabs | teal |
| 0.38–0.58 | trinity-nodes | `#2563EB` |
| 0.58–0.78 | obsidian-vault | `#E8B23A` |
| 0.78–0.92 | globe | teal |
| ≥0.92 | finale | teal |

---

## 2. Parámetros canónicos (config de producción)

Fuente: `assets/promii-hyperfluid-config.js`

```js
window.PROMII_STAGE_CONFIG = {
  defaultAtmosphere: 'AUTO_ADAPTIVE',
  accentPrimary: '#0F9D84',
  accentNeon: '#22E0C8',
  accentGrowth: '#2563EB',
  accentPress: '#C88A1E',
  accentMoments: '#E0533C',
  accentLab: '#0891B2',
  ior: 1.38,
  liquidDistortion: 0.22,
  chromaticDispersion: 0.48,
  magnify: 0.9,
  scrollVelocitySkew: 0,
  lenisLerp: 1,
  magneticStrength: 0.22,
  audioEnabledDefault: false,
  audioVolume: 0.14,
  useLenis: false
};
```

**Regla:** cualquier ajuste “definitivo” del Stage Admin se **exporta** a este archivo.
`localStorage` es solo preview temporal; no es producción.

---

## 3. Stage Admin ↔ config ↔ engine (sincronización)

| Control Admin | Clave config | Uniform / efecto en engine |
|---|---|---|
| IOR | `ior` | `uIor` — más alto = más reflejo |
| Liquid Distortion | `liquidDistortion` | `uDistortion` — olas en superficie |
| Chromatic Dispersion | `chromaticDispersion` | `uDispersion` — franjas RGB |
| Magnificación | `magnify` | `uMagnify` — intensidad del efecto lupa |

### Flujo de verdad

```
[Este doc]  ↔→  promii-hyperfluid-config.js  ↔→  engine DEFAULT_CFG
                      ↑
              Stage Admin export JSON
                      ↑
              localStorage override (preview only)
```

1. Abrir Stage desde Home o Command Deck con el botón **STAGE**, **Shift+A** o `?admin=1`.
2. Ajustar el preview local y **descargar JSON**. Para publicar los valores aprobados, actualizar el objeto en `promii-hyperfluid-config.js`.
3. Actualizar la tabla de §2 en **este doc**.
4. Commit: `docs/…` + `config.js` (+ engine si cambió shader).

Stage sigue disponible con movimiento reducido o WebGL desactivado para editar y exportar sin vista previa. **Restablecer** borra el ajuste local. En Home, el tema visual sigue al selector del sitio y no se modifica desde Stage. El editor local no publica datos ni usa el panel privado `/admin/`.

### Loader

- Home: `promii-load.js` `data-mode="full"` → Three + GSAP + ST + config + **engine local** `?v=glassN`.
- Verticales: `data-mode="ambient"` → Three + config + engine, sin Admin pesado.
- Fallback CDN pin debe apuntar al **mismo commit** del engine bueno.

---

## 4. Anti-patrones (no repetir)

| Anti-patrón | Por qué duele | Correcto |
|---|---|---|
| Alpha fragment ≥ 0.84 | Bola sólida mint | Alpha mix ~0.16–0.55 |
| `MeshPhysicalMaterial` coral en satélites | Esfera naranja opaca | Mismo `liquidMat` shader |
| Lenis con lerp bajo en trackpad | Lag >1s | Scroll nativo + velocity estimate |
| Reescribir HTML completo por un favicon | Contenido perdido | Parches quirúrgicos |
| Confiar solo en CDN jsDelivr pin viejo | Engine stub / shader antiguo | Local `ENGINE_LOCAL` + pin fresco |
| Overrides localStorage en prod | Config “fantasma” | Clear en boot o documentar |

---

## 5. Criterios de aceptación (QA visual)

Tras hard refresh / ventana privada en `/`:

1. [ ] Gota **no** es sólido mint ni coral.
2. [ ] Centro permite leer tipografía/UI detrás.
3. [ ] Aberración cromática visible en el borde al mover el pointer.
4. [ ] Al scroll, la gota se **desplaza** (no solo rota) en sentido contrario al gesto.
5. [ ] Al soltar, hay **roll residual** breve (inercia).
6. [ ] Scroll de la página es inmediato (sin lag Lenis).
7. [ ] Satélites = cristal, no bolas de color plano.
8. [ ] `Shift+A` abre admin; export actualiza el mismo set de claves de §2.

---

## 6. Protocolo de iteración (chats / agentes / ChatGPT)

Cuando se pida “mejorar liquid glass / gota / WebGL”:

1. Leer **este archivo** y `promii-hyperfluid-config.js` (no reinventar).
2. Cambios de look → shader/uniforms en `engine` **o** solo config si basta.
3. Bumpear `?v=glassN` en `promii-load.js` y pin CDN al commit nuevo.
4. Actualizar §1–§2 y fecha “Última sync”.
5. Si el cambio es definitivo, limpiar o documentar `localStorage` override.
6. No reintroducir Lenis sin medición de lag en trackpad.

Pendientes de infra (credenciales / WebP / pushes grandes): ver `docs/PENDIENTES_CHATGPT.md`.

---

## 7. Archivos tocados por este sistema

```
assets/promii-hyperfluid-config.js   ← valores de producción
assets/promii-hyperfluid-engine.js   ← shaders + motion + acts
assets/promii-load.js                ← carga diferida + cache bust
assets/home-ui-fix.js|css           ← UI drop CSS (nav), no confundir con WebGL
index.html                           ← canvas #promii-webgl-canvas, data-mode=full
docs/PROMII_HYPERFLUID_DESIGN_STANDARD.md  ← ESTE DOC (SoT)
docs/knowledge_tec01_hyperfluid_webgl.md   ← case study / academy (derivado)
```

**Nota:** el FAB CSS `.pm-drop-core` (menú gota UI) es **otro** elemento. El WebGL es `#promii-webgl-canvas`. No mezclar fixes.

---

## 8. Changelog breve

| Fecha | Cambio |
|---|---|
| 2026-12-03 | v4.2 — alpha transparente, satélites crystal, Lenis off, velocity nativo, SoT ampliado |
| 2026-12-03 | v4.1 — first transparent frag + opposite-scroll inertia |
| (prev) | v4.0 — diseño base + admin + 6 actos |

---

*Promii Ecosystem · Studio Brian Zuleta · Mantener este doc sincronizado con cada merge visual del hyperfluid.*

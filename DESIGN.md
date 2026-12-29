# Sistema de diseño — El Chakero

Periódico digital de San Basilio de Palenque. Identidad seria, cálida y caribeña, sin folclorismo decorativo. **Mobile first** (audiencia desde WhatsApp y conexiones lentas).

## Archivos

| Archivo | Rol |
|---------|-----|
| `app/diseno/tokens.css` | Tokens: paleta, semántica, tipo, espaciado, radios, sombras, breakpoints |
| `app/globals.css` | Componentes y layout (importa tokens) |
| `app/sistema/` | Galería en vivo (noindex, solo equipo) |

## Color

- **Fondo / texto:** `--color-papel` + `--color-pechiche` (AA).
- **Secundario:** `--color-humo`.
- **Enlaces:** `--color-arroyo`.
- **Acento / foco:** `--color-pregon` (outline 3px en `:focus-visible`).
- **Secciones:** comunidad (pechiche/pregón), educación (arroyo), cultura (tierra), territorio (sabana), gente (pregón sobre pechiche). Ver `lib/diseno/secciones.ts`.

## Tipografía

- **Titulares:** Big Shoulders Variable (`--font-display`), peso 800, opsz alto en h1.
- **Cuerpo:** Atkinson Hyperlegible Next (`--font-cuerpo`), 17px base, `--leading-lectura` 1.65 en lectura larga.
- Fuentes locales en `public/fonts/` vía `@fontsource-variable` (sin Google Fonts en runtime).

## Espaciado y layout

- Escala `--s-1` … `--s-24`; ancho máximo `--ancho` (1120px); columna de lectura `--medida` (66ch).
- Objetivo táctil `--toque-min`: 44px (cabecera, pie, menú, botones).

## Breakpoints

- **≤ 819px:** celular (nav en drawer, rejillas a una columna).
- **≥ 820px:** `--bp-tablet` — escritorio compacto.
- **≥ 1120px:** contenido centrado en `--ancho`.

## Componentes base

- **Tarjeta:** `estandar` | `destacada` | `compacta` | `lista` (`components/Tarjeta.tsx`).
- **Etiqueta de sección:** `EtiquetaSeccion`.
- **Botones:** `.boton`, `.boton-secundario`, `.boton-oscuro`.
- **Enlaces:** color arroyo; `.enlace-texto` en prosa.
- **Cita:** `Cita` / `.cita`.
- **Figura:** `Figura` con `alt` obligatorio.
- **Audio:** `ReproductorPregon` / `.audio-pregon` (pregón); `.audio` (bloque oscuro).
- **Avisos:** `Aviso`, `.vacio`, `.error`.
- **Cabecera / pie:** `Cabecera`, `Pie` en `SitioShell`.

### Cabecera y menú móvil

- **Escritorio:** logo + lema, nav horizontal (`.nav-escritorio` únicamente — nunca estilos de `.cabecera nav` genéricos que afecten el drawer).
- **Mobile (≤820px):** una sola fila (`grid-template-areas: "marca menu"`), logo a la izquierda (`--t-28`) y botón en `grid-area: menu` (no `nav`, que lo mandaba a fila implícita); lema y fecha ocultas.
- **Sticky:** `.cabecera-envoltorio` (`position: sticky; top: 0`) para no tapar lectura con barra delgada (~56px).
- **Drawer:** portal en `document.body` (`.menu-movil-capas`), overlay, panel `92vw` / `100dvh` + safe-area, lista vertical (`.menu-movil-lista` + `.menu-movil-enlace`), bloqueo de scroll en `html.menu-movil-bloqueado`, Escape, foco atrapado, cierre devuelve foco al botón.
- **Enlaces móvil:** orden en `lib/diseno/navegacion.ts`; pie con WhatsApp y boletín/envía noticia.

## Portada

Jerarquía: pregón (único h1) → nota **destacada** + hasta dos **compactas** → lista del resto → recorrido por secciones → Kombilesa + agenda → participación → llamado WhatsApp.

## Accesibilidad

- HTML semántico (`main`, `article`, `time`, `figure`).
- Un solo `h1` en portada (titular del pregón).
- Estados hover/focus/active en tarjetas y botones; respeto a `prefers-reduced-motion`.
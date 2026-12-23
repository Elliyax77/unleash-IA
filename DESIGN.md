# DESIGN — Unleash AI

## Dirección visual
Editorial suizo de estudio digital sobre un **escenario lumínico vivo en WebGL (`BackdropShader.jsx`)**: ondas volumétricas de seda carmesí (`#520005` → `#d10004` → crestas escarlata `#ff2917`) que reaccionan con inercia al puntero y al desplazamiento, iluminando a su paso una retícula arquitectónica de precisión sobre fondo obsidiana (`#050506`). Ninguna sección usa muros de color sólido plano: los bloques flotan sobre velos ahumados traslúcidos, vitrinas de navegador con contraluz carmesí y pases de reserva con profundidad radial.

El isotipo de tres barras horizontales (la **E** de `UNLEASH`) funciona como elemento estructural vivo: aparece integrado a escala monumental en el titular del Hero, separa la cinta en movimiento y se transforma en el botón de menú móvil.

## Tipografía
- **Familia principal (`--font`):** `Archivo` (variable en peso `100..900` y ancho `62..125%`).
  - **Display (`.display`):** `font-stretch: 125%`, `font-weight: 800`, `letter-spacing: -0.035em`, `line-height: 0.9`–`0.94`, tope máximo `6rem`.
  - **Subtítulos y filas editoriales:** `font-stretch: 108%`–`115%`, `font-weight: 800`, `letter-spacing: -0.025em`.
  - **Cuerpo:** ancho normal (`100%`), `1.0625rem` (`17px`), `line-height: 1.6`, medida controlada (`34ch`–`52ch` en bloques editoriales, máx. `68ch` en textos legales).
- **Familia de datos (`--font-mono`):** `JetBrains Mono` con `font-variant-numeric: tabular-nums` exclusivamente para precios, teléfonos, fechas cortas, índices de módulos (`01`–`06`) y contador regresivo.

## Paleta y Tokens (`src/index.css`)
| Token | Valor | Rol |
|---|---|---|
| `--ink` | `#050505` | Superficie oscura principal y tinta sobre papel |
| `--ink-2` | `#0e0e0e` | Superficie secundaria (paneles, modales, contador) |
| `--ink-3` | `#161616` | Marco de previsualización móvil e ítems internos |
| `--paper` | `#f0f0f0` | Texto principal sobre negro y fondo de secciones claras (`Trabajo`, `Programa`) |
| `--muted` | `#a0a0a0` | Texto secundario sobre negro (contraste > 7.5:1) |
| `--muted-paper` | `#4d4d4d` | Texto secundario sobre papel (contraste > 7.2:1) |
| `--red` | `#c90000` | Rojo institucional Unleash (botones, cinta, pases de reserva) |
| `--red-deep` | `#9e0000` | Rojo profundo (barra central del isotipo y acentos sobre papel) |
| `--red-hot` | `#ff1a1a` | Estado hover de botones e indicadores puntuales sobre negro |
| `--line` | `rgba(240, 240, 240, 0.14)` | Filetes arquitectónicos sobre negro |
| `--line-strong` | `rgba(240, 240, 240, 0.32)` | Contornos interactivos sobre negro |
| `--line-ink` | `rgba(5, 5, 5, 0.16)` | Filetes arquitectónicos sobre papel |

> **Regla de contraste en superficies rojas (`--red`):** El texto principal usa `#ffffff` y el texto secundario se tinta en cálido (`#ffe6e6` / `#ffd9d9`), nunca gris neutro.

## Ritmo, Geometría y Elevación
- **Contenedor (`.wrap`):** `max-width: 1320px`, margen lateral fluido `--gutter: clamp(1.25rem, 4vw, 3rem)`.
- **Separación vertical (`--section`):** `clamp(5.5rem, 12vw, 10rem)`.
- **Radios:** `--radius: 14px` para contenedores y vitrinas, `10px` para el pase editorial de inscripción (`.mc-pass` / `.mci-pass` con filete superior carmesí de `2px`), y `6px` arquitectónico para todos los botones (`.btn`, cero píldoras infladas `999px`).
- **Elevación única:** Cada elemento declara su separación por borde (`1px solid var(--line)`) **o** por sombra con desplazamiento vertical suave (en capturas sobre papel), nunca ambos a la vez ni halos de color sin desplazamiento.

## Movimiento e Interacción
- **Curva maestra (`--ease-out`):** `cubic-bezier(0.23, 1, 0.32, 1)` (curva de respuesta rápida estilo Emil Kowalski, con transiciones de UI por debajo de `250ms`).
- **Momento de autor (Hero):** Entrada en máscara línea por línea (`y: 108% -> 0%`) acompañada del despliegue horizontal escalonado de las tres barras rojas (`scaleX: 0 -> 1`).
- **Microinteracciones funcionales:**
  - Botones primarios (`.btn`): fondo papel `#f4f4f6` con tinta `#050507` para contraste máximo sobre el fondo oscuro/carmesí; en `:hover` despliegan una cortina carmesí (`scaleY(0 -> 1)` en `240ms`) invirtiendo el texto a `#ffffff`, y en `:active` responden con `scale(0.97)` en `140ms`.
  - Filas de `Servicios`: cortina roja (`scaleY`) que nace desde la base al pasar el cursor, desplazando el título con suavidad.
  - Menú móvil: apertura a pantalla completa con `clip-path` y transformación de las 3 barras del isotipo en `X`.
- **Accesibilidad:** Respeto completo a `prefers-reduced-motion: reduce`, foco de teclado visible (`2px solid var(--red-hot)`), áreas táctiles mínimas de `48px`–`60px` y bloqueo horizontal estricto (`overflow-x: clip`) en móviles.

# PPT · presentaciones para exponer

Colección de presentaciones HTML de Rogelio. El sitio público es `https://deusvult.pages.dev/` (landing Deus Vult con menú de tarjetas y música compartida). Cada entrega tiene un número permanente y una dirección fácil de escribir:

| Nº | Presentación | Fecha | Enlace |
| --- | --- | --- | --- |
| 00 | Corazón inquieto | Remaster 2026-09-24 | `https://deusvult.pages.dev/00/` |
| 01 | Dinero, ego y verdad | 2026-09-15 | `https://deusvult.pages.dev/01/` |
| 02 | Confiar sin controlar | 2026-09-23 | se publica como motion B2 |
| 02 · motion A | Confiar sin controlar · Claroscuro cinematográfico | 2026-09-25 | solo en el repo (no publicada) |
| 02 · motion B | Confiar sin controlar · Libro de horas visionario | 2026-09-25 | solo en el repo (no publicada) |
| 02 · motion B2 | Confiar sin controlar · Libro de horas, secuencias autoplay | 2026-09-27 | `https://deusvult.pages.dev/02/motion-b2/` |
| 03 | Discernir (motion, 22 escenas) | 2026-09-30 | `https://deusvult.pages.dev/03/` |
| 04 | Da lo que mandas: Agustín y Pelagio (motion, 17 escenas) | 2026-10-07 | **oculta hasta nueva orden** (ver nota abajo) |

**La 04 está oculta del sitio público hasta nueva orden de Rogelio** (se presenta la semana siguiente). Sus fuentes siguen completas en `04/`; sólo se quitó de `deploy.sh` y del menú. Para volver a publicarla: en `deploy.sh` agregar `04` al `rsync` y `cover04` al `cp` (`cover0{1,2,3,4}`), restaurar su tarjeta en `index.html` (la del commit `25faa9f`, con `--i` recorridos), poner aquí su enlace `https://deusvult.pages.dev/04/` y correr `./deploy.sh`.

## Estructura

```text
index.html           Índice público
ESTANDAR.md          Reglas editoriales, visuales y de publicación
AGENTS.md            Instrucciones breves para futuras sesiones de Codex
01/
  BRIEF.md           Decisiones editoriales extraídas del chat
  index.html         Presentación de 21 láminas
  mobile.css         Composición legible en celular y tablet
  GUION.md           Texto para exponer, lámina por lámina
  ARTE.md            Dirección visual, imágenes y referencias
  assets/             Ocho imágenes horizontales originales
00/                 Remaster de «Corazón inquieto»: 30 láminas, arte nuevo y guion público abreviado
02/                 Presentación «Confiar sin controlar», con la misma estructura
03/                 Discernir: secuencias en motion (22 escenas) con sprites pintados
music/              Reproductor compartido (player.js) y las 4 pistas
04/                 Da lo que mandas: Agustín y Pelagio, 17 escenas en motion con tres clips del reel
```

## Cómo pedir la siguiente

Pega el chat completo de contexto y di: «Haz la siguiente presentación siguiendo `ESTANDAR.md`». El chat sirve como insumo; en el repo público quedará el `BRIEF.md` de la nueva entrega con las ideas y decisiones necesarias para reproducir la presentación, sin publicar por defecto la conversación íntegra. El número siguiente se toma del último directorio publicado. El título y la fecha aparecen en este índice, de modo que el enlace sigue siendo corto.

## Para presentar

Abre `/00/`, `/01/` o `/02/`. En Mac o TV, usa `→` y `←` para avanzar o retroceder y `F` para pantalla completa. En celular y tablet vertical, cada lámina se lee en formato vertical: desliza para leerla completa y usa los botones inferiores para cambiar de lámina. `N` muestra notas o texto de referencia en teclado; en pantalla de presentación sólo queda visible una línea de progreso discreta. Los guiones o mapas públicos están en `NN/GUION.md`. Cada presentación funciona como sitio estático: no necesita cuenta, servidor de aplicación ni dependencias al abrirla en GitHub Pages.

La entrega `00` es una excepción de archivo: conserva el arco narrativo y las 30 láminas del PowerPoint original, pero renueva todas sus escenas con pinturas originales generadas con GPT Image y texto HTML legible en pantalla. Su guion personal extenso permanece fuera de este repositorio público.

## Publicación

Sitio: https://deusvult.pages.dev/ (Cloudflare Pages). `./deploy.sh` publica (agregar ahí la carpeta de cada entrega nueva); `praulio.github.io/ppt` redirige al sitio nuevo desde la rama `gh-redirect`. Antes de publicar, la comprobación de `ESTANDAR.md` §7, incluida la prueba de iPhone en WebKit.

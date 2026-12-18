# Estándar de presentación · PPT

Vigente desde la 03 (*Discernir*, 2026-10-01). **Toda presentación nueva se hace como la 03**: secuencias en motion, mismo estilo, misma UI, mismo motor. Las 00–02 conservan su formato de láminas estáticas como archivo; no son modelo para entregas nuevas. La referencia viva es `03/` (código, `BRIEF.md`, `ARTE.md`, `GUION.md`).

## 1. Del chat al relato

El insumo es el chat completo que Rogelio preparó aparte. Separar hechos, citas, opiniones, preguntas y decisiones aprobadas. Registrar en `NN/BRIEF.md` lo necesario para reproducir la presentación: propósito, tesis, enfoque narrativo, **límites de precisión** (lo que no se puede afirmar, lo que es síntesis nuestra, lo hipotético) y una tabla de fuentes verificadas con fecha. El repo es público: no subir la transcripción íntegra ni datos privados.

Una pregunta central que el público recuerde al salir. No inventar citas, hechos ni referencias; enlazar fuentes directas. Lo que sea interpretación del presentador va rotulado como síntesis. Respeto a Jesús, a los santos y a los personajes históricos.

El guion (`GUION.md`) dice por escena qué se ve, qué conviene decir y la transición. Las indicaciones de conducción («abrir conversación») nunca van en pantalla.

## 2. Formato: escenas en motion

- **~20–22 escenas**, cada una una secuencia autónoma de 30–75 s (a 1×) que se reproduce sola y queda fija al final. Sin audio propio (la música es la compartida del sitio, §5).
- La pantalla es el apuntador de Rogelio para improvisar: **pistas cortas, no párrafos**. El texto aparece con pausas, puede borrarse o transformarse.
- Escenario fijo **1920×1080** (`#stage`) que escala a cualquier pantalla. Diseñar para una TV de 42″: títulos 70–200 px, texto principal 34–44 px, etiquetas ≥24 px. Si no cabe, se recorta texto, no la tipografía.
- **Tempo por defecto 2×** (`+`/`−` de 0,5× a 3×).

### Mecánica de clic (no cambiar)

- **Regla obligatoria (Rogelio, 7 oct 2026): la única animación automática es la que LLENA la pantalla** (aparece contenido nuevo sin quitar nada). Todo paso que **quite** información o **reemplace** lo anterior (`data-tx`, cambio de pantalla) se detiene y espera el clic (→ / `DECK.next`); nunca avanza solo, ni a tempo normal. En el motor desde la 04, cada `data-stops` es una espera real: la escena se detiene ahí aunque nadie haya hecho clic (antes sólo se detenía al acelerar). Cada `data-tx` necesita una parada antes, después de que la pantalla terminó de llenarse.
- Un clic con la escena terminada pasa a la siguiente.
- Un clic mientras se anima **acelera hasta el final de la PANTALLA en curso y se queda ahí**; el siguiente clic reanuda; otro clic durante el avance salta a la parada.
- Una *pantalla* es todo lo que aparece junto antes de que otro contenido lo reemplace (`data-tx`) o cambie la escena. Se marca con `data-stops="seg,…"` en la `<section class="scene">`: **solo** un punto justo antes de cada reemplazo. Si todo se acumula sin reemplazarse, la escena no lleva `data-stops`. Nunca una parada por frase, chip o tarjeta.
- Un texto que reemplaza a otro en el mismo lugar sale (`data-tx`) **antes** de que entre el siguiente (`data-t`); nunca se encima. Revisar cada parada con captura: una parada congela cualquier traslape.
- Atributos del motor (ver cabecera de `03/js/deck.js`): `data-dur`, `data-stops`, `data-ph` (fases), `data-hold` (giro que espera clic), `data-k` (estira la escena), y en elementos `data-t` / `data-tx`. El estado es función pura del tiempo: `#escena@seg` reconstruye cualquier momento.
- Controles de teclado: → / clic siguiente · ← anterior · Espacio pausa · `.` final · `+`/`−` tempo · N notas · F pantalla completa · B negro.
- **Arrancar copiando `04/`** (`index.html`, `css/`, `js/deck.js`, `js/notes.js`; `js/clips.js` si hay video) y reemplazar contenido; no reescribir el motor. El motor de la 04 es el de la 03 más la espera en cada parada.

## 3. Arte: libro de horas visionario

Dirección elegida por Rogelio y congelada: pintura simbólica en temple, acuarela y pan de oro sobre vitela; paleta **lapislázuli, bermellón, esmeralda, oro y marfil**; luminosa, no claroscuro realista. Referencias de lenguaje: Blake, Redon, Hilma af Klint, iconos bizantinos, *Très Riches Heures*. No sesgarla hacia El Principito. Detalle de fuentes, paleta y movimiento: `02/motion-b/DIRECCION.md` y `03/ARTE.md`.

- **Pinturas de escena** 3:2 (1536×1024) con Codex (`gen_image_codex.sh` de `stoodio-v2/toolbox/sprites/`, costo 0), con el mismo sufijo de estilo de `03/ARTE.md` y la época investigada. Revisar cada una: manos de más (la portada de la 03 salió con tres), banderas o símbolos anacrónicos, texto incrustado.
- **Simbología cristiana con sentido (Rogelio, 9 dic 2026):** prohibido poner halos de santidad, cruces, crismones (`XP`) o ángeles a personajes que no son santos (romanos, godos, filósofos paganos, gente común) ni en murallas o palacios seculares. Los halos y la señalética cristiana solo van en Jesús, santos o basílicas cristianas cuando la escena lo pida.
- **Motion graphics nunca como SVG plano** («se ven chafísimos»). Kit de sprites de stoodio-v2 (`toolbox/sprites/`, antes kit `rich` de content-machine, que salió de la Mac el 2026-12-18): hojas de 2–3 objetos con fondo transparente (una imagen ya aprobada como referencia de estilo), recorte con `crop_sheet.py` / `03/_gen/split_row.py`, y **cada sprite se anima por separado** (resorte al asentarse, caída con rebote, brillo, deriva). Sprites en `NN/assets/sp/`.
- Todo en **WebP**; originales y logs en `NN/_gen/` (ignorado por git, excluido del despliegue).
- Documentar en `NN/ARTE.md`: referencias con URL y qué se tomó, tabla de assets, regeneraciones y por qué.
- Portada para el menú: `assets/coverNN.webp` en la raíz, mismo estilo.

## 4. Celular y iPhone (obligatorio en cada entrega)

En celular se ve **la misma presentación**, horizontal, más pequeña, con la barra inferior de `music/player.js`: ← a la izquierda, inicio y sonido al centro, → a la derecha. Las flechas hacen exactamente lo mismo que el clic de computadora (avanzar / acelerar la pantalla). Nunca girar el escenario 90° ni hacer una versión distinta. Para eso el motor expone `window.DECK = { next, prev }`.

**Lecciones de iOS (Safari y Chrome de iPhone usan el mismo motor, WebKit).** «Can't open this page» / «Esta página tuvo un problema» no es la red: la pestaña se quedó sin memoria y el sistema la cerró. Pasó con la 03 y con el reproductor. Reglas:

1. **Escalar con `zoom` en táctiles, nunca con `transform: scale`.** WebKit rasteriza cada capa animada dentro de un escenario reducido con `transform` a su tamaño original × densidad (3×): una pintura de 1920×1080 con deriva ≈ 80 MB. Con `zoom` la capa mide lo que se ve (< 1 MB). Está en `fit()` de `03/js/deck.js` (rama `touch`); en computadora sigue `transform`.
2. **En táctiles (`html.touch`): sin filtros ni animaciones infinitas.** Ni `filter: blur()` en apariciones, ni `drop-shadow`, ni deriva de pinturas, cámara, brillos o vaivenes en bucle, ni `will-change`. Grano y polvo (`mix-blend-mode`, canvas) apagados. Ver el bloque final de `03/css/scenes.css`. Las apariciones (opacidad y desplazamiento) sí se quedan.
3. **Imágenes perezosas por escena:** `<img data-src>`; el motor carga la escena actual y vecinas y descarga las lejanas (`loadAround`).
4. **Audio en streaming, nunca decodificado completo.** `decodeAudioData` de una pista de 3 min ocupa ~67 MB. El reproductor usa `<audio>` + `MediaElementSource`. Cloudflare Pages no responde rangos de bytes (que iOS exige para audio), así que cada pista se baja entera como blob (~3 MB) y la siguiente se adelanta.
5. **iOS solo deja arrancar audio dentro del propio toque:** al primer gesto se desbloquean los `<audio>` y la pista entra cuando termina de bajar. No auto-descartar la entrada por tiempo en red lenta.
6. Un desbordamiento de ancho (la 02 se inflaba a 975 px) también rompe el móvil: `html, body` fijos con `overflow: hidden` y contenedor `#vp`.

**Cómo comprobarlo** (Chrome de escritorio no reproduce estos límites):
- WebKit real con Playwright: `npx playwright install webkit` y abrir la página con `devices['iPhone 15']` y `devices['iPhone 15 landscape']`; revisar que `html.touch` esté activo, el escenario centrado, sin errores de consola, y avanzar varias escenas.
- En Chrome con emulación móvil, contar elementos con filtro (`getComputedStyle(e).filter !== 'none'`): en táctil deben ser ~0.
- Tamaños: 390×844, 844×390, 360×640 y tablet vertical; sin scroll horizontal ni barra encima del contenido.
- La confirmación final es Rogelio en su iPhone; decirlo así al entregar.

## 5. El sitio: Deus Vult

- **Landing** `index.html`: Pantocrátor, entrada de puertas de oro sobre muro de mosaicos (solo si el navegador bloquea audio y no se entró en las últimas 24 h; sin botón de sonido en la entrada), y menú de tarjetas tipo revista sobre una nave de catedral serena. El fondo siempre es arte, tenue, que nunca compite con las tarjetas; nada de barras de color vacías en ningún aspecto de pantalla.
- **Tarjeta nueva**: copiar un `<a class="mag">` en `#rack` con `href="NN/"`, `coverNN.webp`, `Nº NN`, fecha y una línea de descripción; la más reciente va primero (`--i:0`).
- **Música compartida** `music/player.js`, incluida al final de cada presentación con `<script src="../music/player.js"></script>`: 4 pistas en bucle con cruce de 5 s; al refrescar empieza la pista 1 desde el coro, al navegar entre páginas retoma donde iba; un solo botón discreto de silencio y el de inicio (casita) que se desvanecen con el cursor en computadora. La música nunca se corta. Pistas nuevas: mp3 normalizado a ~−19 LUFS en `music/` y una línea en `TRACKS`. Estilo de las canciones: canto gregoriano/bizantino sereno y luminoso, sin percusión de guerra.
- El navegador bloquea audio hasta un clic, toque o tecla; ninguna página puede saltarse eso (la entrada de puertas existe por eso).

## 6. Paquete por entrega

```text
NN/
  BRIEF.md      Propósito, tesis, límites de precisión, fuentes verificadas
  GUION.md      Qué se ve y qué decir por escena
  ARTE.md       Referencias, assets, sprites, regeneraciones
  index.html    Escenas (copiado de 03/)
  css/          fonts.css, deck.css, scenes.css (con el bloque html.touch)
  js/           deck.js (motor de 03), notes.js
  assets/       pinturas .webp, sp/ sprites, fonts/
  _gen/         originales y logs (no se publica)
assets/coverNN.webp   portada del menú
```

## 7. Comprobación y publicación

Antes de entregar:
- Todas las escenas a 1920×1080 y 1366×768 en varios momentos, sin errores de consola, sin textos encimados en ninguna parada.
- Script de clics: cada pantalla se completa con un solo clic y el recorrido llega al final.
- Sin clics: dejar correr cada escena y comprobar que se detiene en cada parada y que ningún texto desaparece sin clic.
- Lo de §4 en WebKit con iPhone vertical y horizontal.
- Textos en pantalla contra los límites de precisión del `BRIEF.md`.

Publicar **solo cuando Rogelio lo pida**: agregar la carpeta nueva a la lista de `rsync` de `deploy.sh` (hoy copia `00 01 03` y `02/motion-b2` explícitamente; si no se agrega, la entrega no sube), la tarjeta al menú y la fila a `README.md`; luego `./deploy.sh`. El sitio es `https://deusvult.pages.dev/NN/`. Verificar en el sitio real (recarga forzada: el CSS queda en caché) antes de decir que está lista. Commit de las fuentes en `main`.

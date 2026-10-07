# Arte · Da lo que mandas

Misma dirección que la 03 («Libro de horas visionario»): temple, acuarela y pan de oro sobre vitela; paleta lapislázuli, bermellón, esmeralda, oro y marfil; luminosa, no claroscuro realista. Mismo motor (`js/deck.js` de la 03, sin cambios), mismas fuentes y misma UI. El estilo no se cambia.

## Época y personajes

- Imperio romano tardío, hacia 380–430: Norte de África romana, Milán y Roma. Túnicas y palios tardoantiguos, arquitectura romana y basílicas paleocristianas.
- Agustín: norteafricano, barba corta, piel oliva. Obispo **sin mitra ni báculo medieval** (no existían).
- Pelagio y Alarico aparecen sólo como medallones-retrato.
- Las pinturas no llevan texto, letras ni marcos.

## Referencias (qué se tomó)

| Referencia | Qué se tomó |
|---|---|
| Libro de horas del siglo XV (miniaturas y mapas iluminados) | Mapa del Mediterráneo occidental como miniatura, sin rótulos |
| William Blake, temperas bíblicas; Odilon Redon, pasteles | Luz que desciende, ciudad dorada lejana, atmósfera visionaria |
| Esmalte bizantino y orfebrería tardoantigua | Medallones, anillo con piedras, eslabones, manos y tablas en oro esmaltado |

## Assets (Codex, costo 0; originales, prompts y logs en `_gen/`, ignorado por git)

Las pinturas llevan el sufijo de estilo de la 03 más una línea de época tardorromana (`_gen/jobs.py`). Los objetos se piden en hojas de sprites con fondo transparente, con `ref-balanza.png` de la 03 como referencia de estilo, y se recortan con `_gen/crop_all.py`.

| Asset | Escena | Nota |
|---|---|---|
| `portada.webp` | Portada | Agustín de noche ante el códice, recibe una luz dorada |
| `imperio.webp` | Contexto | Mapa iluminado hacia 410 con los godos bajando a Italia. **Regenerado:** la primera versión mostraba cúpulas tipo mezquita y minaretes (anacronismo); la nueva pide techos de teja, templos, acueductos y basílicas. La versión anterior queda en `_gen/imperio-v1.png` |
| `cima.webp` | La patria, sin camino | Viajero en la cima, ciudad dorada al otro lado del abismo, sin puente (el camino lo traza la animación) |
| `jardin.webp` | Toma y lee | Jardín de Milán, higuera, códice luminoso, Alipio al fondo |
| `roma410.webp` | Cae Roma | Roma en llamas, refugiados y la ciudad de Dios translúcida en el cielo |
| `sp/r-agustin`, `r-pelagio`, `r-alarico` | Contexto, Da lo que mandas, Debate | Medallones-retrato |
| `sp/sol`, `anillo`, `rubi` | Los platónicos | El rubí cae y deja el hueco (imagen nuestra del mal como falta de bien) |
| `sp/eslabon1–3`, `mitad-oro`, `mitad-verm` | Querer y no querer | Cadena que crece; medallón que se parte |
| `sp/manos`, `tablas`, `corazon` | Da lo que mandas, Debate, Hoy | Manos abiertas, tablas de la ley, corazón que se ilumina |
| `sp/vid`, `sarmiento`, `seco` | Pablo y la vid | La rama seca cae; la vid crece y da fruto |
| `sp/m-desierto`, `m-roma`, `m-carabela`, `m-rusia` | Elige tu rabbit hole | Medallones de los cuatro hilos |
| `sp/esquina`, `sp/flecha` | Varias | Copiados de la 03 |
| `../assets/cover04.webp` | Menú del sitio | Recorte vertical de la portada (aún sin tarjeta: no se publicó) |

## Clips del reel

`assets/clips/acusacion.mp4` (gancho + «el gigante», 44 s), `traduccion.mp4` (66 s) y `poder.mp4` (31 s), con un póster `.webp` cada uno. Se generan con `_gen/clips.sh` desde los originales de `_insumos/clips/` (no se suben): 540×960, H.264, AAC mono 96k; ≈ 13 MB en total. Crédito visible en cada escena: «Pregúntale a Dann» · @preguntaleadann · Instagram, 6 ago 2026.

Cada clip se descarga completo unas escenas antes y se reproduce como archivo local, igual que la música: el hosting no entrega rangos de bytes y Safari los exige para video.

# Instrucciones para este repositorio

Colección de presentaciones HTML de Rogelio para su grupo de encuentro, publicadas en `https://deusvult.pages.dev/`. **Antes de crear o editar una presentación, lee `ESTANDAR.md`**: toda entrega nueva se hace como la 04 (motion, mismo estilo, misma UI, mismo motor, reglas de iPhone).

- Número secuencial: `04/`, `05/`… La URL es `https://deusvult.pages.dev/NN/`.
- Cuando Rogelio pegue un chat, úsalo como insumo y registra lo publicable en `NN/BRIEF.md`; no subas la conversación íntegra (repo público). No inventes citas, hechos ni referencias.
- Arranca copiando `04/` (motor `js/deck.js` con espera en cada parada, CSS con el bloque `html.touch`) y cambia contenido y arte; no reescribas el motor ni la mecánica de clic.
- Un clic completa una PANTALLA (`data-stops` solo donde un contenido reemplaza a otro). Nada se quita ni reemplaza sin clic: sólo se anima solo lo que llena la pantalla. No cambies animaciones, tempo ni estilo sin que Rogelio lo pida.
- Celular: misma presentación con la barra ← inicio sonido → de `music/player.js`. En iPhone: `zoom` en vez de `transform: scale`, sin filtros ni animaciones infinitas, audio en streaming. Detalle y cómo probar con WebKit: `ESTANDAR.md` §4.
- Publicar solo cuando Rogelio lo pida: carpeta nueva en `deploy.sh`, tarjeta en `index.html`, fila en `README.md`, `./deploy.sh` (credenciales en `~/.zshenv`) y verificar en el sitio real. `praulio.github.io/ppt` solo redirige (rama `gh-redirect`); `main` guarda fuentes.
- Conserva las entregas anteriores y sus enlaces. Si una instrucción nueva de Rogelio cambia el estándar, prevalece y se actualiza `ESTANDAR.md`.

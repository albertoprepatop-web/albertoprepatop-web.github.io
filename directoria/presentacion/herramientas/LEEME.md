# Herramientas de la presentación

Sirven para ver las diapositivas sin abrir claude.ai, rehacer las láminas de referencia y dejar apuntado lo que falta subir a la presentación y al sistema de diseño publicados en claude.ai.

| Archivo | Para qué |
|---|---|
| `vista-previa.mjs` | Vista previa de una diapositiva o de todas en una hoja (`../vista-general.png`). |
| `render.mjs` | SVG o HTML a PNG, HTML a PDF y hojas de contactos. Lo usa `kit.sh`. |
| `kit.sh` | Rehace `../../ilustraciones/kit.png`. |
| `blob-map.json` | Qué archivo del repositorio es cada imagen que citan las diapositivas (`/_blob/<id>`). Las rutas son relativas a `directoria/`. |
| `blobs.mjs` · `pendientes.json` | Lo que falta subir a los dos artifacts y cómo apuntarlo después (ver «Publicar en claude.ai»). |
| `package.json` | Playwright 1.63.0. |

Necesitan Node 18 o superior y Playwright con Chromium: `npm install` y `npx playwright install chromium` en esta carpeta, o Playwright instalado de forma global.

## Cómo se usan

Desde esta carpeta:

- **Una diapositiva:** `node vista-previa.mjs .. funciona-datos /tmp/funciona-datos.png` (a media escala; `--scale 1` para 1920 × 1080). Avisa si algo se sale del área segura.
- **Todas, en el orden de `deck.json`:** `node vista-previa.mjs .. --all ../vista-general.png --scale 0.2` (1184 px de ancho, tres columnas).
- **La hoja de las ilustraciones:** `bash kit.sh`.

La vista previa es aproximada: los elementos propios de Slides (`<x-icon>`, `<x-shape>`) salen como cajas vacías. Si una imagen sale en blanco, es que su `/_blob/<id>` no está en `blob-map.json`: el aviso lo dice.

## Publicar en claude.ai

La presentación (https://claude.ai/artifact/9x2eLc8Y7yPi2XKvhJwiFN) y el sistema de diseño (https://claude.ai/artifact/FF3BxQXTHnNnQjXp86JjUd) citan sus imágenes como `/_blob/<id>`, la dirección que da el artifact al subir cada archivo. Cuando una ilustración cambia o es nueva, el repositorio la cita como `/_blob/pendiente-<nombre>` hasta que alguien la sube: la vista previa y el manual la muestran con el archivo local, pero el artifact todavía no la tiene.

1. **Ver qué falta:** `node blobs.mjs pendientes`.
2. **Subir cada archivo** como recurso del artifact que toca (Artifact `publish` con `asset: true` y la `url` de ese artifact). La respuesta da su `/_blob/<id>`. Las ilustraciones se suben tal cual salen de `generar.mjs`.
3. **Apuntarlo:**
   - presentación: `node blobs.mjs presentacion ficha=/_blob/<id> documento=/_blob/<id> …`;
   - sistema de diseño: `node blobs.mjs sistema ficha.svg=<id> documento.svg=<id> kit.png=<id> …` (pone `blob`, `size`, `type` y `lastChange` en `design-system.json`).
4. **Publicar los archivos cambiados**, cada artifact en una sola llamada:
   - presentación: `root` = `directoria/presentacion`, con `project/deck.css` y las diapositivas cambiadas por su ruta `project/slides/<id>.html`. `project/deck.json` solo si cambia el orden, el título o las secciones;
   - sistema de diseño: `root` = `directoria/manual/sistema`, con las rutas `project/…` cambiadas y `project/design-system.json` en la última llamada.
5. **Comprobar:** abrir los dos artifacts y mirar las diapositivas y las piezas que han cambiado. `node blobs.mjs pendientes` debe decir «Nada pendiente».

`pendientes.json` ya no tiene nada en «antiguos»: ninguna diapositiva cita la ficha antigua, e `inversion.html`, que ya lleva la nueva, no está en la presentación (ver abajo). Si alguna vez se deja a propósito un dibujo antiguo en una diapositiva que se publica más tarde, se apunta ahí y `node blobs.mjs presentacion <nombre>=<id> --antiguos` lo cambia también.

## La presentación en tres partes (26 y 28 de noviembre de 2026)

La presentación publicada tiene 35 diapositivas: apertura, parte 1 (DirectorIA Esencial, sin IA), parte 2 (DirectorIA Completo, con IA), parte 3 (comparativa, precios y condiciones), cierre y un anexo. Todos los estilos van en `project/deck.css`: el visor de Slides solo lee esa hoja, y una segunda hoja en `format.shared` no se carga (así salió mal la versión 21). Tampoco usa `grid-row: span`, `clip-path`, `text-wrap` ni reglas con `#id`: la tabla comparativa pone el cargo en la primera fila de cada grupo y las diapositivas con estilos propios llevan una clase en su `<section>`.

### Qué hay en `project/slides/`

Hay 45 archivos: las 35 diapositivas del orden de `deck.json` y 10 que están fuera del orden. Ninguno lleva datos de alumnos ni frases que ya no valen, tampoco los de fuera del orden. Esos no se proyectan ni se publican en el artifact, pero el repositorio se sirve con GitHub Pages y cualquier archivo que quede en él es público. Por eso `comprobar.py` los mira todos (puntos 9 y 10).

- **Generadas (21), todas del orden.** Las rehace `construir.sh`. No se cambian a mano: se cambia su generador (ver la tabla).
- **Fuentes del orden (14), que se cambian a mano:**
  - `cierre`, que viene del mazo de antes y se usa tal cual.
  - Cinco congeladas el 28 de noviembre de 2026: `dato-dos`, `funciona-manana-esencial`, `ficha-esencial`, `datos-alumnos-ia` y `limites-ia`. Salían de `derivar.py`, pero sus originales llevaban datos de alumnos o frases que ya no valen y se borraron. `ficha-esencial` tiene que llevar, tal cual, la línea fija de la ficha (`FICHA_LINEA_FIJA`, en `ilus.py`). `comprobar.py` lo vigila.
  - Ocho hechas a mano: `versiones`, `portadilla-esencial`, `funciona-esencial` (sus conectores los imprime `gen_funciona_esencial.py`), `guardias-esencial`, `portadilla-completo`, `correo-ia`, `portadilla-comparativa` (`gen_parte3.py` le pone el nombre de cada versión bajo su colegio) y `cual-os-conviene`. `ilus.py` les pone al día las ilustraciones.
- **Fuera del orden (10), originales del mazo de antes:**
  - Siete son fuente de `derivar.py`: `cover`, `funciona-datos`, `banco-compartir`, `funciona-papel`, `banco-buscar`, `marcha` y `piloto`. De ellas salen `cover-dos`, `funciona-datos-dos`, `banco-subir-esencial`, `funciona-papel-ia`, `banco-buscar-ia`, `marcha-dos` y `piloto-dos`. No se tocan. La única excepción es `funciona-datos`, que se limpió el 28 de noviembre para quitarle los datos de alumnos; `derivar.py` busca ya su texto nuevo.
  - `analista` es la fuente de `gen_analista_esencial.py`, que saca `analista-esencial`.
  - `ahorro` e `inversion` se quedan a propósito, con los precios antiguos. No las volváis a poner en el orden sin cambiar los precios.

`tools/originales.txt` lista las 16 fuentes que no toca ningún generador ni `ilus.py`: las diez de fuera del orden, `cierre` y las cinco congeladas. Sus ilustraciones se ponen al día en el repositorio con `blobs.mjs`, como las de cualquier original.

El 28 de noviembre de 2026 se borraron dos grupos de diapositivas, porque llevaban datos de alumnos o frases que ya no valen (git conserva el historial):

- las de antes que ya no eran fuente de nada: `solucion`, `funciona-colegio`, `mejora` y las cinco `rol-*`;
- las originales de las cinco congeladas: `dato`, `funciona-manana`, `ficha`, `datos-alumnos` y `limites`.

`deck.css` no cambia. Sus estilos siguen ahí, igual que los comentarios que nombran esas diapositivas: son 31 clases que ya no usa ninguna, como `rl-*`, `rli-*`, `sol-*` y casi todas las `fnc-*`.

### Los generadores (`versiones/`)

| Archivo | Para qué |
|---|---|
| `construir.sh` | Lo monta todo. Ejecuta los generadores, después `ilus.py` y `comprobar.py` y, si este no da errores, `publicar.py`. |
| `derivar.py` | Las siete derivadas de una original. Cada cambio tiene que encajar una sola vez: si una original cambia y un cambio ya no encaja, se para y dice cuál. |
| `gen_analista_esencial.py` | `analista-esencial` a partir de `analista`: sin IA y con cuatro salidas. |
| `gen_funciones.py` | Las funciones por cargo: `esencial-funciones-1` y `-2`, y `completo-funciones-1` y `-2`. |
| `gen_cmp.py` | La comparativa función a función: `comparativa-1`, `-2` y `-3`. |
| `gen_parte3.py` | `paso-completo`, `precios-versiones` y `condiciones-versiones`, y los nombres bajo los colegios de `portadilla-comparativa`. Los precios están en `PRECIOS` y las condiciones, en `COND`. |
| `gen_protocolo.py` | La guía del protocolo contra el acoso: `protocolo-acoso-esencial` (parte 1) y `protocolo-pasos-esencial` (anexo). Salen de una sola tabla de pasos (`PASOS`, con quién, plazo y anexo de cada uno), sin abrir ningún caso. |
| `gen_justificantes.py` | `justificantes-esencial`: un programa archiva cada justificante del profesorado en su carpeta, sin leerlo. |
| `gen_funciona_esencial.py` | Imprime los conectores de `funciona-esencial`. No lo llama `construir.sh`. |
| `ilus.py` | Piezas comunes: el `/_blob/` de cada ilustración (`ilustraciones.json`), el antetítulo con «sin IA» o «con IA», las marcas, el servidor sin la chispa y la línea fija de la ficha. Al ejecutarlo, pone al día las ilustraciones de las diapositivas del orden que no están en `originales.txt`. |
| `conectores.py` | Flechas y halo de los diagramas de «cómo funciona». |
| `comprobar.py` | Lo que se comprueba antes de publicar (la lista está al principio del archivo): notas, ilustraciones subidas e iguales al kit, etiquetas de versión y marcadores a la vista. También que ningún archivo de `project/slides` lleve datos de alumnos ni frases que ya no valen, a la vista o en las notas; lo de `EN_TODO` (nombres, casos, salud…) se busca además en `alt`, `title`, `aria-label`, comentarios y SVG en línea. |
| `publicar.py` | Escribe `publicar.json`: lo que se publica (`deck.json`, `deck.css` y las 35 del orden) y lo que hay que quitar del artifact si sigue publicado. |
| `blobs.py` | Después de subir ilustraciones al artifact, apunta sus `/_blob/` en `ilustraciones.json`, `blob-map.json` y `comprobacion/blob-origen.json`. |
| `render.mjs` | Capturas a 1920 × 1080. Avisa de letra pequeña, de lo que se sale del área segura y de textos que se pisan o se salen de su caja. |
| `originales.txt` | Las fuentes que no toca ningún generador ni `ilus.py` (ver arriba). |

### Cómo se monta

1. **Preparar la carpeta de trabajo.** Lleva `project/` (copia de `presentacion/project`), `tools/` (copia de `versiones/`) y `blob-map.json` (copia de `blob-map-versiones.json`). Al lado van también `ilustraciones.json` y `comprobacion/` (`blob-origen.json`, `assets-publicados.txt` y `publicados/`), copiados de `versiones/`: los leen `ilus.py` y `comprobar.py`, y sin ellos `construir.sh` se para.
2. **Montar.** Desde la carpeta de trabajo, `bash tools/construir.sh`; mientras quede alguna ilustración por subir, `bash tools/construir.sh --permitir-pendientes`. Rehace las 21 generadas y tiene que acabar sin errores.
3. **Mirar las capturas.** Desde la carpeta de trabajo, `node tools/render.mjs . --order --out renders` las hace todas; para ver solo las que cambian, se ponen sus ids en vez de `--order`. Las rutas de `blob-map.json` a `comprobacion/publicados/` son relativas a esa carpeta: desde otra, esos dibujos salen en blanco.
4. **Llevarlo al repositorio.** Se llevan las diapositivas que cambian o se borran, también las fuentes, y `tools/` a `versiones/` si cambia algún generador. Si cambian `ilustraciones.json`, `blob-map.json` o `comprobacion/` (por ejemplo, después de `blobs.py`), se llevan también a `versiones/`, `blob-map.json` como `blob-map-versiones.json`. En `versiones/comprobacion/` solo van `blob-origen.json`, `assets-publicados.txt` y `publicados/`, sin capturas: todo lo que hay en el repositorio es público. Del artifact solo se publica lo que dice `publicar.json` (ver «Publicar en claude.ai»).

- **`comprobacion/publicados/`:** son las copias de las ilustraciones tal como las guarda el artifact. No se cambian a mano: `comprobar.py` compara su sha256 con `assets-publicados.txt`. La de `orientacion.svg` (`dd527ffc…`) lleva el mismo `<title>` antiguo que `ilustraciones/orientacion.svg` y cambiará con él cuando se vuelva a subir el dibujo.
- **Precios:** son los de los planes del 26 de noviembre de 2026, sin IVA y con IVA debajo. Si cambian, se cambian en `gen_parte3.py` y se regeneran `precios-versiones` y `condiciones-versiones`.

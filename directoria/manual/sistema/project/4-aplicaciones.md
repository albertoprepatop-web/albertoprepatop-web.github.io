# Aplicaciones

Las piezas que ya existen, dónde están y qué hay que respetar en cada una. Las rutas son de la carpeta `directoria/` del repositorio de la marca.

## Presentación comercial

- **Dónde:** el mazo de Slides «DirectorIA Esencial y Completo · Presentación para equipos directivos», que se descarga como PowerPoint o PDF. Sus fuentes están en `presentacion/project/` (todos los estilos en `deck.css`, la única hoja que lee el visor de Slides) y la hoja `vista-general.png` está en el grupo **Laminas**.
- **Estructura (37 diapositivas, en tres partes):** apertura con las dos versiones y qué se guarda dentro del colegio y qué sale; parte 1, DirectorIA Esencial, sin IA (todas sus funciones de un vistazo, cómo funciona, sus funciones cargo a cargo y los ejemplos de guardias, ficha, justificantes del profesorado, guía del protocolo de acoso, banco de recursos y analista de gastos); parte 2, DirectorIA Completo, con IA (todas sus funciones de un vistazo, con lo que añade la IA marcado; por qué la IA va dentro del colegio, lo que añade a cada cargo, el correo, el banco y lo que no hace); parte 3, comparativa función a función, cuál os conviene, el paso de Esencial a Completo, precios y condiciones; cierre con cómo empezar y la oferta para el primer colegio, y un anexo con los pasos del protocolo.
- **Marcas de versión:** cada diapositiva de la parte 1 lleva la etiqueta «sin IA» (pastilla salvia) junto al antetítulo, y cada una de la parte 2, «con IA» (pastilla oscura). En la parte 1 no hay insignia de la IA ni ilustraciones con la chispa. En la diapositiva de Completo con todas las funciones de un vistazo, lo de Esencial va en gris y, debajo, cada cosa que añade la IA lleva su marca: la insignia si la escribe la IA y la etiqueta «con IA» si solo busca, lee o detecta.
- **Reglas:**
  - Estilos `diapo-*`, margen `diapo-margen` e isotipo de 56 px arriba a la derecha (salvo en portada, cierre y diapositivas enteras de color).
  - Portada y cierre en `pizarra`, con el logotipo horizontal en negativo y una ilustración grande.
  - Los ejemplos llevan siempre el aviso «Ejemplo ficticio». Ninguno lleva datos de alumnos: la ficha, solo la clase; el protocolo, la guía de pasos, sin ningún caso.
  - Ninguna cifra sin su fuente en la propia diapositiva.

## Web

- **Dónde:** `web/` (`index.html`, `privacidad.html`, `aviso-legal.html`, `estilos.css`), con favicon, iconos, manifiesto e imagen para compartir.
- **Reglas:**
  - Las fuentes van alojadas con la web: no se pide nada a Google ni a otros servidores, y no hay cookies de terceros.
  - Cabecera con el logotipo horizontal a 172 × 32 px y pie con el de eslogan en negativo.
  - Botón principal «Pedir una demo en el colegio» y secundario «Análisis de gastos gratis».
  - Los textos legales tienen datos entre corchetes que hay que completar y revisar con un abogado antes de publicar.
  - La ficha de ejemplo lleva solo la clase y la línea fija que remite al colegio para la salud y las recogidas; la sección de protocolos enseña una guía de pasos, sin ningún caso, y la de privacidad dice que DirectorIA no guarda datos de alumnos, con el correo como única excepción, y que los justificantes del profesorado los archiva un programa en su carpeta, sin que la IA los lea.

## Papelería y documentos

En `aplicaciones/papeleria/`:

| Pieza | Archivos | Claves |
|---|---|---|
| Tarjeta de visita | `tarjeta.pdf` | 85 × 55 mm con 3 mm de sangrado. Anverso con el logotipo con eslogan en negativo sobre `pizarra`; reverso con los datos y el isotipo sobre `tiza`. |
| Firma de correo | `firma-correo.html` | La palabra sola, `logotipo-firma-2x.png` colocada a 118 × 20 px, publicada en una dirección https. El nombre va también escrito. |
| Membrete | `membrete.docx` · `membrete.pdf` | Word con los estilos `doc-*` y una carta de ejemplo. |
| Propuesta comercial | `propuesta-comercial.docx` | Portada y ocho apartados, con los datos que hay que completar entre corchetes. |
| Hoja comercial | `hoja-comercial.pdf` | A4 a dos caras, para enviar por correo o imprimir. |

- **Antes de usarlas:** cambiad todo lo que va entre corchetes (en Word, buscad «[») e instalad Rubik y Nunito Sans en el ordenador.
- **Antes de la primera tirada:** pedid a la imprenta una prueba de color, sobre todo de `chispa-texto`.

## Redes sociales

En `aplicaciones/redes/`, con sus fuentes HTML en `html/`: avatar, banner de LinkedIn, cabecera de X, imagen para compartir de 1200 × 630 y dos publicaciones de ejemplo.

- **Avatar:** el icono de app. Nunca el logotipo horizontal reducido.
- **Publicaciones:**
  - Una idea por pieza, con una ilustración y una frase de la identidad verbal.
  - Sin cifras ni testimonios que no se puedan enseñar.
  - Sin decir que otras IA estén prohibidas.
- **Etiqueta:** #DirectorIA.

## Plantillas que faltan

Todavía no hay plantillas para el documento de la evaluación de impacto, el contrato del colegio pionero ni la señalética de la sala del servidor. Cuando se hagan, seguid las reglas de Documentos y la identidad verbal.

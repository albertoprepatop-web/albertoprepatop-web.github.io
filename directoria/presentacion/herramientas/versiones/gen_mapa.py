# Genera las dos diapositivas «de un vistazo», una al principio de cada parte:
#   mapa-esencial: todas las funciones de Esencial, por cargo, sin ninguna marca de IA, y la banda «Para todos».
#   mapa-completo: las mismas (en gris) y, debajo, sobre salvia, lo que añade la IA en cada cargo, cada cosa con su marca: la
#                  insignia en lo que escribe la IA y la etiqueta «con IA» en lo que la IA busca, lee o detecta sin escribir.
#                  La marca y el texto van como hermanos en una fila flex, nunca dentro de la línea. Con la leyenda de las
#                  marcas junto al título y la misma banda «Para todos».
# Los datos salen de la comparativa (gen_cmp.py): qué tiene cada versión y con qué marca, de G1, G2 y G3; los nombres cortos,
# de CORTO, junto a ellas. Aquí no se escribe ninguna función, así que el mapa y la comparativa no pueden contradecirse.
# La banda «Para todos» es la de esencial-funciones-2, tal cual.
# Antes de escribir nada, cuadra cada cargo con esencial-funciones y completo-funciones (gen_funciones.py), línea a línea y
# con la misma marca, mira que lo que las notas de mapa-completo dan como ejemplo (EJEMPLOS_C) siga en la comparativa con esa
# marca, y se para si sobra o falta algo.
# Uso: python3 tools/gen_mapa.py project/slides
import os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from ilus import B, INS, CON_IA, antetitulo
from gen_cmp import G1, G2, G3, CORTO
import gen_funciones as GF

ORDEN = ['direccion', 'jefatura', 'secretaria', 'docentes', 'orientacion']   # el de esencial-funciones
ROL_DE = {v[0]: k for k, v in GF.ROL.items()}                                  # 'Jefatura de estudios' → 'jefatura'
# Lo que sale de las reglas del colegio nunca lleva marca de IA: guardias, sustituciones, horarios, la ficha, las ausencias,
# los plazos y entregas, las guías de los protocolos, el plan de convivencia, los justificantes y el dosier.
NUNCA_IA = r'(?i)guardia|sustituc|horario|ficha|ausencia|plazos y entregas|protocolo|convivencia|justificante|dosier'
errores = []

def limpio(t):
    return t.replace('&nbsp;', ' ').replace(' ', ' ')
def clave(t):
    return re.sub(r'[\s,:.;]+$', '', limpio(re.sub(r'<[^>]+>', '', t))).strip().lower()
def palabras(t):
    return re.findall(r'\d+:\d+|[0-9a-záéíóúüñ]+', clave(t))

# ---------- El modelo: por cargo, las funciones de Esencial y lo que añade la IA, de las filas de la comparativa ----------
def modelo():
    # cargos[rol] = {'esencial': [nombre, ...], 'ia': [(marca, nombre, opcional, [filas]), ...]}; todos = [nombre, ...]
    cargos, todos, vistas = {}, [], set()
    for rol, filas in G1 + G2 + G3:
        cargo = limpio(rol)
        esencial, ia = [], []
        for f, e, c in filas:
            if f not in CORTO:
                errores.append(f'{cargo}: la fila «{f}» no tiene nombre corto en CORTO (gen_cmp.py)'); continue
            vistas.add(f)
            n_es, n_ia = CORTO[f]
            marca = c[0] if isinstance(c, tuple) else None
            anade = marca in ('ins', 'ia')
            if isinstance(e, tuple) and e[0] != 'ok':
                errores.append(f'{cargo}: «{f}» lleva una marca de IA en la columna de Esencial')
            if c is None:
                errores.append(f'{cargo}: «{f}» no está en Completo, y Completo lo tiene todo')
            if bool(n_es) != (e is not None):
                errores.append(f'{cargo}: «{f}» {"está" if e is not None else "no está"} en Esencial y CORTO dice lo contrario')
            if (n_ia is not None) != anade:
                errores.append(f'{cargo}: con «{f}» la IA {"añade" if anade else "no añade"} algo y CORTO dice lo contrario')
            for n in n_es:
                if n not in esencial: esencial.append(n)
            if anade and n_ia:
                if re.search(NUNCA_IA, n_ia):
                    errores.append(f'{cargo}: «{n_ia}» sale de las reglas del colegio y no puede llevar marca de IA')
                previo = [x for x in ia if x[1] == n_ia]
                if previo and previo[0][0] != marca:
                    errores.append(f'{cargo}: «{n_ia}» junta dos filas con marcas distintas')
                if previo:
                    previo[0][3].append(f)
                else:
                    ia.append((marca, n_ia, c[1].lower().startswith('opcional'), [f]))
        if cargo == 'Todos':
            todos = esencial
            if ia: errores.append('Para todos: la IA no añade nada que sea para todos')
        elif cargo not in ROL_DE:
            errores.append(f'«{cargo}» no es ningún cargo de gen_funciones.py (ROL)')
        else:
            # Primero lo que escribe la IA y después lo que busca, lee o detecta, como en completo-funciones
            cargos[ROL_DE[cargo]] = {'esencial': esencial, 'ia': [x for x in ia if x[0] == 'ins'] + [x for x in ia if x[0] == 'ia']}
    for f in CORTO:
        if f not in vistas: errores.append(f'CORTO: «{f}» no es ninguna fila de la comparativa')
    if sorted(cargos) != sorted(ORDEN):
        errores.append(f'cargos de la comparativa: {sorted(cargos)}; se esperaban {sorted(ORDEN)}')
    return cargos, todos

# ---------- El cuadre con esencial-funciones y completo-funciones (gen_funciones.py) ----------
def funciones(*htmls):
    # Por cargo, cada línea de las tarjetas: (marca, lo que va en negrita). Marca: 'pt' (punto), 'ins' (insignia) o 'ia' («con IA»).
    out = {}
    for h in htmls:
        for col in re.split(r'<div class="vf-col', h)[1:]:
            rol = ROL_DE.get(limpio(re.search(r'<h3 class="vf-role">(.*?)</h3>', col).group(1)))
            if not rol:
                errores.append('gen_funciones.py: una tarjeta con un cargo que no está en ROL'); continue
            for it in re.findall(r'<div class="vf-it[^"]*">(.*?)</div>', col):
                marca = 'pt' if 'vf-bul' in it else 'ins' if 'vs-ins' in it else 'ia' if 'vs-tag ia' in it else '?'
                out.setdefault(rol, []).append((marca, clave(re.search(r'<b>(.*?)</b>', it).group(1))))
    return out

def casar(rol, que, lineas, nombres):
    # Cada línea de la diapositiva de funciones casa con un solo nombre del mapa del mismo cargo y con la misma marca, y no
    # sobra ningún nombre. Casan por la palabra clave de la línea (la primera de cuatro letras o más de lo que va en negrita:
    # «Sus justificantes» → «justificantes»), que tiene que ser una palabra del nombre corto o, en lo que añade la IA, de las
    # filas de la comparativa de las que sale («Programaciones» → «Revisión de programaciones»). Primero, las claves más largas.
    def k(n): return next((w for w in palabras(n) if len(w) >= 4), n)
    libres = list(nombres)
    for marca, n in sorted(lineas, key=lambda x: -len(k(x[1]))):
        cand = [x for x in libres if x[0] == marca and k(n) in palabras(' '.join([x[1]] + x[2]))]
        if len(cand) != 1:
            errores.append(f'{GF.ROL[rol][0]}: «{n}» ({que}, {marca}) casa con {len(cand)} nombres del mapa'); continue
        libres.remove(cand[0])
    for marca, n, _ in libres:
        errores.append(f'{GF.ROL[rol][0]}: «{n}» ({marca}) está en el mapa y no en {que}')

def cuadre(cargos, todos):
    ef, cf = funciones(GF.E1, GF.E2), funciones(GF.C1, GF.C2)
    filas = {ROL_DE.get(limpio(r), 'todos'): fs for r, fs in G1 + G2 + G3}
    def cuenta(lineas, marca): return sum(1 for x in lineas if x[0] == marca)
    print('Cuadre por cargo (mapa · comparativa · funciones). Esencial: funciones. Completo: lo que añade la IA, insignia + «con IA».')
    for rol in ORDEN:
        m = cargos[rol]
        if any(x[0] != 'pt' for x in ef.get(rol, [])): errores.append(f'{GF.ROL[rol][0]}: esencial-funciones con una marca de IA')
        casar(rol, 'esencial-funciones', ef.get(rol, []), [('pt', n, []) for n in m['esencial']])
        casar(rol, 'completo-funciones', cf.get(rol, []), [(x[0], x[1], x[3]) for x in m['ia']])
        e_cmp = sum(1 for f, e, c in filas[rol] if e is not None)
        fila = {mk: sum(1 for f, e, c in filas[rol] if isinstance(c, tuple) and c[0] == mk) for mk in ('ins', 'ia')}
        ins, ia = cuenta(m['ia'], 'ins'), cuenta(m['ia'], 'ia')
        juntas = [x[1] for x in m['ia'] if len(x[3]) > 1]
        print(f'  {GF.ROL[rol][0]}: Esencial {len(m["esencial"])} · {e_cmp} fila{"s" if e_cmp != 1 else ""} · {len(ef.get(rol, []))} en esencial-funciones'
              f'  |  la IA añade {ins} + {ia} · {fila["ins"]} + {fila["ia"]} filas · {cuenta(cf.get(rol, []), "ins")} + {cuenta(cf.get(rol, []), "ia")} en completo-funciones'
              + ''.join(f' («{j}» junta {len(x[3])} filas, como completo-funciones)' for j in juntas for x in m['ia'] if x[1] == j))
    banda = clave(re.search(r'<b>Para todos:</b>(.*?)</p>', GF.E2).group(1))
    for n in todos:
        if n.lower() not in banda: errores.append(f'Para todos: «{n}» no está en la banda de esencial-funciones-2')
    total_e = sum(len(cargos[r]['esencial']) for r in ORDEN)
    total_ins = sum(cuenta(cargos[r]['ia'], 'ins') for r in ORDEN); total_ia = sum(cuenta(cargos[r]['ia'], 'ia') for r in ORDEN)
    print(f'  Para todos: {len(todos)} ({", ".join(todos)}), en las dos.  Total: Esencial {total_e}; '
          f'Completo, las {total_e} y {total_ins + total_ia} de la IA ({total_ins} con la insignia y {total_ia} con «con IA»)')

# ---------- Las diapositivas ----------
def cabeza(rol, lado):
    nombre, ilus, alt = GF.ROL[rol]
    nombre = nombre.replace('de estudios', 'de&nbsp;estudios').replace('y convivencia', 'y&nbsp;convivencia')
    return (f'<div class="mp-head"><img class="mp-ill" src="{B(ilus)}" alt="{alt}" width="{lado}" height="{lado}">'
            f'<h3 class="mp-role">{nombre}</h3></div>')

# Palabras cortas que no pueden cerrar una línea: van con la palabra siguiente. «Guías de los protocolos» se parte
# «Guías / de los protocolos», nunca «Guías de / los protocolos».
CORTAS = r'y|o|a|e|u|de|del|al|que|con|por|para|en|sin|el|la|los|las|un|una'

def pegado(nombre):
    # Espacios duros: las dos últimas palabras van juntas (sin palabra sola al final), «las 8:00» también, y las CORTAS van
    # con la palabra siguiente (ninguna línea acaba en una de ellas)
    nombre = nombre.replace('las 8:00', 'las&nbsp;8:00')
    p = nombre.split(' ')
    nombre = ' '.join(p[:-2] + ['&nbsp;'.join(p[-2:])]) if len(p) >= 3 else nombre
    return re.sub(rf'(?i)(?:^|(?<= ))({CORTAS}) ', r'\1&nbsp;', nombre)

def item(marca, nombre, opcional=False):
    nombre = pegado(nombre)
    if marca == 'pt':
        return f'<div class="mp-it"><span class="vf-bul"></span><p>{nombre}</p></div>'
    # Lo que añade la IA: la marca y el texto, hermanos en una fila flex, como en completo-funciones (.vf-it) y en la
    # comparativa. Nada dentro de la línea: Slides saca a un bloque aparte la insignia o la pastilla que van en medio del texto.
    # «Opcional» sale de la comparativa y va pegado a la palabra de antes (sin palabra sola al final).
    marcas = {'ins': INS(), 'ia': CON_IA}
    op = '<span class="mp-op">,&nbsp;opcional</span>' if opcional else ''
    return f'<div class="mp-ai">{marcas[marca]}<p>{nombre}{op}</p></div>'

def tarjeta(rol, m, completo):
    out = [f'<div class="mp-col">', cabeza(rol, 64), '<div class="mp-list">']
    out += [item('pt', n) for n in m['esencial']] + ['</div>']
    if completo:
        out += ['<div class="mp-ia">'] + [item(x[0], x[1], x[2]) for x in m['ia']] + ['</div>']
    out.append('</div>')
    return '\n'.join(out)

def lista(nombres):
    n = [x[0].lower() + x[1:] for x in nombres]
    return ', '.join(n[:-1]) + ' y ' + n[-1]

def banda(todos):
    # La banda «Para todos» es la de esencial-funciones-2, tal cual (también «en el colegio y en la UE»), y tiene que empezar
    # por lo que es para todos en la comparativa
    m = re.search(r'<p><b>Para todos:</b> (.*?)</p>', GF.E2)
    if not m:
        errores.append('esencial-funciones-2: no encuentro la banda «Para todos»'); return ''
    if not clave(m.group(1)).startswith(clave(lista(todos))):
        errores.append(f'Para todos: la banda de esencial-funciones-2 no empieza por «{lista(todos)}» (la fila «Todos» de la comparativa)')
    return m.group(1)

def slide(id_, version, cargos, pie, notas):
    completo = version == 'completo'
    nombre = 'Completo' if completo else 'Esencial'
    leyenda = ('<div class="mp-key">'
               '<p class="mp-k"><span class="vf-bul"></span>Lo de Esencial, igual y sin IA</p>'
               f'<p class="mp-k">{INS()}Lo escribe la IA</p>'
               f'<p class="mp-k">{CON_IA}La IA busca, lee o detecta</p></div>') if completo else ''
    rejilla = '\n'.join(tarjeta(r, cargos[r], completo) for r in ORDEN)
    return f'''<section id="{id_}" class="mp mp-{version[0]}">
<img class="marca" src="{B('isotipo')}" alt="" width="56" height="56">
<div class="mp-top"><div>
{antetitulo(f'{nombre} · Funciones de un vistazo', version)}
<h2 class="title vs-t">Todo lo que hace DirectorIA {nombre}</h2>
</div>{leyenda}</div>
<div class="mp-grid">
{rejilla}
</div>
<div class="vf-band mp-band"><img class="vf-band-ill" src="{B('candado')}" alt="Candado" width="56" height="56"><p><b>Para todos:</b> {pie}</p></div>
<aside>{notas}</aside>
</section>
'''

NOTAS_E = ('Todas las funciones de DirectorIA Esencial en una sola diapositiva, por cargo, para ver de un vistazo qué tiene cada uno. '
 'No hace falta leerlas: basta con señalar los cinco cargos y la banda de abajo, que es para todos. '
 'Ninguna usa IA: todo sale de las reglas del colegio y de sus datos de funcionamiento, y decide siempre una persona. '
 'DirectorIA no guarda datos de alumnos: solo del profesorado y del funcionamiento del colegio. '
 'El detalle de cada cargo, función a función, viene a continuación, después de ver cómo funciona.')
# Las notas de mapa-completo no leen la lista: ponen ejemplos, en frases cortas. Dicen también el límite del correo dictado,
# que el mapa no lleva por falta de sitio (ver CORTO en gen_cmp.py).
NOTAS_C = ('Todo lo que hace DirectorIA Completo, por cargo. Arriba, en gris, lo de Esencial: sigue igual, con las reglas del colegio y sin IA. '
 'Debajo, sobre salvia, lo que añade la IA. No hace falta leerlo todo: basta con señalar las dos marcas. '
 'La marca naranja va en lo que escribe la IA, como el correo resumido, el acta dictada o las circulares en lectura fácil, y siempre lo revisa una persona. '
 'La etiqueta «con IA» va en lo que la IA busca, lee o detecta sin escribir, como el buscador del banco o las facturas escaneadas o en foto. '
 'Claude es un módulo opcional, en la nube, solo para material didáctico y sin datos de alumnos. '
 'El correo dictado es para comunicaciones generales, sin datos de un alumno. '
 'Guardias, sustituciones, horarios, la ficha, los plazos y entregas, las guías de los protocolos, el dosier y los justificantes siguen saliendo de las reglas del colegio, sin IA. '
 'Los justificantes los archiva un programa en su carpeta; la IA no los lee. '
 'DirectorIA no guarda datos de alumnos: solo del profesorado y del funcionamiento del colegio. '
 'Antes del detalle: por qué no vale cualquier IA con los datos del colegio.')
# Lo que las notas de mapa-completo dan como ejemplo, con la fila de la comparativa de la que sale y la marca que tiene que
# llevar en Completo: 'ins' (lo escribe la IA), 'ia' («con IA») o None (igual que en Esencial, sin IA). Si una fila cambia
# de marca o deja de estar, gen_mapa.py se para: las notas no se pueden quedar atrás de la comparativa.
EJEMPLOS_C = [
 ('el correo resumido', 'Correo resumido, con respuestas', 'ins'),
 ('el acta dictada', 'Acta del claustro, por dictado', 'ins'),
 ('las circulares en lectura fácil', 'Circulares en lectura fácil o traducidas', 'ins'),
 ('el buscador del banco', 'Banco: búsqueda', 'ia'),
 ('las facturas escaneadas o en foto', 'Analista de gastos', 'ia'),
 ('Claude es un módulo opcional', 'Material didáctico con Claude', 'ins'),
 ('El correo dictado es para comunicaciones generales, sin datos de un alumno', 'Correo dictado, sin datos de un alumno', 'ins'),
 ('Guardias, sustituciones', 'Guardias, sustituciones y ficha', None),
 ('horarios', 'Horarios, exámenes y aulas', None),
 ('la ficha', 'Guardias, sustituciones y ficha', None),
 ('los plazos y entregas', 'Programación, plazos y justificantes', None),
 ('las guías de los protocolos', 'Dosier y guías de los protocolos', None),
 ('las guías de los protocolos', 'Protocolos y plan de convivencia', None),
 ('el dosier', 'Dosier y guías de los protocolos', None),
 ('los justificantes', 'Justificantes del profesorado', None),
 ('los justificantes', 'Programación, plazos y justificantes', None),
]
QUE = {'ins': 'lo que escribe la IA', 'ia': '«con IA»', None: 'sin IA'}

def notas_c():
    filas = {f: c for _, fs in G1 + G2 + G3 for f, e, c in fs}
    for frase, fila, marca in EJEMPLOS_C:
        if frase not in NOTAS_C:
            errores.append(f'notas de mapa-completo: no dicen «{frase}», que está en EJEMPLOS_C'); continue
        if fila not in filas:
            errores.append(f'notas de mapa-completo: «{frase}» sale de la fila «{fila}», que ya no está en la comparativa'); continue
        c = filas[fila]
        tiene = c[0] if isinstance(c, tuple) and c[0] in ('ins', 'ia') else None
        if tiene != marca:
            errores.append(f'notas de mapa-completo: dan «{frase}» como {QUE[marca]}, y en la comparativa «{fila}» es {QUE[tiene]}')
        if 'opcional' in frase and not (isinstance(c, tuple) and c[1].lower().startswith('opcional')):
            errores.append(f'notas de mapa-completo: dicen «{frase}», y en la comparativa «{fila}» no es opcional')

if __name__ == '__main__':
    D = sys.argv[1]
    cargos, todos = modelo()
    if not errores:
        cuadre(cargos, todos)
        notas_c()
        pie = banda(todos)
    if errores:
        for e in errores: print('ERROR:', e)
        raise SystemExit('gen_mapa.py: el mapa o sus notas no cuadran con la comparativa o con las diapositivas de funciones; no se escribe nada')
    for id_, version, notas in (('mapa-esencial', 'esencial', NOTAS_E), ('mapa-completo', 'completo', NOTAS_C)):
        open(os.path.join(D, id_ + '.html'), 'w').write(slide(id_, version, cargos, pie, notas))
        print('ok', id_)

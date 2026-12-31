(function () {
'use strict';
var f = document.querySelector('[data-baremo]');
if (!f) return;
var $ = function (s) { return document.querySelector(s); };
var EXP = [
['pub', 'Maestro en colegios públicos', 1, 0.08333, 0.45],
['otro', 'Otro cuerpo docente público', 0.5, 0.0416, 0.36],
['priv', 'Infantil o Primaria en privados o concertados', 0.5, 0.0416, 0.135],
['privotro', 'Otra etapa en privados o concertados', 0.25, 0.0208, 0.09]
];
function v(n) {
var c = f.elements[n];
if (!c) return 0;
if (c.type === 'checkbox') return c.checked && !c.closest('[hidden]') ? 1 : 0;
var x = parseFloat(String(c.value).replace(/\s|\.(?=\d{3}(?!\d))/g, '').replace(',', '.'));
return isNaN(x) || x < 0 ? 0 : Math.floor(x);
}
function r4(x) { return Math.round(x * 10000) / 10000; }
function fmt(x) { return x.toFixed(4).replace('.', ','); }
function calcular() {
var L = [], dudas = [], avisos = [], mas2 = 0, mas3 = 0;
function linea(ap, txt, pts) { pts = r4(pts); if (pts > 0) L.push(ap + ' · ' + txt + ': ' + fmt(pts)); return pts; }
var q = 60, qi = 120, I = 0, meses = 0, e12 = 0;
EXP.forEach(function (e, i) {
var m = v(e[0] + '-a') * 12 + v(e[0] + '-m') + Math.floor(v(e[0] + '-d') / 30), u = Math.min(m, q), ui = Math.min(m, qi);
meses += m; q -= u; qi -= ui; e12 += r4(Math.floor(ui / 12) * e[4] + ui % 12 * e[4] / 12);
I += linea('1.' + (i + 1), e[1] + ' (' + Math.floor(u / 12) + (Math.floor(u / 12) === 1 ? ' año y ' : ' años y ') + u % 12 + (u % 12 === 1 ? ' mes)' : ' meses)'), Math.floor(u / 12) * e[2] + u % 12 * e[3]);
});
if (meses > 60) avisos.push('Has puesto más de cinco años: en el baremo cuentan cinco, empezando por los de colegio público.');
I = Math.min(5, r4(I));
var II = 0, nota = parseFloat(String(f.elements['exp-nota'].value).replace(',', '.')), diez = f.elements['exp-escala'].value === '10';
var tramo = function (c) { return diez ? (c >= 751 ? 1.5 : c >= 600 ? 1 : 0) : (c >= 201 ? 1.5 : c >= 125 ? 1 : 0); };
if (nota > (diez ? 10 : 4)) {
avisos.push(diez ? 'La nota media no puede pasar de 10: revísala.' : 'Sobre 4, la nota media no puede pasar de 4: revisa la nota o cambia la escala.');
} else if (nota > 0) {
var pe = tramo(Math.floor(nota * 100 + 1e-6)), pp = tramo(Math.round(nota * 100));
II += linea('2.1', 'Nota media del expediente', pe);
if (pp > pe) { mas2 += pp - pe; dudas.push('el tercer decimal de tu nota media'); }
if (!pp) avisos.push(diez && nota <= 4 ? '¿Tu certificado da la media sobre 4? Cambia la escala a «Sobre 4».' : 'La nota media puntúa desde ' + (diez ? '6,00 sobre 10' : '1,25 sobre 4') + '.');
}
var M = v('master'), doc = v('doctor'), Ms = Math.max(0, M - v('master-sec') - (doc ? v('master-doc') : 0));
II += linea('2.2.1', 'Másteres oficiales', Ms);
if (M > Ms) { mas2 += M - Ms; dudas.push('el máster de Secundaria o el que usaste para el doctorado'); }
II += linea('2.2.2', 'Doctorado', doc);
II += linea('2.2.3', 'Premio extraordinario de doctorado', doc && v('premio-doc') ? 0.5 : 0);
var D = v('diplomas');
II += linea('2.3.1', 'Diplomaturas o primeros ciclos (la primera no puntúa en Maestros)', Math.max(0, D - 1));
if (D && f.elements.acceso.value === 'dipl') { mas2 += 1; dudas.push('tu primera diplomatura, porque te presentas con una diplomatura'); }
if (D === 1 && f.elements.acceso.value !== 'dipl') avisos.push('Tu diplomatura o primer ciclo no suma: en Maestros, la primera que presentas como mérito no puntúa (apartado 2.3.1). Cuentan a partir de la segunda.');
II += linea('2.3.2', 'Grados, licenciaturas o títulos superiores', v('grados'));
II += linea('2.4.1', 'Títulos profesionales de Música o Danza', v('musica') * 0.5);
II += linea('2.4.2', 'C1 o C2 de la Escuela Oficial de Idiomas', v('eoi') * 0.5);
II += linea('2.4.3-5', 'Títulos de técnico superior', v('ts') * 0.2);
II += linea('2.5', 'C1 o C2 de otros idiomas', v('c1') * 0.5);
var IIb = r4(II);
II = Math.min(5, IIb);
var H = v('horas') + 10 * v('creditos') + 25 * v('ects'), III = 0, B = v('b2'), Bs = Math.max(0, B - v('b2-c1'));
III += linea('3.1', 'Formación permanente (' + Math.floor(H / 10) + (Math.floor(H / 10) === 1 ? ' crédito)' : ' créditos)'), Math.floor(H / 10) * 0.05);
III += linea('3.2', 'Ponente, director o coordinador (' + Math.floor(v('ponente') / 10) + (Math.floor(v('ponente') / 10) === 1 ? ' crédito)' : ' créditos)'), Math.floor(v('ponente') / 10) * 0.07);
III += linea('3.3.1', 'Deportista de alto nivel', f.elements.esp.value === 'EF' ? v('deportista') * 2 : 0);
III += linea('3.4', 'B2 de idiomas', Bs * 0.25);
if (B > Bs) { mas3 += 0.25; dudas.push('el B2 de un idioma en el que tienes C1 o C2'); }
III += linea('3.5', 'Premio extraordinario fin de carrera', v('premio-fin'));
var IIIb = r4(III);
III = Math.min(2, IIIb);
if (IIIb < 2 && H > 0) {
var h = Math.ceil((2000 - Math.round(IIIb * 1000)) / 50) * 10 - H % 10;
avisos.push('Con ' + h + (h === 1 ? ' hora' : ' horas') + ' más de cursos llegarías a los 2 puntos de otros méritos.');
}
var total = Math.min(10, r4(I + II + III));
return {
I: I, II: II, III: III, total: total, L: L, dudas: dudas, avisos: avisos,
posible: Math.min(10, r4(I + Math.min(5, r4(IIb + mas2)) + Math.min(2, r4(IIIb + mas3)))),
interinos: r4(Math.min(4.5, r4(e12)) + Math.min(1.25, r4(II * 0.25)) + Math.min(0.5, r4(III * 0.25)))
};
}
var ultimo, medido = false;
function pintar() {
[].forEach.call(f.querySelectorAll('[data-b-si]'), function (b) {
var k = b.getAttribute('data-b-si');
b.hidden = k === 'EF' ? f.elements.esp.value !== 'EF' : k === 'doctor' ? !v('doctor') : !v(k);
});
var r = ultimo = calcular();
$('[data-b-total]').textContent = fmt(r.total);
$('[data-b-i]').textContent = fmt(r.I);
$('[data-b-ii]').textContent = fmt(r.II);
$('[data-b-iii]').textContent = fmt(r.III);
[].forEach.call(f.querySelectorAll('[data-b-sub]'), function (e) {
e.textContent = fmt(r[e.getAttribute('data-b-sub')]) + ' de ' + e.getAttribute('data-b-max') + ' puntos';
});
$('[data-b-aporte]').textContent = fmt(r4(r.total / 3));
$('[data-b-interinos]').textContent = fmt(r.interinos);
var p = $('[data-b-posible]');
p.hidden = r.posible <= r.total;
p.textContent = 'Puede llegar a ' + fmt(r.posible) + ' según cómo valore la comisión ' + (r.dudas.length > 1 ? r.dudas.slice(0, -1).join('; ') + ' y ' + r.dudas[r.dudas.length - 1] : r.dudas.join('')) + ': la norma no lo aclara.';
var ul = $('[data-b-lineas]');
ul.textContent = '';
r.L.forEach(function (t) { var li = document.createElement('li'); li.textContent = t; ul.appendChild(li); });
r.hay = [].some.call(f.elements, function (c) { return c.type === 'checkbox' ? c.checked : c.tagName === 'INPUT' && c.value.trim(); });
var vac = $('[data-b-vacio]');
vac.hidden = r.L.length > 0;
vac.textContent = r.hay ? 'Lo que has puesto todavía no suma puntos.' : 'Aún no has puesto ningún mérito.';
$('[data-b-avisos]').textContent = r.avisos.join(' ');
[5, 7, 9].forEach(function (n) { $('[data-b-n' + n + ']').textContent = fmt(r4(n * 2 / 3 + r.total / 3)); });
$('[data-b-invita]').hidden = !(r.total > 0);
}
f.addEventListener('input', pintar);
f.addEventListener('change', function () {
pintar();
if (!medido && ultimo.total > 0 && window.prepatopEvento) { medido = true; window.prepatopEvento('calculadora_baremo', 'calculadora'); }
});
f.addEventListener('submit', function (e) {
e.preventDefault();
pintar();
if (!ultimo.hay) $('[data-b-avisos]').textContent = 'Todavía no has puesto ningún dato. Rellena lo que tengas, aunque sea solo la nota media, y vuelve a pulsar.';
var t = $('#baremo-res-titulo');
t.setAttribute('tabindex', '-1');
t.focus({ preventScroll: true });
t.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
});
pintar();
var copiar = $('[data-b-copiar]');
if (copiar) copiar.addEventListener('click', function () {
if (!ultimo.L.length) return;
var r = ultimo, t = ['Mi baremo (oposición de maestros, Madrid): ' + fmt(r.total) + ' de 10', 'Experiencia docente: ' + fmt(r.I) + ' de 5',
'Formación académica: ' + fmt(r.II) + ' de 5', 'Otros méritos: ' + fmt(r.III) + ' de 2'].concat(r.L);
if (r.posible > r.total) t.push('Puede llegar a ' + fmt(r.posible) + ' según cómo valore la comisión ' + (r.dudas.length > 1 ? r.dudas.slice(0, -1).join('; ') + ' y ' + r.dudas[r.dudas.length - 1] : r.dudas.join('')) + '.');
t.push('Hecho con la calculadora gratuita de PrepaTop · prepatop.com/calculadora-baremo');
var o = copiar.textContent;
if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t.join('\n')).then(function () {
copiar.textContent = 'Copiado';
setTimeout(function () { copiar.textContent = o; }, 2000);
}, function () {});
});
})();

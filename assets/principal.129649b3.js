(function () {
'use strict';
var d = document, h = d.documentElement, b = d.body, w = window;
w.prepatopListo = 1; h.classList.add('js');
var $ = function (s, c) { return (c || d).querySelector(s); };
var $$ = function (s, c) { return [].slice.call((c || d).querySelectorAll(s)); };
var on = function (el, ev, fn, o) { if (el) el.addEventListener(ev, fn, o); };
var porId = function (id) { try { return d.getElementById(decodeURIComponent(id)); } catch (e) {} };
var mostrarPlegada = function (el) {
var ver = el.getClientRects().length ? null : el.closest('.opiniones');
ver = ver && $('[data-mostrar]', ver); if (ver) ver.click(); return !!ver;
};
on(d, 'touchstart', function () {}, { passive: true });
var quieto = w.matchMedia('(prefers-reduced-motion: reduce)').matches;
var waBase = b.getAttribute('data-wa-base') || 'https://wa.me/34641423510?text=';
var ADS = 'AW-0000000000', CONS = 'prepatop_consent', CONS_V = '2026-12';
var ETQ = { formulario: 'RvGTCMW9488cEOCuro1E', whatsapp: '', llamada: '', calculadora: '' };
var SUPA = 'https://kundythpevxynzjnaymm.supabase.co/functions/v1/send-contact-email';
var CLAVE = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imt1bmR5dGhwZXZ4eW56am5heW1tIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzI2MjU5MDUsImV4cCI6MjA4ODIwMTkwNX0.aI2uBrO2o31m8zkEZ2akBAfRWBcm_CCXJN69Ax5IKQw';
var guardar = function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} };
var leer = function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } };
var qs = (function () { try { return new URLSearchParams(location.search); } catch (e) { return null; } })();
var origenAds = qs && /^gads-[a-z0-9-]{2,20}$/.test(qs.get('origen') || '') ? qs.get('origen') : '';
var MARCA = ' (Os he visto en Google)';
var urlWa = w.prepatopUrlWa = function (t) { return waBase + encodeURIComponent(origenAds && t.indexOf(MARCA) < 0 ? (t + MARCA).trim() : t); };
var clicAds = function () {
if (!publicidadOk()) return '';
var k = qs && ['gclid', 'gbraid', 'wbraid'].filter(function (n) { return qs.get(n); })[0];
var m = !k && /(?:^|;\s*)_gcl_(aw|gb)=GCL\.\d+\.([^;]+)/.exec(d.cookie);
return (k ? k + ' ' + qs.get(k) : m ? (m[1] === 'aw' ? 'gclid ' : 'gbraid ') + m[2] : '').replace(/[^\w .-]/g, '').slice(0, 200);
};
var enfocables = function (c) {
return $$('a[href],button:not([disabled]),input:not([disabled]),select,textarea,[tabindex]:not([tabindex="-1"])', c)
.filter(function (e) { return e.getClientRects().length > 0; });
};
var atrapar = function (c, e) {
var f = enfocables(c); if (!f.length) return;
var p = f[0], u = f[f.length - 1], a = d.activeElement;
if (e.shiftKey && a === p) { u.focus(); e.preventDefault(); }
else if (!e.shiftKey && a === u) { p.focus(); e.preventDefault(); }
};
/* ── Consentimiento (AEPD + Consent Mode v2, modalidad básica) ── */
var adsCargado = false, hayAnuncios = b.hasAttribute('data-anuncios');
var consentimiento = function () {
if (!hayAnuncios) return null;
try {
var c = JSON.parse(leer(CONS));
if (!c || c.version !== CONS_V) return null;
var t = typeof c.fecha === 'number' ? c.fecha : Date.parse(c.fecha);
return t > 0 && Date.now() - t < 365 * 864e5 ? c : null;
} catch (e) { return null; }
};
var publicidadOk = function () { var c = consentimiento(); return !!(c && c.publicidad); };
var gt = function () { if (typeof w.gtag === 'function') w.gtag.apply(null, arguments); };
var activarAds = function () {
if (adsCargado) return; adsCargado = true;
gt('consent', 'update', { ad_storage: 'granted', ad_user_data: 'granted', ad_personalization: 'granted' });
var s = d.createElement('script'); s.async = true;
s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ADS; d.head.appendChild(s);
gt('js', new Date()); gt('config', ADS);
};
w.prepatopEvento = function (nombre, etq) {
if (!publicidadOk()) return;
activarAds(); gt('event', nombre);
if (etq && ETQ[etq]) gt('event', 'conversion', { send_to: ADS + '/' + ETQ[etq] });
};
var banner = $('[data-consentimiento]'), capa1 = $('#cookies-capa-1'), capa2 = $('#cookies-capa-2'), capaActiva = null, abridor = null;
var mostrarBanner = function (segunda, enfocar) {
if (!banner) return;
var c = consentimiento(), sw = $('[data-cookies-publicidad]', banner);
if (sw) sw.checked = !!(c && c.publicidad);
capaActiva = segunda && capa2 ? capa2 : capa1 || banner;
if (capa1) capa1.hidden = capaActiva !== capa1;
if (capa2) capa2.hidden = capaActiva !== capa2;
banner.hidden = false; if (w.prepatopFijos) w.prepatopFijos();
h.style.setProperty('--alto-cookies', banner.offsetHeight + 'px');
if (enfocar) { var f = enfocables(capaActiva); if (f[0]) f[0].focus(); }
};
var decidir = function (publicidad) {
guardar(CONS, JSON.stringify({ version: CONS_V, fecha: new Date().toISOString().slice(0, 10), publicidad: publicidad }));
if (banner) banner.hidden = true; if (w.prepatopFijos) w.prepatopFijos();
if (capaActiva && banner.contains(d.activeElement)) { var ab = abridor || $('#contenido'); if (ab) ab.focus({ preventScroll: true }); }
abridor = null;
capaActiva = null;
if (publicidad) activarAds();
else {
if (adsCargado) gt('consent', 'update', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
['_gcl_au', '_gcl_aw', '_gcl_gs', '_gcl_gb', '_gcl_dc'].forEach(function (n) {
d.cookie = n + '=; Max-Age=0; path=/'; d.cookie = n + '=; Max-Age=0; path=/; domain=.' + location.hostname.replace(/^www\./, '');
});
}
convPendiente();
};
var c0 = consentimiento();
if (!c0) mostrarBanner(false, false); else if (c0.publicidad) activarAds();
if (origenAds) $$('a[href^="https://wa.me"]').forEach(function (a) { try { a.href = urlWa(new URL(a.href).searchParams.get('text') || ''); } catch (e) {} });
/* ── Cabecera, menú móvil, tema ── */
var cab = $('[data-cabecera]');
var alScroll = function () { cab.classList.toggle('scrolled', w.scrollY > 8); };
if (cab) { on(w, 'scroll', alScroll, { passive: true }); alScroll(); }
var enlacesNav = $$('[data-nav-principal] a[href^="#"]');
if (enlacesNav.length && w.IntersectionObserver) {
var ioN = new IntersectionObserver(function (es) {
es.forEach(function (en) {
if (en.isIntersecting) enlacesNav.forEach(function (a) { a.classList.toggle('activo', a.getAttribute('href') === '#' + en.target.id); });
});
}, { rootMargin: '-35% 0px -55% 0px' });
enlacesNav.forEach(function (a) { var s = $(a.getAttribute('href')); if (s) ioN.observe(s); });
}
var menuBoton = $('[data-menu-boton]'), menu = $('[data-menu-movil]'), menuAbierto = false;
var alternarMenu = function (abrir) {
if (!menu || !menuBoton) return;
menuAbierto = abrir; menu.classList.remove('oculto-js'); menu.hidden = !abrir;
menuBoton.setAttribute('aria-expanded', String(abrir));
menuBoton.setAttribute('aria-label', abrir ? 'Cerrar el menú' : 'Abrir el menú');
b.classList.toggle('menu-abierto', abrir);
if (abrir) { var f = enfocables(menu); if (f[0]) f[0].focus(); } else menuBoton.focus();
if (w.prepatopFijos) w.prepatopFijos();
};
on(menuBoton, 'click', function () { alternarMenu(!menuAbierto); });
on(menu, 'click', function (e) { if (e.target.closest('a[href]')) alternarMenu(false); });
on(w.matchMedia('(min-width: 56.25em)'), 'change', function (e) { if (e.matches && menuAbierto) alternarMenu(false); });
var temaBotones = $$('[data-tema]');
var pintarTema = function (oscuro) {
temaBotones.forEach(function (t) { t.setAttribute('aria-pressed', String(oscuro)); });
};
if (temaBotones.length) {
var oscuro = h.getAttribute('data-theme') ? h.getAttribute('data-theme') === 'dark' : w.matchMedia('(prefers-color-scheme: dark)').matches;
pintarTema(oscuro);
temaBotones.forEach(function (t) {
on(t, 'click', function () {
var cambiar = function () {
oscuro = !oscuro; h.setAttribute('data-theme', oscuro ? 'dark' : 'light'); pintarTema(oscuro); guardar('prepatop_tema', oscuro ? 'dark' : 'light');
$$('meta[name="theme-color"]').forEach(function (m) { m.removeAttribute('media'); m.content = oscuro ? '#142952' : '#FFFFFF'; });
};
if (d.startViewTransition && !quieto) d.startViewTransition(cambiar); else cambiar();
});
});
}
/* ── Carrusel scroll-snap en móvil (< 40em): flechas e indicadores; nunca automático ni en bucle ── */
var mqMovil = w.matchMedia('(max-width: 39.99em)');
var attr = function (e, k, v) { if (e.getAttribute(k) !== v) e.setAttribute(k, v); };
$$('[data-carrusel]').forEach(function (lista) {
var ctr = null, ant, sig, puntos, pintado = '';
var items = function () { return [].filter.call(lista.children, function (e) { return e.getClientRects().length > 0; }); };
var pad = function () { return parseFloat(getComputedStyle(lista).scrollPaddingLeft) || 0; };
var indice = function (it) {
if (lista.scrollLeft + lista.clientWidth >= lista.scrollWidth - 4) return it.length - 1;
var l = lista.getBoundingClientRect().left + pad(), k = 0, m = 1e9;
it.forEach(function (e, i) { var x = Math.abs(e.getBoundingClientRect().left - l); if (x < m) { m = x; k = i; } });
return k;
};
var ir = function (i) {
var it = items(); if (!it.length) return;
i = Math.max(0, Math.min(it.length - 1, i));
lista.scrollBy({ left: it[i].getBoundingClientRect().left - lista.getBoundingClientRect().left - pad(), behavior: quieto ? 'auto' : 'smooth' });
};
var pintar = function () {
if (!ctr || ctr.hidden) return;
var it = items(), n = it.length, k = indice(it), clave = k + '/' + n;
if (clave === pintado) return;
var antes = pintado.split('/')[1]; pintado = clave;
attr(ant, 'aria-disabled', String(k < 1)); attr(sig, 'aria-disabled', String(k >= n - 1));
puntos.hidden = n > 7; if (n > 7) return;
if (String(n) !== antes) {
puntos.textContent = '';
for (var i = 0; i < n; i++) {
var p = d.createElement('button'); p.type = 'button'; p.className = 'carrusel__punto';
p.setAttribute('aria-label', 'Ir al elemento ' + (i + 1) + ' de ' + n); p.onclick = ir.bind(null, i); puntos.appendChild(p);
}
}
[].forEach.call(puntos.children, function (p, i) { attr(p, 'aria-current', String(i === k)); });
};
var montar = function () {
if (ctr) { ctr.hidden = !mqMovil.matches; pintado = ''; pintar(); return; }
if (!mqMovil.matches) return;
ctr = d.createElement('div'); ctr.className = 'carrusel__controles';
var ch = '<svg class="icono icono--24" aria-hidden="true"><use href="#i-chevron"/></svg>';
ctr.innerHTML = '<button type="button" class="carrusel__anterior" aria-label="Anterior">' + ch + '</button><div class="carrusel__puntos" role="group" aria-label="Posición en el carrusel"></div><button type="button" class="carrusel__siguiente" aria-label="Siguiente">' + ch + '</button>';
lista.parentNode.insertBefore(ctr, lista.nextSibling);
ant = $('.carrusel__anterior', ctr); sig = $('.carrusel__siguiente', ctr); puntos = $('.carrusel__puntos', ctr);
if (lista.scrollWidth > lista.clientWidth + 1 && !enfocables(lista).length) {
var t = $('h2, h3', lista.closest('section') || d);
lista.tabIndex = 0;
if (!lista.hasAttribute('role')) lista.setAttribute('role', 'region');
if (!lista.hasAttribute('aria-label')) lista.setAttribute('aria-label', t ? 'Tarjetas: ' + t.textContent.trim() : 'Carrusel');
}
on(ant, 'click', function () { ir(indice(items()) - 1); });
on(sig, 'click', function () { ir(indice(items()) + 1); });
on(lista, 'scroll', function () { requestAnimationFrame(pintar); }, { passive: true });
pintar();
};
montar(); on(mqMovil, 'change', montar);
});
/* ── Filtros de las opiniones (por procedencia: Todas · En Google · Testimonios) ── */
$$('[data-filtros]').forEach(function (cont) {
var chips = $$('[data-filtro]', cont), vacio = $('[data-estado-vacio]', cont);
chips.forEach(function (ch) {
on(ch, 'click', function () {
var f = ch.getAttribute('data-filtro'), n = 0;
chips.forEach(function (x) { x.setAttribute('aria-pressed', String(x === ch)); });
if (f !== 'todos') {
$$('.oculto-estrecho', cont).forEach(function (e) { e.classList.remove('oculto-estrecho'); });
$$('[data-mostrar]', cont).forEach(function (m) { m.hidden = true; m.setAttribute('aria-expanded', 'true'); });
}
$$('[data-fuente]', cont).forEach(function (e) {
var ok = f === 'todos' || e.getAttribute('data-fuente') === f;
e.hidden = !ok; if (ok && e.getClientRects().length) n++;
});
if (vacio) vacio.hidden = n > 0;
var vivo = $('[data-filtro-estado]', cont);
if (vivo) vivo.textContent = f === 'google' ? 'Reseñas de Google' : f === 'alumno' ? 'Testimonios' : 'Todas las opiniones';
var l = $('[data-carrusel]', cont); if (l) { l.scrollLeft = 0; l.dispatchEvent(new Event('scroll')); }
});
});
});
/* ── Barra móvil, flotante y panel de WhatsApp ── */
var barra = $('[data-barra-movil]'), flot = $('[data-wa-panel]'), panelBoton = $('[data-wa-panel-boton]');
var panel = panelBoton && $('#' + panelBoton.getAttribute('aria-controls')), panelAbierto = false;
var alternarPanel = function (abrir, sinFoco) {
if (!panel) return;
panelAbierto = abrir; panel.hidden = !abrir; panelBoton.setAttribute('aria-expanded', String(abrir));
if (abrir) { var f = enfocables(panel); if (f[0]) f[0].focus(); } else if (!sinFoco) panelBoton.focus();
};
on(panelBoton, 'click', function () { alternarPanel(!panelAbierto); });
var hero = $('main .hero .acciones, main .hero .canales') || $('#inicio'), contacto = $('#contacto') || $('#informacion') || $('#formulario'), calc = $('#calc');
var est = { hero: !!hero, contacto: false, campo: false, calc: false };
var fijos = function () {
if (barra) {
barra.hidden = est.hero || est.contacto || est.campo || menuAbierto || !!(banner && !banner.hidden);
h.toggleAttribute('data-barra', !barra.hidden);
}
if (flot) { var oc = est.hero || est.contacto || est.calc || !!(banner && !banner.hidden); if (oc && panelAbierto) alternarPanel(false, true); flot.hidden = oc; }
};
if (w.IntersectionObserver && (barra || flot)) {
var ioF = new IntersectionObserver(function (es) {
es.forEach(function (en) { est[en.target === hero ? 'hero' : en.target === contacto ? 'contacto' : 'calc'] = en.isIntersecting; });
fijos();
});
[hero, contacto, calc].forEach(function (s) { if (s) ioF.observe(s); });
}
w.prepatopFijos = fijos;
on(d, 'focusin', function (e) { est.campo = !!e.target.closest('[data-formulario]'); fijos(); });
on(d, 'focusout', function (e) { est.campo = !!(e.relatedTarget && e.relatedTarget.closest('[data-formulario]')); fijos(); });
fijos();
var copiar = function (btn, txt, span) {
var o = btn.textContent, fin = function (ok) {
btn.textContent = ok ? 'Copiado' : 'No se ha podido copiar';
if (!ok && span) try { getSelection().selectAllChildren(span); } catch (e) {}
setTimeout(function () { btn.textContent = o; }, 2000);
};
if (navigator.clipboard) navigator.clipboard.writeText(txt).then(function () { fin(true); }, function () { fin(false); }); else fin(false);
};
/* ── Formulario (§5.17): validación en línea, envío a la función de Supabase, éxito y error ── */
var form = $('[data-formulario]');
if (form) {
form.noValidate = true;
var MSG = { name: 'Escribe tu nombre', phone: 'Escribe un móvil español de 9 cifras (empieza por 6 o 7) o uno extranjero con su prefijo (+…)', email: 'Escribe un correo con @', specialty: 'Elige tu especialidad', privacidad: 'Marca la casilla para confirmar que has leído la información sobre protección de datos' };
var errorDe = function (c) {
var v = c.value.trim(), n = c.name;
if (n === 'phone') {
var tf = v.replace(/[^\d+]/g, '');
return /^[67]\d{8}$/.test(tf.replace(/^(\+34|0034|34(?=\d{9}$))/, '')) || /^(\+|00)(?!34)\d{8,15}$/.test(tf) ? '' : MSG.phone;
}
if (n === 'email') return !v || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? '' : v.indexOf('@') < 0 ? MSG.email : 'Revisa el final del correo (por ejemplo, @gmail.com)';
if (n === 'privacidad') return c.checked ? '' : MSG.privacidad;
return v ? '' : MSG[n];
};
var validar = function (c) {
var msg = errorDe(c), caja = c.closest('.campo'), err = caja && $('.campo__error', caja);
if (caja) caja.classList.toggle('campo--error', !!msg);
if (err) {
err.textContent = msg; if (!err.id) err.id = c.id + '-error';
var ids = (c.getAttribute('aria-describedby') || '').split(' ').filter(Boolean);
if (ids.indexOf(err.id) < 0) c.setAttribute('aria-describedby', ids.concat(err.id).join(' '));
}
if (msg) c.setAttribute('aria-invalid', 'true'); else c.removeAttribute('aria-invalid');
return !msg;
};
var campos = ['name', 'phone', 'email', 'specialty', 'privacidad'].map(function (n) { return form.elements[n]; }).filter(Boolean);
campos.forEach(function (c) {
on(c, 'blur', function () { if ((c.type !== 'checkbox' && c.value.trim()) || c.getAttribute('aria-invalid')) validar(c); });
on(c, c.type === 'checkbox' || c.tagName === 'SELECT' ? 'change' : 'input', function () { if (c.getAttribute('aria-invalid')) validar(c); });
});
var enviando = false, estado = $('[data-formulario-estado]', form), boton = $('[type="submit"]', form);
on(form, 'keydown', function (e) {
if (e.key !== 'Enter' || e.target.tagName !== 'INPUT' || e.target.type === 'checkbox') return;
var orden = ['name', 'phone', 'email', 'specialty'].map(function (n) { return form.elements[n]; }), i = orden.indexOf(e.target);
if (i > -1 && i < orden.length - 1) { e.preventDefault(); orden[i + 1].focus(); }
});
on(w, 'pageshow', function (e) { if (e.persisted && enviando) { enviando = false; boton.textContent = 'Pedir información'; boton.removeAttribute('aria-busy'); boton.disabled = false; } });
var agotado = false;
var pedir = function (url, o) {
var c = w.AbortController ? new AbortController() : null, t = c && setTimeout(function () { agotado = true; c.abort(); }, 15000);
if (c) o.signal = c.signal;
return fetch(url, o).then(function (r) { clearTimeout(t); return r; }, function (x) { clearTimeout(t); throw x; });
};
on(form, 'submit', function (e) {
e.preventDefault(); if (enviando) return;
var malos = campos.filter(function (c) { return !validar(c); });
if (malos.length) { malos[0].focus(); return; }
var el = form.elements, nombre = el.name.value.trim(), tel = el.phone.value.trim(), correo = el.email.value.trim();
var ck = clicAds(), msg = ((el.message && el.message.value.trim()) || '') + '\nOrigen: ' + (form.getAttribute('data-origen') || 'Web') +
(origenAds || ck ? '\nAnuncio: ' + (origenAds || 'Google') + (ck ? ' · ' + ck : '') : '') +
'\nAcepta comunicaciones comerciales: ' + (el.comercial && el.comercial.checked ? 'sí' : 'no');
var exito = function (real) {
try { sessionStorage.setItem('prepatop_envio', JSON.stringify({ nombre: nombre, telefono: tel, correo: correo, especialidad: el.specialty.value, conversion: real !== false, id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6) })); } catch (x) {}
location.assign('/gracias');
};
if (el.pt_confirma && el.pt_confirma.value) { exito(false); return; }
enviando = true; agotado = false; var txt = boton.textContent;
boton.textContent = 'Enviando…'; boton.setAttribute('aria-busy', 'true'); boton.disabled = true;
if (estado) estado.textContent = '';
var cuerpo = JSON.stringify({ name: nombre, email: correo, phone: tel, specialty: el.specialty.value, message: msg.replace(/^\n/, '') });
var cuerpoR = correo ? cuerpo : JSON.stringify({ name: nombre, email: 'info@prepatop.com', phone: tel, specialty: el.specialty.value, message: '[Sin correo: contestar por WhatsApp o por teléfono] ' + msg.replace(/^\n/, '') });
var reserva = function () {
return pedir(SUPA, { method: 'POST', headers: { 'Content-Type': 'application/json', apikey: CLAVE, Authorization: 'Bearer ' + CLAVE }, body: cuerpoR })
.then(function (r) { if (!r.ok) throw r; });
};
pedir('/api/contacto', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: cuerpo })
.then(function (r) {
if (r.ok) return;
if (r.status === 400 || r.status === 429) throw r;
return reserva();
}, function (x) { if (agotado) throw x; return reserva(); })
.then(function () { exito(); })
.catch(function () {
enviando = false; boton.textContent = txt; boton.removeAttribute('aria-busy'); boton.disabled = false; boton.focus({ preventScroll: true });
if (!estado) return;
if (navigator.onLine === false) { estado.textContent = 'Parece que no tienes conexión. Cuando vuelva, pulsa otra vez «Pedir información»: no se ha borrado nada.'; return; }
var dudas = el.message ? el.message.value.trim() : '';
estado.innerHTML = 'No hemos podido enviar tu mensaje. Mándanoslo por WhatsApp con un toque (ya va escrito) o inténtalo de nuevo. También puedes escribir a <a class="enlace" href="mailto:info@prepatop.com">info@prepatop.com</a> o llamar al <a class="enlace" href="tel:+34641423510">641 423 510</a>. ' +
'<a class="boton boton--wa boton--md" href="' + urlWa('Hola, PrepaTop. Soy ' + nombre + '. He rellenado el formulario de la web y no se ha enviado. Especialidad: ' + el.specialty.value + '.' + (dudas ? ' ' + dudas : '')) +
'" data-origen="formulario-error" target="_blank" rel="noopener"><svg class="icono icono--20" aria-hidden="true"><use href="#i-whatsapp"/></svg><span>Enviarlo por WhatsApp</span></a>';
});
});
}
var convPendiente = function () {
try {
var env = JSON.parse(sessionStorage.getItem('prepatop_envio')), c = consentimiento();
if (!env || !env.conversion || !c) return;
delete env.conversion; sessionStorage.setItem('prepatop_envio', JSON.stringify(env));
if (!c.publicidad) return;
activarAds();
gt('event', 'conversion', { send_to: ADS + '/' + ETQ.formulario, value: 1, currency: 'EUR', transaction_id: env.id || '' });
} catch (x) {}
};
var gn = $('[data-gracias-nombre]');
if (gn) try {
var env = JSON.parse(sessionStorage.getItem('prepatop_envio'));
if (env) {
var gnc = $('[data-gracias-nombre-coma]'), gct = $('[data-gracias-contacto]');
if (env.nombre) { gn.textContent = env.nombre; if (gnc) gnc.hidden = false; }
var gtl = $('[data-gracias-telefono]'), gco = $('[data-gracias-correo]');
if (gtl && env.telefono) gtl.textContent = env.telefono;
if (gco && env.correo) gco.textContent = env.correo;
if (gct && env.telefono) gct.hidden = false;
if (gco && env.correo) gco.parentNode.hidden = false;
var ges = env.especialidad && $$('[data-gracias-esp]').filter(function (x) { return x.getAttribute('data-gracias-esp') === env.especialidad; })[0];
if (ges) ges.hidden = false;
if (env.nombre) $$('a[href*="wa.me/"]').forEach(function (a) { a.href = urlWa('Hola, PrepaTop. Soy ' + env.nombre + '. Acabo de enviar el formulario de la web' + (env.especialidad ? ' (' + env.especialidad + ')' : '') + ' y quería adelantar mi consulta.'); });
convPendiente();
}
} catch (x) {}
/* ── Clics delegados: cookies, mostrar más, leer más, chips, copiar, mapa, llamada, eventos ── */
on(d, 'click', function (e) {
var t = e.target; if (!t.closest) return;
if (panelAbierto && !t.closest('[data-wa-panel]')) alternarPanel(false, true);
var sm = t.closest('details[name] > summary');
if (sm) { var y0 = sm.getBoundingClientRect().top; requestAnimationFrame(function () { var dy = sm.getBoundingClientRect().top - y0; if (Math.abs(dy) > 1) w.scrollBy({ top: dy, behavior: 'instant' }); }); }
var an = t.closest('a[href^="#"]'), dest = an && an.hash.length > 1 && porId(an.hash.slice(1));
if (dest && dest.hidden && dest.closest('[data-filtros]')) { var td = $('[data-filtro="todos"]'); if (td) td.click(); }
if (dest) { mostrarPlegada(dest); ancla = dest; tocado = false; setTimeout(parar, 3000); }
if (dest && !quieto && Math.abs(dest.getBoundingClientRect().top) > 2 * innerHeight) {
var llegar = function () {
if (!h.style.scrollBehavior) return; h.style.scrollBehavior = '';
dest.animate([{ opacity: 0.4, transform: 'translateY(12px)' }, { opacity: 1, transform: 'none' }], { duration: 260, easing: 'cubic-bezier(.23,1,.32,1)' });
};
h.style.scrollBehavior = 'auto'; on(w, 'scroll', llegar, { once: true, passive: true }); setTimeout(llegar, 600);
}
var x = t.closest('[data-cookies]');
if (x) {
var acc = x.getAttribute('data-cookies');
if (acc === 'abrir') { e.preventDefault(); abridor = x; mostrarBanner(true, true); }
else if (acc === 'configurar') { x.setAttribute('aria-expanded', 'true'); mostrarBanner(true, true); }
else if (acc === 'aceptar') decidir(true);
else if (acc === 'rechazar') decidir(false);
else if (acc === 'guardar') { var sw = $('[data-cookies-publicidad]', banner); decidir(!!(sw && sw.checked)); }
return;
}
if ((x = t.closest('[data-mostrar]'))) {
var els = $$(x.getAttribute('data-mostrar'));
els.forEach(function (el) { el.classList.remove('oculto-js', 'oculto-escritorio', 'oculto-estrecho'); });
x.setAttribute('aria-expanded', 'true'); x.hidden = true;
if (els[0]) { els[0].tabIndex = -1; els[0].focus(); }
if (x.closest('.faq__mas') && els[0] && !quieto) [].slice.call(els[0].children, 0, 8).forEach(function (c, i) {
c.animate([{ opacity: 0, transform: 'translateY(6px)' }, { opacity: 1, transform: 'none' }], { duration: 220, delay: i * 30, easing: 'cubic-bezier(.23,1,.32,1)', fill: 'backwards' });
});
return;
}
if ((x = t.closest('[data-leer-mas]'))) {
var q = x.previousElementSibling, ab = !!(q && q.classList.toggle('abierto'));
x.setAttribute('aria-expanded', String(ab)); x.textContent = ab ? 'Leer menos' : 'Leer más';
return;
}
if ((x = t.closest('[data-chips-especialidad] [data-esp]'))) {
var grupo = x.closest('[data-chips-especialidad]'), act = x.getAttribute('aria-pressed') !== 'true', esp = act ? x.getAttribute('data-esp') : '';
$$('[data-esp]', grupo).forEach(function (c) { c.setAttribute('aria-pressed', String(act && c === x)); });
$$('a[data-wa-con]', grupo.closest('[data-wa-ambito]') || d).forEach(function (a) {
var sin = a.getAttribute('data-wa-sin');
a.href = esp ? urlWa(a.getAttribute('data-wa-con').split('{esp}').join(esp)) : sin ? urlWa(sin) : a.href;
});
$$('[data-equipo-esp]', grupo.parentNode).forEach(function (p) {
p.hidden = p.getAttribute('data-equipo-esp') !== esp;
var l = !p.hidden && $('[data-carrusel]', p); if (l) { l.scrollLeft = 0; l.dispatchEvent(new Event('scroll')); }
});
return;
}
if ((x = t.closest('[data-copiar]'))) { copiar(x, x.getAttribute('data-copiar'), $('[data-copiable]')); return; }
if (t.closest('[data-wa-panel-cerrar]')) { alternarPanel(false); return; }
if ((x = t.closest('[data-mapa-cargar]'))) {
var f = d.createElement('iframe');
f.src = x.getAttribute('data-mapa-src'); f.title = 'Mapa de la sede de PrepaTop en Leganés'; f.width = 800; f.height = 420;
f.loading = 'lazy'; f.referrerPolicy = 'no-referrer-when-downgrade'; x.parentNode.replaceChild(f, x); f.tabIndex = -1; f.focus({ preventScroll: true });
return;
}
if (t.closest('[data-prefiero-llamada]')) {
var ta = $('[data-formulario] textarea'), frase = 'Prefiero que me llaméis. Mejor a partir de las ';
if (ta) { e.preventDefault(); if (ta.value.indexOf(frase) < 0) ta.value = frase + ta.value; ta.focus(); ta.setSelectionRange(frase.length, frase.length); }
return;
}
var a = t.closest('a[href]'), hr = a && a.getAttribute('href');
if (hr && publicidadOk()) {
var pg = b.getAttribute('data-pagina') || '', org = a.getAttribute('data-origen') || (a.closest('[data-barra-movil]') ? 'barra-movil' : a.closest('[data-wa-panel]') ? 'flotante' : a.closest('.menu-movil') ? 'menu-movil' : a.closest('.cabecera') ? 'cabecera' : a.closest('.pie') ? 'pie' : pg);
if (hr.indexOf('https://wa.me') === 0) {
gt('event', 'whatsapp_click', { origen: org });
if (ETQ.whatsapp && pg !== 'gracias') gt('event', 'conversion', { send_to: ADS + '/' + ETQ.whatsapp, value: 1, currency: 'EUR' });
} else if (hr.indexOf('tel:') === 0) {
gt('event', 'call_click', { origen: org });
if (ETQ.llamada) gt('event', 'conversion', { send_to: ADS + '/' + ETQ.llamada });
}
}
});
on(d, 'keydown', function (e) {
if (e.key === 'Tab') {
var c = menuAbierto ? (menu.closest('.cabecera') || menu) : panelAbierto ? panel : null;
if (c) atrapar(c, e);
} else if (e.key === 'Escape') {
if (menuAbierto) alternarMenu(false); else if (panelAbierto) alternarPanel(false); else if (capaActiva && banner.contains(d.activeElement)) decidir(false);
}
});
var pieCols = $$('details.pie__columna');
var plegarPie = function () {
pieCols.forEach(function (x) { x.open = !mqMovil.matches; var s = x.querySelector('summary'); if (s) s.tabIndex = mqMovil.matches ? 0 : -1; });
$$('[data-plegar-movil]').forEach(function (x) { x.open = !mqMovil.matches; });
};
pieCols.forEach(function (x) { on(x.querySelector('summary'), 'click', function (e) { if (!mqMovil.matches) e.preventDefault(); }); });
plegarPie(); on(mqMovil, 'change', plegarPie);
on(w, 'beforeprint', function () {
$$('details:not([open])').forEach(function (x) { x.setAttribute('data-impreso', x.getAttribute('name') || ''); x.removeAttribute('name'); x.open = true; });
});
on(w, 'afterprint', function () {
$$('details[data-impreso]').forEach(function (x) { x.open = false; if (x.getAttribute('data-impreso')) x.setAttribute('name', x.getAttribute('data-impreso')); x.removeAttribute('data-impreso'); });
});
var masonerias = $$('.resenas');
var ancla = porId(location.hash.slice(1)), tocado = false, parar = function () { tocado = true; };
on(w, 'wheel', parar, { passive: true }); on(w, 'touchstart', parar, { passive: true }); setTimeout(parar, 3000);
if (masonerias.length && w.ResizeObserver) {
var pendientes = [], colocar = function () {
pendientes.splice(0).forEach(function (r) {
var hijos = [].slice.call(r.children), si = r.classList.contains('masonria');
var n = si ? getComputedStyle(r).gridTemplateColumns.split(' ').length : 0, gap = parseFloat(getComputedStyle(r).columnGap) || 16, alto = [], v = 0;
for (var i = 0; i < n; i++) alto.push(0);
var pocas = si && hijos.filter(function (c) { return c.getBoundingClientRect().height; }).length <= n * 2;
if (pocas) hijos.sort(function (a, b) { return b.getBoundingClientRect().height - a.getBoundingClientRect().height; });
hijos.forEach(function (c) {
var hm = c.getBoundingClientRect().height;
if (!si || !hm) { c.style.gridColumn = c.style.gridRow = ''; return; }
var k = alto.indexOf(Math.min.apply(null, alto)), p = n === 2 ? (v + (v >> 1)) % 2 : v % n, filas = Math.ceil(hm + gap);
if (!pocas && alto[p] - alto[k] <= 160) k = p; v++;
c.style.gridColumn = k + 1; c.style.gridRow = (alto[k] + 1) + ' / span ' + filas; alto[k] += filas;
});
if (ancla && !tocado && (r.contains(ancla) || r.compareDocumentPosition(ancla) & 4) && ancla.getClientRects().length) ancla.scrollIntoView({ behavior: 'instant' });
});
};
var roM = new ResizeObserver(function (es) {
es.forEach(function (e) { var r = e.target.classList.contains('masonria') ? e.target : e.target.parentNode; if (pendientes.indexOf(r) < 0) pendientes.push(r); });
requestAnimationFrame(colocar);
});
var montar = function () {
var si = !mqMovil.matches;
masonerias.forEach(function (r) {
r.classList.toggle('masonria', si);
[r].concat([].slice.call(r.children)).forEach(function (c) { if (si) roM.observe(c); else roM.unobserve(c); });
if (!si) { pendientes.push(r); colocar(); }
});
};
montar(); on(mqMovil, 'change', montar);
}
var hash = location.hash.slice(1);
if (/^(inicio|resultados|testimonios|garantia|proceso|equipo|contacto)$/.test(hash) && !d.getElementById(hash)) location.replace('/#' + hash);
if (ancla && mostrarPlegada(ancla)) ancla.scrollIntoView({ behavior: 'instant' });
})();
